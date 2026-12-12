/* 公式特徴の共通ID・表記。未知をfalseとして扱わない。 */
(function(root){
'use strict';
const labels={stunts:'🤸 スタント',monsters:'👻 モンスター',loudSound:'🔊 おおきな おと',darkness:'🌑 くらい ところ',flashingLights:'⚡ ピカピカ',possibleWetness:'💦 みずが かかるかも',waterEffect:'💧 みずの えんしゅつ',fire:'🔥 ほのお',fog:'☁️ けむり・きり',rapidAcceleration:'💨 きゅうに はやくなる',acceleration:'💨 はやくなる',rapidDrop:'🎢 きゅうに おちる',descent:'↘️ くだる',ascent:'↗️ のぼる',rapidAscent:'↗️ きゅうに のぼる',gentleAscent:'↗️ ゆっくり のぼる',gentleDescent:'↘️ ゆっくり くだる',rapidStop:'✋ きゅうに とまる',stop:'✋ とまる',rotation:'🌀 ぐるぐる',rapidRotation:'🌀 きゅうに ぐるぐる',turning:'↪️ カーブ',rapidTurning:'↪️ きゅうな カーブ',shaking:'〰️ おおきく ゆれる',sidewaysShaking:'↔️ よこに ゆれる',tilting:'↗️ かたむく',highSpeed:'💨 はやい',slowMovement:'🐢 ゆっくり うごく',backwardMotion:'🔙 うしろむき',movingWalkway:'👣 うごく ゆか',userControlledMotion:'🕹️ じぶんで うごかす',music:'🎵 おんがく',scent:'👃 におい',bubbles:'🫧 シャボンだま',largeHeightDifference:'🏔️ おおきな たかさの さ',flyingPosture:'🪽 とぶ ポーズ',simulatedFlight:'🪽 とぶ たいけん',screenMotion:'🎞️ えいぞうと うごく',heat:'🔥 あつい かぜ',cold:'❄️ つめたい かぜ',scaryCharacters:'👻 こわい キャラクター',highPlace:'🏔️ たかい ばしょ'};
const unknown=()=>({state:'unknown',sourceUrls:[],checkedAt:null,provenance:'unverified'});
function get(item,id){const f=item.officialFeatures?.[id];return f&&['present','absent'].includes(f.state)&&f.sourceUrls?.length&&f.checkedAt?f:unknown();}
function present(item){return Object.keys(labels).filter(id=>get(item,id).state==='present');}
const dislikeMap={darkness:['darkness'],sound:['loudSound'],height:['highPlace','largeHeightDifference'],speed:['highSpeed','rapidAcceleration'],fear:['scaryCharacters'],wetness:['possibleWetness']};
const dislikeLabels={darkness:labels.darkness,sound:labels.loudSound,height:labels.highPlace,speed:labels.highSpeed,fear:labels.scaryCharacters,wetness:labels.possibleWetness};
const api={labels,unknown,get,present,dislikeMap,dislikeLabels};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.UNIVA_FEATURES=api;
})(typeof window!=='undefined'?window:globalThis);
