/*RA:474d515d97ec66d032ace5c5d4195215:e905a4d6d3181ea8c82274cc2eac021a*/
(function (a) {
"use strict";
function b(q, r) { if (a[q]) return a[q]; if (typeof require === "function") { try { return require(r); } catch (s) { } } return null; }
var c = b("MadEngPranchas", "./madengpranchas.js");
var d = b("MadPranchas", "./madpranchas.js"), e = d && d._i;
var f = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
function g(q) { return Array.isArray(q) ? q : []; }
function h(q) { return String(q == null ? "" : q).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(q) { return String(Math.round(q * 100) / 100); }
var j = { etapa: "#00406A", montado: "#b8c0c8", fita: "#3F7818", fundo: "#ffffff" };
function k(q, r) {
var s = q * Math.PI / 180, t = r * Math.PI / 180, u = Math.cos(s), v = Math.sin(s), w = Math.cos(t), x = Math.sin(t);
return function (y) { var z = y[0] * u - y[1] * v, A = y[0] * v + y[1] * u; return [z, -(y[2] * w + A * x), A * w - y[2] * x]; };
}
function l(q) {
if (q.perfil) { var r = []; [-1, 1].forEach(function (s) { q.perfil.forEach(function (t) { r.push([q.p0[0] + s * q.b / 2, t[0], t[1]]); }); }); return r; }
return e.caixaPeca(q).cantos;
}
function m(q, r, s) { return { id: "BA", p0: [q.p0[0], q.p0[1], q.p0[2] - s], p1: [q.p0[0], q.p0[1], q.p0[2]], dl: [1, 0, 0], ext: [s, r, r], b: r, h: r }; }
function n(q) {
var r = [], s = q.guardaCorpo, t = [];
Object.keys(q.decks || {}).forEach(function (u) { var v = q.decks[u], w = v.estabilidade; t.push(u + ": " + (v.contraventamento ? "pilares engastados e CONTRAVENTADOS EM X entre pilares nas duas direções (" + v.contraventamento.nDiag + " " + (v.contraventamento.tipo === "tirante" ? "tirantes inox com esticador" : "diagonais de MLC, chapa interna de aço e pinos") + "): montar o X antes de carregar o deck" : w.tipo === "pedestais" ? "apoios em pedestais de concreto (fundação): a horizontal é resistida pelos pedestais, pelo apoio em U de inox com 2 parafusos passantes na viga" : w.maosFrancesas ? "mãos-francesas DUPLAS (2 peças por lado) nos dois sentidos de cada pilarete, com " + (v.maoFrancesa ? v.maoFrancesa.parafusosPorPonta : 2) + " parafusos passantes Ø" + (v.maoFrancesa && v.maoFrancesa.dParafuso ? Math.round(v.maoFrancesa.dParafuso * 1000) : 12) + " por ponta" : w.engastado ? "bases engastadas (pilares em balanço; não escorar o deck na obra sem o RT)" : w.amarrado ? "deck amarrado à edificação" : "SEM estabilidade definida: não montar")); });
if (t.length) r.push("Estabilidade lateral (calculada): " + t.join("; ") + ". Não retirar nenhuma mão-francesa, diagonal ou tirante nem deixar pilar sem travamento durante a montagem.");
if (s) r.push("Guarda-corpo: cada montante leva 2 parafusos passantes em prumo (z = " + Math.round(s.fixacao.z * 100) + " cm) e, " + (s.fixacao.lado === "3d" ? "arruela 3d" : "do lado oposto da viga de borda, uma chapa de apoio " + Math.round(s.fixacao.lado * 1000) + " x " + Math.round(s.fixacao.lado * 1000) + " x 8 mm") + "; entre os barrotes, na linha de cada montante, o bloqueio com " + s.fixacao.bloqueio.n + " parafusos de rosca total. Sem a chapa de apoio a fixação NÃO resiste (a arruela comum 3d reprova): conferir uma a uma antes de liberar o uso.");
r.push("Guarda-corpo: altura mínima de 1,10 m e vão livre das réguas de até 11 cm (NBR 14718, 4.4.1.1 e 4.4.2.1); a norma pede ensaio de protótipo (4.5.1): o cálculo não substitui o ensaio do conjunto.");
return r;
}
function o(q, r) {
var s = ((r && r.preliminar) ? "PRELIMINAR — NÃO ATENDE — " : "") + f;
r = r || {};
if (!c || !e) return { ok: false, html: "", avisos: ["js/madengpranchas.js não carregou."] };
if (!q || !q.fonte || !g(q.fonte.pecas).length || !q.ligacoes) return { ok: false, html: "", etapas: [], paginas: 0, avisos: ["Resultado sem fonte de peças: sem manual."] };
var t = c.desenhaveis(q.fonte.pecas), u = c.marcar(t), v = function (ea) { return t.filter(function (fa) { return ea.test(fa.id); }); };
var w = q.ligacoes, x = [], y = v(/^P\d/).map(function (ea) { return m(ea, (w.placaBase && w.placaBase.dimensoes_mm[0] || 400) / 1000, (w.placaBase && w.placaBase.espessura_mm || 25) / 1000); });
function z(ea) { var fa = {}; v(ea).forEach(function (ga) { var ha = ga.marca || (/-MU\d/.test(ga.id) ? "mureta da fundação (outra empresa)" : ga.id); fa[ha] = (fa[ha] || 0) + ga.qtd; }); return Object.keys(fa).sort().map(function (ga) { return fa[ga] + " × " + ga; }).join(", "); }
var A = v(/^P\d/), B = v(/^V\d/), C = v(/^T\d/), D = v(/^(VG|TR|PD)/), E = v(/^(BL|ES\d)/), F = v(/^FX\d/), G = t.filter(function (ea) { return /^(DS-|DI-|ESC-)/.test(ea.id); });
var H = [
{ id: "bases", titulo: "Bases e chumbadores", pecas: y, qtd: y.length + " placas de base BA-01", frases: ["Confira os chumbadores e o nível das " + y.length + " placas antes de chegar qualquer peça: a fundação é de outra empresa.", "Cada base leva placa " + (w.placaBase ? w.placaBase.dimensoes_mm.join("x") + "x" + w.placaBase.espessura_mm : "") + " mm e " + (w.placaBase ? w.placaBase.chumbadores.total : "") + " chumbadores inox M20.", "A madeira não toca o concreto: o pé do pilar fica elevado sobre a placa (detalhe LG01, folha E06A).", "Atenção: o embutimento do chumbador é definido pela fundação."] },
{ id: "pilares", titulo: "Pilares PL", pecas: A, qtd: z(/^P\d/), frases: ["Posicione os " + A.length + " pilares nas placas, prumo nos dois planos, antes de apertar.", "A chapa em cruz da base entra nas fendas de 18 mm do pilar; fixe com os " + (w.base ? 2 * w.base.n : "") + " pinos inox Ø" + (w.base && w.base.d ? Math.round(w.base.d * 1000) : 16) + " e feche com os tampões de madeira.", "Escore cada pilar com travamento provisório até a V estar montada.", "Atenção: engastado na base, o pilar não aceita carga lateral sem escora."] },
{ id: "vigas", titulo: "Vigas V (altura variável)", pecas: B, qtd: z(/^V\d/), frases: ["Içar cada viga V (peso próprio acima de " + i(B.length ? B[0].vol * 5 : 0) + " kN) pelos pontos de içamento, ponta A (beiral) voltada para a frente.", "A V apoia no topo do pilar; a chapa em T com forquilha abraça a face de baixo da V e trava a torção (LG02).", "Fixe com os pinos Ø16 e os " + (w.reforcoV ? w.reforcoV.parafusos : "") + " parafusos WT-T 8,2×300 de reforço sobre cada pilar (LG11).", "Atenção: confira a marca e o sentido das pontas A e B antes de içar."] },
{ id: "vergas", titulo: "Vergas, travessas e pendurais", pecas: D, qtd: z(/^(VG|TR|PD)/), frases: ["Monte as " + v(/^VG/).length + " vergas entre os pilares, na face lateral da V, com a chapa em T de inox (LG03).", "Os pinos Ø12 vão na fenda da verga e os " + (w.verga ? w.verga.parafusosNaV : "") + " parafusos Ø16 na V, com arruela.", "Travessas e pendurais só depois das terças vizinhas.", "Atenção: parafuso Ø16 em corte simples — não troque por prego."] },
{ id: "tercas", titulo: "Terças TL", pecas: C, qtd: z(/^T\d/), frases: ["Apoie cada uma das " + C.length + " terças contínuas sobre as duas V, respeitando o espaçamento do projeto.", "Fixe cada apoio com " + (w.tercaV ? w.tercaV.porApoio : "") + " parafusos SFS WT-T 8,2×300 cruzados a 45 gr (LG06).", "Os balanços laterais ficam livres até os travamentos.", "Atenção: parafuso inclinado a 45 gr, com o comprimento efetivo de cada lado."] },
{ id: "travamentos", titulo: "Travamentos: bloqueadores e escoras", pecas: E, qtd: z(/^(BL|ES\d)/), frases: ["Coloque os bloqueadores BQ entre as terças: travam a borda de baixo na sucção do vento.", "Cada ponta leva " + (w.bloqueador ? w.bloqueador.parafusosPorPonta : "") + " parafusos WT-T 8,2×190 atravessando a terça (LG03).", "As escoras ES vão da terça à borda de baixo da V, com duas chapas inox e " + (w.escora ? w.escora.parafusosPorPonta : "") + " parafusos Ø16 por ponta (LG10).", "Atenção: o contraventamento só vale com todos os bloqueadores e escoras fixados."] },
{ id: "fita", titulo: "Fita de contraventamento em X", pecas: F, qtd: F.length + " trechos (TI-01)", frases: ["Estenda a fita metálica perfurada 60×2,0 mm em X sobre as terças, sob o lambri.", "Cada ponta leva " + (w.fita ? w.fita.parafusosPorPonta : "") + " parafusos 5×50 e tensor (LG10).", "Estique com o tensor até ficar sem folga, sem pré-tensão excessiva.", "Atenção: a fita trabalha só à tração; não corte nem emende fora dos pontos do projeto."] },
{ id: "cobertura", titulo: "Lambri e telha", pecas: [], qtd: "lambri 129,3 m², telha 119,7 m² (ver E10)", frases: ["Pregue ou parafuse o lambri macho-fêmea 25×100 mm nas terças, de baixo para cima.", "Instale a telha termoacústica PIR em peça inteira na água, fixada com parafuso autobrocante e vedação EPDM, inox no litoral.", "Rufos, calha e condutores por último.", "Atenção: inclinação de 4,8 %: conferir o mínimo do fabricante da telha."] },
{ id: "deck", titulo: "Decks e escada", pecas: G, qtd: z(/^(DS-|DI-|ESC-)/), frases: ["Monte pilaretes e pilares, depois as vigas sobre os apoios (chapa inox em U, chumbadores M12 e calço de neoprene).", "Barrotes sobre as vigas e, por fim, as tábuas do deck superior e do inferior.", "A escada liga o deck inferior ao superior: longarinas e degraus conforme a folha E02.", (q.deck ? "Atenção: o deck foi VERIFICADO pelo cálculo (T7) com a seção projetada; usar exatamente as seções e a ferragem da lista de peças." : "Atenção: o cálculo não verifica o deck e há achados abertos — resolver antes de executar.")].concat(q.deck ? n(q.deck) : []) },
{ id: "guarda", titulo: "Guarda-corpo", pecas: [], qtd: "ver folha E06B (LG13)", frases: ["Fixe os montantes 9×9 cm a cada 1,20 m em suporte de chapa inox em U, com dois parafusos Ø12 passantes.", "Altura final 1,10 m, corrimão 4×14 cm.", "Atenção: a carga horizontal de 1,0 kN/m ainda precisa de verificação [PENDENTE]."] }
];
var I = k(r.azimute != null ? r.azimute : -32, r.elevacao != null ? r.elevacao : 27);
var J = []; t.forEach(function (ea) { J = J.concat(l(ea).map(I)); });
y.forEach(function (ea) { J = J.concat(e.caixaPeca(ea).cantos.map(I)); });
var K = 1e9, L = 1e9, M = -1e9, N = -1e9; J.forEach(function (ea) { K = Math.min(K, ea[0]); L = Math.min(L, ea[1]); M = Math.max(M, ea[0]); N = Math.max(N, ea[1]); });
var O = 1000, P = Math.min((O - 40) / (M - K), (560 - 40) / (N - L)), Q = 20 - K * P + ((O - 40) - (M - K) * P) / 2, R = 20 - L * P;
function S(ea, fa, ga) {
var ha = e.casco(l(ea).map(function (ka) { var la = I(ka); return [la[0] * P + Q, la[1] * P + R]; }));
if (F.indexOf(ea) >= 0) { var ia = I(ea.p0), ja = I(ea.p1); return '<line x1="' + i(ia[0] * P + Q) + '" y1="' + i(ia[1] * P + R) + '" x2="' + i(ja[0] * P + Q) + '" y2="' + i(ja[1] * P + R) + '" stroke="' + fa + '" stroke-width="1.4"/>'; }
return '<polygon points="' + U(ha) + '" fill="' + fa + '" fill-opacity="' + (ga === "etapa" ? "0.9" : "0.55") + '" stroke="#fff" stroke-width="0.5"/>';
}
function T(ea) { return ea; } function U(ea) { return ea.map(function (fa) { return i(fa[0]) + "," + i(fa[1]); }).join(" "); }
function V(ea) { var fa = I(ea.p0 ? (ea.p0.length ? ea.p0 : [0, 0, 0]) : [0, 0, 0]); return fa[2]; }
var W = [], X = [], Y = [];
H.forEach(function (ea, fa) {
var ga = "", ha = W.concat(ea.pecas.map(function (ka) { return { p: ka, t: "etapa" }; }));
var ia = W.map(function (ka) { return { p: ka, t: "montado" }; }).concat(ea.pecas.map(function (ka) { return { p: ka, t: "etapa" }; }));
ia.sort(function (ka, la) { return V(la.p) - V(ka.p); });
ia.forEach(function (ka) { ga += S(ka.p, ka.t === "etapa" ? (F.indexOf(ka.p) >= 0 ? j.fita : j.etapa) : j.montado, ka.t); });
if (ea.id === "cobertura") { var ja = C.map(function (ka) { return ka.p0; }).concat(C.map(function (ka) { return ka.p1; })).map(function (ka) { var la = I([ka[0], ka[1], ka[2] + 0.2]); return [la[0] * P + Q, la[1] * P + R]; }); ga += '<polygon points="' + U(e.casco(ja)) + '" fill="#d9a441" fill-opacity="0.55" stroke="#9a6a10" stroke-width="0.8"/>'; }
ea.pecas.forEach(function (ka) { W.push(ka); });
Y.push({ id: ea.id, titulo: ea.titulo, pecas: ea.pecas.length, n: fa + 1 });
X.push('<section class="pg"><div class="faixa">' + h(s) + '</div><h2><span class="n">' + (fa + 1) + "</span>" + h(ea.titulo) + '</h2><div class="cols"><svg viewBox="0 0 ' + O + ' 560" class="ill" data-etapa="' + ea.id + '">' + ga + '</svg><div class="tx"><p class="qtd"><b>Peças:</b> ' + h(ea.qtd || "—") + "</p>" +
ea.frases.map(function (ka) { return "<p" + (/^Atenção/.test(ka) ? ' class="atencao"' : "") + ">" + h(ka) + "</p>"; }).join("") + "</div></div></section>");
});
var Z = (r.obra && r.obra.nome) || "obra", _ = (r.documento && r.documento.revisao) || "R00";
var $ = '<section class="pg capa"><div class="faixa">' + h(s) + '</div><div class="sobre">MANUAL DE MONTAGEM</div><h1>Estrutura de madeira engenharada — ' + h(Z) + "</h1><p>Opção " + h(q.opcao || "") + " · revisão " + h(_) + ' · RA Engenharia</p><svg viewBox="0 0 ' + O + ' 560" class="ill">' + t.map(function (ea) { return S(ea, j.montado, "montado"); }).join("") + "</svg></section>";
var aa = '<section class="pg"><div class="faixa">' + h(s) + '</div><h2>Como ler</h2><ul><li>Uma etapa por página, na ordem de montagem; a câmera é a mesma em todas.</li><li><span class="sw" style="background:' + j.etapa + '"></span> peças da etapa · <span class="sw" style="background:' + j.montado + '"></span> já montado · <span class="sw" style="background:' + j.fita + '"></span> fita.</li><li>Marca da peça = a das pranchas (folha E10); ligações LG = folhas E06A/B.</li><li>Cuidados saem como “Atenção”. Cada peça: conferir marca, classe e sentido das pontas.</li><li>Armazene seco, coberto e afastado do solo; proteja da chuva durante a obra (umidade acima de 20 % fissura o MLC). Tolerância de montagem e torque: conforme o responsável técnico [PENDENTE].</li></ul></section>';
var ba = '<section class="pg"><div class="faixa">' + h(s) + '</div><h2>Resumo das etapas</h2><table><tr><th>#</th><th>Etapa</th><th>Peças / quantidade</th></tr>' + H.map(function (ea, fa) { return "<tr><td>" + (fa + 1) + "</td><td>" + h(ea.titulo) + "</td><td>" + h(ea.qtd || "") + "</td></tr>"; }).join("") + "</table></section>";
var ca = "@page{size:A3 landscape;margin:12mm}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:12pt/1.4 'Segoe UI',Arial,sans-serif;color:#1d2733}.pg{page-break-after:always;break-after:page;height:270mm;position:relative}.faixa{border:.8pt solid #a3352b;color:#a3352b;text-align:center;font-weight:600;font-size:9pt;padding:1mm;margin-bottom:4mm}" +
"h1{color:#00406A;font-size:30pt;margin:8mm 0 2mm}h2{color:#00406A;font-size:20pt;margin:0 0 4mm}h2 .n{display:inline-block;background:#00406A;color:#fff;border-radius:50%;width:11mm;height:11mm;text-align:center;line-height:11mm;margin-right:4mm}.sobre{letter-spacing:.2em;color:#6F5F48;font-weight:600}" +
".cols{display:flex;gap:8mm}.ill{width:68%;height:auto}.tx{width:32%;font-size:13pt}.tx .atencao{color:#a3352b;font-weight:600}.qtd{background:#f3f6f9;padding:2mm;border-left:2mm solid #00406A}.sw{display:inline-block;width:6mm;height:4mm;vertical-align:middle}table{border-collapse:collapse;font-size:12pt}td,th{border:.5pt solid #9aa5b1;padding:1.5mm 3mm}th{background:#e6edf3}";
var da = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Manual de montagem — ' + h(Z) + "</title><style>" + ca + "</style></head><body>" + $ + aa + X.join("") + ba + "</body></html>";
return { ok: true, html: da, paginas: 3 + X.length, etapas: Y, camera: { azimute: r.azimute != null ? r.azimute : -32, elevacao: r.elevacao != null ? r.elevacao : 27 }, avisos: x, marcas: u.tab.length };
}
var p = { gerar: o, FAIXA: f };
a.MadEngManual = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
