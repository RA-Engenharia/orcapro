/*RA:a938fae22d3f0893b54c30447ce04072:422f5c1aa1ffd2fde667d69ca680927f*/
(function (a) {
"use strict";
function b(j) { var k = String(j == null ? "" : j); try { k = k.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (l) { } return k.toLowerCase(); }
var c = {
disciplinas: ["arquitetura", "eletrica", "hidrossanitaria", "estrutural", "spda", "incendio", "climatizacao", "implantacao", "detalhes"],
suportadas: { arquitetura: "js/projler.js (DXF)", eletrica: "js/projeletr.js (texto do PDF)", estrutural: "js/estrutpdf.js (já existente)" },
prefixo: [
[/^(arq|ar|a)[-_ .]/, "arquitetura"], [/^(ele|el|e)[-_ .]|eletric/, "eletrica"], [/^(hid|hs|san|plu|af|esg)[-_ .]|hidro|sanit/, "hidrossanitaria"],
[/^(est|es|e[sf])[-_ .]|estrut|forma|armac/, "estrutural"], [/^spda|para.?raio/, "spda"], [/^(pci|ppci|pscip|inc)[-_ .]|incendio|pscip/, "incendio"],
[/^(clim|ac|hvac)[-_ .]|climatiz/, "climatizacao"], [/implant|situac/, "implantacao"]
],
titulo: [
[/circuito|forca|iluminac|eletric|diagrama unifilar|quadro de cargas|tomadas/, "eletrica", 6],
[/agua fria|agua quente|esgoto|pluvial|isometric|hidraul|sanitari|drenagem/, "hidrossanitaria", 6],
[/planta de forma|forma do|armac|armadura|fundac|sapata|estaca|pilar|viga|laje|baldrame/, "estrutural", 6],
[/spda|para.?raio|captor|aterramento/, "spda", 6], [/incendio|hidrante|extintor|rota de fuga|ppci|pscip|sprinkler/, "incendio", 6],
[/climatiz|ar.?condicionado|dutos|exaust/, "climatizacao", 5], [/situacao|implantac|locacao/, "implantacao", 4],
[/^detalhe|detalhes/, "detalhes", 3],
[/planta baixa|planta - pav|layout|fachada|corte|cobertura|pavimento|terreo|arquitet/, "arquitetura", 4]
],
vocab: [
[/\bdisjuntor|\bcircuito|\bqd\d|\bqgbt|\btomada|\binterruptor|\bkva\b|\bdr\b|\bdps\b|\beletroduto|\bmm2|\bmm²/g, "eletrica"],
[/\btubo|\bdn ?\d|ø ?\d{2,3}\b|\bregistro|\bjoelho|\bluva|\bcaixa sifonada|\bcaixa de inspec|\bralo|\breservatorio|\bpvc\b/g, "hidrossanitaria"],
[/\bfck|\bestribo|\bc\/\d|\bkgf|\bcobrimento|\barmadura|\bbitola|\bresumo do aco|\bca-?50|\bca-?60/g, "estrutural"],
[/\bcaptor|\bdescida|\bmalha de aterr|\bspda/g, "spda"],
[/\bhidrante|\bextintor|\bsprinkler|\bbrigada|\bsaida de emerg/g, "incendio"],
[/\bbtu|\bsplit|\bevaporad|\bcondensad|\bduto/g, "climatizacao"],
[/\bsala\b|\bquarto|\bbanheiro|\bcozinha|\bcirculac|\bporta|\bjanela|\bpiso\b|\bpe.?direito|\bm²/g, "arquitetura"]
],
camadas: [
[/^a-|alvn|alvenaria|parede|esquadr|^es-|ambiente|^tx-ambt/, "arquitetura"], [/^el-|^e-|eletr|ilumin|tomada/, "eletrica"],
[/^hid|^hs-|esgot|pluvi|agua|^p-/, "hidrossanitaria"], [/^s-|estrut|pilar|viga|forma/, "estrutural"]
],
carimbo: /(?:projeto|disciplina|conteudo)\s*:?\s*(.{3,60})/
};
function d(j) {
var k = {}, l = {};
function m(r, s, t) { k[r] = (k[r] || 0) + s; (l[r] = l[r] || []).push(t); }
var n = b(j.nomeArquivo || "").replace(/^.*[\\/]/, "");
c.prefixo.forEach(function (r) { if (r[0].test(n)) m(r[1], 5, "nome do arquivo «" + j.nomeArquivo + "»"); });
var o = b([].concat(j.texto || []).join("\n"));
var p = b(j.titulo || "");
c.titulo.forEach(function (r) { if (p && r[0].test(p)) m(r[1], r[2] * 2, "título «" + j.titulo + "»"); });
var q = c.carimbo.exec(o);
if (q) c.titulo.forEach(function (r) { if (r[0].test(q[1])) m(r[1], r[2], "carimbo «" + q[1].trim() + "»"); });
c.vocab.forEach(function (r) { var s = (o.match(r[0]) || []).length; if (s) m(r[1], Math.min(10, Math.log(1 + s) * 2), s + " termo(s) de " + r[1]); });
(j.camadas || []).forEach(function (r) { var s = b(r); c.camadas.forEach(function (t) { if (t[0].test(s)) m(t[1], 0.5, "camada «" + r + "»"); }); });
return { pontos: k, motivos: l };
}
function e(j) {
var k = d(j || {}), l = Object.keys(k.pontos).sort(function (o, p) { return k.pontos[p] - k.pontos[o]; });
if (!l.length) return { disciplinas: [], principal: "", pontos: {}, porque: "sem sinal de disciplina (sem texto, título, nome nem camada reconhecível — PDF escaneado sem texto?)", suportado: false, semTexto: !(j && [].concat(j.texto || []).join("").trim()) };
var m = k.pontos[l[0]], n = l.filter(function (o) { return k.pontos[o] >= m * 0.85; });
return {
disciplinas: n, principal: n[0], pontos: k.pontos,
porque: n.map(function (o) { return o + ": " + k.motivos[o].slice(0, 3).join("; ") + " (" + Math.round(k.pontos[o] * 10) / 10 + " pts)"; }).join(" · "),
suportado: n.map(function (o) { return !!c.suportadas[o]; })
};
}
function f(j, k) {
var l = b([].concat(j || []).join(" ") + " " + (k || ""));
var m = /\brev(?:isao)?\.?\s*:?\s*(\d{1,3})\b|[_\- ]r(\d{2,3})\b/.exec(l), n = m ? +(m[1] || m[2]) : -1;
var o = [], p = /\b(\d{2})\/(\d{2})\/(\d{4})\b/g, q;
while ((q = p.exec(l))) o.push(q[3] + q[2] + q[1]);
o.sort();
return { rev: n, data: o.length ? o[o.length - 1] : "" };
}
function g(j) {
var k = {};
(j || []).forEach(function (m, n) {
var o = f(m.texto, m.nomeArquivo); m._rev = o; m._i = n;
var p = k[m.chave];
if (!p || o.rev > p._rev.rev || (o.rev === p._rev.rev && o.data > p._rev.data)) k[m.chave] = m;
});
var l = {}; Object.keys(k).forEach(function (m) { l[k[m]._i] = 1; });
return { ficam: (j || []).filter(function (m, n) { return l[n]; }), descartadas: (j || []).filter(function (m, n) { return !l[n]; }) };
}
function h(j) {
var k = [], l = [], m = {}, n = [], o = [];
var p = (j || []).some(function (s) { return s.origem && s.origem.disciplina === "arquitetura"; });
(j || []).forEach(function (s, t) {
var u = s.modelo || {}, v = s.origem || {};
(u.elementos || []).forEach(function (w) {
if (/^parede/.test(w.papel || "") && p && v.disciplina !== "arquitetura") { o.push({ id: w.id, motivo: "parede de " + v.disciplina + " ignorada: a geometria de parede vem só da arquitetura" }); return; }
var x = JSON.parse(JSON.stringify(w)); x.id = "f" + t + ":" + w.id; x.origem = v;
x.ambientes = (x.ambientes || []).map(function (y) { return "f" + t + ":" + y; });
if (x.hospedeiro) x.hospedeiro = "f" + t + ":" + x.hospedeiro;
k.push(x);
});
(u.espacos || []).forEach(function (w) { var x = JSON.parse(JSON.stringify(w)); x.id = "f" + t + ":" + w.id; x.origem = v; l.push(x); });
((u.modelo && u.modelo.pavimentos) || []).forEach(function (w) { if (w && w.nome && !m[w.nome]) m[w.nome] = w; });
(u.avisos || []).forEach(function (w) { n.push((v.arquivo || "fonte " + (t + 1)) + ": " + w); });
});
var q = [], r = {};
k.forEach(function (s) {
if (s.papel !== "louca") { q.push(s); return; }
var t = s.geo || {}, u = null;
if (t.x != null) u = q.filter(function (v) { return v.papel === "louca" && v.sub === s.sub && v.origem !== s.origem && v.geo && v.geo.x != null && Math.abs(v.geo.x - t.x) < 0.3 && Math.abs(v.geo.y - t.y) < 0.3; })[0];
if (u) { o.push({ id: s.id, igualA: u.id, motivo: "louça «" + s.sub + "» na mesma posição em " + (s.origem.disciplina || "") + " e " + (u.origem.disciplina || "") + ": uma só" }); return; }
if (t.x == null) { (r[s.sub] = r[s.sub] || []).push(s); return; }
q.push(s);
});
Object.keys(r).forEach(function (s) {
var t = {}; r[s].forEach(function (y) { var z = JSON.stringify(y.origem); (t[z] = t[z] || []).push(y); });
var u = q.filter(function (y) { return y.papel === "louca" && y.sub === s; }).length;
var v = 0, w = []; Object.keys(t).forEach(function (y) { if (t[y].length > v) { v = t[y].length; w = t[y]; } });
var x = Math.max(0, v - u);
w.slice(0, x).forEach(function (y) { q.push(y); });
r[s].forEach(function (y) { if (q.indexOf(y) < 0) o.push({ id: y.id, motivo: "louça «" + s + "» sem posição: vale o maior número entre as disciplinas (" + Math.max(v, u) + "), não a soma" }); });
});
return { ok: true, fonte: "juncao", elementos: q, espacos: l, modelo: { pavimentos: Object.keys(m).map(function (s) { return m[s]; }) }, avisos: n, duplicados: o, cobertura: { fonte: "juncao", fontes: (j || []).length, elementos: q.length } };
}
var i = { DADOS: c, triar: e, revisao: f, maisRecentes: g, juntar: h };
a.ProjTriagem = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : globalThis);
