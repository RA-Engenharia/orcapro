/*RA:b1559f1f1a63c4dea09df0e050c03388:83b64399a30f111b5598da8e3f0c981a*/
(function (a) {
"use strict";
function b() { return a.AcoCatalogoBR || null; }
function c(J) { return Array.isArray(J) ? J : []; }
function d(J) { return String(J == null ? "" : J).replace(/[&<>"]/g, function (K) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[K]; }); }
function e(J) { return /^https?:\/\//i.test(String(J || "")) ? String(J) : ""; }
function f(J) { if (J == null || J === "") return null; var K = Number(String(J).replace(",", ".")); return isFinite(K) ? K : null; }
function g(J, K) { if (J == null || !isFinite(J)) return "—"; K = K == null ? 2 : K; return (Math.round(J * Math.pow(10, K)) / Math.pow(10, K)).toFixed(K).replace(".", ","); }
function h(J, K, L) { try { if (a.UI && a.UI.toast) a.UI.toast(J, K || "info", L || 5000); } catch (M) {} }
function i(J) { var K = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(J || "")); return K ? K[3] + "/" + K[2] + "/" + K[1] : ""; }
function j(J) { var K = b(); return K ? K.limparTela(J) : String(J || ""); }
var k = 150;
var l = [["", "—"], ["massa", "massa (kg/m)"], ["A", "área A (cm²)"], ["altura", "altura / diâmetro (mm)"], ["largura", "largura (mm)"], ["t", "espessura (mm)"], ["Ix", "Ix (cm⁴)"], ["Wx", "Wx (cm³)"], ["peso", "peso da telha (kN/m²)"], ["vaoMax", "vão máximo da telha (m)"]];
var m = [["pilar", "Pilar"], ["viga", "Viga"], ["diagonal", "Diagonal"], ["terca", "Terça"]];
var n = { familia: "", texto: "", aco: "", fab: "", prop: "", min: "", max: "", mostrar: k, aberto: "" };
var o = '<style data-cbr-css>' +
'.cbr .cbr-filtros{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:flex-end;margin:0 0 8px}' +
'.cbr .cbr-filtros label{display:flex;flex-direction:column;font-size:12px;gap:3px;color:var(--texto-fraco)}' +
'.cbr .cbr-filtros input[data-cbr-in="min"],.cbr .cbr-filtros input[data-cbr-in="max"]{width:76px;min-width:0}' +
'.cbr .cbr-filtros input[data-cbr-in="texto"]{min-width:200px}' +
'.cbr .cbr-conta{font-size:12px;color:var(--texto-fraco);margin:0 0 6px}' +
'.cbr .cbr-tab{overflow:auto;max-height:54vh;border:1px solid var(--linha);border-radius:var(--raio-sm,6px)}' +
'.cbr table.tbl td.cbr-nome{min-width:180px}.cbr table.tbl td.cbr-props{min-width:220px;font-variant-numeric:tabular-nums}' +
'.cbr .cbr-ver{background:none;border:0;padding:0;color:var(--aco);cursor:pointer;font:inherit;text-align:left}' +
'.cbr .cbr-ver:focus-visible,.cbr .cbr-usar:focus-visible{outline:2px solid var(--aco);outline-offset:2px}' +
'.cbr .cbr-usar{display:inline-block;margin:1px 3px 1px 0;padding:2px 7px;border:1px solid var(--linha-forte,var(--linha));border-radius:999px;background:var(--surface);color:var(--texto);font-size:11.5px;cursor:pointer;min-height:24px}' +
'.cbr .cbr-usar:hover{border-color:var(--aco);color:var(--aco)}' +
'.cbr .cbr-chip{display:inline-block;padding:1px 7px;margin:1px 3px 1px 0;border:1px solid var(--linha);border-radius:999px;font-size:11.5px;white-space:nowrap}' +
'.cbr .cbr-fonte{font-size:11.5px;color:var(--texto-fraco);max-width:300px}' +
'.cbr .cbr-fonte a{color:var(--aco)}' +
'.cbr .cbr-sem{font-size:11.5px;color:var(--texto-fraco)}' +
'.cbr tr.cbr-det td{background:var(--surface-2,var(--surface))}' +
'.cbr .cbr-det-tab table.tbl{width:auto;font-size:12px}' +
'.cbr .cbr-mat{font-size:12px;margin:8px 0 0;color:var(--texto)}' +
'.cbr .cbr-mais{margin-top:8px}' +
'</style>';
function p(J, K) { return J.map(function (L) { return '<option value="' + d(L[0]) + '"' + (String(L[0]) === String(K) ? " selected" : "") + ">" + d(L[1]) + "</option>"; }).join(""); }
function q(J) {
if (!J) return '<span class="cbr-sem">sem fonte</span>';
var K = j(J.titulo || J.texto || ""), L = e(J.url), M = i(J.acesso), N = J.pagina ? (/^p/i.test(String(J.pagina)) ? String(J.pagina) : "p. " + J.pagina) : "";
var O = [J.edicao ? j(J.edicao) : "", N ? j(N) : "", M ? "acesso " + M : ""].filter(Boolean).join(" · ");
var P = K.length > 110 ? K.slice(0, 108).replace(/\s+\S*$/, "") + "…" : K;
return '<div class="cbr-fonte" data-cbr-fonte="1">' + (L ? '<a href="' + d(L) + '" target="_blank" rel="noopener noreferrer" title="' + d(K) + '">' + d(P) + "</a>" : d(P)) + (O ? "<br>" + d(O.length > 140 ? O.slice(0, 138) + "…" : O) : "") + "</div>";
}
function r(J) {
var K = c(J.acos);
if (!K.length) return J.tipo === "perfil" ? '<span class="cbr-sem">a fonte não informa o aço</span>' : '<span class="cbr-sem">—</span>';
var L = 6, M = K.slice(0, L);
return M.map(function (N) {
var O = [N.fabricante, N.fornecimento, N.faixa, N.fy ? "fy " + N.fy + " MPa" : "", N.fu ? "fu " + N.fu + " MPa" : "", N.fonte ? j(N.fonte.titulo || "") : ""].filter(Boolean).join(" · ");
return '<span class="cbr-chip" title="' + d(O) + '">' + d(j(N.nome || N.id)) + (N.fornecimento && !/pronta/.test(N.fornecimento) ? " *" : "") + "</span>";
}).join("") + (K.length > L ? '<span class="cbr-sem">+' + (K.length - L) + " (ver)</span>" : "");
}
function s() { return a.BimMetalCatPecas || null; }
function t(J) {
var K = s(); if (!K) return false;
if (J.tipo === "telha") { var L = K.estado(J.ref.telha); return !!(L && L.ok); }
if (J.tipo === "apoio") return !!(J.dado && c(J.dado.dimensoes).length);
return false;
}
function u(J) { var K = a.BimMetalCriar || a.MetalCriar; try { return !!(K && K.perfilCat && K.perfilCat(J)); } catch (L) { return false; } }
function v(J) {
var K = "";
if (J.tipo === "perfil") {
if (a.MetalCriarUI && u(J.nome)) K += m.map(function (L) { return '<button type="button" class="cbr-usar" data-cbr-usar="criar" data-cbr-ferr="' + L[0] + '" data-cbr-id="' + d(J.id) + '" title="Usar este perfil na ferramenta ' + L[1] + ' do Criar">' + L[1] + "</button>"; }).join("");
else K += '<span class="cbr-sem">consulta</span>';
} else if (J.tipo === "telha") {
if (a.MetalCalcUI && a.MetalCalcUI.usarTelha) K += '<button type="button" class="cbr-usar" data-cbr-usar="telha" data-cbr-id="' + d(J.id) + '" title="Usar esta telha na cobertura do galpão (Cálculo › Galpão)">Cobertura</button>';
if (t(J)) K += '<button type="button" class="cbr-usar" data-cbr-usar="peca3d" data-cbr-id="' + d(J.id) + '" title="Colocar a telha desenhada (perfil da ficha do fabricante) no modelo 3D">Peça 3D</button>';
} else if (J.tipo === "apoio") {
if (t(J)) K += '<button type="button" class="cbr-usar" data-cbr-usar="peca3d" data-cbr-id="' + d(J.id) + '" title="Colocar a placa de neoprene (medidas da ficha do fabricante) no modelo 3D">Peça 3D</button>';
} else if (J.tipo === "parafuso") {
if (a.MetalLigSugUI && a.MetalLigSugUI.materiais) K += c(J.acos).map(function (L) { return '<button type="button" class="cbr-usar" data-cbr-usar="parafuso" data-cbr-classe="' + d(L.id) + '" title="Classe do parafuso nas ligações (fub ' + d(L.fu) + ' MPa)">' + d(L.id.replace(/^ISO (898-1|4016) classe /, "classe ").replace(/^ASTM /, "")) + "</button>"; }).join("");
} else if ((J.tipo === "chumbador" && !J.posInstalado) || J.tipo === "placa") {
if (a.MetalLigSugUI && a.MetalLigSugUI.materiais) K += c(J.acos).filter(function (L) { return L.fy > 0 && L.fu > 0; }).map(function (L) { return '<button type="button" class="cbr-usar" data-cbr-usar="' + (J.tipo === "placa" ? "aco" : "chumbador") + '" data-cbr-aco="' + d(L.id) + '" data-cbr-fy="' + d(L.fy) + '" data-cbr-fu="' + d(L.fu) + '" title="' + (J.tipo === "placa" ? "Aço da chapa das ligações" : "Aço do chumbador nas ligações") + " (fy " + d(L.fy) + " / fu " + d(L.fu) + ' MPa)">' + d(L.id) + "</button>"; }).join("");
}
return K || '<span class="cbr-sem">consulta</span>';
}
function w(J) {
var K = '<div class="cbr-det-tab">', L = b();
var M = J.fonte || {};
var N = a.FamFotos, O = N && J.tipo === "perfil" ? N.daPeca({ aco: J.familia, fabricante: J.fabricante || "(sem marca)" }) : null;
if (O) K += '<figure class="fam-foto-ficha" data-cbr="foto"><img src="' + d(O.foto) + '" alt="' + d(O.produto) + '" title="' + d(N.dica(O)) + '" loading="lazy"><figcaption>' + d(N.dica(O)) + "</figcaption></figure>";
K += "<p><b>Fonte:</b> " + d(j(M.titulo || M.texto || "")) + (M.edicao ? " — " + d(j(M.edicao)) : "") + (M.pagina ? " — " + d(j(/^p/i.test(String(M.pagina)) ? M.pagina : "p. " + M.pagina)) : "") + (M.acesso ? " — acesso em " + d(i(M.acesso)) : "") +
(e(M.url) ? ' — <a href="' + d(e(M.url)) + '" target="_blank" rel="noopener noreferrer">abrir</a>' : "") + "</p>";
if (J.norma) K += "<p><b>Norma citada pela fonte:</b> " + d(J.norma) + "</p>";
if (J.tipo === "perfil" && a.PerfilDesenho) {
var P = a.PerfilDesenho.svg(J.nome, { largura: 280 });
if (P) K += '<div class="cbr-desenho" data-cbr="desenho">' + P + "</div>";
}
if (J.tipo === "perfil" && a.PerfisAco) {
var Q = a.PerfisAco.obter(J.nome) || {}, R = Q.origem || {}, S = Object.keys(R).filter(function (ba) { return typeof Q[ba] === "number"; });
if (S.length) K += '<table class="tbl"><thead><tr><th>Grandeza</th><th class="n">Valor</th><th>Origem</th></tr></thead><tbody>' + S.map(function (ba) { return "<tr><td>" + d(ba) + '</td><td class="n">' + g(Q[ba], Math.abs(Q[ba]) >= 1000 ? 0 : 2) + "</td><td>" + (R[ba] === "geometria" ? "calculado pela seção" : "tabela do fabricante") + "</td></tr>"; }).join("") + "</tbody></table>";
var T = L ? L.conferirSecao(Q, L.tolDe(J.serie)) : null;
if (T && T.comparado) K += '<p class="cbr-sem">Conferência: ' + (T.comparado === "area" ? "área" : "massa") + " da geometria " + g(T.comparado === "area" ? T.geo / 100 : T.geo, 2) + " × tabela " + g(T.comparado === "area" ? T.tabela / 100 : T.tabela, 2) + (T.comparado === "area" ? " cm²" : " kg/m") + " (diferença " + g(T.rel * 100, 2) + " %)</p>";
}
if (J.tipo === "telha" && s()) {
var U = s().estado(J.ref.telha), V = U && U.ok ? s().svg(J.ref.telha) : "";
if (V) K += '<div class="cbr-desenho" data-cbr="desenho-telha">' + V + '<p class="cbr-sem">Seção desenhada pela ficha do fabricante: ' + d(j(U.secao.fonte.fabricante + ", " + U.secao.fonte.documento + ", p. " + U.secao.fonte.pagina)) + "</p></div>";
else K += '<p class="cbr-sem" data-cbr="sem-3d">Desenho 3D: a ficha do fabricante não traz a seção cotada desta telha.</p>';
}
if (J.tipo === "telha" && L) {
var W = L.telha(J.ref.telha);
if (W && W.vaos.length) K += '<table class="tbl"><thead><tr><th>Uso</th><th>Apoios</th><th>Flecha</th><th class="n">Carga (kN/m²)</th><th class="n">Vão máx. (m)</th></tr></thead><tbody>' + W.vaos.map(function (ba) { return "<tr><td>" + d(ba.uso) + "</td><td>" + d(ba.apoios.join(", ")) + "</td><td>" + d(ba.flecha) + '</td><td class="n">' + g(ba.carga_kN_m2, 3) + '</td><td class="n">' + g(ba.vao_m, 2) + "</td></tr>"; }).join("") + "</tbody></table>";
}
if (J.tipo === "chumbador" && L) {
var X = L.chumbador(J.ref.chumbador), Y = X ? c(X.diametros) : [];
if (Y.length) {
var Z = ["d_mm", "d_pol", "comprimentos_mm", "d0_mm", "hef_mm", "Tinst_Nm", "NRd_kN", "VRd_kN", "NRk_kN", "VRk_kN", "concreto", "carga_trabalho_tracao_kN", "carga_ruptura_tracao_kN"].filter(function (ba) { return Y.some(function (ca) { return ca[ba] != null && ca[ba] !== ""; }); });
K += '<table class="tbl"><thead><tr>' + Z.map(function (ba) { return "<th>" + d(ba.replace(/_/g, " ")) + "</th>"; }).join("") + "</tr></thead><tbody>" + Y.map(function (ba) { return "<tr>" + Z.map(function (ca) { var da = ba[ca]; return "<td>" + d(Array.isArray(da) ? da.join(", ") : (typeof da === "number" ? g(da, da % 1 ? 2 : 0) : j(da == null ? "" : da))) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
}
if (J.posInstalado) K += '<p class="cbr-sem">Pós-instalado: a resistência é a do fabricante (avaliação técnica do produto); o sistema não dimensiona a aderência nem o cone deste produto.</p>';
}
if (J.tipo === "parafuso" && L) {
var _ = L.parafuso(J.ref.parafuso);
if (_) K += '<table class="tbl"><tbody><tr><td>d (cálculo)</td><td class="n">' + g(_.d, 3) + " mm</td></tr><tr><td>passo</td><td class=\"n\">" + g(_.passo, 2) + " mm</td></tr><tr><td>Ab = π·d²/4</td><td class=\"n\">" + g(_.Ab, 1) + " mm²</td></tr>" +
(_.As ? "<tr><td>As (área resistente da rosca)</td><td class=\"n\">" + g(_.As, 1) + " mm²</td></tr>" : "") + "<tr><td>abertura da chave s</td><td class=\"n\">" + g(_.s, 1) + " mm</td></tr><tr><td>altura da cabeça k / da porca m</td><td class=\"n\">" + g(_.k, 1) + " / " + g(_.m, 1) + " mm</td></tr>" +
(_.arruela ? "<tr><td>arruela d1 / d2 / h</td><td class=\"n\">" + g(_.arruela.d1, 1) + " / " + g(_.arruela.d2, 1) + " / " + g(_.arruela.h, 1) + " mm</td></tr>" : "") + "</tbody></table>" +
"<p class=\"cbr-sem\">Geometria: " + d(_.fonteGeometria.titulo) + (_.fonteAs ? " · As: " + d(_.fonteAs.titulo) : "") + "</p>" +
(_.conferencia.length ? '<p class="cbr-sem" data-cbr="conf-geo">Desenho × ficha do fabricante: ' + _.conferencia.filter(function (ba) { return ba.igual; }).length + " de " + _.conferencia.length + " medidas iguais (" + d(_.conferencia.map(function (ba) { return ba.peca + " " + ba.campo + " " + g(ba.desenho, 2) + (ba.igual ? "" : " × " + g(ba.fonte, 2)); }).join("; ")) + ") — " + d(_.conferencia[0].ref ? _.conferencia[0].ref.titulo : "") + "</p>" : "") +
_.comprimentos.map(function (ba) { return '<p class="cbr-sem">Comprimentos comerciais — ' + d(ba.fabricante + ", " + ba.produto) + ": " + d((ba.L_pol.length ? ba.L_pol.map(function (ca) { return ca + '"'; }) : ba.L_mm.map(function (ca) { return g(ca, 0); })).join(" · ")) + (ba.L_pol.length ? "" : " mm") + "</p>"; }).join("") +
'<table class="tbl"><thead><tr><th>Classe</th><th class="n">fyb (MPa)</th><th class="n">fub (MPa)</th><th>Fonte</th></tr></thead><tbody>' + c(J.acos).map(function (ba) { return "<tr><td>" + d(ba.id) + '</td><td class="n">' + d(ba.fy == null ? "—" : ba.fy) + '</td><td class="n">' + d(ba.fu) + "</td><td>" + d(ba.fonte ? ba.fonte.titulo : "") + "</td></tr>"; }).join("") + "</tbody></table>";
}
if (J.tipo === "apoio" && J.dado) {
var $ = c(J.dado.dimensoes);
if ($.length) { var aa = Object.keys($[0]); K += '<table class="tbl"><thead><tr>' + aa.map(function (ba) { return "<th>" + d(ba.replace(/_/g, " ")) + "</th>"; }).join("") + "</tr></thead><tbody>" + $.map(function (ba) { return "<tr>" + aa.map(function (ca) { return '<td class="n">' + d(ba[ca] == null ? "—" : String(ba[ca]).replace(".", ",")) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
}
return K + "</div>";
}
function x(J) {
var K = b(), L = (K.FAMILIAS.filter(function (O) { return O.id === J.familia; })[0] || {}).nome || J.familia, M = n.aberto === J.id;
var N = '<tr data-cbr-item="' + d(J.id) + '"><td class="cbr-nome"><button type="button" class="cbr-ver" data-cbr-ver="' + d(J.id) + '" aria-expanded="' + (M ? "true" : "false") + '" title="Ver todas as propriedades e a fonte">' + d(J.nome) + "</button></td>" +
"<td>" + d(L) + "</td><td>" + d(J.fabricante || "") + "</td><td>" + r(J) + '</td><td class="cbr-props">' + d(J.propsTexto || "") + "</td><td>" + q(J.fonte) + "</td><td>" + v(J) + "</td></tr>";
if (M) N += '<tr class="cbr-det" data-cbr-det="' + d(J.id) + '"><td colspan="7">' + w(J) + "</td></tr>";
return N;
}
function y() { return { familia: n.familia, texto: n.texto, aco: n.aco, fabricante: n.fab, prop: n.prop, min: f(n.min), max: f(n.max) }; }
function z() {
var J = b(), K = J.itens(y()), L = K.slice(0, n.mostrar);
var M = '<p class="cbr-conta" data-cbr="conta">' + K.length + (K.length === 1 ? " item" : " itens") + (K.length > L.length ? " — mostrando " + L.length : "") + "</p>";
if (!K.length) return M + '<p class="cbr-sem" data-cbr="vazio">Nenhum item com estes filtros. Tente outra família, outro aço ou tire o limite da propriedade.</p>';
M += '<div class="cbr-tab"><table class="tbl" data-cbr="tabela"><thead><tr><th>Item</th><th>Família</th><th>Fabricante</th><th>Aço</th><th>Propriedades</th><th>Fonte</th><th>Usar</th></tr></thead><tbody>' + L.map(x).join("") + "</tbody></table></div>";
if (L.some(function (N) { return c(N.acos).some(function (O) { return O.fornecimento && !/pronta/.test(O.fornecimento); }); })) M += '<p class="cbr-sem" data-cbr="legenda">* aço sob encomenda ou sob consulta, como o fabricante declara (o nome completo e a fonte aparecem ao passar o mouse).</p>';
if (K.length > L.length) M += '<button type="button" class="btn sm ghost cbr-mais" data-cbr-act="mais">Mostrar mais ' + Math.min(k, K.length - L.length) + "</button>";
return M;
}
function A() {
var J = a.MetalLigSugUI && a.MetalLigSugUI.materiais ? a.MetalLigSugUI.materiais() : {};
var K = []; if (J.parafuso) K.push("parafuso " + J.parafuso.id); if (J.chumbador) K.push("chumbador " + J.chumbador.id); if (J.aco) K.push("chapa " + J.aco.id);
return K.length ? '<p class="cbr-mat" data-cbr="materiais">Nas ligações: ' + d(K.join(" · ")) + ' <button type="button" class="cbr-usar" data-cbr-act="limpar-mat" title="Voltar aos materiais de partida do cálculo (ASTM A325, ASTM F1554 Gr.36, ASTM A36)">voltar ao padrão</button></p>' : '<p class="cbr-mat cbr-sem" data-cbr="materiais">Nas ligações: os materiais de partida do cálculo (ASTM A325, ASTM F1554 Gr.36, ASTM A36).</p>';
}
function B() {
var J = b().normas(); if (!J.length) return "";
return '<details class="cat-sec" data-cbr="normas"><summary>Normas de referência — edição vigente (' + J.length + ")</summary>" +
'<div class="cbr-tab" style="max-height:36vh"><table class="tbl"><thead><tr><th>Norma</th><th>Edição</th><th>Situação</th><th>Assunto</th><th>Fonte</th></tr></thead><tbody>' +
J.map(function (K) { return "<tr><td>" + d(K.norma) + "</td><td>" + d(K.edicao) + "</td><td>" + d(j(K.situacao)) + "</td><td>" + d(K.assunto) + "</td><td>" + q(K.fonte) + "</td></tr>"; }).join("") +
"</tbody></table></div></details>";
}
function C() {
var J = b();
if (!J) return '<p class="cat-erro">O Catálogo BR não carregou (js/acocatalogobr.js).</p>';
var K = J.familias(), L = { perfil: "Perfis", chapa: "Chapas", placa: "Placas", apoio: "Apoios", chumbador: "Chumbadores", parafuso: "Parafusos", telha: "Telhas" };
var M = '<option value="">Todas (' + K.reduce(function (P, Q) { return P + Q.n; }, 0) + ")</option>" + Object.keys(L).map(function (P) {
var Q = K.filter(function (R) { return R.grupo === P && R.n > 0; }); if (!Q.length) return "";
return '<optgroup label="' + d(L[P]) + '">' + Q.map(function (R) { return '<option value="' + d(R.id) + '"' + (R.id === n.familia ? " selected" : "") + ">" + d(R.nome) + " (" + R.n + ")</option>"; }).join("") + "</optgroup>";
}).join("");
var N = [["", "Todos"]].concat(J.acos().map(function (P) { return [P, P]; })), O = [["", "Todos"]].concat(J.fabricantes().map(function (P) { return [P, P]; }));
return o + '<div class="cbr" data-cbr="raiz">' +
'<p class="cat-nota">Perfis, chapas, placas, chumbadores, parafusos e telhas fabricados ou vendidos no Brasil, cada um com a fonte (catálogo do fabricante com a data de acesso, ou a norma). Consulta — o dimensionamento é do cálculo.</p>' +
'<div class="cbr-filtros">' +
'<label>Família <select data-cbr-in="familia">' + M + "</select></label>" +
'<label>Buscar <input data-cbr-in="texto" placeholder="w 250, ue 150, cartola, M20, parabolt, tp40" value="' + d(n.texto) + '" autocomplete="off"></label>' +
'<label>Aço <select data-cbr-in="aco">' + p(N, n.aco) + "</select></label>" +
'<label>Fabricante <select data-cbr-in="fab">' + p(O, n.fab) + "</select></label>" +
'<label>Propriedade <select data-cbr-in="prop">' + p(l, n.prop) + "</select></label>" +
'<label>mín. <input data-cbr-in="min" inputmode="decimal" value="' + d(n.min) + '"></label>' +
'<label>máx. <input data-cbr-in="max" inputmode="decimal" value="' + d(n.max) + '"></label>' +
"</div>" +
'<div data-cbr="lista">' + z() + "</div>" + A() + B() + "</div>";
}
function D() { return a.document ? a.document.querySelector('[data-cbr="raiz"]') : null; }
function E() { var J = D(); if (!J) return; var K = J.querySelector('[data-cbr="lista"]'); if (K) K.innerHTML = z(); }
function F() { var J = D(); if (!J) return; var K = J.querySelector('[data-cbr="materiais"]'); if (K) K.outerHTML = A(); }
function G(J) {
var K = b(), L = J.getAttribute("data-cbr-usar"), M = K.item(J.getAttribute("data-cbr-id") || "");
if (L === "criar") {
var N = a.MetalCriarUI, O = J.getAttribute("data-cbr-ferr"); if (!N || !M) return false;
N.mudarFerramenta(O, "mcrf:cat", M.nome);
h("Criar › " + (m.filter(function (W) { return W[0] === O; })[0] || [0, O])[1] + ": perfil " + M.nome + ".", "ok");
return true;
}
if (L === "peca3d") {
var P = M ? (M.tipo === "apoio" ? "apoio:" + M.ref.apoio : M.ref.telha) : "";
return !!(s() && P && s().colocar(P, { L: 3, i: 0 }));
}
if (L === "telha") {
var Q = a.MetalCalcUI && a.MetalCalcUI.usarTelha ? a.MetalCalcUI.usarTelha(M && M.ref.telha) : false;
h(Q ? "Cobertura do galpão: " + M.nome + "." : "Não deu para usar esta telha na cobertura.", Q ? "ok" : "aviso");
return Q;
}
var R = a.MetalLigSugUI; if (!R || !R.materiais) return false;
if (L === "parafuso") {
var S = J.getAttribute("data-cbr-classe"), T = K.classesParafuso().filter(function (W) { return W.id === S; })[0];
if (!T) return false;
R.materiais({ parafuso: { id: T.id, fub: T.fub } }); h("Ligações: parafuso " + T.id + " (fub " + T.fub + " MPa).", "ok");
} else if (L === "chumbador" || L === "aco") {
var U = { id: J.getAttribute("data-cbr-aco"), fy: Number(J.getAttribute("data-cbr-fy")), fu: Number(J.getAttribute("data-cbr-fu")) }, V = {};
V[L] = U; R.materiais(V); h("Ligações: " + (L === "aco" ? "chapa" : "chumbador") + " " + U.id + " (fy " + U.fy + " / fu " + U.fu + " MPa).", "ok");
}
F();
return true;
}
function H(J) {
J = J || D(); if (!J || J.getAttribute("data-cbr-ligado")) return;
J.setAttribute("data-cbr-ligado", "1");
var K = null;
function L(M) {
var N = M.getAttribute("data-cbr-in"); if (!N) return;
n[N] = M.value; n.mostrar = k; n.aberto = "";
if (N === "texto" || N === "min" || N === "max") { if (K) clearTimeout(K); K = setTimeout(E, 160); }
else E();
}
J.addEventListener("input", function (M) { if (M.target && M.target.getAttribute("data-cbr-in")) L(M.target); });
J.addEventListener("change", function (M) { if (M.target && M.target.tagName === "SELECT" && M.target.getAttribute("data-cbr-in")) L(M.target); });
J.addEventListener("click", function (M) {
var N = M.target && M.target.closest ? M.target.closest("[data-cbr-usar],[data-cbr-ver],[data-cbr-act]") : null; if (!N) return;
if (N.hasAttribute("data-cbr-usar")) { G(N); return; }
if (N.hasAttribute("data-cbr-ver")) { var O = N.getAttribute("data-cbr-ver"); n.aberto = n.aberto === O ? "" : O; E(); return; }
var P = N.getAttribute("data-cbr-act");
if (P === "mais") { n.mostrar += k; E(); }
else if (P === "limpar-mat" && a.MetalLigSugUI && a.MetalLigSugUI.materiais) { a.MetalLigSugUI.materiais(null); F(); h("Ligações: materiais de partida do cálculo.", "info"); }
});
}
var I = {
corpo: C, ligar: H, estado: function () { return n; },
filtrar: function (J) { Object.keys(J || {}).forEach(function (K) { if (K in n) n[K] = J[K] == null ? "" : String(J[K]); }); n.mostrar = k; n.aberto = ""; E(); return b() ? b().itens(y()).length : 0; },
limpar: function () { n.familia = n.texto = n.aco = n.fab = n.prop = n.min = n.max = ""; n.mostrar = k; n.aberto = ""; }
};
a.MetalCatalogoBRUI = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
