/*RA:59b09d11e04a67de29a4586c15ffa04f:40adfce534975682a0f018c2053f68ef*/
(function (a) {
"use strict";
function b() { var l = a.BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (m) { return null; } })() : null); return l && l.ed8800 ? l.ed8800() : "2008"; }
var c = {
ok: { rotulo: "Em vigor — texto oficial conferido", curto: "Conferida", tom: "ok" },
vigente: { rotulo: "Em vigor — texto a incluir na biblioteca", curto: "Em vigor", tom: "info" },
conferir: { rotulo: "Motor na edição anterior — conferir na vigente", curto: "Conferir", tom: "aviso" },
planejada: { rotulo: "Próxima etapa", curto: "Próxima etapa", tom: "neutro" }
};
var d = [
{ id: "nbr6120", norma: "ABNT NBR 6120", titulo: "Ações para o cálculo de estruturas de edificações",
tema: "Pesos dos materiais (telhas, alvenarias, aço) e sobrecarga de cobertura (6.4: q = 0,25 a 0,50 kN/m² pela inclinação; 1 kN concentrado na terça)",
vigente: "2019", usada: "2019", texto: "sim (texto oficial)", situacao: "ok", motor: ["js/acocargas.js", "js/acofechamentos.js"] },
{ id: "nbr6123", norma: "ABNT NBR 6123", titulo: "Forças devidas ao vento em edificações",
tema: "V0 pelo mapa de isopletas (Figura 1), S1, S2, S3, coeficientes de pressão externa e interna, casos de vento",
vigente: "2023", usada: "2023 no S3 e na pressão interna; 1988 nas demais tabelas (mapa, S1, S2, paredes e telhado de duas águas iguais na 2023)", texto: "só a de 1988", situacao: "conferir", motor: ["js/acovento.js", "js/acoisopletas.js"] },
{ id: "nbr8681", norma: "ABNT NBR 8681", titulo: "Ações e segurança nas estruturas — Procedimento",
tema: "Combinações últimas e de serviço; coeficientes γf e fatores ψ (aplicados pelas Tabelas 1 e 2 da NBR 8800)",
vigente: "2025", usada: "2003, pelos coeficientes da NBR 8800:2008 (Tabelas 1 e 2)", texto: "só a de 2003", situacao: "conferir", motor: ["js/acocargas.js"] },
{ id: "nbr8800", norma: "ABNT NBR 8800", titulo: "Projeto de estruturas de aço e de estruturas mistas de aço e concreto de edificações",
tema: "Análise de 2ª ordem e deslocabilidade, dimensionamento das barras (tração, compressão, flexão, cortante, interação), deslocamentos-limite, ligações",
vigente: "2024 (errata 02/2025)", usada: "2008 em todo o dimensionamento das barras, na deslocabilidade e nas ligações (decisão de 21/11/2026, opção central EDICAO_8800 em js/metalnorma.js; js/acoligcalc.js: parafusos 0,40/0,50 e concreto 6.6.1 da 2008)",
texto: "não", situacao: "conferir", motor: ["js/acodim8800.js", "js/acodimensionar.js", "js/acoanalise.js", "js/acoligcalc.js"] },
{ id: "nbr14762", norma: "ABNT NBR 14762", titulo: "Dimensionamento de estruturas de aço constituídas por perfis formados a frio",
tema: "Terças e travessas de chapa dobrada: faixas finitas (flambagem local, distorcional e global) e método da resistência direta",
vigente: "2010", usada: "2010", texto: "não", situacao: "vigente", motor: ["js/acofsm.js", "js/acodim14762.js"] }
];
var e = [
{ norma: "ABNT NBR 5884", titulo: "Perfis I estruturais de aço soldados por arco elétrico (CS, CVS, VS)", uso: "catálogo de perfis soldados" },
{ norma: "ABNT NBR 6355", titulo: "Perfis estruturais de aço formados a frio (U, Ue, Z, cartola, cantoneira)", uso: "catálogo de terças e travessas" },
{ norma: "ABNT NBR 7007 · ASTM A572 · ASTM A36", titulo: "Aços para perfis laminados e chapas", uso: "fy e fu mínimos dos aços (catálogos dos fabricantes)" },
{ norma: "ABNT NBR 6650 · NBR 6649", titulo: "Chapas finas de aço para uso estrutural (formados a frio)", uso: "aço das terças e travessas" },
{ norma: "ABNT NBR 14513 · NBR 14514", titulo: "Telhas de aço revestido (ondulada e trapezoidal)", uso: "telhas dos fabricantes (peso, vão por sobrecarga)" }
];
var f = [
{ norma: "NR-35", titulo: "Trabalho em altura", uso: "linha de vida e pontos de ancoragem da cobertura, com memorial próprio" },
{ norma: "ABNT NBR 16325-1 e 16325-2", titulo: "Dispositivos e linhas de ancoragem", uso: "força de retenção, flecha do cabo e ancoragens na estrutura" }
];
var g = "Comprar ou visualizar pelo convênio Confea a NBR 8800:2024, a NBR 6123:2023, a NBR 8681:2025 e a NBR 14762:2010. Até lá, o memorial mostra, em cada passo, a edição que foi usada.";
function h() {
var l = a, m = [];
function n(p, q, r) { if (r) m.push({ motor: p, arquivo: q, texto: String(r) }); }
try { if (l.AcoDim8800 && l.AcoDim8800.ED) n("Dimensionamento das barras", "js/acodim8800.js", l.AcoDim8800.ED + " em todas as verificações das barras (opção central EDICAO_8800)"); } catch (p) {}
try { if (l.AcoCargas && l.AcoCargas.EDICAO) n("Ações e combinações", "js/acocargas.js", l.AcoCargas.EDICAO); } catch (p) {}
try { if (l.AcoVento && l.AcoVento.NORMA) n("Vento", "js/acovento.js", l.AcoVento.NORMA + (l.AcoVento.EDICAO ? " — " + l.AcoVento.EDICAO : "")); } catch (p) {}
try { if (l.AcoIsopletas && l.AcoIsopletas.FONTE) { var o = l.AcoIsopletas.FONTE; n("Mapa de isopletas (V0)", "js/acoisopletas.js", typeof o === "string" ? o : (o.citacao || o.norma || o.titulo || "NBR 6123, Figura 1")); } } catch (p) {}
try { if (l.AcoMateriais && l.AcoMateriais.GAMA && l.AcoMateriais.GAMA.fonte) n("Coeficientes das resistências", "js/acomateriais.js", l.AcoMateriais.GAMA.fonte); } catch (p) {}
try { if (l.AcoDim14762 && (l.AcoDim14762.ED || l.AcoDim14762.EDICAO)) n("Formados a frio", "js/acodim14762.js", l.AcoDim14762.ED || l.AcoDim14762.EDICAO); } catch (p) {}
return m;
}
function i() {
var l = a;
return d.map(function (m) {
var n = {}; Object.keys(m).forEach(function (o) { n[o] = m[o]; });
n.sit = c[n.situacao] || c.vigente;
if (n.id === "nbr14762" && !l.AcoDim14762) n.usada = "2010 — em implantação (terças e travessas: faixas finitas prontas; resistência direta a seguir)";
return n;
});
}
function j() {
var l = i(), m = { ok: 0, vigente: 0, conferir: 0, planejada: 0 };
l.forEach(function (n) { m[n.situacao] = (m[n.situacao] || 0) + 1; });
return { total: l.length, porSituacao: m, texto: l.length + " normas de projeto: " + m.ok + " conferida(s), " + m.vigente + " em vigor sem o texto na biblioteca, " + m.conferir + " com a edição anterior no motor (conferir)." };
}
var k = { SITUACOES: c, LISTA: d, PRODUTO: e, PROXIMAS: f, PENDENCIA: g, lista: i, resumo: j, doMotor: h };
a.AcoNormas = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
