/* Excelsior dal vero: legge e scrive sul forum, e riempie i dati che nel prototipo erano finti.
   Gira prima di base.js. Se manca (prototipo), base.js usa i dati di dati.js così come sono. */
window.EXCVIVO = (function () {
  "use strict";
  var d = document, H = d.documentElement, W = window, CFG = W.EXC || (W.EXC = {}), D = W.D, CID = CFG.C || 1090922, SITO = CFG.H || "https://marvelbackup.forumfree.it", VER = 5, GIORNO = 864e5;
  var MSG = location.host.indexOf("msg.") === 0, $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function txt(e) { return e ? String(e.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function unent(s) { var t = d.createElement("textarea"); t.innerHTML = String(s == null ? "" : s); return t.value; }
  function arr(x) { return Array.isArray(x) ? x : x ? Object.keys(x).map(function (k) { return x[k]; }) : []; }
  function fold(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’`]/g, "'").trim(); }
  function qs(k, u) { var m = String(u == null ? location.search : u).match(new RegExp("[?&]" + k + "=([^&#]*)")); return m ? decodeURIComponent(m[1]) : ""; }
  function num(s) { return parseInt(String(s || "").replace(/[^\d-]/g, ""), 10) || 0; }
  function data(s) { if (!s) return null; if (s instanceof Date) return s; if (typeof s === "number") return new Date(s < 1e12 ? s * 1000 : s); var m = String(s).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/); if (m) return new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)); var x = new Date(s); return isNaN(x) ? null : x; }
  function min(s) { var x = data(s); return x ? Math.max(0, Math.round((Date.now() - x) / 6e4)) : 0; }
  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 1540483477); return (h ^ h >>> 15) >>> 0; }
  function ls(k, v) { try { if (arguments.length > 1) { if (v === null) localStorage.removeItem("exc_" + k); else localStorage.setItem("exc_" + k, JSON.stringify(v)); return v; } return JSON.parse(localStorage.getItem("exc_" + k) || "null"); } catch (e) { return null; } }

  /* ---------- le sezioni: nome nella skin → numero sul forum ---------- */
  var F = {}, BYF = {}, GIOCO = {}, n0 = CFG.F0 || 65124828; "bacheca presentazioni manuale alleanze approvate revisione prestavolti legami chiacchiere giochi concluse".split(" ").forEach(function (k) { F[k] = n0++; });
  D.G.forEach(function (g) { g.secs.forEach(function (s) { F[s.k] = n0++; GIOCO[s.k] = s; }); }); F.macchine = n0; if (CFG.F) Object.keys(CFG.F).forEach(function (k) { F[k] = CFG.F[k]; }); Object.keys(F).forEach(function (k) { BYF[F[k]] = k; });
  /* le discussioni che la skin usa da sola: numero nel riquadro «in cima», voce T */
  var T = CFG.T || {}, SERV = {}; Object.keys(T).forEach(function (k) { SERV[T[k]] = k; }); var DOVE = { giornale: "bacheca", via: "bacheca", liberi: "legami", tetto: "chiacchiere", muro: "chiacchiere", teorie: "chiacchiere", mosso: "chiacchiere", manuale: "manuale" };

  /* ---------- chi guarda ---------- */
  var ME = { mid: 0, name: "", guest: true, staff: false, ava: "", posta: 0, avvisi: 0 }, BC = d.body.className;
  (function () {
    var b = " " + BC + " ", a = $('.menuwrap a[class*="user"]'); ME.guest = / guest /.test(b); ME.staff = / (admin|mod|founder) /.test(b); ME.admin = / (admin|founder) /.test(b); try { ME.mid = +ff_mid || 0; ME.name = String(ff_name || ""); } catch (e) { }
    if (a) { if (!ME.mid) ME.mid = num(qs("MID", a.getAttribute("href"))); if (!ME.name) ME.name = txt($(".nick", a)) || txt(a); var i = $("img", a); if (i) ME.ava = i.getAttribute("src") || ""; } if (/avatar_nn|default/.test(ME.ava)) ME.ava = ""; if (ME.guest) ME.name = "";
  })();
  function conta() { var g = function (a) { if (!a) return 0; var m = (a.getAttribute("data-count") || txt($("em,i,b", a) || a)).match(/\d+/); return m ? +m[0] : 0; }; ME.posta = g($('.menuwrap a[id^="i"][href*="act=Msg"]')); ME.avvisi = g($('.menuwrap a[id^="n"][href="#notifications"]')); return ME; } conta();
  var STAFF = {}; (CFG.S || []).forEach(function (m) { STAFF[m] = 1; }); if (ME.staff) STAFF[ME.mid] = 1;

  /* ---------- gli attrezzi dello staff: si passa dal modulo di moderazione del forum ---------- */
  /* solo le sezioni toccate si rileggono */
  function scorda(t, f) { Object.keys(S.sec).forEach(function (k) { if (S.sec[k].some(function (x) { return x.id === +t; })) delete S.b[k]; }); if (f && BYF[+f]) delete S.b[BYF[+f]]; delete S.top[t]; S.tb = 0; salva(); }
  function sposta(t, f) { return pagina("/?t=" + t).then(function (g) { var m = $("form[name=modform]", g.doc); if (!m) throw new Error("Il forum non ti lascia spostare questa discussione."); return modulo(m, { CODE: "02" }); }).then(function (g) { var m = $("select[name=move_id]", g.doc); if (!m) throw new Error("Il forum non ha aperto il modulo per spostare."); return modulo(m.form, { move_id: f, leave: "n" }); }).then(function () { scorda(t, f); }); }
  function chiudi(t) { return pagina("/?t=" + t).then(function (g) { var m = $("form[name=modform]", g.doc); if (!m) throw new Error("Il forum non ti lascia chiudere questa discussione."); return modulo(m, { CODE: "00" }); }).then(function () { scorda(t); }); }

  /* ---------- leggere ---------- */
  function api(q) { return fetch("/api.php?" + q + "&cookie=1", { credentials: "same-origin" }).then(function (r) { return r.json(); }); }
  function pool(l, n, fn) { var i = 0, out = []; function via() { if (i >= l.length) return Promise.resolve(); var k = i++; return Promise.resolve().then(function () { return fn(l[k], k); }).then(function (r) { out[k] = r; }, function () { out[k] = null; }).then(via); } var w = []; for (var j = 0; j < Math.min(n, l.length); j++) w.push(via()); return Promise.all(w).then(function () { return out; }); }
  /* ForumFree accorcia i link lunghi: si riprende sempre l'indirizzo vero */
  function plain(h) { return unent(String(h || "").replace(/<a\s[^>]*?href="([^"]+)"[^>]*>\s*(?:https?:\/\/|www\.)[^<]*<\/a>/gi, "$1").replace(/<img\s[^>]*?alt="([^"]{1,12})"[^>]*>/gi, "$1").replace(/<span class="?edit"?>[\s\S]*?<\/span>/gi, "").replace(/<br\s*\/?>/gi, "\n").replace(/<(\/?)(b|i|u)>/gi, "[$1$2]").replace(/<[^>]+>/g, "")).replace(/\r/g, ""); }
  function lista(f, tutte, mx) {
    function una(j) { return arr(j.threads).map(function (t) { var i = t.info || {}, a = i.start || {}, b = i.last || {}; return { id: +t.id, t: unent(t.title), d: unent(t.desc || ""), am: +a.id || 0, au: unent(a.name || ""), lm: +b.id || 0, lu: unent(b.name || ""), q: b.date, r: +((i.stats || {}).replies || 0), v: +((i.stats || {}).views || 0), ch: /clos|chius/i.test(i.status || ""), pin: +i.pinned || 0, un: +i.unread || 0 }; }); }
    return api("f=" + f).then(function (j) { var l = una(j), p = +((j.info || {}).pages || 1); if (!tutte || p < 2 || !l.length) return l; mx = mx || 12; if (p > mx) l.altre = mx * l.length; var st = []; for (var k = 1; k < Math.min(p, mx); k++) st.push(k * l.length); return pool(st, 4, function (s) { return api("f=" + f + "&st=" + s).then(una); }).then(function (r) { var al = l.altre; r.forEach(function (x) { if (x) l = l.concat(x); }); if (al) l.altre = al; return l; }); });
  }
  function messaggi(t) {
    function una(j) { return arr(j.messages).map(function (m) { var u = m.user || {}, x = m.info || {}; return { id: +m.id, mid: +u.id || 0, nick: unent(u.nickname || ""), ava: /avatar_nn|default/.test(u.avatar || "") ? "" : u.avatar || "", q: x.date || x.time || "", x: plain(m.content) }; }); }
    return api("t=" + t).then(function (j) { if (!j || !j.info || !j.messages) throw new Error("La discussione non c’è più, oppure non la puoi vedere."); var i = j.info, l = una(j), p = +i.pages || 1, R = { info: i, sez: BYF[+i.section_id] || "", f: +i.section_id, t: unent(i.title), d: unent(i.desc || ""), ch: /clos|chius/i.test(i.state || ""), au: unent((j.starter || {}).nickname || ""), l: l }; if (p < 2 || !l.length) return conMiei(t, R); var st = []; for (var k = 1; k < Math.min(p, 30); k++) st.push(k * l.length); return pool(st, 4, function (s) { return api("t=" + t + "&st=" + s).then(una); }).then(function (r) { var V = {}; r.forEach(function (x) { if (x) R.l = R.l.concat(x); }); R.l = R.l.filter(function (m) { if (V[m.id]) return 0; V[m.id] = 1; return 1; }); return conMiei(t, R); }); });
  }

  /* ---------- scrivere: si passa sempre dal modulo del forum ---------- */
  var CP = { 8364: 128, 8218: 130, 402: 131, 8222: 132, 8230: 133, 8224: 134, 8225: 135, 710: 136, 8240: 137, 352: 138, 8249: 139, 338: 140, 381: 142, 8216: 145, 8217: 146, 8220: 147, 8221: 148, 8226: 149, 8211: 150, 8212: 151, 732: 152, 8482: 153, 353: 154, 8250: 155, 339: 156, 382: 158, 376: 159 };
  function enc(s) { var o = "", a = Array.from(String(s)); for (var i = 0; i < a.length; i++) { var ch = a[i], c = ch.codePointAt(0), b = -1; if (c < 128 || (c >= 160 && c < 256)) b = c; else if (CP[c]) b = CP[c]; if (b < 0) { o += encodeURIComponent("&#" + c + ";"); continue; } o += /[A-Za-z0-9_.*-]/.test(ch) ? ch : "%" + ("0" + b.toString(16).toUpperCase()).slice(-2); } return o; }
  function dec(r) { return r.arrayBuffer().then(function (b) { var h = new TextDecoder(d.characterSet || "windows-1252").decode(b); return { url: r.url, doc: new DOMParser().parseFromString(h, "text/html") }; }); }
  function pagina(u) { return fetch(u, { credentials: "same-origin" }).then(dec); }
  function modulo(f, v) { var p = []; $$("input,textarea,select", f).forEach(function (e) { var y = (e.type || "").toLowerCase(); if (!e.name || e.disabled || /^(submit|button|file|image)$/.test(y) || ((y === "checkbox" || y === "radio") && !e.checked) || e.name in v) return; p.push([e.name, e.value]); }); Object.keys(v).forEach(function (k) { p.push([k, v[k]]); }); var s = $("[name=submit_post]", f); if (s) p.push(["submit_post", s.value]); return fetch(f.getAttribute("action") || "/", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: p.map(function (x) { return enc(x[0]) + "=" + enc(x[1]); }).join("&") }).then(dec); }
  var FRETTA = /second|flood|troppo (in fretta|veloc)|non .{0,12}permesso inviare/i;
  function invia(u, v) { return pagina(u).then(function (g) { var t = $("form textarea[name=Post]", g.doc); if (!t) throw new Error(pulito(txt($(".alert,.mainbg", g.doc))) || "Il forum non ha aperto il modulo per scrivere."); return modulo(t.form, v); }).then(function (r) { var b = txt($(".errors, .error .alert, .msg .alert", r.doc)); if (b) throw new Error(pulito(b)); ls("ultimo", Date.now()); return r; }); }
  function pulito(s) { return String(s || "").replace(/^.*?riscontrato un errore\.?\s*/i, "").replace(/^.*?(file di aiuto|help files for more information)\.?\s*/i, "").slice(0, 220); }
  /* il forum vuole una pausa tra un messaggio e l'altro: la skin la conta e poi pubblica da sola */
  var PAUSA = 32e3; function scrivi(u, v, dici) { var q = (ls("ultimo") || 0) + PAUSA - Date.now(), g = 0; function prova() { return invia(u, v).catch(function (e) { if (FRETTA.test(e.message) && g++ < 2) return aspetta(PAUSA).then(prova); throw e; }); } function aspetta(ms) { var z = Date.now() + ms; return new Promise(function (r) { (function f() { var s = Math.ceil((z - Date.now()) / 1000); if (s <= 0) return r(); if (dici) dici("il forum vuole una pausa tra due messaggi: pubblico tra " + s + (s === 1 ? " secondo" : " secondi")); setTimeout(f, 1000); })(); }); } return q > 500 && v.Post != null && !/CODE=08/.test(u) ? aspetta(q).then(prova) : prova(); }
  /* i dati di ForumFree arrivano con qualche secondo di ritardo: quello che ho appena scritto si vede lo stesso */
  function miei(x) { var l = (ls("miei") || []).filter(function (m) { return Date.now() - m.q < 3e5; }); if (x) { x.q = Date.now(); l.push(x); ls("miei", l.slice(-12)); } return l; }
  function conMiei(t, R) { miei().forEach(function (m) { if (m.t !== +t) return; var h = R.l.filter(function (q) { return q.id === m.id; })[0]; if (m.mod) { if (h) h.x = m.x; return; } if (h || !m.id) return; R.l.push({ id: m.id, mid: ME.mid, nick: ME.name, ava: ME.ava, q: new Date(m.q).toISOString(), x: m.x }); }); return R; }
  function rispondi(t, f, x, dici) { return scrivi("/?act=Post&CODE=02&f=" + f + "&t=" + t, { Post: x }, dici).then(function (r) { var id = $$("li.post[id]", r.doc).reduce(function (m, l) { return Math.max(m, num((l.id.match(/\d+/) || [])[0])); }, 0); miei({ t: +t, id: id, x: x }); MIO[id] = 1; ls("mieid", Object.keys(MIO).slice(-80)); tocca(f, t); return id; }); }
  function nuova(f, t, s, x, dici) { return scrivi("/?act=Post&CODE=00&f=" + f, { TopicTitle: t, TopicDesc: s || "", Post: x }, dici).then(function (r) { var z = $(".topic[id]", r.doc), m = String(r.url || "").match(/[?&]t=(\d+)/) || String(z ? z.id : "").match(/(\d{5,})/) || String(r.doc.body.className).match(/\bt(\d{5,})/); tocca(f); if (m) return +m[1]; return lista(f).then(function (l) { var h = l.filter(function (q) { return q.t === t; })[0]; return h ? h.id : 0; }); }); }
  function modifica(f, t, p, x) { return scrivi("/?act=Post&CODE=08&f=" + f + "&t=" + t + "&p=" + p, { Post: x }).then(function () { miei({ t: +t, id: +p, x: x, mod: 1 }); tocca(f, t); }); }
  var MIO = {}; (ls("mieid") || []).forEach(function (i) { MIO[i] = 1; });
  function tocca(f, t) { var k = BYF[f]; if (S.b) delete S.b[k]; if (t && S.top) delete S.top[t]; salva(); }

  /* ---------- i comandi dentro un messaggio ---------- */
  function campi(x) { var o = {}; String(x || "").split("\n").forEach(function (l) { var m = l.match(/^\s*([A-Za-zÀ-ÿ' ’?]{2,36}?)\s*\??\s*:\s*(.*)$/); if (m && m[2]) { var k = fold(m[1]).replace(/\?/g, "").trim(); if (!(k in o)) o[k] = m[2].trim(); } }); return o; }
  function blocchi(x) { var o = {}, c = ""; String(x || "").split("\n").forEach(function (l) { var m = l.match(/^\s*\[b\]\s*([^\[]{2,70}?)\s*\[\/b\]\s*$/i); if (m) { c = m[1].trim(); o[c] = []; return; } if (c) o[c].push(l); }); Object.keys(o).forEach(function (k) { o[k] = o[k].join("\n").trim(); }); return o; }
  function bl(B, k) { k = fold(k); var h = Object.keys(B).filter(function (x) { return fold(x) === k; })[0]; return h ? B[h] : ""; }
  function righe(x) { return String(x || "").split("\n").map(function (l) { return l.trim(); }).filter(Boolean); }
  function barre(l) { return String(l).split("|").map(function (x) { return x.trim(); }); }
  function comandi(m) {
    var x = m.x, o = { id: m.id, mid: m.mid, nick: m.nick, ava: m.ava, q: m.q }, z; function via(re, f) { x = x.replace(re, function () { f.apply(0, arguments); return ""; }); }
    via(/\[come ([^\]]+)\]/i, function (_, a) { o.come = a.trim(); }); if (STAFF[m.mid] || !Object.keys(STAFF).length) via(/\[firma ([^\]]+)\]/i, function (_, a) { o.firma = a.trim(); }); via(/\[con ([^\]]+)\]/i, function (_, a) { o.con = a.split(",").map(function (s) { return s.trim(); }); }); via(/\[cerco\]/i, function () { o.cerco = 1; }); via(/\[fine\]/i, function () { o.fine = 1; }); via(/\[tocca a ([^\]|]+)(?:\|\s*(\d+)[^\]]*)?\]/i, function (_, a, b) { o.tocca = [a.trim(), b ? +b : 7]; }); via(/\[capitolo ([^\]|]+)\|([^\]]+)\]/i, function (_, a, b) { o.cap = [fold(a), b.trim()]; }); via(/\[pensa\]([\s\S]*?)\[\/pensa\]/i, function (_, a) { o.p = a.trim(); }); via(/\[prenoto ([^\]]+)\]/i, function (_, a) { o.pren = a.trim(); });
    via(/\[tiro ([^\]]+)\]/i, function (_, a) { var q = barre(a), b = q[0].match(/^(.+?)(?:\s*\+?\s*(-?\d+))?(?:\s+contro\s+(\d+))?$/i) || [0, q[0]]; z = { ab: b[1].trim(), mod: b[2] == null ? null : +b[2], tn: b[3] ? +b[3] : 13, what: q[1] || "", note: q[3] || "" }; if (q[2] && /^[1-6]-[1-6]-[1-6]$/.test(q[2]) && STAFF[m.mid]) z.d = q[2].split("-").map(Number); o.tiro = z; });
    o.testo = x.trim(); o.x = o.testo.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean); return o;
  }
  /* i dadi nascono dal numero del messaggio: chi ha scritto non può ritirarli, chi legge vede gli stessi */
  function dadi(id, n) { var h = hash("excelsior" + id + "." + (n || 0)), a = []; for (var i = 0; i < 3; i++) { a.push(h % 6 + 1); h = Math.floor(h / 6); } return a; }

  /* ---------- la memoria: si rilegge solo quello che è cambiato ---------- */
  var S = ls("vivo") || {}; if (S.v !== VER || S.mid !== ME.mid) S = { v: VER, mid: ME.mid, b: {}, sec: {}, top: {} };
  function salva() { S.t = Date.now(); ls("vivo", S); }
  function tavola(doc) { var B = {}, n = 0; $$(".board li[id^=f], .big_list li[id^=f], .board dd[id^=f]", doc).forEach(function (l) { var k = BYF[num(l.id.slice(1))]; if (!k) return; var a = $(".zz .where a", l); n++; B[k] = num(txt($(".topics em", l))) + "/" + num(txt($(".replies em", l))) + "/" + (a ? (a.getAttribute("href") || "").replace(/^.*\?/, "") : ""); }); if (!n) return null; B.$on = $$(".stats ol.users a", doc).map(txt); B.$osp = num(txt($(".stats .online_guests b", doc))); B.$ute = num(txt($$(".stats .bottom .right b", doc)[2])); return B; }
  function serve(k, t) { return GIOCO[k] || k === "approvate" || k === "revisione" || SERV[t.id] || k === "manuale" || STAFF[t.am]; }
  function sunto(k, t, R) {
    var L = R.l.map(comandi), o = { s: t.q + "/" + t.r }; if (SERV[t.id] || k === "manuale") { o.l = R.l.slice(0, 1).concat(R.l.slice(1).slice(-60)).map(function (m) { return { id: m.id, mid: m.mid, nick: m.nick, ava: m.ava, q: m.q, x: m.x }; }); return o; }
    if (k === "approvate" || k === "revisione") { o.l = R.l.slice(0, 1); var c0 = L[0]; o.fir = c0 && (c0.firma || (STAFF[c0.mid] && campi(c0.testo.split(/\[b\]/i)[0])["giocato da"])) || ""; return o; }
    o.ord = []; L.forEach(function (c, i) { if (c.con) c.con.forEach(function (n) { if (o.ord.indexOf(n) < 0) o.ord.push(n); }); if (c.come && !/^(la citt|lo staff)/i.test(c.come)) { if (o.ord.indexOf(c.come) < 0) o.ord.push(c.come); o.ult = c.come; o.ui = i; } if (c.tocca) { o.toc = [c.tocca[0], c.tocca[1], c.q]; o.ti = i; } if (c.cerco) o.ce = i + 1; if (c.fine) o.fi = 1; }); var z = L[L.length - 1]; o.ex = z && z.x[0] || ""; o.n = L.length; o.fir = L[0] && L[0].firma || ""; o.come1 = L[0] && L[0].come || ""; o.uq = z && z.q; return o;
  }
  function manca(t) { var h = S.top[t.id]; return !h || h.s !== t.q + "/" + t.r; }
  function resto() { var l = []; Object.keys(GIOCO).forEach(function (k) { (S.sec[k] || []).forEach(function (t) { if (manca(t)) l.push([k, t]); }); }); return l.sort(function (a, b) { return data(b[1].q) - data(a[1].q); }); }
  /* dieci scene alla volta, finché ce n'è */
  function recupera(f) { var l = resto().slice(0, 10), via = 0; if (!l.length) return; if (d.hidden) { setTimeout(function () { recupera(f); }, 8000); return; } pool(l, 3, function (c) { return messaggi(c[1].id).then(function (R) { S.top[c[1].id] = sunto(c[0], c[1], R); via++; }); }).then(function () { if (!via) return; salva(); componi(); f([], []); setTimeout(function () { recupera(f); }, 2500); }); }
  function aggiorna(B, forza) {
    var K = Object.keys(F).filter(function (k) { return B[k] && (forza || B[k] !== S.b[k]); }), C = [];
    return pool(K, 7, function (k) { return lista(F[k], 1, GIOCO[k] || k === "approvate" ? 12 : 5).then(function (l) { S.sec[k] = l; (S.piu = S.piu || {})[k] = l.altre || 0; var ok = 1; l.forEach(function (t) { if (serve(k, t)) C.push([k, t]); }); return ok; }); }).then(function (ok) {
      /* subito le schede, le discussioni di servizio e le 40 scene più fresche; le altre arrivano dopo, con calma */
      var X = C.filter(function (c) { return forza && !GIOCO[c[0]] || manca(c[1]); }), G = X.filter(function (c) { return GIOCO[c[0]]; }).sort(function (a, b) { return data(b[1].q) - data(a[1].q); }).slice(0, 40); function prima(c) { return c[0] === "approvate" || c[0] === "revisione" || c[0] === "manuale" || SERV[c[1].id]; } var altri = X.filter(function (c) { return !GIOCO[c[0]] && !prima(c); }).sort(function (a, b) { return data(b[1].q) - data(a[1].q); }).slice(0, 24); X = X.filter(function (c) { return !GIOCO[c[0]] && prima(c); }).concat(altri, G);
      return pool(X, 8, function (c) { return messaggi(c[1].id).then(function (R) { S.top[c[1].id] = sunto(c[0], c[1], R); }); }).then(function (r) { K.forEach(function (k, i) { if (ok[i]) S.b[k] = B[k]; }); return K.length; });
    }).then(function (n) { Object.keys(S.sec).forEach(function (k) { if (!B[k]) delete S.sec[k]; }); if (n || forza) { var vivi = {}; Object.keys(S.sec).forEach(function (k) { S.sec[k].forEach(function (t) { vivi[t.id] = 1; }); }); Object.keys(S.top).forEach(function (t) { if (!vivi[t]) delete S.top[t]; }); if (forza) S.tt = Date.now(); salva(); } return K; });
  }

  /* ---------- dal forum ai dati del prototipo ---------- */
  var AVA = {}, UT = {};
  function chiave(n, usate) { var k = fold(n).split(/\s+/)[0].replace(/[^a-z0-9]/g, "") || "x"; if (k === "staff" || usate[k]) k = fold(n).replace(/[^a-z0-9]/g, ""); return k; }
  var ORN = {}, SQN = {}; D.ORI.forEach(function (o) { ORN[fold(o.n)] = o.k; }); D.SQ.forEach(function (s) { SQN[fold(s[1])] = s; }); SQN.indipendente = SQN["da soli"];
  function numeri(f) { var N = ["mischia", "agilita", "resistenza", "vigilanza", "ego", "logica"], m = {}; String(f.numeri || "").replace(/([A-Za-zÀ-ÿ]+)\s*:?\s*(\d+)/g, function (_, a, b) { m[fold(a)] = +b; }); return N.map(function (k) { return f[k] != null ? num(f[k]) : m[k] || 0; }); }
  function scheda(t, m, usate) {
    var x = m.x, i = x.search(/\n\s*\[b\]/i), f = campi(i < 0 ? x : x.slice(0, i)), B = blocchi(x), n = f.nome || t.t, gr = f.squadra || "Indipendente", sq = SQN[fold(gr)] || D.SQ.filter(function (s) { return fold(gr).indexOf(fold(s[1]).slice(0, 6)) > -1; })[0] || SQN["da soli"], po = f.potere || f.origine || f["da dove viene"] || "", o = ORN[fold(po)] || Object.keys(ORN).filter(function (q) { return fold(po).indexOf(q) > -1; }).map(function (q) { return ORN[q]; })[0] || "scienza", al = f.maschera || "", occ = f.lavoro || "Ancora da scrivere", fir = (x.match(/\[firma ([^\]]+)\]/) || [])[1], by = f["giocato da"] || fir || m.nick, k = chiave(n, usate); if (usate[k]) k = "s" + t.id; usate[k] = 1;
    var pw = righe(bl(B, "Che cosa sa fare")).map(function (l) { var q = l.match(/^(.{2,60}?)\s*:\s*(.+)$/); return q ? [q[1], q[2]] : [l, ""]; }); if (!pw.length && f.poteri) pw = f.poteri.split(",").map(function (q) { return [q.trim(), ""]; });
    if (m.ava) AVA[m.nick] = m.ava; return { k: k, n: n, al: al || n, img: f.ritratto || D.VOLTI[hash(n) % D.VOLTI.length], c: /^#[0-9a-f]{3,8}$/i.test(f.colore || "") ? f.colore : sq[2], sq: sq[0], grp: sq[0] === "solo" ? "Indipendente" : sq[1], o: o, role: (al ? al + ", " : "") + occ.charAt(0).toLowerCase() + occ.slice(1), by: by, mine: ME.mid && (f["giocato da"] && STAFF[m.mid] ? fold(by) === fold(ME.name) : m.mid === ME.mid) ? 1 : 0, mid: m.mid, tid: t.id, pid: m.id, rk: num(f.livello) || 1, st: numeri(f), hp: num(f.salute) || 30, fo: num(f.energia) || 30, age: f.eta || "non lo dice", base: f.abita || "New York", occ: occ, or: f["da dove viene"] || f.origine || po || "non si sa", q: (f.frase || "").replace(/^[«"]|[»"]$/g, "") || "Ancora niente da dire.", civ: [f["chi sa chi e"] || "Nessuno", bl(B, "Chi sa il suo nome")], asp: bl(B, "Che aspetto ha") || "Nessuno l’ha ancora guardato bene.", car: bl(B, "Com'è dentro") || "Da scoprire giocando.", sto: bl(B, "Che cosa è successo") || "Una storia ancora da raccontare.", pw: pw, we: bl(B, "Il punto debole") || f["punto debole"] || "Non lo dice a nessuno.", lg0: righe(bl(B, "Le persone")).map(barre), lg: [] };
  }
  function trova(n) { var k = fold(n); if (!k) return null; return D.CH.filter(function (c) { return fold(c.n) === k; })[0] || D.CH.filter(function (c) { return fold(c.al) === k; })[0] || D.CH.filter(function (c) { return fold(c.n).split(/\s+/)[0] === k; })[0] || null; }
  function chi(n) { if (!n) return "staff"; if (/^(la citt|lo staff)/i.test(n)) return "staff"; var c = trova(n); return c ? c.k : n; }
  function soloVisibili(k) { return (S.sec[k] || []).filter(function (t) { return !SERV[t.id] || t.id === T.manuale; }); }
  function serv(k) { var h = S.top[T[k]]; return h && h.l ? h.l.slice(1) : []; }
  function serv0(k) { var h = S.top[T[k]]; return h && h.l ? h.l : []; }
  function autore(t) { var h = S.top[t.id]; return h && h.fir || t.au; }
  function componi() {
    var U = {}, sec = S.sec; D.CH = (sec.approvate || []).slice().sort(function (a, b) { return a.id - b.id; }).map(function (t) { var h = S.top[t.id]; return h && h.l && h.l[0] ? scheda(t, h.l[0], U) : null; }).filter(Boolean); D.REV = (sec.revisione || []).map(function (t) { var h = S.top[t.id], c = h && h.l && h.l[0] ? scheda(t, h.l[0], U) : null; if (c) { c.rev = 1; c.mine = 0; } return c; }).filter(Boolean); D.CH.concat(D.REV).forEach(function (c) { c.lg = c.lg0.map(function (l) { return [chi(l[0]) === "staff" ? l[0] : chi(l[0]), l[1] || "", l[2] || ""]; }); });
    var VIA = {}; serv("via").forEach(function (m) { VIA[m.mid] = /^\s*\[?torn/i.test(m.x) ? 0 : 1; }); V.via = VIA;
    D.TH = {}; D.PX = D.PX && D.PX.$ ? D.PX : { $: 1 }; var FIN = [];
    Object.keys(GIOCO).forEach(function (k) {
      D.TH[k] = (sec[k] || []).map(function (t) {
        var h = S.top[t.id]; if (!h || !h.ord) h = { ord: ["La città"], n: t.r + 1, uq: t.q, vuoto: 1 }; var w = h.ord.map(chi), fin = h.fi || t.ch, toc = h.toc && !(h.ui > h.ti) ? h.toc : null, u = chi(h.ult || h.ord[0]), i = w.indexOf(u), tu = toc ? chi(toc[0]) : w.length > 1 ? w[(i + 1) % w.length] : w[0] || "staff", st = fin ? 0 : h.vuoto ? 1 : w.length < 2 || (h.ce && !toc && h.ce - 1 >= (h.ui || 0)) ? 2 : 1, da = data(toc ? toc[2] : t.q) || new Date(), gi = toc ? toc[1] : 7, c = trova(tu) || D.CH.filter(function (q) { return q.k === tu; })[0], via = c && VIA[c.mid] && !STAFF[c.mid];
        var r = [t.t, w, min(t.q), st, h.n || t.r + 1, fin ? "" : tu, via ? 7 : Math.max(0, Math.ceil(gi - (Date.now() - da) / GIORNO)), t.d || "Senza una nota", t.id, h.ex, t.un]; if (fin) { var a = trova(h.come1); FIN.push([t.t, a ? a.by : autore(t), min(t.q), t.id, t.r, t.un, k]); } return r;
      }).filter(Boolean).sort(function (a, b) { return a[2] - b[2]; });
    });
    Object.keys(D.FG).forEach(function (k) { D.FG[k].piu = S.piu && S.piu[k] || 0; D.FG[k].th = k === "approvate" ? [] : soloVisibili(k).map(function (t) { return [t.t, autore(t), min(t.q), t.id, t.r, t.un, k]; }); if (k === "concluse") D.FG[k].th = D.FG[k].th.concat(FIN); D.FG[k].th.sort(function (a, b) { return a[2] - b[2]; }); });
    /* il giornale: l'ultimo numero scritto */
    var g = serv0("giornale").filter(function (m) { return /^\s*titolo\s*:/im.test(m.x); }).pop(); if (g) { var f = campi(g.x.split(/\[b\]/i)[0]), B = blocchi(g.x); D.GIO = { t: esc(f.titolo), s: esc(f.occhiello), a: righe(bl(B, "Articolo")).map(esc), b: righe(bl(B, "Brevi")).map(function (l) { var q = barre(l); return [esc(q[0]), esc(q[1] || ""), ind(q[2])]; }).slice(0, 3) }; D.NOTI = righe(bl(B, "Ultim'ora")).map(barre).filter(function (q) { return q[1]; }); V.ev = {}; righe(bl(B, "Calendario")).map(barre).forEach(function (q) { var m = q[0].match(/^(\d{4})-(\d\d?)-(\d\d?)$/); if (m) V.ev[+m[1] + "-" + (+m[2] - 1) + "-" + +m[3]] = [q[1], q[2] || "", q[3] ? ind(q[3]) : ""]; }); }
    /* i canon liberi e gli annunci */
    var P = {}, LI = serv0("liberi"); LI.forEach(function (m) { var c = comandi(m); if (c.pren && Date.now() - data(m.q) < 2 * GIORNO) P[fold(c.pren)] = c.firma || m.nick; }); V.pren = P; if (LI[0]) { var b0 = blocchi(LI[0].x); D.FREE = Object.keys(b0).map(function (n) { var r = righe(b0[n]), q = barre(r[0] || ""); return [n, q[0] || "", q[1] || "Indipendente", q[2] || "#E0343F", r.slice(1).join(" ")]; }).filter(function (q) { return !trova(q[0]) && q[4]; }); D.CERCO = []; LI.slice(1).forEach(function (m) { var b = blocchi(m.x); Object.keys(b).forEach(function (n) { var r = righe(b[n]); if (!trova(n)) D.CERCO.push([n, r[0] || "", r.slice(1).join(" ")]); }); }); }
    Object.keys(D.LIB).forEach(function (o) { if (trova(D.LIB[o])) D.LIB[o] = "chi vuoi tu"; });
    /* il tetto, il muro, le teorie, chi si muoveva */
    D.CHAT = serv("tetto").slice(-30).map(function (m) { var c = comandi(m); if (m.ava) AVA[m.nick] = m.ava; return [c.come ? chi(c.come) : c.firma || m.nick, c.testo, min(m.q), MIO[m.id] ? 1 : 0, m.id]; }); D.BIG = serv("muro").map(function (m) { var c = comandi(m); return [c.firma || m.nick, c.testo]; }); D.TEO = serv("teorie").map(function (m) { var c = comandi(m); return [c.firma || m.nick, c.testo]; });
    var MO = {}; serv("mosso").forEach(function (m) { var c = comandi(m), k = trova(c.come); if (!k) return; if (/^fermo$/i.test(c.testo)) delete MO[k.k]; else MO[k.k] = [k.k, esc(c.testo), m.id, m.mid]; }); V.mosso = MO; D.MOV = Object.keys(MO).map(function (k) { return MO[k]; }).slice(0, 3);
    /* il manuale: ogni messaggio è un capitolo */
    var M = serv0("manuale").map(comandi).filter(function (c) { return c.cap; }).map(function (c) { return { k: c.cap[0], t: c.cap[1], b: manuale(c.testo), id: c.id }; }); if (M.length) D.MAN = M;
    D.ON = S.on || []; var st = 0; Object.keys(D.TH).forEach(function (k) { D.TH[k].forEach(function (t) { if (t[3]) st++; }); }); D.END.st = [[D.CH.length, "personaggi in città"], [st, "scene aperte"], [String(D.FREE.length), "canon famosi ancora liberi"], ["1", "secondo che nessuno sa spiegare"]];
    D.VOLTI = D.VOLTI || []; if (ME.ava) AVA[ME.name] = ME.ava;
  }
  function ind(u) { u = String(u || "").trim(); if (/^(#|https?:\/\/|\/)/.test(u)) return esc(u); return "#s-oggi"; }
  function riga(s) { return esc(s).replace(/\[(\/?)(b|i|u)\]/gi, "<$1$2>"); }
  function manuale(x) { var h = "", ul = 0; function chiudi() { if (ul) { h += "</ul>"; ul = 0; } } String(x).split(/\n+/).forEach(function (l) { l = l.trim(); if (!l) return; var m; if (/^\[prova\]$/i.test(l)) { chiudi(); h += '<div class="prv"><button class="btn red" id="tira">Tira contro 13, con +3</button><div id="esito" aria-live="polite"></div></div>'; return; } if ((m = l.match(/^\[b\]([^\[]+)\[\/b\]$/i))) { chiudi(); h += "<h3>" + esc(m[1]) + "</h3>"; return; } if ((m = l.match(/^[-•]\s+(.*)$/))) { if (!ul) { h += "<ul>"; ul = 1; } h += "<li>" + riga(m[1]) + "</li>"; return; } chiudi(); if ((m = l.match(/^\[i\]([\s\S]+)\[\/i\]$/i))) { h += '<p style="margin-top:20px;color:var(--mut)">' + riga(m[1]) + "</p>"; return; } h += "<p>" + riga(l) + "</p>"; }); chiudi(); return h; }

  /* ---------- una discussione intera, pronta da leggere ---------- */
  function discussione(t) {
    return messaggi(t).then(function (R) {
      var k = R.sez, P = R.l.map(function (m) { var c = comandi(m), w = c.come ? chi(c.come) : "@" + (c.firma || m.nick); if (m.ava && !c.firma) AVA[m.nick] = m.ava; if (w[0] === "@") UT[w.slice(1)] = { mid: c.firma ? 0 : m.mid, ava: c.firma ? "" : m.ava }; var p = { w: w, m: min(m.q), x: c.x.length ? c.x : ["…"], id: m.id, mid: m.mid, testo: m.x }; if (c.p) p.p = c.p; if (c.tiro) p.roll = lancio(c.tiro, c.come, m.id); return p; }); D.PX[k + "/" + t] = P; V.disc[t] = { k: k, f: R.f, t: R.t, d: R.d, ch: R.ch, au: R.au }; fetch("/?t=" + t, { credentials: "same-origin" }).catch(function () { }); return P;
    });
  }
  var ABI = ["Mischia", "Agilità", "Resistenza", "Vigilanza", "Ego", "Logica"];
  function lancio(z, come, id) { var c = trova(come), i = ABI.map(fold).indexOf(fold(z.ab)), mod = z.mod != null ? z.mod : c && i > -1 ? c.st[i] : 0; return { what: z.ab + (z.what ? ": " + z.what : ""), ab: z.ab, mod: mod, tn: z.tn, d: z.d || dadi(id), note: z.note }; }

  /* la ricerca a fondo */
  function tutte() { var l = []; Object.keys(S.sec).forEach(function (k) { if (k === "macchine" && !ME.staff) return; S.sec[k].forEach(function (t) { if (!SERV[t.id] || t.id === T.manuale) l.push([k, t]); }); }); return l.sort(function (a, b) { return data(b[1].q) - data(a[1].q); }).slice(0, 300); }
  function fondo(G, f) { var via = 0; return pool(G, 5, function (g) { if (via) return; return messaggi(g[1].id).then(function (R) { if (f(g, R.l.map(function (m) { var c = comandi(m); return { id: m.id, testo: c.testo, w: c.come ? chi(c.come) : c.firma || m.nick }; })) === false) via = 1; }); }); }

  /* ---------- le novità mentre guardi ---------- */
  /* niente letture di nascosto della pagina principale: ForumFree le conterebbe come visite (termini, 2.5). Le novità arrivano dalla sua API, una sezione alla volta: quella che stai guardando e, a giro, un altro paio.
     La pagina principale si rilegge solo quando la persona si sposta davvero, e al massimo ogni cinque minuti. */
  function copia(l) { var B = {}; Object.keys(S.b).forEach(function (k) { B[k] = S.b[k]; }); B.$on = S.on || []; l.forEach(function (k) { if (S.b[k]) S.b[k] = "-"; }); return B; }
  function novita(f) {
    var fermo = 0, giro = 0, K0 = Object.keys(F); function dove() { var h = location.hash.split("/"); return /^#(luogo|giocata|fg|disc)$/.test(h[0]) ? h[1] : ""; }
    function leggi(Bp) { if (d.hidden || fermo) return; fermo = 1; var prima = {}; Object.keys(S.top).forEach(function (t) { prima[t] = S.top[t].s; }); return Bp().then(function (B) { if (!B) return; return aggiorna(B).then(function (K) { if (!K.length) return; componi(); var N = []; K.forEach(function (k) { if (GIOCO[k] || D.FG[k]) (S.sec[k] || []).forEach(function (t) { if (t.lm !== ME.mid && !SERV[t.id] && S.top[t.id] && prima[t.id] !== S.top[t.id].s) N.push([k, t, S.top[t.id]]); }); }); f(N, K); }); }).catch(function () { }).then(function () { fermo = 0; }); }
    setTimeout(function () { recupera(f); }, 3500);
    setInterval(function () { leggi(function () { var q = dove(), l = q ? [q] : []; for (var z = 0; z < K0.length && l.length < 3; z++) { var k = K0[giro++ % K0.length]; if (S.b[k] && l.indexOf(k) < 0) l.push(k); } return Promise.resolve(copia(l)); }); }, 75e3);
    W.addEventListener("hashchange", function () { if (Date.now() - (S.tb || 0) > 3e5) { S.tb = Date.now(); leggi(function () { return pagina("/").then(function (g) { var B = tavola(g.doc); if (B) S.on = B.$on; return B; }); }); } });
  }

  function carica() {
    if (MSG || ME.guest && CFG.LOCK) { vuoto(); return Promise.resolve(); }
    var qui = d.body.id === "board" && !/[?&]act=/.test(location.search) ? tavola(d) : null;
    var sz = BYF[+((BC.match(/(?:^| )f(\d{5,})/) || [])[1] || qs("f"))], rec = !qui && Object.keys(S.b).length && Date.now() - (S.tb || 0) < 6e5;
    return (qui ? Promise.resolve(qui) : rec ? Promise.resolve(copia(sz ? [sz] : [])) : pagina("/").then(function (g) { return tavola(g.doc); })).then(function (B) { if (!B) { vuoto(); return; } if (!rec) { S.tb = Date.now(); salva(); } S.on = B.$on; return aggiorna(B, !S.tt || Date.now() - S.tt > 36e5 * 6).then(componi); }).catch(function (e) { if (W.console) console.warn("Excelsior", e); if (Object.keys(S.sec).length) componi(); else vuoto(); });
  }
  function vuoto() { D.CH = []; D.TH = {}; D.PX = { $: 1 }; Object.keys(GIOCO).forEach(function (k) { D.TH[k] = []; }); Object.keys(D.FG).forEach(function (k) { D.FG[k].th = []; }); D.CHAT = []; D.BIG = []; D.TEO = []; D.MOV = []; D.ON = []; D.END.st[0][0] = 0; D.END.st[1][0] = 0; }

  var V = { ME: ME, F: F, BYF: BYF, T: T, CID: CID, SITO: SITO, MSG: MSG, BC: BC, AVA: AVA, UT: UT, SERV: SERV, disc: {}, ev: null, pren: {}, via: {}, mosso: {}, STAFF: STAFF, carica: carica, componi: componi, aggiorna: aggiorna, tavola: tavola, pagina: pagina, discussione: discussione, rispondi: rispondi, nuova: nuova, modifica: modifica, messaggi: messaggi, comandi: comandi, lancio: lancio, trova: trova, chi: chi, conta: conta, novita: novita, sposta: sposta, chiudi: chiudi, tutte: tutte, fondo: fondo, qs: qs, txt: txt, fold: fold, esc: esc, min: min, data: data, num: num, ls: ls, riga: riga, serv: serv, MIO: MIO, S: S, GIOCO: GIOCO, DOVE: DOVE };
  return V;
});
