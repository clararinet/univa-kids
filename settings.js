/* 判定・入力検証・保存を描画から分離。個人設定はこの端末以外へ送信しない。 */
(function (root) {
  'use strict';
  const KEY = 'univa-kids.settings.v1';
  const defaults = () => ({ age: null, height: null, visitDate: '', accompanied: false, hideHeightMismatch: true, includeUnknownOperations: true, maxPrice: null, includePaidEvents: true, includeUndatedEvents: true, guardianStatus: null });
  function validate(raw) {
    const value = defaults();
    const errors = [];
    function number(key, label, min, max, decimals) {
      const text = raw[key] == null ? '' : String(raw[key]).trim();
      if (!text) return;
      const pattern = decimals ? /^\d+(\.\d)?$/ : /^\d+$/;
      const n = Number(text);
      if (!pattern.test(text) || !Number.isFinite(n) || n < min || n > max) {
        errors.push(`${label}は${min}〜${max}の${decimals ? '数値（小数第1位まで）' : '整数'}で入力してください。`);
      } else value[key] = n;
    }
    number('age', '年齢', 0, 120, false);
    number('height', '身長', 0.1, 300, true);
    const date = raw.visitDate == null ? '' : String(raw.visitDate);
    if (date) {
      const d = new Date(date + 'T00:00:00Z');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(d.getTime()) || d.toISOString().slice(0, 10) !== date) errors.push('来園予定日を正しい日付で入力してください。');
      else value.visitDate = date;
    }
    for (const key of ['accompanied', 'hideHeightMismatch', 'includeUnknownOperations']) {
      if (typeof raw[key] !== 'boolean') errors.push('表示設定の値が正しくありません。');
      else value[key] = raw[key];
    }
    if (raw.maxPrice != null && String(raw.maxPrice).trim() !== '') {
      const text=String(raw.maxPrice).trim();
      if (!/^\d+$/.test(text) || !Number.isSafeInteger(Number(text))) errors.push('価格上限は0以上の整数で入力してください。');
      else value.maxPrice=Number(text);
    }
    for (const key of ['includePaidEvents','includeUndatedEvents']) {
      if (raw[key]===undefined) continue; // 旧版の保存データを移行なしで読む。
      if (typeof raw[key]!=='boolean') errors.push('追加設定の値が正しくありません。');
      else value[key]=raw[key];
    }
    if(raw.guardianStatus!=null){if(!['primary-with','primary-without','secondary'].includes(raw.guardianStatus))errors.push('保護者同伴の設定が正しくありません。');else value.guardianStatus=raw.guardianStatus;}
    return { value, errors };
  }
  function load(storage) {
    try {
      const text = storage().getItem(KEY);
      if (text === null) return { value: defaults(), warning: '' };
      const raw = JSON.parse(text);
      if (!raw || raw.version !== 1 || !raw.settings) throw new Error('invalid');
      const result = validate(raw.settings);
      if (result.errors.length) throw new Error('invalid');
      return { value: result.value, warning: '' };
    } catch {
      return { value: defaults(), warning: '保存した設定を読み込めませんでした。未設定で表示します。この画面で設定し直せます。' };
    }
  }
  function save(storage, value) {
    try { storage().setItem(KEY, JSON.stringify({ version: 1, settings: value })); return true; } catch { return false; }
  }
  function reset(storage) {
    try { storage().removeItem(KEY); return true; } catch { return false; }
  }
  function evaluate(item, settings) {
    const reasons = [];
    const unknown = [];
    let heightStatus = settings.height === null ? 'unset' : 'matches-known';
    if (settings.height !== null) {
      const h = settings.height;
      const failures = [];
      if (item.minimumHeightStatus === 'restricted' && Number.isFinite(item.minimumHeightCm)) {
        if (h < item.minimumHeightCm) failures.push(`最低身長${item.minimumHeightCm}cmに達していません。`);
      } else if (item.minimumHeightStatus !== 'none') {
        unknown.push('最低身長条件が未確認です。');
        heightStatus = 'unknown';
      }
      if (Number.isFinite(item.maximumHeightCm) && h > item.maximumHeightCm) failures.push(`最大身長${item.maximumHeightCm}cmを超えています。`);
      if (Number.isFinite(item.unaccompaniedHeightCm)) {
        if (h < item.unaccompaniedHeightCm && !settings.accompanied) failures.push(`${item.unaccompaniedHeightCm}cm未満では条件を満たす付き添い者が必要です。`);
      } else if (!settings.accompanied) {
        unknown.push('単独利用可能身長が未確認です。');
        heightStatus = 'unknown';
      }
      // 単独利用可能身長とは別に付き添い境界が登録された場合も尊重する。
      const boundary = item.accompanimentConditions?.requiredBelowHeightCm;
      if (Number.isFinite(boundary) && h < boundary && !settings.accompanied && !failures.some(r => r.includes('付き添い'))) failures.push(`${boundary}cm未満では付き添い者が必要です。`);
      if (failures.length) heightStatus = 'fails';
      if (settings.hideHeightMismatch) reasons.push(...failures, ...(heightStatus === 'unknown' ? unknown : []));
    } else unknown.push('身長未設定のため身長条件を判定していません。');
    if (item.maximumHeightCm == null && item.maximumHeightStatus !== 'none') unknown.push('最大身長条件が未確認です。');
    if (item.ageConditions == null) unknown.push('年齢条件が未確認です。');
    if (item.accompanimentConditions?.additionalConditions == null) unknown.push('付き添い者の追加条件が未確認です。');
    unknown.push('身長以外の利用条件は公式サイトで確認してください。');
    // 年齢・期間は、根拠・確認日を持つ確認済みレコードのみ判定する。
    const verified = record => record?.status === 'verified' && record.checkedAt && record.sources?.length;
    if (verified(item.ageConditions) && settings.age !== null) {
      if (Number.isFinite(item.ageConditions.minimumAge) && settings.age < item.ageConditions.minimumAge) reasons.push('確認済みの最低年齢条件に達していません。');
      if (Number.isFinite(item.ageConditions.maximumAge) && settings.age > item.ageConditions.maximumAge) reasons.push('確認済みの最大年齢条件を超えています。');
    }
    const operation = item.operations;
    const operationsUnknown = operation ? !verified(operation) || !['permanent','seasonal','suspended','closed'].includes(operation.type) || operation.type === 'seasonal' && !verified(item.operatingPeriod) : !item.operatingPeriod?.start || item.suspension?.status === 'unverified';
    if (operationsUnknown) {
      unknown.push('来園日の営業状況が未確認です。');
      if (!settings.includeUnknownOperations) reasons.push('営業状況が未確認の施設を含めない設定です。');
    } else if (['suspended','closed'].includes(operation.type)) reasons.push('確認済みの休止・営業終了情報があります。');
    // 恒常/期間限定/休止/終了の種類はtype、確認状態はstatusで管理する。
    if (operation?.type === 'seasonal' && verified(item.operatingPeriod) && settings.visitDate) {
      const { start, end } = item.operatingPeriod;
      if (start && settings.visitDate < start || end && settings.visitDate > end) reasons.push('来園予定日は確認済み開催期間の外です。');
    }
    return { visible: reasons.length === 0, reasons, unknown, heightStatus, operationsUnknown };
  }
  const api = { KEY, defaults, validate, load, save, reset, evaluate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.UNIVA_SETTINGS = api;
})(typeof window !== 'undefined' ? window : globalThis);
