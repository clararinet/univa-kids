/* カテゴリー横断の参照と判定。既存ライドのレコード・IDは複製しない。 */
(function(root){
'use strict';
function formatTime(seconds){if(seconds==null)return '⏱️ ？';const hours=Math.floor(seconds/3600),min=Math.floor(seconds%3600/60),sec=seconds%60;return '⏱️ '+(hours?`${hours}じかん`:'')+(min?`${min}${min===1?'ぷん':'ふん'}`:'')+(sec?`${sec}びょう`:'');}
function compactFeatures(ids){let out=ids;if(ids.includes('possibleWetness'))out=out.filter(id=>id!=='waterEffect');if(ids.includes('slowMovement'))out=out.filter(id=>!['gentleAscent','gentleDescent'].includes(id));return out;}
function create(rides,extra,settingsApi){
 const featureLabels=(root.UNIVA_FEATURES || (typeof require==='function'?require('./features.js'):{})).labels || {};
 const all=[...rides,...extra.entries,...extra.restaurants,...extra.areas];const byId=new Map(all.map(i=>[i.id,i]));if(byId.size!==all.length)throw Error('Duplicate portal ID');
 const areaNames=new Map(extra.areas.map(i=>[i.officialName,i.id]));
 const areaId=item=>item.areaId||areaNames.get(item.area)|| (item.restaurantId?areaId(byId.get(item.restaurantId)):item.baseRideId?areaId(byId.get(item.baseRideId)):null);
 const activeMembers=(item,s={})=>(item.characterMembers||[]).filter(member=>!s.visitDate||(!member.startDate||s.visitDate>=member.startDate)&&(!member.endDate||s.visitDate<=member.endDate));
 const tags=(item,s={})=>[...new Set([...(item.filterTags||[]),...activeMembers(item,s).flatMap(m=>m.tags),...(item.restaurantId?byId.get(item.restaurantId)?.filterTags||[]:[])])];
 const characters=(item,s={})=>[...new Set([...(item.characterTags||[]),...activeMembers(item,s).flatMap(m=>m.tags),...(item.restaurantId?byId.get(item.restaurantId)?.characterTags||[]:[])])];
 function preferenceRecord(item){if(!item.restaurantId)return item;const store=byId.get(item.restaurantId);return {...item,preferenceProfile:{...item.preferenceProfile,tags:[...new Map([...(item.preferenceProfile?.tags||[]),...(store?.preferenceProfile?.tags||[])].map(tag=>[tag.id,tag])).values()]}};}
 function rank(items,api,pref){return items.map((item,index)=>({item,index,score:api.evaluate(preferenceRecord(item),pref).score})).sort((a,b)=>b.score-a.score||a.index-b.index).map(row=>row.item);}
 function evaluate(item,s){
  if(item.category==='rides')return settingsApi.evaluate(item,s);
  const reasons=[],unknown=[];
  if(item.baseRideId){const ride=byId.get(item.baseRideId);if(ride){const result=settingsApi.evaluate(ride,s);reasons.push(...result.reasons);unknown.push(...result.unknown); }else reasons.push('関連ライドの条件が未確認です。');}
  if(item.category==='events'||item.subtype==='greeting'||item.seasonal&&item.operatingPeriod?.status==='provided'){
   const period=item.operatingPeriod;
   if(['verified','provided'].includes(period?.status)&&period.start&&period.end&&period.checkedAt&&period.sources?.length){if(s.visitDate&&(s.visitDate<period.start||s.visitDate>period.end))reasons.push('来園予定日は開催期間外です。');}
   else {unknown.push('開催日は未確定です。');if(item.category==='events'&&s.includeUndatedEvents===false)reasons.push('開催日未確定を含めない設定です。');}
   if(item.paidTicket===true&&s.includePaidEvents===false)reasons.push('別料金イベントを含めない設定です。');
  }
  if(item.guardianCondition?.primarySchoolGuardianRequired){if(s.guardianStatus==='primary-without')reasons.push('小学生以下の保護者同伴条件を満たしていません。');else if(s.guardianStatus==null)unknown.push('保護者同伴条件は未確認です。ライドの付き添いとは別の条件です。');}
  if(item.kind==='menu'&&s.maxPrice!=null){if(item.priceYen==null)reasons.push('価格が未確認です。');else if(item.priceYen>s.maxPrice)reasons.push('価格上限を超えています。');}
  if(item.category!=='areas'){
   unknown.push('当日の営業・開催・販売状況は未確認です。');
   if(s.includeUnknownOperations===false)reasons.push('営業未確認を含めない設定です。');
  }
  return {visible:reasons.length===0,reasons,unknown,heightStatus:'not-applicable',operationsUnknown:item.category!=='areas'};
 }
 function matches(item,filters={},s={}){return (!filters.tags?.length||filters.tags.some(tag=>tags(item,s).includes(tag)))&&(!filters.characters?.length||filters.characters.some(tag=>characters(item,s).includes(tag)))&&(!filters.areas?.length||filters.areas.includes(areaId(item)))&&(!filters.maxDuration||item.durationSeconds!=null&&item.durationSeconds<=Number(filters.maxDuration))&&(!filters.ticket?.length||filters.ticket.includes(item.paidTicket===true?'paid':item.paidTicket===false?'free':'unknown'));}
 function children(area){return all.filter(i=>i.kind!=='area'&&areaId(i)===area.id);}
 function search(discovery,query,s={}){const term=discovery.normalize(query);if(!term)return[];return all.filter(item=>activeMembers(item,s).some(member=>discovery.normalize(member.name).includes(term)) || discovery.search([item],query).length || discovery.normalize(areaLabel(item)).includes(term) || [...tags(item,s),...characters(item,s),...(item.preferenceProfile?.tags||[]).map(t=>t.id)].some(tag=>discovery.normalize(label(tag)).includes(term)) || Object.entries(item.officialFeatures||{}).some(([id,value])=>value.state==='present'&&discovery.normalize(featureLabels[id]).includes(term)) || item.restaurantId&&discovery.search([byId.get(item.restaurantId)],query).length);}
 const categoryItems=id=>all.filter(i=>i.category===id && i.kind!=='restaurant');
 const areaLabel=item=>extra.areas.find(a=>a.id===areaId(item))?.officialName||item.area||null;
 const information=item=>item.information||extra.rideInformation?.[item.id]||{verificationStatus:'unknown',fieldStatus:{}};
 const label=id=>extra.tagLabels[id]||id;
 return {all,byId,areaId,areaLabel,tags,characters,label,activeMembers,information,preferenceRecord,rank,evaluate,matches,children,categoryItems,restaurants:extra.restaurants,areas:extra.areas,formatTime,compactFeatures,search};
}
const api={create,formatTime,compactFeatures};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.UNIVA_PORTAL=api;
})(typeof window!=='undefined'?window:globalThis);
