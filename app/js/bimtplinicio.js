/*RA:cdd164cbcc97519597e36e271b92829c:84092831d09e6d6633b79ccb2cca1a68*/
(function (a) {
"use strict";
var b = "orcapro:bim:tpl-inicio:padrao";
var c = "ra-tpl-residencial-terreo";
var d = function (k) {
return k + " ainda não tem template próprio: nasce do Universal (níveis, vistas, penas e prancha com carimbo RA), com a fita e a ferramenta de " + k + ".";
};
var e = [
{ id: "universal", nome: "Universal", sub: "Todas as disciplinas", icone: "camadas",
descricao: "Arquitetura, estrutura e instalações na mesma fita. Plantas de cada nível, cortes A e B, elevações e 3D; penas e prancha RA.",
variantes: [{ id: "universal", nome: "Universal", disciplina: "completo", base: c, proprio: true, ferramenta: "parede" }] },
{ id: "arquitetura", nome: "Arquitetura", sub: "Arquitetura & Civil", icone: "parede",
descricao: "Paredes de fachada, internas e de área molhada, lajes, portas, janelas e louças da biblioteca RA; plantas e cortes em 1:50.",
variantes: [{ id: "arquitetura", nome: "Arquitetura", disciplina: "civil", base: c, proprio: true, ferramenta: "parede" }] },
{ id: "estrutura", nome: "Estrutura", sub: "Concreto, metálica ou madeira", icone: "estrutura",
descricao: "Nível de fundação, eixos e a fita da estrutura escolhida.",
variantes: [
{ id: "estrutura-concreto", nome: "Concreto armado", disciplina: "estrutura", base: c, proprio: false, ferramenta: "eixo", fundacao: true },
{ id: "estrutura-metalica", nome: "Metálica", disciplina: "metalica", base: c, proprio: false, ferramenta: "eixo", fundacao: true },
{ id: "estrutura-madeira", nome: "Madeira", disciplina: "marcenaria", base: "ra-tpl-estrutura-madeira", proprio: true, ferramenta: "eixo", fundacao: true }
] },
{ id: "hidro", nome: "Hidrossanitário", sub: "Completo ou por disciplina", icone: "link",
descricao: "Tipos de tubo e conexões, filtros por sistema, modelos de vista e o conjunto de pranchas HID do padrão RA.",
variantes: [
{ id: "hid-completo", nome: "Hidrossanitário completo", hid: "disc-completo" },
{ id: "hid-agua-fria", nome: "Água fria", hid: "disc-agua-fria" },
{ id: "hid-agua-quente", nome: "Água quente", hid: "disc-agua-quente" },
{ id: "hid-esgoto", nome: "Esgoto e ventilação", hid: "disc-esgoto" },
{ id: "hid-pluvial", nome: "Águas pluviais", hid: "disc-pluvial" },
{ id: "hid-incendio", nome: "Incêndio", hid: "disc-incendio" },
{ id: "hid-gas", nome: "Gás combustível (GN/GLP)", hid: "disc-gas" },
{ id: "hid-industrial", nome: "Fluidos industriais", hid: "disc-industrial" },
{ id: "hid-tratamento", nome: "Tratamento (fossa, filtro, ETE, ETA)", hid: "disc-tratamento" }
].map(function (k) { k.disciplina = "hidraulica"; k.base = k.hid; k.proprio = true; k.ferramenta = "tubo"; return k; }) },
{ id: "eletrica", nome: "Elétrica", sub: "Elétrica & Dados", icone: "raio",
descricao: "A fita da Elétrica (eletroduto, tomadas, quadros, luminárias) sobre as vistas do Universal.",
variantes: [{ id: "eletrica", nome: "Elétrica", disciplina: "eletrica", base: c, proprio: false, ferramenta: "eletroduto" }] },
{ id: "climatizacao", nome: "Climatização", sub: "Ar-condicionado e dreno", icone: "vento",
descricao: "Evaporadoras, condensadoras, linhas frigorígenas e dreno; pranchas CLI do padrão RA (na fita Hidráulica & Sanitária).",
variantes: [{ id: "climatizacao", nome: "Climatização", disciplina: "hidraulica", base: "disc-climatizacao", hid: "disc-climatizacao", proprio: true, ferramenta: "aparelho" }] }
];
function f(k) { return JSON.parse(JSON.stringify(k)); }
function g(k, l) { var m = parseFloat(String(k == null ? "" : k).replace(",", ".")); return isFinite(m) ? m : l; }
function h(k) { return Math.round(k * 100) / 100; }
function i(k) {
var l = null;
e.forEach(function (m) { m.variantes.forEach(function (n) { if (n.id === k) l = { grupo: m, v: n }; }); });
return l;
}
var j = {
PADRAO: "universal",
CHAVE: b,
grupos: function () {
return e.map(function (k) {
return { id: k.id, nome: k.nome, sub: k.sub, descricao: k.descricao, icone: k.icone,
variantes: k.variantes.map(function (l) { return { id: l.id, nome: l.nome, proprio: !!l.proprio, aviso: l.proprio ? "" : d(l.nome) }; }) };
});
},
ids: function () { var k = []; e.forEach(function (l) { l.variantes.forEach(function (m) { k.push(m.id); }); }); return k; },
obter: function (k) {
var l = i(k);
if (!l) return null;
var m = f(l.v);
m.grupo = l.grupo.id;
m.nomeCompleto = l.grupo.variantes.length > 1 ? l.grupo.nome + " · " + l.v.nome : l.v.nome;
m.aviso = m.proprio ? "" : d(l.v.nome);
return m;
},
grupoDe: function (k) { var l = i(k); return l ? l.grupo.id : null; },
primeiraDo: function (k) { var l = null; e.forEach(function (m) { if (m.id === k) l = m; }); return l ? l.variantes[0].id : null; },
plano: function (k, l) {
var m = this.obter(k);
if (!m) return { ok: false, erro: "Template desconhecido: " + k };
l = l || {};
var n = Math.max(1, Math.min(30, Math.round(g(l.pavimentos, 1)))), o = g(l.peDireito, 2.8);
if (!(o > 0)) return { ok: false, erro: "Pé-direito precisa ser maior que zero." };
var p = g(l.largura, 0), q = g(l.comprimento, 0);
if (!(p > 0)) p = 12; if (!(q > 0)) q = 10;
var r = [], s;
if (m.fundacao) r.push({ id: "nivel-fund", nome: "Fundação", elevacao: -1, corte: 1.2 });
for (s = 0; s < n; s++) r.push({ id: "nivel-" + (s + 1), nome: s === 0 ? "Térreo" : (s + "º pavimento"), elevacao: h(s * o), corte: 1.2 });
r.push({ id: "nivel-cob", nome: "Cobertura", elevacao: h(n * o), corte: 1.2, peDireitoDeclarado: o });
var t = h(n * o), u = 1;
var v = { min: [0, 0, 0], max: [p, t, q] };
var w = p / 2, x = q / 2, y = p >= q;
var z = [
y ? { letra: "A", ax: -u, az: x, bx: p + u, bz: x } : { letra: "A", ax: w, az: q + u, bx: w, bz: -u },
y ? { letra: "B", ax: w, az: q + u, bx: w, bz: -u } : { letra: "B", ax: -u, az: x, bx: p + u, bz: x }
];
var A = ["norte", "sul", "leste", "oeste"];
var B = r.map(function (C) { return "Planta baixa — " + C.nome; })
.concat(["Corte A", "Corte B", "Elevação Norte", "Elevação Sul", "Elevação Leste", "Elevação Oeste", "{3D}"]);
return { ok: true, template: m, niveis: r, caixa: v, cortes: z, elevacoes: A, vistas: B,
vistaInicial: "planta", nivelInicial: "nivel-1", disciplina: m.disciplina, ferramenta: m.ferramenta };
},
padrao: function (k) {
var l = k || a.localStorage, m = null;
try { m = l ? l.getItem(b) : null; } catch (n) { m = null; }
return m && i(m) ? m : null;
},
lembrar: function (k, l) {
var m = l || a.localStorage;
if (k && !i(k)) return false;
try { if (!m) return false; if (k) m.setItem(b, k); else m.removeItem(b); return true; } catch (n) { return false; }
},
inicial: function (k) { return this.padrao(k) || this.PADRAO; }
};
a.BimTplInicio = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
