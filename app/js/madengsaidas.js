/*RA:3c4ffd4f1e855fd9116a07507607bb17:5d2deb86958585948be703afbd61abf0*/
(function (a) {
"use strict";
function b(D, E) { return a[D] || (typeof require === "function" ? (function () { try { return require("./" + E); } catch (F) { return null; } })() : null); }
function c(D, E) { var F = Number(D); return D == null || D === "" || !isFinite(F) ? E : F; }
function d(D, E) { var F = Math.pow(10, E); return Math.round(D * F) / F; }
function e(D, E) { if (D == null || !isFinite(D)) return "—"; var F = Math.abs(D).toFixed(E == null ? 2 : E).split("."); return (D < 0 ? "−" : "") + F[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (F[1] ? "," + F[1] : ""); }
function f(D, E) { return [D[0] - E[0], D[1] - E[1], D[2] - E[2]]; }
function g(D, E) { return D[0] * E[0] + D[1] * E[1] + D[2] * E[2]; }
function h(D, E) { return [D[1] * E[2] - D[2] * E[1], D[2] * E[0] - D[0] * E[2], D[0] * E[1] - D[1] * E[0]]; }
function i(D, E) { return [D[0] * E, D[1] * E, D[2] * E]; }
function j(D) { var E = Math.sqrt(g(D, D)); return E > 1e-12 ? i(D, 1 / E) : null; }
function k(D) { return [D[0], D[2], -D[1]]; }
function l(D) { return String(D || "Madeira").split(/ — | \(/)[0].slice(0, 60); }
function m(D, E) {
var F = Math.sqrt(g(E, E)); if (F < 1e-9) return "generico";
if (/^(P\d|DS-P|DI-P|ESC-L)/.test(D.id) && Math.abs(E[2]) / F > 0.8) return "pilar";
if (/^FX/.test(D.id)) return "generico";
if (Math.abs(E[2]) / F > 0.8) return "pilar";
return /^ES/.test(D.id) ? "generico" : "viga";
}
function n(D) {
var E = D.secao, F = D.p0, G = D.p1; if (!E || !F || !G) return null;
if (D.malha && D.receita) return { categoria: m(D, f(G, F)), receita: D.receita, malha: D.malha };
if (E.tipo === "perfil" && E.perfil && E.perfil.length >= 3) {
var H = F[0], I = E.b;
return { categoria: "viga", receita: { forma: "extrusao", contorno: E.perfil.map(function (T) { return [d(T[0], 4), d(T[1], 4)]; }), altura: I,
plano: { o: k([H - I / 2, 0, 0]), u: k([0, 1, 0]), v: k([0, 0, 1]) } } };
}
var J = f(G, F), K = Math.sqrt(g(J, J)); if (K < 1e-6) return null;
var L = i(J, 1 / K), M = D.up || [0, 0, 1], N = j(f(M, i(L, g(M, L))));
if (!N) { var O = Math.abs(L[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]; N = j(f(O, i(L, g(O, L)))); }
var P = j(h(N, L)), Q;
if (E.tipo === "circ") { Q = []; for (var R = 0; R < 24; R++) { var S = 2 * Math.PI * R / 24; Q.push([d(E.d / 2 * Math.cos(S), 5), d(E.d / 2 * Math.sin(S), 5)]); } }
else if (E.tipo === "ret") Q = [[-E.b / 2, -E.h / 2], [E.b / 2, -E.h / 2], [E.b / 2, E.h / 2], [-E.b / 2, E.h / 2]];
else return null;
return { categoria: m(D, L), receita: { forma: "extrusao", contorno: Q, altura: d(K, 5), plano: { o: k(F), u: k(P), v: k(N) } } };
}
function o(D, E) {
var F = [];
(D || []).forEach(function (G) {
var H = n(G); if (!H) return;
var I = { MadEng_Peca: [["Id", "IFCIDENTIFIER", G.id], ["Grupo", "IFCLABEL", G.grupo], ["Material", "IFCLABEL", l(G.material)], ["Especificacao", "IFCTEXT", String(G.especificacao || "").slice(0, 400)],
["Comprimento", "IFCLENGTHMEASURE", G.comprimento_m], ["Volume", "IFCVOLUMEMEASURE", G.volume_m3], ["Quantidade", "IFCINTEGER", G.qtd == null ? 1 : G.qtd], ["Opcao", "IFCLABEL", E || ""]] };
F.push({ id: "mad-" + G.id, tipo: "volume", categoria: H.categoria, ifc: { pilar: "IFCCOLUMN", viga: "IFCBEAM", generico: "IFCBUILDINGELEMENTPROXY" }[H.categoria], material: G.materialBim || l(G.material),
nome: G.id + " — " + String(G.descricao || "").slice(0, 60), receita: H.receita, malha: H.malha || undefined, psets: I });
});
return F;
}
function p(D, E) {
E = E || {};
var F = b("IfcSaida", "ifcsaida.js"); if (!F || !F.gerar) return { ok: false, erro: "o escritor de IFC (js/ifcsaida.js) não carregou" };
var G = o(D, E.opcao);
if (!G.length) return { ok: false, erro: "não há peça com corpo para exportar" };
var H = F.gerar({ volumes: G }, { projeto: E.projeto || "Estrutura de madeira", semente: E.semente || ("madeng:" + (E.projeto || "") + ":" + (E.opcao || "")), agora: E.agora, edificio: E.projeto || "Estrutura de madeira" });
return { ok: true, texto: H.texto, resumo: H.resumo, n: G.length };
}
function q(D) { return o(D).map(function (E) { return { op: "volume", id: E.id, volume: { receita: E.receita, categoria: E.categoria, material: E.material, nome: E.nome } }; }); }
function r(D) { return !D ? "" : D.tipo === "circ" ? "Ø" + d(D.d * 100, 0) : D.tipo === "ret" ? d(D.b * 100, 0) + "×" + d(D.h * 100, 0) : D.tipo === "perfil" ? d(D.b * 100, 0) + "×variável" : ""; }
function s(D) {
return (D || []).map(function (E) { return { id: E.id, grupo: E.grupo, descricao: E.descricao, material: E.material, especificacao: E.especificacao, secao: r(E.secao), comprimento: E.comprimento_m == null ? null : E.comprimento_m,
qtd: E.qtd == null ? 1 : E.qtd, volume: E.volume_m3 == null ? null : E.volume_m3, unidade: E.unidade || "peça", comGeometria: !!(E.secao && E.p0), ligacao: /^Ligações|contraventamento/.test(E.grupo || ""), metros: E.comprimento_m == null ? null : d(E.comprimento_m * (E.qtd == null ? 1 : E.qtd), 2) }; });
}
function t(D) {
var E = {};
(D || []).forEach(function (F) {
if (!(F.secao && F.p0 && F.volume_m3)) return;
var G = F.material + "|" + r(F.secao), H = F.qtd == null ? 1 : F.qtd;
var I = E[G] || (E[G] = { material: F.material, secao: r(F.secao), pecas: 0, metros: 0, volume: 0, maior: 0, maiorId: "" });
I.pecas += H; I.metros += (F.comprimento_m || 0) * H; I.volume += F.volume_m3; if ((F.comprimento_m || 0) > I.maior) { I.maior = F.comprimento_m; I.maiorId = F.id; }
});
return Object.keys(E).map(function (F) { var G = E[F]; G.metros = d(G.metros, 2); G.volume = d(G.volume, 3); return G; }).sort(function (F, G) { return F.material < G.material ? -1 : F.material > G.material ? 1 : G.volume - F.volume; });
}
function u(D, E) {
var F = new D.Workbook(), G = s(E.pecas), H = { bold: true }, I = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE8EEF5" } };
F.creator = "OrçaPRO"; F.created = new Date();
function J(U, V, W, X) {
var Y = F.addWorksheet(U, { views: [{ state: "frozen", ySplit: 3 }] });
Y.getCell("A1").value = (E.preliminar ? A + " — " : "") + "Cotação de madeira — " + (E.obra || "obra") + (E.opcao ? " — opção " + E.opcao + (E.nome ? ": " + E.nome : "") : ""); Y.getCell("A1").font = E.preliminar ? { bold: true, size: 13, color: { argb: "FFB00020" } } : { bold: true, size: 13 };
Y.getCell("A2").value = "Gerada pelo OrçaPRO em " + new Date().toLocaleDateString("pt-BR") + " · quantidades do modelo calculado · conferir medidas brutas com o fornecedor";
Y.getRow(3).values = V; Y.getRow(3).font = H; Y.getRow(3).eachCell(function (Z) { Z.fill = I; Z.border = { bottom: { style: "thin" } }; });
W.forEach(function (Z) { Y.addRow(Z); });
X.forEach(function (Z, _) { Y.getColumn(_ + 1).width = Z; });
return Y;
}
var K = G.filter(function (U) { return U.comGeometria && !U.ligacao; }), L = G.filter(function (U) { return !U.comGeometria && !U.ligacao; }), M = G.filter(function (U) { return U.ligacao; });
var N = J("Lista de peças", ["Id", "Grupo", "Descrição", "Material", "Especificação", "Seção b×h ou Ø (cm)", "Comprimento (m)", "Qtd", "Volume (m³)"],
K.map(function (U) { return [U.id, U.grupo, U.descricao, U.material, U.especificacao, U.secao, U.comprimento, U.qtd, U.volume]; }), [10, 30, 46, 40, 60, 16, 14, 7, 12]);
N.eachRow({ includeEmpty: false }, function (U, V) { if (V > 3) { U.getCell(7).numFmt = "#,##0.00"; U.getCell(9).numFmt = "#,##0.0000"; } });
var O = t(E.pecas), P = 0, Q = 0, R = 0;
var S = J("Resumo madeira", ["Material", "Seção (cm)", "Nº de peças", "Metros lineares (m)", "Volume (m³)", "Maior comprimento (m)", "Peça mais longa"],
O.map(function (U) { P += U.volume; Q += U.metros; R += U.pecas; return [U.material, U.secao, U.pecas, U.metros, U.volume, U.maior, U.maiorId]; }), [60, 16, 12, 18, 14, 18, 16]);
var T = S.addRow(["Total", "", R, d(Q, 2), d(P, 3), "", ""]); T.font = H;
J("Cobertura, forro e deck", ["Id", "Grupo", "Descrição", "Material", "Especificação", "Unidade", "Quantidade"],
L.map(function (U) { return [U.id, U.grupo, U.descricao, U.material, U.especificacao, U.unidade, U.qtd]; }), [10, 30, 50, 40, 60, 10, 12]);
J("Ferragens e ligações", ["Id", "Grupo", "Descrição", "Material", "Especificação", "Unidade", "Quantidade"],
M.map(function (U) { return [U.id, U.grupo, U.descricao, U.material, U.especificacao, U.comGeometria ? "m" : U.unidade, U.comGeometria ? U.metros : U.qtd]; }), [10, 30, 50, 40, 70, 10, 12]);
return F;
}
function v(D, E, F) {
var G = Object.keys(D || {}).sort().map(function (J) { var K = D[J]; return { no: J, Nmax: K.Nmax, Nmin: K.Nmin, Hmax: K.Hmax, Mmax: K.Mmax }; });
var H = ["REAÇÕES PARA A FUNDAÇÃO — " + (E || "obra") + (F ? " (opção " + F + ")" : ""), "Valores de CÁLCULO (combinações últimas, NBR 8681), na base de cada pilar. N em kN (positivo = compressão; negativo = arrancamento), H em kN, M em kN·m.", ""];
G.forEach(function (J) { H.push(J.no + ": N máx " + e(J.Nmax, 1) + " · N mín " + e(J.Nmin, 1) + " · H máx " + e(J.Hmax, 1) + " · M máx " + e(J.Mmax, 1)); });
var I = G.filter(function (J) { return J.Nmin < 0; });
if (I.length) H.push("", "Atenção: há arrancamento (N negativo) em " + I.map(function (J) { return J.no; }).join(", ") + ": a fundação precisa de peso próprio ou ancoragem para a tração.");
H.push("", "Base engastada: o momento M entra no cálculo do bloco/sapata. Os pilaretes dos decks não entram nesta tabela (cargas leves do deck: conferir com o projetista da fundação).");
return { linhas: G, texto: H.join("\n") };
}
function w(D) { return (D || []).map(function (E) { return { id: E.id, nome: E.nome, volume: E.volume, pecas: E.pecas, ferragens: E.ferragens, etaMax: E.etaMax, preco: E.preco, ok: E.ok }; }); }
var x = [
{ cod: "S3-1988", re: /^S3 = [\d,]+ é do grupo \d da NBR 6123:1988/, porque: "obra salva com o fator S3 da edição de 1988: o valor foi mantido e o aviso diz o que muda na de 2023; para atualizar, escolher o grupo novo e calcular de novo" },
{ cod: "7.1.9", re: /^7\.1\.9/, porque: "rosca soberba d ≥ 9,5 mm: o WT-T-8,2 (d = 8,2 mm, abaixo de 9,5 mm) foi ADOTADO pela ETA do fabricante — A CONFIRMAR PELO RT (não confirmado: a transcrição da norma não esclarece o autoatarraxante de rosca total; terça TS-6 e caibro CP-2 dependem só dele)" },
{ cod: "M2", re: /^M2:/, porque: "Kθ da base calculado pela ligação (pinos em série com os chumbadores), sem a fundação: declarado, a fundação do projeto informa o Kθ real" },
{ cod: "N6", re: /^N6: rigidez da base (= \d+ .*CALCULADA|\d+ kN.*convergida)/, porque: "rigidez da base CALCULADA pela ligação dimensionada e convergida (não é premissa informada nem diagnóstico com base rígida)" },
{ cod: "M4", re: /^M4:/, porque: "abertura dominante em face de sucção montada como excepcional: premissa adotada, a favor da segurança" },
{ cod: "M13", re: /^M13:/, porque: "torção por excentricidade do vento (NBR 6123, 6.6) montada como binário: premissa adotada" },
{ cod: "M6", re: /^M6: a base em cruz reprovava/, porque: "base em cruz resolvida com pino menor, sem aumentar o pilar: decisão do motor, registrada" },
{ cod: "N-incl", re: /^Inclinação abaixo de 5 %/, porque: "nota de norma (NBR 6120:2019, Anexo D): verificar o empoçamento" },
{ cod: "N-dinam", re: /^efeitos dinâmicos \(cap\. 9\)/, porque: "nota de norma (NBR 6123, cap. 9): T1 ≤ 1 s, a resposta flutuante já está no S2" },
{ cod: "N-cob1", re: /^cobertura de uma água: θ/, porque: "nota de norma (NBR 6123, Tabela 6): adotado θ = 5°" },
{ cod: "N-t6", re: /^Tabela 6:/, porque: "nota de norma (NBR 6123, Tabela 6): vento oblíquo declarado" },
{ cod: "N-t5", re: /^Tabela 5, /, porque: "nota de norma (NBR 6123, Tabela 5): valor mantido a favor da segurança" },
{ cod: "N-beiral", re: /^beiral: /, porque: "nota de norma (NBR 6123, Tabela 5, nota a)" },
{ cod: "N-obliquo2", re: /^vento oblíquo na cobertura de duas águas/, porque: "nota de norma (NBR 6123, Tabela 5): caso oblíquo declarado" },
{ cod: "T2-nm", re: /^T2: (não modelados|vergas de vidro)/, porque: "escopo declarado da T2 (vergas de vidro e caibros secundários; a torção do frechal 6.6 já é modelada, M13, e o oblíquo é declarado à parte): entra como premissa do memorial" },
{ cod: "T3-v", re: /^T3L?: PREMISSA DE VENTO/, porque: "telhado de 4 águas: a NBR 6123:2023 só traz Tabelas para uma e duas águas; adotado o campo de pressões da Tabela 5 (duas águas) sobre as 4 águas, normal a cada uma — premissa declarada no memorial; o RT confirma (ou ensaio em túnel)" },
{ cod: "T3-nm", re: /^T3L?: não modelados/, porque: "escopo declarado da T3: torção por excentricidade do vento (6.6), vento oblíquo, caibros/ripas secundários e rincão (planta em L) não são modelados; entram como premissa do memorial" },
{ cod: "T3-kbr", re: /^T3L?: K_br,1 do contraventamento/, porque: "rigidez K_br,1 do contraventamento (NBR 7190-1:2022, 6.6.2) medida no modelo e atendida: registro, não pendência" },
{ cod: "T3-env", re: /^T3L?: (espigão, ligação espigão × cumeeira e tesoura de extremidade dimensionados pela ENVOLVENTE|momento de projeto do espigão)/, porque: "espigão dimensionado pela envolvente de 2 modelos e pela viga canto–ápice com as verticais reais das terças: registro do método, com a exigência de terças contínuas ou emenda rígida sobre a tesoura" },
{ cod: "T4-824", re: /^cobertura isolada fora de 8\.2\.3/, porque: "NBR 6123:2023, 8.2.4: fora das condições da 8.2.3 a cobertura isolada é calculada como edificação fechada de mesma cobertura (cpi = +0,8 e −0,3) — prescrição da norma, registrada" },
{ cod: "T4-v", re: /^T4: PREMISSA DE VENTO/, porque: "telhado poligonal: a NBR 6123:2023 só traz Tabelas para uma e duas águas; adotado, de forma conservadora, o campo de pressões da Tabela 5 do retângulo circunscrito sobre as n águas — premissa declarada no memorial; o RT confirma (ou ensaio em túnel)" },
{ cod: "T4-nm", re: /^T4: não modelados/, porque: "escopo declarado da T4: torção por excentricidade do vento (6.6), outros azimutes de vento, caibros secundários e ripas não são modelados; K_br,1 (6.6.2) não se aplica (sem tesoura); entra como premissa do memorial" },
{ cod: "T4-topo", re: /^T4: (rigidez lateral do topo|travamento do topo)/, porque: "crédito de topo travado decidido pela rigidez MEDIDA no modelo (com ou sem crédito o pilar é verificado): registro, não pendência" },
{ cod: "T4-env", re: /^T4: (espigão, cubo do ápice e ligações dimensionados pela ENVOLVENTE|momento de projeto do espigão)/, porque: "espigão dimensionado pela envolvente de 2 ou 3 modelos (estribo rígido, estribo deslizante, sem pilar central) e pela viga canto–ápice com as verticais reais das terças: registro do método" },
{ cod: "T3L-rot", re: /^T3L: a < c — vento do retângulo circunscrito/, porque: "planta em L com a < c: o vento das paredes foi calculado no quadro transposto e devolvido ao global: registro, não pendência" },
{ cod: "T3L-ass", re: /^T3L: assento refeito/, porque: "o assento (distância da tesoura ao canto côncavo) foi refeito para dar 20 mm entre pilares depois do dimensionamento: registro, não pendência" },
{ cod: "T3-vx", re: /^T3L?: vento — ADICIONADOS/, porque: "casos de vento adicionados à envolvente (cpe +0,2 na cabeceira a barlavento): premissa declarada, a confirmar pelo RT" },
{ cod: "T5-v", re: /^T5: vento \(norma\)/, porque: "pergolado com cobertura: valores de tabela da NBR 6123:2023 (7.2.1, Tabela 24; 7.2.2, atrito 0,5) aplicados como estão; as premissas de arrasto nas peças (Cx, η da Figura 14) NÃO entram aqui: ficam como pendência até o RT confirmar" },
{ cod: "T5-obs", re: /^(obstruções sob a cobertura|cobertura isolada fora de 8\.2\.3)/, porque: "pergolado encostado/baixo: nota de norma (NBR 6123, 7.2.1 / 8.2.4 de 1988): a parede é obstrução junto à cobertura e vale a edificação fechada de mesma cobertura (cpi = +0,8 e −0,3), já aplicada nos casos de vento" },
{ cod: "T5-nm", re: /^T5: (não modelados|ligações dimensionadas|ESTABILIDADE LATERAL|o caibro APOIA)/, porque: "escopo declarado da T5 (vento oblíquo, torção do vento, fixação da cobertura, excentricidade VP × caibro) e decisão de estabilidade por mão-francesa com base rotulada: registro, não pendência" },
{ cod: "T5-cr", re: /^T5: ligação reprovada .* seção crescida/, porque: "a ligação reprovou, a seção foi crescida e o laço fechou: registro do laço, não pendência" },
{ cod: "T2-v", re: /^T2: vento com a cobertura/, porque: "vento de duas águas pela Tabela 5: premissa declarada" },
{ cod: "T7-escada", re: /^T7: escada de OUTRO material/, porque: "escopo declarado: a escada de concreto é de outro projeto; só os degraus de madeira entram como item" },
{ cod: "T7-concentrada", re: /^T7: a NBR 6120:2019 \(Tab\. 10, p\. 18\) não fixa carga concentrada/, porque: "a Tab. 10 não dá carga concentrada para varandas; Qk de 1 kN adotada por analogia com a cobertura (6.4) — o RT confirma" },
{ cod: "T7-troca", re: /^T7 troca automática de sistema/, porque: "troca automática de sistema do deck com a ligação da base verificada e a rigidez real da base no pórtico (E4b): decisão declarada ao RT; a situação do deck vem dos grupos reais (reprovação que sobrar bloqueia por conta própria), não do aviso" },
{ cod: "T7-vento", re: /^T7: vento sobre o deck/, porque: "vento no deck e no guarda-corpo vazado fica como premissa declarada (informar a pressão para incluir)" },
{ cod: "T7-adotado", re: /^T7: adotado \(a confirmar pelo RT\)/, porque: "classe do roliço D40, do cumaru D60 e fu = 500 MPa são adoções a favor da segurança, declaradas no memorial: o RT confirma com o fornecedor/laudo" },
{ cod: "T7-vento-nbr", re: /^T7: vento no deck calculado pela NBR 6123/, porque: "vento do deck calculado pela NBR 6123 na cota do topo (V0, S1, S2, S3 da obra); Ca = 1,0 (conservador) e ψ0 = 0,6 são adoções declaradas — o RT confirma" },
{ cod: "T7-vento-informado", re: /^T7: vento no deck com a pressão informada/, porque: "pressão do vento informada pelo usuário, Ca = 1,0 e ψ0 adotados a favor da segurança — o RT confirma" },
{ cod: "T7-R35", re: /^T7: R35 /, porque: "regra R35 (decisão do coordenador): vigas a menos de 15 cm do terreno apoiam em MURETA da fundação (outra empresa); declarada, nunca silenciosa — confirmar com a fundação; pode ser desligada na entrada do deck" },
{ cod: "T7-R57", re: /^T7: R57 /, porque: "regra R57 (decisão do coordenador): onde o pilar de madeira não comporta a ligação da base + a do topo + folga (0,15 m adotada), a viga apoia DIRETO em pedestal/bloco da fundação (outra empresa), com reação e altura informadas e chapa inox + neoprene como item nosso; declarada, nunca silenciosa — confirmar com a fundação" },
{ cod: "T7-R67", re: /^T7: R67 /, porque: "regra R67 (N2 da 2ª revisão): deck baixo em pedestal de concreto da fundação pela altura mínima do pilarete com mão-francesa; R67 APROVADA pelo Rogério em 27/10/2026 (a alternativa pilarete curto sem mão-francesa com contraventamento em X fica como alternativa não usada)" },
{ cod: "T7-R68", re: /^T7: R68 /, porque: "regra R68 (decisão do coordenador): pilarete roliço com mão-francesa dupla — faces aplainadas na região da ligação com a seção reduzida verificada, ou pilarete serrado quadrado quando o grupo não cabe na face aplainada; o RT confirma" },
{ cod: "T7-R73-torção", re: /^T7: R73 — o pilarete é verificado à flexocompressão/, porque: "TORÇÃO do pilarete NÃO verificada (R73): as duas diagonais do X ficam em faces opostas do mesmo nó e geram binário (N·senθ × a distância entre as faces); o motor verifica só Mx = Vb·0,35 m e My = ΣNd·senθ·e na flexocompressão, e a NBR 7190-1:2022 não traz verificação direta de torção em peça serrada/MLC: premissa declarada, a conferir pelo RT" },
{ cod: "T7-R73", re: /^T7: R73 /, porque: "R73 (decidido pelo Rogério em 27/10/2026): direção X contraventada por X de madeira entre pilaretes (premissas: linha em X por y com tolerância de 0,16 m, altura útil da diagonal h − 0,25 m, vão <= 2,5 m, ângulo de 25 a 75 graus); pilarete sem vão possível vira pedestal (R57 estendida, R73b APROVADA pelo Rogério em 27/10/2026)" },
{ cod: "T7-R66b", re: /^T7: R66b /, porque: "regra R66b (4ª rodada): pilarete sem vão para a travessa biapoiada da 2ª mão-francesa apoia a viga em pedestal da fundação (o contraventamento em X entre pilaretes não existe no modo máscara) — o RT confirma" },
{ cod: "T7-R59", re: /^T7: R59 /, porque: "regra R59 (decisão do coordenador): mão-francesa DUPLA (duas peças abraçando o pilarete e a viga) com parafusos passantes em corte duplo; o grupo de parafusos é verificado NA SOBREPOSIÇÃO com o pilarete e com a viga (Tab. 14 da NBR 7190-1:2022 no referencial da fibra de cada peça; regra de par adotada) — o RT confirma" },
{ cod: "T7-R60", re: /^T7: R60 /, porque: "regra R60 (decisão do coordenador): apoio da viga no pedestal em U de inox 316 com 2 parafusos passantes na viga; fy do aço do PADRÃO do sistema (confirmar para o inox do fornecedor); o concreto (borda, arrancamento, dimensão) é da FUNDAÇÃO — exigências mínimas emitidas no memorial e na prancha" },
{ cod: "T2-topo", re: /^E4 r11: /, porque: "crédito de topo travado do pilar da T2: só quando o K_br,1 da cobertura e das paredes atende; o motor diz se aplicou ou não — premissa declarada, a validar pelo RT" },
{ cod: "T7-regiao", re: /^T7: (região do país|guarda-corpo calculado com a carga da região V)/, porque: "região da NBR 10821-2 não informada: adotada a V (a mais severa), a favor da segurança — informar a região da obra" }
];
function y(D) { var E = String(D || ""); for (var F = 0; F < x.length; F++) if (x[F].re.test(E)) return { classe: "informativo", cod: x[F].cod, porque: x[F].porque }; return { classe: "bloqueante" }; }
function z(D) {
var E = [], F = [];
function G(L) { return typeof L === "string" ? L : (L && (L.mensagem || L.texto || L.msg || L.aviso)) || JSON.stringify(L); }
function H(L, M, N) { var O = G(M); if (!O) return; if (L === "aviso") { var P = y(O); if (P.classe === "informativo") { if (!F.some(function (S) { return S.texto === O; })) F.push({ tipo: "premissa", cod: P.cod, texto: O, porque: P.porque }); return; } } var Q = { tipo: L, texto: O }; if (N) for (var R in N) Q[R] = N[R]; E.push(Q); }
if (!D) return { atende: false, itens: [{ tipo: "recusa", texto: "Sem resultado de cálculo." }], premissas: [] };
if (D.semSolucao) H("recusa", "O dimensionamento não encontrou solução dentro dos limites: ajustar a tipologia ou os limites de seção.");
["motivo", "erro"].forEach(function (L) { if (D[L]) H("recusa", D[L]); });
(D.auditoria && D.auditoria.achados || []).forEach(function (L) { H("achado", L.mensagem, { peca: L.peca, correcao: L.correcao, regra: L.regra }); });
var I = D.ligacoes;
if (I) {
var J = {
"base-cruz": function () { var L = I.base && I.base.cruz && I.base.cruz.passos && I.base.cruz.passos[0]; return "Base em cruz recusada: usar base em garfo, ou aumentar o lado/diâmetro do pilar" + (I.base && I.base.cruz && I.base.cruz.a ? " até a ≥ " + Math.ceil(I.base.cruz.a * 1000 + 4) + " mm" : "") + ", e recalcular." + (L ? " (" + L + ")" : ""); },
"placa-solda": function () { var L = I.placaBase && I.placaBase.solda; return "Solda chapa–placa reprovada" + (L && L.tipo === "penetracao-total" ? " mesmo em penetração total" : "") + ": usar base em garfo, aumentar o diâmetro/lado do pilar (chapa mais larga) ou a espessura da chapa em cruz, e recalcular."; },
"placa-flexao": function () { return "Placa de base fletida além do limite: aumentar a espessura da placa ou reduzir o balanço (chapa em cruz mais larga) e recalcular."; },
"placa-chumbadores": function () { return "Chumbadores reprovados (tração + cortante): aumentar o diâmetro ou o número de chumbadores e recalcular."; }
};
(I.verificacoes || []).forEach(function (L) { if (L.ok === false || (isFinite(L.eta) ? L.eta > 1 + 1e-9 : true)) H("ligacao", "Ligação reprovada: " + L.nome + (isFinite(L.eta) ? " (η = " + L.eta.toFixed(3).replace(".", ",") + ")" : " (sem solução)"), { correcao: J[L.nome] ? J[L.nome]() : "Aumentar fixadores, chapa ou seção e recalcular." }); });
if (I.ok === false && !E.some(function (L) { return L.tipo === "ligacao"; })) H("ligacao", "Ligações com ok = falso no resultado.", { correcao: "Ver as verificações das ligações e recalcular." });
(I.avisos || []).forEach(function (L) { H("aviso", L); });
}
Object.keys(D.grupos || {}).forEach(function (L) { var M = D.grupos[L] && D.grupos[L].eta; if (isFinite(M) && M > 1 + 1e-9) H("grupo", "Grupo " + L + " reprovado (η = " + M.toFixed(3).replace(".", ",") + ")", { correcao: "Aumentar a seção do grupo ou o limite de crescimento." }); });
(D.avisos || []).forEach(function (L) { H("aviso", L); });
(D.avisosAnalise || []).forEach(function (L) { H("aviso", L); });
var K = D.memoria && D.memoria.vento; if (K) (K.avisos || []).forEach(function (L) { H("aviso", L); });
return { atende: E.length === 0, itens: E, premissas: F };
}
var A = "PRELIMINAR — NÃO ATENDE";
function B(D) { var E = z(D), F = !D || D.ok === false || D.semSolucao === true || !E.atende; return { preliminar: F, rotulo: A, motivos: F ? (E.itens.length ? E.itens.slice(0, 5).map(function (G) { return G.texto; }) : ["O cálculo não fechou (resultado marcado como não aprovado)."]) : [] }; }
var C = { situacao: z, preliminar: B, ROTULO_PRELIMINAR: A, classeAviso: y, PREMISSAS: x, corpoPeca: n, volumesDaFonte: o, gerarIfc: p, opsBim: q, linhasPecas: s, resumoMadeira: t, xlsxCotacao: u,
reacoesFundacao: v, comparativo: w, secaoTxt: r, matCurto: l, br: e };
if (typeof module !== "undefined" && module.exports) module.exports = C;
else a.MadEngSaidas = C;
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : this));
