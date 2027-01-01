/* dai dati del prototipo ai testi da pubblicare sul forum: node contenuti/genera.js */
const fs = require("fs"), P = __dirname + "/../sorgenti/"; global.window = {};
eval(fs.readFileSync(P + "dati.js", "utf8")); eval(fs.readFileSync(P + "dati2.js", "utf8"));
const D = window.D, F = {}, O = {}, S = {}, L = [];
"bacheca presentazioni manuale alleanze approvate revisione prestavolti legami chiacchiere giochi concluse".split(" ").forEach((k, i) => F[k] = 65124828 + i);
let n = 65124839; D.G.forEach(g => g.secs.forEach(s => F[s.k] = n++)); F.macchine = n;
D.ORI.forEach(o => O[o.k] = o.n); D.SQ.forEach(s => S[s[0]] = s[1]);
const nome = k => (D.CH.filter(c => c.k === k)[0] || { n: k }).n;
/* m = quanti minuti fa, nel prototipo: serve solo alle prove */
const nuovo = (k, f, t, d, x, m) => L.push({ k, f: F[f], t, d, x: x.trim(), m: m || 9000 }), risp = (r, x, m) => L.push({ r, x: x.trim(), m: m || 9000 });
/* ---- le discussioni di servizio ---- */
const G = D.GIO, EV = [["2027-01-09", "Pizza sul tetto", "Si chiacchiera tutti insieme, dalle nove di sera. Maschere facoltative.", "#s-tetto"], ["2027-01-17", "Atto primo", "Il primo evento dello staff: chi ha rubato il secondo? Si gioca in gruppo.", "#lavagna"], ["2027-01-24", "Basket", "X-Men contro tutti gli altri, al campetto. Niente poteri. Nessuno ci crede.", ""], ["2027-01-31", "Contest", "Ultimo giorno per la prima pagina più bella.", "#fg/giochi"], ["2027-02-14", "Il ballo", "Il Club Infernale invita. Si entra in nero.", ""]];
const riga = a => a.filter((x, i) => x || i < a.length - 1).join(" | ").replace(/ \| $/, "");
nuovo("giornale", "bacheca", "Edizione della sera", "Il giornale della homepage", `[i]Questo messaggio è il giornale della homepage. Per un numero nuovo, rispondi qui con la stessa forma: il sito usa l'ultimo.[/i]

Titolo: ${G.t}
Occhiello: ${G.s}

[b]Articolo[/b]
${G.a.join("\n\n")}

[b]Brevi[/b]
${G.b.map(riga).join("\n")}

[b]Ultim'ora[/b]
${D.NOTI.map(riga).join("\n")}

[b]Calendario[/b]
${EV.map(riga).join("\n")}`);
nuovo("liberi", "legami", "Cercasi eroe", "I famosi ancora liberi, e gli annunci", `[i]Il primo messaggio è l'elenco dei famosi ancora liberi. Chi ha una scheda approvata sparisce da solo.[/i]

${D.FREE.map(f => `[b]${f[0]}[/b]\n${f[1]} | ${f[2]} | ${f[3]}\n${f[4]}`).join("\n\n")}`);
nuovo("tetto", "chiacchiere", "Il tetto", "La chiacchierata della homepage", "[i]Qui nessuno deve salvare nessuno. Ogni risposta compare sul tetto, in homepage.[/i]");
nuovo("muro", "chiacchiere", "Scritto sul muro", "Una cosa bella di oggi", "[i]Una cosa bella di oggi, in una riga. Le ultime due si leggono sul tetto.[/i]");
nuovo("teorie", "chiacchiere", "Chi ha rubato il secondo?", "Le teorie attaccate alla lavagna", "[i]Una teoria per messaggio. Lo staff legge tutto e, ogni tanto, copia.[/i]");
nuovo("mosso", "chiacchiere", "Chi si muoveva", "In quel secondo, tu dov'eri?", "[i]Chi si muoveva in quel secondo, e che cosa stava facendo.[/i]");
nuovo("via", "bacheca", "Chi è via", "I sette giorni si fermano", "[i]Si scrive da solo quando premi «Sono via». Finché sei via, nessuna scadenza.[/i]");
risp("liberi", D.CERCO.map(c => `[b]${c[0]}[/b]\n${c[1]}\n${c[2]}`).join("\n\n"));
/* ---- le schede ---- */
D.CH.forEach(c => nuovo("pg:" + c.k, "approvate", c.n, c.al, `Nome: ${c.n}
Maschera: ${c.al}
Squadra: ${c.grp}
Potere: ${O[c.o]}
Da dove viene: ${c.or}
Livello: ${c.rk}
Salute: ${c.hp}
Energia: ${c.fo}
Mischia: ${c.st[0]}
Agilità: ${c.st[1]}
Resistenza: ${c.st[2]}
Vigilanza: ${c.st[3]}
Ego: ${c.st[4]}
Logica: ${c.st[5]}
Età: ${c.age}
Abita: ${c.base}
Lavoro: ${c.occ}
Chi sa chi è: ${c.civ[0]}
Ritratto: ${c.img}
Colore: ${c.c}
Giocato da: ${c.by}
Frase: ${c.q}

[b]Che aspetto ha[/b]
${c.asp}

[b]Com'è dentro[/b]
${c.car}

[b]Che cosa è successo[/b]
${c.sto}

[b]Chi sa il suo nome[/b]
${c.civ[1]}

[b]Che cosa sa fare[/b]
${c.pw.map(p => p[0] + ": " + p[1]).join("\n")}

[b]Il punto debole[/b]
${c.we}

[b]Le persone[/b]
${c.lg.map(l => [nome(l[0]), l[1], l[2]].join(" | ")).join("\n")}`));
/* ---- il manuale ---- */
const bb = h => h.replace(/<div class="prv">.*?<\/div><\/div>/, "\n\n[prova]\n\n").replace(/<p style="margin-top:20px[^>]*>(.*?)<\/p>/, "\n\n[i]$1[/i]\n\n").replace(/<h3>(.*?)<\/h3>/g, "\n\n[b]$1[/b]\n").replace(/<ul>/g, "\n").replace(/<\/ul>/g, "\n\n").replace(/<li>(.*?)<\/li>/g, "- $1\n").replace(/<b>/g, "[b]").replace(/<\/b>/g, "[/b]").replace(/<p>/g, "").replace(/<\/p>/g, "\n\n").replace(/\n{3,}/g, "\n\n").trim();
D.MAN.forEach((m, i) => { const x = `[capitolo ${m.k} | ${m.t}]\n\n${bb(m.b)}`; i ? risp("manuale", x, 5000) : nuovo("manuale", "manuale", "Leggimi per primo", "Ogni messaggio è un capitolo", x); });
/* ---- fuori gioco: dal più vecchio al più nuovo ---- */
const T = {
  "Richieste di affiliazione": ["Banner, scambi, buon vicinato", "Hai un forum e vuoi fare lo scambio? Rispondi qui con il nome, il link e un banner 88x31.\n\nControlliamo una volta a settimana. Non serve mettersi il costume."],
  "Torno a giocare dopo nove anni": ["Con calma", "Ciao a tutti, sono Akio. L'ultima volta che ho scritto una giocata c'erano ancora le faccine gialle.\n\nGioco Felicia, Johnny e Loki, cioè un furto, un incendio e una bugia. Scrivo due volte a settimana, di solito la sera."],
  "Elenco dei volti occupati": ["Un volto per ogni maschera", "Qui c'è l'elenco dei volti già presi. Quando la tua scheda è approvata, il volto è tuo.\n\nPer adesso i ritratti sono segnaposto: scegli con calma."],
  "Assenze di fine anno": ["Chi parte, chi resta", "Sono via dal 23 al 2. Peter e Matt restano fermi dove sono: uno appeso a un cornicione, l'altro in tribunale.\n\nSe qualcuno ha bisogno di loro, li sposti pure di un isolato."],
  "Gennaio in città: gli eventi del mese": ["Segnali sul calendario", "Sabato 9: pizza sul tetto.\nDomenica 17: atto primo, si gioca in gruppo.\nDomenica 24: basket, senza poteri.\nDomenica 31: ultimo giorno per il contest.\n\nTrovi tutto anche nel calendario della prima pagina."],
  "Contest: la prima pagina più bella": ["Fino al 31 gennaio", "Inventa una prima pagina dell'Edizione della sera: un titolo, una foto, tre righe.\n\nVince quella che ci fa ridere, oppure quella che ci fa paura. Il premio è una spilla e la tua notizia in homepage per una settimana."],
  "Cerco Foggy Nelson, avvocato e santo": ["Per Matt Murdock", "Cerco il socio di Matt. È l'unico che riesce a farlo mangiare.\n\nNon ha poteri, ha un mutuo. Cerco qualcuno che abbia voglia di dialoghi, tribunali e pessimo caffè."],
  "Il costume più brutto di sempre, votiamo": ["Siate crudeli", "Regole semplici: un nome, una foto, un motivo.\n\nComincio io: qualsiasi cosa con le tasche sulle cosce."],
  "Ciao, sono Remo e parlo troppo di Tempesta": ["Vi avevo avvisati", "Ciao! Gioco Emma e Ororo, e di Ororo posso parlare per ore.\n\nHo cominciato con i cartoni del sabato mattina. Scrivo quasi ogni giorno, messaggi medi. Se ti va una scena, di solito dico di sì."],
  "Cerco un Pietro per Wanda": ["Un fratello velocissimo", "Cerco il fratello di Wanda. Deve essere veloce, arrogante e incapace di chiedere scusa.\n\nLa storia è tutta da decidere insieme. Lei gli tiene il posto a tavola, sempre."],
  "Carol Danvers (in scrittura)": ["Manca il punto debole", "Nome: Carol Danvers\nMaschera: Capitan Marvel\nSquadra: Avengers\nPotere: Da fuori\nGiocato da: Akio\n\n[b]Che cosa è successo[/b]\nPilota, poi astronauta, poi qualcosa di molto più luminoso.\n\n[b]Il punto debole[/b]\nCi sto ancora pensando."],
  "Si alza il sipario: apre Excelsior": ["Benvenuti in città", "Ciao a tutti. Excelsior è quasi pronto.\n\nÈ un gioco di ruolo Marvel a messaggi, ambientato a New York, oggi. Scegli un personaggio, scrivi la scheda, entri in città.\n\nSe non sai da dove cominciare, leggi «Leggimi per primo» nel Manuale. Ci vogliono due minuti."],
  "Che cosa state leggendo?": ["Anche senza figure", "Io sto rileggendo le vecchie storie di Tempesta, quelle in cui vive sui tetti.\n\nE voi? Valgono fumetti, romanzi e anche le istruzioni del forno."]
};
const fg = []; Object.keys(D.FG).forEach(k => { if (k !== "manuale" && k !== "concluse") D.FG[k].th.forEach(t => fg.push([t[2], k, t[0], t[1]])); });
fg.sort((a, b) => b[0] - a[0]).forEach(t => nuovo("fg:" + t[1] + ":" + t[2], t[1], t[2], T[t[2]][0], (t[3] === "Skylark" ? "" : `[firma ${t[3]}]\n`) + T[t[2]][1], t[0]));
/* ---- le giocate: prima i messaggi vecchi, poi gli ultimi, in ordine ---- */
const TUR = {}, ord = []; const post = (p, x, primo, ultimo, t) => {
  let s = `[come ${p.w === "staff" ? "La città" : nome(p.w)}]\n`; if (primo) s += `[con ${t[1].map(nome).join(", ")}]\n`; if (ultimo && t[3] === 2) s += "[cerco]\n"; if (ultimo && t[3] === 1) s += `[tocca a ${nome(t[5])} | ${t[6]}]\n`; if (ultimo && !t[3]) s += "[fine]\n";
  s += "\n" + p.x.join("\n\n"); if (p.roll) s += `\n\n[tiro ${p.roll.what.replace(/^(\S+?):/, "$1 +" + p.roll.mod + " contro " + p.roll.tn + " |")} | ${p.roll.d.join("-")} | ${p.roll.note}]`; if (p.p) s += `\n\n[pensa]${p.p}[/pensa]`; return s; };
Object.keys(D.TH).forEach(k => D.TH[k].forEach((t, i) => { const P = D.PX[k + "/" + i]; P.forEach((p, j) => ord.push({ q: (j === P.length - 1 ? 0 : 1e6) + (j === P.length - 1 ? t[2] : p.m), f: () => j ? risp("gio:" + k + "/" + i, post(p, 0, 0, j === P.length - 1, t), j === P.length - 1 ? t[2] : p.m) : nuovo("gio:" + k + "/" + i, k, t[0], t[7], post(p, 0, 1, j === P.length - 1, t), j === P.length - 1 ? t[2] : p.m) })); }));
/* il primo messaggio di ogni scena deve esistere prima delle risposte */
ord.sort((a, b) => b.q - a.q).forEach(o => o.f());
/* ---- la chat, il muro, le teorie: per ultimi, così sono freschi ---- */
D.BIG.forEach(b => risp("muro", `[firma ${b[0]}]\n${b[1]}`));
[["Mirai", "L’orologio che non ha perso il secondo è quello del ladro."], ["Remo", "La tazza l’ha lavata qualcuno che viveva lì. Tra vent’anni."], ["Akio", "È stato Loki. È sempre stato Loki."]].forEach(b => risp("teorie", `[firma ${b[0]}]\n${b[1]}`));
D.MOV.forEach(m => risp("mosso", `[come ${nome(m[0])}]\n${m[1]}`));
D.CHAT.forEach(c => risp("tetto", `[come ${nome(c[0])}]\n${c[1]}`, c[2]));
/* ---- una scena di gruppo e una discussione affollata: per vedere com'è quando rispondono in tanti ---- */
const GR = [
  ["peter", "Il locale si chiamava Da Gino e aveva sei sedie. Loro erano in sette, se si contava anche Loki, e nessuno lo aveva contato.\n\n«Allora» disse Peter, con la maschera tirata su fino al naso. «Una margherita grande. Chi paga?»\n\nNon rispose nessuno. Fuori, un taxi passò con le luci spente.", "Ho undici dollari. Undici. E quattro sono di zia May."],
  ["johnny", "«Paga Reed» disse Johnny, e si sedette al contrario, con le braccia sullo schienale. «Paga sempre Reed. Lui non lo sa, ma funziona così da anni.»\n\nSchioccò le dita. La candela sul tavolo si accese, e anche il tovagliolo.", ""],
  ["ororo", "Una nuvola piccola, grande come un cuscino, spense il tovagliolo e metà della candela.\n\n«Grazie» disse Ororo al cameriere, che non aveva fatto niente e adesso era bagnato. «Per me acqua. Ne ho già in abbondanza, ma per educazione.»", "Tre giorni senza dormire. Se ride ancora, piove davvero."],
  ["matt", "«Siamo osservati» disse Matt, senza alzare la testa dal menù che non poteva leggere. «Due uomini, dall’altra parte della strada. Uno ha il cuore che corre. L’altro non ha nessun cuore.»\n\nPosò il menù. Era girato al contrario.", ""],
  ["felicia", "Felicia si alzò, prese la borsa del signore al tavolo accanto, ci guardò dentro e la rimise a posto.\n\n«Non sono con lui» annunciò. «Vado io dal retro. Se trovo qualcosa di bello, l’ho visto prima io.»", "Nessun cuore. Bella scusa, la uso anch’io."],
  ["loki", "«Che noia» sospirò Loki, che un attimo prima era il cameriere.\n\nSi asciugò la fronte con un tovagliolo non suo. «Ve lo dico io che cosa vogliono. Vogliono sapere chi di voi si muoveva, quella sera alle diciotto e quarantadue. E a dire il vero, vorrei saperlo anch’io.»", "Io lo so già. Ma guardate le loro facce."],
  ["staff", "La vetrina non si rompe. Si ferma. Ogni scheggia resta in aria, lucida, a un palmo dai vostri piatti.\n\nAvete un secondo. Uno solo. Chi si muove?", ""],
  ["peter", "Peter guardò la margherita, poi le schegge, poi di nuovo la margherita.\n\n«La prendo da portare via» decise, e saltò.", ""]
];
GR.forEach((g, i) => { const x = `[come ${g[0] === "staff" ? "La città" : nome(g[0])}]\n${i ? "" : "[con Peter Parker, Johnny Storm, Ororo Munroe, Matt Murdock, Felicia Hardy, Loki]\n"}${i === 7 ? "[tocca a Johnny Storm | 7]\n" : ""}\n${g[1]}${i === 7 ? "\n\n[tiro Agilità contro 13 | passare tra le schegge]" : ""}${g[2] ? "\n\n[pensa]" + g[2] + "[/pensa]" : ""}`; i ? risp("gio:gruppo", x, 6) : nuovo("gio:gruppo", "village", "Pizza per sei", "Da Gino, una sera qualunque", x, 6); });
const LE = "fg:chiacchiere:Che cosa state leggendo?"; [["Mirai", "Io sto al numero uno di Daredevil, per la terza volta. Poi passo alle istruzioni del forno, promesso."], ["Akio", "Loki che fa il candidato presidente. Lo consiglio a chi ha perso fiducia in tutto il resto."], ["Remo", "Ho appena finito quello in cui Ororo vive sui tetti del Cairo. Ho pianto in metropolitana. Nessuno si è girato."], ["Skylark", "Remo, in metropolitana si piange benissimo. È quasi un servizio."], ["Mirai", "Apriamo un club del libro sul tetto? Porto io la pizza."]].forEach((r, i) => risp(LE, (r[0] === "Skylark" ? "" : `[firma ${r[0]}]\n`) + r[1], 51));
/* ---- e fino a venti risposte, in gioco e fuori gioco ---- */
[
  ["johnny", "Johnny era già in piedi prima ancora di aver deciso qualcosa.\n\nSoffiò sulle schegge più vicine, piano, come si fa con le candeline. Il vetro diventò arancione, poi morbido, poi una specie di caramella appesa in aria.\n\n«Nessuno tocchi niente» disse. «Scotta. Parlo per esperienza.»", ""],
  ["ororo", "«Peter, la pizza.» Ororo alzò due dita. Un filo di vento prese la margherita per il bordo e la mise al sicuro, sopra il frigorifero delle bibite.\n\nPoi guardò la strada. «Quello senza cuore si è mosso. In questo secondo. Come noi.»", "Allora non siamo gli unici. Non mi piace per niente."],
  ["felicia", "Dal retro arrivò un rumore di pentole, poi la voce di Felicia, molto tranquilla.\n\n«La porta di servizio è chiusa dall’esterno. Con un lucchetto nuovo. Dodici dollari, ferramenta sulla Terza.» Una pausa. «Era chiusa.»", ""],
  ["matt", "Matt inclinò la testa.\n\n«Il vetro canta» disse. «Ogni pezzo ha una nota. Uno è stonato, in alto a sinistra. Quello non è vetro.»\n\nPrese il bastone per la punta, lo fece girare una volta sola e lo lanciò.", "Sessanta centimetri sopra la spalla di Loki. Se sbaglio, chiedo scusa."],
  ["staff", "Il bastone colpisce la scheggia stonata. Non si rompe: suona, come una campana lontana.\n\nIl secondo finisce. La vetrina cade tutta insieme, con un rumore normalissimo. Sul marciapiede non c’è più nessuno. Per terra, dove stava l’uomo senza cuore, c’è un orologio da tasca che segna le diciotto e quarantadue.", ""],
  ["loki", "«Mi hai quasi pettinato» osservò Loki, e si tolse il bastone dai capelli senza nessuna fretta.\n\nUscì per primo, camminando sui vetri come su un tappeto. Guardò l’orologio. Non lo toccò. Per Loki, non toccare una cosa è una notizia.", "Lo conosco. Lo conosco benissimo. Dovrei averlo io."],
  ["peter", "«Ok. Domanda.» Peter era appeso al lampione, a testa in giù, con il cartone della pizza sotto il braccio. «Lui non lo vuole toccare. Lui. Quindi noi, che siamo più intelligenti, non lo tocchiamo. Giusto?»\n\nGuardò Johnny.\n\n«Johnny. Giusto?»", ""],
  ["johnny", "«Giustissimo» disse Johnny, con l’orologio già in mano.", "È freddo. Non c’è mai niente di freddo, per me."],
  ["ororo", "Il fulmine cadde a mezzo metro dal suo piede. Uno solo, sottile, educato.\n\n«Era un avvertimento» disse Ororo. «Il prossimo è una lezione. Posalo.»", ""],
  ["felicia", "Felicia glielo sfilò dalle dita passando, come si prende una caramella.\n\n«Oro, fine Ottocento, rimontato di recente da qualcuno con le mani grandi» disse, controluce. Lo aprì. «Dentro c’è scritto un nome.»\n\nLo richiuse subito. Per la prima volta in tutta la sera, non sorrideva.", "È il mio."],
  ["matt", "«Il tuo cuore ha appena saltato un colpo» disse Matt, piano, solo per lei.\n\nPoi, più forte, per tutti: «Direi che la cena è finita. Chi viene in un posto con una porta che si chiude?»", ""],
  ["peter", "«Io ho ancora la pizza» disse Peter dal lampione. Poi guardò dentro il cartone. «Cioè. Avevo la pizza.»\n\nMancavano sei fette su otto. Loki si stava pulendo le dita.\n\n«Da Matt» decise Peter. «E qualcuno paghi Gino, per favore. Undici dollari ce li metto io.»", ""],
  ["staff", "Gino esce dalla cucina con il conto. Trecentoquaranta dollari, vetrina compresa. Guarda i vetri, guarda voi, guarda il fulmine che fuma ancora sul marciapiede.\n\n«La mancia» dice «non è inclusa.»\n\nFine della prima parte. Da qui si va a Hell’s Kitchen, chi vuole e con chi vuole.", ""]
].forEach((g, i) => risp("gio:gruppo", `[come ${g[0] === "staff" ? "La città" : nome(g[0])}]\n${i === 12 ? "[tocca a Felicia Hardy | 7]\n" : ""}\n${g[1]}${i === 3 ? "\n\n[tiro Agilità contro 14 | colpire la scheggia stonata]" : ""}${g[2] ? "\n\n[pensa]" + g[2] + "[/pensa]" : ""}`, 6));
[["Skylark", "Approvato. Però il primo libro lo scelgo io, e non valgono quelli con più di quattrocento pagine."], ["Akio", "Allora niente saghe cosmiche. Peccato, avevo già preparato lo schema con i fili colorati."], ["Remo", "Propongo «Lezioni di meteorologia per principianti». Indovinate per chi."], ["Mirai", "Ma esiste davvero?"], ["Remo", "No. Ma dovrebbe."], ["Akio", "Io intanto ho comprato un numero a due dollari in un mercatino. Mancava l’ultima pagina. Non saprò mai come finisce."], ["Mirai", "Come finisce lo scriviamo noi. È praticamente lo scopo di questo forum."], ["Skylark", "Questa la metto in homepage.\n\nCioè, non subito. Prima la stampo e la appendo sopra la scrivania."], ["Akio", "Domanda seria: voi leggete in ordine, o saltate di qua e di là?"], ["Mirai", "Di qua e di là. L’ordine è per chi ha tempo."], ["Remo", "In ordine. Con un foglio. E una matita. Non giudicatemi."], ["Skylark", "Nessuno ti giudica, Remo. Ti stiamo solo guardando in silenzio."], ["Akio", "Io lo giudico un po’."], ["Remo", "Me lo segno. Con la matita."], ["Mirai", "Ok, decido io: giovedì, sul tetto, ognuno porta una storia corta e una fetta di pizza. Chi arriva tardi legge ad alta voce."]].forEach(r => risp(LE, (r[0] === "Skylark" ? "" : `[firma ${r[0]}]\n`) + r[1], 51));
fs.writeFileSync(__dirname + "/da-pubblicare.json", JSON.stringify(L, null, 1)); fs.writeFileSync(__dirname + "/sezioni.json", JSON.stringify(F));
console.log(L.length, "messaggi"); L.forEach((x, i) => console.log(i, x.k || "→ " + x.r, x.t || "", x.x.length));
