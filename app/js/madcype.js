/*RA:f909cfa01eaf97277a8688385bf3d0f6:933c99beb31b7988ec9ed427c18b1f13*/
(function (a) {
"use strict";
var b = {};
var c = {
"nativa:D40": "Dicotiledônea C40, 2ª categoria", "nativa:D60": "Dicotiledônea C60, 2ª categoria",
"nativa:D30": "Dicotiledônea C30, 2ª categoria", "nativa:D20": "Dicotiledônea C20, 2ª categoria",
"peca:C20": "Conífera C20", "peca:C24": "Conífera C20", "peca:C30": "Conífera C30"
};
b.MATERIAL_CYPE = c;
var d = {
LIG_ROT: "Articulação nos 2 planos no NÓ INICIAL (a rótula fica na peça de baixo — regra 2 — ou na que recebe — regra 3)",
PE_PILAR: "Articulação nos 2 planos no nó inicial (pé do pilar, L01: uma barra colada não transmite momento)",
APOIO_X: "Garfo no nó final: só o giro em torno de Y global livre (VP no pilarete, L09)",
APOIO_Y: "Garfo no nó final: só o giro em torno de X global livre (VP no pilarete, L09)",
GARFO_X: "Garfo no nó final: só o giro em torno de Y global livre (barrote do piso apoiado em cima de VP — torção travada pelo Painel Wall)",
GARFO_Y: "Garfo no nó final: só o giro em torno de X global livre (barrote do piso apoiado em cima de VP — torção travada pelo Painel Wall)"
};
function e(f, g) { return (Math.round(f * Math.pow(10, g)) / Math.pow(10, g)).toFixed(g).replace(".", ","); }
b.pacote = function (f, g) {
g = g || {};
var h = f.modelo || {}, i = h.modelo, j = [];
if (!h.textosCype || !i) throw new Error("MadCype.pacote: resultado sem modelo.textosCype / modelo.modelo (rode o MadDimensionar)");
var k = {};
Object.keys(h.textosCype).sort().forEach(function (t) { k[t] = h.textosCype[t]; });
var l = {};
i.barras.forEach(function (t) { l[t.grupo] = (l[t.grupo] || 0) + 1; });
var m = Object.keys(i.secoes).map(function (t) {
var u = i.secoes[t], v = u.classe || null;
var w = u.E_MPa && !v ? (u.material || "aço genérico") : (c[v] || u.material);
if (v && !c[v]) j.push("Classe " + v + " sem equivalente no CYPE: escolher manualmente para " + t + ".");
return { etiqueta: t, barras: l[t] || 0, perfil: u.perfil || (u.b_cm + "x" + u.h_cm), b_cm: u.b_cm, h_cm: u.h_cm,
especie: u.especie || null, classeSistema: v, materialCype: w, liberacao: d[t] || "contínua (nós rígidos)",
arquivo: Object.keys(k).filter(function (x) { return x.indexOf(t + ".txt") >= 0; })[0] || null };
}).sort(function (t, u) { return t.etiqueta < u.etiqueta ? -1 : 1; });
m.forEach(function (t) { if (!t.arquivo && t.barras) j.push("Etiqueta " + t.etiqueta + " sem arquivo c3d."); });
var n = h.hipoteses || {}, o = [];
(h.ops || []).forEach(function (t) {
o.push({ hipotese: n[String(t.hip)] || String(t.hip), tipo: t.tipo, direcao: t.dir, q: t.q != null ? t.q : null, F: t.F != null ? t.F : null,
a: t.a != null ? t.a : null, barras: t.barras, grupo: t.grupo || null, origem: t.origem || "" });
});
var p = ["hipotese;tipo;direcao;q_kN_m;F_kN;a_m;grupo;barras;origem"].concat(o.map(function (t) {
return [t.hipotese, t.tipo, t.direcao, t.q == null ? "" : e(t.q, 3), t.F == null ? "" : e(t.F, 3), t.a == null ? "" : e(t.a, 3), t.grupo || "", t.barras.join(" "), t.origem].join(";");
})).join("\r\n");
k["cargas_por_hipotese.csv"] = p;
k["series_materiais.csv"] = ["etiqueta;barras;perfil;b_cm;h_cm;especie;classe_sistema_7190_2022;material_no_CYPE;liberacao;arquivo"].concat(m.map(function (t) {
return [t.etiqueta, t.barras, t.perfil, t.b_cm, t.h_cm, t.especie || "", t.classeSistema || "", t.materialCype, t.liberacao, t.arquivo || ""].join(";");
})).join("\r\n");
var q = (g.obra && g.obra.nome) || "obra";
var r = [
"# Roteiro — " + q + " no CYPE 3D (gerado pelo OrçaPRO, " + (f.versao || "") + ")", "",
"Recurso exclusivo: reservar o CYPE na RA-Central (`travar`) antes e `destravar` depois. Automação: skill **cype-motor** (sem mouse real).", "",
"## 1. Obra nova e geometria",
"- Unidades m / kN; norma de madeira NBR 7190 (o CYPE 2026.a usa a nomenclatura de 1997 — ver seção 2).",
"- Geometria → Importar → Ficheiro de texto, um arquivo por etiqueta, NESTA ordem (nós repetidos se fundem pela coordenada):",
m.filter(function (t) { return t.arquivo; }).map(function (t) { return "  - `" + t.arquivo + "` — " + t.barras + " barras"; }).join("\n"),
"- Conferir: " + h.nos + " nós e " + h.barras + " barras (" + (h.placas || 0) + " placas de parede são lançadas à parte — seção 4).", "",
"## 2. Séries e materiais (`series_materiais.csv`)",
"| Etiqueta | Barras | Perfil | Espécie | Classe no sistema (7190-1:2022) | Material no CYPE |", "|---|---|---|---|---|---|",
m.map(function (t) { return "| " + t.etiqueta + " | " + t.barras + " | " + t.perfil + " | " + (t.especie || "—") + " | " + (t.classeSistema || "—") + " | " + t.materialCype + " |"; }).join("\n"),
"", "O CYPE verifica pela nomenclatura de 1997; o sistema pela 2022. Diferença de η entre os dois é esperada; o memorial do sistema é o que vale para a emissão — o CYPE é conferência.", "",
"## 3. Liberações e apoios",
m.filter(function (t) { return d[t.etiqueta]; }).map(function (t) { return "- **" + t.etiqueta + "** — " + t.liberacao; }).join("\n"),
"- Apoios: nós do topo dos pilaretes (z = " + (i.z_apoios != null ? e(i.z_apoios, 3) : "?") + " m) engastados (o garfo está na barra APOIO).", "",
"## 4. Paredes (placas)", "Cada trecho cheio de parede é uma placa entre o eixo do dormente e o da guia superior, com o E equivalente da chapa pregada (ver `placas` no resultado / memorial seção 8). Ligar SÓ pelos vértices.", "",
"## 5. Hipóteses e cargas (`cargas_por_hipotese.csv`)",
"- Hipóteses: " + Object.keys(n).sort(function (t, u) { return t - u; }).map(function (t) { return t + " = " + n[t]; }).join(", ") + ". Peso próprio automático, com a densidade do material — ⚠ o CYPE usa a densidade da classe; o sistema usa 10 kN/m³ (Itaúba/Tatajuba) e 6 kN/m³ (Pinus).",
"- " + o.length + " operações de carga (uniforme/faixa/concentrada por barra).", "",
"## 6. Depois de calcular",
"- Comparar as reações por pilarete com `reacoesFundacao` do sistema (seção 10 do memorial): o esperado é ≤ 10 % nos casos de vento e sobrecarga.",
"- Exportar o relatório em partes (o inteiro parava na p. 106 — rel_partes_v18.py)."
];
if (j.length) r.push("", "## Avisos", j.map(function (t) { return "- " + t; }).join("\n"));
var s = r.join("\n");
k["ROTEIRO_CYPE.md"] = s;
return { arquivos: k, roteiro: s, series: m, liberacoes: d, cargas: o, avisos: j };
};
b.paraLatin1 = function (f) { return String(f).replace(/\r?\n/g, "\r\n"); };
if (typeof module !== "undefined" && module.exports) module.exports = b;
else a.MadCype = b;
})(typeof window !== "undefined" ? window : this);
