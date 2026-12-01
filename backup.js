/*
 * backup.js — النسخة الاحتياطية (F12)
 * التحقق دالة نقية: تفحص كل سجل قبل أي استبدال. الاستبدال نفسه في معاملة وحدة (db.js).
 */
(function (root) {
  'use strict';
  var FORMAT = 1;
  var STORES = ['settings', 'sections', 'categories', 'sectionBudgets', 'categoryBudgets', 'expenses', 'incomes',
    'incomeSources', 'recurring', 'documents', 'blobs', 'alertsShown'];
  var C = root.Calc || (typeof require === 'function' ? require('./calc.js') : null);

  function isStr(v, max) { return typeof v === 'string' && v.length > 0 && v.length <= (max || 200); }
  function optStr(v, max) { return v == null || v === '' || (typeof v === 'string' && v.length <= (max || 200)); }
  function isAmount(v, max) { return Number.isInteger(v) && v > 0 && v <= max; }
  function isDate(v) { return C.isValidYmd(v); }
  function isYM(v) { return typeof v === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(v); }
  function isColor(v) { return typeof v === 'string' && /^#[0-9A-Fa-f]{6}$/.test(v); }

  // يرجّع { ok, error, counts, data }
  function validate(obj) {
    function fail(msg) { return { ok: false, error: msg }; }
    if (!obj || typeof obj !== 'object') return fail('الملف مو نسخة احتياطية من التطبيق');
    if (obj.app !== 'masareef') return fail('الملف مو نسخة احتياطية من التطبيق');
    if (obj.format !== FORMAT) return fail('صيغة الملف غير معروفة (' + String(obj.format).slice(0, 10) + ')');
    var d = {};
    for (var i = 0; i < STORES.length; i++) {
      var v = obj[STORES[i]];
      if (v == null) v = [];
      if (!Array.isArray(v)) return fail('الملف تالف: ' + STORES[i]);
      d[STORES[i]] = v;
    }
    var ids = {}; var bad = null;
    function idx(name) { ids[name] = {}; d[name].forEach(function (r) { if (r && typeof r.id === 'string') ids[name][r.id] = true; }); }
    ['sections', 'categories', 'incomeSources', 'recurring', 'documents', 'blobs', 'expenses'].forEach(idx);
    function check(name, fn) {
      if (bad) return;
      for (var j = 0; j < d[name].length; j++) {
        var r = d[name][j];
        if (!r || typeof r !== 'object' || !fn(r)) { bad = 'الملف تالف: سجل رقم ' + (j + 1) + ' في ' + name; return; }
      }
    }
    var maxA = C.MAX_AMOUNT, maxS = C.MAX_SALARY;
    check('settings', function (r) {
      if (!isStr(r.key, 40)) return false;
      if (r.key === 'salary') return r.value === 0 || isAmount(r.value, maxS);
      if (r.key === 'startDay') return Number.isInteger(r.value) && r.value >= 1 && r.value <= 28;
      if (r.key === 'name') return optStr(r.value, 20);
      return true;
    });
    check('sections', function (r) { return isStr(r.id, 80) && isStr(r.name, 20) && isStr(r.icon, 20) && isColor(r.color); });
    if (!bad && !d.sections.length) bad = 'الملف تالف: ما فيه أقسام';
    check('categories', function (r) { return isStr(r.id, 80) && ids.sections[r.sectionId] && isStr(r.name, 20) && isStr(r.icon, 20) && isColor(r.color); });
    check('sectionBudgets', function (r) { return isStr(r.id, 80) && ids.sections[r.sectionId] && isDate(r.fromPeriod) && (r.amount === 0 || isAmount(r.amount, maxA)); });
    check('categoryBudgets', function (r) { return isStr(r.id, 80) && ids.categories[r.categoryId] && isDate(r.fromPeriod) && (r.amount === 0 || isAmount(r.amount, maxA)); });
    check('expenses', function (r) {
      return isStr(r.id, 80) && ids.categories[r.categoryId] && isAmount(r.amount, maxA) && isDate(r.date) && optStr(r.note, 120)
        && (r.docId == null || ids.documents[r.docId]) && (r.recurringId == null || ids.recurring[r.recurringId] || typeof r.recurringId === 'string');
    });
    check('incomeSources', function (r) { return isStr(r.id, 80) && isStr(r.name, 20); });
    check('incomes', function (r) {
      return isStr(r.id, 80) && isAmount(r.amount, maxA) && isDate(r.date) && ids.incomeSources[r.sourceId]
        && (r.sectionId == null || ids.sections[r.sectionId]) && optStr(r.note, 80);
    });
    check('recurring', function (r) {
      return isStr(r.id, 80) && ids.categories[r.categoryId] && isAmount(r.amount, maxA) && Number.isInteger(r.dayOfMonth) && r.dayOfMonth >= 1 && r.dayOfMonth <= 31
        && typeof r.active === 'boolean' && (r.lastAppliedYM == null || r.lastAppliedYM === '' || isYM(r.lastAppliedYM)) && (r.startYM == null || isYM(r.startYM)) && optStr(r.name, 40);
    });
    check('blobs', function (r) { return isStr(r.id, 80) && typeof r.data === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(r.data) && r.data.length < 15000000; });
    check('documents', function (r) {
      return isStr(r.id, 80) && ['bill', 'warranty', 'contract', 'other'].indexOf(r.type) >= 0 && isStr(r.title, 80) && isDate(r.date)
        && ids.blobs[r.blobId] && (r.expenseId == null || ids.expenses[r.expenseId]) && (r.categoryId == null || ids.categories[r.categoryId]);
    });
    check('alertsShown', function (r) { return isStr(r.key, 200); });
    if (bad) return fail(bad);
    return { ok: true, data: d, counts: { expenses: d.expenses.length, documents: d.documents.length, sections: d.sections.length, incomes: d.incomes.length } };
  }

  var api = { FORMAT: FORMAT, STORES: STORES, validate: validate };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Backup = api;
})(this);
