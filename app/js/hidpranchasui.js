/*RA:876cfda3f4bd99f7ede38cfb3fcc960c:c3aec21d2767829ba596bd0251b5ccd2*/
(function (a) {
"use strict";
function b(na, oa) {
if (a[na]) return a[na];
if (typeof require === "function") { try { return require(oa); } catch (pa) { } }
return null;
}
function c() { return b("HidPranchas", "./hidpranchas.js"); }
function d(na) { return Array.isArray(na) ? na : []; }
function e(na) { return na == null ? "" : String(na); }
function f(na) { return e(na).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(na) { return na == null ? na : JSON.parse(JSON.stringify(na)); }
var h = "orcapro:hid:pranchas:";
var i = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto e ventilação", pluvial: "Águas pluviais", incendio: "Incêndio", industrial: "Fluidos / gás", gas: "Gás GLP (abrigo e rede embutida)", tratamento: "Tratamento" };
var j = ["auto", "20", "25", "50", "75", "100", "125"];
var k = { r: null, ctx: null };
var l = {};
function m() { Object.keys(l).forEach(function (na) { delete l[na]; }); }
function n(na) { return h + (e(na) || "geral"); }
function o(na, oa) {
var pa = oa || (a.localStorage || null), qa = null;
try { qa = pa ? JSON.parse(pa.getItem(n(na)) || "null") : null; } catch (ra) { qa = null; }
if (qa && qa.chamadaProduto === true && qa.vChamada !== 2) delete qa.chamadaProduto;
if (qa && qa.conjuntos && qa.conjuntos.plantas === false && qa.vConj !== 3) delete qa.conjuntos.plantas;
if (qa && qa.mostrarCalculo === true && qa.vCalc !== 1) delete qa.mostrarCalculo;
return c().normalizarConfig(qa || {});
}
function p(na, oa, pa) {
var qa = pa || (a.localStorage || null);
try { if (qa) { var ra = c().normalizarConfig(oa); ra.vChamada = 2; ra.vConj = 3; ra.vCalc = 1; qa.setItem(n(na), JSON.stringify(ra)); } return true; } catch (sa) { return false; }
}
function q(na) {
var oa = (na && na.sistemas) || {}, pa = ["agua_fria", "esgoto"];
["agua_quente", "pluvial", "incendio", "industrial", "gas", "tratamento"].forEach(function (qa) { if (oa[qa]) pa.push(qa); });
return pa;
}
function r() {
var na = a.BimModeloVista, oa = a.Bim2D, pa = [];
try { if (!na || !na.ativo || !na.ativo() || !na.estado) return pa; } catch (ra) { return pa; }
var qa = (na.estado() || {}).vistas || {};
Object.keys(qa).forEach(function (ra) {
var sa = qa[ra], ta = null; if (!sa || sa.tipo !== "chamada" || !sa.ret) return;
try { ta = oa && oa.def ? oa.def(ra) : null; } catch (ua) { ta = null; }
if (!ta || ta.tipo !== "planta") return;
pa.push({ id: ra, nome: sa.nome, numero: sa.numero, ret: sa.ret, nivelCota: ta.nivel && isFinite(+ta.nivel.y) ? +ta.nivel.y : null, sistemas: d(sa.hidSistemas) });
});
return pa;
}
function s(na) { return na && na.chamadas !== undefined ? d(na.chamadas) : r(); }
function t(na) {
var oa = c(); if (!oa || !na || !na.modelo) return [];
var pa = s(na);
if (pa.length && oa.ambientesDeChamadas) { try { var qa = oa.ambientesDeChamadas(pa, na.modelo.estado); if (qa.length) return qa; } catch (ra) {} }
try { return oa.ambientesAuto(na.modelo.estado, d(na.pavimentos)); } catch (ra) { return []; }
}
var u = {}, v = null;
function w() {
var na = a.HidPecas, oa = a.document; if (v || !na || !na.carregarIcones || !na.icones || !oa) return v;
v = na.carregarIcones(na.icones(), 256, null, true).then(function (pa) {
return Promise.all(Object.keys(pa || {}).map(function (qa) {
return new Promise(function (ra) {
var sa = new a.Image(); sa.onload = function () {
try { var ta = oa.createElement("canvas"), ua = /--ft$/.test(qa) ? 256 : 128; ta.width = ua; ta.height = ua; var va = ta.getContext("2d", { willReadFrequently: true }); va.fillStyle = "#ffffff"; va.fillRect(0, 0, ua, ua); va.drawImage(sa, 0, 0, ua, ua);
var wa = ta.toDataURL("image/jpeg", 0.9); u[qa] = { url: wa, jpeg: a.atob(wa.replace(/^data:image\/jpeg;base64,/, "")), pxW: ua, pxH: ua }; } catch (xa) { }
ra();
}; sa.onerror = function () { ra(); }; sa.src = pa[qa];
});
}));
}).catch(function () { return null; }).then(x);
return v;
}
function x() {
var na = a.document, oa = a.HidPranchas; if (!na || !oa || !oa.FIGURAS) return Promise.resolve(null);
return Promise.all(oa.FIGURAS.map(function (pa) {
if (u["fig:" + pa]) return null;
return new Promise(function (qa) {
var ra = new a.Image(); ra.onerror = function () { qa(); }; ra.onload = function () {
try { var sa = na.createElement("canvas"); sa.width = ra.naturalWidth; sa.height = ra.naturalHeight; var ta = sa.getContext("2d", { willReadFrequently: true }); ta.fillStyle = "#ffffff"; ta.fillRect(0, 0, sa.width, sa.height); ta.drawImage(ra, 0, 0);
var ua = sa.toDataURL("image/jpeg", 0.88); u["fig:" + pa] = { url: ua, jpeg: a.atob(ua.replace(/^data:image\/jpeg;base64,/, "")), pxW: sa.width, pxH: sa.height }; } catch (va) { }
qa();
}; ra.src = "img/" + (pa.indexOf("/") >= 0 ? "" : "hid-detalhes/") + pa + ".jpg";
});
})).then(function () { return u; });
}
var y = [["agua_fria", "AF"], ["agua_quente", "AQ"], ["esgoto", "ES"], ["pluvial", "AP"]];
function z(na, oa) {
var pa = d(na.sistemas);
return y.filter(function (qa) { return oa.indexOf(qa[0]) >= 0; }).map(function (qa) {
return '<label title="Mostrar ' + qa[1] + ' neste detalhe" style="font-size:11px"><input type="checkbox" data-hpr-chsis="' + f(na.chamada) + '" value="' + qa[0] + '"' + J(!pa.length || pa.indexOf(qa[0]) >= 0) + '>' + qa[1] + '</label>';
}).join(" ");
}
function A(na, oa) {
var pa = a.BimModeloVista; if (!pa || !pa.estado) return false;
var qa = (pa.estado().vistas || {})[oa]; if (!qa) return false;
var ra = [].slice.call(na.querySelectorAll('[data-hpr-chsis]')).filter(function (ta) { return ta.getAttribute("data-hpr-chsis") === oa; });
var sa = ra.filter(function (ta) { return ta.checked; }).map(function (ta) { return ta.value; });
if (!sa.length) { ra.forEach(function (ta) { ta.checked = true; }); sa = ra.map(function (ta) { return ta.value; }); }
if (sa.length === ra.length) delete qa.hidSistemas; else qa.hidSistemas = sa;
try { if (pa.gravar) pa.gravar(); } catch (ta) {}
return true;
}
function B(na, oa) {
var pa = (na && na.empresa) || {}, qa = (na && na.obra) || {}, ra = c().normalizarConfig(oa);
return { pavimentos: d(na && na.pavimentos), formato: ra.formato, escala: ra.escala, prefixo: ra.prefixo, revisao: ra.revisao, descricaoRevisao: ra.descricaoRevisao,
sistemas: ra.sistemas, conjuntos: ra.conjuntos, isoFormato: ra.isoFormato, nivelPlanta: ra.nivelPlanta, arquitetura: ra.arquitetura, mostrarCalculo: ra.mostrarCalculo, cotaFundo: ra.cotaFundo, etiquetasTela: ra.etiquetasTela, chamadaProduto: ra.chamadaProduto, qr: ra.qr, portal: ra.portal, perspectiva: ra.perspectiva, contexto: ra.contexto, mosaico: ra.mosaico,
empresa: pa.nome ? pa : "", responsavel: e(pa.responsavel), registro: e(pa.crea), tituloProfissional: e(pa.titulo),
obra: e(qa.nome), proprietario: e(qa.clienteNome), contratante: e(qa.clienteNome), local: e(qa.local || qa.endereco), logo: (na && na.logo) || null,
ambientes: d(na && na.ambientes).length ? na.ambientes : (s(na).length ? t(na) : undefined),
foto3d: a.BIM && a.BIM.fotoIso ? function (sa) { return a.BIM.fotoIso(sa); } : undefined, icones: u,
ajustes: a.HidPranchasEdit ? a.HidPranchasEdit.ler(na && na.obraKey) : undefined, cacheFotos: l };
}
function C(na, oa, pa, qa) {
qa = qa || {};
var ra = na.folhas.map(function (ta, ua) { return { id: "hid-" + ta.id, n: ua + 1, conteudo: ta.numero + " - " + ta.titulo, escala: ta.escala, blocos: [], imagemInteira: "hidsvg:" + ta.id, formato: ta.formato }; });
var sa = { nome: qa.nome || "Pranchas do hidrossanitário", origem: qa.origem || "hidro", formato: na.folhas[0] ? na.folhas[0].formato : "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, folhas: ra };
if (oa && oa.id) { sa.id = oa.id; sa.criadoEm = oa.criadoEm; }
sa.obraId = e(pa);
return E().manterDesenho(sa, oa, { parcial: !!qa.mesclar });
}
function D(na, oa, pa, qa) { return C(na, oa, pa, qa).reg; }
function E() { return a.Prancha || require("./prancha.js"); }
function F() { return a.FolhaPdf || (typeof require === "function" ? require("./folhapdf.js") : null); }
function G(na, oa) {
var pa = a.BimFolhaUI, qa = (oa && oa.origem) || "hidro", ra = [];
if (!pa || !pa.registros) return null;
try { ra = d(pa.registros()); } catch (sa) { ra = []; }
return ra.filter(function (sa) { return sa && sa.origem === qa; })[0] || null;
}
function H(na, oa, pa) {
var qa = G(oa, pa), ra = F(); if (!qa || !ra || !ra.comBlocos) return na;
var sa = D(na, qa, e(qa.obraId), pa), ta = {};
d(sa.folhas).forEach(function (va) { if (d(va.blocos).length && va.imagemInteira) ta[va.imagemInteira] = va.blocos; });
if (!Object.keys(ta).length) return na;
var ua = {}; Object.keys(na).forEach(function (va) { ua[va] = na[va]; });
ua.folhas = na.folhas.map(function (va) {
var wa = ta["hidsvg:" + va.id]; if (!wa) return va;
var xa = {}; Object.keys(va).forEach(function (ya) { xa[ya] = va[ya]; }); xa.svg = ra.comBlocos(va.svg, wa); return xa;
});
return ua;
}
function I(na) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(na); }
function J(na) { return na ? " checked" : ""; }
function K(na) {
var oa = d(na && na.avisos).filter(function (pa) { return pa && pa.gravidade === "erro"; });
if (!oa.length) return "";
return '<div data-hpr="errocalc" role="alert" style="grid-column:1/-1;border:1px solid var(--vermelho);border-radius:var(--raio-sm);padding:8px"><b style="color:var(--vermelho)">Antes de gerar, conferir ' + oa.length + (oa.length > 1 ? " erros" : " erro") + ' de cálculo</b> <span class="muted">(não saem escritos nas pranchas)</span>' +
'<ul style="margin:6px 0 0;padding-left:18px;max-height:140px;overflow:auto">' + oa.map(function (pa) { return "<li>" + f(pa.texto) + "</li>"; }).join("") + "</ul></div>";
}
function L(na) {
var oa = c(), pa = oa && oa.listaConfirmar ? oa.listaConfirmar(na) : [];
if (!pa.length) return "";
return '<div data-hpr="confirmar" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><b>' + pa.length + (pa.length > 1 ? " itens a confirmar" : " item a confirmar") + ' no projeto</b> <span class="muted">(não saem escritos nas pranchas; constam no memorial)</span>' +
'<ul style="margin:6px 0 0;padding-left:18px;max-height:140px;overflow:auto">' + pa.map(function (qa) { return "<li>" + f(qa) + "</li>"; }).join("") + "</ul></div>";
}
function M(na, oa) {
var pa = c(), qa = q(na.resultado), ra = t(na), sa = na.empresa || {}, ta = na.obra || {};
var ua = '<div data-hpr="tela" data-modal-largo="1" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;font-size:13px">';
ua += K(na.resultado);
ua += L(na.resultado);
ua += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Disciplinas e sistemas</b></legend>' +
qa.map(function (wa) { return '<label style="display:block"><input type="checkbox" data-hpr-sis="' + wa + '"' + J(!oa.sistemas.length || oa.sistemas.indexOf(wa) >= 0) + "> " + f(i[wa] || wa) + "</label>"; }).join("") + "</fieldset>";
ua += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Folha e escala</b></legend>' +
'<label>Folha <select data-hpr="formato">' + pa.FORMATOS.map(function (wa) { return '<option value="' + wa + '"' + (oa.formato === wa ? " selected" : "") + ">" + (wa === "AUTO" ? "Automática (a menor que cabe)" : wa) + "</option>"; }).join("") + "</select></label><br>" +
'<label>Escala da planta <select data-hpr="escala">' + j.map(function (wa) { return '<option value="' + wa + '"' + (String(oa.escala) === wa ? " selected" : "") + ">" + (wa === "auto" ? "Automática (a maior que cabe)" : "1:" + wa) + "</option>"; }).join("") + '</select></label> <span data-hpr="escdica" class="muted" style="font-size:11px"></span><br>' +
'<label>Planta <select data-hpr="nivel"><option value="medio"' + (oa.nivelPlanta !== "baixo" ? " selected" : "") + '>Médio (tubo cheio, conexão cinza)</option><option value="baixo"' + (oa.nivelPlanta === "baixo" ? " selected" : "") + ">Baixo (linha única)</option></select></label><br>" +
'<label><input type="checkbox" data-hpr="arq"' + J(oa.arquitetura) + "> Arquitetura em meio-tom</label><br>" +
'<label><input type="checkbox" data-hpr="calc"' + J(oa.mostrarCalculo === true) + "> Vista de cálculo: escrever pressões e UHC no isométrico (na de montagem o cálculo fica na tabela)</label><br>" +
'<label><input type="checkbox" data-hpr="cf"' + J(oa.cotaFundo !== false) + "> Cota de fundo (CF) nas caixas e pontas do esgoto, relativa ao piso acabado</label><br>" +
'<label><input type="checkbox" data-hpr="etqtela"' + J(oa.etiquetasTela !== false) + "> Usar na planta as etiquetas de tubo postas na planta da tela (texto e lugar)</label><br>" +
'<label><input type="checkbox" data-hpr="produto"' + J(oa.chamadaProduto === true) + "> Chamada com o nome do produto nos registros (fabricante e descrição do catálogo)</label></fieldset>";
ua += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Numeração e revisão</b></legend>' +
'<label>Prefixo <input data-hpr="prefixo" value="' + f(oa.prefixo) + '" size="6"></label> <span class="muted">→ ' + f(oa.prefixo) + "-01, " + f(oa.prefixo) + "-02…</span><br>" +
'<label>Revisão <input data-hpr="revisao" value="' + f(oa.revisao) + '" size="4"></label><br>' +
'<label>Descrição <input data-hpr="descrev" value="' + f(oa.descricaoRevisao) + '" style="width:100%"></label></fieldset>';
ua += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>O que gerar</b></legend>' +
pa.CONJUNTOS.map(function (wa) { return '<label style="display:block"><input type="checkbox" data-hpr-cj="' + wa + '"' + J(oa.conjuntos[wa] !== false) + "> " + f(pa.ROTULO_CONJUNTO[wa]) + "</label>"; }).join("") +
'<label style="display:block;margin-top:6px">Folha dos isométricos (prancha única) <select data-hpr="isoformato">' + pa.K2.isos.formatos.map(function (wa) { return '<option value="' + wa + '"' + (oa.isoFormato === wa ? " selected" : "") + ">" + wa + "</option>"; }).join("") + "</select></label>" +
'<label>Parede, piso e louça <select data-hpr="contexto" title="Só linhas: a arquitetura e o contexto saem em arestas cinza bem claro, sem preenchimento — o tubo e a conexão ficam sempre por cima. Meio-tom: o preenchimento cinza translúcido de antes.">' + [["linhas", "Só linhas (padrão)"], ["translucido", "Meio-tom translúcido"]].map(function (wa) { return '<option value="' + wa[0] + '"' + (oa.contexto === wa[0] ? " selected" : "") + ">" + wa[1] + "</option>"; }).join("") + "</select></label></fieldset>";
var va = ra.length && ra[0].chamada;
ua += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>' + (va ? "Detalhes (chamadas da planta, na ordem)" : "Perspectiva 3D por ambiente") + '</b></legend>' +
(va ? '<p class="muted" style="font-size:11px;margin:0 0 4px">Cada chamada de detalhe que você puxou na planta vira um detalhe, na ordem em que foi feita. Desmarque o sistema que o detalhe não deve mostrar.</p>' : '') +
(ra.length ? ra.map(function (wa) { return '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><label style="flex:1"><input type="checkbox" data-hpr-amb="' + f(wa.nome) + '"' + J(!oa.perspectiva.ambientes.length || oa.perspectiva.ambientes.indexOf(wa.nome) >= 0) + "> " + (wa.chamada ? f(wa.numero) + " · " : "") + f(wa.nome) + '</label>' + (wa.chamada ? z(wa, qa) : '') + '<button class="btn sm ghost" data-hpr-3d="' + f(wa.id) + '" title="Prévia: abre o 3D só deste ambiente (caixa de corte e arquitetura translúcida)">3D do ambiente</button></div>'; }).join("")
: '<p class="muted">Nenhum ambiente com aparelho no modelo.</p>') +
'<label>Vista <select data-hpr="vista" title="Automática: o sistema escolhe, entre SE, SO, NE e NO, a câmera com menos tubo oculto em cada ambiente">' + ["AUTO", "SE", "SO", "NO", "NE"].map(function (wa) { return '<option value="' + wa + '"' + ((wa === "AUTO" ? oa.perspectiva.auto : (!oa.perspectiva.auto && oa.perspectiva.vista === wa)) ? " selected" : "") + ">" + (wa === "AUTO" ? "Automática (menor oclusão)" : wa) + "</option>"; }).join("") + "</select></label></fieldset>";
ua += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Carimbo e saída</b></legend>' +
'<div class="muted" style="font-size:12px">Carimbo RA com o cadastro da empresa e da obra:<br>' + f(sa.nome || "(empresa sem nome no cadastro)") + " · RT " + f(sa.responsavel || "—") + " " + f(sa.crea || "") + "<br>Obra: " + f(ta.nome || "—") + "</div>" +
'<label>QR do portal da obra (link) <input data-hpr="qr" value="' + f(oa.qr) + '" style="width:100%" placeholder="vazio = sem QR"></label>' +
'<label style="display:block"><input type="checkbox" data-hpr-out="pdf" checked> PDF vetorial</label><label style="display:block"><input type="checkbox" data-hpr-out="dxf" checked> DXF com carimbo (abre no CAD e salva em DWG)</label>' +
'<label style="display:block"><input type="checkbox" data-hpr-out="abas" checked> Abrir nas abas de folha do BIM</label>' +
'<label style="display:block"><input type="checkbox" data-hpr-out="zip"> <b>Pasta .zip com o projeto completo</b><br><span class="muted" style="font-size:11.5px">pranchas, memorial de cálculo, memorial descritivo, manual, planilhas e orçamento</span></label>' +
(a.BimCadUI && a.BimCadUI.opcoesHtml ? a.BimCadUI.opcoesHtml("bcad") : "") + '</fieldset>';
return ua + '</div><div data-hpr="msg" class="muted" style="margin-top:8px;font-size:12.5px"></div>';
}
function N(na, oa) {
var pa = g(oa), qa = function (xa) { return na.querySelector(xa); }, ra = function (xa) { return Array.prototype.slice.call(na.querySelectorAll(xa)); };
var sa = ra("[data-hpr-sis]"), ta = sa.filter(function (xa) { return xa.checked; }).map(function (xa) { return xa.getAttribute("data-hpr-sis"); });
pa.sistemas = ta.length === sa.length ? [] : ta;
if (qa('[data-hpr="formato"]')) pa.formato = qa('[data-hpr="formato"]').value;
if (qa('[data-hpr="escala"]')) pa.escala = qa('[data-hpr="escala"]').value;
if (qa('[data-hpr="isoformato"]')) pa.isoFormato = qa('[data-hpr="isoformato"]').value;
if (qa('[data-hpr="nivel"]')) pa.nivelPlanta = qa('[data-hpr="nivel"]').value;
if (qa('[data-hpr="arq"]')) pa.arquitetura = !!qa('[data-hpr="arq"]').checked;
if (qa('[data-hpr="calc"]')) pa.mostrarCalculo = !!qa('[data-hpr="calc"]').checked;
if (qa('[data-hpr="cf"]')) pa.cotaFundo = !!qa('[data-hpr="cf"]').checked;
if (qa('[data-hpr="etqtela"]')) pa.etiquetasTela = !!qa('[data-hpr="etqtela"]').checked;
if (qa('[data-hpr="produto"]')) pa.chamadaProduto = !!qa('[data-hpr="produto"]').checked;
if (qa('[data-hpr="prefixo"]')) pa.prefixo = qa('[data-hpr="prefixo"]').value;
if (qa('[data-hpr="revisao"]')) pa.revisao = qa('[data-hpr="revisao"]').value;
if (qa('[data-hpr="descrev"]')) pa.descricaoRevisao = qa('[data-hpr="descrev"]').value;
if (qa('[data-hpr="qr"]')) pa.qr = qa('[data-hpr="qr"]').value;
pa.conjuntos = pa.conjuntos || {}; ra("[data-hpr-cj]").forEach(function (xa) { pa.conjuntos[xa.getAttribute("data-hpr-cj")] = !!xa.checked; });
var ua = ra("[data-hpr-amb]"), va = ua.filter(function (xa) { return xa.checked; }).map(function (xa) { return xa.getAttribute("data-hpr-amb"); });
var wa = qa('[data-hpr="vista"]') ? qa('[data-hpr="vista"]').value : "AUTO";
pa.contexto = qa('[data-hpr="contexto"]') ? qa('[data-hpr="contexto"]').value : "linhas";
pa.perspectiva = { vista: wa, auto: wa === "AUTO", ambientes: va.length === ua.length ? [] : va };
return c().normalizarConfig(pa);
}
function O(na, oa, pa) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var qa = TesteModulo.marcarArquivo(na, oa, pa, "modela:hidraulica"); if (!qa) return false; na = qa.nome; oa = qa.dados; }
var ra = a.document; if (!ra) return false;
try { var sa = new Blob([oa], { type: pa }), ta = URL.createObjectURL(sa), ua = ra.createElement("a"); ua.href = ta; ua.download = na; ra.body.appendChild(ua); ua.click(); ua.remove(); setTimeout(function () { URL.revokeObjectURL(ta); }, 5000); return true; } catch (va) { return false; }
}
function P(na, oa) { try { if (a.UI && a.UI.toast) a.UI.toast(na, oa || "info"); } catch (pa) {} }
function Q(na, oa, pa) {
var qa = c(); pa = pa || { pdf: true, dxf: true, abas: true };
if (!qa) return { ok: false, avisos: ["js/hidpranchas.js não carregou."] };
if (!na || !na.resultado) return { ok: false, avisos: ["Dimensione primeiro: sem resultado não há o que apresentar."] };
if (!pa.manterCache) m();
var ra = qa.normalizarConfig(oa), sa = qa.gerar(na.resultado, na.modelo, B(na, ra));
return S(na, ra, sa, pa);
}
function R(na, oa, pa, qa) {
var ra = c(); pa = pa || { pdf: true, dxf: true, abas: true };
if (!ra) return Promise.resolve({ ok: false, avisos: ["js/hidpranchas.js não carregou."] });
if (!na || !na.resultado) return Promise.resolve({ ok: false, avisos: ["Dimensione primeiro: sem resultado não há o que apresentar."] });
if (!pa.manterCache) m();
var sa = ra.normalizarConfig(oa);
if (!ra.gerarPassos) return Promise.resolve(S(na, sa, ra.gerar(na.resultado, na.modelo, B(na, sa)), pa));
return Promise.all([w(), x()]).then(null, function () {}).then(function () { return ra.gerarPassos(na.resultado, na.modelo, B(na, sa), qa); }).then(function (ta) {
if (typeof qa === "function") { try { qa(ra.K2.passos.fim, "Gravando o PDF e o DXF"); } catch (ua) {} }
return new Promise(function (ua) { setTimeout(function () { ua(S(na, sa, ta, pa)); }, 0); });
});
}
function S(na, oa, pa, qa) {
var ra = c();
if (!pa || !pa.ok) { k.r = pa; k.ctx = na; return pa || { ok: false, avisos: [] }; }
if (qa.abas) {
var sa = G(na, qa.registro);
var ta = sa ? E().textoAvisosDesenho(C(pa, sa, e(sa.obraId), qa.registro).avisos) : "";
if (ta) {
var ua = true; try { ua = typeof a.confirm === "function" ? !!a.confirm(ta) : true; } catch (Ha) { ua = true; }
if (!ua) return { ok: false, cancelado: true, folhas: [], avisos: ["Geração cancelada: as folhas ficaram como estavam."] };
}
}
k.r = pa; k.ctx = na;
p(na.obraKey, oa);
var va = (pa.prefixo || "HID") + "-" + (pa.revisao || "R00") + " projeto hidrossanitario";
pa.arquivos = [];
var wa = pa.auditoria || {}, xa = wa.reprovadas || 0;
if (pa.liberado === false && (qa.pdf || qa.dxf || qa.zip)) {
var ya = d(pa.avisos).filter(function (Ha) { return /^Erro de cálculo: /.test(Ha); }), za = "Conferir antes de emitir:" + (ya.length ? "\n- " + ya.length + " erro(s) de cálculo pendente(s)" : "") + (xa ? "\n- " + xa + " folha(s) com pendência no auditor" : "") + "\n\nIsso não sai escrito nas pranchas. Exportar o PDF/DXF?";
var Aa = d(pa.avisos).filter(function (Ha) { return /Plantas desmarcadas/.test(Ha); })[0]; if (Aa) za += "\n\nAtenção: " + Aa;
var Ba = true; try { Ba = typeof a.confirm === "function" ? !!a.confirm(za) : true; } catch (Ha) { Ba = true; }
if (!Ba) { qa = { pdf: false, dxf: false, abas: qa.abas, registro: qa.registro }; pa.exportacaoRecusada = true; }
}
var Ca = (qa.pdf || qa.dxf || qa.zip) ? H(pa, na, qa.registro) : pa;
if (qa.zip) {
pa.paraZip = []; var Da = ra.exportar(Ca, "pdf"); if (Da) pa.paraZip.push({ nome: "projeto-hidrossanitario.pdf", dados: Da, mime: "application/pdf", tipo: "pranchas" });
if (qa.dxf) { var Ea = ra.exportar(Ca, "dxf"); if (Ea) pa.paraZip.push({ nome: "projeto-hidrossanitario.dxf", dados: Ea, mime: "application/dxf", tipo: "pranchas" }); }
qa = { pdf: false, dxf: false, abas: qa.abas, registro: qa.registro };
}
if (qa.pdf) { var Fa = ra.exportar(Ca, "pdf"); if (Fa && O(va + ".pdf", Fa, "application/pdf")) pa.arquivos.push(va + ".pdf"); }
if (qa.dxf) { var Ga = ra.exportar(Ca, "dxf"); if (Ga && O(va + ".dxf", Ga, "application/dxf")) pa.arquivos.push(va + ".dxf"); }
if (qa.abas) pa.abas = U(pa, na, qa.registro);
return pa;
}
function T(na, oa) {
var pa = c(); if (!pa) return { ok: false, folhas: [], avisos: ["js/hidpranchas.js não carregou."] };
if (!na || !na.resultado) return { ok: false, folhas: [], avisos: ["Dimensione primeiro: sem resultado não há o que apresentar."] };
var qa = o(na.obraKey), ra; Object.keys(oa || {}).forEach(function (ta) { qa[ta] = oa[ta]; }); ra = pa.normalizarConfig(qa);
m();
var sa = pa.gerar(na.resultado, na.modelo, B(na, ra));
return sa && sa.ok ? H(sa, na) : sa;
}
function U(na, oa, pa) {
pa = pa || {};
var qa = a.BimFolhaUI; if (!qa || !qa.salvarRegistro || !a.Store) return null;
var ra = G(oa, pa);
var sa = qa.salvarRegistro(D(na, ra, oa && oa.obraId != null ? oa.obraId : (oa && oa.obraKey), pa));
if (!sa) return null;
qa._imagensExternas = qa._imagensExternas || {};
na.folhas.forEach(function (ua) { qa._imagensExternas["hidsvg:" + ua.id] = I(ua.svg); });
var ta = qa.idFolha(sa.id, "hid-" + na.folhas[0].id);
if ((!pa.origem || pa.origem === "hidro") && !pa.mesclar && a.HidPranchasEditUI) { try { a.HidPranchasEditUI.registrar(na, e(oa && oa.obraKey) || "geral"); } catch (ua) { } }
try { if (!pa.semAbrir && qa.ativo && qa.ativo()) qa.abrir(ta); } catch (ua) { }
return { registro: sa.id, primeira: ta, folhas: na.folhas.length };
}
function V() {
var na = null; try { na = _(); } catch (ra) { na = null; }
if ((!na || !na.resultado) && na && na.modelo && a.HidCalcUI && a.HidCalcUI.dimensionar) { try { if (a.HidCalcUI.dimensionar(true)) na = _(); } catch (ra) { } }
if (!na || !na.resultado || !na.modelo) na = k.ctx;
if (!na || !na.resultado || !na.modelo) return null;
if ($(na)) return null;
var oa = a.HidCalcUI, pa = oa && oa.travaDn ? oa.travaDn() : null;
if (pa && pa.bloqueia) return { ok: false, bloqueado: true, texto: pa.texto, avisos: [pa.texto] };
var qa = null; try { qa = Q(na, o(na.obraKey), { pdf: false, dxf: false, abas: true, manterCache: true, registro: { semAbrir: true } }); } catch (ra) { qa = null; }
return qa && (qa.ok || qa.cancelado) ? qa : null;
}
function W(na, oa, pa) {
pa = pa || {};
var qa = a.BIM; if (!na || !qa) return false;
var ra = d(oa && oa.pavimentos)[0] || { cota: 0 }, sa = isFinite(+na.base) ? +na.base : (+ra.cota || 0), ta = c().K2;
try { if (a.Gestao && a.Gestao._bimVxAtivar) a.Gestao._bimVxAtivar("3d"); } catch (za) { }
var ua = sa - ta.perspFundo, va = sa + ta.perspAltura;
try { d(oa.modelo.estado.instalacoes.trechos).forEach(function (za) { [za.p1, za.p2].forEach(function (Aa) { if (Aa.x >= na.x0 && Aa.x <= na.x1 && Aa.z >= na.z0 && Aa.z <= na.z1) { ua = Math.min(ua, Aa.y - ta.perspFundo); va = Math.max(va, Math.min(Aa.y, sa + ta.perspAlturaMax)); } }); }); } catch (za) { }
var wa = [na.x0, ua, na.z0], xa = [na.x1, va, na.z1];
try { if (qa.vistaInstalacoes) qa.vistaInstalacoes(true); } catch (za) { }
var ya = false;
try { ya = qa.caixaCorteEm ? qa.caixaCorteEm(wa, xa, c().K2.iso3d) : false; } catch (za) { ya = false; }
if (ya && pa.salvar !== false) X(na, wa, xa, oa);
P(ya ? "3D do ambiente " + na.nome + ": caixa de corte no cômodo, arquitetura translúcida" + (pa.salvar !== false ? " — salvo no Navegador como “3D — " + na.nome + "”." : ".") : "Não consegui abrir o 3D do ambiente (a vista 3D ainda não abriu).", ya ? "ok" : "aviso");
return ya;
}
function X(na, oa, pa, qa) {
var ra = a.Store, sa = a.BimVista, ta = a.Gestao; if (!ra || !sa) return null;
var ua = null; try { ua = a.Auth && a.Auth.empresaId ? a.Auth.empresaId() : null; } catch (Ba) { ua = null; }
var va = qa && qa.obraId != null ? qa.obraId : (ta ? ta._bimSel || "" : ""), wa = [(oa[0] + pa[0]) / 2, (oa[1] + pa[1]) / 2, (oa[2] + pa[2]) / 2];
var xa = Math.sqrt(Math.pow(pa[0] - oa[0], 2) + Math.pow(pa[1] - oa[1], 2) + Math.pow(pa[2] - oa[2], 2));
var ya = sa.vista({ obraId: va, nome: "3D — " + na.nome, criadoEm: new Date().toISOString(), completa: false, camera: { pos: [wa[0] + xa, wa[1] + xa, wa[2] + xa], alvo: wa, up: [0, 1, 0], fov: c().K2.fov3d } });
if (!ya) return null;
var za = []; try { za = d(ra.listar(ua, "bim_vistas")).filter(function (Ba) { return Ba && Ba.hid3d && Ba.hid3d.ambiente === na.id && String(Ba.obraId || "") === String(va || ""); }); } catch (Ba) { za = []; }
if (za[0]) ya.id = za[0].id;
ya.hid3d = { ambiente: na.id, nome: na.nome, min: oa, max: pa };
var Aa = null; try { Aa = ra.salvar(ua, "bim_vistas", ya); } catch (Ba) { Aa = null; }
try { if (ta && ta._bimVistaRender) ta._bimVistaRender(); if (ta && ta._nivArvore) ta._nivArvore(); } catch (Ba) { }
return Aa;
}
function Y(na) {
var oa = a.BIM, pa = na && na.hid3d; if (!oa || !pa) return false;
try { if (a.Gestao && a.Gestao._bimVxAtivar) a.Gestao._bimVxAtivar("3d"); } catch (ra) { }
try { if (oa.vistaInstalacoes) oa.vistaInstalacoes(true); } catch (ra) { }
var qa = false; try { qa = oa.caixaCorteEm ? oa.caixaCorteEm(pa.min, pa.max, c().K2.iso3d) : false; } catch (ra) { qa = false; }
P(qa ? "3D — " + pa.nome + ": a caixa de corte do cômodo de volta." : "Não consegui reabrir o 3D do ambiente.", qa ? "ok" : "aviso");
return qa;
}
function Z(na) {
var oa = a.BIM, pa = null; try { pa = oa && oa.editarEstado ? oa.editarEstado() : null; } catch (wa) { pa = null; }
var qa = pa && pa.estado, ra = e(na).replace(/^edit:/, ""), sa = d(qa && qa.ambientes).filter(function (wa) { return wa && wa.id === ra; })[0];
var ta = sa && sa.calc ? d(sa.calc.contorno) : []; if (!sa || ta.length < c().K2.minContorno) return null;
var ua = ta.map(function (wa) { return +wa.x; }), va = ta.map(function (wa) { return +wa.z; });
return { id: "bim:" + sa.id, ambienteBim: sa.id, nome: e(sa.nome || "Ambiente").toUpperCase(), x0: Math.min.apply(null, ua), x1: Math.max.apply(null, ua), z0: Math.min.apply(null, va), z1: Math.max.apply(null, va),
base: sa.calc && isFinite(+sa.calc.base) ? +sa.calc.base : null };
}
function _() {
var na = a.BIM, oa = null; try { oa = na && na.editarEstado ? na.editarEstado() : null; } catch (va) { oa = null; }
var pa = {}, qa = {}, ra = null, sa = a.Gestao, ta = [];
try { if (a.Empresa && a.Empresa.dados) pa = a.Empresa.dados() || {}; if (a.Empresa && a.Empresa.logo) ra = a.Empresa.logo(); } catch (va) {}
try { if (sa && sa._bimSel && a.Store && a.Auth) qa = a.Store.obter(a.Auth.empresaId(), "obras", sa._bimSel) || {}; } catch (va) {}
try { d(a.BimEdit && a.BimEdit.niveisAtuais ? a.BimEdit.niveisAtuais() : []).forEach(function (va) { if (va && isFinite(va.elevacao) && !/terreno|funda|sondag|cobertura|telhado/i.test(va.nome || "")) ta.push({ nome: va.nome || "Nível", cota: va.elevacao }); }); } catch (va) {}
var ua = a.HidCalcUI && a.HidCalcUI.estado ? a.HidCalcUI.estado.resultado : null;
if (ua && a.HidCalcUI.resultadoDocumentos) ua = a.HidCalcUI.resultadoDocumentos();
return { resultado: ua, modelo: oa ? { estado: oa.estado, avaliarFam: na.familiaAvaliar } : null, pavimentos: ta, empresa: pa, obra: qa, logo: ra,
obraKey: String((sa && sa._bimSel) || "geral"), obraId: String((sa && sa._bimSel) || "") };
}
function $(na) { var oa = a.Gestao; return String((na && na.obraId) || "") !== String((oa && oa._bimSel) || ""); }
var aa = "A obra aberta mudou desde o pedido: pedido cancelado, nada foi salvo. Abra a obra certa e peça de novo.";
function ba(na) {
var oa = a.HidCalcUI;
if (!na) return na;
if ($(na)) { P(aa, "aviso"); return null; }
if (!oa || !oa.resultadoDocumentos || !oa.estado || !oa.estado.resultado) return na;
var pa = _();
if (!pa.resultado) return na;
var qa = {}, ra; for (ra in na) if (Object.prototype.hasOwnProperty.call(na, ra)) qa[ra] = na[ra];
for (ra in pa) if (Object.prototype.hasOwnProperty.call(pa, ra) && (ra !== "modelo" || pa.modelo)) qa[ra] = pa[ra];
return qa;
}
function ca(na, oa) {
oa = oa || _();
if ($(oa)) { P(aa, "aviso"); return null; }
if (!oa.resultado) { P("Dimensione primeiro (Instalações › Dimensionar): a perspectiva leva os DN do cálculo.", "aviso"); return null; }
var pa = a.HidCalcUI && a.HidCalcUI.travaDn ? a.HidCalcUI.travaDn() : null;
if (pa && pa.bloqueia) { if (!(a.HidCalcUI.porta && a.HidCalcUI.porta(function () { ca(na, oa); }, "levar a perspectiva para a prancha"))) P(pa.texto, "aviso"); return null; }
oa = ba(oa);
if (na.ambienteBim && a.BIM && a.BIM.editarEstado) {
var qa = Z(na.ambienteBim);
if (!qa) { P("O ambiente " + na.nome + " não existe mais no modelo: nada foi salvo.", "aviso"); return null; }
na = qa;
}
var ra = o(oa.obraKey), sa = {};
c().CONJUNTOS.forEach(function (wa) { sa[wa] = wa === "perspectivas"; });
ra.conjuntos = sa; ra.perspectiva = { vista: ra.perspectiva.vista, ambientes: [na.nome] };
var ta = {}; for (var ua in oa) if (Object.prototype.hasOwnProperty.call(oa, ua)) ta[ua] = oa[ua];
ta.ambientes = [na];
var va = c().gerar(oa.resultado, oa.modelo, B(ta, ra));
if (!va || !va.ok) { P("A perspectiva não saiu: " + d(va && va.avisos).join(" "), "aviso"); return va; }
va.folhas = va.folhas.filter(function (wa) { return wa.tipo === "perspectiva"; });
va.folhas.forEach(function (wa) { wa.id = "persp-" + na.id; });
if (!va.folhas.length) { P("Sem tubulação neste ambiente para a perspectiva.", "aviso"); return va; }
va.abas = U(va, ta, { origem: "hidro-perspectiva", nome: "Perspectivas do hidrossanitário", mesclar: true });
P("Perspectiva de " + na.nome + " na folha (aba de folha do BIM).", "ok");
return va;
}
function da(na) {
var oa = c(), pa = _(), qa, ra = {}, sa; if (!oa || !pa.modelo) return null;
qa = o(pa.obraKey); oa.CONJUNTOS.forEach(function (va) { ra[va] = va === "analista"; }); qa.conjuntos = ra; if (!/^A[0-2]$/.test(e(qa.formato))) qa.formato = "A2";
qa.prefixo = "PL"; var ta = B(pa, qa); ta.soPerfil = na;
try { sa = oa.gerar(pa.resultado || { ok: true, sistemas: {} }, pa.modelo, ta); } catch (va) { P("A folha do perfil não saiu: " + (va && va.message || va), "erro"); return null; }
var ua = "perfil-" + na; sa.folhas = d(sa.folhas).filter(function (va) { return va.id === ua || va.id.indexOf(ua + "-") === 0; });
sa.ctx = pa; return sa;
}
function ea(na) {
var oa = da(na), pa = oa && oa.ctx; if (!oa) return null;
if (!oa.folhas.length) { P("A folha do perfil não saiu: " + d(oa.avisos).join(" "), "aviso"); return oa; }
oa.abas = U(oa, pa, { origem: "hidro-perfil", nome: "Perfis longitudinais", mesclar: true });
return oa;
}
function fa(na) {
var oa = Z(na); if (!oa) return [];
return [{ nome: "Hidrossanitário", params: [
{ id: "hid-3d-amb", rotulo: "3D do ambiente", tipo: "botao", rotuloBotao: "Abrir 3D do ambiente", fn: function () { W(oa, _(), { salvar: true }); } },
{ id: "hid-3d-prancha", rotulo: "Perspectiva", tipo: "botao", rotuloBotao: "Para a prancha", fn: function () { ca(oa); } },
{ id: "hid-vista-iso", rotulo: "Vista", tipo: "botao", rotuloBotao: "Isométrico do ambiente", fn: function () { if (a.HidVistaIsoUI) a.HidVistaIsoUI.isometrico(oa, _()); } },
{ id: "hid-vista-planta", rotulo: "Vista", tipo: "botao", rotuloBotao: "Planta do ambiente", fn: function () { if (a.HidVistaIsoUI) a.HidVistaIsoUI.planta(oa, _()); } }] }];
}
function ga(na, oa) {
var pa = a.HidDocumentosUI, qa = function (ra) { d(na.paraZip).forEach(function (sa) { O(sa.nome, sa.dados, sa.mime); }); P("O .zip não saiu: " + ra + ". As pranchas foram baixadas sem ele.", "aviso"); return null; };
if (!pa || !pa.pacote) return Promise.resolve(qa("a tela de documentos não carregou"));
return pa.pacote({ rev: oa.revisao || "R00", descricao: oa.descricaoRevisao || "", portal: /^https:\/\/\S+$/i.test(e(oa.qr)) ? oa.qr : "", pranchasProntas: { folhas: na.folhas, arquivos: na.paraZip } }).then(function (ra) {
if (!ra.zip) return qa("o navegador não deixou baixar");
na.arquivos.push(ra.zip); na.zip = ra; P("Pasta .zip pronta com " + ra.arquivos.length + " arquivos" + (ra.avisos.length ? ". Atenção: " + ra.avisos.slice(0, 2).join("; ") : "") + ".", ra.avisos.length ? "aviso" : "ok"); return ra;
}, function (ra) { return qa(ra && ra.message ? ra.message : String(ra)); });
}
var ha = false;
function ia(na, oa) {
var pa = Number(na), qa = Number(oa); if (!(pa > 0) || !(qa > 0) || !(qa < pa)) return "";
return "Automática sairia 1:" + qa + ' e ocuparia a folha. <a href="#" data-hpr="escauto">Usar Automática</a>';
}
var ja = 0;
function ka(na, oa, pa) {
var qa = na.querySelector('[data-hpr="escala"]'), ra = na.querySelector('[data-hpr="escdica"]'); if (!qa || !ra) return;
var sa = c(), ta = ++ja; ra.innerHTML = "";
if (qa.value === "auto" || !sa || !sa.escalaAutomatica || !oa || !oa.resultado) return;
ra.textContent = "Conferindo a escala automática…";
setTimeout(function () {
if (ta !== ja || ha || !na.parentNode) return;
var ua = null; try { ua = sa.escalaAutomatica(oa.resultado, oa.modelo, B(oa, N(na.parentNode, pa))); } catch (va) { ua = null; }
ra.innerHTML = ia(qa.value, ua);
}, 60);
}
function la(na) {
try { w(); } catch (ta) { }
var oa = a.UI; if (!oa || !oa.modal) return false;
var pa = o(na.obraKey);
oa.modal("Gerar pranchas — hidrossanitário", M(na, pa), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { oa.fecharModal(); } },
{ texto: "Padrão", onClick: function () { p(na.obraKey, c().configPadrao()); oa.fecharModal(); la(na); } },
{ texto: "Gerar com pasta .zip", onClick: function () { var ta = a.document.querySelector('[data-hpr-out="zip"]'); if (ta) ta.checked = true; return qa(); } },
{ texto: "Gerar pranchas", classe: "primary", onClick: function () { return qa(); } }
]);
function qa() {
var ta = a.document.querySelector('[data-hpr="tela"]').parentNode, ua = N(ta, pa), va = ta.querySelector('[data-hpr="msg"]');
var wa = {}; Array.prototype.forEach.call(ta.querySelectorAll("[data-hpr-out]"), function (Ha) { wa[Ha.getAttribute("data-hpr-out")] = !!Ha.checked; });
var xa = a.BimCadUI, ya = xa && xa.lerQ ? xa.lerQ(ta) : null, za = k ? k.r : null;
if ($(na)) { oa.fecharModal(); P(aa, "aviso"); return; }
var Aa = a.HidCalcUI, Ba = Aa && Aa.travaDn ? Aa.travaDn() : null;
if (Ba && Ba.bloqueia) { oa.fecharModal(); if (!(Aa.porta && Aa.porta(function () { var Ha = ba(na); if (Ha) la(Ha); }, "gerar as pranchas"))) P(Ba.texto, "aviso"); return; }
var Ca = ba(na);
ja++;
if (ha) return;
ha = true;
var Da = null; try { if (oa.progresso && va) Da = oa.progresso(va, { titulo: "Gerando as pranchas", etapas: [{ id: "g", peso: 1, rotulo: "Pranchas" }] }); } catch (Ha) { Da = null; }
var Ea = function (Ha, Ia) { if (Da) Da.etapa("g", Ha, Ia); else if (va) va.textContent = Ia + " · " + Math.round(Ha * 100) + "%"; };
var Fa = function (Ha) { ha = false; var Ia = "Não gerou: " + (Ha && Ha.message ? Ha.message : String(Ha)); if (Da) Da.erro(Ia); else if (va) va.textContent = Ia; };
return R(Ca, ua, wa, Ea).then(function (Ha) {
if (!wa.zip || !Ha || !Ha.ok || !Ha.paraZip) return Ha;
Ea(1, "Montando o .zip: memoriais, planilhas e orçamento");
return ga(Ha, ua).then(function () { return Ha; });
}).then(function (Ha) { ha = false; if (Da) Da.fim(); Ga(Ha); }, Fa);
function Ga(Ha) {
if (ya && (ya.cad || ya.dwg)) { try { xa.aposGerarHidro(ya, za, ma); } catch (Ja) { P("O CAD não saiu: " + (Ja && Ja.message || Ja), "aviso"); } }
if (!Ha || !Ha.ok) { if (va) va.textContent = "Não gerou: " + d(Ha && Ha.avisos).join(" "); return; }
oa.fecharModal();
var Ia = Ha.verificacao || {};
P(Ha.folhas.length + " folha(s) geradas · sobreposição: texto×texto " + Ia.sobreposicoes + ", rótulo×tubo " + Ia.rotuloTubo + ", rótulo×cota " + Ia.rotuloCota + (d(Ha.avisos).length ? " · " + Ha.avisos.length + " aviso(s)" : "") + (d(Ha.confirmar).length ? " · " + Ha.confirmar.length + " item(ns) a confirmar (ver Gerar pranchas ou o memorial)" : "") + ((Ha.auditoria && Ha.auditoria.reprovadas) ? " · " + Ha.auditoria.reprovadas + " folha(s) reprovada(s) pelo auditor" : "") + (Ha.liberado === false ? " · conferir antes de emitir" : ""), (Ia.sobreposicoes || Ia.rotuloTubo || Ia.rotuloCota || Ha.liberado === false) ? "aviso" : "ok");
}
}
var ra = a.document.querySelector('[data-hpr="tela"]');
try { if (ra && a.BimCadUI && a.BimCadUI.ligar) { var sa = ra.parentNode.querySelector('[data-hpr-out="dxf"]'); if (sa) sa.checked = false; a.BimCadUI.ligar(ra.parentNode, "bcad"); } } catch (ta) { }
if (ra) ra.addEventListener("change", function (ta) { var ua = ta.target, va = ua && ua.getAttribute ? ua.getAttribute("data-hpr") : ""; if (va === "escala" || va === "formato" || (ua && ua.getAttribute && ua.getAttribute("data-hpr-cj"))) ka(ra, na, pa); });
if (ra) ka(ra, na, pa);
if (ra) ra.onclick = function (ta) {
var ua = ta.target.closest ? ta.target.closest('[data-hpr="escauto"]') : null;
if (ua) { ta.preventDefault(); ra.querySelector('[data-hpr="escala"]').value = "auto"; ka(ra, na, pa); return; }
var va = ta.target.closest ? ta.target.closest("[data-hpr-3d]") : null; if (!va) return;
var wa = va.getAttribute("data-hpr-3d"), xa = t(na).filter(function (ya) { return ya.id === wa; })[0];
if (xa) W(xa, na);
};
if (ra) ra.addEventListener("change", function (ta) { var ua = ta.target; if (ua && ua.getAttribute && ua.getAttribute("data-hpr-chsis")) A(ra, ua.getAttribute("data-hpr-chsis")); });
return true;
}
var ma = { perfilNaFolha: ea, perfilDesenho: da, carregarFiguras: x, precarregarIcones: w, abrir: la, gerar: Q, gerarComBarra: R, montar: T, comDesenho: H, errosCalculoHtml: K, regerar: V, abrir3dAmbiente: W, reabrir3d: Y, secaoAmbiente: fa, paraPrancha: ca, ultimo: function () { return k; },
_int: { dicaEscala: ia, cacheFotos: function () { return l; }, nIcones: function () { return Object.keys(u).length; }, ambienteBim: Z, ctxAtual: _, chamadasDoModelo: r, ambientesDoCtx: t, opcoesDe: B, sisChamada: z, gravarSisChamada: A, salvarVista3d: X, chave: n, lerMemoria: o, gravarMemoria: p, opcoesDe: B, registroFolhas: D, sistemasDoResultado: q, ambientesDoCtx: t, configDaTela: N, html: M, dataUrlSvg: I } };
a.HidPranchasUI = ma;
if (typeof module !== "undefined" && module.exports) module.exports = ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
