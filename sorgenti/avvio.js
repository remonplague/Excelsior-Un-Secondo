/* si parte: prima i dati veri, poi lo stesso codice del prototipo */
(function () {
  "use strict";
  var d = document, H = d.documentElement, C = window.EXC || (window.EXC = {});
  function $(s, r) { return (r || d).querySelector(s); } function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function txt(e) { return e ? String(e.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function plain(e) { var c = e.cloneNode(true); $$("script,style", c).forEach(function (x) { x.remove(); }); $$("br", c).forEach(function (b) { b.replaceWith("\n"); }); return String(c.textContent || "").replace(/[ \t]+/g, " ").trim(); }

  /* ---------- il ponte della posta: gira dentro la finestrella nascosta di msg.forumfree.it e parla solo con il forum ---------- */
  function ponte() {
    var q; try { q = JSON.parse(window.name.slice(9)); } catch (e) { return; } if (!/^https:\/\/[a-z0-9-]+\.forumfree\.it$/.test(q.h || "")) return; function di(o) { o.exc = 1; o.n = q.n; parent.postMessage(o, q.h); }
    function ava(r) { var i = $("img[src*='av-'],.thumbs img,.avatar img", r), s = i && i.getAttribute("src"); return s && !/avatar_nn/.test(s) ? s : ""; }
    if (q.fai) {
      if (q.fatto) { var b = txt($(".errors,.error .alert,.msg .alert")); window.name = ""; return di(b && /errore|error/i.test(d.body.className + b) ? { err: b.replace(/^.*?(file di aiuto|more information)\.?\s*/i, "").slice(0, 180) } : { ok: 1 }); }
      var f = $("#msgForm") || $("form[name=REPLIER]"); if (!f) return di({ err: txt($(".alert")).slice(0, 180) || "La posta non ha aperto il modulo." }); if (q.fai.a) f.elements.entered_name.value = q.fai.a; f.elements.msg_title.value = q.fai.t; f.elements.Post.value = q.fai.x; var s = f.elements.add_sent; if (s) s.checked = true; q.fatto = 1; window.name = "excposta:" + JSON.stringify(q); var z = d.createElement("input"); z.type = "hidden"; z.name = "sub_mit"; z.value = "1"; f.appendChild(z); f.onsubmit = null; HTMLFormElement.prototype.submit.call(f); return;
    }
    if (/CODE=03/.test(location.search)) { var p = $(".post"), c = p && ($("td.right .color", p) || $$("td.right", p)[1]); if (!p) return di({ err: "Questo messaggio non c’è più." }); return di({ t: txt($(".container .mtitle")), da: txt($(".nick a", p)), mid: ((($(".nick a", p) || {}).href || "").match(/MID=(\d+)/) || [])[1] || "", q: txt($(".when", p)).replace(/^Inviato il/i, ""), ava: ava(p), x: c ? plain(c) : "" }); }
    di({ l: $$("li.row-mp, .big_list > li[id^=msg]").map(function (r) { var a = $(".bb a", r); return a && { u: a.getAttribute("href"), t: txt(a), da: txt($(".xx a", r)), q: txt($(".zz .when", r)), ava: ava(r), nuovo: !/(^| )off( |$)/.test(r.className) }; }).filter(Boolean) });
  }

  function parti() {
    if (C.ponte) return ponte(); if (C.chiuso || C.nudo) return;
    var V = window.VIVO = window.EXCVIVO(), D = window.D, u = location.search, sez = V.BYF[+((V.BC.match(/(?:^| )f(\d{5,})/) || [])[1] || V.qs("f"))], t = +V.qs("t"), nuda = /[?&]nuda=1/.test(u); D.site.key = "exc"; var B = d.body;
    /* il forum originale resta sotto, nascosto: serve per leggere i numeri, per uscire e per gli avvisi */
    function sotto() { var f = d.createElement("div"); f.id = "ffd"; f.hidden = true; Array.prototype.slice.call(B.children).forEach(function (e) { if (/^(SCRIPT|STYLE|LINK|IFRAME)$/.test(e.tagName) || e.id === "sip" || /modal|toast|tippy|consent|slm_|cmp/i.test(e.id + e.className)) return; f.appendChild(e); }); B.appendChild(f); }
    V.carica().then(function () {
      var nat = V.MSG || nuda || (/[?&]act=/i.test(u) && !/act=(idx|home|Profile|Members)\b/i.test(u)), h = "";
      if (!nat) { if (/act=Profile/i.test(u)) h = "#utente/" + V.qs("MID"); else if (/act=Members/i.test(u)) h = "#utenti"; else if (t && !/act=/.test(u)) { var c = D.CH.filter(function (x) { return x.tid === t; })[0]; h = c ? "#pg/" + c.k : t === V.T.manuale ? "#manuale" : sez ? (V.GIOCO[sez] ? "#giocata/" : "#disc/") + sez + "/" + t : "#niente"; } else if (sez && /[?&]f=/.test(u)) h = V.GIOCO[sez] ? "#luogo/" + sez : sez === "manuale" ? "#manuale" : sez === "approvate" ? "#s-schedario" : "#fg/" + sez; if (u || h) history.replaceState(null, "", "/" + (h || location.hash)); }
      V.nat = nat; sotto(); $$("style").forEach(function (s) { if (/^\s*body\s*\{\s*background-attachment/.test(s.textContent)) { if (nat) s.textContent = "@scope (#ffn) {" + s.textContent + "}"; else s.disabled = true; } });
      var w = d.createElement("div"); w.innerHTML = '<canvas id="bgc" aria-hidden="true"></canvas><nav id="rail" aria-label="Menu"></nav><header id="tb"></header><nav id="nav" aria-label="Sezioni della pagina"></nav><main><div id="home"></div><div id="other" hidden></div></main><div id="ts" aria-live="polite"></div>'; var x = B.firstChild; while (w.firstChild) B.insertBefore(w.firstChild, x);
      H.lang = "it"; window.EXCBASE(); H.classList.add("exc-ok"); setTimeout(function () { var s = $("#sip"); if (s) s.remove(); }, 600);
    }).catch(function (e) { if (window.console) console.error("Excelsior", e); C.errore = e && (e.stack || e.message); H.classList.add("exc-nudo"); var s = $("#sip"); if (s) s.remove(); var f = $("#ffd"); if (f) f.hidden = false; });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", parti); else parti();
})();
