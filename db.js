/*
 * db.js — التخزين المحلي (IndexedDB)
 * كل البيانات على الجوال فقط. الإنشاء والتعبئة الأولى في onupgradeneeded نفسه (معاملة وحدة).
 */
(function (root) {
  'use strict';

  var DB_NAME = 'masareef';
  var DB_VERSION = 1;
  var SCHEMA_VERSION = 1;
  var dbPromise = null;

  function uid() {
    if (root.crypto && root.crypto.randomUUID) return root.crypto.randomUUID();
    return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  // الأقسام والتصنيفات الجاهزة
  var SEED = {
    sections: [
      { id: 'sec-home', name: 'البيت', icon: 'house', color: '#22A06B', order: 1 },
      { id: 'sec-farm', name: 'المزرعة', icon: 'farm', color: '#9A6B2F', order: 2 }
    ],
    categories: [
      ['sec-home', 'بقالة', 'grocery', '#22A06B'], ['sec-home', 'فواتير', 'bills', '#2F80ED'],
      ['sec-home', 'إيجار', 'rent', '#8B5CF6'], ['sec-home', 'مواصلات', 'car', '#0B8FAA'],
      ['sec-home', 'مدارس', 'school', '#8D6E63'], ['sec-home', 'صحة', 'health', '#EB5757'],
      ['sec-home', 'ترفيه', 'fun', '#E056A0'], ['sec-home', 'أخرى', 'other', '#7A808A'],
      ['sec-farm', 'خيل', 'horse', '#A0522D'], ['sec-farm', 'غنم', 'sheep', '#B08D57'],
      ['sec-farm', 'أعلاف', 'feed', '#B58B00'], ['sec-farm', 'بيطري', 'vet', '#E11D48'],
      ['sec-farm', 'عمالة', 'labor', '#4F46E5'], ['sec-farm', 'صيانة', 'fix', '#64748B'],
      ['sec-farm', 'أخرى', 'other', '#7A808A']
    ],
    incomeSources: ['مكافأة', 'بيع', 'هدية', 'أخرى']
  };

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!root.indexedDB) { reject(new Error('no-indexeddb')); return; }
      var req = root.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function (ev) {
        var db = req.result;
        var tx = req.transaction;
        if (ev.oldVersion < 1) {
          db.createObjectStore('settings', { keyPath: 'key' });
          db.createObjectStore('sections', { keyPath: 'id' }).createIndex('order', 'order');
          db.createObjectStore('categories', { keyPath: 'id' }).createIndex('sectionId', 'sectionId');
          db.createObjectStore('sectionBudgets', { keyPath: 'id' }).createIndex('sectionId', 'sectionId');
          db.createObjectStore('categoryBudgets', { keyPath: 'id' }).createIndex('categoryId', 'categoryId');
          var ex = db.createObjectStore('expenses', { keyPath: 'id' });
          ex.createIndex('date', 'date'); ex.createIndex('categoryId', 'categoryId'); ex.createIndex('createdAt', 'createdAt');
          var inc = db.createObjectStore('incomes', { keyPath: 'id' });
          inc.createIndex('date', 'date'); inc.createIndex('sectionId', 'sectionId');
          var src = db.createObjectStore('incomeSources', { keyPath: 'id' });
          src.createIndex('searchKey', 'searchKey', { unique: true }); src.createIndex('lastUsedAt', 'lastUsedAt');
          db.createObjectStore('recurring', { keyPath: 'id' });
          var docs = db.createObjectStore('documents', { keyPath: 'id' });
          docs.createIndex('date', 'date'); docs.createIndex('expenseId', 'expenseId');
          db.createObjectStore('blobs', { keyPath: 'id' });
          db.createObjectStore('alertsShown', { keyPath: 'key' });

          // التعبئة الأولى داخل نفس المعاملة: يا كلها يا ولا شي
          var now = new Date().toISOString();
          SEED.sections.forEach(function (s) { tx.objectStore('sections').put(Object.assign({ archived: false }, s)); });
          SEED.categories.forEach(function (c, i) {
            tx.objectStore('categories').put({ id: 'cat-' + (i + 1), sectionId: c[0], name: c[1], icon: c[2], color: c[3], order: i, archived: false });
          });
          SEED.incomeSources.forEach(function (n, i) {
            tx.objectStore('incomeSources').put({ id: 'src-' + (i + 1), name: n, searchKey: root.Calc.normalizeSearch(n), lastUsedAt: '', builtin: true });
          });
          [['schemaVersion', SCHEMA_VERSION], ['startDay', 27], ['salary', 0], ['name', ''], ['lastSectionId', 'all'], ['createdAt', now]]
            .forEach(function (kv) { tx.objectStore('settings').put({ key: kv[0], value: kv[1] }); });
        }
      };
      req.onsuccess = function () {
        var db = req.result;
        db.onversionchange = function () { db.close(); };
        resolve(db);
      };
      req.onerror = function () { reject(req.error); };
      req.onblocked = function () { reject(new Error('blocked')); };
    });
    return dbPromise;
  }

  function reqP(r) {
    return new Promise(function (res, rej) { r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; });
  }
  function txDone(tx) {
    return new Promise(function (res, rej) {
      tx.oncomplete = function () { res(); };
      tx.onerror = function () { rej(tx.error); };
      tx.onabort = function () { rej(tx.error || new Error('abort')); };
    });
  }

  function getAll(store) {
    return open().then(function (db) { return reqP(db.transaction(store).objectStore(store).getAll()); });
  }
  function get(store, key) {
    return open().then(function (db) { return reqP(db.transaction(store).objectStore(store).get(key)); });
  }
  function put(store, value) {
    return open().then(function (db) {
      var tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).put(value);
      return txDone(tx).then(function () { return value; });
    });
  }
  function del(store, key) {
    return open().then(function (db) {
      var tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(key);
      return txDone(tx);
    });
  }
  // كتابة عدة سجلات في معاملة وحدة
  function putMany(ops) {
    var stores = [];
    ops.forEach(function (o) { if (stores.indexOf(o.store) < 0) stores.push(o.store); });
    return open().then(function (db) {
      var tx = db.transaction(stores, 'readwrite');
      ops.forEach(function (o) {
        if (o.del) tx.objectStore(o.store).delete(o.del);
        else tx.objectStore(o.store).put(o.value);
      });
      return txDone(tx);
    });
  }

  function getSettings() {
    return getAll('settings').then(function (rows) {
      var s = {};
      rows.forEach(function (r) { s[r.key] = r.value; });
      return s;
    });
  }
  function setSetting(key, value) { return put('settings', { key: key, value: value }); }

  // تحميل كل اللي تحتاجه الشاشات مرة وحدة
  function loadAll() {
    return Promise.all([
      getSettings(), getAll('sections'), getAll('categories'), getAll('expenses'), getAll('incomes'),
      getAll('incomeSources'), getAll('recurring'), getAll('sectionBudgets'), getAll('categoryBudgets'),
      getAll('documents'), getAll('alertsShown')
    ]).then(function (r) {
      return {
        settings: r[0],
        sections: r[1].sort(function (a, b) { return a.order - b.order; }),
        categories: r[2].sort(function (a, b) { return a.order - b.order; }),
        expenses: r[3], incomes: r[4],
        incomeSources: r[5], recurring: r[6], sectionBudgets: r[7], categoryBudgets: r[8],
        documents: r[9], alertsShown: r[10]
      };
    });
  }

  // طلب تخزين دائم عشان Safari ما يمسح البيانات
  function requestPersist() {
    if (root.navigator && navigator.storage && navigator.storage.persist) {
      return navigator.storage.persisted().then(function (p) { return p || navigator.storage.persist(); }).catch(function () { return false; });
    }
    return Promise.resolve(false);
  }

  var ALL_STORES = ['settings', 'sections', 'categories', 'sectionBudgets', 'categoryBudgets', 'expenses', 'incomes',
    'incomeSources', 'recurring', 'documents', 'blobs', 'alertsShown'];

  // قراءة كل الجداول (للتصدير)
  function exportAll() {
    return Promise.all(ALL_STORES.map(getAll)).then(function (r) {
      var out = {};
      ALL_STORES.forEach(function (n, i) { out[n] = r[i]; });
      return out;
    });
  }

  // استبدال كل البيانات في معاملة وحدة: يا كله يا ولا شي
  function replaceAll(data) {
    return open().then(function (db) {
      var tx = db.transaction(ALL_STORES, 'readwrite');
      ALL_STORES.forEach(function (n) {
        var st = tx.objectStore(n);
        st.clear();
        (data[n] || []).forEach(function (rec) { st.put(rec); });
      });
      return txDone(tx);
    });
  }

  // تقدير المساحة المستخدمة بالميجابايت
  function usageMB() {
    if (root.navigator && navigator.storage && navigator.storage.estimate) {
      return navigator.storage.estimate().then(function (e) { return Math.round((e.usage || 0) / 1048576); }).catch(function () { return null; });
    }
    return Promise.resolve(null);
  }

  root.DB = {
    ALL_STORES: ALL_STORES, exportAll: exportAll, replaceAll: replaceAll, usageMB: usageMB,
    open: open, uid: uid, getAll: getAll, get: get, put: put, del: del, putMany: putMany,
    getSettings: getSettings, setSetting: setSetting, loadAll: loadAll, requestPersist: requestPersist
  };
})(this);
