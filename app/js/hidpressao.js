/*RA:ef1edc9d3c6dd34f07c6721e1c3e2155:425e15e8f6e77f3fdbd707be7dab1d6c*/
(function (a) {
"use strict";
function b(fb, gb) { if (a[fb]) return a[fb]; if (typeof require === "function") { try { return require(gb); } catch (hb) {} } return null; }
function c() { return b("HidPressaoDados", "./hidpressaodados.js") || { modelos: [], geometria: {}, decisoes: {}, sinapi: { itens: {} }, dnDaPol: {}, fabricantes: [] }; }
function d() { return b("HidHidraulica", "./hidhidraulica.js"); }
function e() { return b("HidNormas", "./hidnormas.js"); }
function f() { return b("HidPerda", "./hidperda.js"); }
function g() { return b("BimInst", "./biminst.js"); }
function h() { return b("HidAF", "./hidaf.js"); }
function i(fb) { return Array.isArray(fb) ? fb : []; }
function j(fb, gb) { if (fb === null || fb === undefined || fb === "") return gb; var hb = Number(fb); return isFinite(hb) ? hb : gb; }
function k(fb) { return fb == null ? fb : JSON.parse(JSON.stringify(fb)); }
function l(fb) { return fb == null ? "" : String(fb); }
function m(fb) { return fb == null || !isFinite(fb) ? "—" : (Math.round(fb * 100) / 100).toFixed(2).replace(".", ","); }
function n(fb) { return fb == null || !isFinite(fb) ? "—" : (Math.round(fb * 10) / 10).toFixed(1).replace(".", ","); }
function o(fb) { return fb == null || !isFinite(fb) ? "—" : "R$ " + (Math.round(fb * 100) / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
var p = 1000, q = 3600, r = 1000;
var s = "hid-pz-";
var t = 10000;
function u(fb) { return Math.round(fb * t) / t; }
var v = 1e-6;
function w(fb) { var gb = c().geometria[fb]; return gb && isFinite(Number(gb.valor)) ? Number(gb.valor) : null; }
function x(fb) { return l(c().decisoes[fb]); }
function y() { return i(c().modelos); }
function z(fb) { var gb = y(); for (var hb = 0; hb < gb.length; hb++) if (gb[hb].id === fb) return gb[hb]; return null; }
function A(fb) { return s + fb.id; }
function B(fb) { var gb = fb && fb.conexoes; return !!(fb && fb.modelavel && gb && gb.succao && gb.recalque && gb.succao.dir === "-x" && /^(\+y|-x|\+x)$/.test(l(gb.recalque.dir))); }
function C(fb) { return fb.modelavel ? (B(fb) ? "" : "bocais " + l(fb.conexoes.succao.dir) + "/" + l(fb.conexoes.recalque.dir) + " fora do traçado automático (sucção no eixo −X)") : i(fb.naoModelavel).join("; "); }
function D(fb) { return fb && fb.tipo !== "centrifuga"; }
function E(fb) { var gb = l(fb); if (gb.indexOf(s) !== 0) return null; return z(gb.slice(s.length)); }
function F(fb) { var gb = c().dnDaPol[l(fb).replace(/"/g, "").trim()]; return gb == null ? null : gb; }
function G(fb, gb) {
if (!fb || !gb) return "sem fonte";
var hb = fb.catalogosDoItem && fb.catalogosDoItem[gb.catalogo];
return fb.fabricante + " — " + (hb ? hb.arquivo : gb.catalogo) + ", pág. " + gb.pagina + (gb.como ? " (" + gb.como + ")" : "");
}
function H(fb) { return i(fb && fb.curva && fb.curva.pontos).map(function (gb) { return { Q: Number(gb.Q), H: Number(gb.H) }; }).sort(function (gb, hb) { return gb.Q - hb.Q; }); }
function I(fb, gb, hb, ib) {
for (var jb = 1; jb < fb.length; jb++) { var kb = fb[jb - 1], lb = fb[jb]; if (gb <= lb[hb] + v) return lb[hb] === kb[hb] ? lb[ib] : kb[ib] + (lb[ib] - kb[ib]) * (gb - kb[hb]) / (lb[hb] - kb[hb]); }
return null;
}
function J(fb, gb) {
var hb = H(fb); if (hb.length < 2) return null;
if (gb < hb[0].Q) return { H: hb[0].H, abaixo: true };
if (gb > hb[hb.length - 1].Q + v) return null;
return { H: I(hb, gb, "Q", "H"), abaixo: false };
}
function K(fb) { var gb = H(fb); return gb.length ? Math.max.apply(null, gb.map(function (hb) { return hb.H; })) : null; }
function L(fb) { var gb = H(fb); return gb.length ? gb[gb.length - 1].Q : null; }
function M(fb, gb) {
var hb = i(fb && fb.npshr && fb.npshr.pontos).map(function (ib) { return { Q: Number(ib.Q), H: Number(ib.H) }; }).sort(function (ib, jb) { return ib.Q - jb.Q; });
if (hb.length < 2) return null;
if (gb < hb[0].Q) return hb[0].H;
if (gb > hb[hb.length - 1].Q + v) return null;
return I(hb, gb, "Q", "H");
}
function N(fb) { var gb = c().sinapi.itens[fb]; return gb ? gb : { pendente: true, motivo: "sem regra SINAPI para " + fb }; }
var O = { azul: "Azul", preto: "Preto", cinza: "Cinza escuro", inox: "Metal cromado", latao: "Metal cromado", concreto: "Concreto" };
function P(fb) { return String(u(fb)); }
var Q = [[1, 0], [1, 0.45], [0.92, 0.7], [0.72, 0.88], [0.4, 0.98], [0, 1]];
var R = { dx: 0.075, dy: 0.12, dz: 0.05 };
var S = 1.6, T = 0.4;
var U = 0.06, V = 0.5;
function W(fb) { var gb = (c().cores || {})[fb]; return gb && gb.hex ? gb : { hex: "", material: O[fb] || "Cinza escuro" }; }
function X(fb, gb, hb, ib, jb, kb) {
var lb = ib.charAt(0) === "-" ? -1 : 1, mb = ib.replace("-", "");
var nb = { id: fb, nome: gb, forma: "revolucao", eixo: mb, x: P(hb.x), y: P(hb.y), z: P(hb.z), perfil: jb.map(function (ob) { return [P(Math.max(0, ob[1])), P(lb * ob[0])]; }), material: kb.material };
return nb;
}
function Y(fb) {
var gb = fb.centro || fb.base || {}, hb = j(gb.x, 0) / p, ib = j(gb.y, 0) / p, jb = j(gb.z, 0) / p, kb = W(fb.cor), lb = fb.nome || fb.id;
if (fb.forma === "caixa") { var mb = { id: fb.id, nome: lb, forma: "caixa", x: P(hb), y: P(ib - j(fb.dy, 0) / p / 2), z: P(jb), dx: P(j(fb.dx, 0) / p), dy: P(j(fb.dy, 0) / p), dz: P(j(fb.dz, 0) / p), material: kb.material }; return [mb]; }
if (fb.forma === "torno") return [X(fb.id, lb, { x: hb, y: ib, z: jb }, l(fb.eixo || "y"), i(fb.perfil).map(function (Db) { return [j(Db[0], 0) / p, j(Db[1], 0) / p]; }), kb)];
var nb = fb.eixo === "x" || fb.eixo === "z" ? fb.eixo : (fb.forma === "motor_aletado" ? "x" : "y"), ob = j(fb.comprimento, 0) / p, pb = j(fb.diametro, 0) / p / 2;
if (fb.forma === "cilindro" || fb.forma === "motor_aletado") {
var qb = { x: nb === "x" ? hb - ob / 2 : hb, y: nb === "y" ? ib - ob / 2 : ib, z: nb === "z" ? jb - ob / 2 : jb };
var rb = [X(fb.id, lb, qb, nb, [[0, 0], [0, pb], [ob, pb], [ob, 0]], kb)];
if (fb.forma === "motor_aletado") {
var sb = Math.max(1, j(fb.aletas, 0)), tb = j(fb.alturaAleta, 0) / p, ub = tb / 2, vb = pb + tb / 2, wb;
for (wb = 0; wb < sb; wb++) {
var xb = 2 * Math.PI * wb / sb, yb = vb * Math.cos(xb), zb = vb * Math.sin(xb);
if (yb < -pb * V) continue;
var Ab = { id: fb.id + "-aleta" + wb, nome: "Aleta", forma: "cilindro", eixo: "x", x: P(qb.x + ob * U), y: P(ib + yb), z: P(jb + zb), raio: P(ub), altura: P(ob * (1 - 2 * U)), material: kb.material };
rb.push(Ab);
}
}
return rb;
}
var Bb = j(fb.diametro, 0) / p / 2, Cb = j(fb.altura, 0) / p;
return [X(fb.id, lb, { x: hb, y: ib, z: jb }, "y", Q.map(function (Db) { return [Cb * Db[1], Bb * Db[0]]; }), kb)];
}
function Z(fb, gb, hb, ib, jb) { return { nome: fb, tipoDado: gb, escopo: jb || "tipo", valor: hb, grupo: "RA_Hidro", descricao: ib }; }
var _ = [
Z("Fabricante", "texto", "", "Fabricante"), Z("Modelo", "texto", "", "Modelo do catálogo"), Z("Codigo", "texto", "", "Código/modelo do fabricante (não é código SINAPI)"),
Z("Pagina_ficha", "inteiro", 0, "Página da ficha com a tabela de seleção"), Z("Tipo_controle", "texto", "", "fluxostato / pressostato com tanque / inversor"),
Z("Potencia_cv", "numero", 0, "Potência do motor (cv) da ficha"), Z("Potencia_W", "numero", 0, "Potência elétrica (W) da ficha (0 = a ficha não dá)"),
Z("Tensao_V", "texto", "", "Tensão(ões) da ficha"), Z("Corrente_A", "texto", "", "Corrente da ficha (vazio = não dá)"),
Z("Pressao_max_mca", "numero", 0, "Pressão máxima admissível do sistema (ficha)"), Z("Bocal_succao", "texto", "", "Rosca do bocal de sucção"), Z("Bocal_recalque", "texto", "", "Rosca do bocal de recalque"),
Z("Arquivo_ficha", "texto", "", "PDF do fabricante (biblioteca técnica)"), Z("Link_ficha", "texto", "", "Endereço público da ficha"), Z("Pagina_curva", "inteiro", 0, "Página da tabela de seleção"),
Z("Pagina_cotas", "inteiro", 0, "Página do desenho dimensional"), Z("Conferir", "texto", "", "O que conferir na ficha"), Z("A_conferir", "simnao", true, "Partes da volumetria lidas do desenho")
];
function $(fb, gb) {
var hb = /^([+-])([xyz])$/.exec(l(fb)), ib = { x: 0, y: 0, z: 0 };
if (!hb) ib[gb.eixo] = gb.sinal; else ib[hb[2]] = hb[1] === "-" ? -1 : 1;
return { dir: ib, lido: !!hb };
}
function aa(fb, gb, hb, ib, jb) {
var kb = $(hb.dir, jb);
return { id: fb, nome: gb + l(hb.rosca), sistema: "agua_fria", dn: String(F(hb.pol) || 0), x: P(j(hb.x, 0) / p), y: P(j(hb.y, 0) / p), z: P(j(hb.z, 0) / p),
papel: ib, dir: kb.dir, origemPos: "catalogo", aConferir: kb.lido ? "" : "a ficha não diz a direção do bocal: padrão do desenho (sucção no eixo −X, recalque para cima)" };
}
function ba(fb) {
var gb = fb.conexoes || {}, hb = gb.succao || {}, ib = gb.recalque || {}, jb = fb.eletrica || {}, kb = fb.curva && fb.curva.fonte ? fb.catalogosDoItem[fb.curva.fonte.catalogo] : null;
var lb = { Fabricante: fb.fabricante, Modelo: fb.modelo, Codigo: l(fb.codigo || fb.modelo), Pagina_ficha: j(fb.curva && fb.curva.fonte && fb.curva.fonte.pagina, 0), Tipo_controle: l(fb.controle && fb.controle.tipo || fb.tipo), Potencia_cv: j(jb.potencia_cv, 0), Potencia_W: j(jb.potencia_W, 0),
Tensao_V: i(jb.tensao_V).join(" ou ") + (i(jb.tensao_V).length ? " V" : ""), Corrente_A: jb.corrente_A ? Object.keys(jb.corrente_A).map(function (mb) { return mb + " V: " + jb.corrente_A[mb] + " A"; }).join("; ") : "",
Pressao_max_mca: j(fb.limites && fb.limites.pressao_max_sistema_mca, 0), Bocal_succao: l(hb.rosca), Bocal_recalque: l(ib.rosca),
Arquivo_ficha: kb ? kb.arquivo : "", Link_ficha: kb ? (kb.url || "biblioteca técnica: " + kb.arquivo) : "", Pagina_curva: j(fb.curva && fb.curva.fonte && fb.curva.fonte.pagina, 0),
Pagina_cotas: j(fb.dimensoes && fb.dimensoes.fonte && fb.dimensoes.fonte.pagina, 0), Conferir: l(fb.partesOrigem), A_conferir: true };
return {
id: A(fb), nome: "Pressurizador " + fb.fabricante + " " + fb.modelo, categoria: "equipamento", hospedagem: "livre", pset: "RA_Hidro", origem: "HidPressao",
descricao: "Pressurizador de água fria " + fb.fabricante + " " + fb.modelo + " com a volumetria da ficha (" + G(fb, fb.dimensoes && fb.dimensoes.fonte) + "). Origem no piso sob a boca de sucção; X ao longo do eixo da bomba. [Gerada do catálogo — regerar por HidPressao.]",
avisos: [l(fb.partesOrigem)], sistemas: ["agua_fria"], parametros: k(_),
tipos: [{ id: "t-" + fb.id, nome: fb.fabricante + " " + fb.modelo, valores: lb, fonte: G(fb, fb.curva && fb.curva.fonte), avisos: [], conferir: [l(fb.partesOrigem)] }],
solidos: i(fb.partes).reduce(function (mb, nb) { return mb.concat(Y(nb)); }, []),
conectores: [aa("succao", "Sucção ", hb, "succao", { eixo: "x", sinal: -1 }), aa("recalque", "Recalque ", ib, "recalque", { eixo: "y", sinal: 1 })],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Pressurizador " + fb.fabricante + " " + fb.modelo },
pressurizador: { modelo: fb.id }
};
}
function ca(fb) {
var gb = i(fb.partes).filter(function (hb) { return hb.id === "pes"; })[0] || { centro: { x: j(fb.dimensoes && fb.dimensoes.comprimento, 0) / 2, y: 0, z: 0 }, dx: j(fb.dimensoes && fb.dimensoes.comprimento, 0), dz: j(fb.dimensoes && fb.dimensoes.largura, 0) };
return { cx: j(gb.centro.x, 0) / p, cz: j(gb.centro.z, 0) / p, dx: j(gb.dx, 0) / p, dz: j(gb.dz, 0) / p };
}
function da(fb) {
var gb = ca(fb), hb = w("baseFolga"), ib = w("baseAltura"), jb = w("chumbadorDiametro");
var kb = [{ id: "laje", nome: "Base de concreto", forma: "caixa", x: P(gb.cx), y: "0", z: P(gb.cz), dx: P(gb.dx + 2 * hb), dy: P(ib), dz: P(gb.dz + 2 * hb), material: "Concreto" }];
[[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (lb, mb) {
kb.push({ id: "chumbador" + mb, nome: "Chumbador", forma: "cilindro", eixo: "y", x: P(gb.cx + lb[0] * (gb.dx / 2 - jb)), y: P(ib), z: P(gb.cz + lb[1] * (gb.dz / 2 - jb)), raio: P(jb / 2), altura: P(jb * 2), material: "Metal cromado" });
});
return { id: s + "base-" + fb.id, oculta: true, substituidaPor: s + "base", nome: "Base do pressurizador " + fb.fabricante + " " + fb.modelo, categoria: "equipamento", hospedagem: "livre", pset: "RA_Hidro", origem: "HidPressao",
descricao: x("pz.base") + " Contorno dos pés da ficha + " + m(hb * t / t) + " m de borda; altura " + m(ib) + " m. [Substituída por " + s + "base: tipo t-" + fb.id + ".]", avisos: [], sistemas: [], parametros: [Z("Modelo", "texto", fb.modelo, "Equipamento apoiado")],
tipos: [{ id: "t-generico", nome: "Base " + fb.modelo, valores: { Modelo: fb.modelo }, fonte: "", avisos: [], conferir: [] }], solidos: kb, conectores: [],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Base de concreto para pressurizador" } };
}
function ea() {
var fb = y().filter(function (lb) { return lb.modelavel; }), gb = w("baseFolga"), hb = w("baseAltura"), ib = w("chumbadorDiametro");
var jb = [Z("Modelo", "texto", "", "Equipamento apoiado", "tipo"), Z("Pes_cx", "comprimento", 0, "Centro dos pés da ficha, ao longo do eixo da bomba (m)", "tipo"), Z("Pes_cz", "comprimento", 0, "Centro dos pés da ficha, lateral (m)", "tipo"),
Z("Pes_dx", "comprimento", 0, "Comprimento do contorno dos pés (ficha)", "tipo"), Z("Pes_dz", "comprimento", 0, "Largura do contorno dos pés (ficha)", "tipo"),
Z("Borda", "comprimento", gb, "Folga da laje além dos pés (decisão do projeto)", "tipo"), Z("Altura_base", "comprimento", hb, "Altura da laje (decisão do projeto)", "tipo"), Z("Chumbador_d", "comprimento", ib, "Diâmetro do chumbador (decisão do projeto)", "tipo")];
var kb = [{ id: "laje", nome: "Base de concreto", forma: "caixa", x: "Pes_cx", y: "0", z: "Pes_cz", dx: "Pes_dx + 2*Borda", dy: "Altura_base", dz: "Pes_dz + 2*Borda", material: "Concreto" }];
[[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (lb, mb) {
kb.push({ id: "chumbador" + mb, nome: "Chumbador", forma: "cilindro", eixo: "y", x: "Pes_cx " + (lb[0] < 0 ? "-" : "+") + " (Pes_dx/2 - Chumbador_d)", y: "Altura_base", z: "Pes_cz " + (lb[1] < 0 ? "-" : "+") + " (Pes_dz/2 - Chumbador_d)", raio: "Chumbador_d/2", altura: "Chumbador_d*2", material: "Metal cromado" });
});
return { id: s + "base", nome: "Base de concreto do pressurizador", categoria: "equipamento", hospedagem: "livre", pset: "RA_Hidro", origem: "HidPressao",
descricao: x("pz.base") + " Um tipo por modelo (contorno dos pés da ficha + borda). Origem: a mesma do pressurizador (sob a boca de sucção).", avisos: [], sistemas: [], parametros: jb,
tipos: fb.map(function (lb) { var mb = ca(lb); return { id: "t-" + lb.id, nome: "Base " + lb.fabricante + " " + lb.modelo, valores: { Modelo: lb.modelo, Pes_cx: mb.cx, Pes_cz: mb.cz, Pes_dx: mb.dx, Pes_dz: mb.dz }, fonte: G(lb, lb.dimensoes && lb.dimensoes.fonte), avisos: [], conferir: [] }; }),
solidos: kb, conectores: [], quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Base de concreto para pressurizador" } };
}
function fa(fb) {
var gb = w("comprimentoUniao"), hb = fb ? "y" : "x";
var ib = [Z("DN", "numero", 25, "DN do tubo (mm)", "instancia"), Z("Comprimento", "comprimento", gb, "Comprimento da união", "instancia")];
var jb = { id: "corpo", nome: "Corpo da união", forma: "cilindro", eixo: hb, x: "0", y: "0", z: "0", raio: "DN/1000*" + S + "/2*0.8", altura: "Comprimento", material: W("pvc_roscavel").material };
var kb = { id: "porca", nome: "Porca", forma: "cilindro", eixo: hb, x: fb ? "0" : "Comprimento*" + (1 - T) / 2, y: fb ? "Comprimento*" + (1 - T) / 2 : "0", z: "0", raio: "DN/1000*" + S + "/2", altura: "Comprimento*" + T, material: W("pvc_roscavel").material };
return { id: s + "uniao-" + (fb ? "v" : "h"), oculta: true, substituidaPor: s + "uniao", nome: "União roscável (" + (fb ? "vertical" : "horizontal") + ")", categoria: "acessorio_tubo", hospedagem: "livre", pset: "RA_Hidro", origem: "HidPressao",
descricao: x("pz.uniao"), avisos: [], sistemas: ["agua_fria"], parametros: ib, tipos: [{ id: "t-generico", nome: "União roscável", valores: {}, fonte: "", avisos: [], conferir: [] }], solidos: [jb, kb],
conectores: [{ id: "a", nome: "Face 1 (entrada)", sistema: "agua_fria", dn: "DN", x: "0", y: "0", z: "0", papel: "entrada", dir: fb ? { x: 0, y: -1, z: 0 } : { x: -1, y: 0, z: 0 }, bidirecional: true, origemPos: "extremidade" },
{ id: "b", nome: "Face 2 (saída)", sistema: "agua_fria", dn: "DN", x: fb ? "0" : "Comprimento", y: fb ? "Comprimento" : "0", z: "0", papel: "saida", dir: fb ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 }, bidirecional: true, origemPos: "extremidade" }],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "União roscável" } };
}
var ga = { 20: "11873", 25: "11874", 32: "11875", 40: "11876", 50: "11877", 60: "11878", 75: "11879", 85: "11880", 110: "11872" };
var ha = "https://mediahub.wavin.com/m/1fdc60976edd69fd/original/FT-Soldavel-Agua-Fria.pdf";
function ia() {
var fb = b("HidGeoDados", "./biminstgeodados.js"), gb = fb && fb.conexoes && fb.conexoes.pvc_soldavel ? fb.conexoes.pvc_soldavel.uniao : null;
return gb || {};
}
function ja() {
var fb = ia(), gb = Object.keys(fb).map(Number).sort(function (nb, ob) { return nb - ob; });
var hb = [Z("DN", "numero", 25, "DN do tubo (mm)", "instancia"), Z("Comprimento", "comprimento", w("comprimentoUniao"), "Comprimento da união no tubo (o instalador define)", "instancia"),
Z("Vertical", "simnao", false, "União na vertical (eixo Y) em vez da horizontal (eixo X)", "instancia"),
Z("Porca_od", "comprimento", 0.05, "Ø externo da porca (ficha Amanco Wavin FTC000001, pág. 29)", "tipo"), Z("L_ficha", "comprimento", 0.05, "Comprimento da união da ficha (pág. 29)", "tipo"),
Z("Codigo", "texto", "", "Código do produto na ficha", "tipo"), Z("Link_ficha", "texto", "", "Ficha técnica (PDF do fabricante)", "tipo"), Z("Pagina_ficha", "inteiro", 0, "Página do PDF da ficha", "tipo")];
var ib = W("pvc_roscavel").material;
var jb = "Porca_od/2", kb = "Porca_od*0.78/2";
var lb = [[kb + "*0.9", "0"], [kb, "Comprimento*0.02"], [kb, "Comprimento*0.3"], [kb + "*1.08", "Comprimento*0.3"], [jb + "*0.94", "Comprimento*0.34"], [jb, "Comprimento*0.38"],
[jb, "Comprimento*0.62"], [jb + "*0.94", "Comprimento*0.66"], [kb + "*1.08", "Comprimento*0.7"], [kb, "Comprimento*0.7"], [kb, "Comprimento*0.98"], [kb + "*0.9", "Comprimento"]];
var mb = [false, true].map(function (nb) {
return { id: nb ? "uniao-v" : "uniao-h", nome: "União (corpo e porca)", forma: "revolucao", eixo: nb ? "y" : "x", x: "0", y: "0", z: "0", perfil: lb, material: ib, visivel: nb ? "Vertical" : "1 - Vertical" };
});
return { id: s + "uniao", nome: "União roscável do pressurizador", categoria: "acessorio_tubo", hospedagem: "livre", pset: "RA_Hidro", origem: "HidPressao",
descricao: x("pz.uniao") + " Um tipo por DN (ficha Amanco Wavin FTC000001, pág. 29); horizontal ou vertical pelo parâmetro Vertical.", avisos: ["Ø da porca e comprimento: ficha Amanco Wavin FTC000001 pág. 29 (união soldável com porca); a proporção do corpo é de desenho, conferir."], sistemas: ["agua_fria"], parametros: hb,
tipos: gb.map(function (nb) { return { id: "t-dn" + nb, nome: "União soldável DN " + nb + " (Amanco Wavin " + (ga[nb] || "") + ")", valores: { Porca_od: fb[nb].odPorca / p, L_ficha: fb[nb].L / p, Codigo: ga[nb] || "", Link_ficha: ha, Pagina_ficha: 29 },
fonte: "Amanco Wavin FT FTC000001 (rev. out/2025), pág. 29 do PDF (a pág. 28 traz a lista de códigos; as cotas A, B e D estão na 29)", avisos: [], conferir: ["proporção do corpo"] }; }),
solidos: mb,
conectores: [
{ id: "a", nome: "Face 1 (entrada)", sistema: "agua_fria", dn: "DN", x: "0", y: "0", z: "0", papel: "entrada", dir: { x: -1, y: 0, z: 0 }, bidirecional: true, origemPos: "extremidade", visivel: "1 - Vertical" },
{ id: "b", nome: "Face 2 (saída)", sistema: "agua_fria", dn: "DN", x: "Comprimento", y: "0", z: "0", papel: "saida", dir: { x: 1, y: 0, z: 0 }, bidirecional: true, origemPos: "extremidade", visivel: "1 - Vertical" },
{ id: "a", nome: "Face 1 (entrada)", sistema: "agua_fria", dn: "DN", x: "0", y: "0", z: "0", papel: "entrada", dir: { x: 0, y: -1, z: 0 }, bidirecional: true, origemPos: "extremidade", visivel: "Vertical" },
{ id: "b", nome: "Face 2 (saída)", sistema: "agua_fria", dn: "DN", x: "0", y: "Comprimento", z: "0", papel: "saida", dir: { x: 0, y: 1, z: 0 }, bidirecional: true, origemPos: "extremidade", visivel: "Vertical" }],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "União roscável" } };
}
function ka(fb) { var gb = ia(); return gb[fb] ? "t-dn" + fb : "t-dn" + (Object.keys(gb).map(Number).sort(function (hb, ib) { return hb - ib; })[0] || 20); }
function la() {
var fb = [Z("Tensao_V", "texto", "", "Tensão do equipamento (ficha)", "instancia"), Z("Potencia_W", "numero", 0, "Potência elétrica (W; 0 = a ficha não dá)", "instancia"), Z("Potencia_cv", "numero", 0, "Potência do motor (cv)", "instancia"),
Z("Corrente_A", "texto", "", "Corrente da ficha", "instancia"), Z("Equipamento", "texto", "", "Equipamento atendido", "instancia")];
return { id: s + "ponto-forca", nome: "Ponto de força do pressurizador", categoria: "dispositivo_eletrico", hospedagem: "livre", pset: "RA_Hidro", origem: "HidPressao",
descricao: x("pz.eletrica"), avisos: ["Circuito, disjuntor e DR: pendência do projeto elétrico."], sistemas: [], parametros: fb,
tipos: [{ id: "t-generico", nome: "Ponto de força (tomada 2P+T)", valores: {}, fonte: "", avisos: [], conferir: [] }],
solidos: [{ id: "caixa", nome: "Caixa 4x2 com tomada", forma: "caixa", x: "0", y: "0", z: "0", dx: P(R.dx), dy: P(R.dy), dz: P(R.dz), material: "Branco" }], conectores: [],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Ponto de força (pendente: projeto elétrico)" } };
}
var ma = null;
function na() {
if (ma) return ma;
var fb = [];
y().forEach(function (gb) { if (gb.modelavel) { fb.push(ba(gb)); fb.push(da(gb)); } });
fb.push(ea());
fb.push(fa(false)); fb.push(fa(true)); fb.push(ja()); fb.push(la());
ma = fb; return fb;
}
function oa(fb) { var gb = na(); for (var hb = 0; hb < gb.length; hb++) if (gb[hb].id === fb) return gb[hb]; return null; }
function pa(fb) {
var gb = E(fb);
if (gb && gb.modelavel) return { papel: "bomba", entrada: "succao", saida: "recalque", modelo: gb };
if (fb === s + "uniao" || fb === s + "uniao-h" || fb === s + "uniao-v") return { papel: "passagem", entrada: "a", saida: "b" };
return null;
}
var qa = /^pz\d+-(bp-rg|u[1-9]\d*-rs)$/;
function ra(fb) { return qa.test(l(fb)); }
function sa(fb, gb) {
var hb = E(fb); if (!hb) return null;
var ib = j(gb, 0) * q / r, jb = J(hb, ib);
if (!jb) return { H: null, Q: ib, passos: ["vazão " + m(ib) + " m³/h acima da maior vazão da tabela de seleção (" + m(L(hb)) + " m³/h): fora da curva — " + G(hb, hb.curva.fonte)] };
return { H: jb.H, Q: ib, abaixo: jb.abaixo, modelo: hb,
passos: ["ganho do pressurizador " + hb.fabricante + " " + hb.modelo + ": H(" + m(ib) + " m³/h) = " + m(jb.H) + " m pela curva (" + G(hb, hb.curva.fonte) + ")" +
(jb.abaixo ? "; vazão abaixo da menor tabelada: usada a altura dela (a curva sobe à esquerda — lado seguro)" : "")] };
}
function ta(fb) { var gb = E(fb); return gb ? K(gb) : 0; }
function ua(fb) {
var gb = d(), hb = gb.agua(fb.temperatura_C == null ? gb.T_PADRAO_C : fb.temperatura_C), ib = gb.pressaoAtmosferica(j(fb.altitude_m, 0));
var jb = gb.kpaParaM(ib - hb.pv_kpa, hb.rho), kb = j(fb.Q_m3h, 0), lb = fb.margemNpsh;
var mb = [];
y().filter(fb.filtro || function () { return true; }).forEach(function (ob) {
var pb = { id: ob.id, modelo: ob, nome: ob.fabricante + " " + ob.modelo, tipo: ob.tipo, uso: ob.uso, potencia_cv: j(ob.eletrica && ob.eletrica.potencia_cv, null), Qop: null, Hop: null,
Hd: null, HnecD: fb.Hnec(kb), npshd: null, npshr: null, hs: null, pCorpo: null, aprovada: false, motivos: [], verifs: [], fonte: G(ob, ob.curva && ob.curva.fonte) };
function qb(Jb, Kb, Lb, Mb) { pb.verifs.push({ nome: Jb, ok: Kb, texto: Lb, fonte: Mb || null }); if (Kb === false) pb.motivos.push(Lb); }
var rb = H(ob);
if (rb.length < 2) { qb("curva", false, "curva com menos de 2 pontos"); mb.push(pb); return; }
var sb = J(ob, kb); pb.Hd = sb ? sb.H : null;
function tb(Jb) { var Kb = J(ob, Jb); return Kb ? Kb.H - fb.Hnec(Jb) : null; }
var ub = Math.min(kb, rb[0].Q), vb = rb[rb.length - 1].Q, wb = tb(ub), xb = tb(vb);
if (wb == null || wb < 0) qb("ponto de operação", false, "não vence a altura necessária nem na menor vazão (" + m(J(ob, ub) && J(ob, ub).H) + " m < " + m(fb.Hnec(ub)) + " m)", pb.fonte);
else {
if (xb > 0) { pb.Qop = vb; pb.alemDaCurva = true; }
else { var yb = ub, zb = vb, Ab = 1e-6; while (zb - yb > Ab) { var Bb = (yb + zb) / 2; if (tb(Bb) > 0) yb = Bb; else zb = Bb; } pb.Qop = (yb + zb) / 2; }
pb.Hop = J(ob, pb.Qop).H;
var Cb = pb.Qop >= kb - v;
qb("ponto de operação", Cb, "Q = " + m(pb.Qop) + " m³/h, H = " + m(pb.Hop) + " m " + (Cb ? "≥" : "<") + " projeto " + m(kb) + " m³/h (Hnec " + m(pb.HnecD) + " m)" + (pb.alemDaCurva ? " — o cruzamento passa do fim da tabela: vale o último ponto tabelado" : ""), pb.fonte);
}
var Db = ob.limites || {}, Eb = G(ob, Db.fonte), Fb = fb.yEixo(ob), Gb = pb.Qop != null ? pb.Qop : kb;
pb.hs = fb.NAmin - Fb;
var Hb = /afogad/i.test(l(Db.instalacao));
if (Hb) qb("instalação afogada", pb.hs > 0, "nível d'água mínimo " + m(fb.NAmin) + " m " + (pb.hs > 0 ? ">" : "≤") + " eixo da sucção " + m(Fb) + " m (" + l(Db.instalacao) + ")", Eb);
if (j(Db.succao_max_mca, null) != null && pb.hs < 0) qb("altura de sucção", -pb.hs + fb.hfSuc(Gb) <= j(Db.succao_max_mca, 0), "sucção " + m(-pb.hs + fb.hfSuc(Gb)) + " m ≤ " + m(Db.succao_max_mca) + " mca", Eb);
pb.npshd = jb + pb.hs - fb.hfSuc(Gb); pb.npshr = M(ob, Gb);
if (pb.npshr == null) qb("NPSH", null, "NPSHr não publicado na ficha (" + l(ob.npshr && ob.npshr.motivo) + "): NPSHd = " + m(pb.npshd) + " m; vale a condição do fabricante (afogada/sucção máxima)", G(ob, ob.npshr && ob.npshr.fonte));
else if (lb == null) qb("NPSH", null, "NPSHd " + m(pb.npshd) + " m × NPSHr " + m(pb.npshr) + " m: margem de NPSH pendente (bombas.npsh.margem)", G(ob, ob.npshr.fonte));
else qb("NPSH", pb.npshd >= pb.npshr + lb, "NPSHd " + m(pb.npshd) + " m " + (pb.npshd >= pb.npshr + lb ? "≥" : "<") + " NPSHr " + m(pb.npshr) + " + margem " + m(lb) + " m", G(ob, ob.npshr.fonte));
var Ib = K(ob);
if (j(Db.pressao_max_sistema_mca, null) != null) { pb.pCorpo = (fb.NAmax - Fb) + Ib; qb("pressão máxima do corpo", pb.pCorpo <= j(Db.pressao_max_sistema_mca, 0), "estática na sucção " + m(fb.NAmax - Fb) + " m + maior altura da curva " + m(Ib) + " m = " + m(pb.pCorpo) + " mca " + (pb.pCorpo <= j(Db.pressao_max_sistema_mca, 0) ? "≤" : ">") + " " + m(Db.pressao_max_sistema_mca) + " mca da ficha", Eb); }
if (j(Db.pressao_max_succao_mca, null) != null) qb("pressão máxima de sucção", fb.NAmax - Fb <= j(Db.pressao_max_succao_mca, 0), "estática na sucção " + m(fb.NAmax - Fb) + " mca ≤ " + m(Db.pressao_max_succao_mca) + " mca", Eb);
if (j(Db.temperatura_max_C, null) != null) qb("temperatura", hb.T <= j(Db.temperatura_max_C, 0), "água a " + n(hb.T) + " °C ≤ " + n(Db.temperatura_max_C) + " °C", Eb);
pb.aprovada = pb.Qop != null && pb.verifs.every(function (Jb) { return Jb.ok !== false; });
pb.pendente = pb.aprovada && pb.verifs.some(function (Jb) { return Jb.ok === null; });
mb.push(pb);
});
var nb = mb.filter(function (ob) { return ob.aprovada; }).sort(va);
return { Q_m3h: kb, linhas: mb, escolha: nb[0] || null, Hatm_m: jb, fluido: { T: hb.T, rho: hb.rho, pv_kpa: hb.pv_kpa }, patm_kpa: ib };
}
function va(fb, gb) { return (j(fb.potencia_cv, 0) - j(gb.potencia_cv, 0)) || ((j(fb.Hd, 0) - j(fb.HnecD, 0)) - (j(gb.Hd, 0) - j(gb.HnecD, 0))) || (fb.Qop - gb.Qop); }
var wa = /^pz\d+-u\d+-/;
var xa = 0.02;
function ya(fb) { return wa.test(l(fb)); }
function za(fb, gb, hb) { return { x: fb.x + gb.x * hb, y: fb.y + gb.y * hb, z: fb.z + gb.z * hb }; }
function Aa(fb) { return { x: u(fb.x), y: u(fb.y), z: u(fb.z) }; }
function Ba(fb, gb) { var hb = gb.x - fb.x, ib = gb.y - fb.y, jb = gb.z - fb.z, kb = Math.sqrt(hb * hb + ib * ib + jb * jb) || 1; return { x: hb / kb, y: ib / kb, z: jb / kb }; }
function Ca(fb, gb) { var hb = gb.x - fb.x, ib = gb.y - fb.y, jb = gb.z - fb.z; return Math.sqrt(hb * hb + ib * ib + jb * jb); }
var Da = { x: 0, y: 1, z: 0 };
var Ea = { fam: "ra-registro-esfera", tipo: "soldavel" }, Fa = { fam: "ra-valvula-retencao", tipo: "pvc" };
function Ga(fb, gb, hb) {
var ib = (c().perdas || {})[fb]; if (!ib || (ib.material && ib.material !== gb)) return null;
var jb = null, kb = c().dnDaPol || {}; Object.keys(kb).forEach(function (nb) { if (kb[nb] === j(hb, -1)) jb = nb; });
var lb = jb != null && ib.leq_m_por_pol ? ib.leq_m_por_pol[jb] : null;
if (lb == null && ib.leq_m_por_pol) {
var mb = null; Object.keys(kb).forEach(function (nb) { if (kb[nb] > j(hb, -1) && ib.leq_m_por_pol[nb] != null && (mb == null || kb[nb] < mb.dn)) mb = { dn: kb[nb], pol: nb, v: ib.leq_m_por_pol[nb] }; });
if (mb && j(hb, -1) > 0) return { leq_m: Number(mb.v), fonte: c().perdas.fonte, linha: ib.linha, pol: mb.pol,
premissa: { item: fb + " DN " + hb + ": comprimento equivalente", valor: "Leq do DN " + mb.dn + " (" + String(mb.v).replace(".", ",") + " m) adotado — a fonte (Schneider/Franklin, Tabela de Seleção 2026-09, p. 88) não traz DN " + hb } };
}
return lb == null ? null : { leq_m: Number(lb), fonte: c().perdas.fonte, linha: ib.linha, pol: jb };
}
var Ha = 1, Ia = 0.1;
function Ja(fb, gb, hb) {
var ib = [20, 25, 32, 40, 50, 60, 75, 85, 110].filter(function (mb) { return mb >= fb && mb <= Math.max(fb, gb); }), jb = j(hb, 0) / q, kb;
for (kb = 0; kb < ib.length - 1; kb++) { var lb = ib[kb] * 0.85 / p; if (jb / (Math.PI * lb * lb / 4) <= Ha) break; }
return ib[kb] || fb;
}
function Ka(fb) {
var gb = fb.modelo, hb = g(), ib = { ok: false, ops: [], pecas: [], avisos: [], decisoes: [], itens: [], geometria: null, motivo: null };
var jb = i(fb.R && fb.R.trechos).filter(function (Oc) { return Oc.id === fb.trecho; })[0];
if (!jb || !gb) { ib.motivo = "trecho " + fb.trecho + " ou modelo não encontrado"; return ib; }
var kb = fb.de || jb.p1, lb = fb.para || jb.p2, mb = Ca(kb, lb);
var nb = Math.abs(lb.y - kb.y) > Math.max(Math.abs(lb.x - kb.x), Math.abs(lb.z - kb.z));
var ob = nb ? (fb.u || { x: 1, y: 0, z: 0 }) : Ba(kb, lb); ob = { x: ob.x, y: 0, z: ob.z }; var pb = Math.sqrt(ob.x * ob.x + ob.z * ob.z); ob = { x: ob.x / pb, y: 0, z: ob.z / pb };
var qb = { x: -ob.z, y: 0, z: ob.x }, rb = fb.lado < 0 ? -1 : 1, sb = { x: qb.x * rb, y: 0, z: qb.z * rb };
var tb = Math.atan2(-ob.z, ob.x);
var ub = fb.pref || "pz1", vb = Math.max(1, j(fb.n, 1)), wb = jb.material, xb = jb.dn;
var yb = gb.conexoes, zb = yb.succao, Ab = yb.recalque, Bb = F(zb.pol) || xb, Cb = F(Ab.pol) || xb;
var Db = w("comprimentoUniao"), Eb = w("folgaAcessorio") / 2 + v, Fb = w("trechoAntesSuccao"), Gb = w("trechoDepoisBomba"), Hb = w("esperaSaida");
var Ib = Ja(Bb, xb, fb.Q_m3h); if (Ib > Bb) Fb += Ia;
var Jb = w("baseAltura"), Kb = w("afastamentoLinha"), Lb = hb.ACESSORIO_PADRAO, Mb = w("folgaAcessorio"), Nb = w("alturaMinimaAcessorios");
var Ob = gb.dimensoes || {}, Pb = j(Ob.comprimento, 0) / p, Qb = j(Ob.largura, 0) / p, Rb = j(Ob.altura, 0) / p, Sb = Qb + w("passoEntreBombas");
var Tb = fb.yPiso + Jb, Ub = Tb + j(zb.y, 0) / p;
var Vb = Fb + Db + Eb, Wb = Vb + Pb, Xb = Wb + Gb;
function Yb(Oc) { if (nb) return { x: kb.x, y: kb.y + (lb.y > kb.y ? Oc : -Oc), z: kb.z }; var Pc = za(kb, ob, Oc); Pc.y = kb.y + (lb.y - kb.y) * Oc / (mb * pb); return Pc; }
var Zb = Yb(fb.s1), _b = null, $b = Yb(fb.s1 + Xb), ac = Math.max(Zb.y, $b.y), bc = fb.s1 + Xb / 2;
if (nb) {
var cc = Lb + 2 * Mb;
if (fb.s1 < Mb - v || fb.s1 + cc > mb - Mb + v) { ib.motivo = "a descida " + jb.id + " (" + m(mb) + " m livres) não comporta o registro do desvio (" + m(cc + 2 * Mb) + " m)"; return ib; }
_b = Yb(fb.s1 + cc); Xb = Kb; $b = za(_b, ob, Xb); ac = Math.max(Zb.y, $b.y); bc = fb.s1 + cc / 2;
}
function dc(Oc, Pc, Qc, Rc) { return { x: Oc.x + ob.x * Pc + qb.x * Rc, y: Oc.y + Qc, z: Oc.z + ob.z * Pc + qb.z * Rc }; }
var ec = l(Ab.dir), fc = ec === "+y";
var gc = fc ? Tb + j(Ab.y, 0) / p + Eb + Db : Tb + j(Ab.y, 0) / p;
var hc = Math.max(ac, gc + Nb, Tb + Rb + Mb);
if (!nb && fb.s1 >= Mb - v && fb.s1 + Xb > mb - Mb && mb - Mb - fb.s1 >= Lb + 2 * Mb - v) {
if (hc < ac + Mb) hc = ac + Mb;
Xb = mb - Mb - fb.s1; $b = Yb(fb.s1 + Xb); bc = fb.s1 + Xb / 2; ib.avisos.push("barrilete curto: a saída da bomba volta por cima dela e entra na linha logo depois do desvio");
}
if (!nb && (fb.s1 < Mb - v || fb.s1 + Xb > mb - Mb + v)) { ib.motivo = "o trecho " + jb.id + " (" + m(mb) + " m livres) não comporta o conjunto (" + m(Xb + 2 * Mb) + " m)"; return ib; }
var ic = ib.ops, jc = 0;
function kc(Oc, Pc, Qc, Rc) { if (Ca(Pc, Qc) < v) return null; var Sc = { op: "trecho", id: Oc, sistema: "agua_fria", material: wb, dn: Rc, p1: Aa(Pc), p2: Aa(Qc), pz: ub }; ic.push(Sc); ib.pecas.push(Oc); return Sc; }
function lc(Oc, Pc, Qc, Rc, Sc) { var Tc = { op: "acessorio", id: Oc, famId: Pc, tipoId: Qc, trecho: Rc.id, novoId: Oc + "-t", x: u(Sc.x), y: u(Sc.y), z: u(Sc.z), comprimento: Lb, pz: ub }; ic.push(Tc); ib.pecas.push(Oc); return Tc; }
function mc(Oc, Pc, Qc, Rc, Sc, Tc) { var Uc = { op: "familia", id: Oc, famId: Pc, tipoId: Qc, x: u(Rc.x), y: u(Rc.y), z: u(Rc.z), rotY: u(Sc), inst: Tc || {}, pz: ub }; ic.push(Uc); ib.pecas.push(Oc); return Uc; }
lc(ub + "-bp-rg", Ea.fam, Ea.tipo, jb, Yb(bc));
if (hc > $b.y + v && hc < $b.y + Mb) hc = $b.y + Mb;
var nc = Zb, oc = $b;
if (hc > $b.y + v) { oc = { x: $b.x, y: hc, z: $b.z }; kc(ub + "-cs-v", oc, $b, xb); }
if (_b) kc(ub + "-cs-h", $b, _b, xb);
var pc = Kb + (vb - 1) * Sb;
kc(ub + "-ce", nc, za(nc, sb, pc), xb);
kc(ub + "-cs", za(oc, sb, pc), oc, xb);
var qc = [];
for (jc = 0; jc < vb; jc++) {
var rc = Kb + jc * Sb, sc = za(nc, sb, rc), tc = { x: sc.x, y: Ub, z: sc.z }, uc = ub + "-u" + jc;
var vc = za({ x: Zb.x, y: Ub, z: Zb.z }, sb, rc); vc = za(vc, ob, Vb);
var wc = { x: vc.x - ob.x * j(zb.x, 0) / p - qb.x * j(zb.z, 0) / p, y: Tb, z: vc.z - ob.z * j(zb.x, 0) / p - qb.z * j(zb.z, 0) / p };
mc(uc + "-base", s + "base", "t-" + gb.id, { x: wc.x, y: fb.yPiso, z: wc.z }, tb, {});
mc(uc + "-bomba", A(gb), "t-" + gb.id, wc, tb, jc === 0 && fb.selecao ? { pzSel: fb.selecao } : {});
qc.push({ id: uc + "-bomba", origem: wc, reserva: jc > 0 });
if (Math.abs(sc.y - tc.y) > v) kc(uc + "-sd", sc, tc, Ib); else tc = sc;
var xc = za(vc, ob, -(Eb + Db));
var yc = Ib > Bb ? za(xc, ob, -Ia) : xc, zc = kc(uc + "-sh", tc, yc, Ib);
if (Ib > Bb) kc(uc + "-sq", yc, xc, Bb);
lc(uc + "-rs", Ea.fam, Ea.tipo, zc, za(tc, ob, Ca(tc, yc) / 2));
mc(uc + "-us", s + "uniao", ka(Bb), xc, tb, { DN: Bb, Comprimento: Db, Vertical: false });
kc(uc + "-sn", za(xc, ob, Db), vc, Bb);
var Ac = dc(wc, j(Ab.x, 0) / p, j(Ab.y, 0) / p, j(Ab.z, 0) / p), Bc;
if (fc) {
var Cc = za(Ac, Da, Eb);
kc(uc + "-rn", Ac, Cc, Cb);
mc(uc + "-ur", s + "uniao", ka(Cb), Cc, 0, { DN: Cb, Comprimento: Db, Vertical: true });
Bc = za(Cc, Da, Db);
} else {
var Dc = ec === "-x" ? -1 : (ec === "+x" ? 1 : 0), Ec = { x: ob.x * Dc, y: 0, z: ob.z * Dc };
if (!Dc) { ib.motivo = "bocal de recalque com direção " + ec + " não suportada pelo traçado"; return ib; }
var Fc = za(Ac, Ec, Eb);
kc(uc + "-rn", Ac, Fc, Cb);
mc(uc + "-ur", s + "uniao", ka(Cb), Dc < 0 ? za(Fc, Ec, Db) : Fc, tb, { DN: Cb, Comprimento: Db, Vertical: false });
var Gc = za(Fc, Ec, Db + Hb);
kc(uc + "-rt", za(Fc, Ec, Db), Gc, Cb);
Bc = Gc;
}
var Hc = { x: Bc.x, y: hc, z: Bc.z }, Ic = kc(uc + "-rv", Bc, Hc, Cb);
lc(uc + "-rr", Fa.fam, Fa.tipo, Ic, za(Bc, Da, Mb + Lb / 2));
ic.push({ op: "acessorio", id: uc + "-rg", famId: Ea.fam, tipoId: Ea.tipo, trecho: uc + "-rr-t", novoId: uc + "-rg-t", x: u(Bc.x), y: u(Bc.y + Mb * 2 + Lb * 1.5), z: u(Bc.z), comprimento: Lb, pz: ub });
ib.pecas.push(uc + "-rg");
var Jc = za(oc, sb, rc), Kc = { x: Hc.x + ob.x * ((Jc.x - Hc.x) * ob.x + (Jc.z - Hc.z) * ob.z), y: hc, z: Hc.z + ob.z * ((Jc.x - Hc.x) * ob.x + (Jc.z - Hc.z) * ob.z) };
kc(uc + "-ra", Hc, Kc, Cb);
kc(uc + "-rb", Kc, Jc, Cb);
var Lc = gb.eletrica || {};
mc(uc + "-pf", s + "ponto-forca", "t-generico", dc(wc, Pb + w("pontoForcaAfastamento"), w("pontoForcaAltura") - Jb, 0), tb,
{ Tensao_V: i(Lc.tensao_V).join(" ou ") + " V", Potencia_W: j(Lc.potencia_W, 0), Potencia_cv: j(Lc.potencia_cv, 0), Corrente_A: Lc.corrente_A ? Object.keys(Lc.corrente_A).map(function (Oc) { return Oc + " V: " + Lc.corrente_A[Oc] + " A"; }).join("; ") : "", Equipamento: gb.fabricante + " " + gb.modelo });
}
var Mc = za(za({ x: Zb.x, y: fb.yPiso, z: Zb.z }, sb, pc + Qb / 2 + w("drenoAfastamento")), ob, Vb + Pb / 2);
var Nc = { op: "peca", id: ub + "-dreno", peca: "ralo_seco", sistema: "esgoto", x: u(Mc.x), y: u(Mc.y), z: u(Mc.z), pz: ub };
ic.push(Nc); ib.pecas.push(Nc.id);
ib.geometria = { S1: Aa(Zb), S2: Aa($b), u: ob, v: sb, yh: u(hc), ys: u(Ub), yBase: u(Tb), comprimento: u(Xb), bombas: qc, rotY: tb,
caixa: { a: Aa(za({ x: Zb.x, y: fb.yPiso, z: Zb.z }, sb, Kb - Qb)), b: Aa(za(za({ x: Zb.x, y: hc, z: Zb.z }, sb, pc + Qb), ob, Math.max(Xb, Wb))) } };
ib.dnSuccao = Ib;
ib.ok = true;
return ib;
}
function La(fb) {
var gb = {}; i(fb.trechos).forEach(function (hb) { if (hb.para != null) gb[hb.para] = hb; });
return function hb(ib) { var jb = [], kb = 0; while (gb[ib] && kb++ < i(fb.trechos).length + 1) { jb.unshift(gb[ib]); ib = gb[ib].de; } return jb; };
}
function Ma(fb, gb) {
var hb = gb && gb.alimentacao && gb.alimentacao.famInst; if (!hb) return null;
return i(fb && fb.familias).filter(function (ib) { return ib.id === hb; })[0] || null;
}
function Na(fb, gb) {
var hb = fb.filter(function (ib) { return ib.calc.topo != null && isFinite(Number(ib.calc.topo)) && gb.y > Number(ib.calc.topo) + v; }).sort(function (ib, jb) { return Number(jb.calc.topo) - Number(ib.calc.topo); })[0];
return hb ? { y: Number(hb.calc.topo), origem: "sobre o teto do ambiente " + (hb.nome || hb.id) + " (cota " + m(Number(hb.calc.topo)) + " m): confira o apoio da base", sobreTeto: true } : null;
}
function Oa(fb, gb) {
var hb = Infinity;
for (var ib = 0, jb = gb.length - 1; ib < gb.length; jb = ib++) {
var kb = Number(gb[jb].x != null ? gb[jb].x : gb[jb][0]), lb = Number(gb[jb].z != null ? gb[jb].z : gb[jb][1]), mb = Number(gb[ib].x != null ? gb[ib].x : gb[ib][0]), nb = Number(gb[ib].z != null ? gb[ib].z : gb[ib][1]);
var ob = mb - kb, pb = nb - lb, qb = ob * ob + pb * pb, rb = qb > 0 ? Math.max(0, Math.min(1, ((fb.x - kb) * ob + (fb.z - lb) * pb) / qb)) : 0, sb = fb.x - kb - ob * rb, tb = fb.z - lb - pb * rb;
hb = Math.min(hb, Math.sqrt(sb * sb + tb * tb));
}
return hb;
}
function Pa(fb, gb, hb) {
var ib = i(fb && fb.ambientes).filter(function (lb) { return lb && lb.calc && i(lb.calc.contorno).length > 2 && isFinite(Number(lb.calc.base)) && Number(lb.calc.base) <= gb.y + v && Qa(gb, lb.calc.contorno); })
.sort(function (lb, mb) { return Number(mb.calc.base) - Number(lb.calc.base); })[0];
var jb = Na(ib ? [ib] : i(fb && fb.ambientes).filter(function (lb) { return lb && lb.calc && i(lb.calc.contorno).length > 2 && Oa(gb, lb.calc.contorno) <= w("afastamentoLinha"); }), gb);
if (jb) return jb;
if (ib) return { y: Number(ib.calc.base), origem: "piso do ambiente " + (ib.nome || ib.id), ambiente: ib };
var kb = null;
i(fb && fb.caixas).forEach(function (lb) {
if (!lb || lb.tipo !== "laje") return;
var mb = Math.cos(j(lb.rotY, 0)), nb = Math.sin(j(lb.rotY, 0)), ob = j(lb.comprimento, 0) / 2, pb = j(lb.espessura, 0) / 2, qb = gb.x - lb.cx, rb = gb.z - lb.cz;
var sb = qb * mb - rb * nb, tb = qb * nb + rb * mb, ub = j(lb.cy, 0) + j(lb.altura, 0) / 2;
if (Math.abs(sb) <= ob + v && Math.abs(tb) <= pb + v && ub <= gb.y + v && (!kb || ub > kb.y)) kb = { y: ub, origem: "topo da laje " + lb.id };
});
if (kb) return kb;
if (hb != null && hb <= gb.y + v) return { y: hb, origem: "base do reservatório (mesmo nível)" };
return null;
}
function Qa(fb, gb) {
var hb = false;
for (var ib = 0, jb = gb.length - 1; ib < gb.length; jb = ib++) {
var kb = Number(gb[ib].x != null ? gb[ib].x : gb[ib][0]), lb = Number(gb[ib].z != null ? gb[ib].z : gb[ib][1]), mb = Number(gb[jb].x != null ? gb[jb].x : gb[jb][0]), nb = Number(gb[jb].z != null ? gb[jb].z : gb[jb][1]);
if ((lb > fb.z) !== (nb > fb.z) && fb.x < (mb - kb) * (fb.z - lb) / (nb - lb) + kb) hb = !hb;
}
return hb;
}
var Ra = /banh|wc\b|lavabo|sanit/i;
function Sa(fb) {
var gb = 0, hb = [], ib = 0;
fb.forEach(function (jb) { if (jb.preco != null) { gb += jb.preco * jb.qtd; if (jb.mercado) ib++; } else hb.push(jb.descricao + " (" + jb.motivo + ")"); });
return { total: gb, pendentes: hb, mercado: ib,
texto: o(gb) + " em SINAPI " + c().sinapi.uf + " " + c().sinapi.competencia + (ib ? " e referência de mercado (" + ib + " item(ns), o maior preço público de varejo)" : "") + (hb.length ? " + " + hb.length + " item(ns) sem preço: " + hb.join("; ") : "") };
}
function Ta(fb, gb) {
if (!fb || fb.preco != null) return fb;
var hb = b("HidPrecoMercado", "./hidprecomercado.js"), ib = hb && hb.ref ? hb.ref(gb) : null;
if (!ib) { fb.motivo = (fb.motivo ? fb.motivo + "; " : "") + "sem referência de mercado levantada para " + gb; return fb; }
fb.preco = ib.valor; fb.mercado = { id: ib.id, texto: ib.texto, criterio: ib.criterio, url: ib.url, data: ib.data, loja: ib.loja, estimativa: !!ib.estimativa };
fb.sinapiDescricao = ib.texto; fb.motivo = null;
return fb;
}
function Ua(fb, gb, hb) {
var ib = N(fb);
return { chave: fb, qtd: gb, descricao: hb, codigo: ib.pendente ? null : ib.codigo, sinapiDescricao: ib.descricao || null, unidade: ib.unidade || "UN", preco: ib.pendente ? null : ib.preco, motivo: ib.pendente ? ib.motivo : null, tipo: ib.tipo || null };
}
function Va(fb, gb, hb) {
var ib = l(fb.conexoes.succao.pol), jb = l(fb.conexoes.recalque.pol), kb = [];
kb.push(Ta(Ua("pressurizador|-", gb, "Pressurizador " + fb.fabricante + " " + fb.modelo + " (" + gb + " un: " + (gb > 1 ? "1 em operação + " + (gb - 1) + " reserva" : "operação") + ")"), "pressurizador|" + fb.id));
var lb = F(ib), mb = F(jb);
kb.push(Ua("registro_esfera_pvc|" + (hb || lb), gb, "Registro de esfera PVC soldável DN " + (hb || lb) + " (entrada de cada bomba)"));
kb.push(Ua("registro_esfera_pvc|" + mb, gb + 1, "Registro de esfera PVC soldável DN " + mb + " (saída de cada bomba + by-pass)"));
kb.push(Ta({ chave: "retencao_pvc", qtd: gb, descricao: "Válvula de retenção de PVC soldável DN " + mb + " (saída de cada bomba)", codigo: null, preco: null, motivo: "sem composição SINAPI de retenção de PVC (a SINAPI só tem a de bronze)" }, "retencao_pvc|" + mb));
kb.push(Ua("uniao|" + ib, gb, "União roscável " + ib + "\" (sucção)"));
kb.push(Ua("uniao|" + jb, gb, "União roscável " + jb + "\" (recalque)"));
kb.push(Ua("adaptador|" + ib, gb, "Adaptador soldável curto com rosca " + ib + "\" (bocal de sucção)"));
kb.push(Ua("adaptador|" + jb, gb, "Adaptador soldável curto com rosca " + jb + "\" (bocal de recalque)"));
kb.push({ chave: "base", qtd: gb, descricao: "Base de concreto com chumbadores", codigo: null, preco: null, motivo: "sem composição SINAPI de base de equipamento: orçar como concreto + forma no orçamento da obra" });
kb.push({ chave: "eletrica", qtd: gb, descricao: "Ponto de força + circuito + DR " + (fb.limites && fb.limites.dr_mA ? "≤ " + fb.limites.dr_mA + " mA" : "(ficha)"), codigo: null, preco: null, motivo: "pendente do projeto elétrico (referência: DR bipolar 25 A, SINAPI " + (N("dr|-").codigo || "—") + ")" });
return kb;
}
function Wa(fb, gb, hb) {
var ib = fb && fb.sistemas && fb.sistemas.agua_fria; if (!ib || !i(ib.pontos).length) return null;
var jb = i(ib.pontos).filter(function (hc) { return hc.ok === false; });
var kb = (gb && gb.modelo && gb.modelo.estado) || {}, lb = gb && gb.modelo && gb.modelo.avaliarFam;
var mb = { casos: [], instalados: [] };
_a(mb, ib, kb);
if (!jb.length) { fb.pressurizacao = mb.instalados.length ? mb : null; return fb.pressurizacao; }
var nb = d(), ob = nb.agua(ib.temperatura_C), pb = La(ib), qb = e().contexto(), rb = f().criar(qb, ob, (gb && gb.opcoes && gb.opcoes.formulaPerda) || "auto", function () {});
var sb = ib.alimentacao || {}, tb = j(sb.carga_m, null), ub = j(sb.nivelAgua, tb), vb = j(sb.nivelAguaMax, ub);
var wb = { pontos: jb.map(function (hc) { return { famInst: hc.famInst, aparelho: hc.aparelho, cota: hc.cota, p_kpa: hc.pressaoDinamica_kpa, pmin_kpa: hc.pressaoMinima_kpa, deficit_kpa: hc.pressaoMinima_kpa - hc.pressaoDinamica_kpa, fontePmin: hc.fontePmin }; }),
entradas: null, opcoes: [], comparativo: null, escolha: null, decisoes: [] };
var xb = jb.map(function (hc) { return pb(hc.no); }), yb = xb[0].slice();
xb.forEach(function (hc) { var ic = 0; while (ic < yb.length && ic < hc.length && yb[ic].aresta === hc[ic].aresta) ic++; yb = yb.slice(0, ic); });
var zb = Ma(kb, ib), Ab = zb ? j(zb.y, null) : null, Bb = w("faixaNivelReservatorio");
var Cb = g(), Db = hb || Cb.rede(kb, lb), Eb = {}; i(Db.trechos).forEach(function (hc) { Eb[hc.id] = hc; });
var Fb = y(), Gb = Infinity;
Fb.forEach(function (hc) { Gb = Math.min(Gb, w("trechoAntesSuccao") + w("comprimentoUniao") + w("folgaAcessorio") + j(hc.dimensoes && hc.dimensoes.comprimento, 0) / p + w("trechoDepoisBomba") + w("folgaAcessorio") * 2); });
var Hb = null;
function Ib(hc) {
yb.forEach(function (ic) {
var jc = Eb[ic.id]; if (!jc || ic.tipo !== "tubo" || jc.vertical || !ic.pDe || !ic.pPara || Math.abs(ic.pDe.y - ic.pPara.y) > xa * Ca(ic.pDe, ic.pPara) || Ca(ic.pDe, ic.pPara) < hc - v) return;
var kc = { x: (jc.p1.x + jc.p2.x) / 2, y: jc.p1.y, z: (jc.p1.z + jc.p2.z) / 2 }, lc = Pa(kb, kc, Ab);
if (Ab != null && Math.abs(jc.p1.y - Ab) > Bb && !(lc && lc.sobreTeto && jc.p1.y < Ab)) return;
if (lc && lc.ambiente && Ra.test(l(lc.ambiente.nome))) return;
Hb = { t: ic, g: jc, piso: lc };
});
}
function Jb(hc) {
yb.forEach(function (ic) {
var jc = Eb[ic.id]; if (Hb || !jc || ic.tipo !== "tubo" || !ic.pDe || !ic.pPara || ic.pDe.y - ic.pPara.y < hc - v || Math.abs(ic.pDe.x - ic.pPara.x) > v || Math.abs(ic.pDe.z - ic.pPara.z) > v) return;
var kc = Pa(kb, ic.pDe, Ab); if (!kc) return;
if (Ab != null && Math.abs(ic.pDe.y - Ab) > Bb && !(kc.sobreTeto && ic.pDe.y < Ab)) return;
if (kc.ambiente && Ra.test(l(kc.ambiente.nome))) return;
var lc = Math.max(ic.pPara.y, kc.y + w("baseAltura")); if (ic.pDe.y - lc < hc - v) return;
Hb = { t: ic, g: jc, piso: kc, de: ic.pDe, para: { x: ic.pDe.x, y: lc, z: ic.pDe.z } };
});
}
var Kb = w("folgaAcessorio") * 4 + g().ACESSORIO_PADRAO;
Ib(Gb); if (!Hb) Ib(Kb); if (!Hb) Jb(Kb);
var Lb = Hb ? j(Hb.t.vazao_ls, 0) * q / r : null;
function Mb(hc, ic) { if (!(hc.vazao_ls > 0) || hc.di_mm == null) return 1; var jc = rb.distribuida(hc.vazao_ls * ic, hc.di_mm / p, 1, hc.material, "pressurização"), kc = rb.distribuida(hc.vazao_ls, hc.di_mm / p, 1, hc.material, "pressurização"); return jc && kc && kc.J > 0 ? jc.J / kc.J : 1; }
function Nb(hc, ic) { return hc.reduce(function (jc, kc) { return jc + j(kc.perda_m, 0) * Mb(kc, ic); }, 0); }
var Ob = Hb ? Hb.g.dn : null, Pb = Hb ? Hb.g.material : null, Qb = ["te_saida_lateral", "te_saida_lateral", "joelho90", "registro_gaveta", "valvula_retencao", "registro_gaveta", "joelho90", "joelho90", "te_saida_lateral", "te_saida_lateral"];
function Rb(hc) {
if (!Hb) return 0; var ic = rb.di(Pb, Ob, "pressurização"); if (ic == null) return 0;
var jc = rb.distribuida(hc * r / q, ic, 0, Pb, "pressurização"); if (!jc) return 0;
return Qb.reduce(function (kc, lc) { var mc = rb.local(lc, Pb, Ob, jc.J, jc.v, "pressurização"); return kc + (mc ? mc.perda_m : 0); }, 0);
}
function Sb(hc) {
var ic = Lb > 0 ? hc / Lb : 1;
return wb.pontos.reduce(function (jc, kc, lc) {
var mc = nb.kpaParaM(kc.pmin_kpa, ob.rho) + kc.cota - tb + Nb(xb[lc], ic) + Rb(hc);
return Math.max(jc, mc);
}, -Infinity);
}
var Tb = j(gb && gb.opcoes && gb.opcoes.altitude_m, j(gb && gb.recalque && gb.recalque.altitude_m, null));
var Ub = e().consulta("bombas.npsh.margem", null, "valor"), Vb = Ub.ok ? j(Ub.valor, null) : j(gb && gb.opcoes && gb.opcoes.margemNpsh_m, null);
var Wb = e().consulta("bombas.minimo", null, "valor"), Xb = Wb.ok ? j(Wb.valor, 1) : 1;
var Yb = Hb ? (Hb.piso ? Hb.piso.y : (Ab != null ? Ab : null)) : null;
wb.entradas = { Q_m3h: Lb, trecho: Hb ? Hb.t.id : null, dn: Ob, material: Pb, NAmin: ub, NAmax: vb, Hsrc: tb, yPiso: Yb, origemPiso: Hb && Hb.piso ? Hb.piso.origem : (Ab != null ? "base do reservatório" : null),
HnecQd: Hb ? Sb(Lb) : null, perdasCaminho_m: Hb ? Nb(xb[0], 1) : null, perdasInstalacao_m: Hb ? Rb(Lb) : null, altitude_m: Tb, margemNpsh: Vb, fonteMargem: Ub.ok ? Ub.fonte : (Vb != null ? "premissa do RT (entrada.opcoes.margemNpsh_m)" : null),
nBombas: Xb, fonteBombas: Wb.ok ? Wb.fonte : null, temperatura_C: ob.T };
if (Tb == null) wb.decisoes.push("Altitude do local não informada: NPSH disponível ao nível do mar (otimista — informe entrada.opcoes.altitude_m).");
var Zb = Math.max.apply(null, wb.pontos.map(function (hc) { return hc.deficit_kpa; })), _b = nb.kpaParaM(Zb, ob.rho);
var $b = wb.pontos.map(function (hc) { return hc.famInst + " (" + hc.aparelho + ")"; }).join(", ");
var ac = { id: "a", titulo: "Elevar o reservatório", ops: [], custo: null, consequencia: "", resolve: false };
(function () {
if (!h() || !gb) return;
function hc(rc) {
var sc = k(gb); sc.modelo = gb.modelo; sc.alimentacao = sc.alimentacao || {};
sc.alimentacao.nivelAgua = ub + rc; sc.alimentacao.nivelAguaMax = vb + rc;
var tc = h().calcular(sc, e().contexto(), Db);
var uc = wb.pontos.every(function (vc) { var wc = i(tc.pontos).filter(function (xc) { return xc.famInst === vc.famInst; })[0]; return wc && wc.ok === true; });
return { ok: uc, r: tc };
}
var ic = w("elevacaoMaxima"), jc = 0, kc = w("elevacaoPasso");
if (!hc(ic).ok) { ac.consequencia = "não resolve nem com " + n(ic) + " m de elevação"; return; }
while (ic - jc > kc) { var lc = (ic + jc) / 2; if (hc(lc).ok) ic = lc; else jc = lc; }
var mc = Math.ceil(ic / kc) * kc, nc = hc(mc), oc = i(nc.r.pontos).reduce(function (rc, sc) { return Math.max(rc, j(sc.pressaoEstatica_kpa, 0)); }, 0);
ac.resolve = true; ac.elevacao_m = mc;
var pc = N("tubo|" + (sb.dn || Ob || "")); var qc = pc.pendente ? null : pc.preco * mc;
ac.custo = { total: qc, texto: (qc != null ? o(qc) + " de tubo a mais (SINAPI " + pc.codigo + ", " + m(mc) + " m)" : "tubo a mais " + m(mc) + " m") + " + estrutura de apoio do reservatório: PENDENTE (depende do projeto estrutural — a caixa cheia pesa sobre a nova torre/laje)" };
ac.consequencia = "subir o nível d'água mínimo " + m(mc) + " m (de " + m(ub) + " para " + m(ub + mc) + " m): torre/laje elevada para a caixa cheia; a pressão estática sobe " + m(mc) + " m em todos os pontos (maior estática " + n(oc) + " kPa); sem consumo de energia";
})();
wb.opcoes.push(ac);
var bc = { id: "b", titulo: "Aumentar o DN do trecho crítico", ops: [], custo: null, consequencia: "", resolve: false };
(function () {
if (!h() || !gb) return;
var hc = k(gb); hc.modelo = gb.modelo; hc.opcoes = hc.opcoes || {}; hc.opcoes.travados = [];
var ic = h().calcular(hc, e().contexto(), Db);
var jc = wb.pontos.every(function (oc) { var pc = i(ic.pontos).filter(function (qc) { return qc.famInst === oc.famInst; })[0]; return pc && pc.ok === true; });
var kc = wb.pontos.map(function (oc) { return nb.mParaKpa(tb - oc.cota, ob.rho) - oc.pmin_kpa; }), lc = kc.some(function (oc) { return oc < 0; });
if (!jc) { bc.consequencia = lc ? "não resolve: a carga ESTÁTICA (nível d'água − cota do ponto) já é menor que a pressão mínima — falta altura, não diâmetro" : "não resolve: mesmo com os maiores DN do material a perda não cai o bastante"; return; }
bc.resolve = true; bc.ops = i(ic.ops).filter(function (oc) { return oc.op === "instAlterar"; });
var mc = 0, nc = 0;
bc.ops.forEach(function (oc) { var pc = Eb[oc.id], qc = N("tubo_ramal|" + oc.dn), rc = pc ? N("tubo_ramal|" + pc.dn) : { pendente: true }; if (pc && !qc.pendente && !rc.pendente) mc += (qc.preco - rc.preco) * j(pc.comprimento, 0); else nc++; });
bc.custo = { total: mc, texto: o(mc) + " de diferença de tubo (SINAPI ramal de distribuição)" + (nc ? " + " + nc + " trecho(s) sem preço" : "") };
bc.consequencia = bc.ops.length + " trecho(s) com DN maior (" + bc.ops.map(function (oc) { return oc.id + " → DN " + oc.dn; }).join(", ") + "); nada elétrico";
})();
wb.opcoes.push(bc);
var cc = { id: "c", titulo: "Pressurizador (catálogo do fabricante)", ops: [], custo: null, consequencia: "", resolve: false };
var dc = { id: "d", titulo: "Sistema de pressurização predial (conjunto com tanque)", ops: [], custo: null, consequencia: "", resolve: false };
if (!Hb) {
cc.consequencia = "não há lugar para ele entre a caixa e o teto: precisa de um tubo com " + m(Kb) + " m livres (barrilete ou descida) junto à saída do reservatório, fora de banheiro, no caminho até " + $b;
dc.consequencia = cc.consequencia;
} else if (Yb == null) {
cc.consequencia = "sem piso conhecido sob o trecho " + Hb.t.id + " (ambiente do BIM ou base do reservatório): o pressurizador não tem onde apoiar"; dc.consequencia = cc.consequencia;
} else {
var ec = Nb(yb.slice(0, yb.indexOf(Hb.t) + 1), 1);
var fc = { Q_m3h: Lb, Hnec: Sb, NAmin: ub, NAmax: vb, altitude_m: Tb, temperatura_C: ob.T, margemNpsh: Vb,
yEixo: function (hc) { return Yb + w("baseAltura") + j(hc.conexoes.succao.y, 0) / p; },
hfSuc: function (hc) { var ic = Lb > 0 ? hc / Lb : 1; return ec * Math.pow(ic, 2) + Rb(hc) / 2; } };
fc.filtro = D;
var gc = ua(fc);
wb.comparativo = gc; wb.decisoes.push("Curva do sistema escalada pela vazão do trecho de inserção: perdas do caminho por J(Q)/J(Qd) de cada trecho e as da instalação pelas conexões (tês, joelhos, registros, retenção) no DN do trecho.");
function preencher(hc, ic, jc) {
var kc = gc.linhas.filter(function (uc) { return ic(uc.modelo); }), lc = kc.filter(function (uc) { return uc.aprovada; }).sort(va);
var mc = lc.filter(function (uc) { return B(uc.modelo); })[0];
if (!kc.length) { hc.consequencia = "nenhum " + jc + " no catálogo"; return; }
if (!mc && lc.length) { hc.consequencia = "atendem na curva mas não dá para modelar com a volumetria do produto: " + lc.map(function (uc) { return uc.nome + " (" + C(uc.modelo) + ")"; }).join(" · "); return; }
if (!mc) { hc.consequencia = "nenhum " + jc + " do catálogo atende Q = " + m(Lb) + " m³/h com H = " + m(Sb(Lb)) + " m: " + kc.map(function (uc) { return uc.nome + " (" + uc.motivos.join("; ") + ")"; }).join(" · "); return; }
var nc = Hb.para ? [[1, 0], [-1, 0], [0, 1], [0, -1]].reduce(function (uc, vc) { return uc.concat([{ l: 1, u: { x: vc[0], y: 0, z: vc[1] } }, { l: -1, u: { x: vc[0], y: 0, z: vc[1] } }]); }, []) : [{ l: 1 }, { l: -1 }], oc = null, pc = null;
for (var qc = 0; qc < nc.length && !oc; qc++) {
var rc = w("folgaAcessorio"); if (Hb.para) rc = Math.max(rc, Ca(Hb.de, Hb.para) - 3 * w("folgaAcessorio") - g().ACESSORIO_PADRAO);
var sc = Ka({ R: Db, trecho: Hb.t.id, de: Hb.t.pDe, para: Hb.para || Hb.t.pPara, u: nc[qc].u, s1: rc, modelo: mc.modelo, n: Xb, lado: nc[qc].l, yPiso: Yb, Q_m3h: Lb, pref: "pz1", selecao: Za(wb, gc, mc, [ac, bc]) });
if (sc.ok && !Ya(kb, sc.geometria) && !Xa(kb, lb, sc.geometria)) { oc = sc; pc = nc[qc].l; }
else if (sc.ok && !oc && qc === nc.length - 1) { oc = sc; oc.avisos.push("as duas laterais da linha têm parede/equipamento na faixa de manutenção (" + m(w("acessoManutencao")) + " m): conferir o acesso"); }
else if (!sc.ok && qc === nc.length - 1 && !oc) hc.consequencia = sc.motivo;
}
if (!oc) return;
hc.resolve = true; hc.ops = oc.ops; hc.pecas = oc.pecas; hc.escolha = mc; hc.instalacao = oc;
hc.itens = Va(mc.modelo, Xb, oc.dnSuccao);
hc.custo = Sa(hc.itens);
var tc = mc.modelo.eletrica || {};
hc.consequencia = Xb + " × " + mc.nome + " (" + (Xb > 1 ? "1 + " + (Xb - 1) + " reserva, NBR 5626:2020 6.5.11.2" : "1") + "), ponto de operação " + m(mc.Qop) + " m³/h × " + m(mc.Hop) + " m; ponto de força " + i(tc.tensao_V).join("/") + " V" +
(tc.potencia_W ? ", " + tc.potencia_W + " W" : (tc.potencia_cv ? ", " + tc.potencia_cv + " cv" : "")) + " (circuito/DR: projeto elétrico); consumo de energia e manutenção; by-pass mantém a gravidade na falta de energia";
wb.escolha = wb.escolha || mc;
}
preencher(cc, function (hc) { return hc.tipo !== "booster_predial" && hc.uso !== "predial"; }, "pressurizador residencial");
preencher(dc, function (hc) { return hc.tipo === "booster_predial"; }, "conjunto predial");
if (cc.resolve && dc.resolve) dc.consequencia = "também atende, mas o pressurizador residencial (c) basta para " + m(Lb) + " m³/h — o conjunto predial é para a vazão do prédio inteiro. " + dc.consequencia;
}
wb.opcoes.push(cc); wb.opcoes.push(dc);
wb.opcoes.forEach(function (hc) { hc.texto = "(" + hc.id + ") " + hc.titulo + (hc.resolve ? "" : " — não resolve") + (hc.custo ? " · custo: " + hc.custo.texto : ""); });
mb.casos.push(wb);
i(fb.avisos).forEach(function (hc) {
if (hc.sistema !== "agua_fria" || !/^pressão insuficiente em /.test(l(hc.texto))) return;
if (!wb.pontos.some(function (ic) { return l(hc.texto).indexOf(ic.famInst) >= 0; })) return;
hc.corrigir = hc.corrigir || {};
hc.corrigir.texto = (hc.corrigir.texto ? hc.corrigir.texto + " — " : "") + "ver as opções (a)–(d) com custo e consequência";
hc.corrigir.opcoes = wb.opcoes.map(function (ic) { return { id: ic.id, titulo: ic.titulo, texto: ic.texto, consequencia: ic.consequencia, custo: ic.custo ? ic.custo.texto : null, ops: ic.ops || [], pecas: ic.pecas || [], resolve: ic.resolve,
modelo: ic.escolha ? ic.escolha.nome : null, n: ic.escolha ? Xb : null, elevacao_m: ic.elevacao_m != null ? ic.elevacao_m : null }; });
});
fb.pressurizacao = mb;
return mb;
}
function Xa(fb, gb, hb) {
if (!hb || typeof gb !== "function") return false;
var ib = hb.caixa.a, jb = hb.caixa.b, kb = [Math.min(ib.x, jb.x), Math.min(ib.y, jb.y), Math.min(ib.z, jb.z), Math.max(ib.x, jb.x), Math.max(ib.y, jb.y), Math.max(ib.z, jb.z)];
return i(fb && fb.familias).some(function (lb) {
var mb = null; try { mb = gb(lb.famId, lb.tipoId, lb.inst || {}); } catch (sb) { mb = null; }
var nb = mb && (mb.caixaObstaculo || mb.caixa); if (!nb || !isFinite(nb.x0) || !isFinite(nb.x1)) return false;
var ob = Math.cos(j(lb.rotY, 0)), pb = Math.sin(j(lb.rotY, 0)), qb = [], rb = [];
[[nb.x0, nb.z0], [nb.x1, nb.z0], [nb.x0, nb.z1], [nb.x1, nb.z1]].forEach(function (sb) { qb.push(j(lb.x, 0) + sb[0] * ob + sb[1] * pb); rb.push(j(lb.z, 0) - sb[0] * pb + sb[1] * ob); });
return Math.max.apply(null, qb) > kb[0] + v && Math.min.apply(null, qb) < kb[3] - v && Math.max.apply(null, rb) > kb[2] + v && Math.min.apply(null, rb) < kb[5] - v && j(lb.y, 0) + nb.y1 > kb[1] + v && j(lb.y, 0) + nb.y0 < kb[4] - v;
});
}
function Ya(fb, gb) {
if (!gb) return false;
var hb = gb.caixa.a, ib = gb.caixa.b, jb = w("acessoManutencao") / 2;
var kb = Math.min(hb.x, ib.x) - jb, lb = Math.max(hb.x, ib.x) + jb, mb = Math.min(hb.z, ib.z) - jb, nb = Math.max(hb.z, ib.z) + jb;
return i(fb && fb.caixas).some(function (ob) {
if (!ob || ob.tipo !== "parede") return false;
var pb = Math.cos(j(ob.rotY, 0)), qb = Math.sin(j(ob.rotY, 0)), rb = j(ob.comprimento, 0) / 2, sb = j(ob.cy, 0) - j(ob.altura, 0) / 2, tb = j(ob.cy, 0) + j(ob.altura, 0) / 2;
if (tb < Math.min(hb.y, ib.y) || sb > Math.max(hb.y, ib.y)) return false;
var ub = { x: ob.cx - rb * pb, z: ob.cz + rb * qb }, vb = { x: ob.cx + rb * pb, z: ob.cz - rb * qb };
for (var wb = 0; wb <= 10; wb++) { var xb = ub.x + (vb.x - ub.x) * wb / 10, yb = ub.z + (vb.z - ub.z) * wb / 10; if (xb >= kb && xb <= lb && yb >= mb && yb <= nb) return true; }
return false;
});
}
function Za(fb, gb, hb, ib) {
return { data: new Date().toISOString().slice(0, 10), pontos: k(fb.pontos), entradas: k(fb.entradas), decisoes: fb.decisoes.slice(),
opcoes: i(ib).map(function (jb) { return { id: jb.id, titulo: jb.titulo, resolve: jb.resolve, custo: jb.custo ? { texto: jb.custo.texto } : null, consequencia: jb.consequencia }; }),
linhas: gb.linhas.map(function (jb) { return { id: jb.id, nome: jb.nome, tipo: jb.tipo, Qop: jb.Qop, Hop: jb.Hop, npshd: jb.npshd, npshr: jb.npshr, aprovada: jb.aprovada, pendente: jb.pendente, motivos: jb.motivos.slice(), fonte: jb.fonte }; }),
escolha: { id: hb.id, nome: hb.nome, Qop: hb.Qop, Hop: hb.Hop, fonte: hb.fonte, verifs: k(hb.verifs) } };
}
function _a(fb, gb, hb) {
var ib = {}; i(hb && hb.familias).forEach(function (jb) { ib[jb.id] = jb; });
i(gb.bombas).forEach(function (jb) {
var kb = E(jb.famId); if (!kb) return;
var lb = ib[jb.famInst], mb = lb && lb.inst && lb.inst.pzSel && typeof lb.inst.pzSel === "object" ? lb.inst.pzSel : null;
fb.instalados.push({ famInst: jb.famInst, modelo: kb, nome: kb.fabricante + " " + kb.modelo, Q_m3h: jb.Q_m3h, H_m: jb.H_m, reserva: !!jb.reserva, status: jb.status, passos: jb.passos || [], fonte: G(kb, kb.curva && kb.curva.fonte), selecao: mb });
});
}
function $a(fb) {
var gb = fb && fb.pressurizacao; if (!gb) return null;
var hb = [], ib = i(gb.casos).slice();
i(gb.instalados).forEach(function (jb) {
var kb = jb.selecao; if (!kb || jb.reserva) return;
var lb = z(kb.escolha && kb.escolha.id) || jb.modelo;
ib.push({ retrato: true, data: kb.data, pontos: i(kb.pontos), entradas: kb.entradas || {}, decisoes: i(kb.decisoes),
opcoes: i(kb.opcoes).concat([{ id: "c", titulo: "Pressurizador (catálogo do fabricante)", resolve: true, custo: { texto: Sa(Va(lb, j(kb.entradas && kb.entradas.nBombas, 1))).texto }, consequencia: "modelado: " + jb.nome, itens: Va(lb, j(kb.entradas && kb.entradas.nBombas, 1)) }]),
comparativo: { linhas: i(kb.linhas).map(function (mb) { var nb = k(mb); nb.modelo = z(mb.id) || {}; nb.verifs = []; return nb; }) },
escolha: { nome: kb.escolha.nome, Qop: kb.escolha.Qop, Hop: kb.escolha.Hop, fonte: kb.escolha.fonte, verifs: i(kb.escolha.verifs), modelo: lb } });
});
ib.forEach(function (jb, kb) {
var lb = jb.entradas || {};
var mb = { titulo: "Pressurização da água fria" + (ib.length > 1 ? " — caso " + (kb + 1) : "") + (jb.retrato ? " — seleção feita em " + l(jb.data) + " (antes de modelar)" : ""), paragrafos: [], tabelas: [] };
mb.tabelas.push({ titulo: "Pontos sem pressão (antes da correção)", cab: ["Ponto", "Aparelho", "Cota (m)", "Pressão (kPa)", "Mínima (kPa)", "Falta (kPa)"],
linhas: jb.pontos.map(function (rb) { return [rb.famInst, rb.aparelho, m(rb.cota), n(rb.p_kpa), n(rb.pmin_kpa), n(rb.deficit_kpa)]; }) });
mb.tabelas.push({ titulo: "Dados de entrada", cab: ["Grandeza", "Valor", "Origem"], linhas: [
["Vazão de projeto no trecho de inserção", m(lb.Q_m3h) + " m³/h", "HidAF (método da vazão de projeto) no trecho " + l(lb.trecho)],
["Altura necessária na vazão de projeto", m(lb.HnecQd) + " m", "pressão mínima do ponto − (nível d'água − cota) + perdas"],
["Perdas no caminho até o ponto crítico", m(lb.perdasCaminho_m) + " m", "HidAF, trecho a trecho"],
["Perdas da instalação do conjunto", m(lb.perdasInstalacao_m) + " m", "comprimentos equivalentes (HidNormas)" + (lb.dn == null ? "" : " no DN " + l(lb.dn))],
["Nível d'água mínimo / máximo", m(lb.NAmin) + " / " + m(lb.NAmax) + " m", "alimentação do HidAF"],
["Piso do conjunto", m(lb.yPiso) + " m", l(lb.origemPiso)],
["Altitude", lb.altitude_m == null ? "não informada (nível do mar)" : n(lb.altitude_m) + " m", "entrada"],
["Margem de NPSH", lb.margemNpsh == null ? "pendente" : m(lb.margemNpsh) + " m", l(lb.fonteMargem) || "bombas.npsh.margem (HidNormas)"],
["Bombas independentes", String(lb.nBombas), lb.fonteBombas ? (lb.fonteBombas.norma || "") + " " + (lb.fonteBombas.tabela || "") : "—"]].filter(function (rb) { return !/^—/.test(rb[1]); }) });
if (jb.comparativo) mb.tabelas.push({ titulo: "Seleção na curva — todos os candidatos", cab: ["Modelo", "Tipo", "Q op (m³/h)", "H op (m)", "NPSHd/NPSHr (m)", "Situação", "Fonte"],
linhas: jb.comparativo.linhas.map(function (rb) { return [rb.nome, rb.tipo, m(rb.Qop), m(rb.Hop), m(rb.npshd) + " / " + (rb.npshr == null ? "—" : m(rb.npshr)), (rb.aprovada ? (rb.pendente ? "atende (com pendência)" : "atende") : "não atende: " + i(rb.motivos).join("; ")) + (!rb.modelo || !rb.modelo.id || B(rb.modelo) ? "" : " · não modelável: " + C(rb.modelo)), rb.fonte]; }) });
var nb = i(c().semCurva);
if (nb.length) mb.paragrafos.push("Fora da seleção (a ficha só traz a curva em gráfico — ponto de gráfico não vira dado): " + nb.map(function (rb) { return rb.fabricante + " " + rb.modelo; }).join(", ") + ".");
mb.tabelas.push({ titulo: "Opções de correção", cab: ["Opção", "Resolve", "Custo estimado", "Consequência"], linhas: jb.opcoes.map(function (rb) { return ["(" + rb.id + ") " + rb.titulo, rb.resolve ? "sim" : "não", rb.custo ? rb.custo.texto : "—", rb.consequencia]; }) });
if (jb.escolha) {
var ob = jb.escolha, pb = ob.modelo;
mb.paragrafos.push("Escolhido: " + ob.nome + " — ponto de operação Q = " + m(ob.Qop) + " m³/h, H = " + m(ob.Hop) + " m (curva: " + ob.fonte + "). " + ob.verifs.map(function (rb) { return rb.nome + ": " + rb.texto + (rb.ok === false ? " ✗" : (rb.ok === null ? " (pendente)" : " ✓")); }).join(" · "));
var qb = jb.opcoes.filter(function (rb) { return rb.id === "c" && rb.resolve; })[0] || jb.opcoes.filter(function (rb) { return rb.id === "d" && rb.resolve; })[0];
if (qb) mb.tabelas.push({ titulo: "Especificação da instalação e quantitativo do conjunto", cab: ["Item", "Qtd", "Código SINAPI", "Preço unit.", "Observação"],
linhas: qb.itens.map(function (rb) { return [rb.descricao, String(rb.qtd), rb.codigo || (rb.mercado ? "ref. de mercado" : "pendente"), rb.preco != null ? o(rb.preco) : "—", rb.motivo || (rb.sinapiDescricao || "")]; }) });
mb.paragrafos.push(["pz.local", "pz.afogado", "pz.bypass", "pz.reserva", "pz.uniao", "pz.retencao", "pz.base", "pz.dreno", "pz.eletrica", "pz.flexivel", "pz.tanque"].map(x).join(" "));
if (pb.eletrica) mb.paragrafos.push("Elétrica (pendência do projeto elétrico): " + i(pb.eletrica.tensao_V).join(" ou ") + " V, " + (pb.eletrica.potencia_W ? pb.eletrica.potencia_W + " W, " : "") + pb.eletrica.potencia_cv + " cv" + (pb.eletrica.corrente_A ? ", " + Object.keys(pb.eletrica.corrente_A).map(function (rb) { return rb + " V: " + pb.eletrica.corrente_A[rb] + " A"; }).join("; ") : "") + " — " + G(pb, pb.eletrica.fonte) + ".");
}
jb.decisoes.forEach(function (rb) { mb.paragrafos.push(rb); });
hb.push(mb);
});
if (gb.instalados.length) {
hb.push({ titulo: "Pressurizadores na rede — verificação final", paragrafos: ["A rede de água fria foi recalculada com o ganho de cada bomba tirado da curva na vazão do trecho (HidAF)."], tabelas: [
{ titulo: "Ponto de operação na rede", cab: ["Equipamento", "Modelo", "Q (m³/h)", "H (m)", "Situação"], linhas: gb.instalados.map(function (jb) { return [jb.famInst, jb.nome, m(jb.Q_m3h), m(jb.H_m), jb.reserva ? "reserva (registro fechado)" : l(jb.status)]; }) }] });
}
return { secoes: hb };
}
function ab(fb) { return i(fb && fb.estado && fb.estado.familias).some(function (gb) { return !!E(gb.famId) && /-u0-bomba$/.test(l(gb.id)); }); }
var bb = { larg: 0.55, topo: 0.16, barr: 0.24, base: 0.74, ramo0: 0.18, r: 3.2, tick: 2.2, leque: 6, alt: 14, voluta: 5, motorW: 16, motorH: 9, sobe: 12, baseW: 32, baseH: 3, ralo: 8, entre: 1.6, passoV: 30,
grafX: 0.62, grafY: 0.5, grafW: 0.33, grafH: 0.34, ptR: 1.4, posUn: 0.15, posRt: 0.45, posRg: 0.72 };
function cb(fb) {
var gb = fb.D, hb = fb.geo.area, ib = gb.E.T, jb = ib.minimo, kb = fb.modelo && fb.modelo.estado;
fb.AP.tituloVista(gb, hb.x + 4, hb.y + 2, fb.titulo, "ESQUEMÁTICO - SEM ESCALA");
var lb = i(kb && kb.familias).filter(function (Wb) { return !!E(Wb.famId) && /-u\d+-bomba$/.test(l(Wb.id)); });
if (!lb.length) { gb.texto(hb.x + bb.leque, hb.y + hb.h * bb.topo, "Sem pressurizador no modelo.", ib.nota, {}); return { escala: "SEM ESCALA" }; }
var mb = E(lb[0].famId), nb = lb.length, ob = fb.r && fb.r.sistemas && fb.r.sistemas.agua_fria, pb = i(ob && ob.bombas).filter(function (Wb) { return !Wb.reserva; })[0];
var qb = hb.x + bb.ralo, rb = hb.x + hb.w * bb.larg, sb = hb.y + hb.h * bb.barr, tb = hb.y + hb.h * bb.base, ub = bb.r, vb = bb.tick;
function wb(Wb, Xb, Yb) { gb.poli([[Wb - ub, Xb - ub], [Wb + ub, Xb + ub], [Wb + ub, Xb - ub], [Wb - ub, Xb + ub]], "HID-SIMBOLO", true); if (Yb) gb.texto(Wb + ub + 1, Xb - ub - 1, "NF", jb, {}); }
function xb(Wb, Xb, Yb) { if (Yb) { gb.linha(Wb - bb.entre, Xb - vb, Wb + bb.entre, Xb - vb, "HID-SIMBOLO"); gb.linha(Wb - bb.entre, Xb + vb, Wb + bb.entre, Xb + vb, "HID-SIMBOLO"); } else { gb.linha(Wb - vb, Xb - bb.entre, Wb - vb, Xb + bb.entre, "HID-SIMBOLO"); gb.linha(Wb + vb, Xb - bb.entre, Wb + vb, Xb + bb.entre, "HID-SIMBOLO"); } }
function yb(Wb, Xb) { gb.poli([[Wb - ub, Xb + ub], [Wb + ub, Xb + ub], [Wb, Xb - ub]], "HID-SIMBOLO", true); }
gb.linha(qb, sb, rb, sb, "HID-AF-TUBO");
gb.texto(qb, sb - ub - 2, "DO RESERVATÓRIO", jb, {}); gb.texto(rb, sb - ub - 2, "AOS PONTOS", jb, { al: "D" });
var zb = qb + (rb - qb) * bb.ramo0, Ab = rb - (rb - qb) * bb.ramo0;
wb((zb + Ab) / 2, sb, true); gb.texto((zb + Ab) / 2, sb - ub * 3, "BY-PASS (registro normalmente fechado)", jb, { al: "C" });
for (var Bb = 0; Bb < nb; Bb++) {
var Cb = zb + Bb * bb.leque, Db = Ab - Bb * bb.leque, Eb = tb - bb.alt - Bb * bb.passoV, Fb = (Cb + Db) / 2, Gb = Eb - bb.sobe;
gb.linha(Cb, sb, Cb, Eb, "HID-AF-TUBO"); gb.linha(Cb, Eb, Fb - bb.voluta * 2, Eb, "HID-AF-TUBO");
wb(Cb, (sb + Eb) / 2, Bb > 0); xb(Fb - bb.voluta * 3, Eb, false);
gb.circ(Fb - bb.voluta, Eb, bb.voluta, "HID-SIMBOLO"); gb.ret(Fb, Eb - bb.motorH / 2, bb.motorW, bb.motorH, "HID-SIMBOLO");
gb.linha(Fb - bb.voluta, Eb - bb.voluta, Fb - bb.voluta, Gb, "HID-AF-TUBO"); gb.linha(Fb - bb.voluta, Gb, Db, Gb, "HID-AF-TUBO"); gb.linha(Db, Gb, Db, sb, "HID-AF-TUBO");
xb(Db, Gb + (sb - Gb) * bb.posUn, true); yb(Db, Gb + (sb - Gb) * bb.posRt); wb(Db, Gb + (sb - Gb) * bb.posRg, false);
gb.ret(Fb - bb.baseW / 2, Eb + bb.motorH / 2, bb.baseW, bb.baseH, "HID-CONTEXTO");
gb.texto(Fb, Eb + bb.motorH / 2 + bb.baseH + jb * bb.entre, (Bb ? "RESERVA" : "OPERAÇÃO") + " - " + mb.modelo, jb, { al: "C" });
}
gb.linha(qb, tb, rb, tb, "HID-TITULO");
gb.circ(rb - bb.ralo, tb - bb.entre, bb.entre, "HID-SIMBOLO"); gb.texto(rb - bb.ralo, tb + jb * bb.entre * 2, "RALO (DRENO)", jb, { al: "C" });
var Hb = mb.eletrica || {}, Ib = tb + jb * bb.entre * 4;
["PF: ponto de força " + i(Hb.tensao_V).join("/") + " V" + (Hb.potencia_W ? ", " + Hb.potencia_W + " W" : "") + " - circuito e DR no projeto elétrico",
"RG: registro de gaveta bruto na entrada e na saída de cada bomba", "União roscável nos dois bocais (desmontar sem cortar tubo)",
"Retenção vertical na saída de cada bomba; by-pass mantém a gravidade na manutenção", "Sucção afogada, na cota do barrilete (nunca acima do nível d'água)"]
.forEach(function (Wb, Xb) { gb.texto(qb, Ib + Xb * jb * bb.entre, Wb, jb, {}); });
var Jb = hb.x + hb.w * bb.grafX, Kb = hb.y + hb.h * bb.topo, Lb = hb.w * (1 - bb.grafX) - bb.ralo, Mb = 0;
[mb.fabricante + " " + mb.modelo + " (" + l(mb.tipo) + ") - " + nb + " un (" + (nb > 1 ? "1 + " + (nb - 1) + " reserva" : "1") + ")",
"Curva: " + G(mb, mb.curva && mb.curva.fonte), "Cotas: " + G(mb, mb.dimensoes && mb.dimensoes.fonte),
"Bocais: sucção " + l(mb.conexoes.succao.rosca) + " / recalque " + l(mb.conexoes.recalque.rosca),
"Elétrica: " + i(Hb.tensao_V).join(" ou ") + " V" + (Hb.potencia_cv != null ? ", " + Hb.potencia_cv + " cv" : "") + (Hb.potencia_W ? ", " + Hb.potencia_W + " W" : ""),
pb ? "Ponto de operação na rede: Q = " + m(pb.Q_m3h) + " m³/h, H = " + m(pb.H_m) + " m" : "Ponto de operação: dimensionar a rede"]
.forEach(function (Wb) { fb.AP.quebrar(Wb, jb, Lb).forEach(function (Xb) { gb.texto(Jb, Kb + Mb * jb * bb.entre, Xb, jb, {}); Mb++; }); });
var Nb = H(mb), Ob = Math.max.apply(null, Nb.map(function (Wb) { return Wb.Q; })) || 1, Pb = Math.max.apply(null, Nb.map(function (Wb) { return Wb.H; })) || 1;
var Qb = Jb, Rb = hb.y + hb.h * (bb.grafY + bb.grafH), Sb = hb.w * bb.grafW, Tb = hb.h * bb.grafH;
gb.linha(Qb, Rb, Qb + Sb, Rb, "HID-TITULO"); gb.linha(Qb, Rb, Qb, Rb - Tb, "HID-TITULO");
gb.texto(Qb + Sb, Rb + jb * bb.entre * 2, "Q (m³/h) - máx. " + m(Ob), jb, { al: "D" }); gb.texto(Qb, Rb - Tb - jb, "H (mca) - máx. " + m(Pb) + " - curva do catálogo", jb, {});
gb.poli(Nb.map(function (Wb) { return [Qb + Wb.Q / Ob * Sb, Rb - Wb.H / Pb * Tb]; }), "HID-AF-TUBO", false);
if (pb && pb.Q_m3h != null && pb.H_m != null) {
var Ub = Qb + Math.min(pb.Q_m3h, Ob) / Ob * Sb, Vb = Rb - Math.min(pb.H_m, Pb) / Pb * Tb;
gb.ponto(Ub, Vb, bb.ptR, "#c00000"); gb.texto(Ub + bb.r, Vb + bb.r * 2, "ponto de operação", jb, { cor: "#c00000" });
}
return { escala: "SEM ESCALA" };
}
function db() {
return y().filter(function (fb) { return fb.tipo === "centrifuga"; }).map(function (fb) {
return { id: fb.id, nome: fb.fabricante + " " + fb.modelo, fabricante: fb.fabricante, potencia_cv: j(fb.eletrica && fb.eletrica.potencia_cv, null), fonte: G(fb, fb.curva && fb.curva.fonte),
curva: H(fb).map(function (gb) { return { q_m3h: gb.Q, h_m: gb.H }; }),
npshr: i(fb.npshr && fb.npshr.pontos).map(function (gb) { return { q_m3h: Number(gb.Q), npshr_m: Number(gb.H) }; }) };
});
}
var eb = { VERSAO: 1, bombasRecalque: db, temNoModelo: ab, folhaPrancha: cb, modelos: y, modelo: z, famIdDe: A, modeloDoFam: E, altura: J, alturaMax: K, npshr: M,
familias: na, familia: oa, equipamento: pa, fechado: ra, travado: ya, ganho: sa, ganhoMax: ta,
rotavel: B, leqExtra: Ga, selecionar: ua, instalacao: Ka, diagnosticar: Wa, memorial: $a, itensConjunto: Va, fonteTxt: G, dnDaPol: F,
_int: { pontosCurva: H, colide: Ya, RE_FECHADO: qa } };
a.HidPressao = eb;
if (typeof module !== "undefined" && module.exports) module.exports = eb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
