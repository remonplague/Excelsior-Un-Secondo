/* si esegue sulla homepage del forum vero: apre di fianco il sito e il prototipo, e li confronta pezzo per pezzo.
   DALVERO(["-","luogo/hells","giocata/manhattan/0","pg/susan@spille"], 1905, 945) */
window.DALVERO = async function (HS, w, h, sha, day) {
  var B = "https://raw.githubusercontent.com/remonplague/Excelsior-Un-Secondo/" + (sha || "main") + "/prototipo/", R = window.ESITO = { fatto: 0, righe: [], tot: 0, ug: 0 }, W = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  if (!window.FOTOGRAFA) (0, eval)(await fetch(B + "confronta.js").then(function (r) { return r.text(); }));
  var K = { "manhattan/0": "Venti dollari per una foto", "manhattan/1": "Invito con il bordo nero", "hells/0": "Il menù di Josie", "village/0": "Il ragazzo sul gradino", "harlem/0": "Aspetta, fulmine", "queens/0": "You Crossed My Path", "wakanda/0": "Il treno senza binari" };
  function riq(u) { var f = document.createElement("iframe"); f.style.cssText = "position:fixed;left:0;top:0;width:" + w + "px;height:" + h + "px;border:0;z-index:99998;opacity:.01;pointer-events:none"; f.src = u; document.body.appendChild(f); return f; }
  var P = await fetch(B + "un-secondo.html").then(function (r) { return r.text(); }), b = riq(URL.createObjectURL(new Blob([P], { type: "text/html" }))), a = riq("/?prova=" + Date.now()); R.chiudi = function () { a.remove(); b.remove(); };
  for (var i = 0; i < 60 && !(a.contentDocument && a.contentDocument.documentElement && a.contentDocument.documentElement.classList.contains("exc-ok") && b.contentWindow.APP); i++) await W(400); await W(1800);
  var A = a.contentWindow, Q = b.contentWindow; if (day) { [A, Q].forEach(function (x) { if (x.APP.day() !== (day === 1)) x.document.documentElement.classList.toggle("day"); }); await W(500); }
  function num(t) { return t.replace(/\d+/g, "#").replace(/(adesso|ieri|# (min|ore|ora|giorni) fa)/g, "@"); }
  function conf(X, Y) {
    var x = X.map(function (e) { return e.n + "|" + e.p; }), y = Y.map(function (e) { return e.n + "|" + e.p; }), n = x.length, m = y.length, T = [], i, j, D = [], ok = 0; for (i = 0; i <= n; i++) T.push(new Uint16Array(m + 1)); for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) T[i][j] = x[i] === y[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
    i = j = 0; while (i < n && j < m) { if (x[i] === y[j]) { var p = X[i], q = Y[j], d = [], g = /^g(\.|#|$)/.test(p.n); if (!g) p.r.forEach(function (v, k) { if (Math.abs(v - q.r[k]) > 1) d.push("xywh"[k] + " " + v + "→" + q.r[k]); }); Object.keys(Object.assign({}, p.o, q.o)).forEach(function (k) { if (p.o[k] !== q.o[k]) d.push(k + " " + String(p.o[k]).slice(0, 40) + "→" + String(q.o[k]).slice(0, 40)); }); if (num(p.t) !== num(q.t)) d.push("testo «" + p.t.slice(0, 30) + "»→«" + q.t.slice(0, 30) + "»"); if (d.length) D.push("≠ " + p.n + ": " + d.join("; ")); else ok++; i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) { D.push("- " + X[i].n + " " + X[i].t.slice(0, 24)); i++; } else { D.push("+ " + Y[j].n + " " + Y[j].t.slice(0, 24)); j++; } }
    for (; i < n; i++) D.push("- " + X[i].n); for (; j < m; j++) D.push("+ " + Y[j].n); return { ok: ok, D: D };
  }
  for (var z = 0; z < HS.length; z++) {
    var s = HS[z].split("@"), v = s[0], u = v; if (/^giocata\//.test(v)) { var t = K[v.slice(8)], g = A.APP.THS.filter(function (e) { return e.t === t; })[0]; if (!g) { R.righe.push(HS[z] + ": manca"); continue; } u = "giocata/" + g.sec + "/" + g.i; var seg = A.APP.LS.get("seg", {}); delete seg[g.i]; A.APP.LS.set("seg", seg); }
    Q.location.hash = v === "-" ? "" : v; A.location.hash = u === "-" ? "" : u; await W(/giocata/.test(v) ? 2200 : 1000); if (s[1]) { var k = s[1].split(":"); [A, Q].forEach(function (e) { e.APP.POP[k[0]](k[1]); }); await W(700); }
    var F1 = FOTOGRAFA(Q), F2 = FOTOGRAFA(A), C = conf(F1, F2); if (s[1]) { A.APP.close(); Q.APP.close(); } R.ug += C.ok; R.tot += C.D.length; R.righe.push(HS[z] + ": " + C.ok + " uguali, " + C.D.length + " diverse"); (R.det = R.det || {})[HS[z]] = C.D;
  } R.fatto = 1;
};
