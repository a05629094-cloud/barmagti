/* برمجتي — التخزين والمزامنة المشتركة */
window.BM = (function () {
  // لو حبيت تشغّل المزامنة بين الأجهزة، املأ البيانات دي (Supabase).
  var SYNC = { url: "", key: "", table: "barmagti_students" };

  var K = { roster: "bm.roster", cur: "bm.cur", st: "bm.st.", pin: "bm.pin", teacher: "bm.teacher" };

  function read(k, def) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function write(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }

  function roster() { return read(K.roster, []); }
  function saveRoster(r) { write(K.roster, r); }

  function newId() {
    return "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function blank(name, avatar) {
    return {
      id: newId(),
      name: name || "طالب",
      avatar: avatar || "🦉",
      xp: 0,
      streak: { last: "", count: 0 },
      created: new Date().toISOString(),
      progress: {},
      badges: []
    };
  }

  function getState(id) {
    var s = read(K.st + id, null);
    return s;
  }

  function saveState(s) {
    s.updated_at = new Date().toISOString();
    write(K.st + s.id, s);
    var r = roster();
    var found = false;
    for (var i = 0; i < r.length; i++) {
      if (r[i].id === s.id) { r[i].name = s.name; r[i].avatar = s.avatar; r[i].xp = s.xp; found = true; }
    }
    if (!found) r.push({ id: s.id, name: s.name, avatar: s.avatar, xp: s.xp });
    saveRoster(r);
    pushRemote(s);
    return s;
  }

  function currentId() { return read(K.cur, null); }
  function setCurrent(id) { write(K.cur, id); }

  function allLocal() {
    var out = [];
    var r = roster();
    for (var i = 0; i < r.length; i++) {
      var s = getState(r[i].id);
      if (s) out.push(s);
    }
    return out;
  }

  function syncOn() { return !!(SYNC.url && SYNC.key); }
  function syncInfo() { return { on: syncOn(), url: SYNC.url }; }

  function pushRemote(s) {
    if (!syncOn()) return;
    try {
      fetch(SYNC.url + "/rest/v1/" + SYNC.table, {
        method: "POST",
        headers: {
          "apikey": SYNC.key,
          "Authorization": "Bearer " + SYNC.key,
          "Content-Type": "application/json",
          "Prefer": "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify([{
          id: s.id,
          name: s.name,
          avatar: s.avatar,
          xp: s.xp || 0,
          done: Object.keys(s.progress || {}).length,
          updated_at: s.updated_at || new Date().toISOString(),
          data: s
        }])
      }).catch(function () {});
    } catch (e) {}
  }

  function pullRemote() {
    if (!syncOn()) return Promise.resolve(null);
    return fetch(SYNC.url + "/rest/v1/" + SYNC.table + "?select=*&order=updated_at.desc&limit=200", {
      headers: { "apikey": SYNC.key, "Authorization": "Bearer " + SYNC.key }
    }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }

  return {
    read: read, write: write,
    roster: roster, saveRoster: saveRoster,
    newId: newId, blank: blank,
    getState: getState, saveState: saveState,
    currentId: currentId, setCurrent: setCurrent,
    allLocal: allLocal,
    syncOn: syncOn, syncInfo: syncInfo, pushRemote: pushRemote, pullRemote: pullRemote
  };
})();
