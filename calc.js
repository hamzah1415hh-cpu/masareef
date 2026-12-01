/*
 * calc.js — الحسابات المالية والتواريخ (دوال نقية بدون IndexedDB)
 * كل المبالغ أعداد صحيحة بالهللة. ممنوع parseFloat في المبالغ.
 * التواريخ نصوص محلية بصيغة YYYY-MM-DD.
 */
(function (root) {
  'use strict';

  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  var FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

  // الحدود القصوى بالهللة
  var MAX_AMOUNT = 100000000;   // 1,000,000 ريال للمصروف والدخل الإضافي
  var MAX_SALARY = 1000000000;  // 10,000,000 ريال للراتب

  /* ---------- الأرقام ---------- */

  // تحويل الأرقام العربية والفارسية إلى إنجليزية، وتوحيد الفاصلة العشرية، وحذف فواصل الآلاف والمسافات
  function normDigits(input) {
    return String(input == null ? '' : input)
      .replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); })
      .replace(/[۰-۹]/g, function (d) { return String(FA_DIGITS.indexOf(d)); })
      .replace(/٫/g, '.')
      .replace(/[٬,\s‏‎]/g, '');
  }

  // تحويل نص المبلغ إلى هللة: { ok, value } أو { ok:false, error: 'empty'|'format'|'zero'|'max' }
  function toHalalas(input, max) {
    var s = normDigits(input);
    if (!s) return { ok: false, error: 'empty' };
    if (!/^\d+(\.\d{1,2})?$/.test(s)) return { ok: false, error: 'format' };
    var parts = s.split('.');
    var intPart = parts[0].replace(/^0+(?=\d)/, '');
    if (intPart.length > 12) return { ok: false, error: 'max' };
    var frac = ((parts[1] || '') + '00').slice(0, 2);
    var value = parseInt(intPart, 10) * 100 + parseInt(frac, 10);
    if (value <= 0) return { ok: false, error: 'zero' };
    var limit = max == null ? MAX_AMOUNT : max;
    if (value > limit) return { ok: false, error: 'max' };
    return { ok: true, value: value };
  }

  // عرض الهللة كنص: 123456 ← "1,234.56"
  function formatHalalas(h, noDecimals) {
    var neg = h < 0;
    var a = Math.abs(h);
    var riyals = Math.floor(a / 100);
    var cents = a % 100;
    var s = String(riyals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    if (!noDecimals) s += '.' + (cents < 10 ? '0' : '') + cents;
    return (neg ? '-' : '') + s;
  }

  /* ---------- التواريخ ---------- */

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(y, m, d) { return y + '-' + pad2(m) + '-' + pad2(d); }
  function parseYmd(s) {
    var p = String(s).split('-');
    return { y: +p[0], m: +p[1], d: +p[2] };
  }
  function isValidYmd(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s))) return false;
    var p = parseYmd(s);
    return p.m >= 1 && p.m <= 12 && p.d >= 1 && p.d <= daysInMonth(p.y, p.m);
  }
  // تاريخ اليوم من ساعة الجهاز المحلية (وليس toISOString لأنه UTC)
  function todayLocal(date) {
    var t = date || new Date();
    return ymd(t.getFullYear(), t.getMonth() + 1, t.getDate());
  }
  function daysInMonth(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function addMonths(y, m, n) {
    var t = y * 12 + (m - 1) + n;
    return { y: Math.floor(t / 12), m: (t % 12 + 12) % 12 + 1 };
  }
  function dayNumber(s) {
    var p = parseYmd(s);
    return Math.round(Date.UTC(p.y, p.m - 1, p.d) / 86400000);
  }
  function daysBetween(a, b) { return dayNumber(b) - dayNumber(a); }

  // الفترة المالية: start محسوب، end (يوم الراتب القادم) غير محسوب
  function periodFor(today, startDay) {
    var sd = Math.min(28, Math.max(1, startDay | 0 || 27));
    var t = parseYmd(today);
    var s = t.d >= sd ? { y: t.y, m: t.m } : addMonths(t.y, t.m, -1);
    var e = addMonths(s.y, s.m, 1);
    return { start: ymd(s.y, s.m, sd), end: ymd(e.y, e.m, sd), startDay: sd };
  }
  function shiftPeriod(period, n) {
    var s = parseYmd(period.start);
    var m = addMonths(s.y, s.m, n);
    return periodFor(ymd(m.y, m.m, period.startDay), period.startDay);
  }
  function inPeriod(date, p) { return date >= p.start && date < p.end; }

  /* ---------- المتكررة ---------- */

  function dueDate(y, m, day) { return ymd(y, m, Math.min(day, daysInMonth(y, m))); }
  function ymOf(date) { return String(date).slice(0, 7); }

  // الالتزامات القادمة: مفعّلة، موعدها بعد اليوم وقبل الراتب، وما انضافت لشهرها
  function upcomingRecurring(recurring, today, period) {
    var sum = 0;
    var t = parseYmd(today);
    (recurring || []).forEach(function (r) {
      if (!r.active) return;
      for (var k = 0; k <= 1; k++) {
        var mm = addMonths(t.y, t.m, k);
        var due = dueDate(mm.y, mm.m, r.dayOfMonth);
        var ym = ymOf(due);
        if (r.startYM && ym < r.startYM) continue;
        if ((r.lastAppliedYM || '') >= ym) continue;
        if (due > today && due < period.end) sum += r.amount;
      }
    });
    return sum;
  }

  // المصاريف المتكررة اللي حلّ موعدها وما انضافت: ترجع قائمة لكل متكرر
  function dueRecurringEntries(r, today) {
    if (!r.active) return [];
    var out = [];
    var t = parseYmd(today);
    var from = r.lastAppliedYM ? addMonths(+r.lastAppliedYM.slice(0, 4), +r.lastAppliedYM.slice(5, 7), 1)
                               : { y: +String(r.startYM || ymOf(today)).slice(0, 4), m: +String(r.startYM || ymOf(today)).slice(5, 7) };
    var guard = 0;
    while ((from.y < t.y || (from.y === t.y && from.m <= t.m)) && guard++ < 120) {
      var due = dueDate(from.y, from.m, r.dayOfMonth);
      if (due <= today) out.push({ date: due, ym: ymOf(due) });
      from = addMonths(from.y, from.m, 1);
    }
    return out;
  }


  // أول شهر يبدأ فيه المتكرر: إذا موعده هالشهر ما فات (أو اليوم) يبدأ هالشهر، وإلا الشهر الجاي
  function recurringStartYM(dayOfMonth, today) {
    var t = parseYmd(today);
    var dueThis = dueDate(t.y, t.m, dayOfMonth);
    if (dueThis >= today) return ymOf(today);
    var n = addMonths(t.y, t.m, 1);
    return n.y + '-' + pad2(n.m);
  }

  // مستوى الميزانية: none | ok | warn (80%+) | exact | over
  function budgetLevel(spent, budget) {
    if (budget == null) return 'none';
    if (spent > budget) return 'over';
    if (spent === budget) return 'exact';
    return spent * 10 >= budget * 8 ? 'warn' : 'ok';
  }

  // التنبيهات (F7): لكل تصنيف أو قسم وصل 80% أو 100% من ميزانيته في الفترة
  function budgetAlerts(o) {
    var out = [];
    var spentByCat = {};
    (o.expenses || []).forEach(function (e) { if (inPeriod(e.date, o.period)) spentByCat[e.categoryId] = (spentByCat[e.categoryId] || 0) + e.amount; });
    function push(kind, id, name, spent, budget) {
      if (budget == null) return;
      var th = spent >= budget ? 100 : spent * 10 >= budget * 8 ? 80 : 0;
      if (!th) return;
      out.push({ key: o.period.start + '|' + kind + '|' + id + '|' + th, kind: kind, id: id, name: name, threshold: th,
        pct: Math.floor(spent * 100 / budget), spent: spent, budget: budget });
    }
    (o.categories || []).forEach(function (c) {
      push('category', c.id, c.name, spentByCat[c.id] || 0, budgetFor(o.categoryBudgets, 'categoryId', c.id, o.period.start));
    });
    (o.sections || []).forEach(function (sec) {
      var sp = 0;
      (o.categories || []).forEach(function (c) { if (c.sectionId === sec.id) sp += spentByCat[c.id] || 0; });
      push('section', sec.id, sec.name, sp, budgetFor(o.sectionBudgets, 'sectionId', sec.id, o.period.start));
    });
    return out.sort(function (a, b) { return b.pct - a.pct; });
  }

  /* ---------- الملخصات ---------- */

  // الميزانية الفعّالة لفترة: آخر سجل fromPeriod <= بداية الفترة
  function budgetFor(records, ownerKey, ownerId, periodStart) {
    var best = null;
    (records || []).forEach(function (b) {
      if (b[ownerKey] !== ownerId || b.fromPeriod > periodStart) return;
      if (!best || b.fromPeriod > best.fromPeriod) best = b;
    });
    return best && best.amount > 0 ? best.amount : null;
  }

  // "باقي لك حتى الراتب" (F16 + F20): كل الأقسام
  function summarize(o) {
    var p = periodFor(o.today, o.startDay);
    var extra = 0, spent = 0;
    (o.incomes || []).forEach(function (i) { if (inPeriod(i.date, p)) extra += i.amount; });
    (o.expenses || []).forEach(function (e) { if (inPeriod(e.date, p)) spent += e.amount; });
    var salary = o.salary > 0 ? o.salary : 0;
    var upcoming = upcomingRecurring(o.recurring, o.today, p);
    var incomeTotal = salary + extra;
    var remaining = incomeTotal - spent - upcoming;
    var days = Math.max(1, daysBetween(o.today, p.end));
    var perDay = remaining > 0 ? Math.floor(remaining / days) : 0;
    var gauge = incomeTotal > 0 ? Math.min(1, Math.max(0, remaining / incomeTotal)) : null;
    return {
      period: p, salary: salary, extra: extra, incomeTotal: incomeTotal, spent: spent,
      upcoming: upcoming, remaining: remaining, days: days, perDay: perDay, gauge: gauge,
      hasIncome: incomeTotal > 0
    };
  }

  // ملخص القسم (F21 + F22)
  function sectionSummary(o) {
    var catIds = {};
    (o.categories || []).forEach(function (c) { if (c.sectionId === o.sectionId) catIds[c.id] = true; });
    var spent = 0, income = 0;
    (o.expenses || []).forEach(function (e) { if (catIds[e.categoryId] && inPeriod(e.date, o.period)) spent += e.amount; });
    (o.incomes || []).forEach(function (i) { if (i.sectionId === o.sectionId && inPeriod(i.date, o.period)) income += i.amount; });
    var budget = budgetFor(o.sectionBudgets, 'sectionId', o.sectionId, o.period.start);
    var diff = budget == null ? null : budget - spent;
    return {
      spent: spent, income: income, net: income - spent, budget: budget, diff: diff,
      ratio: budget ? spent / budget : null,
      level: budgetLevel(spent, budget)
    };
  }

  /* ---------- البحث ---------- */

  function normalizeSearch(s) {
    return normDigits(String(s || '')).toLowerCase()
      .replace(/[ً-ْـ]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/\s+/g, ' ').trim();
  }

  /* ---------- الفحص الذاتي ---------- */

  function selfTest() {
    var results = [];
    function eq(name, got, want) {
      var ok = JSON.stringify(got) === JSON.stringify(want);
      results.push({ name: name, ok: ok, got: got, want: want });
    }
    eq('أرقام عربية ١٢٫٥٠', toHalalas('١٢٫٥٠').value, 1250);
    eq('فاصلة آلاف عربية ١٠٬٢٠٠', toHalalas('١٠٬٢٠٠').value, 1020000);
    eq('صفر مرفوض', toHalalas('0').error, 'zero');
    eq('فاضي مرفوض', toHalalas('  ').error, 'empty');
    eq('سالب مرفوض', toHalalas('-5').error, 'format');
    eq('3 خانات عشرية مرفوضة', toHalalas('1.234').error, 'format');
    eq('9999999 فوق الحد', toHalalas('9999999').error, 'max');
    eq('1,000,000 بالضبط مقبول', toHalalas('1000000').value, 100000000);
    eq('0.1 + 0.2 = 0.30', formatHalalas(toHalalas('0.1').value + toHalalas('0.2').value), '0.30');
    eq('.5 مرفوض', toHalalas('.5').error, 'format');
    eq('عرض سالب', formatHalalas(-12000), '-120.00');
    eq('فترة 30 نوفمبر', periodFor('2026-11-30', 27), { start: '2026-11-27', end: '2026-12-27', startDay: 27 });
    eq('فترة 26 نوفمبر', periodFor('2026-11-26', 27).start, '2026-10-27');
    eq('يوم الراتب نفسه يبدأ فترة', periodFor('2026-12-27', 27).start, '2026-12-27');
    eq('الأيام للراتب', daysBetween('2026-11-30', '2026-12-27'), 27);
    eq('فترة يناير عبر السنة', periodFor('2027-01-05', 27).start, '2026-12-27');
    var s = summarize({
      today: '2026-11-30', startDay: 27, salary: 1000000,
      incomes: [{ date: '2026-11-28', amount: 20000 }, { date: '2026-11-26', amount: 99900 }],
      expenses: [{ date: '2026-11-30', amount: 346000 }, { date: '2026-11-29', amount: 62000 }, { date: '2026-11-20', amount: 50000 }],
      recurring: [
        { active: true, dayOfMonth: 1, amount: 250000, startYM: '2026-11' },
        { active: true, dayOfMonth: 15, amount: 34500, startYM: '2026-11' },
        { active: true, dayOfMonth: 27, amount: 120000, startYM: '2026-11' },
        { active: false, dayOfMonth: 5, amount: 9900, startYM: '2026-11' }
      ]
    });
    eq('مثال المالك: الدخل', s.incomeTotal, 1020000);
    eq('مثال المالك: الالتزامات', s.upcoming, 284500);
    eq('مثال المالك: الباقي', s.remaining, 327500);
    eq('مثال المالك: لك اليوم', s.perDay, 12129);
    var neg = summarize({ today: '2026-11-30', startDay: 27, salary: 10000, incomes: [], expenses: [{ date: '2026-11-30', amount: 20000 }], recurring: [] });
    eq('الباقي السالب: لك اليوم صفر', [neg.remaining, neg.perDay, neg.gauge], [-10000, 0, 0]);
    eq('بدون دخل', summarize({ today: '2026-11-30', startDay: 27, salary: 0 }).hasIncome, false);
    var sec = sectionSummary({
      sectionId: 'farm', period: periodFor('2026-11-30', 27),
      categories: [{ id: 'c1', sectionId: 'farm' }, { id: 'c2', sectionId: 'home' }],
      expenses: [{ categoryId: 'c1', date: '2026-11-30', amount: 62000 }, { categoryId: 'c2', date: '2026-11-30', amount: 5000 }],
      incomes: [{ sectionId: 'farm', date: '2026-11-29', amount: 100000 }],
      sectionBudgets: [{ sectionId: 'farm', fromPeriod: '2026-10-27', amount: 50000 }, { sectionId: 'farm', fromPeriod: '2026-12-27', amount: 70000 }]
    });
    eq('المزرعة: أكثر بـ 120', sec.diff, -12000);
    eq('المزرعة: الصافي ربح 380', sec.net, 38000);
    eq('المزرعة: المستوى', sec.level, 'over');
    eq('ميزانية الفترة السابقة ما تتغيّر', budgetFor([{ sectionId: 'f', fromPeriod: '2026-10-27', amount: 50000 }, { sectionId: 'f', fromPeriod: '2026-12-27', amount: 70000 }], 'sectionId', 'f', '2026-11-27'), 50000);
    eq('متكرر يوم 31 في فبراير', dueDate(2027, 2, 31), '2027-02-28');
    eq('متكررة فائتة 3 شهور', dueRecurringEntries({ active: true, dayOfMonth: 1, lastAppliedYM: '2026-08' }, '2026-11-30').map(function (x) { return x.date; }), ['2026-09-01', '2026-10-01', '2026-11-01']);
    eq('ما يتكرر بنفس الشهر', dueRecurringEntries({ active: true, dayOfMonth: 1, lastAppliedYM: '2026-11' }, '2026-11-30').length, 0);
    eq('البحث: فاتوره = فاتورة', normalizeSearch('فاتورة') === normalizeSearch('فاتوره'), true);
    eq('البحث: إيجار = ايجار', normalizeSearch('إيجار'), 'ايجار');
    eq('تاريخ غير صالح', isValidYmd('2026-02-30'), false);

    eq('بداية المتكرر: يوم 1 وفات ← الشهر الجاي', recurringStartYM(1, '2026-11-30'), '2026-12');
    eq('بداية المتكرر: يوم 30 اليوم ← هالشهر', recurringStartYM(30, '2026-11-30'), '2026-11');
    eq('بداية المتكرر: ديسمبر ← يناير', recurringStartYM(5, '2026-12-20'), '2027-01');
    eq('مستوى 80% بالضبط', budgetLevel(400, 500), 'warn');
    eq('مستوى 79%', budgetLevel(395, 500), 'ok');
    var al = budgetAlerts({ period: periodFor('2026-11-30', 27),
      categories: [{ id: 'g', name: 'بقالة', sectionId: 'h' }, { id: 'f', name: 'أعلاف', sectionId: 'fa' }],
      sections: [{ id: 'h', name: 'البيت' }, { id: 'fa', name: 'المزرعة' }],
      expenses: [{ categoryId: 'g', date: '2026-11-28', amount: 164000 }, { categoryId: 'f', date: '2026-11-29', amount: 62000 }],
      categoryBudgets: [{ categoryId: 'g', fromPeriod: '2026-11-27', amount: 200000 }],
      sectionBudgets: [{ sectionId: 'fa', fromPeriod: '2026-11-27', amount: 50000 }] });
    eq('التنبيهات: المزرعة 100 والبقالة 80', al.map(function (a) { return a.name + ':' + a.threshold; }), ['المزرعة:100', 'بقالة:80']);
    return results;
  }

  var api = {
    MAX_AMOUNT: MAX_AMOUNT, MAX_SALARY: MAX_SALARY,
    normDigits: normDigits, toHalalas: toHalalas, formatHalalas: formatHalalas,
    ymd: ymd, parseYmd: parseYmd, isValidYmd: isValidYmd, todayLocal: todayLocal, daysInMonth: daysInMonth, addMonths: addMonths,
    daysBetween: daysBetween, periodFor: periodFor, shiftPeriod: shiftPeriod, inPeriod: inPeriod,
    dueDate: dueDate, upcomingRecurring: upcomingRecurring, dueRecurringEntries: dueRecurringEntries,
    budgetFor: budgetFor, budgetLevel: budgetLevel, budgetAlerts: budgetAlerts, recurringStartYM: recurringStartYM, ymOf: ymOf, summarize: summarize, sectionSummary: sectionSummary,
    normalizeSearch: normalizeSearch, selfTest: selfTest
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Calc = api;
})(this);
