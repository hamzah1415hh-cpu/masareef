/*
 * app.js — شاشات التطبيق (الدفعة الأولى)
 * قاعدة أمان: أي نص من المستخدم يُعرض كنص (createTextNode)، ممنوع innerHTML.
 */
(function () {
  'use strict';
  var C = window.Calc;
  var DB = window.DB;

  /* ---------- النصوص ---------- */
  var TEXT = {
    appName: 'مصاريف البيت',
    morning: 'صباح الخير', evening: 'مساء الخير', welcome: 'أهلاً فيك',
    all: 'الكل', general: 'عام',
    remainingLabel: 'باقي لك حتى الراتب', today: 'لك اليوم', daysToSalary: 'يوم للراتب',
    overIncome: 'تجاوزتوا الدخل بـ', income: 'الدخل', spent: 'صرفت', upcoming: 'التزامات قادمة',
    addIncome: 'إضافة دخل', addSalaryCta: 'أضف راتبك', addSalaryHint: 'أضف راتبك ونحسب لك كم تقدر تصرف كل يوم',
    period: 'الفترة', budget: 'الميزانية', noBudget: 'بدون ميزانية', sectionDetails: 'تفاصيل القسم',
    spentOfBudget: 'صرفت من ميزانية', less: 'صرفت أقل بـ', more: 'صرفت أكثر بـ', exact: 'وصلت الميزانية بالضبط',
    remainingAll: 'باقي لك (الكل)', sections: 'الأقسام', sameIncome: 'كلها تنخصم من نفس الدخل',
    recent: 'آخر المصاريف', noExpenses: 'ما فيه مصاريف للحين', noExpensesHint: 'سجّل أول مصروف من زر + تحت، بضغطة وحدة.',
    newExpense: 'مصروف جديد', amount: 'المبلغ', category: 'التصنيف', section: 'القسم', date: 'التاريخ', note: 'ملاحظة أو اسم المحل (اختياري)',
    save: 'حفظ', saved: 'انحفظ', chooseCategory: 'اختر التصنيف', futureDate: 'التاريخ ما يكون بعد اليوم', badDate: 'اختر تاريخ صحيح',
    errors: { empty: 'اكتب المبلغ', format: 'اكتب رقم صحيح، وخانتين بعد الفاصلة كحد أقصى', zero: 'المبلغ لازم يكون أكبر من صفر', max: 'المبلغ أكبر من الحد المسموح' },
    incomeTitle: 'الدخل', incomeOfPeriod: 'دخل الفترة', salary: 'الراتب', salaryFixed: 'ثابت كل فترة · من الإعدادات',
    extraIncome: 'دخل إضافي', noExtra: 'ما فيه دخل إضافي هالفترة', source: 'المصدر', newSource: '+ مصدر جديد',
    sourceName: 'اسم المصدر', chooseSource: 'اختر المصدر', countsFor: 'يُحسب لـ', saveIncome: 'حفظ الدخل', sourceExists: 'المصدر موجود',
    deleteIncomeQ: 'حذف هذا الدخل؟', delete: 'حذف', cancel: 'إلغاء', cantUndo: 'ما تقدر ترجعه بعد الحذف.',
    settings: 'الإعدادات', yourName: 'اسمك', monthlySalary: 'الراتب الشهري', salaryHint: 'ينضاف تلقائياً كل فترة',
    salaryDay: 'يوم الراتب (بداية الشهر)', day: 'يوم', sectionBudgets: 'ميزانية الأقسام', renewsHint: 'تتجدّد تلقائياً كل فترة',
    selfTest: 'فحص الحسابات', selfTestOk: 'كل الفحوصات نجحت', version: 'الإصدار 1.0.0',
    soon: 'هذي الشاشة في الدفعة الجاية', expenses: 'المصاريف', docs: 'المستندات', report: 'التقرير', home: 'الرئيسية',
    back: 'رجوع', close: 'إغلاق', settingsSaved: 'انحفظت الإعدادات', storageFull: 'مساحة الجوال ما تكفي، ما انحفظ شي', genericError: 'صار خطأ، ما انحفظ شي. جرّب مرة ثانية',
    installTitle: 'ثبّت التطبيق أولاً', installBody: 'عشان تنحفظ مصاريفك بأمان، أضف التطبيق للشاشة الرئيسية. التسجيل من Safari مقفل لأن بياناته منفصلة وممكن تنمسح.',
    install1: 'اضغط زر المشاركة في Safari', install1b: 'إذا ما لقيته، اضغط ••• ثم «مشاركة»',
    install2: 'اختر «إضافة إلى الشاشة الرئيسية»', install2b: 'انزل في القائمة إذا ما ظهرت',
    install3: 'اضغط «إضافة»، وافتح التطبيق من أيقونته دائماً', installNote: 'افتح الرابط من Safari نفسه، مو من واتساب أو متصفح ثاني.',
    noDb: 'المتصفح ما يدعم التخزين. افتح التطبيق من Safari.',
    months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    weekdays: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    yesterday: 'أمس', todayWord: 'اليوم', am: 'ص', pm: 'م',
    incomeOf: 'دخل', net: 'الصافي',
    photo: 'الفاتورة', optional: '(اختياري)', takePhoto: 'صوّر الفاتورة', fromPhotos: 'من الصور', retake: 'إعادة التصوير', removePhoto: 'حذف',
    photoAttached: 'انرفقت الفاتورة', photoFail: 'ما قدرنا نقرأ الصورة، جرّب مرة ثانية', viewReceipt: 'عرض الفاتورة',
    editExpense: 'تعديل المصروف', edit: 'تعديل', deleteExpenseQ: 'حذف هذا المصروف؟', operations: 'عملية', noExpensesPeriod: 'ما فيه مصاريف في هالفترة',
    budgets: 'الميزانيات', monthlyBudgetOf: 'ميزانية الشهرية', categoryBudgets: 'ميزانية التصنيفات', none: 'بدون',
    catSumOver: 'مجموع ميزانيات التصنيفات أكبر من ميزانية القسم', sum: 'المجموع',
    recurring: 'المصاريف المتكررة', recurringHint: 'تنضاف تلقائياً في يومها كل شهر', upcomingBefore: 'التزامات قادمة قبل الراتب',
    newRecurring: 'مصروف متكرر جديد', recName: 'الاسم (مثل: إيجار الشقة)', dayOfMonth: 'يوم الشهر', next: 'القادم', paused: 'موقوف',
    beforeSalary: 'قبل الراتب', everyMonth: 'كل شهر', deleteRecurringQ: 'حذف هذا المتكرر؟', keepsPast: 'اللي انضاف قبل يبقى.',
    noRecurring: 'ما فيه مصاريف متكررة', backup: 'النسخة الاحتياطية', exportBackup: 'تصدير نسخة احتياطية', importBackup: 'استيراد نسخة',
    lastBackup: 'آخر نسخة', never: 'ما فيه', usage: 'المساحة المستخدمة', mb: 'ميجابايت', importReplaces: 'الاستيراد يستبدل كل البيانات الحالية.',
    replaceQ: 'استبدال بياناتك الحالية؟', replace: 'استبدال', imported: 'انستوردت النسخة', exported: 'انصدّرت النسخة',
    badFile: 'الملف مو نسخة احتياطية صحيحة', onlyThisPhone: 'بياناتك على هذا الجوال فقط.',
    alertReached: 'وصل', overShort: 'تجاوز', categoriesOf: 'تصنيفات', ofBudget: 'من ميزانيته', overBudget: 'تجاوز ميزانيته', dismiss: 'إخفاء التنبيه',
    doc: 'مستند', newDoc: 'مستند جديد', searchDocs: 'ابحث: كهرباء، ضمان، صيدلية…', docType: 'النوع', docTitle: 'العنوان (مثل: ضمان الثلاجة)',
    docTitleReq: 'اكتب العنوان', docPhotoReq: 'صوّر المستند أو اختره من الصور', warrantyEnds: 'ينتهي الضمان', noteOpt: 'ملاحظة (اختياري)',
    noDocs: 'ما فيه مستندات بعد', noDocsHint: 'صوّر فاتورة مع أي مصروف، أو أضف ضمان من زر «مستند».', noResultsFor: 'ما لقينا نتيجة لـ', tryOther: 'جرّب كلمة ثانية أو اختر «الكل».',
    deleteDocQ: 'حذف هذا المستند؟', deleteDocLinked: 'تنحذف الصورة فقط، والمصروف يبقى.',
    noReport: 'ما فيه مصاريف في هالفترة', sectionsVsBudget: 'الأقسام مقابل ميزانيتها', vsPrevious: 'مقارنة بالفترة السابقة',
    spentLess: 'صرفتوا أقل بـ', spentMore: 'صرفتوا أكثر بـ', samePrev: 'نفس الفترة السابقة', previous: 'السابقة', lessShort: 'أقل بـ', moreShort: 'أكثر بـ',
    manageTitle: 'الأقسام والتصنيفات', manageHint: 'اضغط على قسم أو تصنيف لتعديله.', categoriesCount: 'تصنيفات', archived: 'مؤرشف',
    addSection: 'إضافة قسم', editSection: 'تعديل القسم', sectionName: 'اسم القسم (مثل: الاستراحة)', addCategory: '+ تصنيف', editCategory: 'تعديل التصنيف',
    categoryName: 'اسم التصنيف', iconLabel: 'الأيقونة', colorLabel: 'اللون', nameReq: 'اكتب الاسم', nameLong: '20 حرف كحد أقصى', nameUsed: 'الاسم مستخدم',
    otherCat: 'أخرى', unarchive: 'إرجاع القسم', archiveSection: 'أرشفة القسم', deleteSection: 'حذف القسم', archivedToast: 'انأرشف القسم',
    archiveHint: 'القسم فيه مصاريف، فينأرشف بدل الحذف: يختفي من الرئيسية ويبقى في التقارير و«باقي لك».', lastSection: 'لازم يبقى قسم واحد على الأقل.',
    deleteCategory: 'حذف التصنيف', deleteCategoryQ: 'حذف هذا التصنيف؟', moveToOther: 'مصروف بتنتقل إلى «أخرى».', otherFixed: '«أخرى» ما ينحذف.', profit: 'ربح', loss: 'خسارة', of: 'من'
  };

  /* ---------- الأيقونات ---------- */
  var ICON = {
    house: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    farm: 'M3 21V11l9-6 9 6v10M3 21h18M9 21v-6h6v6M12 5V2',
    grocery: 'M3 4h2l2.4 11h10.2L20 8H6.2M9 20h.01M17 20h.01',
    bills: 'M13 2 4 14h7l-1 8 9-12h-7z',
    rent: 'M4 11 12 4l8 7v9H4zM10 20v-5h4v5',
    car: 'M4 15v-3l2.2-5h11.6L20 12v3M3 15h18v3H3zM7.5 19h.01M16.5 19h.01',
    school: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7',
    health: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
    fun: 'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z',
    other: 'M6 12h.01M12 12h.01M18 12h.01',
    horse: 'M6 21v-6L3 13l4-8 5 1 5 3 3 6-3 1-3-3-2 1v7',
    sheep: 'M6 14a3 3 0 0 1 0-6 3 3 0 0 1 5-2 3 3 0 0 1 5 1 3 3 0 0 1 2 6zM8 14v5M15 14v5',
    feed: 'M12 21V8M12 8c-2-1-3-3-3-5 2 0 3 2 3 5zM12 8c2-1 3-3 3-5-2 0-3 2-3 5zM12 14c-2-1-3-3-3-5M12 14c2-1 3-3 3-5M12 19c-2-1-3-3-3-5M12 19c2-1 3-3 3-5',
    vet: 'M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z',
    labor: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6',
    fix: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6',
    plus: 'M12 5v14M5 12h14', close: 'M6 6l12 12M18 6 6 18', back: 'm9 6 6 6-6 6', next: 'm15 6-6 6 6 6',
    list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
    doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
    pie: 'M21 12A9 9 0 1 1 12 3v9zM15 3.5A9 9 0 0 1 20.5 9H15z',
    up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6', alert: 'M12 3 2 20h20zM12 10v4M12 17h.01',
    share: 'M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1', addHome: 'M4 4h16v16H4zM12 8v8M8 12h8',
    camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7',
    image: 'M3 4h18v16H3zM9 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4M21 16l-5-5-9 9',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M20 20l-4-4',
    receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
    repeat: 'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3', pencil: 'M4 20h4L19 9l-4-4L4 16z',
    exportI: 'M12 15V3M8 7l4-4 4 4M5 13v8h14v-8', importI: 'M12 3v12M8 11l4 4 4-4M5 13v8h14v-8', wallet: 'M3 6h18v14H3zM16 14h2M3 10h18', check: 'm5 12 5 5L20 7',
    riyal: 'M8.5 3.5v13.5M14.5 3.5v11c0 3-1.8 4.8-4.8 5.5M3.5 12.2l17-3.6M3.5 16.6l11-2.3M15.6 19.8l4.9-1.1'
  };

  /* ---------- أدوات بناء الواجهة (بدون innerHTML) ---------- */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function h(tag, attrs) {
    var el = document.createElement(tag);
    setAttrs(el, attrs);
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function setAttrs(el, attrs) {
    if (!attrs) return;
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'class') el.setAttribute('class', v);
      else if (k === 'style' && typeof v === 'object') Object.keys(v).forEach(function (p) { el.style.setProperty(p, v[p]); });
      else if (k === 'value') el.value = v;
      else el.setAttribute(k, v === true ? '' : String(v));
    });
  }
  function append(el, child) {
    if (child == null || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(el, c); }); return; }
    el.appendChild(typeof child === 'object' ? child : document.createTextNode(String(child)));
  }
  function icon(name, size, sw, label) {
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('width', size || 22); s.setAttribute('height', size || 22);
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', sw || 1.9); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    if (label) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', label); } else s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(SVGNS, 'path'); p.setAttribute('d', ICON[name] || ICON.other);
    s.appendChild(p);
    return s;
  }
  // المبلغ مع رمز الريال (مؤقت حتى نضيف ملف الرمز الرسمي)
  function money(halalas, size, noDecimals) {
    return h('span', { class: 'num', style: { display: 'inline-flex', 'align-items': 'center', gap: '4px' } },
      C.formatHalalas(halalas, noDecimals), icon('riyal', size || 13, 2.6), h('span', { class: 'sr' }, 'ريال'));
  }
  function circle(color, iconName, size, isz) {
    return h('span', { class: 'circle', style: { width: (size || 42) + 'px', height: (size || 42) + 'px', 'border-radius': ((size || 42) / 2) + 'px', background: color + '1F', color: color } }, icon(iconName, isz || 20));
  }

  /* ---------- الحالة ---------- */
  var data = null;
  var ui = { section: 'all', incomeOffset: 0, expOffset: 0, expSection: 'all', budgetSection: null, editId: null };
  var root = document.getElementById('app');

  function findCat(id) { return data.categories.filter(function (c) { return c.id === id; })[0]; }
  function findSec(id) { return data.sections.filter(function (s) { return s.id === id; })[0]; }
  function activeSections() { return data.sections.filter(function (s) { return !s.archived; }); }
  function today() { return C.todayLocal(); }

  function reload() { return DB.loadAll().then(function (d) { data = d; ui.section = d.settings.lastSectionId || 'all'; }); }

  function toast(msg) {
    var t = h('div', { class: 'toast', role: 'status' }, msg);
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }
  function saveError(err) {
    var full = err && (err.name === 'QuotaExceededError' || /quota/i.test(String(err.message)));
    toast(full ? TEXT.storageFull : TEXT.genericError);
  }

  /* ---------- التواريخ للعرض ---------- */
  function fmtDate(s, withYear) {
    var p = C.parseYmd(s);
    return p.d + ' ' + TEXT.months[p.m - 1] + (withYear ? ' ' + p.y : '');
  }
  function fmtPeriod(p) {
    // آخر يوم في الفترة = اليوم اللي قبل يوم الراتب
    var e = C.parseYmd(p.end);
    var last = new Date(Date.UTC(e.y, e.m - 1, e.d - 1));
    return fmtDate(p.start) + ' – ' + last.getUTCDate() + ' ' + TEXT.months[last.getUTCMonth()];
  }
  function weekday(s) { var p = C.parseYmd(s); return TEXT.weekdays[new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay()]; }
  function relDay(s) {
    var d = C.daysBetween(s, today());
    if (d === 0) return TEXT.todayWord;
    if (d === 1) return TEXT.yesterday;
    if (d > 1 && d < 7) return weekday(s);
    return fmtDate(s);
  }
  function timeOf(iso) {
    var t = new Date(iso);
    var hr = t.getHours(), mn = t.getMinutes();
    var suf = hr < 12 ? TEXT.am : TEXT.pm;
    var h12 = hr % 12 || 12;
    return h12 + ':' + (mn < 10 ? '0' : '') + mn + ' ' + suf;
  }

  /* ---------- الهيكل العام ---------- */
  function isStandalone() {
    return window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  }
  function go(route) { if (location.hash === '#' + route) render(); else location.hash = route; }

  function render() {
    var route = (location.hash || '#home').slice(1);
    root.textContent = '';
    var screens = { home: homeScreen, add: addScreen, income: incomeScreen, settings: settingsScreen, expenses: expensesScreen, budgets: budgetsScreen, recurring: recurringScreen, docs: docsScreen, report: reportScreen, manage: manageScreen };
    if (route !== 'docs') freeThumbs();
    if (route !== 'add') ui.editId = null;
    root.appendChild((screens[route] || homeScreen)());
    if (route !== 'add') root.appendChild(nav(route));
    window.scrollTo(0, 0);
  }

  function nav(route) {
    function tab(name, label, ic, active, soon) {
      var attrs = { class: 'tab' + (soon ? ' soon' : '') };
      if (active) attrs['aria-current'] = 'page';
      if (soon) { attrs.onclick = function () { toast(TEXT.soon); }; attrs['aria-disabled'] = 'true'; return h('button', attrs, icon(ic, 22, 1.8), label); }
      attrs.href = '#' + name;
      return h('a', attrs, icon(ic, 22, 1.8), label);
    }
    return h('nav', { class: 'nav', 'aria-label': 'التنقل' },
      tab('home', TEXT.home, 'house', route === 'home'),
      tab('expenses', TEXT.expenses, 'list', route === 'expenses'),
      h('a', { class: 'fab press', href: '#add', 'aria-label': 'أضف مصروف' }, icon('plus', 26, 2.6)),
      tab('docs', TEXT.docs, 'doc', route === 'docs'),
      tab('report', TEXT.report, 'pie', route === 'report'));
  }

  function topbar(title, backTo) {
    return h('div', { class: 'topbar' },
      backTo ? h('a', { class: 'iconbtn press', href: '#' + backTo, 'aria-label': TEXT.back }, icon('back', 20, 2)) : null,
      h('h1', null, title));
  }

  function sectionTabs(selected, includeAll, onPick) {
    var items = (includeAll ? [{ id: 'all', name: TEXT.all }] : []).concat(activeSections());
    return h('div', { class: 'tabs', role: 'tablist', 'aria-label': TEXT.section },
      items.map(function (s) {
        return h('button', { class: 'press', role: 'tab', 'aria-selected': String(selected === s.id), onclick: function () { onPick(s.id); } }, s.name);
      }));
  }

  /* ---------- العداد النصف دائري ---------- */
  var ARC = 'M280 150 A130 130 0 0 0 20 150';
  var ARC_LEN = 408.4;
  function gauge(fraction, color, label, children) {
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', '0 0 300 160'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', label);
    function arc(stroke, dash) {
      var p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('d', ARC); p.setAttribute('fill', 'none'); p.setAttribute('stroke', stroke);
      p.setAttribute('stroke-width', '14'); p.setAttribute('stroke-linecap', 'round');
      if (dash) p.setAttribute('stroke-dasharray', dash);
      return p;
    }
    s.appendChild(arc('rgba(255,255,255,0.12)'));
    if (fraction > 0) s.appendChild(arc(color, (fraction * ARC_LEN).toFixed(1) + ' ' + ARC_LEN));
    return h('div', { class: 'gauge' }, s, h('div', { class: 'gauge-text' }, children));
  }

  // حلقة صغيرة حول أيقونة التصنيف
  function ring(frac, color, inner) {
    var L = 150.8;
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', '0 0 54 54'); s.setAttribute('width', '54'); s.setAttribute('height', '54'); s.setAttribute('aria-hidden', 'true');
    s.setAttribute('class', 'ring-svg');
    function c(stroke, dash) {
      var e = document.createElementNS(SVGNS, 'circle');
      e.setAttribute('cx', '27'); e.setAttribute('cy', '27'); e.setAttribute('r', '24'); e.setAttribute('fill', 'none');
      e.setAttribute('stroke', stroke); e.setAttribute('stroke-width', '3.5'); e.setAttribute('stroke-linecap', 'round');
      if (dash) { e.setAttribute('stroke-dasharray', dash); e.setAttribute('transform', 'rotate(-90 27 27)'); }
      return e;
    }
    s.appendChild(c('var(--line)'));
    if (frac > 0) s.appendChild(c(color, (frac * L).toFixed(1) + ' ' + L));
    return h('span', { class: 'ring' }, s, inner);
  }

  /* ---------- الرئيسية ---------- */
  function homeScreen() {
    var t = today();
    var hr = new Date().getHours();
    var name = (data.settings.name || '').trim();
    var greet = (hr < 12 ? TEXT.morning : TEXT.evening) + (name ? '، ' + name : '');
    var sum = C.summarize({ today: t, startDay: data.settings.startDay, salary: data.settings.salary, incomes: data.incomes, expenses: data.expenses, recurring: data.recurring });
    var sec = ui.section !== 'all' && findSec(ui.section) && !findSec(ui.section).archived ? findSec(ui.section) : null;
    if (!sec) ui.section = 'all';

    var screen = h('main', { class: 'screen' },
      h('header', { class: 'topbar' },
        h('div', { class: 'greet' }, h('b', null, name || data.expenses.length ? greet : TEXT.welcome), h('span', null, weekday(t) + '، ' + fmtDate(t))),
        h('a', { class: 'iconbtn press', href: '#settings', 'aria-label': TEXT.settings }, icon('user', 22, 1.8))),
      (function () { var t = sectionTabs(ui.section, true, function (id) { ui.section = id; DB.setSetting('lastSectionId', id); render(); });
        t.appendChild(h('a', { class: 'tab-add press', href: '#manage', 'aria-label': TEXT.addSection }, icon('plus', 20, 2.4))); return t; })(),
      sec ? sectionHero(sec, sum) : allHero(sum));

    // التنبيه (F7): يظهر مرة وحدة لكل حد في الفترة
    var shown = {};
    (data.alertsShown || []).forEach(function (a) { shown[a.key] = true; });
    var alerts = C.budgetAlerts({ period: sum.period, categories: data.categories, sections: activeSections(), expenses: data.expenses,
      categoryBudgets: data.categoryBudgets, sectionBudgets: data.sectionBudgets }).filter(function (a) { return !shown[a.key]; });
    if (alerts.length) {
      var al = alerts[0];
      var keys = [al.key];
      if (al.threshold === 100) keys.push(al.key.replace(/\|100$/, '|80'));
      var recs = keys.map(function (k) { return { store: 'alertsShown', value: { key: k, at: new Date().toISOString() } }; });
      DB.putMany(recs).then(function () { recs.forEach(function (r) { data.alertsShown.push(r.value); }); }).catch(function () {});
      var msg = al.pct > 100 ? al.name + ' ' + TEXT.overBudget + ' (' + al.pct + '%)' : al.name + ' ' + TEXT.alertReached + ' ' + al.pct + '% ' + TEXT.ofBudget;
      var noteEl = h('div', { class: 'notice warn', role: 'status' }, icon('alert', 20, 2), h('span', { style: { flex: '1', 'font-weight': '600' } }, msg),
        h('button', { class: 'iconbtn press', style: { background: 'none', 'box-shadow': 'none', color: 'inherit' }, 'aria-label': TEXT.dismiss, onclick: function () { noteEl.remove(); } }, icon('close', 18, 2)));
      screen.appendChild(noteEl);
    }

    if (sec) {
      var spentBy = {};
      data.expenses.forEach(function (e) { if (C.inPeriod(e.date, sum.period)) spentBy[e.categoryId] = (spentBy[e.categoryId] || 0) + e.amount; });
      var tiles = data.categories.filter(function (c) { return c.sectionId === sec.id && !c.archived; }).map(function (c) {
        var b = C.budgetFor(data.categoryBudgets, 'categoryId', c.id, sum.period.start);
        var sp = spentBy[c.id] || 0;
        var lvl = C.budgetLevel(sp, b);
        var frac = b ? Math.min(1, sp / b) : 0;
        var color = lvl === 'over' || lvl === 'exact' ? 'var(--danger)' : lvl === 'warn' ? 'var(--warn)' : c.color;
        var label = b ? (lvl === 'over' ? TEXT.overShort : Math.floor(sp * 100 / b) + '%') : C.formatHalalas(sp, true);
        return h('a', { class: 'tile press', href: '#expenses', onclick: function () { ui.expSection = sec.id; ui.expOffset = 0; } },
          ring(frac, color, circle(c.color, c.icon, 40, 19)), h('b', null, c.name),
          h('span', { class: 'num', style: { color: lvl === 'over' ? 'var(--danger-ink)' : lvl === 'warn' ? 'var(--warn-ink)' : 'var(--muted)', 'font-weight': lvl === 'over' || lvl === 'warn' ? '700' : '500' } }, label));
      });
      screen.appendChild(h('div', { class: 'section-title' }, h('h2', null, TEXT.categoriesOf + ' ' + sec.name), h('a', { href: '#budgets', onclick: function () { ui.budgetSection = sec.id; } }, TEXT.budgets)));
      screen.appendChild(h('div', { class: 'cat-grid' }, tiles));
    }

    if (!sec) {
      var cards = activeSections().map(function (s) {
        var ss = C.sectionSummary({ sectionId: s.id, period: sum.period, categories: data.categories, expenses: data.expenses, incomes: data.incomes, sectionBudgets: data.sectionBudgets });
        var pct = ss.budget ? Math.min(100, Math.round(ss.spent / ss.budget * 100)) : 0;
        var over = ss.level === 'over';
        return h('button', { class: 'sec-card press', onclick: function () { ui.section = s.id; DB.setSetting('lastSectionId', s.id); render(); } },
          h('span', { style: { display: 'flex', 'align-items': 'center', gap: '8px' } }, circle(s.color, s.icon, 34, 18), h('b', null, s.name)),
          h('span', { class: 'num', style: { 'font-size': '13px', color: 'var(--muted)' } },
            C.formatHalalas(ss.spent, true) + (ss.budget ? ' ' + TEXT.of + ' ' + C.formatHalalas(ss.budget, true) : '')),
          h('span', { class: 'bar' }, h('i', { style: { width: pct + '%', background: over ? 'var(--danger)' : ss.level === 'warn' ? 'var(--warn)' : s.color } })),
          h('span', { style: { 'font-size': '13px', 'font-weight': '700', color: over ? 'var(--danger-ink)' : ss.level === 'none' ? 'var(--muted)' : 'var(--link)' } }, diffText(ss)));
      });
      screen.appendChild(h('div', { class: 'section-title' }, h('h2', null, TEXT.sections), h('span', { style: { 'font-size': '13px', color: 'var(--muted)' } }, TEXT.sameIncome)));
      screen.appendChild(h('div', { class: 'sec-cards' }, cards));
    }

    // آخر المصاريف
    var catIds = null;
    if (sec) { catIds = {}; data.categories.forEach(function (c) { if (c.sectionId === sec.id) catIds[c.id] = true; }); }
    var recent = data.expenses.filter(function (e) { return !catIds || catIds[e.categoryId]; })
      .sort(function (a, b) { return a.date === b.date ? (a.createdAt < b.createdAt ? 1 : -1) : (a.date < b.date ? 1 : -1); }).slice(0, 5);
    screen.appendChild(h('div', { class: 'section-title' }, h('h2', null, TEXT.recent)));
    screen.appendChild(recent.length ? h('div', { class: 'card list' }, recent.map(expenseRow))
      : h('div', { class: 'card empty' }, h('b', null, TEXT.noExpenses), h('span', null, TEXT.noExpensesHint)));
    return screen;
  }

  function diffText(ss) {
    if (ss.level === 'none') return TEXT.noBudget;
    if (ss.diff < 0) return TEXT.more + ' ' + C.formatHalalas(-ss.diff, true);
    if (ss.diff === 0) return TEXT.exact;
    return TEXT.less + ' ' + C.formatHalalas(ss.diff, true);
  }

  function expenseRow(e) {
    var c = findCat(e.categoryId) || { name: '—', color: '#7A808A', icon: 'other', sectionId: '' };
    var s = findSec(c.sectionId);
    var sameDay = e.createdAt && C.todayLocal(new Date(e.createdAt)) === e.date;
    var meta = c.name + (ui.section === 'all' && s ? ' · ' + s.name : '') + ' · ' + relDay(e.date) + (sameDay ? ' ' + timeOf(e.createdAt) : '');
    return h('div', { class: 'row' }, circle(c.color, c.icon),
      h('span', { class: 'main' }, h('b', null, e.note || c.name), h('span', null, meta)),
      h('span', { class: 'amt' }, money(e.amount)));
  }

  function allHero(sum) {
    var p = sum.period;
    var hero = h('section', { class: 'hero' },
      h('div', { class: 'hero-top' },
        h('span', { class: 'pill-soft' }, TEXT.period + ': ' + fmtPeriod(p)),
        h('a', { class: 'pill-mint press', href: '#income' }, icon('plus', 16, 2.6), TEXT.addIncome)));
    if (!sum.hasIncome) {
      hero.appendChild(gauge(0, '#A6EBC9', TEXT.addSalaryHint, [
        h('span', { class: 'label' }, TEXT.remainingLabel),
        h('b', { style: { 'font-size': '18px', 'line-height': '1.4' } }, TEXT.addSalaryHint),
        h('a', { class: 'pill-mint press', href: '#settings' }, TEXT.addSalaryCta)]));
    } else {
      var neg = sum.remaining < 0;
      hero.appendChild(gauge(neg ? 1 : sum.gauge, neg ? '#FF8A7A' : '#A6EBC9',
        neg ? TEXT.overIncome + ' ' + C.formatHalalas(-sum.remaining) : TEXT.remainingLabel + ' ' + C.formatHalalas(sum.remaining), [
          h('span', { class: 'label' }, neg ? TEXT.overIncome : TEXT.remainingLabel),
          h('span', { class: 'big' }, money(Math.abs(sum.remaining), 26, true)),
          h('span', { class: 'badge' + (neg ? ' over' : '') }, TEXT.today + ' ', money(sum.perDay, 14, true)),
          h('span', { class: 'sub' }, sum.days + ' ' + TEXT.daysToSalary)]));
    }
    hero.appendChild(h('div', { class: 'stats' },
      h('a', { class: 'stat press', href: '#income' }, h('span', null, TEXT.income), h('b', { class: 'num' }, C.formatHalalas(sum.incomeTotal, true))),
      h('div', { class: 'stat' }, h('span', null, TEXT.spent), h('b', { class: 'num' }, C.formatHalalas(sum.spent, true))),
      h('div', { class: 'stat upcoming' }, h('span', null, TEXT.upcoming), h('b', { class: 'num' }, C.formatHalalas(sum.upcoming, true)))));
    return hero;
  }

  function sectionHero(sec, sum) {
    var ss = C.sectionSummary({ sectionId: sec.id, period: sum.period, categories: data.categories, expenses: data.expenses, incomes: data.incomes, sectionBudgets: data.sectionBudgets });
    var frac = ss.budget ? Math.min(1, ss.spent / ss.budget) : 0;
    var color = ss.level === 'over' ? '#FF8A7A' : (ss.level === 'warn' || ss.level === 'exact') ? '#FFB870' : '#A6EBC9';
    var badgeClass = 'badge' + (ss.level === 'over' ? ' over' : ss.level === 'warn' || ss.level === 'exact' ? ' warn' : '');
    return h('section', { class: 'hero' },
      h('div', { class: 'hero-top' }, h('span', { class: 'pill-soft' }, sec.name + (ss.budget ? ' · ' + TEXT.budget + ' ' + C.formatHalalas(ss.budget, true) : ''))),
      gauge(frac, color, TEXT.spentOfBudget + ' ' + sec.name, [
        h('span', { class: 'label' }, TEXT.spentOfBudget + ' ' + sec.name),
        h('span', { class: 'big' }, money(ss.spent, 26, true)),
        h('span', { class: badgeClass }, diffText(ss)),
        ss.budget ? h('span', { class: 'sub num' }, Math.round(ss.spent / ss.budget * 100) + '% ' + TEXT.of + ' ' + C.formatHalalas(ss.budget, true)) : null]),
      h('div', { class: 'stats' },
        ss.income > 0
          ? [h('div', { class: 'stat' }, h('span', null, TEXT.incomeOf + ' ' + sec.name), h('b', { class: 'num' }, C.formatHalalas(ss.income, true))),
             h('div', { class: 'stat' }, h('span', null, TEXT.net), h('b', { class: 'num', style: { color: ss.net >= 0 ? '#A6EBC9' : '#FFB4A8' } }, (ss.net >= 0 ? TEXT.profit + ' ' : TEXT.loss + ' ') + C.formatHalalas(Math.abs(ss.net), true)))]
          : [h('div', { class: 'stat' }, h('span', null, TEXT.budget), h('b', { class: 'num' }, ss.budget ? C.formatHalalas(ss.budget, true) : TEXT.none)),
             h('div', { class: 'stat' }, h('span', null, TEXT.spent), h('b', { class: 'num' }, C.formatHalalas(ss.spent, true)))],
        h('div', { class: 'stat' }, h('span', null, TEXT.remainingAll), h('b', { class: 'num', style: { color: sum.remaining < 0 ? '#FFB4A8' : '#A6EBC9' } }, C.formatHalalas(sum.remaining, true)))));
  }

  /* ---------- إضافة وتعديل مصروف (F3 + F17) ---------- */
  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var max = 1280, w = img.naturalWidth, hgt = img.naturalHeight;
        var k = Math.min(1, max / Math.max(w, hgt));
        var cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(hgt * k));
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        cv.toBlob(function (b) { if (b) resolve(b); else reject(new Error('encode')); }, 'image/jpeg', 0.6);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }

  function addScreen() {
    var editing = ui.editId ? data.expenses.filter(function (e) { return e.id === ui.editId; })[0] : null;
    var editCat = editing ? findCat(editing.categoryId) : null;
    var oldDoc = editing && editing.docId ? (data.documents || []).filter(function (d) { return d.id === editing.docId; })[0] : null;
    var st = {
      amount: editing ? C.formatHalalas(editing.amount).replace(/,/g, '') : '',
      sectionId: editCat ? editCat.sectionId : (ui.section !== 'all' ? ui.section : (activeSections()[0] || {}).id),
      categoryId: editing ? editing.categoryId : null, date: editing ? editing.date : today(), note: editing ? editing.note || '' : '',
      photo: null,            // Blob جديد
      keepOld: !!oldDoc,      // إبقاء الصورة القديمة
      previewUrl: null
    };
    var amountErr = h('span', { class: 'err', role: 'alert', hidden: true });
    var catErr = h('span', { class: 'err', role: 'alert', hidden: true });
    var dateErr = h('span', { class: 'err', role: 'alert', hidden: true });
    var photoErr = h('span', { class: 'err', role: 'alert', hidden: true });
    var amountInput = h('input', { id: 'amt', class: 'amount-input num', inputmode: 'decimal', autocomplete: 'off', placeholder: '0.00', value: st.amount,
      oninput: function (e) { st.amount = e.target.value; amountErr.hidden = true; } });
    var grid = h('div', { class: 'cat-grid', role: 'radiogroup', 'aria-label': TEXT.category });

    function drawCats() {
      grid.textContent = '';
      data.categories.filter(function (c) { return c.sectionId === st.sectionId && (!c.archived || c.id === st.categoryId); }).forEach(function (c) {
        var on = st.categoryId === c.id;
        grid.appendChild(h('button', { class: 'cat-btn press', role: 'radio', 'aria-checked': String(on),
          style: on ? { background: c.color, 'box-shadow': '0 8px 16px ' + c.color + '40' } : null,
          onclick: function () { st.categoryId = c.id; catErr.hidden = true; drawCats(); } },
          h('span', { class: 'circle', style: { background: on ? '#FFFFFF' : c.color + '1F', color: c.color } }, icon(c.icon, 18)), c.name));
      });
    }
    drawCats();
    var tabsHolder = h('div');
    function drawTabs() {
      tabsHolder.textContent = '';
      tabsHolder.appendChild(sectionTabs(st.sectionId, false, function (id) { st.sectionId = id; st.categoryId = null; drawTabs(); drawCats(); }));
    }
    drawTabs();

    // الفاتورة
    var photoBox = h('div', { style: { display: 'flex', 'flex-direction': 'column', gap: '8px' } });
    function fileInput(capture) {
      var attrs = { type: 'file', accept: 'image/*', 'aria-label': capture ? TEXT.takePhoto : TEXT.fromPhotos, onchange: function (e) {
        var f = e.target.files && e.target.files[0];
        if (!f) return;
        compressImage(f).then(function (b) {
          if (st.previewUrl) URL.revokeObjectURL(st.previewUrl);
          st.photo = b; st.keepOld = false; st.previewUrl = URL.createObjectURL(b); photoErr.hidden = true; drawPhoto();
        }).catch(function () { photoErr.textContent = TEXT.photoFail; photoErr.hidden = false; });
      } };
      if (capture) attrs.capture = 'environment';
      return h('input', attrs);
    }
    function drawPhoto() {
      photoBox.textContent = '';
      photoBox.appendChild(h('span', { class: 'label' }, TEXT.photo + ' ', h('span', { style: { 'font-weight': '400', color: 'var(--muted)' } }, TEXT.optional)));
      if (st.photo || st.keepOld) {
        var img = h('img', { alt: TEXT.photo });
        if (st.previewUrl) img.src = st.previewUrl;
        else if (oldDoc) DB.get('blobs', oldDoc.blobId).then(function (b) { if (b && b.data) { st.previewUrl = URL.createObjectURL(b.data); img.src = st.previewUrl; } });
        photoBox.appendChild(h('div', { class: 'thumb-card' }, img,
          h('div', { style: { flex: '1', display: 'flex', 'flex-direction': 'column', gap: '8px' } },
            h('span', { style: { display: 'flex', 'align-items': 'center', gap: '6px', 'font-weight': '700', color: 'var(--link)', 'font-size': '14px' } }, icon('check', 18, 2.4), TEXT.photoAttached,
              st.photo ? ' · ' + Math.max(1, Math.round(st.photo.size / 1024)) + ' ك.ب' : ''),
            h('div', { style: { display: 'flex', gap: '8px' } },
              h('label', { class: 'mini-btn ok press', style: { display: 'flex', 'align-items': 'center', 'justify-content': 'center' } }, TEXT.retake, fileInput(true)),
              h('button', { class: 'mini-btn bad press', onclick: function () { st.photo = null; st.keepOld = false; drawPhoto(); } }, TEXT.removePhoto)))));
      } else {
        photoBox.appendChild(h('div', { class: 'photo-row' },
          h('label', { class: 'photo-btn press' }, h('span', { class: 'cam' }, icon('camera', 20, 2)), TEXT.takePhoto, fileInput(true)),
          h('label', { class: 'photo-btn alt press' }, icon('image', 20, 1.8), TEXT.fromPhotos, fileInput(false))));
      }
      photoBox.appendChild(photoErr);
    }
    drawPhoto();

    function save() {
      var a = C.toHalalas(st.amount);
      var ok = true;
      if (!a.ok) { amountErr.textContent = TEXT.errors[a.error]; amountErr.hidden = false; ok = false; }
      if (!st.categoryId) { catErr.textContent = TEXT.chooseCategory; catErr.hidden = false; ok = false; }
      if (!C.isValidYmd(st.date)) { dateErr.textContent = TEXT.badDate; dateErr.hidden = false; ok = false; }
      else if (st.date > today()) { dateErr.textContent = TEXT.futureDate; dateErr.hidden = false; ok = false; }
      if (!ok) return;
      var cat = findCat(st.categoryId);
      var note = st.note.trim().slice(0, 120);
      var exp = Object.assign({}, editing || { id: DB.uid(), createdAt: new Date().toISOString(), recurringId: null }, {
        categoryId: st.categoryId, amount: a.value, date: st.date, note: note, searchKey: C.normalizeSearch(note + ' ' + cat.name)
      });
      var ops = [];
      var newDoc = null;
      if (st.photo) {
        var blobId = DB.uid();
        newDoc = { id: DB.uid(), type: 'bill', title: (note || cat.name).slice(0, 80), date: st.date, categoryId: st.categoryId, expenseId: exp.id,
          warrantyUntil: null, note: '', blobId: blobId, searchKey: C.normalizeSearch((note || '') + ' ' + cat.name), createdAt: new Date().toISOString() };
        ops.push({ store: 'blobs', value: { id: blobId, mime: 'image/jpeg', bytes: st.photo.size, data: st.photo } });
        ops.push({ store: 'documents', value: newDoc });
        exp.docId = newDoc.id;
      } else if (!st.keepOld) {
        exp.docId = null;
      }
      if (oldDoc && (st.photo || !st.keepOld)) {
        ops.push({ store: 'documents', del: oldDoc.id });
        ops.push({ store: 'blobs', del: oldDoc.blobId });
      } else if (oldDoc) {
        ops.push({ store: 'documents', value: Object.assign({}, oldDoc, { date: st.date, categoryId: st.categoryId }) });
      }
      if (exp.docId === undefined) exp.docId = null;
      ops.push({ store: 'expenses', value: exp });
      DB.putMany(ops).then(function () {
        data.expenses = data.expenses.filter(function (e) { return e.id !== exp.id; }).concat([exp]);
        data.documents = (data.documents || []).filter(function (d) { return !oldDoc || d.id !== oldDoc.id || (st.keepOld && !st.photo); });
        if (newDoc) data.documents.push(newDoc);
        if (st.previewUrl) URL.revokeObjectURL(st.previewUrl);
        toast(TEXT.saved + ' ' + C.formatHalalas(a.value) + ' · ' + cat.name);
        var back = editing ? 'expenses' : 'home';
        ui.editId = null;
        go(back);
      }).catch(saveError);
    }

    var screen = h('main', { class: 'screen', style: { 'padding-bottom': 'calc(var(--safe-bottom) + 100px)' } },
      h('div', { class: 'topbar' },
        h('a', { class: 'iconbtn press', href: editing ? '#expenses' : '#home', 'aria-label': TEXT.close }, icon('close', 20, 2)),
        h('h1', { style: { 'text-align': 'center', 'font-size': '18px' } }, editing ? TEXT.editExpense : TEXT.newExpense),
        h('span', { style: { width: '44px' } })),
      h('div', { class: 'field' }, h('label', { for: 'amt' }, TEXT.amount),
        h('div', { style: { display: 'flex', 'align-items': 'center', gap: '8px', width: '100%' } }, amountInput, icon('riyal', 26, 2.4, 'ريال')), amountErr),
      tabsHolder,
      h('div', { style: { display: 'flex', 'flex-direction': 'column', gap: '8px' } }, h('span', { class: 'label' }, TEXT.category), grid, catErr),
      h('div', { class: 'form-rows' },
        h('label', { class: 'form-row' }, h('span', null, TEXT.date),
          h('input', { type: 'date', value: st.date, max: today(), onchange: function (e) { st.date = e.target.value; dateErr.hidden = true; } })),
        h('label', { class: 'form-row' }, h('span', { class: 'sr' }, TEXT.note),
          h('input', { class: 'wide', maxlength: '120', placeholder: TEXT.note, value: st.note, oninput: function (e) { st.note = e.target.value; } }))),
      dateErr,
      photoBox,
      h('button', { class: 'btn sticky-save press', onclick: save }, TEXT.save));
    if (!editing) setTimeout(function () { amountInput.focus(); }, 50);
    return screen;
  }

  /* ---------- الدخل (F20) ---------- */
  function incomeScreen() {
    var base = C.periodFor(today(), data.settings.startDay);
    var p = C.shiftPeriod(base, ui.incomeOffset);
    var salary = data.settings.salary > 0 ? data.settings.salary : 0;
    var rows = data.incomes.filter(function (i) { return C.inPeriod(i.date, p); })
      .sort(function (a, b) { return a.date === b.date ? (a.createdAt < b.createdAt ? 1 : -1) : (a.date < b.date ? 1 : -1); });
    var extra = rows.reduce(function (s, i) { return s + i.amount; }, 0);
    function srcName(id) { var s = data.incomeSources.filter(function (x) { return x.id === id; })[0]; return s ? s.name : '—'; }

    var list = h('div', { class: 'card list' },
      h('div', { class: 'row' }, h('span', { class: 'circle', style: { background: 'var(--ok-bg)', color: 'var(--link)' } }, icon('bills', 20)),
        h('span', { class: 'main' }, h('b', null, TEXT.salary), h('span', null, TEXT.salaryFixed)), h('span', { class: 'amt' }, money(salary))),
      rows.map(function (i) {
        var s = i.sectionId ? findSec(i.sectionId) : null;
        return h('button', { class: 'row press', onclick: function () { confirmDeleteIncome(i); } },
          h('span', { class: 'circle', style: { background: '#F3D27A33', color: '#9A6B00' } }, icon('up', 20, 2)),
          h('span', { class: 'main' }, h('b', null, srcName(i.sourceId)), h('span', null, fmtDate(i.date) + ' · ' + (s ? s.name : TEXT.general) + (i.note ? ' · ' + i.note : ''))),
          h('span', { class: 'amt', style: { color: 'var(--link)' } }, '+', money(i.amount)));
      }),
      rows.length ? null : h('div', { class: 'empty' }, h('span', null, TEXT.noExtra)));

    return h('main', { class: 'screen' },
      topbar(TEXT.incomeTitle, 'home'),
      h('div', { class: 'tabs' },
        h('button', { class: 'press', 'aria-label': 'الفترة السابقة', onclick: function () { ui.incomeOffset--; render(); } }, icon('back', 18, 2.2)),
        h('button', { 'aria-selected': 'true', disabled: true, class: 'num period' }, fmtPeriod(p)),
        h('button', { class: 'press', 'aria-label': 'الفترة التالية', disabled: ui.incomeOffset >= 0, onclick: function () { ui.incomeOffset++; render(); } }, icon('next', 18, 2.2))),
      h('section', { class: 'hero', style: { display: 'flex', 'flex-direction': 'column', gap: '6px', padding: '18px' } },
        h('span', { class: 'pill-soft', style: { 'align-self': 'flex-start' } }, TEXT.incomeOfPeriod),
        h('span', { class: 'big' }, money(salary + extra, 26)),
        h('span', { class: 'num', style: { 'font-size': '13px', color: '#D7EEE3' } }, TEXT.salary + ' ' + C.formatHalalas(salary, true) + ' + ' + TEXT.extraIncome + ' ' + C.formatHalalas(extra, true))),
      list,
      h('button', { class: 'btn press', onclick: openIncomeSheet }, icon('plus', 20, 2.6), TEXT.addIncome));
  }

  function confirmDeleteIncome(i) {
    sheet(TEXT.deleteIncomeQ, function (body, closeSheet) {
      body.appendChild(h('p', { style: { margin: '0', color: 'var(--muted)' } }, C.formatHalalas(i.amount) + ' · ' + fmtDate(i.date) + '. ' + TEXT.cantUndo));
      body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
        DB.del('incomes', i.id).then(function () { data.incomes = data.incomes.filter(function (x) { return x.id !== i.id; }); closeSheet(); render(); }).catch(saveError);
      } }, TEXT.delete));
      body.appendChild(h('button', { class: 'btn plain press', onclick: closeSheet }, TEXT.cancel));
    });
  }

  function openIncomeSheet() {
    var st = { amount: '', sourceId: null, sectionId: null, date: today(), note: '', adding: false };
    sheet(TEXT.addIncome, function (body, closeSheet) {
      var amountErr = h('span', { class: 'err', role: 'alert', hidden: true });
      var srcErr = h('span', { class: 'err', role: 'alert', hidden: true });
      var dateErr = h('span', { class: 'err', role: 'alert', hidden: true });
      var chips = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': TEXT.source });
      var secTabs = h('div');

      function drawChips() {
        chips.textContent = '';
        data.incomeSources.slice().sort(function (a, b) { return (b.lastUsedAt || '').localeCompare(a.lastUsedAt || ''); }).forEach(function (s) {
          chips.appendChild(h('button', { class: 'chip press', role: 'radio', 'aria-checked': String(st.sourceId === s.id),
            onclick: function () { st.sourceId = s.id; srcErr.hidden = true; drawChips(); } }, s.name));
        });
        if (st.adding) {
          var inp = h('input', { class: 'chip', maxlength: '20', placeholder: TEXT.sourceName, style: { width: '150px' } });
          var ok = h('button', { class: 'chip press', 'aria-checked': 'true', onclick: function () {
            var name = inp.value.trim();
            if (!name) return;
            var key = C.normalizeSearch(name);
            var exists = data.incomeSources.filter(function (s) { return s.searchKey === key; })[0];
            if (exists) { st.sourceId = exists.id; st.adding = false; drawChips(); toast(TEXT.sourceExists); return; }
            var src = { id: DB.uid(), name: name, searchKey: key, lastUsedAt: '', builtin: false };
            DB.put('incomeSources', src).then(function () { data.incomeSources.push(src); st.sourceId = src.id; st.adding = false; srcErr.hidden = true; drawChips(); }).catch(saveError);
          } }, TEXT.save);
          chips.appendChild(inp); chips.appendChild(ok);
          setTimeout(function () { inp.focus(); }, 30);
        } else {
          chips.appendChild(h('button', { class: 'chip dashed press', onclick: function () { st.adding = true; drawChips(); } }, TEXT.newSource));
        }
      }
      function drawSec() {
        secTabs.textContent = '';
        var items = [{ id: null, name: TEXT.general }].concat(activeSections());
        secTabs.appendChild(h('div', { class: 'tabs', role: 'radiogroup', 'aria-label': TEXT.countsFor }, items.map(function (s) {
          return h('button', { class: 'press', role: 'radio', 'aria-selected': String(st.sectionId === s.id), 'aria-checked': String(st.sectionId === s.id),
            onclick: function () { st.sectionId = s.id; drawSec(); } }, s.name);
        })));
      }
      drawChips(); drawSec();

      var amountInput = h('input', { id: 'inc', class: 'amount-input num', inputmode: 'decimal', placeholder: '0.00', style: { 'font-size': '40px' },
        oninput: function (e) { st.amount = e.target.value; amountErr.hidden = true; } });
      body.appendChild(h('div', { class: 'field' }, h('label', { for: 'inc' }, TEXT.amount), amountInput, amountErr));
      body.appendChild(h('div', { style: { display: 'flex', 'flex-direction': 'column', gap: '8px' } }, h('span', { class: 'label' }, TEXT.source), chips, srcErr));
      body.appendChild(h('div', { style: { display: 'flex', 'flex-direction': 'column', gap: '8px' } }, h('span', { class: 'label' }, TEXT.countsFor), secTabs));
      body.appendChild(h('div', { class: 'form-rows' },
        h('label', { class: 'form-row' }, h('span', null, TEXT.date), h('input', { type: 'date', value: st.date, max: today(), onchange: function (e) { st.date = e.target.value; dateErr.hidden = true; } })),
        h('label', { class: 'form-row' }, h('span', { class: 'sr' }, TEXT.note), h('input', { class: 'wide', maxlength: '80', placeholder: 'ملاحظة (اختياري)', oninput: function (e) { st.note = e.target.value; } }))));
      body.appendChild(dateErr);
      body.appendChild(h('button', { class: 'btn press', onclick: function () {
        var a = C.toHalalas(st.amount);
        var ok = true;
        if (!a.ok) { amountErr.textContent = TEXT.errors[a.error]; amountErr.hidden = false; ok = false; }
        if (!st.sourceId) { srcErr.textContent = TEXT.chooseSource; srcErr.hidden = false; ok = false; }
        if (!C.isValidYmd(st.date)) { dateErr.textContent = TEXT.badDate; dateErr.hidden = false; ok = false; }
        else if (st.date > today()) { dateErr.textContent = TEXT.futureDate; dateErr.hidden = false; ok = false; }
        if (!ok) return;
        var now = new Date().toISOString();
        var inc = { id: DB.uid(), amount: a.value, sourceId: st.sourceId, sectionId: st.sectionId, date: st.date, note: st.note.trim().slice(0, 80), createdAt: now };
        var src = data.incomeSources.filter(function (s) { return s.id === st.sourceId; })[0];
        var srcUpd = Object.assign({}, src, { lastUsedAt: now });
        DB.putMany([{ store: 'incomes', value: inc }, { store: 'incomeSources', value: srcUpd }]).then(function () {
          data.incomes.push(inc);
          Object.assign(src, srcUpd);
          closeSheet(); toast(TEXT.saved + ' +' + C.formatHalalas(a.value)); render();
        }).catch(saveError);
      } }, TEXT.saveIncome));
      setTimeout(function () { amountInput.focus(); }, 50);
    });
  }

  function sheet(title, build) {
    var back = h('div', { class: 'sheet-back' });
    var body = h('div', { class: 'sheet', role: 'dialog', 'aria-label': title });
    function closeSheet() { back.remove(); }
    back.addEventListener('click', function (e) { if (e.target === back) closeSheet(); });
    body.appendChild(h('span', { class: 'grip' }));
    body.appendChild(h('div', { style: { display: 'flex', 'align-items': 'center', 'justify-content': 'space-between' } },
      h('h2', null, title), h('button', { class: 'iconbtn press', 'aria-label': TEXT.close, onclick: closeSheet }, icon('close', 18, 2))));
    build(body, closeSheet);
    back.appendChild(body);
    document.body.appendChild(back);
  }

  /* ---------- الإعدادات ---------- */
  function settingsScreen() {
    var s = data.settings;
    var p = C.periodFor(today(), s.startDay);
    var salaryErr = h('span', { class: 'err', role: 'alert', hidden: true });

    function saveSetting(key, value) {
      return DB.setSetting(key, value).then(function () { data.settings[key] = value; toast(TEXT.settingsSaved); }).catch(saveError);
    }
    var days = [];
    for (var i = 1; i <= 28; i++) days.push(h('option', { value: String(i), selected: i === (s.startDay | 0) }, TEXT.day + ' ' + i));

    var usageEl = h('span', { style: { 'font-size': '13px', color: 'var(--muted)', 'line-height': '1.6' } },
      TEXT.onlyThisPhone + ' ' + TEXT.lastBackup + ': ' + (s.lastBackupAt ? fmtDate(s.lastBackupAt, true) : TEXT.never));
    DB.usageMB().then(function (mb) { if (mb != null) usageEl.appendChild(document.createTextNode(' · ' + TEXT.usage + ' ' + mb + ' ' + TEXT.mb)); });

    var testOut = h('span', { class: 'num', style: { 'font-size': '12px', color: 'var(--muted)' } });

    return h('main', { class: 'screen' },
      topbar(TEXT.settings, 'home'),
      h('div', { class: 'form-rows' },
        h('label', { class: 'form-row' }, h('span', null, TEXT.yourName),
          h('input', { maxlength: '20', value: s.name || '', style: { width: '150px' }, onchange: function (e) { saveSetting('name', e.target.value.trim().slice(0, 20)); } })),
        h('label', { class: 'form-row' }, h('span', null, TEXT.monthlySalary, h('small', null, TEXT.salaryHint)),
          h('input', { class: 'num', inputmode: 'decimal', placeholder: '0', value: s.salary ? C.formatHalalas(s.salary, s.salary % 100 === 0) : '',
            onchange: function (e) {
              var v = e.target.value.trim();
              if (!v) { salaryErr.hidden = true; saveSetting('salary', 0); return; }
              var r = C.toHalalas(v, C.MAX_SALARY);
              if (!r.ok) { salaryErr.textContent = TEXT.errors[r.error]; salaryErr.hidden = false; return; }
              salaryErr.hidden = true; saveSetting('salary', r.value);
            } })),
        h('label', { class: 'form-row' }, h('span', null, TEXT.salaryDay, h('small', { class: 'num' }, TEXT.period + ': ' + fmtPeriod(p))),
          h('select', { onchange: function (e) { saveSetting('startDay', parseInt(e.target.value, 10)).then(render); } }, days))),
      salaryErr,
      h('div', { class: 'form-rows', style: { 'margin-top': '6px' } },
        h('a', { class: 'form-row press', href: '#manage', style: { color: 'var(--text)' } }, circle('#9A6B2F', 'farm', 34, 18), h('span', null, TEXT.manageTitle, h('small', null, activeSections().map(function (x) { return x.name; }).join('، '))), icon('next', 18, 2)),
        h('a', { class: 'form-row press', href: '#budgets', style: { color: 'var(--text)' } }, circle('#1E7A5C', 'wallet', 34, 18), h('span', null, TEXT.budgets, h('small', null, TEXT.sectionBudgets + ' · ' + TEXT.categoryBudgets)), icon('next', 18, 2)),
        h('a', { class: 'form-row press', href: '#recurring', style: { color: 'var(--text)' } }, circle('#4F46E5', 'repeat', 34, 18), h('span', null, TEXT.recurring, h('small', null, data.recurring.length + ' · ' + TEXT.recurringHint)), icon('next', 18, 2))),
      h('div', { class: 'section-title' }, h('h2', null, TEXT.backup)),
      h('div', { class: 'card', style: { padding: '14px 16px', display: 'flex', 'flex-direction': 'column', gap: '10px' } },
        usageEl,
        h('button', { class: 'btn press', onclick: exportBackup }, icon('exportI', 20, 2), TEXT.exportBackup),
        h('label', { class: 'btn secondary press', style: { position: 'relative', overflow: 'hidden' } }, icon('importI', 20, 2), TEXT.importBackup,
          h('input', { type: 'file', accept: 'application/json,.json', 'aria-label': TEXT.importBackup, style: { position: 'absolute', inset: '0', opacity: '0' },
            onchange: function (e) { var f = e.target.files && e.target.files[0]; if (f) importBackup(f); e.target.value = ''; } })),
        h('span', { style: { 'font-size': '12px', color: 'var(--muted)' } }, TEXT.importReplaces)),
      h('div', { class: 'section-title' }, h('h2', null, TEXT.selfTest)),
      h('div', { class: 'card', style: { padding: '14px 16px', display: 'flex', 'flex-direction': 'column', gap: '8px' } },
        h('button', { class: 'btn secondary press', onclick: function () {
          var r = C.selfTest();
          var bad = r.filter(function (x) { return !x.ok; });
          testOut.textContent = bad.length ? bad.length + ' فشل: ' + bad.map(function (x) { return x.name; }).join('، ') : TEXT.selfTestOk + ' (' + r.length + ')';
        } }, TEXT.selfTest), testOut),
      h('span', { style: { 'text-align': 'center', 'font-size': '12px', color: 'var(--muted)' } }, TEXT.appName + ' · ' + TEXT.version));
  }

  /* ---------- قائمة المصاريف: تعديل وحذف (F3.8) ---------- */
  function periodNav(p, offset, onShift) {
    return h('div', { class: 'tabs' },
      h('button', { class: 'press', 'aria-label': 'الفترة السابقة', onclick: function () { onShift(-1); } }, icon('back', 18, 2.2)),
      h('button', { 'aria-selected': 'true', disabled: true, class: 'num period' }, fmtPeriod(p)),
      h('button', { class: 'press', 'aria-label': 'الفترة التالية', disabled: offset >= 0, onclick: function () { onShift(1); } }, icon('next', 18, 2.2)));
  }

  function expensesScreen() {
    var p = C.shiftPeriod(C.periodFor(today(), data.settings.startDay), ui.expOffset);
    var sid = ui.expSection;
    if (sid !== 'all' && !findSec(sid)) sid = ui.expSection = 'all';
    var list = data.expenses.filter(function (e) {
      if (!C.inPeriod(e.date, p)) return false;
      if (sid === 'all') return true;
      var c = findCat(e.categoryId);
      return c && c.sectionId === sid;
    }).sort(function (a, b) { return a.date === b.date ? (a.createdAt < b.createdAt ? 1 : -1) : (a.date < b.date ? 1 : -1); });
    var total = list.reduce(function (s, e) { return s + e.amount; }, 0);
    var groups = [];
    list.forEach(function (e) { var g = groups[groups.length - 1]; if (!g || g.date !== e.date) groups.push(g = { date: e.date, items: [] }); g.items.push(e); });

    var screen = h('main', { class: 'screen' },
      h('div', { class: 'topbar' }, h('h1', null, TEXT.expenses)),
      periodNav(p, ui.expOffset, function (d) { ui.expOffset += d; render(); }),
      sectionTabs(sid, true, function (id) { ui.expSection = id; render(); }),
      h('div', { style: { display: 'flex', 'justify-content': 'space-between', 'align-items': 'baseline', padding: '0 4px' } },
        h('span', { style: { 'font-size': '13px', color: 'var(--muted)' } }, list.length + ' ' + TEXT.operations),
        h('b', { style: { 'font-size': '17px' } }, money(total, 15))));
    if (!groups.length) screen.appendChild(h('div', { class: 'card empty' }, h('b', null, TEXT.noExpensesPeriod), h('span', null, TEXT.noExpensesHint)));
    groups.forEach(function (g) {
      var sumDay = g.items.reduce(function (s, e) { return s + e.amount; }, 0);
      screen.appendChild(h('section', { style: { display: 'flex', 'flex-direction': 'column', gap: '6px' } },
        h('div', { class: 'day-head' }, h('span', null, relDay(g.date) === fmtDate(g.date) ? weekday(g.date) + '، ' + fmtDate(g.date) : relDay(g.date) + '، ' + fmtDate(g.date)),
          h('span', { class: 'num' }, C.formatHalalas(sumDay))),
        h('div', { class: 'card list' }, g.items.map(function (e) {
          var row = expenseRow(e);
          var btn = h('button', { class: 'row press', 'aria-haspopup': 'dialog', onclick: function () { expenseActions(e); } });
          while (row.firstChild) btn.appendChild(row.firstChild);
          if (e.docId) btn.insertBefore(icon('receipt', 16, 1.8, TEXT.photoAttached), btn.lastChild);
          return btn;
        }))));
    });
    return screen;
  }

  function expenseActions(e) {
    var c = findCat(e.categoryId) || { name: '—' };
    sheet(e.note || c.name, function (body, closeSheet) {
      body.appendChild(h('p', { style: { margin: '0', color: 'var(--muted)' } }, c.name + ' · ' + fmtDate(e.date, true) + ' · ', money(e.amount)));
      if (e.docId) {
        var doc = (data.documents || []).filter(function (d) { return d.id === e.docId; })[0];
        var img = h('img', { class: 'receipt-full', alt: TEXT.photo, hidden: true });
        body.appendChild(h('button', { class: 'btn secondary press', onclick: function () {
          if (!doc) return;
          DB.get('blobs', doc.blobId).then(function (b) { if (b && b.data) { img.src = URL.createObjectURL(b.data); img.hidden = false; } });
        } }, icon('receipt', 20, 1.9), TEXT.viewReceipt));
        body.appendChild(img);
      }
      body.appendChild(h('button', { class: 'btn press', onclick: function () { closeSheet(); ui.editId = e.id; go('add'); } }, icon('pencil', 20, 2), TEXT.edit));
      body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
        body.textContent = '';
        body.appendChild(h('h2', null, TEXT.deleteExpenseQ));
        body.appendChild(h('p', { style: { margin: '0', color: 'var(--muted)' } }, (e.note || c.name) + ' · ' + C.formatHalalas(e.amount) + '. ' + TEXT.cantUndo));
        body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
          var doc = e.docId ? (data.documents || []).filter(function (d) { return d.id === e.docId; })[0] : null;
          var ops = [{ store: 'expenses', del: e.id }];
          if (doc) { ops.push({ store: 'documents', del: doc.id }); ops.push({ store: 'blobs', del: doc.blobId }); }
          DB.putMany(ops).then(function () {
            data.expenses = data.expenses.filter(function (x) { return x.id !== e.id; });
            if (doc) data.documents = data.documents.filter(function (d) { return d.id !== doc.id; });
            closeSheet(); render();
          }).catch(saveError);
        } }, TEXT.delete));
        body.appendChild(h('button', { class: 'btn plain press', onclick: closeSheet }, TEXT.cancel));
      } }, icon('trash', 20, 2), TEXT.delete));
    });
  }

  /* ---------- الميزانيات: القسم والتصنيفات (F5 + F22) ---------- */
  function budgetsScreen() {
    var p = C.periodFor(today(), data.settings.startDay);
    var sid = ui.budgetSection && findSec(ui.budgetSection) ? ui.budgetSection : (ui.section !== 'all' && findSec(ui.section) ? ui.section : activeSections()[0].id);
    ui.budgetSection = sid;
    var sec = findSec(sid);
    var cats = data.categories.filter(function (c) { return c.sectionId === sid && !c.archived; });
    var warn = h('div', { class: 'notice warn', role: 'status', hidden: true });
    var sumEl = h('span', { class: 'num', style: { 'font-size': '13px', color: 'var(--muted)' } });

    function current(store, key, id) { return C.budgetFor(data[store], key, id, p.start); }
    function refresh() {
      var sb = current('sectionBudgets', 'sectionId', sid);
      var sum = cats.reduce(function (s, c) { return s + (current('categoryBudgets', 'categoryId', c.id) || 0); }, 0);
      sumEl.textContent = TEXT.sum + ' ' + C.formatHalalas(sum, true);
      warn.textContent = '';
      if (sb && sum > sb) {
        warn.appendChild(icon('alert', 20, 2));
        warn.appendChild(h('span', { class: 'num' }, TEXT.catSumOver + ' (' + C.formatHalalas(sum, true) + ' > ' + C.formatHalalas(sb, true) + ')'));
        warn.hidden = false;
      } else warn.hidden = true;
    }
    function budgetInput(store, key, id, big) {
      var cur = current(store, key, id);
      var err = h('span', { class: 'err', role: 'alert', hidden: true });
      var inp = h('input', { class: 'num', inputmode: 'decimal', placeholder: big ? TEXT.noBudget : TEXT.none, value: cur ? C.formatHalalas(cur, cur % 100 === 0) : '',
        style: big ? { width: '100%', 'font-size': '28px', 'font-weight': '700', background: 'rgba(255,255,255,.10)', color: '#FFF', height: '56px', border: '0', 'border-radius': '16px', padding: '0 14px', direction: 'ltr', 'text-align': 'right' } : { width: '112px' },
        onchange: function (e) {
          var v = e.target.value.trim(), amount = 0;
          if (v) { var r = C.toHalalas(v); if (!r.ok) { err.textContent = TEXT.errors[r.error]; err.hidden = false; return; } amount = r.value; }
          err.hidden = true;
          var existing = data[store].filter(function (b) { return b[key] === id && b.fromPeriod === p.start; })[0];
          var rec = { id: existing ? existing.id : DB.uid(), fromPeriod: p.start, amount: amount };
          rec[key] = id;
          DB.put(store, rec).then(function () {
            if (existing) Object.assign(existing, rec); else data[store].push(rec);
            refresh(); toast(TEXT.settingsSaved);
          }).catch(saveError);
        } });
      return { input: inp, err: err };
    }
    var sbI = budgetInput('sectionBudgets', 'sectionId', sid, true);
    var rows = cats.map(function (c) {
      var bi = budgetInput('categoryBudgets', 'categoryId', c.id, false);
      return [h('label', { class: 'form-row' }, circle(c.color, c.icon, 36, 18), h('span', null, c.name), bi.input), bi.err];
    });
    var screen = h('main', { class: 'screen' },
      topbar(TEXT.budgets, 'home'),
      sectionTabs(sid, false, function (id) { ui.budgetSection = id; render(); }),
      h('section', { class: 'hero', style: { display: 'flex', 'flex-direction': 'column', gap: '10px', padding: '18px' } },
        h('label', { style: { 'font-size': '13px', color: '#B9D6C9' } }, TEXT.budget + ' ' + sec.name + ' · ' + TEXT.renewsHint, sbI.input), sbI.err),
      warn,
      h('div', { class: 'section-title' }, h('h2', null, TEXT.categoryBudgets), sumEl),
      h('div', { class: 'form-rows' }, rows));
    refresh();
    return screen;
  }

  /* ---------- المتكررة (F8) ---------- */
  function nextDue(r) {
    var t = C.parseYmd(today());
    for (var k = 0; k <= 2; k++) {
      var m = C.addMonths(t.y, t.m, k);
      var d = C.dueDate(m.y, m.m, r.dayOfMonth);
      var ym = d.slice(0, 7);
      if ((r.startYM && ym < r.startYM) || (r.lastAppliedYM || '') >= ym) continue;
      return d;
    }
    return null;
  }

  function recurringScreen() {
    var sum = C.summarize({ today: today(), startDay: data.settings.startDay, salary: data.settings.salary, incomes: data.incomes, expenses: data.expenses, recurring: data.recurring });
    var list = data.recurring.slice().sort(function (a, b) { return a.dayOfMonth - b.dayOfMonth; });
    var rows = list.map(function (r) {
      var c = findCat(r.categoryId) || { name: '—', color: '#7A808A', icon: 'other', sectionId: '' };
      var s = findSec(c.sectionId);
      var nd = nextDue(r);
      var before = nd && nd < sum.period.end;
      return h('div', { class: 'row', style: { 'min-height': '76px' } },
        h('span', { class: 'circle', style: { background: c.color + '1F', color: c.color, opacity: r.active ? '1' : '.5' } }, icon(c.icon, 20)),
        h('button', { class: 'main', style: { border: '0', background: 'none', padding: '0', 'text-align': 'right', color: 'inherit' }, onclick: function () { deleteRecurring(r); } },
          h('b', null, r.name || c.name),
          h('span', null, c.name + (s ? ' · ' + s.name : '') + ' · ' + TEXT.day + ' ' + r.dayOfMonth + ' ' + TEXT.everyMonth),
          h('span', { style: { 'font-weight': '600', color: !r.active ? 'var(--muted)' : before ? '#9A6B00' : 'var(--link)' } },
            !r.active ? TEXT.paused : TEXT.next + ': ' + (nd ? fmtDate(nd) : '—') + (before ? ' · ' + TEXT.beforeSalary : ''))),
        h('span', { class: 'amt' }, money(r.amount)),
        h('button', { class: 'switch', role: 'switch', 'aria-checked': String(!!r.active), 'aria-label': (r.name || c.name), onclick: function () {
          var upd = Object.assign({}, r, { active: !r.active });
          if (upd.active) upd.startYM = upd.lastAppliedYM ? upd.startYM : C.recurringStartYM(r.dayOfMonth, today());
          if (upd.active && upd.lastAppliedYM) {
            // ما نضيف الشهور اللي كان فيها موقوف
            var skip = C.recurringStartYM(r.dayOfMonth, today());
            var prev = C.addMonths(+skip.slice(0, 4), +skip.slice(5, 7), -1);
            var prevYM = prev.y + '-' + (prev.m < 10 ? '0' : '') + prev.m;
            if (upd.lastAppliedYM < prevYM) upd.lastAppliedYM = prevYM;
          }
          DB.put('recurring', upd).then(function () { Object.assign(r, upd); render(); }).catch(saveError);
        } }, h('i')));
    });
    return h('main', { class: 'screen' },
      topbar(TEXT.recurring, 'settings'),
      h('section', { class: 'hero', style: { display: 'flex', 'flex-direction': 'column', gap: '4px', padding: '18px' } },
        h('span', { style: { 'font-size': '13px', color: '#B9D6C9' } }, TEXT.upcomingBefore),
        h('span', { class: 'big', style: { color: 'var(--upcoming)' } }, money(sum.upcoming, 24)),
        h('span', { style: { 'font-size': '13px', color: '#D7EEE3' } }, TEXT.recurringHint)),
      rows.length ? h('div', { class: 'card list' }, rows) : h('div', { class: 'card empty' }, h('b', null, TEXT.noRecurring)),
      h('button', { class: 'btn press', onclick: openRecurringSheet }, icon('plus', 18, 2.6), TEXT.newRecurring));
  }

  function deleteRecurring(r) {
    sheet(TEXT.deleteRecurringQ, function (body, closeSheet) {
      body.appendChild(h('p', { style: { margin: '0', color: 'var(--muted)' } }, (r.name || '') + ' · ' + C.formatHalalas(r.amount) + '. ' + TEXT.keepsPast));
      body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
        DB.del('recurring', r.id).then(function () { data.recurring = data.recurring.filter(function (x) { return x.id !== r.id; }); closeSheet(); render(); }).catch(saveError);
      } }, TEXT.delete));
      body.appendChild(h('button', { class: 'btn plain press', onclick: closeSheet }, TEXT.cancel));
    });
  }

  function openRecurringSheet() {
    var st = { name: '', amount: '', sectionId: activeSections()[0].id, categoryId: null, day: 1 };
    sheet(TEXT.newRecurring, function (body, closeSheet) {
      var amountErr = h('span', { class: 'err', role: 'alert', hidden: true });
      var catErr = h('span', { class: 'err', role: 'alert', hidden: true });
      var chips = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': TEXT.category });
      var tabs = h('div');
      function draw() {
        chips.textContent = ''; tabs.textContent = '';
        tabs.appendChild(sectionTabs(st.sectionId, false, function (id) { st.sectionId = id; st.categoryId = null; draw(); }));
        data.categories.filter(function (c) { return c.sectionId === st.sectionId && !c.archived; }).forEach(function (c) {
          chips.appendChild(h('button', { class: 'chip press', role: 'radio', 'aria-checked': String(st.categoryId === c.id), onclick: function () { st.categoryId = c.id; catErr.hidden = true; draw(); } }, c.name));
        });
      }
      draw();
      var days = [];
      for (var i = 1; i <= 31; i++) days.push(h('option', { value: String(i) }, TEXT.day + ' ' + i));
      var amountInput = h('input', { id: 'rec', class: 'amount-input num', inputmode: 'decimal', placeholder: '0.00', style: { 'font-size': '36px' }, oninput: function (e) { st.amount = e.target.value; amountErr.hidden = true; } });
      body.appendChild(h('div', { class: 'field' }, h('label', { for: 'rec' }, TEXT.amount), amountInput, amountErr));
      body.appendChild(h('div', { class: 'form-rows' },
        h('label', { class: 'form-row' }, h('span', { class: 'sr' }, TEXT.recName), h('input', { class: 'wide', maxlength: '40', placeholder: TEXT.recName, oninput: function (e) { st.name = e.target.value; } })),
        h('label', { class: 'form-row' }, h('span', null, TEXT.dayOfMonth), h('select', { class: 'day', onchange: function (e) { st.day = parseInt(e.target.value, 10); } }, days))));
      body.appendChild(tabs);
      body.appendChild(h('div', { style: { display: 'flex', 'flex-direction': 'column', gap: '8px' } }, h('span', { class: 'label' }, TEXT.category), chips, catErr));
      body.appendChild(h('button', { class: 'btn press', onclick: function () {
        var a = C.toHalalas(st.amount);
        var ok = true;
        if (!a.ok) { amountErr.textContent = TEXT.errors[a.error]; amountErr.hidden = false; ok = false; }
        if (!st.categoryId) { catErr.textContent = TEXT.chooseCategory; catErr.hidden = false; ok = false; }
        if (!ok) return;
        var rec = { id: DB.uid(), name: st.name.trim().slice(0, 40), categoryId: st.categoryId, amount: a.value, dayOfMonth: st.day, active: true,
          startYM: C.recurringStartYM(st.day, today()), lastAppliedYM: '', createdAt: new Date().toISOString() };
        DB.put('recurring', rec).then(function () { data.recurring.push(rec); return applyRecurring(); }).then(function () { closeSheet(); render(); }).catch(saveError);
      } }, TEXT.save));
    });
  }

  /* ---------- النسخة الاحتياطية (F12) ---------- */
  function blobToDataURL(b) {
    return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; r.readAsDataURL(b); });
  }
  function dataURLToBlob(u) {
    var parts = u.split(','), mime = parts[0].slice(5, parts[0].indexOf(';')), bin = atob(parts[1]);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }
  function exportBackup() {
    DB.exportAll().then(function (d) {
      return Promise.all(d.blobs.map(function (b) { return blobToDataURL(b.data); })).then(function (urls) {
        d.blobs = d.blobs.map(function (b, i) { return { id: b.id, mime: b.mime, bytes: b.bytes, data: urls[i] }; });
        var out = { app: 'masareef', format: window.Backup.FORMAT, exportedAt: new Date().toISOString() };
        DB.ALL_STORES.forEach(function (n) { out[n] = d[n]; });
        var name = 'masareef-' + today() + '.json';
        var file = new File([JSON.stringify(out)], name, { type: 'application/json' });
        var done = function () { DB.setSetting('lastBackupAt', today()); data.settings.lastBackupAt = today(); toast(TEXT.exported); render(); };
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          return navigator.share({ files: [file], title: name }).then(done).catch(function (err) { if (!err || err.name !== 'AbortError') saveError(err); });
        }
        var url = URL.createObjectURL(file);
        var a = h('a', { href: url, download: name });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        done();
      });
    }).catch(saveError);
  }
  function importBackup(file) {
    var r = new FileReader();
    r.onload = function () {
      var obj = null;
      try { obj = JSON.parse(r.result); } catch (e) { toast(TEXT.badFile); return; }
      var v = window.Backup.validate(obj);
      if (!v.ok) { toast(v.error); return; }
      sheet(TEXT.replaceQ, function (body, closeSheet) {
        body.appendChild(h('p', { style: { margin: '0', color: 'var(--muted)', 'line-height': '1.7' } },
          file.name + ': ' + v.counts.expenses + ' مصروف، ' + v.counts.incomes + ' دخل، ' + v.counts.documents + ' مستند، ' + v.counts.sections + ' أقسام. ' + TEXT.importReplaces));
        body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
          var d = v.data;
          try { d.blobs = d.blobs.map(function (b) { return { id: b.id, mime: b.mime || 'image/jpeg', bytes: b.bytes || 0, data: dataURLToBlob(b.data) }; }); }
          catch (e) { toast(TEXT.badFile); return; }
          DB.replaceAll(d).then(reload).then(function () { closeSheet(); toast(TEXT.imported); go('home'); }).catch(saveError);
        } }, TEXT.replace));
        body.appendChild(h('button', { class: 'btn plain press', onclick: closeSheet }, TEXT.cancel));
      });
    };
    r.onerror = function () { toast(TEXT.badFile); };
    r.readAsText(file);
  }

  /* ---------- المستندات (F18) ---------- */
  var DOC_TYPES = [['bill', 'فاتورة', 'فواتير'], ['warranty', 'ضمان', 'ضمانات'], ['contract', 'عقد', 'عقود'], ['other', 'أخرى', 'أخرى']];
  function docTypeName(t) { var x = DOC_TYPES.filter(function (d) { return d[0] === t; })[0]; return x ? x[1] : t; }
  var thumbUrls = [];
  function freeThumbs() { thumbUrls.forEach(function (u) { URL.revokeObjectURL(u); }); thumbUrls = []; }
  function loadImg(img, blobId) {
    DB.get('blobs', blobId).then(function (b) {
      if (b && b.data) { var u = URL.createObjectURL(b.data); thumbUrls.push(u); img.src = u; }
    }).catch(function () {});
  }

  function docsScreen() {
    if (!ui.docType) ui.docType = 'all';
    var q = C.normalizeSearch(ui.docQuery || '');
    var docs = (data.documents || []).slice().sort(function (a, b) { return a.date === b.date ? ((a.createdAt || '') < (b.createdAt || '') ? 1 : -1) : (a.date < b.date ? 1 : -1); });
    var listBox = h('div', { style: { display: 'flex', 'flex-direction': 'column', gap: '12px' } });
    function draw() {
      freeThumbs();
      listBox.textContent = '';
      var qq = C.normalizeSearch(ui.docQuery || '');
      var rows = docs.filter(function (d) {
        if (ui.docType !== 'all' && d.type !== ui.docType) return false;
        if (!qq) return true;
        var c = d.categoryId ? findCat(d.categoryId) : null;
        return C.normalizeSearch(d.title + ' ' + (d.note || '') + ' ' + (c ? c.name : '') + ' ' + docTypeName(d.type)).indexOf(qq) >= 0;
      });
      if (!rows.length) {
        listBox.appendChild(h('div', { class: 'card empty' }, icon('doc', 40, 1.6),
          h('b', null, qq ? TEXT.noResultsFor + ' «' + (ui.docQuery || '').trim() + '»' : TEXT.noDocs),
          h('span', null, qq ? TEXT.tryOther : TEXT.noDocsHint)));
        return;
      }
      var groups = [];
      rows.forEach(function (d) { var m = d.date.slice(0, 7); var g = groups[groups.length - 1]; if (!g || g.m !== m) groups.push(g = { m: m, items: [] }); g.items.push(d); });
      groups.forEach(function (g) {
        var pm = C.parseYmd(g.m + '-01');
        listBox.appendChild(h('h2', { style: { margin: '4px 6px 0', 'font-size': '14px', color: 'var(--muted)' } }, TEXT.months[pm.m - 1] + ' ' + pm.y));
        listBox.appendChild(h('div', { class: 'doc-grid' }, g.items.map(function (d) {
          var c = d.categoryId ? findCat(d.categoryId) : null;
          var exp = d.expenseId ? data.expenses.filter(function (e) { return e.id === d.expenseId; })[0] : null;
          var img = h('img', { alt: d.title, loading: 'lazy' });
          loadImg(img, d.blobId);
          return h('button', { class: 'doc-card press', onclick: function () { openDoc(d); } },
            h('span', { class: 'doc-thumb', style: { background: (c ? c.color : '#7A808A') + '18' } }, img, h('span', { class: 'doc-badge t-' + d.type }, docTypeName(d.type))),
            h('b', null, d.title),
            h('span', { class: 'doc-meta' }, (c ? c.name + ' · ' : '') + fmtDate(d.date)),
            exp ? h('span', { class: 'doc-meta', style: { 'font-weight': '700', color: 'var(--text)' } }, money(exp.amount, 12))
              : d.warrantyUntil ? h('span', { class: 'doc-meta', style: { 'font-weight': '700', color: 'var(--link)' } }, TEXT.warrantyEnds + ' ' + fmtDate(d.warrantyUntil, true)) : null);
        })));
      });
    }
    var search = h('input', { type: 'search', placeholder: TEXT.searchDocs, value: ui.docQuery || '', 'aria-label': TEXT.searchDocs,
      oninput: function (e) { ui.docQuery = e.target.value; draw(); } });
    var chips = h('div', { class: 'tabs', role: 'tablist', 'aria-label': TEXT.docType, style: { 'overflow-x': 'auto' } });
    function drawChips() {
      chips.textContent = '';
      [['all', TEXT.all]].concat(DOC_TYPES.map(function (d) { return [d[0], d[2]]; })).forEach(function (t) {
        chips.appendChild(h('button', { class: 'press', role: 'tab', 'aria-selected': String(ui.docType === t[0]), style: { 'min-width': '58px' },
          onclick: function () { ui.docType = t[0]; drawChips(); draw(); } }, t[1]));
      });
    }
    drawChips(); draw();
    void q;
    return h('main', { class: 'screen' },
      h('div', { class: 'topbar' }, h('h1', null, TEXT.docs),
        h('button', { class: 'pill-mint press', style: { background: 'var(--nav)', color: '#FFF', height: '44px' }, onclick: openAddDoc }, icon('plus', 18, 2.6), TEXT.doc)),
      h('label', { class: 'search' }, icon('search', 20, 2), search),
      chips, listBox);
  }

  function openDoc(d) {
    var c = d.categoryId ? findCat(d.categoryId) : null;
    var exp = d.expenseId ? data.expenses.filter(function (e) { return e.id === d.expenseId; })[0] : null;
    sheet(d.title, function (body, closeSheet) {
      var img = h('img', { class: 'receipt-full', alt: d.title });
      loadImg(img, d.blobId);
      body.appendChild(img);
      body.appendChild(h('p', { style: { margin: '0', color: 'var(--muted)', 'line-height': '1.7' } },
        docTypeName(d.type) + ' · ' + fmtDate(d.date, true) + (c ? ' · ' + c.name : '') +
        (d.warrantyUntil ? ' · ' + TEXT.warrantyEnds + ' ' + fmtDate(d.warrantyUntil, true) : '') + (d.note ? ' · ' + d.note : ''),
        exp ? h('span', null, ' · ', money(exp.amount)) : null));
      body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
        body.textContent = '';
        body.appendChild(h('h2', null, TEXT.deleteDocQ));
        body.appendChild(h('p', { style: { margin: '0', color: 'var(--muted)' } }, exp ? TEXT.deleteDocLinked : TEXT.cantUndo));
        body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
          var ops = [{ store: 'documents', del: d.id }, { store: 'blobs', del: d.blobId }];
          if (exp) ops.push({ store: 'expenses', value: Object.assign({}, exp, { docId: null }) });
          DB.putMany(ops).then(function () {
            data.documents = data.documents.filter(function (x) { return x.id !== d.id; });
            if (exp) exp.docId = null;
            closeSheet(); render();
          }).catch(saveError);
        } }, TEXT.delete));
        body.appendChild(h('button', { class: 'btn plain press', onclick: closeSheet }, TEXT.cancel));
      } }, icon('trash', 20, 2), TEXT.delete));
    });
  }

  function openAddDoc() {
    var st = { title: '', type: 'bill', date: today(), sectionId: activeSections()[0].id, categoryId: null, warrantyUntil: '', note: '', photo: null, url: null };
    sheet(TEXT.newDoc, function (body, closeSheet) {
      var titleErr = h('span', { class: 'err', role: 'alert', hidden: true });
      var photoErr = h('span', { class: 'err', role: 'alert', hidden: true });
      var dateErr = h('span', { class: 'err', role: 'alert', hidden: true });
      var photoBox = h('div');
      function fileInput(capture) {
        var a = { type: 'file', accept: 'image/*', 'aria-label': capture ? TEXT.takePhoto : TEXT.fromPhotos, onchange: function (e) {
          var f = e.target.files && e.target.files[0];
          if (!f) return;
          compressImage(f).then(function (b) {
            if (st.url) URL.revokeObjectURL(st.url);
            st.photo = b; st.url = URL.createObjectURL(b); photoErr.hidden = true; drawPhoto();
          }).catch(function () { photoErr.textContent = TEXT.photoFail; photoErr.hidden = false; });
        } };
        if (capture) a.capture = 'environment';
        return h('input', a);
      }
      function drawPhoto() {
        photoBox.textContent = '';
        if (st.photo) {
          photoBox.appendChild(h('div', { class: 'thumb-card' }, h('img', { src: st.url, alt: TEXT.photo }),
            h('div', { style: { flex: '1', display: 'flex', gap: '8px' } },
              h('label', { class: 'mini-btn ok press', style: { display: 'flex', 'align-items': 'center', 'justify-content': 'center' } }, TEXT.retake, fileInput(true)),
              h('button', { class: 'mini-btn bad press', onclick: function () { st.photo = null; drawPhoto(); } }, TEXT.removePhoto))));
        } else {
          photoBox.appendChild(h('div', { class: 'photo-row' },
            h('label', { class: 'photo-btn press' }, h('span', { class: 'cam' }, icon('camera', 20, 2)), TEXT.takePhoto, fileInput(true)),
            h('label', { class: 'photo-btn alt press' }, icon('image', 20, 1.8), TEXT.fromPhotos, fileInput(false))));
        }
      }
      drawPhoto();
      var typeBox = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': TEXT.docType });
      var warrantyRow = h('label', { class: 'form-row' }, h('span', null, TEXT.warrantyEnds),
        h('input', { type: 'date', onchange: function (e) { st.warrantyUntil = e.target.value; } }));
      function drawTypes() {
        typeBox.textContent = '';
        DOC_TYPES.forEach(function (t) {
          typeBox.appendChild(h('button', { class: 'chip press', role: 'radio', 'aria-checked': String(st.type === t[0]), onclick: function () { st.type = t[0]; drawTypes(); } }, t[1]));
        });
        warrantyRow.hidden = st.type !== 'warranty';
      }
      drawTypes();
      var catBox = h('div', { style: { display: 'flex', 'flex-direction': 'column', gap: '8px' } });
      function drawCats() {
        catBox.textContent = '';
        catBox.appendChild(sectionTabs(st.sectionId, false, function (id) { st.sectionId = id; st.categoryId = null; drawCats(); }));
        var chips = h('div', { class: 'chips' });
        chips.appendChild(h('button', { class: 'chip press', role: 'radio', 'aria-checked': String(!st.categoryId), onclick: function () { st.categoryId = null; drawCats(); } }, TEXT.none));
        data.categories.filter(function (c) { return c.sectionId === st.sectionId && !c.archived; }).forEach(function (c) {
          chips.appendChild(h('button', { class: 'chip press', role: 'radio', 'aria-checked': String(st.categoryId === c.id), onclick: function () { st.categoryId = c.id; drawCats(); } }, c.name));
        });
        catBox.appendChild(chips);
      }
      drawCats();
      body.appendChild(h('div', { class: 'form-rows' },
        h('label', { class: 'form-row' }, h('span', { class: 'sr' }, TEXT.docTitle),
          h('input', { class: 'wide', maxlength: '80', placeholder: TEXT.docTitle, oninput: function (e) { st.title = e.target.value; titleErr.hidden = true; } }))));
      body.appendChild(titleErr);
      body.appendChild(photoBox); body.appendChild(photoErr);
      body.appendChild(h('span', { class: 'label' }, TEXT.docType)); body.appendChild(typeBox);
      body.appendChild(h('div', { class: 'form-rows' },
        h('label', { class: 'form-row' }, h('span', null, TEXT.date), h('input', { type: 'date', value: st.date, max: today(), onchange: function (e) { st.date = e.target.value; dateErr.hidden = true; } })),
        warrantyRow,
        h('label', { class: 'form-row' }, h('span', { class: 'sr' }, TEXT.noteOpt), h('input', { class: 'wide', maxlength: '120', placeholder: TEXT.noteOpt, oninput: function (e) { st.note = e.target.value; } }))));
      body.appendChild(dateErr);
      body.appendChild(h('span', { class: 'label' }, TEXT.category + ' ', h('span', { style: { 'font-weight': '400', color: 'var(--muted)' } }, TEXT.optional)));
      body.appendChild(catBox);
      body.appendChild(h('button', { class: 'btn press', onclick: function () {
        var ok = true;
        var title = st.title.trim().slice(0, 80);
        if (!title) { titleErr.textContent = TEXT.docTitleReq; titleErr.hidden = false; ok = false; }
        if (!st.photo) { photoErr.textContent = TEXT.docPhotoReq; photoErr.hidden = false; ok = false; }
        if (!C.isValidYmd(st.date)) { dateErr.textContent = TEXT.badDate; dateErr.hidden = false; ok = false; }
        else if (st.date > today()) { dateErr.textContent = TEXT.futureDate; dateErr.hidden = false; ok = false; }
        if (!ok) return;
        var blobId = DB.uid();
        var c = st.categoryId ? findCat(st.categoryId) : null;
        var doc = { id: DB.uid(), type: st.type, title: title, date: st.date, categoryId: st.categoryId, expenseId: null,
          warrantyUntil: st.type === 'warranty' && C.isValidYmd(st.warrantyUntil) ? st.warrantyUntil : null, note: st.note.trim().slice(0, 120),
          blobId: blobId, searchKey: C.normalizeSearch(title + ' ' + st.note + ' ' + (c ? c.name : '')), createdAt: new Date().toISOString() };
        DB.putMany([{ store: 'blobs', value: { id: blobId, mime: 'image/jpeg', bytes: st.photo.size, data: st.photo } }, { store: 'documents', value: doc }]).then(function () {
          data.documents.push(doc);
          if (st.url) URL.revokeObjectURL(st.url);
          closeSheet(); toast(TEXT.saved); render();
        }).catch(saveError);
      } }, TEXT.save));
    });
  }

  /* ---------- التقرير (F9) ---------- */
  function donut(parts, total) {
    var R = 74, L = 2 * Math.PI * R;
    var s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', '0 0 200 200'); s.setAttribute('width', '190'); s.setAttribute('height', '190'); s.setAttribute('role', 'img');
    s.setAttribute('aria-label', parts.map(function (p) { return p.name + ' ' + Math.round(p.amount * 100 / total) + '%'; }).join('، '));
    var g = document.createElementNS(SVGNS, 'g'); g.setAttribute('transform', 'rotate(-90 100 100)');
    function circ(stroke, dash, off) {
      var c = document.createElementNS(SVGNS, 'circle');
      c.setAttribute('cx', '100'); c.setAttribute('cy', '100'); c.setAttribute('r', String(R)); c.setAttribute('fill', 'none');
      c.setAttribute('stroke', stroke); c.setAttribute('stroke-width', '26');
      if (dash) { c.setAttribute('stroke-dasharray', dash); c.setAttribute('stroke-dashoffset', off); }
      return c;
    }
    g.appendChild(circ('var(--line)'));
    var acc = 0;
    parts.forEach(function (p) {
      var len = p.amount / total * L;
      g.appendChild(circ(p.color, Math.max(len - (parts.length > 1 ? 2 : 0), 0.5).toFixed(2) + ' ' + L.toFixed(2), (-acc).toFixed(2)));
      acc += len;
    });
    s.appendChild(g);
    return s;
  }

  function reportScreen() {
    var base = C.periodFor(today(), data.settings.startDay);
    var p = C.shiftPeriod(base, ui.repOffset || 0);
    var prev = C.shiftPeriod(p, -1);
    var sid = ui.repSection && (ui.repSection === 'all' || findSec(ui.repSection)) ? ui.repSection : 'all';
    function inSec(e) { if (sid === 'all') return true; var c = findCat(e.categoryId); return c && c.sectionId === sid; }
    function totals(period) {
      var t = {};
      data.expenses.forEach(function (e) { if (C.inPeriod(e.date, period) && inSec(e)) t[e.categoryId] = (t[e.categoryId] || 0) + e.amount; });
      return t;
    }
    var cur = totals(p), old = totals(prev);
    var parts = Object.keys(cur).map(function (id) { var c = findCat(id) || { name: '—', color: '#7A808A' }; return { id: id, name: c.name, color: c.color, amount: cur[id] }; })
      .sort(function (a, b) { return b.amount - a.amount; });
    var total = parts.reduce(function (s, x) { return s + x.amount; }, 0);
    var prevTotal = Object.keys(old).reduce(function (s, k) { return s + old[k]; }, 0);

    var screen = h('main', { class: 'screen' },
      h('div', { class: 'topbar' }, h('h1', null, TEXT.report)),
      periodNav(p, ui.repOffset || 0, function (d) { ui.repOffset = (ui.repOffset || 0) + d; render(); }),
      sectionTabs(sid, true, function (id) { ui.repSection = id; render(); }));
    if (!total) {
      screen.appendChild(h('div', { class: 'card empty' }, icon('pie', 40, 1.6), h('b', null, TEXT.noReport), h('span', null, TEXT.noExpensesHint)));
      return screen;
    }
    screen.appendChild(h('section', { class: 'card', style: { padding: '18px', display: 'flex', 'flex-direction': 'column', gap: '16px' } },
      h('div', { class: 'donut' }, donut(parts, total), h('div', { class: 'donut-center' }, h('span', null, TEXT.spent), h('b', null, money(total, 16, true)))),
      h('ul', { class: 'legend' }, parts.map(function (x) {
        return h('li', null, h('i', { style: { background: x.color } }), h('span', { style: { flex: '1', 'font-weight': '600' } }, x.name),
          h('span', { class: 'num', style: { color: 'var(--muted)' } }, Math.round(x.amount * 100 / total) + '%'));
      }))));
    if (sid === 'all') {
      screen.appendChild(h('div', { class: 'section-title' }, h('h2', null, TEXT.sectionsVsBudget)));
      screen.appendChild(h('div', { class: 'card list' }, activeSections().map(function (s) {
        var ss = C.sectionSummary({ sectionId: s.id, period: p, categories: data.categories, expenses: data.expenses, incomes: data.incomes, sectionBudgets: data.sectionBudgets });
        var meta = C.formatHalalas(ss.spent, true) + (ss.budget ? ' ' + TEXT.of + ' ' + C.formatHalalas(ss.budget, true) : '') +
          (ss.income ? ' · ' + TEXT.incomeOf + ' ' + C.formatHalalas(ss.income, true) + ' · ' + TEXT.net + ' ' + (ss.net >= 0 ? TEXT.profit : TEXT.loss) + ' ' + C.formatHalalas(Math.abs(ss.net), true) : '');
        return h('div', { class: 'row' }, circle(s.color, s.icon, 40, 18), h('span', { class: 'main' }, h('b', null, s.name), h('span', { class: 'num' }, meta)),
          h('span', { style: { 'font-size': '13px', 'font-weight': '700', color: ss.level === 'over' ? 'var(--danger-ink)' : 'var(--link)' } }, ss.level === 'none' ? '' : diffText(ss).replace(TEXT.less, TEXT.lessShort).replace(TEXT.more, TEXT.moreShort)));
      })));
    }
    var dt = total - prevTotal;
    var diffs = {};
    Object.keys(cur).concat(Object.keys(old)).forEach(function (k) { diffs[k] = (cur[k] || 0) - (old[k] || 0); });
    var top = Object.keys(diffs).filter(function (k) { return diffs[k] !== 0; }).sort(function (a, b) { return Math.abs(diffs[b]) - Math.abs(diffs[a]); }).slice(0, 5);
    screen.appendChild(h('section', { class: 'card', style: { padding: '16px', display: 'flex', 'flex-direction': 'column', gap: '10px' } },
      h('h2', { style: { margin: '0', 'font-size': '16px' } }, TEXT.vsPrevious),
      h('div', { class: 'cmp ' + (dt <= 0 ? 'good' : 'bad') }, icon(dt <= 0 ? 'down' : 'up', 18, 2.4),
        h('span', { class: 'num' }, (dt < 0 ? TEXT.spentLess + ' ' + C.formatHalalas(-dt) : dt > 0 ? TEXT.spentMore + ' ' + C.formatHalalas(dt) : TEXT.samePrev) +
          ' (' + TEXT.previous + ' ' + C.formatHalalas(prevTotal) + ')')),
      top.map(function (k) {
        var c = findCat(k) || { name: '—', color: '#7A808A' };
        var d = diffs[k];
        return h('div', { style: { display: 'flex', 'justify-content': 'space-between', 'align-items': 'center', 'min-height': '34px', 'font-size': '14px' } },
          h('span', { style: { display: 'flex', 'align-items': 'center', gap: '8px', 'font-weight': '600' } }, h('i', { class: 'dot', style: { background: c.color } }), c.name),
          h('span', { class: 'num', style: { 'font-weight': '600', color: d > 0 ? 'var(--danger-ink)' : 'var(--link)' } }, (d > 0 ? TEXT.moreShort : TEXT.lessShort) + ' ' + C.formatHalalas(Math.abs(d))));
      })));
    return screen;
  }

  /* ---------- الأقسام والتصنيفات (F21 + F4) ---------- */
  var PICK_ICONS = ['house', 'farm', 'grocery', 'bills', 'rent', 'car', 'school', 'health', 'fun', 'horse', 'sheep', 'feed', 'vet', 'labor', 'fix', 'wallet', 'receipt', 'other'];
  var PICK_COLORS = ['#22A06B', '#2F80ED', '#8B5CF6', '#0B8FAA', '#8D6E63', '#EB5757', '#E056A0', '#9A6B2F', '#B58B00', '#4F46E5', '#64748B', '#A0522D'];

  function manageScreen() {
    var list = data.sections.slice().sort(function (a, b) { return a.order - b.order; });
    return h('main', { class: 'screen' },
      topbar(TEXT.manageTitle, 'settings'),
      h('span', { style: { 'font-size': '13px', color: 'var(--muted)', padding: '0 4px' } }, TEXT.manageHint),
      list.map(function (s) {
        var cats = data.categories.filter(function (c) { return c.sectionId === s.id && !c.archived; });
        return h('section', { class: 'card', style: { padding: '6px 0', opacity: s.archived ? '.6' : '1' } },
          h('button', { class: 'row press', onclick: function () { editSection(s); } }, circle(s.color, s.icon, 42, 20),
            h('span', { class: 'main' }, h('b', null, s.name + (s.archived ? ' · ' + TEXT.archived : '')), h('span', null, cats.length + ' ' + TEXT.categoriesCount)), icon('pencil', 18, 2)),
          h('div', { class: 'chips', style: { padding: '4px 16px 12px' } },
            cats.map(function (c) {
              return h('button', { class: 'chip press', style: { display: 'inline-flex', 'align-items': 'center', gap: '6px' }, onclick: function () { editCategory(c, s); } },
                h('i', { class: 'dot', style: { background: c.color } }), c.name);
            }),
            s.archived ? null : h('button', { class: 'chip dashed press', onclick: function () { editCategory(null, s); } }, TEXT.addCategory)));
      }),
      h('button', { class: 'btn press', onclick: function () { editSection(null); } }, icon('plus', 18, 2.6), TEXT.addSection));
  }

  function pickers(st) {
    var iconBox = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': TEXT.iconLabel });
    var colorBox = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': TEXT.colorLabel });
    function draw() {
      iconBox.textContent = ''; colorBox.textContent = '';
      PICK_ICONS.forEach(function (n) {
        iconBox.appendChild(h('button', { class: 'pick press', role: 'radio', 'aria-checked': String(st.icon === n), 'aria-label': n, style: { color: st.color },
          onclick: function () { st.icon = n; draw(); } }, icon(n, 20)));
      });
      PICK_COLORS.forEach(function (c) {
        colorBox.appendChild(h('button', { class: 'pick press', role: 'radio', 'aria-checked': String(st.color === c), 'aria-label': c,
          onclick: function () { st.color = c; draw(); } }, h('i', { class: 'swatch', style: { background: c } })));
      });
    }
    draw();
    return [h('span', { class: 'label' }, TEXT.iconLabel), iconBox, h('span', { class: 'label' }, TEXT.colorLabel), colorBox];
  }

  function nameTaken(list, name, exceptId) {
    var k = C.normalizeSearch(name);
    return list.some(function (x) { return x.id !== exceptId && C.normalizeSearch(x.name) === k; });
  }

  function editSection(sec) {
    var st = { name: sec ? sec.name : '', icon: sec ? sec.icon : 'house', color: sec ? sec.color : '#2F80ED' };
    sheet(sec ? TEXT.editSection : TEXT.addSection, function (body, closeSheet) {
      var err = h('span', { class: 'err', role: 'alert', hidden: true });
      body.appendChild(h('div', { class: 'form-rows' }, h('label', { class: 'form-row' }, h('span', { class: 'sr' }, TEXT.sectionName),
        h('input', { class: 'wide', maxlength: '20', placeholder: TEXT.sectionName, value: st.name, oninput: function (e) { st.name = e.target.value; err.hidden = true; } }))));
      body.appendChild(err);
      pickers(st).forEach(function (n) { body.appendChild(n); });
      body.appendChild(h('button', { class: 'btn press', onclick: function () {
        var name = st.name.trim();
        if (!name) { err.textContent = TEXT.nameReq; err.hidden = false; return; }
        if (name.length > 20) { err.textContent = TEXT.nameLong; err.hidden = false; return; }
        if (nameTaken(data.sections, name, sec && sec.id)) { err.textContent = TEXT.nameUsed; err.hidden = false; return; }
        var ops = [];
        var rec;
        if (sec) { rec = Object.assign({}, sec, { name: name, icon: st.icon, color: st.color }); ops.push({ store: 'sections', value: rec }); }
        else {
          rec = { id: DB.uid(), name: name, icon: st.icon, color: st.color, order: data.sections.length + 1, archived: false };
          ops.push({ store: 'sections', value: rec });
          ops.push({ store: 'categories', value: { id: DB.uid(), sectionId: rec.id, name: TEXT.otherCat, icon: 'other', color: '#7A808A', order: data.categories.length, archived: false } });
        }
        DB.putMany(ops).then(reload).then(function () { closeSheet(); toast(TEXT.saved); render(); }).catch(saveError);
      } }, TEXT.save));
      if (sec) {
        var catIds = {};
        data.categories.forEach(function (c) { if (c.sectionId === sec.id) catIds[c.id] = true; });
        var hasExp = data.expenses.some(function (e) { return catIds[e.categoryId]; }) || data.recurring.some(function (r) { return catIds[r.categoryId]; });
        var activeCount = activeSections().length;
        if (sec.archived) {
          body.appendChild(h('button', { class: 'btn secondary press', onclick: function () {
            DB.put('sections', Object.assign({}, sec, { archived: false })).then(reload).then(function () { closeSheet(); render(); }).catch(saveError);
          } }, TEXT.unarchive));
        } else if (activeCount > 1) {
          body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
            if (hasExp) {
              DB.put('sections', Object.assign({}, sec, { archived: true })).then(reload).then(function () { closeSheet(); toast(TEXT.archivedToast); render(); }).catch(saveError);
            } else {
              var ops = [{ store: 'sections', del: sec.id }];
              data.categories.forEach(function (c) { if (c.sectionId === sec.id) ops.push({ store: 'categories', del: c.id }); });
              data.sectionBudgets.forEach(function (b) { if (b.sectionId === sec.id) ops.push({ store: 'sectionBudgets', del: b.id }); });
              data.incomes.forEach(function (i) { if (i.sectionId === sec.id) ops.push({ store: 'incomes', value: Object.assign({}, i, { sectionId: null }) }); });
              DB.putMany(ops).then(reload).then(function () { if (ui.section === sec.id) ui.section = 'all'; closeSheet(); render(); }).catch(saveError);
            }
          } }, hasExp ? TEXT.archiveSection : TEXT.deleteSection));
          if (hasExp) body.appendChild(h('span', { style: { 'font-size': '12px', color: 'var(--muted)' } }, TEXT.archiveHint));
        } else {
          body.appendChild(h('span', { style: { 'font-size': '12px', color: 'var(--muted)' } }, TEXT.lastSection));
        }
      }
    });
  }

  function editCategory(cat, sec) {
    var st = { name: cat ? cat.name : '', icon: cat ? cat.icon : 'other', color: cat ? cat.color : sec.color };
    var siblings = data.categories.filter(function (c) { return c.sectionId === sec.id && !c.archived; });
    var other = siblings.filter(function (c) { return c.name === TEXT.otherCat; })[0];
    sheet(cat ? TEXT.editCategory : TEXT.addCategory, function (body, closeSheet) {
      var err = h('span', { class: 'err', role: 'alert', hidden: true });
      body.appendChild(h('span', { style: { color: 'var(--muted)', 'font-size': '13px' } }, TEXT.section + ': ' + sec.name));
      body.appendChild(h('div', { class: 'form-rows' }, h('label', { class: 'form-row' }, h('span', { class: 'sr' }, TEXT.categoryName),
        h('input', { class: 'wide', maxlength: '20', placeholder: TEXT.categoryName, value: st.name, oninput: function (e) { st.name = e.target.value; err.hidden = true; } }))));
      body.appendChild(err);
      pickers(st).forEach(function (n) { body.appendChild(n); });
      body.appendChild(h('button', { class: 'btn press', onclick: function () {
        var name = st.name.trim();
        if (!name) { err.textContent = TEXT.nameReq; err.hidden = false; return; }
        if (nameTaken(siblings, name, cat && cat.id)) { err.textContent = TEXT.nameUsed; err.hidden = false; return; }
        var rec = cat ? Object.assign({}, cat, { name: cat === other ? cat.name : name, icon: st.icon, color: st.color })
          : { id: DB.uid(), sectionId: sec.id, name: name, icon: st.icon, color: st.color, order: data.categories.length, archived: false };
        DB.put('categories', rec).then(reload).then(function () { closeSheet(); toast(TEXT.saved); render(); }).catch(saveError);
      } }, TEXT.save));
      if (cat && cat !== other && other) {
        var count = data.expenses.filter(function (e) { return e.categoryId === cat.id; }).length;
        body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
          body.textContent = '';
          body.appendChild(h('h2', null, TEXT.deleteCategoryQ));
          body.appendChild(h('p', { style: { margin: '0', color: 'var(--muted)' } }, count ? count + ' ' + TEXT.moveToOther : TEXT.cantUndo));
          body.appendChild(h('button', { class: 'btn danger press', onclick: function () {
            var ops = [{ store: 'categories', del: cat.id }];
            data.expenses.forEach(function (e) { if (e.categoryId === cat.id) ops.push({ store: 'expenses', value: Object.assign({}, e, { categoryId: other.id }) }); });
            data.recurring.forEach(function (r) { if (r.categoryId === cat.id) ops.push({ store: 'recurring', value: Object.assign({}, r, { categoryId: other.id }) }); });
            (data.documents || []).forEach(function (d) { if (d.categoryId === cat.id) ops.push({ store: 'documents', value: Object.assign({}, d, { categoryId: other.id }) }); });
            data.categoryBudgets.forEach(function (b) { if (b.categoryId === cat.id) ops.push({ store: 'categoryBudgets', del: b.id }); });
            DB.putMany(ops).then(reload).then(function () { closeSheet(); render(); }).catch(saveError);
          } }, TEXT.delete));
          body.appendChild(h('button', { class: 'btn plain press', onclick: closeSheet }, TEXT.cancel));
        } }, icon('trash', 20, 2), TEXT.deleteCategory));
      } else if (cat === other) {
        body.appendChild(h('span', { style: { 'font-size': '12px', color: 'var(--muted)' } }, TEXT.otherFixed));
      }
    });
  }

  /* ---------- إرشاد التثبيت (F11) ---------- */
  function installScreen() {
    return h('main', { class: 'screen' },
      h('section', { class: 'install-hero' },
        h('img', { src: 'icon-192.png', alt: TEXT.appName, width: '84', height: '84', style: { 'border-radius': '20px' } }),
        h('h1', null, TEXT.installTitle), h('p', null, TEXT.installBody)),
      h('ol', { class: 'steps' },
        h('li', null, h('span', { class: 'n' }, '1'), h('span', { style: { flex: '1' } }, h('b', null, TEXT.install1), h('br'), h('small', null, TEXT.install1b)), icon('share', 26, 1.8)),
        h('li', null, h('span', { class: 'n' }, '2'), h('span', { style: { flex: '1' } }, h('b', null, TEXT.install2), h('br'), h('small', null, TEXT.install2b)), icon('addHome', 26, 1.8)),
        h('li', null, h('span', { class: 'n' }, '3'), h('span', { style: { flex: '1' } }, h('b', null, TEXT.install3)))),
      h('div', { class: 'notice warn' }, icon('alert', 20, 2), h('span', null, TEXT.installNote)));
  }

  /* ---------- المتكررة: إضافة اللي حلّ موعدها عند الفتح (F8) ---------- */
  function applyRecurring() {
    var t = today();
    var ops = [];
    data.recurring.forEach(function (r) {
      var due = C.dueRecurringEntries(r, t);
      if (!due.length) return;
      due.forEach(function (d) {
        var exp = { id: DB.uid(), categoryId: r.categoryId, amount: r.amount, date: d.date, createdAt: new Date().toISOString(), note: r.name || '',
          searchKey: C.normalizeSearch(r.name || ''), docId: null, recurringId: r.id };
        ops.push({ store: 'expenses', value: exp });
      });
      ops.push({ store: 'recurring', value: Object.assign({}, r, { lastAppliedYM: due[due.length - 1].ym }) });
    });
    if (!ops.length) return Promise.resolve();
    return DB.putMany(ops).then(reload);
  }

  /* ---------- التشغيل ---------- */
  function start() {
    if (!isStandalone() && !window.PREVIEW) { root.textContent = ''; root.appendChild(installScreen()); return; }
    DB.open().then(reload).then(applyRecurring).then(function () {
      DB.requestPersist();
      window.addEventListener('hashchange', render);
      render();
    }).catch(function () {
      root.textContent = '';
      root.appendChild(h('main', { class: 'screen' }, h('div', { class: 'card empty' }, h('b', null, TEXT.noDb))));
    });
  }

  if ('serviceWorker' in navigator && !window.PREVIEW) {
    var reloaded = false;
    navigator.serviceWorker.register('sw.js').catch(function () {});
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (!reloaded) { reloaded = true; location.reload(); } });
  }
  start();
})();
