/*RA:44f01270a258d518cc763ed1258b696a:8a4fad08dc8a6fa799628b7d4bd05210*/
(function (a) {
"use strict";
function b(m) { return Math.round((Number(m) || 0) * 100) / 100; }
function c(m) { return Math.max(0, Math.ceil((Number(m) || 0) - 1e-9)); }
function d(m, n) {
if (typeof m === "number") return isFinite(m) ? m : n;
var o = String(m == null ? "" : m).replace(/^\s+|\s+$/g, "");
if (!o) return n;
if (/,/.test(o)) o = o.replace(/\./g, "").replace(",", ".");
var p = parseFloat(o);
return isFinite(p) ? p : n;
}
function e(m) { return String(b(m)).replace(".", ","); }
var f = { popular: "Popular", normal: "Normal", alto: "Alto" };
var g = {
ceramica: { rotulo: "Telha cerâmica", incl: 35 },
concreto: { rotulo: "Telha de concreto", incl: 30 },
fibrocimento: { rotulo: "Telha de fibrocimento", incl: 15 },
metalica: { rotulo: "Telha metálica termoacústica", incl: 10 },
laje: { rotulo: "Laje impermeabilizada (sem telhado)", incl: 0 }
};
var h = { residencial: "Residencial", comercial: "Comercial / salão" };
var i = { gesso: "Forro de gesso", laje: "Laje (forro em laje pré-moldada)", nenhum: "Sem forro" };
var j = { ceramica: "Cerâmica", porcelanato: "Porcelanato" };
var k = {
Ap: "Área de projeção = área construída ÷ pavimentos.",
P: "Perímetro externo = 4,5 × √Ap (planta retangular 1:1,5 com recortes de fachada ~10 %); o informado vence.",
Li: "Paredes internas por pavimento = 0,50 m por m² de pavimento (residência de 2–3 quartos); 0,25 em salão comercial.",
h: "Pé-direito informado (2,30–6,00 m); fora da faixa vale 2,80 m.",
Lmaior: "Lado maior da planta = √(1,5 × Ap) (retângulo 1:1,5).",
Autil: "Área útil (piso, forro) = 88 % da construída — as paredes ocupam ~12 %.",
Aj: "Área de janelas = 1/8 da área útil (iluminação 1/6 nos cômodos de permanência, 1/8 na média).",
Nj: "Janelas = área de janela ÷ 1,44 m² (janela típica 1,20 × 1,20).",
Npi: "Portas internas = 1 a cada 14 m² construídos, 0,70 × 2,10 m.",
Npe: "Portas externas = 2 em residência (social + serviço), 1 em comercial; 0,90 × 2,10 m.",
Avaos: "Vãos = janelas + portas internas (0,70 × 2,10) + portas externas (0,90 × 2,10).",
Npil: "Pilares por pavimento = 1 a cada 12 m² (malha ~3,5 m), mínimo 4; seção 14×30 cm.",
sap: "Sapata quadrada de 1,2 m (3+ pav.), 1,0 m (2 pav.) ou 0,8 m (1 pav.), h média 0,30 m, assente a 1,0 m — confirmar com sondagem e projeto.",
Lb: "Baldrame sob todas as paredes do térreo = P + Li; viga 15×30 cm.",
i: "Inclinação do telhado em decimal = inclinação (%) ÷ 100.",
fi: "Fator de inclinação = √(1 + i²) (= 1/cos(atan i)): área inclinada ÷ área em projeção.",
fb: "Fator de beiral = 1 + 0,30 × beiral (m); calibrado em 1,15 para o beiral de 0,50 m.",
Acob: "Área de telhado = Ap × fb × fi (projeção, beiral e inclinação).",
Lmenor: "Lado menor da planta = √(Ap ÷ 1,5) (retângulo 1:1,5).",
Lcumeeira: "Cumeeira = lado maior da projeção (√(1,5 × Ap)) — telhado de 2 águas.",
Lcalha: "Calha = 2 beirais × lado maior da projeção.",
Hdesc: "Altura de cada descida pluvial = pé-direito × pavimentos + 0,50 m; 4 descidas."
};
var l = {
PADROES: f, COBERTURAS: g, TIPOS: h, FORROS: i, PISOS: j,
PREMISSAS_DERIVADAS: k,
r2: b, cima: c, num: d, f2: e,
normalizar: function (m) {
var n = m || {}, o = [], p = [];
var q = {};
q.tipo = h[n.tipo] ? n.tipo : "residencial";
q.area = d(n.area, 0);
if (!(q.area > 0)) p.push("Informe a área construída (m²).");
if (q.area > 20000) p.push("Área acima de 20.000 m²: use o orçamento por planilha — a estimativa paramétrica não serve para esse porte.");
q.pavimentos = Math.max(1, Math.min(4, Math.round(d(n.pavimentos, 1))));
if (n.pavimentos == null || n.pavimentos === "") o.push("1 pavimento (não informado).");
q.peDireito = d(n.peDireito, 0);
if (!(q.peDireito >= 2.3 && q.peDireito <= 6)) { if (q.peDireito) o.push("Pé-direito fora de 2,30–6,00 m; adotado 2,80 m."); else o.push("Pé-direito 2,80 m (não informado)."); q.peDireito = 2.8; }
q.padrao = f[n.padrao] ? n.padrao : "normal";
q.cobertura = g[n.cobertura] ? n.cobertura : "ceramica";
q.forro = i[n.forro] ? n.forro : (q.cobertura === "laje" ? "laje" : (q.padrao === "popular" ? "nenhum" : "gesso"));
if (q.cobertura === "laje") q.forro = "laje";
q.piso = j[n.piso] ? n.piso : (q.padrao === "alto" ? "porcelanato" : "ceramica");
var r = q.area / q.pavimentos;
q.quartos = Math.round(d(n.quartos, 0));
if (!(q.quartos >= 0) || n.quartos == null || n.quartos === "") {
q.quartos = q.tipo === "comercial" ? 0 : Math.max(1, Math.min(6, Math.round(q.area / 30)));
if (q.tipo !== "comercial") o.push(q.quartos + " quarto(s) — estimado por 1 a cada 30 m² (não informado).");
}
q.banheiros = Math.round(d(n.banheiros, 0));
if (!(q.banheiros >= 1) || n.banheiros == null || n.banheiros === "") {
q.banheiros = Math.max(1, Math.min(6, Math.round(q.area / 50)));
o.push(q.banheiros + " banheiro(s) — estimado por 1 a cada 50 m² (não informado).");
}
q.perimetro = d(n.perimetro, 0);
q.esgoto = n.esgoto === "fossa" ? "fossa" : "rede";
return { ok: !p.length, erros: p, p: q, premissas: o, Ap: r };
},
derivar: function (m) {
var n = {}, o = [];
n.Ap = b(m.area / m.pavimentos);
if (m.perimetro > 0) { n.P = b(m.perimetro); n.Pf = "perímetro informado"; }
else { n.P = b(4.5 * Math.sqrt(n.Ap)); n.Pf = "4,5 × √Ap (planta retangular 1:1,5 com recortes)"; o.push("Perímetro externo estimado em " + e(n.P) + " m = 4,5 × √" + e(n.Ap) + " (informe o real para mais precisão)."); }
var p = m.tipo === "comercial" ? 0.25 : 0.50;
n.Li = b(p * n.Ap); n.Lif = e(p) + " × Ap";
o.push("Paredes internas: " + e(p) + " m por m² de pavimento (" + e(n.Li) + " m por pavimento).");
n.h = m.peDireito;
n.Lmaior = b(Math.sqrt(1.5 * n.Ap));
n.Autil = b(0.88 * m.area);
o.push("Área útil (piso, forro) = 88 % da construída = " + e(n.Autil) + " m².");
n.Aj = b(0.125 * n.Autil);
n.Nj = c(n.Aj / 1.44);
n.Npi = c(m.area / 14);
n.Npe = m.tipo === "comercial" ? 1 : 2;
o.push("Janelas = 1/8 da área útil (" + e(n.Aj) + " m², " + n.Nj + " un de 1,20×1,20); " + n.Npi + " porta(s) interna(s) 0,70×2,10; " + n.Npe + " externa(s) 0,90×2,10.");
n.Avaos = b(n.Aj + n.Npi * 0.70 * 2.10 + n.Npe * 0.90 * 2.10);
n.Npil = Math.max(4, c(n.Ap / 12));
o.push(n.Npil + " pilares por pavimento (um a cada 12 m², malha ~3,5 m), seção 14×30 cm; vigas 14×30 cm sobre todas as paredes.");
n.sap = m.pavimentos >= 3 ? 1.2 : (m.pavimentos === 2 ? 1.0 : 0.8);
o.push("Fundação rasa: sapatas " + e(n.sap) + "×" + e(n.sap) + " m (h média 0,30 m, assentes a 1,0 m) e vigas baldrame 15×30 cm. Confirmar com sondagem e projeto.");
n.Lb = b(n.P + n.Li);
return { g: n, premissas: o };
},
cobertura: function (m, n, o, p) {
var q = o / 100;
var r = Math.sqrt(1 + q * q);
var s = 1 + 0.30 * p;
return {
i: q, fi: r, fb: s,
Acob: m.Ap * s * r,
Lmenor: Math.sqrt(m.Ap / 1.5),
Lcumeeira: m.Lmaior,
Lcalha: 2 * m.Lmaior,
Hdesc: m.h * n.pavimentos + 0.5
};
},
respostasLegado: function (m) {
return { "cob.tipo": m.cobertura, "forro.tipo": m.forro, "piso.tipo": m.piso, "esgoto.tipo": m.esgoto };
},
contexto: function (m, n) {
var o = {};
o.area = m.area; o.pav = m.pavimentos; o.h = n.h;
o.padrao = m.padrao; o.tipo = m.tipo; o.quartos = m.quartos; o.banheiros = m.banheiros;
["Ap", "P", "Li", "Lmaior", "Autil", "Aj", "Nj", "Npi", "Npe", "Avaos", "Npil", "sap", "Lb"].forEach(function (p) { o[p] = n[p]; });
return o;
}
};
if (typeof module !== "undefined" && module.exports) module.exports = l;
a.MorGeometria = l;
})(typeof window !== "undefined" ? window : globalThis);
