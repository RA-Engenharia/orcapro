/*RA:2428ca845ce13ca1ce236347758c20d7:09855a59562f7cd8d61822c1edcec448*/
(function (a) {
"use strict";
function b(wa, xa) {
if (a[wa]) return a[wa];
if (typeof require === "function") { try { return require(xa); } catch (ya) { } }
return null;
}
function c() { return b("ArqPranchas", "./arqpranchas.js"); }
function d() { return b("ArqCaderno", "./arqcaderno.js"); }
function e() { return b("ArqIndices", "./arqindices.js"); }
function f() { return b("ArqInteriores", "./arqinteriores.js"); }
function g() { return b("ArqModelo", "./arqmodelo.js"); }
function h() { return b("Prancha", "./prancha.js"); }
function i() { return b("FolhasEditorUI", "./folhaseditorui.js"); }
function j(wa) { return Array.isArray(wa) ? wa : []; }
function k(wa) { return wa == null ? "" : String(wa); }
function l(wa) { return k(wa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(wa) { return wa == null ? wa : JSON.parse(JSON.stringify(wa)); }
var n = "orcapro:arq:pranchas:";
var o = { r: null, ctx: null, cfg: null };
function p(wa) { return n + (k(wa) || "geral"); }
function q(wa, xa) {
var ya = xa || (a.localStorage || null), za = null;
try { za = ya ? JSON.parse(ya.getItem(p(wa)) || "null") : null; } catch (Ca) { za = null; }
var Aa = c().normalizarConfig(za || c().configPadrao()), Ba = r(za && za.cortes);
if (Ba) Aa.cortes = Ba;
return Aa;
}
function r(wa) { return wa && typeof wa === "object" && isFinite(+wa.A) && isFinite(+wa.B) && wa.A !== null && wa.B !== null && wa.A !== "" && wa.B !== "" ? { A: +wa.A, B: +wa.B } : null; }
function s(wa, xa, ya) {
var za = ya || (a.localStorage || null);
try {
if (!za) return false;
var Aa = c().normalizarConfig(xa), Ba = r(xa && xa.cortes);
if (!Ba) { try { var Ca = JSON.parse(za.getItem(p(wa)) || "null"); Ba = r(Ca && Ca.cortes); } catch (Da) { Ba = null; } }
if (Ba) Aa.cortes = Ba;
za.setItem(p(wa), JSON.stringify(Aa)); return true;
} catch (Da) { return false; }
}
function t(wa, xa) {
var ya = (wa && wa.empresa) || {}, za = (wa && wa.obra) || {}, Aa = c().normalizarConfig(xa);
var Ba = { jogo: Aa.jogo, pavimentos: j(wa && wa.pavimentos), formato: Aa.formato, escala: Aa.escala, prefixo: Aa.prefixo, revisao: Aa.revisao, descricaoRevisao: Aa.descricaoRevisao, conjuntos: Aa.conjuntos,
arranjo: Aa.arranjo, fixos: Aa.fixos, arranjoFormato: Aa.arranjoFormato, formatosFolha: Aa.formatosFolha, interiores: Aa.interiores, municipio: Aa.municipio, limites: Aa.limites, rua: Aa.rua, cotasInternas: Aa.cotasInternas, beiralNaProjecao: Aa.beiralNaProjecao, fatores: Aa.fatores,
empresa: ya.nome ? ya : "", responsavel: k(ya.responsavel), registro: k(ya.crea), tituloProfissional: k(ya.titulo),
obra: k(za.nome), proprietario: k(za.clienteNome), contratante: k(za.clienteNome), local: k(za.local || za.endereco), logo: (wa && wa.logo) || null };
if (Aa.legal) Ba.legal = Aa.legal;
if (Aa.jogo === "bombeiro") { Ba.bombeiro = {}; Object.keys(Aa.bombeiro || {}).forEach(function (Ga) { Ba.bombeiro[Ga] = Aa.bombeiro[Ga]; }); if (J()) Ba.bombeiro.dados = J().dadosDaObra(); }
if (Aa.jogo === "acessibilidade") { Ba.acessibilidade = {}; Object.keys(Aa.acessibilidade || {}).forEach(function (Ga) { Ba.acessibilidade[Ga] = Aa.acessibilidade[Ga]; }); if (J()) Ba.acessibilidade.dados = J().dadosDaObra(); }
if (Aa.jogo === "escadas") Ba.escadas = Aa.escadas || {};
if (wa && wa.contornoLote) Ba.contornoLote = wa.contornoLote;
var Ca = (wa && typeof wa.foto3d === "function") ? wa.foto3d : (a.BIM && a.BIM.fotoIso ? function (Ga) { return a.BIM.fotoIso(Ga); } : null);
if (Ca) Ba.foto3d = Ca;
if (a.BimGrafico && a.BimGrafico.ativo()) { Ba.grafico = true; try { var Da = a.BimModeloVista, Ea = /^(legal|bombeiro|acessibilidade|escadas)$/.test(k(Aa.jogo)); Ba.vista = a.ArqVista ? a.ArqVista.provedor(!Ea && Da && Da.visualDe ? (Da.visualDaDisciplina ? Da.visualDaDisciplina("arquitetura") : Da.visualDe(null)) : null, !Ea && !!(a.BimFolhaUI && a.BimFolhaUI.comoNaTela && a.BimFolhaUI.comoNaTela()), k(Aa.jogo) !== "legal") : null; } catch (Ga) { Ba.vista = null; } }
if (wa && wa.extras && typeof wa.extras === "object") Object.keys(wa.extras).forEach(function (Ga) { if (Ba[Ga] == null) Ba[Ga] = wa.extras[Ga]; });
var Fa = (wa && wa.cortes) || r(xa && xa.cortes) || (wa && wa.obraKey ? q(wa.obraKey).cortes : null);
if (Fa) Ba.cortes = Fa;
return Ba;
}
function u(wa, xa, ya) {
var za = wa.folhas.map(function (Ba, Ca) { return { id: "arq-" + Ba.id, n: Ca + 1, conteudo: Ba.numero + " - " + Ba.titulo, escala: Ba.escala, blocos: [], imagemInteira: "arqsvg:" + Ba.id, formato: Ba.formato, gerAss: j(Ba.blocos).slice().sort().join("|") }; });
var Aa = { nome: "Pranchas de arquitetura", origem: "arq", formato: wa.folhas[0] ? wa.folhas[0].formato : "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, folhas: za };
if (xa && xa.id) { Aa.id = xa.id; Aa.criadoEm = xa.criadoEm; }
Aa.obraId = k(ya);
return (a.Prancha || require("./prancha.js")).manterDesenho(Aa, xa);
}
function v(wa, xa, ya) { return u(wa, xa, ya).reg; }
function w(wa) { return wa && wa.obraId != null ? wa.obraId : (wa && wa.obraKey); }
function x(wa) {
var xa = a.BimFolhaUI, ya = []; if (!xa || !xa.registros) return null;
try { ya = j(xa.registros()); } catch (za) { ya = []; }
return ya.filter(function (za) { return za && za.origem === "arq" && String(za.obraId || "") === String((wa && wa.obraId) || ""); })[0] || null;
}
function y(wa, xa) {
var ya = x(xa); if (!ya) return true;
var za = (a.Prancha || require("./prancha.js")).textoAvisosDesenho(u(wa, ya, w(xa)).avisos);
if (!za) return true;
try { return typeof a.confirm === "function" ? !!a.confirm(za) : true; } catch (Aa) { return true; }
}
function z(wa, xa) {
var ya = x(xa), za = a.FolhaPdf || (typeof require === "function" ? require("./folhapdf.js") : null); if (!ya || !za || !za.comBlocos) return wa;
var Aa = {}; j(v(wa, ya, w(xa)).folhas).forEach(function (Ca) { if (j(Ca.blocos).length && Ca.imagemInteira) Aa[Ca.imagemInteira] = Ca.blocos; });
if (!Object.keys(Aa).length) return wa;
var Ba = {}; Object.keys(wa).forEach(function (Ca) { Ba[Ca] = wa[Ca]; });
Ba.folhas = wa.folhas.map(function (Ca) {
var Da = Aa["arqsvg:" + Ca.id]; if (!Da) return Ca;
var Ea = {}; Object.keys(Ca).forEach(function (Fa) { Ea[Fa] = Ca[Fa]; }); Ea.svg = za.comBlocos(Ca.svg, Da); return Ea;
});
return Ba;
}
function A(wa) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(wa); }
function B(wa) { return wa ? " checked" : ""; }
function C(wa, xa) {
var ya = [], za = xa.interiores && Array.isArray(xa.interiores.ambientes) ? xa.interiores.ambientes.map(String) : null, Aa = "";
try { if (c() && c().ambientesInteriores && wa && wa.modelo) ya = c().ambientesInteriores(wa.modelo, { pavimentos: wa.pavimentos }).lista; } catch (Ca) { ya = []; Aa = Ca && Ca.message ? Ca.message : String(Ca); }
if (!ya.length) return '<span class="muted" style="font-size:12px">' + (Aa ? "Não consegui ler os ambientes do modelo: " + l(Aa) : "O modelo não tem ambiente delimitado na situação proposta: crie os ambientes (sala, quarto…) no BIM para gerar o caderno.") + "</span>";
var Ba = '<div data-arq="int-ambientes" style="max-height:260px;overflow:auto;columns:2 200px;column-gap:16px">';
Ba += ya.map(function (Ca) {
var Da = za ? za.indexOf(String(Ca.id)) >= 0 : Ca.padrao, Ea = !Ca.nMoveis;
return '<label style="display:block;break-inside:avoid"><input type="checkbox" data-arq-int-amb="' + l(Ca.id) + '"' + B(Da) + "> " + l(Ca.nome) + ' <span class="muted">(' + (Ea ? "sem mobiliário: sai a planta e as vistas das paredes" : Ca.nMoveis + " móvel(is), " + Ca.nMarcenaria + " de marcenaria") + ")</span></label>";
}).join("");
return Ba + "</div>";
}
var D = { planta: "Planta de móveis (marcadores de vista e de corte)", vistas: "Vistas dos móveis 1:25 (notas de material)", cortes: "Cortes 1:20 da marcenaria", eletrico: "Elétrico (planta e vistas com a altura dos pontos)",
luminotecnico: "Luminotécnico (planta, legenda e o detalhe 1:10 da sanca, se houver)", pedras: "Pedras (folha geral: bancadas)", imagens: "00 Imagens ilustrativas (espaço para os renders)" };
function E(wa) {
var xa = f(), ya = xa && xa.flagsDe ? xa.flagsDe(wa.interiores) : {};
return Object.keys(D).map(function (za) { return '<label style="display:block;margin-left:12px"><input type="checkbox" data-arq-int-f="' + za + '"' + B(ya[za]) + "> " + l(D[za]) + "</label>"; }).join("");
}
function F(wa, xa) {
var ya = c(), za = wa.empresa || {}, Aa = wa.obra || {}, Ba = xa.limites || {}, Ca = e().MUNICIPIOS;
var Da = '<div data-arq="tela" data-modal-largo="1" style="max-height:72vh;overflow:auto;padding-right:4px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;font-size:13px"><style>[data-arq="tela"] fieldset{min-width:0}[data-arq="tela"] select{max-width:100%}</style>';
Da += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Folha e escala</b></legend>' +
'<label>Jogo <select data-arq="jogo"><option value="executivo"' + (xa.jogo !== "legal" && xa.jogo !== "bombeiro" && xa.jogo !== "acessibilidade" && xa.jogo !== "escadas" ? " selected" : "") + '>Executivo (layout, forro, piso, esquadrias, humanizada…)</option><option value="legal"' + (xa.jogo === "legal" ? " selected" : "") + '>Legal / prefeitura (situação, demolir/construir, planta, cortes, fachadas)</option>' + (J() ? '<option value="bombeiro"' + (xa.jogo === "bombeiro" ? " selected" : "") + ">Corpo de Bombeiros (quadros, plantas com rota de fuga, detalhes)</option>" : "") + (K() ? '<option value="acessibilidade"' + (xa.jogo === "acessibilidade" ? " selected" : "") + ">Acessibilidade (rota da cadeira de rodas, banheiro acessível, detalhes)</option>" : "") + (L() ? '<option value="escadas"' + (xa.jogo === "escadas" ? " selected" : "") + ">Escadas e rampas (plantas, cortes, guarda-corpo, corrimão, quantitativo)</option>" : "") + "</select></label><br>" +
'<label>Folha <select data-arq="formato">' + ya.FORMATOS.map(function (Ea) { return '<option value="' + Ea + '"' + (xa.formato === Ea ? " selected" : "") + ">" + (Ea === "AUTO" ? "Automática (menos folhas, ocupação ≥ 55 %)" : Ea) + "</option>"; }).join("") + "</select></label><br>" +
'<label data-arq-so="1">Escala da planta <select data-arq="escala">' + ["auto", "50", "75", "100"].map(function (Ea) { return '<option value="' + Ea + '"' + (String(xa.escala) === Ea ? " selected" : "") + ">" + (Ea === "auto" ? "Automática (1:50 se couber)" : "1:" + Ea) + "</option>"; }).join("") + "</select></label><br>" +
'<label data-arq-so="1"><input type="checkbox" data-arq="cotasint"' + B(xa.cotasInternas) + "> Cotas internas dos ambientes</label></fieldset>";
Da += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Numeração e revisão</b></legend>' +
'<label>Prefixo <input data-arq="prefixo" value="' + l(xa.prefixo) + '" size="6"></label> <span class="muted">→ ' + l(xa.prefixo) + "-01, " + l(xa.prefixo) + "-02…</span><br>" +
'<label>Revisão <input data-arq="revisao" value="' + l(xa.revisao) + '" size="4"></label><br>' +
'<label>Descrição <input data-arq="descrev" value="' + l(xa.descricaoRevisao) + '" style="width:100%"></label></fieldset>';
Da += '<fieldset data-arq-so="1" style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Índices urbanísticos</b></legend>' +
'<label>Limites do município <select data-arq="municipio"><option value="">(informe os limites)</option>' +
Object.keys(Ca).map(function (Ea) { return '<option value="' + Ea + '"' + (xa.municipio === Ea ? " selected" : "") + ">" + l(Ca[Ea].nome) + "</option>"; }).join("") + "</select></label><br>" +
'<span class="muted" style="font-size:12px">O exemplo traz ocupação ≤ 60 % e permeabilidade ≥ 20 %: <b>conferir na lei</b> e no zoneamento do lote.</span><br>' +
'<label>Ocupação máx. (%) <input data-arq="ocup" value="' + l(Ba.ocupacaoMax == null ? "" : Ba.ocupacaoMax) + '" size="5"></label> ' +
'<label>Permeável mín. (%) <input data-arq="perm" value="' + l(Ba.permeavelMin == null ? "" : Ba.permeavelMin) + '" size="5"></label><br>' +
'<label>Aproveitamento máx. <input data-arq="ca" value="' + l(Ba.aproveitamentoMax == null ? "" : Ba.aproveitamentoMax) + '" size="5"></label><br>' +
'<label><input type="checkbox" data-arq="beiral"' + B(xa.beiralNaProjecao) + "> Contar o beiral na projeção (ocupação)</label><br>" +
'<label>Nome da rua <input data-arq="rua" value="' + l(xa.rua) + '" style="width:100%" placeholder="vazio = marcado em vermelho"></label></fieldset>';
Da += '<fieldset data-arq-so="1" style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>O que gerar</b></legend>' +
'<label style="display:block"><input type="checkbox" data-arq-cj="capa"' + B(xa.conjuntos.capa === true) + "> Capa com o índice de todas as folhas (ARQ-00)</label>" +
ya.CONJUNTOS.map(function (Ea) { return '<label style="display:block"><input type="checkbox" data-arq-cj="' + Ea + '"' + B(xa.conjuntos[Ea] !== false) + "> " + l(ya.ROTULO_CONJUNTO[Ea]) + "</label>"; }).join("") +
'<label style="display:block"><input type="checkbox" data-arq-cj="executiva"' + B(xa.conjuntos.executiva === true && xa.jogo === "executivo") + (xa.jogo !== "executivo" ? " disabled" : "") + "> " + l(ya.ROTULO_CONJUNTO.executiva) + "</label></fieldset>";
Da += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Carimbo e saída</b></legend>' +
'<div class="muted" style="font-size:12px">Carimbo RA com o cadastro da empresa e da obra:<br>' + l(za.nome || "(empresa sem nome no cadastro)") + " · RT " + l(za.responsavel || "—") + " " + l(za.crea || "") + "<br>Obra: " + l(Aa.nome || "(sem obra selecionada)") + "</div>" +
'<label style="display:block"><input type="checkbox" data-arq-out="pdf" checked> PDF vetorial</label><label style="display:block"><input type="checkbox" data-arq-out="dxf" checked> DXF com carimbo</label><label style="display:block"><input type="checkbox" data-arq-out="cad"> Arquivo CAD único (ZIP: DXF com um layout por folha + CTB das penas)</label>' +
'<label style="display:block"><input type="checkbox" data-arq-out="dwg" disabled> <span data-arq="dwg-rotulo">DWG (ZIP: DWG R2000 com um layout por folha + CTB + LEIA-ME)</span></label><div class="muted" data-arq="dwg-aviso" style="font-size:12px;margin:0 0 4px 22px">Verificando se este computador gera DWG…</div>' +
'<div style="margin:2px 0 6px 0"><button type="button" class="btn ghost" data-arq="instalar-ctb">Instalar penas RA no AutoCAD</button> <span class="muted" data-arq="ctb-msg" style="font-size:12px">O AutoCAD só acha o .ctb na pasta Plot Styles dele (sem isso: \"RA_Arquitetura.ctb (missing)\").</span></div>' +
'<label style="display:block"><input type="checkbox" data-arq-out="zip"> ZIP com um PDF por folha (PE_&lt;CLIENTE&gt;_&lt;PRANCHA&gt;_RXX)</label><label style="display:block"><input type="checkbox" data-arq-out="pdfFolhas"> Baixar os PDFs por folha soltos (um download por folha)</label>' +
'<label style="display:block"><input type="checkbox" data-arq-out="abas" checked> Abrir nas abas de folha do BIM</label></fieldset>';
if (M()) Da += M().html(xa.legal, xa.jogo);
if (J()) Da += J().html(xa.bombeiro, xa.jogo, wa && wa.obra);
if (K()) Da += K().html(xa.acessibilidade, xa.jogo, xa.bombeiro);
if (L()) Da += L().html(xa.escadas, xa.jogo, xa.acessibilidade || xa.bombeiro);
Da += '<fieldset data-arq-so="1" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Caderno de interiores</b></legend>' +
'<label style="display:block"><input type="checkbox" data-arq-int="ativo"' + B(xa.interiores && xa.interiores.ativo) + "> Gerar o caderno de interiores (planta de móveis + vistas por ambiente, folhas A3)</label>" +
'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:4px">' +
'<div><div class="muted" style="font-size:12px;margin:0 0 4px">Ambientes (já marcados: os que têm mobiliário ou marcenaria; marque outros e sai a planta e as vistas das paredes, com aviso):</div>' + C(wa, xa) + "</div>" +
'<div><div class="muted" style="font-size:12px;margin:0 0 4px">Folhas de cada ambiente:</div>' + E(xa) + "</div></div></fieldset>";
return Da + '</div><div data-arq="msg" class="muted" style="margin-top:8px;font-size:12.5px"></div>';
}
function G(wa, xa) {
var ya = m(xa), za = function (Ma) { return wa.querySelector(Ma); }, Aa = function (Ma) { return Array.prototype.slice.call(wa.querySelectorAll(Ma)); };
function Ba(Ma) { var Na = za('[data-arq="' + Ma + '"]'); return Na ? Na.value : null; }
if (Ba("jogo") != null) ya.jogo = Ba("jogo");
if (Ba("formato") != null) ya.formato = Ba("formato");
if (Ba("escala") != null) ya.escala = Ba("escala") === "auto" ? "auto" : +Ba("escala");
if (Ba("prefixo") != null) ya.prefixo = Ba("prefixo");
if (Ba("revisao") != null) ya.revisao = Ba("revisao");
if (Ba("descrev") != null) ya.descricaoRevisao = Ba("descrev");
if (Ba("municipio") != null) ya.municipio = Ba("municipio");
if (Ba("rua") != null) ya.rua = Ba("rua");
var Ca = za('[data-arq="cotasint"]'); if (Ca) ya.cotasInternas = !!Ca.checked;
var Da = za('[data-arq="beiral"]'); if (Da) ya.beiralNaProjecao = !!Da.checked;
var Ea = { nome: "", ocupacaoMax: Ba("ocup"), permeavelMin: Ba("perm"), aproveitamentoMax: Ba("ca"), conferir: false };
["ocupacaoMax", "permeavelMin", "aproveitamentoMax"].forEach(function (Ma) { Ea[Ma] = Ea[Ma] == null || String(Ea[Ma]).trim() === "" ? null : +String(Ea[Ma]).replace(",", "."); });
ya.limites = Ea;
var Fa = za('[data-arq-int="ativo"]'), Ga = Aa("[data-arq-int-amb]");
var Ha = {}; Aa("[data-arq-int-f]").forEach(function (Ma) { Ha[Ma.getAttribute("data-arq-int-f")] = !!Ma.checked; });
if (Fa) { ya.interiores = { folhas: Ha, ativo: !!Fa.checked, ambientes: Ga.length ? Ga.filter(function (Ma) { return Ma.checked; }).map(function (Ma) { return Ma.getAttribute("data-arq-int-amb"); }) : null, prefixo: (xa && xa.interiores && xa.interiores.prefixo) || "INT" }; }
ya.conjuntos = ya.conjuntos || {}; Aa("[data-arq-cj]").forEach(function (Ma) { ya.conjuntos[Ma.getAttribute("data-arq-cj")] = !!Ma.checked; });
if (M() && za('[data-leg="prefeitura"]')) { var Ia = M().daTela(wa, xa && xa.legal); if (Ia && (Ia.prefeitura || (xa && xa.legal))) ya.legal = Ia; }
if (J() && za('[data-bom="uf"]')) { var Ja = J().daTela(wa, xa && xa.bombeiro); if (Ja && (ya.jogo === "bombeiro" || (xa && xa.bombeiro))) ya.bombeiro = Ja; }
if (K() && (ya.jogo === "acessibilidade" || (xa && xa.acessibilidade))) { var Ka = K().daTela(wa, xa && xa.acessibilidade); if (Ka) ya.acessibilidade = Ka; }
if (L() && (ya.jogo === "escadas" || (xa && xa.escadas))) { var La = L().daTela(wa, xa && xa.escadas); if (La) ya.escadas = La; }
if (ya.jogo !== "executivo") ya.conjuntos.executiva = false;
return c().normalizarConfig(ya);
}
function H(wa) {
var xa = wa.querySelector('[data-arq="jogo"]'), ya = wa.querySelector('[data-arq-cj="executiva"]');
if (!xa || !ya) return false;
var za = xa.value === "legal" || xa.value === "bombeiro" || xa.value === "acessibilidade" || xa.value === "escadas"; if (za) ya.checked = false; ya.disabled = za;
var Aa = za && xa.value !== "legal"; if (wa.querySelectorAll) Array.prototype.forEach.call(wa.querySelectorAll("[data-arq-so]"), function (Ba) { Ba.style.display = Aa ? "none" : ""; });
return za;
}
function I(wa, xa, ya) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var za = TesteModulo.marcarArquivo(wa, xa, ya, ""); if (!za) return false; wa = za.nome; xa = za.dados; }
var Aa = a.document; if (!Aa) return false;
try { var Ba = new Blob([xa], { type: ya }), Ca = URL.createObjectURL(Ba), Da = Aa.createElement("a"); Da.href = Ca; Da.download = wa; Aa.body.appendChild(Da); Da.click(); Da.remove(); setTimeout(function () { URL.revokeObjectURL(Ca); }, 5000); return true; } catch (Ea) { return false; }
}
function J() { return b("PscipUI", "./pscipui.js"); }
function K() { return b("AcsFolhasUI", "./acsfolhasui.js"); }
function L() { return b("EscFolhasUI", "./escfolhasui.js"); }
function M() { return b("LegalMunUI", "./legalmunui.js"); }
function N(wa, xa) { try { if (a.UI && a.UI.toast) a.UI.toast(wa, xa || "info"); } catch (ya) { } }
var O = "DWG só no app instalado; o DXF abre no AutoCAD (Salvar como → DWG).";
function P() { return typeof a.fetch === "function" ? a.fetch.bind(a) : null; }
function Q(wa, xa, ya, za) {
ya = ya || {};
if (typeof a.AbortController !== "function") return wa(xa, ya);
var Aa = new a.AbortController(), Ba = setTimeout(function () { try { Aa.abort(); } catch (Ca) { } }, za);
ya.signal = Aa.signal;
return wa(xa, ya).then(function (Ca) { clearTimeout(Ba); return Ca; }, function (Ca) { clearTimeout(Ba); throw Ca; });
}
function R(wa) {
var xa = (wa && wa.buscar) || P();
if (!xa) return Promise.resolve({ disponivel: false, motivo: O });
return Q(xa, "/__dwg/gerar-status", { cache: "no-store" }, 15000).then(function (ya) { return ya && ya.ok ? ya.json() : null; }).then(function (ya) {
if (ya && ya.disponivel === true) return { disponivel: true, conversor: ya.conversor || "LibreDWG" };
if (ya && ya.preparar === true) return { disponivel: true, preparar: true, conversor: "LibreDWG" };
return { disponivel: false, motivo: O, detalhe: ya && ya.motivo ? String(ya.motivo) : "" };
}, function () { return { disponivel: false, motivo: O }; });
}
var S = "Preparando o conversor DWG (só na primeira vez, ~12 MB)…";
function T(wa) {
wa = wa || {};
var xa = wa.buscar || P(); if (!xa) return Promise.resolve({ ok: false, erro: O });
var ya = wa.espera === undefined ? 1500 : wa.espera, za = wa.limite || 200;
function Aa() { return Q(xa, "/__dwg/gerar-status", { cache: "no-store" }, 15000).then(function (Ca) { return Ca && Ca.ok ? Ca.json() : null; }); }
function Ba(Ca) { return { ok: false, erro: (Ca && Ca.motivo ? String(Ca.motivo) : "O conversor DWG não ficou pronto.") + " O DXF continua disponível e abre no AutoCAD." }; }
return Aa().then(function (Ca) {
if (Ca && Ca.disponivel === true) return { ok: true };
if (!Ca || (!Ca.preparar && Ca.estado !== "baixando")) return Ba(Ca);
N(S, "info");
var Da = Ca.estado === "baixando" ? Promise.resolve() : Q(xa, "/__dwg/preparar", { method: "POST" }, 15000);
return Da.then(function () {
var Ea = 0;
function Fa() {
return new Promise(function (Ga) { setTimeout(Ga, ya); }).then(Aa).then(function (Ga) {
if (Ga && Ga.disponivel === true) return { ok: true };
if (Ga && Ga.estado === "baixando" && ++Ea < za) return Fa();
return Ba(Ga);
});
}
return Fa();
});
}).then(null, function () { return { ok: false, erro: "Sem conexão com o servidor local para preparar o DWG. O DXF continua disponível e abre no AutoCAD." }; });
}
function U(wa, xa) {
xa = xa || {};
var ya = b("ArqCad", "./arqcad.js"), za = c();
if (!ya || !za || !wa || !wa.ok) return Promise.resolve({ ok: false, erro: "Sem pranchas geradas para converter em DWG." });
var Aa = za.nomeArquivo(wa.cliente, za.nomeJogo(wa), wa.revisao), Ba = null;
try { Ba = ya.paraCad(wa, { dxfNome: Aa + ".dxf", dwgNome: Aa + ".dwg" }); } catch (Ea) { return Promise.resolve({ ok: false, erro: "O arquivo CAD não montou: " + (Ea && Ea.message ? Ea.message : Ea) }); }
if (!Ba) return Promise.resolve({ ok: false, erro: "O arquivo CAD não montou." });
var Ca = xa.postar || function (Ea) {
var Fa = P(); if (!Fa) return Promise.resolve({ ok: false, erro: O });
return T({ buscar: Fa }).then(function (Ga) { return Ga.ok ? Da(Fa, Ea) : Ga; });
};
function Da(Ea, Fa) {
return Q(Ea, "/__dwg/gerar", { method: "POST", headers: { "Content-Type": "application/dxf" }, body: Fa }, 260000).then(function (Ga) {
if (!Ga.ok) return Ga.json().then(function (Ha) { return { ok: false, erro: (Ha && Ha.erro) || ("o conversor respondeu " + Ga.status) }; }, function () { return { ok: false, erro: O }; });
return Ga.arrayBuffer().then(function (Ha) { return { ok: true, bytes: new Uint8Array(Ha), avisos: +Ga.headers.get("X-Avisos") || 0 }; });
}, function () { return { ok: false, erro: O }; });
}
return Ca(Ba.dxfDwg || Ba.dxf).then(function (Ea) {
if (!Ea || !Ea.ok || !Ea.bytes) return { ok: false, erro: (Ea && Ea.erro) || "O conversor não devolveu o DWG." };
var Fa = Ea.bytes;
if (Fa.length < 256 || String.fromCharCode(Fa[0], Fa[1], Fa[2], Fa[3], Fa[4], Fa[5]) !== "AC1015") return { ok: false, erro: "O conversor devolveu um arquivo que não é DWG." };
var Ga = ya.zipDwg(Ba, Fa);
return Ga ? { ok: true, zip: Ga, nome: Aa + "-DWG.zip", avisos: Ea.avisos || 0, dwg: Fa } : { ok: false, erro: "O ZIP do DWG não montou." };
}, function (Ea) { return { ok: false, erro: "Falha ao converter em DWG: " + (Ea && Ea.message ? Ea.message : Ea) }; });
}
var V = "Instalar as penas no AutoCAD só funciona no app instalado; copie o .ctb do ZIP para a pasta Plot Styles (comando STYLESMANAGER no AutoCAD).";
function W(wa, xa) {
xa = xa || {};
var ya = b("ArqCad", "./arqcad.js");
if (!ya || !wa || !wa.ok) return Promise.resolve({ ok: false, mensagem: "Gere as pranchas uma vez antes (as penas saem dessa geração)." });
var za = null; try { za = ya.paraCad(wa, { dxfNome: "x.dxf" }); } catch (Ba) { za = null; }
if (!za || !za.ctb) return Promise.resolve({ ok: false, mensagem: "O plot style (CTB) não montou." });
var Aa = xa.postar || function (Ba, Ca) {
var Da = P(); if (!Da) return Promise.resolve({ ok: false, status: 0, json: null });
return Q(Da, "/__dwg/instalar-ctb", { method: "POST", headers: { "Content-Type": "application/octet-stream", "X-Ctb-Nome": encodeURIComponent(Ca) }, body: Ba }, 20000)
.then(function (Ea) { return Ea.json().then(function (Fa) { return { ok: Ea.ok, status: Ea.status, json: Fa }; }, function () { return { ok: false, status: Ea.status, json: null }; }); }, function () { return { ok: false, status: 0, json: null }; });
};
return Aa(za.ctb, za.ctbNome).then(function (Ba) {
var Ca = Ba && Ba.json;
if (!Ca) return { ok: false, mensagem: V };
if (!Ca.ok) return { ok: false, mensagem: String(Ca.erro || V) };
var Da = { novo: "instalado", igual: "já estava", atualizado: "atualizado (o seu estava diferente: ficou cópia .bak)", erro: "falhou" };
var Ea = (Ca.instalados || []).map(function (Fa) { return Fa.versao + " — " + (Da[Fa.acao] || Fa.acao); });
return { ok: true, instalados: Ca.instalados || [], mensagem: "Penas RA (" + za.ctbNome + "): " + Ea.join("; ") + ". Feche e abra o DWG de novo." };
});
}
function X(wa) {
if (!wa || !wa.querySelector) return Promise.resolve(null);
var xa = wa.querySelector('[data-arq-out="dwg"]'), ya = wa.querySelector('[data-arq="dwg-aviso"]');
return R().then(function (za) {
if (xa) { xa.disabled = !za.disponivel; xa.checked = false; }
if (ya) ya.textContent = za.disponivel && za.preparar ? "Na primeira vez o OrcaPRO baixa o conversor DWG (~12 MB, uma só vez) e depois gera. Sem internet, use o DXF." : za.disponivel ? "Gera o DWG neste computador (" + za.conversor + "). Leva alguns segundos." : za.motivo;
return za;
});
}
function Y(wa) { return (wa.prefixo || "ARQ") + "-" + (wa.revisao || "R00") + ({ legal: " projeto legal", bombeiro: " projeto do Bombeiro", acessibilidade: " projeto de acessibilidade", escadas: " escadas e rampas" }[wa.jogo] || " projeto de arquitetura"); }
function Z(wa, xa, ya) {
var za = c(); ya = ya || { pdf: true, dxf: true, abas: true };
if (!za) return { ok: false, avisos: ["js/arqpranchas.js não carregou."] };
if (!wa || !wa.modelo || !wa.modelo.estado) return { ok: false, avisos: ["Abra o modelo da obra no BIM: sem modelo não há o que apresentar."] };
var Aa = za.normalizarConfig(xa), Ba = za.gerar(wa.modelo, t(wa, Aa));
o.r = Ba; o.ctx = wa; o.cfg = Aa;
if (!Ba || !Ba.ok) return Ba || { ok: false, avisos: [] };
if (ya.abas && !y(Ba, wa)) return { ok: false, cancelado: true, folhas: [], avisos: ["Geração cancelada: as folhas ficaram como estavam."] };
s(wa.obraKey, Aa);
var Ca = Y(Ba), Da = z(Ba, wa);
Ba.arquivos = [];
function Ea(La, Ma, Na, Oa) { return Ba.legal && M() ? M().barrar(Ba, La, Ma, Na, Oa) : false; }
if (ya.pdf) { var Fa = za.exportar(Da, "pdf"); if (Fa && !Ea(Ca + ".pdf", Fa, "pdf") && I(Ca + ".pdf", Fa, "application/pdf")) Ba.arquivos.push(Ca + ".pdf"); }
if (ya.dxf) { var Ga = za.exportar(Da, "dxf"); if (Ga && !Ea(Ca + ".dxf", Ga, "dxf") && I(Ca + ".dxf", Ga, "application/dxf")) Ba.arquivos.push(Ca + ".dxf"); }
if (ya.cad) { var Ha = za.exportar(Da, "cad"), Ia = za.nomeArquivo(Ba.cliente, za.nomeJogo(Ba), Ba.revisao) + "-CAD.zip"; if (Ha && I(Ia, Ha, "application/zip")) Ba.arquivos.push(Ia); }
if (ya.dwg) {
Ba.dwgPromessa = U(Da, { postar: ya.dwgPostar }).then(function (La) {
if (La.ok && Ea(La.nome, La.zip, "dwg", La.dwg)) { N("O DWG passou do limite da prefeitura: use Reduzir na conferência.", "aviso"); return La; }
if (La.ok && I(La.nome, La.zip, "application/zip")) { Ba.arquivos.push(La.nome); N("DWG gerado: " + La.nome + (La.avisos ? " · " + La.avisos + " aviso(s) do conversor" : ""), La.avisos ? "aviso" : "ok"); }
else N("DWG não saiu: " + (La.erro || "falha ao baixar") + (/DWG só no app/.test(La.erro || "") ? "" : " O DXF continua disponível e abre no AutoCAD."), "aviso");
return La;
});
}
if (ya.pdfFolhas) za.arquivosPorFolha(Da).forEach(function (La) { if (I(La.nome, La.dados, "application/pdf")) Ba.arquivos.push(La.nome); });
if (ya.zip) { var Ja = za.zipDasFolhas(Da), Ka = za.nomeArquivo(Ba.cliente, za.nomeJogo(Ba), Ba.revisao) + ".zip"; if (Ja && I(Ka, Ja, "application/zip")) Ba.arquivos.push(Ka); }
if (ya.abas) Ba.abas = aa(Ba, wa);
return Ba;
}
function _(wa, xa, ya) {
var za = d(); if (!za) return { ok: false, avisos: ["js/arqcaderno.js não carregou."] };
if (!wa || !wa.modelo || !wa.modelo.estado) return { ok: false, avisos: ["Abra o modelo da obra no BIM: sem modelo não há o que apresentar."] };
var Aa = c().normalizarConfig(xa), Ba = t(wa, Aa);
if (wa.obra && wa.obra.paleta && typeof wa.obra.paleta === "object") Ba.paleta = wa.obra.paleta;
Ba.versao = ya === "cliente" ? "cliente" : "completa";
var Ca = za.gerar(wa.modelo, Ba);
if (!Ca || !Ca.ok) return Ca || { ok: false, avisos: [] };
Ca.arquivos = [];
var Da = za.exportar(Ca, "pdf"); if (Da && I(Ca.nomeArquivo + ".pdf", Da, "application/pdf")) Ca.arquivos.push(Ca.nomeArquivo + ".pdf");
o.caderno = Ca;
return Ca;
}
function $(wa, xa) {
var ya = j(wa && wa.folhas).filter(function (Aa) { return /^int-/.test(String(Aa.tipo || "")); }), za = j(wa && wa.avisos).filter(function (Aa) { return /^Caderno de interiores/.test(String(Aa)); });
if (!(xa && xa.interiores && xa.interiores.ativo)) return "Caderno de interiores DESLIGADO (marque \"Gerar o caderno de interiores\") · ";
if (!ya.length) return "Caderno de interiores SEM FOLHA: " + (za[0] || "veja os avisos") + " · ";
return "Caderno de interiores: " + ya.length + " folha(s)" + (za.length ? " (" + za.length + " ambiente(s) com aviso)" : "") + " · ";
}
function aa(wa, xa) {
var ya = a.BimFolhaUI; if (!ya || !ya.salvarRegistro || !a.Store) return null;
var za = []; try { za = j(ya.registros()); } catch (Da) { za = []; }
var Aa = za.filter(function (Da) { return Da && Da.origem === "arq" && String(Da.obraId || "") === String((xa && xa.obraId) || ""); })[0] || null;
var Ba = ya.salvarRegistro(v(wa, Aa, xa && xa.obraId != null ? xa.obraId : (xa && xa.obraKey)));
if (!Ba) return null;
ya._imagensExternas = ya._imagensExternas || {};
wa.folhas.forEach(function (Da) { ya._imagensExternas["arqsvg:" + Da.id] = A(Da.svg); });
var Ca = ya.idFolha(Ba.id, "arq-" + wa.folhas[0].id);
try { if (ya.ativo && ya.ativo()) ya.abrir(Ca); } catch (Da) { }
return { registro: Ba.id, primeira: Ca, folhas: wa.folhas.length };
}
function ba(wa, xa, ya, za, Aa) {
var Ba = c().normalizarConfig(xa), Ca = o.r;
Ba.fixos = Ba.fixos || {};
Ba.fixos[ya] = { folha: Math.max(1, Math.round(+za.folha || 1)), x: +za.x || 0, y: +za.y || 0 };
if (Ca && Ca.diagrama && Ca.diagrama.formato) Ba.arranjoFormato = Ca.diagrama.formato;
return Z(wa, Ba, Aa || { pdf: false, dxf: false, abas: true });
}
function ca(wa, xa, ya, za) { var Aa = c().normalizarConfig(xa); delete Aa.fixos[ya]; return Z(wa, Aa, za || { pdf: false, dxf: false, abas: true }); }
function da(wa, xa, ya) { var za = c().normalizarConfig(xa); za.fixos = {}; za.arranjoFormato = null; return Z(wa, za, ya || { pdf: false, dxf: false, abas: true }); }
function ea(wa, xa) {
var ya = wa && wa.diagrama, za = '<div data-arq="arranjo" style="font-size:12.5px"><div class="muted">Formato ' + l(ya ? ya.formato : "") + " · ocupação média " + (ya ? Math.round(ya.ocupacaoMedia * 100) : 0) + ' % · x e y em mm a partir do canto da área útil da folha. Bloco marcado "fixar" fica onde você pôs; o resto se re-organiza.</div><table style="width:100%;margin-top:6px"><tr><th align="left">Desenho</th><th>Folha</th><th>X</th><th>Y</th><th>Fixar</th></tr>';
j(ya && ya.folhas).forEach(function (Aa, Ba) {
j(Aa.blocos).forEach(function (Ca) {
za += '<tr data-arq-bloco="' + l(Ca.id) + '"><td>' + l(Ca.titulo || Ca.id) + ' <span class="muted">(' + l(Aa.numero) + ")</span></td>" +
'<td><input data-k="folha" value="' + (Ba + 1) + '" size="3"></td><td><input data-k="x" value="' + Math.round(Ca.x) + '" size="5"></td><td><input data-k="y" value="' + Math.round(Ca.y) + '" size="5"></td>' +
'<td><input type="checkbox" data-k="fixo"' + (Ca.fixo || (xa.fixos && xa.fixos[Ca.id]) ? " checked" : "") + "></td></tr>";
});
});
return za + "</table></div>";
}
function fa(wa) {
var xa = {};
Array.prototype.forEach.call(wa.querySelectorAll("[data-arq-bloco]"), function (ya) {
var za = function (Aa) { return ya.querySelector('[data-k="' + Aa + '"]'); };
if (za("fixo") && za("fixo").checked) xa[ya.getAttribute("data-arq-bloco")] = { folha: +za("folha").value, x: +za("x").value, y: +za("y").value };
});
return xa;
}
function ga(wa) {
var xa = wa && wa.diagrama, ya = { versao: 1, folhas: [] }, za = {};
j(xa && xa.folhas).forEach(function (Aa) { j(Aa.blocos).forEach(function (Ba) { var Ca = Ba.titulo || Ba.id; za[Ca] = (za[Ca] || 0) + 1; }); });
j(xa && xa.folhas).forEach(function (Aa, Ba) {
var Ca = j(wa.folhas).filter(function (Da) { return Da.numero === Aa.numero; })[0] || {};
ya.folhas.push({ id: Aa.numero, titulo: Ca.titulo || "", formato: Aa.formato || (xa && xa.formato) || "A1", orientacao: "paisagem",
blocos: j(Aa.blocos).map(function (Da) { return { id: Da.id, desenho: za[Da.titulo || Da.id] > 1 ? (Da.titulo || Da.id) + " (" + (String(Da.id).indexOf(":") >= 0 ? String(Da.id).split(":").slice(1).join(":") : String(Da.id)) + ")" : (Da.titulo || Da.id), x: Da.x, y: Da.y, w: Da.w, h: Da.h, escala: "", fixo: !!Da.fixo }; }) });
});
return ya;
}
function ha(wa, xa) {
var ya = h(), za = ya && ya.geometria ? ya.geometria(wa, xa === "retrato" ? "retrato" : "paisagem", "RA") : null;
if (!za) return { w: 300, h: 200 };
return { w: za.area.w, h: za.area.h, papel: { w: za.papel.w, h: za.papel.h, x: za.area.x, y: za.area.y }, carimboPapel: za.carimbo ? { x: za.carimbo.x, y: za.carimbo.y, w: za.carimbo.w, h: za.carimbo.h } : null };
}
function ia(wa) { var xa = {}; j(wa && wa.folhas).forEach(function (ya) { if (ya.svg) xa[ya.numero] = A(ya.svg); }); return xa; }
function ja(wa, xa) {
var ya = c().normalizarConfig(wa), za = {};
Object.keys(ya.fixos || {}).forEach(function (Aa) { if (/^int:/.test(Aa)) za[Aa] = ya.fixos[Aa]; });
Object.keys(xa.fixos || {}).forEach(function (Aa) { za[Aa] = xa.fixos[Aa]; });
ya.fixos = za; ya.formatosFolha = xa.formatosFolha || {}; ya.arranjoFormato = xa.arranjoFormato || null;
return c().normalizarConfig(ya);
}
function ka(wa, xa, ya) {
var za = ja(o.cfg || q(wa.obraKey), xa.config);
var Aa = Z(wa, za, ya || { pdf: false, dxf: false, abas: true });
if (!Aa || !Aa.ok) { N("Não regerei as folhas: " + j(Aa && Aa.avisos).join(" "), "aviso"); return false; }
return { conjunto: ga(Aa), miniaturas: ia(Aa), r: Aa };
}
function la(wa) {
var xa = i(), ya = o.r;
wa = wa || o.ctx || oa();
if (ya && ya.bombeiro) { N("As folhas do Bombeiro têm arranjo próprio. O editor vale para as pranchas de arquitetura.", "info"); return false; }
if (ya && ya.escadas) { N("As folhas de escadas e rampas têm arranjo próprio. O editor vale para as pranchas de arquitetura.", "info"); return false; }
if (ya && ya.acessibilidade) { N("As folhas de acessibilidade têm arranjo próprio. O editor vale para as pranchas de arquitetura.", "info"); return false; }
if (ya && ya.legal) { N("As folhas da prefeitura têm arranjo próprio, com o selo no lugar certo. O editor vale para as pranchas de arquitetura.", "info"); return false; }
if (!xa || !xa.abrir) return false;
if (!wa || !wa.modelo) { N("Abra o modelo da obra no BIM antes de editar as folhas.", "aviso"); return false; }
if (!ya || !ya.diagrama) { ya = Z(wa, q(wa.obraKey), { pdf: false, dxf: false, abas: false }); }
if (!ya || !ya.ok || !ya.diagrama) { N("Não consegui gerar as pranchas para abrir o editor: " + j(ya && ya.avisos).join(" "), "aviso"); return false; }
var za = o.cfg || q(wa.obraKey);
var Aa = xa.abrir({
titulo: "Editor de folhas — arquitetura", conjunto: ga(ya), areaDe: ha, formatoBase: (ya.diagrama && ya.diagrama.formato) || "A1", miniaturas: ia(ya),
onSalvar: function (Ba) { return ka(wa, Ba); },
onPDF: function (Ba) {
var Ca = ka(wa, Ba, { pdf: false, dxf: false, abas: true }); if (!Ca) return;
var Da = c().exportar(Ca.r, "pdf"), Ea = (Ca.r.prefixo || "ARQ") + "-" + (Ca.r.revisao || "R00") + " projeto de arquitetura";
if (Da && I(Ea + ".pdf", Da, "application/pdf")) N("PDF gerado com o arranjo salvo: " + Ea + ".pdf", "ok"); else N("O PDF não saiu.", "aviso");
},
onReorganizar: function () { var Ba = c().normalizarConfig(o.cfg || za); Ba.fixos = {}; Ba.formatosFolha = {}; Ba.arranjoFormato = null; var Ca = Z(wa, Ba, { pdf: false, dxf: false, abas: false }); return Ca && Ca.ok ? ga(Ca) : null; }
});
return !!Aa;
}
function ma(wa) {
if (i() && i().abrir) return la(wa);
return na(wa);
}
function na(wa) {
var xa = a.UI; if (!xa || !xa.modal) return false;
wa = wa || o.ctx || oa();
var ya = o.r; if (!ya || !ya.diagrama) { N("Gere as pranchas de arquitetura primeiro: o arranjo sai delas.", "aviso"); return false; }
var za = o.cfg || q(wa.obraKey);
xa.modal("Arranjo das folhas de arquitetura", ea(ya, za), [
{ texto: "Fechar", classe: "ghost", onClick: function () { xa.fecharModal(); } },
{ texto: "Reorganizar", onClick: function () { var Aa = da(wa, za); xa.fecharModal(); N("Arranjo refeito: " + (Aa && Aa.folhas ? Aa.folhas.length : 0) + " folha(s).", "ok"); } },
{ texto: "Aplicar", classe: "primary", onClick: function () {
var Aa = a.document.querySelector('[data-arq="arranjo"]').parentNode, Ba = c().normalizarConfig(za); Ba.fixos = fa(Aa); Ba.arranjoFormato = ya.diagrama.formato;
var Ca = Z(wa, Ba, { pdf: false, dxf: false, abas: true }); xa.fecharModal(); if (Ca && Ca.cancelado) { N(Ca.avisos[0], "info"); return; } N("Arranjo aplicado: " + (Ca && Ca.folhas ? Ca.folhas.length : 0) + " folha(s).", "ok");
} }
]);
return true;
}
function oa() {
var wa = a.BIM, xa = null; try { xa = wa && wa.editarEstado ? wa.editarEstado() : null; } catch (Da) { xa = null; }
var ya = {}, za = {}, Aa = null, Ba = a.Gestao, Ca = [];
try { if (a.Empresa && a.Empresa.dados) ya = a.Empresa.dados() || {}; if (a.Empresa && a.Empresa.logo) Aa = a.Empresa.logo(); } catch (Da) { }
try { if (Ba && Ba._bimSel && a.Store && a.Auth) za = a.Store.obter(a.Auth.empresaId(), "obras", Ba._bimSel) || {}; } catch (Da) { }
try { j(a.BimEdit && a.BimEdit.niveisAtuais ? a.BimEdit.niveisAtuais() : []).forEach(function (Da) { if (Da && isFinite(Da.elevacao) && !/terreno|funda|sondag|cobertura|telhado/i.test(Da.nome || "")) Ca.push({ nome: Da.nome || "Nível", cota: Da.elevacao }); }); } catch (Da) { }
return { modelo: xa ? { estado: xa.estado, ops: (wa.editarOps ? wa.editarOps() : null), avaliarFam: function (Da, Ea, Fa) { return wa.familiaAvaliar(Da, Ea, Fa); }, categoriaFam: function (Da) { return wa.familiaCategoria ? wa.familiaCategoria(Da) : null; } } : null, pavimentos: Ca, empresa: ya, obra: za, logo: Aa,
obraKey: String((Ba && Ba._bimSel) || "geral"), obraId: String((Ba && Ba._bimSel) || "") };
}
var pa = { pdf: "application/pdf", dxf: "application/dxf", dwg: "application/zip" };
function qa(wa, xa, ya) {
function za(Aa) {
var Ba = t(wa, xa), Ca = {}; Object.keys(Ba.legal).forEach(function (Ea) { Ca[Ea] = Ba.legal[Ea]; }); Ca.hachuraAberta = true; Ba.legal = Ca;
var Da = c().gerar(wa.modelo, Ba); if (!Da || !Da.ok) return null; Da = z(Da, wa);
if (Aa === "dxf") return c().exportar(Da, "dxf");
return U(Da).then(function (Ea) { return Ea.ok ? { dados: Ea.zip, medir: Ea.dwg } : null; });
}
return Promise.resolve(ya.dwgPromessa).then(function () { return M().resultado(ya, { regerar: za, baixar: function (Aa, Ba, Ca) { return I(Aa, Ba, pa[Ca] || "application/octet-stream"); } }); });
}
function ra(wa) {
return Promise.resolve(wa.dwgPromessa).then(function () { return J().resultado(wa, { quadros: function (xa) { var ya = b("Pscip", "./pscip.js"), za = ya && ya.anexos(xa), Aa = za && c().exportar(za, "pdf"), Ba = Y(xa) + " quadros-resumo.pdf"; if (Aa && I(Ba, Aa, "application/pdf")) N("Quadros-resumo: " + Ba, "ok"); },
mostrar: function (xa) { try { if (a.ProblemaCard) a.ProblemaCard.mostrarNo3D(xa); } catch (ya) { } } }); });
}
function sa(wa, xa, ya) {
if (ya.bombeiro && J()) setTimeout(function () { ra(ya); }, 0);
if (ya.escadas && L()) setTimeout(function () { Promise.resolve(ya.dwgPromessa).then(function () { L().resultado(ya, { mostrar: function (za) { try { if (a.ProblemaCard) a.ProblemaCard.mostrarNo3D(za); } catch (Aa) { } } }); }); }, 0);
if (ya.acessibilidade && K()) setTimeout(function () { Promise.resolve(ya.dwgPromessa).then(function () { K().resultado(ya, { mostrar: function (za) { try { if (a.ProblemaCard) a.ProblemaCard.mostrarNo3D(za); } catch (Aa) { } } }); }); }, 0);
if (ya.legal && M()) setTimeout(function () { qa(wa, xa, ya); }, 0);
}
function ta(wa, xa) {
var ya = a.UI; if (!ya || !ya.modal) return false;
wa = wa || oa();
if (!wa.modelo) { N("Abra o modelo da obra no BIM antes de gerar as pranchas de arquitetura.", "aviso"); return false; }
var za = q(wa.obraKey); if (xa) { za = c().normalizarConfig(za); za.jogo = xa; }
ya.modal(xa === "bombeiro" ? "Gerar folhas do Corpo de Bombeiros" : xa === "acessibilidade" ? "Gerar folhas de acessibilidade" : xa === "escadas" ? "Gerar folhas de escadas e rampas" : "Gerar pranchas de arquitetura — reforma e ampliação", F(wa, za), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { ya.fecharModal(); } },
{ texto: "Arranjo…", classe: "ghost", onClick: function () { ya.fecharModal(); ma(wa); } },
{ texto: "Caderno executivo (A3)", classe: "ghost", onClick: function () {
var Ga = a.document.querySelector('[data-arq="tela"]').parentNode, Ha = G(Ga, za), Ia = Ga.querySelector('[data-arq="msg"]'), Ja = null;
try { Ja = _(wa, Ha, "completa"); } catch (La) { Ja = { ok: false, avisos: [La && La.message ? La.message : String(La)] }; }
if (!Ja || !Ja.ok) { if (Ia) Ia.textContent = "O caderno não saiu: " + j(Ja && Ja.avisos).join(" "); return; }
ya.fecharModal(); var Ka = Ja.verificacao || {};
N("Caderno executivo: " + Ja.paginas.length + " página(s) A3 · " + (Ja.arquivos[0] || "PDF não baixado") + " · sobreposição " + Ka.total + (j(Ja.avisos).length ? " · " + Ja.avisos.length + " aviso(s)" : ""), Ka.total ? "aviso" : "ok");
} },
{ texto: "Padrão", onClick: function () { s(wa.obraKey, c().configPadrao()); ya.fecharModal(); ta(wa); } },
{ texto: "Gerar pranchas", classe: "primary", onClick: function () {
var Ga = a.document.querySelector('[data-arq="tela"]').parentNode, Ha = G(Ga, za), Ia = Ga.querySelector('[data-arq="msg"]');
var Ja = {}; Array.prototype.forEach.call(Ga.querySelectorAll("[data-arq-out]"), function (Ma) { Ja[Ma.getAttribute("data-arq-out")] = !!Ma.checked; });
var Ka = null; try { Ka = Z(wa, Ha, Ja); } catch (Ma) { Ka = { ok: false, avisos: [Ma && Ma.message ? Ma.message : String(Ma)] }; }
if (!Ka || !Ka.ok) { if (Ia) Ia.textContent = "Não gerou: " + j(Ka && Ka.avisos).join(" "); return; }
ya.fecharModal();
var La = Ka.verificacao || {};
sa(wa, Ha, Ka);
if (Ka.diagrama && i() && i().abrir) setTimeout(function () { la(wa); }, 0);
N($(Ka, Ha) + Ka.folhas.length + " folha(s) de arquitetura · sobreposição: texto×texto " + La.textoTexto + ", texto×linha " + La.textoLinha + ", fora da moldura " + La.foraJanela + (j(Ka.avisos).length ? " · " + Ka.avisos.length + " aviso(s)" : ""), La.total ? "aviso" : "ok");
} }
]);
try { var Aa = a.document.querySelector('[data-arq="tela"]'); X(Aa && Aa.parentNode); } catch (Ga) { }
try {
var Ba = a.document.querySelector('[data-arq="tela"]'), Ca = Ba && Ba.parentNode && Ba.parentNode.querySelector('[data-arq="jogo"]');
if (Ca) Ca.addEventListener('change', function () { H(Ba.parentNode); }); if (Ca && Ca.value !== "executivo") H(Ba.parentNode);
if (Ba && M()) M().ligar(Ba.parentNode);
if (Ba && K()) K().ligar(Ba.parentNode);
if (Ba && J()) J().ligar(Ba.parentNode, { dados: function () { if (a.IncAcsUI && a.IncAcsUI.dados) a.IncAcsUI.dados(); } });
} catch (Ga) { }
try {
var Da = a.document.querySelector('[data-arq="tela"]'), Ea = Da && Da.parentNode && Da.parentNode.querySelector('[data-arq="instalar-ctb"]'), Fa = Da && Da.parentNode && Da.parentNode.querySelector('[data-arq="ctb-msg"]');
if (Ea) Ea.addEventListener('click', function () { Ea.disabled = true; W(o.r).then(function (Ga) { Ea.disabled = false; if (Fa) Fa.textContent = Ga.mensagem; N(Ga.mensagem, Ga.ok ? 'ok' : 'aviso'); }); });
} catch (Ga) { }
return true;
}
function ua(wa) {
var xa = c(), ya = a.BimFolhaUI;
if (!xa || !ya) return { ok: false, motivo: "Os módulos das pranchas de arquitetura não carregaram." };
wa = wa || oa();
if (!wa || !wa.modelo || !wa.modelo.estado) return { ok: false, motivo: "Abra o modelo da obra no BIM para refazer esta folha." };
var za = null;
try { za = xa.gerar(wa.modelo, t(wa, q(wa.obraKey))); } catch (Aa) { return { ok: false, motivo: "Não consegui refazer: " + (Aa && Aa.message ? Aa.message : String(Aa)) }; }
if (!za || !za.ok || !j(za.folhas).length) return { ok: false, motivo: j(za && za.avisos).join(" ") || "O modelo não gerou folhas." };
ya._imagensExternas = ya._imagensExternas || {};
za.folhas.forEach(function (Aa) { ya._imagensExternas["arqsvg:" + Aa.id] = A(Aa.svg); });
return { ok: true, folhas: za.folhas.length };
}
var va = { abrir: ta, gerar: Z, refazerImagens: ua, gerarDwg: U, abrirResultado: sa, sondarDwg: R, prepararDwg: T, instalarCtbNoAutoCad: W, DWG_SO_NO_APP: O, gerarCaderno: _, abrirArranjo: ma, abrirEditor: la, abrirArranjoTabela: na, moverBloco: ba, soltarBloco: ca, reorganizar: da, ultimo: function () { return o; },
_int: { html: F, sincronizarExecutiva: H, ligarDwgNaTela: X, conjuntoDoDiagrama: ga, areaDeFormato: ha, aplicarConfigDoEditor: ja, salvarDoEditor: ka, resumoInteriores: $, chave: p, lerMemoria: q, gravarMemoria: s, opcoesDe: t, registroFolhas: v, configDaTela: G, html: F, ctxAtual: oa, abrirNasAbas: aa } };
a.ArqPranchasUI = va;
if (typeof module !== "undefined" && module.exports) module.exports = va;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
