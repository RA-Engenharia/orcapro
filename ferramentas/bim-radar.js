/* =====================================================================
 * bim-radar.js — o robô diário das notícias e dos eventos de BIM (tela inicial do NativBIM)
 * node ferramentas/bim-radar.js [saida.json]
 * ---------------------------------------------------------------------
 * Lê só fonte pública que respondeu e deixa ler (testadas em 26/12/2026) e grava
 * bim-radar.json na raiz do site. O programa baixa esse arquivo; quem confere
 * endereço e tira HTML de novo é o js/bimradar.js, do lado de lá.
 *
 * ⚠ DIREITO DE QUEM ESCREVEU:
 *   gov.br é Creative Commons Atribuição-SemDerivações 3.0: o texto vai INTEIRO e sem
 *   mudar uma palavra, com o crédito. Das outras fontes vai só título, data e endereço.
 * ⚠ FONTE QUE FALHA NÃO APAGA O QUE JÁ TINHA: o que saiu dela ontem continua no arquivo.
 *   Se todas falharem, o robô sai com erro e não grava nada.
 * ⚠ Evento só entra com data publicada pelo organizador. ferramentas/bim-eventos.json é a
 *   lista conferida à mão (não existe calendário nacional de BIM em formato aberto).
 * ===================================================================== */
"use strict";
const fs = require("fs"), path = require("path");
const SAIDA = process.argv[2] || path.join(__dirname, "..", "bim-radar.json"), EVENTOS = path.join(__dirname, "bim-eventos.json");
const UA = "Mozilla/5.0 (compatible; leitor-de-noticias/1.0)", MAX = 40;
const GOV = "https://www.gov.br/obrasgov/++api++/pt-br/", CC = "Texto de gov.br, sem alterações, sob licença Creative Commons Atribuição-SemDerivações 3.0.";

async function pega(u, json) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 25000);
  try { const r = await fetch(u, { signal: c.signal, headers: { "User-Agent": UA, Accept: json ? "application/json" : "application/rss+xml, application/xml, text/xml" } }); if (!r.ok) throw new Error(r.status + " " + u); return json ? r.json() : r.text(); } finally { clearTimeout(t); }
}
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", hellip: "…", ordm: "º", ordf: "ª" };
const ACE = { grave: "\u0300", acute: "\u0301", circ: "\u0302", tilde: "\u0303", uml: "\u0308", cedil: "\u0327" };
function solta(s) {
  return String(s || "").replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&([a-z])(grave|acute|circ|tilde|uml|cedil);/gi, (_, l, a) => (l + ACE[a.toLowerCase()]).normalize("NFC")).replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] || m);
}
const limpo = (s) => solta(String(s || "").replace(/<!\[CDATA\[|\]\]>/g, "").replace(/<\/?(?:a|b|i|em|strong|span|u|sup|sub|small|font)\b[^>]*>/gi, "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").replace(/ +([.,;:!?)])/g, "$1").replace(/\.\.(?!\.)/g, ".").trim();      /* etiqueta no meio da frase sai sem deixar espaço: "do MGI ." */
const dia = (s) => { const d = new Date(s); return isNaN(d) ? "" : new Date(d.getTime() - 3 * 3600e3).toISOString().slice(0, 10); };       /* o dia de Brasília, não o de Londres */
const ehBim = (s) => /\bBIM\b|modelagem da informação|openBIM|gêmeo digital/i.test(s);

/* ---- gov.br / Obrasgov (Plone): lista e, de cada notícia, o texto inteiro */
function paragrafos(h) {
  return String(h || "").replace(/<(script|style|figure|table)[\s\S]*?<\/\1>/gi, " ").split(/<\/(?:p|h[1-6]|li|blockquote|div)>|<br\s*\/?>/i).map(limpo).filter((p) => p.length > 1);
}
function doBloco(b) {        /* o editor novo do Plone guarda a página em blocos */
  if (!b || !b.blocks) return []; const o = [];
  const anda = (v) => { const ids = (v.blocks_layout && v.blocks_layout.items) || Object.keys(v.blocks || {}); ids.forEach((i) => { const x = v.blocks[i]; if (!x) return; if (x["@type"] === "slate" && x.plaintext) o.push(limpo(x.plaintext)); else if (x["@type"] === "text" && x.text) o.push(limpo(typeof x.text === "string" ? x.text : (x.text.blocks || []).map((k) => k.text).join(" "))); else if (x.data && x.data.blocks) anda(x.data); else if (x.blocks) anda(x); }); };
  anda(b); return o.filter((p) => p.length > 1);
}
async function obrasgov() {
  const j = await pega(GOV + "@search?SearchableText=BIM&portal_type=News%20Item&sort_on=effective&sort_order=reverse&b_size=10&metadata_fields=effective", true), o = [];
  for (const n of j.items || []) {
    const u = String(n["@id"]).replace("/++api++", "");
    let corpo = [];
    try { const p = await pega(u.replace("/obrasgov/", "/obrasgov/++api++/"), true); corpo = paragrafos(p.text && p.text.data); if (!corpo.length) corpo = doBloco(p); } catch (e) { console.log("  sem texto:", u, e.message); }
    if (!ehBim(n.title + " " + n.description)) continue;
    o.push({ t: limpo(n.title), f: "Obrasgov (gov.br)", data: dia(n.effective), url: u, resumo: limpo(n.description), corpo, licenca: CC });
  }
  return o;
}
/* ---- entidades do setor: título, data e endereço */
function rss(x, f, filtra) {
  return (x.match(/<item>[\s\S]*?<\/item>/g) || []).map((i) => { const c = (t) => limpo((i.match(new RegExp("<" + t + "[^>]*>([\\s\\S]*?)</" + t + ">")) || [])[1]); return { t: c("title"), f, data: dia(c("pubDate")), url: c("link") }; })
    .filter((n) => n.t && /^https:/.test(n.url) && (!filtra || ehBim(n.t))).slice(0, 14);
}
const FONTES = [
  ["obrasgov", obrasgov],
  ["bimforum", async () => rss(await pega("https://bimforum.org.br/noticias/feed/"), "BIM Fórum Brasil").filter((n) => !/recesso|expediente|feliz natal|boas festas/i.test(n.t))],
  ["cbic", async () => rss(await pega("https://cbic.org.br/?s=BIM&feed=rss2"), "CBIC", true)],
  ["cau", async () => rss(await pega("https://caubr.gov.br/?s=BIM&feed=rss2"), "CAU/BR", true)]
];
/* ---- eventos do próprio gov.br: a pasta do ano corrente e a do seguinte */
async function eventosGov() {
  const a = new Date().getFullYear(), o = [];
  for (const ano of [a, a + 1]) {
    let j; try { j = await pega(GOV + "assuntos/eventos/" + ano, true); } catch (e) { if (!/^404/.test(e.message)) console.log("  eventos " + ano + ":", e.message); continue; }
    for (const n of (j.items || []).slice(-12)) {
      try { const p = await pega(String(n["@id"]).replace("/++api++", "").replace("/obrasgov/", "/obrasgov/++api++/"), true); if (!p.start || !ehBim(p.title + " " + p.description)) continue; o.push({ nome: limpo(p.title), inicio: dia(p.start), fim: dia(p.end || p.start), local: limpo(p.location) || "Pela internet", organizador: "Obrasgov (gov.br)", url: String(p["@id"]).replace("/++api++", "") }); } catch (e) { console.log("  evento:", e.message); }
    }
  }
  return o;
}
(async () => {
  const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
  let velho = { noticias: [], eventos: [] }; try { velho = JSON.parse(fs.readFileSync(SAIDA, "utf8")); } catch (e) {}
  const n = []; let boas = 0;
  for (const [id, f] of FONTES) { try { const l = await f(); console.log(id + ":", l.length); if (l.length) boas++; n.push(...l); } catch (e) { console.log(id + ": FALHOU", e.message); } }
  let ev = []; try { ev = await eventosGov(); console.log("eventos do gov.br:", ev.length); } catch (e) { console.log("eventos: FALHOU", e.message); }
  if (!boas) { console.log("nenhuma fonte respondeu: nada foi gravado"); process.exit(1); }
  const visto = new Set(), sem = (l, k) => l.filter((x) => { const c = k(x); if (visto.has(c)) return false; visto.add(c); return true; });
  /* de cada fonte vão no máximo 12: uma entidade que publica muito não empurra as outras para fora */
  const conta = {}, noticias = sem(n.concat(velho.noticias || []), (x) => x.url).sort((a, b) => String(b.data).localeCompare(String(a.data))).filter((x) => (conta[x.f] = (conta[x.f] || 0) + 1) <= 12).slice(0, MAX);
  let fixos = []; try { fixos = JSON.parse(fs.readFileSync(EVENTOS, "utf8")); } catch (e) { console.log("bim-eventos.json:", e.message); }
  const eventos = sem(fixos.concat(ev, velho.eventos || []), (x) => x.nome.toLowerCase() + x.inicio).filter((e) => (e.fim || e.inicio) >= hoje).sort((a, b) => a.inicio.localeCompare(b.inicio));
  const igual = JSON.stringify([velho.noticias, velho.eventos]) === JSON.stringify([noticias, eventos]);
  if (igual) { console.log("nada novo"); return; }
  fs.writeFileSync(SAIDA, JSON.stringify({ em: hoje, noticias, eventos }, null, 1) + "\n"); console.log("gravado:", noticias.length, "notícias e", eventos.length, "eventos,", Math.round(fs.statSync(SAIDA).size / 1024), "KB");
})();
