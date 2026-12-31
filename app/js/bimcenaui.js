/*RA:8aa276c74d7599b3cd7aa6482fe9610a:50382d4bdc000f0ebb79e0a63e9b35dd*/
(function (a) {
"use strict";
var b = "NativBIM Cena";
function c() { return a.BimCena; }
function d() { return a.BimRenderVivo; }
function e() { return a.BimRender; }
function f() { return a.BimCenaObjs; }
function g() { return a.BimCenaArm; }
function h(B) { try { return new URL("js/" + B, document.baseURI).href; } catch (C) { return "js/" + B; } }
function i(B) { return String(B == null ? "" : B).replace(/[&<>"']/g, function (C) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[C]; }); }
function j(B, C, D) { try { if (a.UI && a.UI.toast) a.UI.toast(B, C || "info", D); } catch (E) {} }
function k() { try { if (p && p.vivo && p.vivo.infra && p.vivo.infra.ativo) return "17:15"; if (a.InfCena && a.InfCena.superficieDaObra && a.InfCena.superficieDaObra()) return "17:15"; } catch (B) {} return "15:00"; }
function l() { return (a.performance && performance.now) ? performance.now() : Date.now(); }
function m(B, C) { return B == null || !isFinite(B) ? "—" : Number(B).toLocaleString("pt-BR", { maximumFractionDigits: C || 0, minimumFractionDigits: C || 0 }); }
var n =
".cn-barra{position:absolute;left:10px;right:362px;top:10px;z-index:6;display:flex;gap:6px;align-items:center;flex-wrap:wrap;pointer-events:none;font-size:12px;color:#eef0f4}" +
".cn-barra>*{pointer-events:auto}" +
".cn-chip{background:rgba(10,12,16,.8);border-radius:9px;padding:4px 10px;display:flex;gap:6px;align-items:center}" +
".cn-titulo{font-weight:600;letter-spacing:.02em}" +
".cn-btn{background:rgba(10,12,16,.88);color:#eef0f4;border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:4px 10px;font-size:12px;cursor:pointer;font-family:inherit}" +
".cn-btn:hover{border-color:#6ea8ff}.cn-btn[disabled]{opacity:.38;cursor:default;border-color:rgba(255,255,255,.12)}.cn-btn.on{background:#2f6fd6;border-color:#2f6fd6}" +
".cn-painel{position:absolute;right:10px;top:10px;bottom:10px;width:342px;z-index:6;background:rgba(10,12,16,.88);color:#eef0f4;border-radius:12px;display:flex;flex-direction:column;font-size:12.5px;overflow:hidden}" +
".cn-abas{display:flex;flex-wrap:wrap;gap:2px;padding:6px 6px 0}" +
".cn-aba{background:transparent;color:#cfd4dc;border:0;border-bottom:2px solid transparent;padding:6px 8px;font-size:12px;cursor:pointer;font-family:inherit}" +
".cn-aba.on{color:#fff;border-bottom-color:#6ea8ff}" +
".cn-corpo{flex:1;overflow:auto;padding:8px 10px 12px}" +
".cn-corpo h4{margin:10px 0 4px;font-size:12px;color:#aeb6c4;font-weight:600;text-transform:uppercase;letter-spacing:.05em}" +
".cn-lin{display:flex;align-items:center;gap:8px;margin:5px 0}.cn-lin>label{flex:0 0 96px;color:#cfd4dc}.cn-lin input[type=range]{flex:1;min-width:0}" +
".cn-lin .cn-val{flex:0 0 46px;text-align:right;font-variant-numeric:tabular-nums;color:#cfd4dc}" +
".cn-corpo input[type=text],.cn-corpo input[type=search],.cn-corpo input[type=date],.cn-corpo select{background:#161a21;color:#eef0f4;border:1px solid rgba(255,255,255,.2);border-radius:7px;padding:4px 7px;font-size:12px;font-family:inherit;min-width:0}" +
".cn-lista{display:flex;flex-direction:column;gap:3px}" +
".cn-item{display:flex;align-items:center;gap:8px;padding:5px 7px;border-radius:7px;background:rgba(255,255,255,.05);cursor:grab;user-select:none}" +
".cn-item:hover{background:rgba(110,168,255,.18)}.cn-item.on{background:rgba(47,111,214,.45)}.cn-item small{color:#9aa3b2}" +
".cn-item .cn-n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
".cn-chips{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}.cn-chips .cn-btn{padding:2px 8px}" +
".cn-nota{color:#9aa3b2;font-size:11.5px;margin:4px 0;line-height:1.4}.cn-aviso{background:rgba(255,170,60,.14);border:1px solid rgba(255,170,60,.38);border-radius:8px;padding:6px 8px;margin:6px 0}" +
".cn-mini{width:64px;height:36px;object-fit:cover;border-radius:5px;background:#222;flex:0 0 auto}" +
".cn-sel{position:absolute;left:50%;top:54px;transform:translateX(-50%);z-index:7;display:flex;gap:4px;background:rgba(10,12,16,.9);border-radius:10px;padding:5px 8px;color:#eef0f4;font-size:12px;align-items:center}" +
".cn-dica{position:absolute;left:10px;bottom:10px;z-index:6;max-width:calc(100% - 380px);background:rgba(10,12,16,.7);color:#cfd4dc;border-radius:8px;padding:4px 10px;font-size:11.5px}" +
".cn-comp{position:absolute;inset:0;z-index:5;touch-action:none;cursor:ew-resize}" +
".cn-comp img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none}" +
".cn-comp .cn-div{position:absolute;top:0;bottom:0;width:3px;background:#fff;box-shadow:0 0 6px rgba(0,0,0,.6)}" +
".cn-comp .cn-alca{position:absolute;top:50%;width:34px;height:34px;margin:-17px 0 0 -16px;border-radius:50%;background:#fff;color:#111;display:flex;align-items:center;justify-content:center;font-weight:700}" +
".cn-comp .cn-rot{position:absolute;top:60px;background:rgba(10,12,16,.8);color:#fff;padding:3px 10px;border-radius:8px;font-size:12px}" +
".cn-over{position:absolute;inset:0;z-index:9;background:rgba(6,8,12,.9);display:flex;align-items:center;justify-content:center}" +
".cn-over>div{max-width:460px;background:#161a21;color:#eef0f4;border-radius:12px;padding:18px 20px;font-size:13px;line-height:1.5}";
function o() {
if (document.getElementById("cn-css")) return;
var B = document.createElement("style"); B.id = "cn-css"; B.textContent = n; document.head.appendChild(B);
}
var p = null;
function q(B) {
var C = { descricao: B && B.placa || "", fallback: !!(B && B.fallback), nucleos: navigator.hardwareConcurrency || 0, memoriaGB: navigator.deviceMemory || 0,
telaW: a.screen && screen.width || 1920, telaH: a.screen && screen.height || 1080, dpr: a.devicePixelRatio || 1,
mobile: /android|iphone|ipad|mobile/i.test(navigator.userAgent || "") };
if (!navigator.gpu) return Promise.resolve(C);
return navigator.gpu.requestAdapter({ powerPreference: "high-performance" }).then(function (D) {
if (D) {
var E = D.limits || {}; C.maxTexturas = E.maxSampledTexturesPerShaderStage || 16;
C.maxTextura2D = E.maxTextureDimension2D || 8192;
var F = D.info || {}; C.vendor = F.vendor || ""; C.arquitetura = F.architecture || ""; C.dispositivo = F.device || "";
}
return C;
}, function () { return C; });
}
var r = {
nome: b,
ativo: function () { try { return !!(e() && e().ativo() && c() && d()); } catch (B) { return false; } },
aberta: function () { return !!p; },
registrar: function (B, C) {
var D = a.BimRibbon, E = this;
if (!this.ativo() || !D || !B) return false;
D.acrescentar("vista", "Vista", "Apresentação", [
{ id: "cena", rotulo: "NativBIM\nCena", icone: "apresentar", grande: true, dica: "NativBIM Cena: o módulo de apresentação do projeto. Arraste móveis, luminárias e árvores, troque materiais, escolha hora, estação e céu, ligue as luzes do projeto, salve câmeras, compare antes e depois e exporte a imagem. A cena fica salva no projeto." }
]);
B.cena = function () { E.abrir(); return true; };
return true;
},
abrir: function (B) {
var C = this, D = B || {};
if (p && p.abrindo) return p.promessa;
if (!this.ativo()) { j(b + " precisa do modelador BIM ligado e de um modelo aberto.", "aviso"); return Promise.resolve(null); }
o();
var E = e().obraKey(), F = p = { abrindo: true, obra: E, aba: "biblioteca", antes: null, comparar: false, armado: null, sel: null, filaObj: Promise.resolve(), busca: "", cat: "", mostrar: 60, fogoIds: {}, ultimoSalvo: "", t0: l(), cenasLista: null };
j("Abrindo o " + b + "…", "info", 2500);
F.promessa = import(h("bimrendervivo.js")).then(function (G) {
return G.suportado().then(function (H) {
if (!H.ok) { C._semWebGPU(H.motivo); p = null; return null; }
return q(H).then(function (I) { F.ap = I; F.cls = c().classificarAparelho(I); return C._abrirMotor(D); });
});
})["catch"](function (G) { j(b + " falhou ao abrir: " + (G && G.message || G), "erro", 9000); try { console.error(G); } catch (H) {} p = null; return null; });
return F.promessa;
},
_semWebGPU: function (B) {
var C = document.createElement("div"); C.className = "cn-over"; C.style.cssText += ";position:fixed;z-index:99999";
C.innerHTML = "<div><b>" + b + " precisa de WebGPU</b><p>" + i(B || "Este navegador ou esta placa de vídeo não liberou o WebGPU.") + "</p>" +
"<p>Use o Chrome ou o Edge atualizados no computador. Neste aparelho continua valendo o <b>Render</b> (foto fotorrealista calculada) da aba Vista › Apresentação.</p>" +
'<div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="cn-btn" data-f="render">Abrir o Render</button><button type="button" class="cn-btn on" data-f="ok">Entendi</button></div></div>';
document.body.appendChild(C);
C.querySelector('[data-f="ok"]').onclick = function () { C.parentNode.removeChild(C); };
C.querySelector('[data-f="render"]').onclick = function () { C.parentNode.removeChild(C); try { e().abrir(); } catch (D) {} };
},
_abrirMotor: function (B) {
var C = this, D = p, E = c(), F = d(), G = e();
var H = { normalizarObjeto: f() ? f().normalizar : null }, I = null, J = "";
try {
var K = B.estado ? { estado: B.estado } : (B.cenaId && g() ? g().ler(B.cenaId) : (g() ? g().lerPadrao(D.obra) : null));
if (K && (K.erro || K.aviso)) J = K.erro || K.aviso;
I = K && K.estado ? E.normalizar(K.estado, H) : E.normalizar({}, H);
D.cenaId = B.cenaId || null;
D.nomeCena = I.nome;
} catch (P) { I = E.normalizar({}, H); }
D.estado = I; D.hist = new E.Historico(I);
var L = I.qualidade.modo, M = L === "auto" ? D.cls.nivel : L;
D.nivel = M; D.nivelMax = M;
D.ctrl = new E.Controlador({ nivel: M, escala: D.cls.escala });
if (J) j(J, "aviso", 8000);
var N = E.ambienteEfetivo(I);
F.modoCena = true; F._nomeAba = b; F.sobreAmb = { data: N.data, nuvens: N.nuvens, ceu: I.ambiente.ceu };
var O = I.ambiente.hora || k();
return F.abrir({ qualidade: M, hora: O, refino: false, estadoLuzes: I.luzes, aposPreparar: function (P, Q, R) { return C._aposPreparar(P, Q, R); } }).then(function (P) {
if (!P) { C._limpar(); p = null; return null; }
return Promise.resolve(F._cenaPronta).then(function () { return C; });
});
},
_limpar: function () { var B = d(); if (B) { B.modoCena = false; B._nomeAba = null; B.sobreAmb = null; } },
_aposPreparar: function (B, C, D) {
var E = this, F = p; if (!F) return null;
F.vivo = B; F.tela = C; F.palco = C.querySelector('[data-rv="palco"]'); F.info = D;
return Promise.all([import(h("bimcenamat.js"))]).then(function (G) {
F.mats = new G[0].MateriaisCena(B);
E._montarTela();
E._ligarEventos();
Promise.resolve(d()._mapaPronto).then(function () { var H = p && p.tela && p.tela.querySelector('[data-rv="mapa"]'); if (H) { H.style.right = "auto"; H.style.left = "10px"; H.style.bottom = "44px"; } });
F.abrindo = false;
F.t0 = l();
return E._aplicarTudo(true);
}).then(function () {
F.timer = setInterval(function () { E._tique(); }, 1000);
E._pintarAba();
return true;
});
},
origem: function () { var B = p && p.vivo; return (B && B._origemCena) || [0, 0, 0]; },
_aplicarTudo: function (B) {
var C = p, D = C.estado, E = c(), F = C.vivo, G = this;
try { F.efeitos.definir(D.efeitos); } catch (K) { console.warn("efeitos:", K); }
F.definirComp(D.ambiente.exposicao || 0);
C.mats.varrer(); C.mats.sincronizar(D.materiais);
G._sincFogos();
var H = G._sincObjetos();
if (B) {
var I = D.camAtiva && D.cameras.filter(function (K) { return K.id === D.camAtiva; })[0];
var J = I ? I.camera : D.vista;
if (J) F.definirCamera(E.cameraParaMotor(J, G.origem()));
}
G._sincLuzes();
return Promise.all([H, G._sincInfra()]);
},
_sincInfra: function () {
var B = p; if (!B || !B.vivo || !B.vivo.infra || !B.vivo.infra.ativo) return Promise.resolve(null);
var C = B.vivo.infra, D = B.estado, E = C.configurar(D.infra);
if (E.passoMudou) C.recalcularCurvas(D.infra.passoCurvas);
var F = D.plantios.slice();
B.filaInfra = (B.filaInfra || Promise.resolve()).then(function () { return p && p.vivo && p.vivo.infra ? p.vivo.infra.plantar(F) : null; }).then(function (G) { B.plantioInfo = G; return G; })["catch"](function (G) { try { console.warn("vegetação por área:", G); } catch (H) {} return null; });
return B.filaInfra;
},
_sincObjetos: function () {
var B = p; if (!B || !B.vivo || !B.vivo.objetos) return Promise.resolve(null);
var C = B.estado.objetos.slice();
B.filaObj = B.filaObj.then(function () { return p && p.vivo && p.vivo.objetos ? p.vivo.objetos.sincronizar(C) : null; })["catch"](function (D) { try { console.warn("objetos da cena:", D); } catch (E) {} return null; });
return B.filaObj;
},
_sincFogos: function () {
var B = p, C = B.vivo.efeitos, D = c(), E = this.origem(); if (!C) return;
var F = {}; B.estado.fogos.forEach(function (G) { F[G.id] = G; });
Object.keys(B.fogoIds).forEach(function (G) { if (!F[G]) { C.removerFogo(B.fogoIds[G]); delete B.fogoIds[G]; } });
B.estado.fogos.forEach(function (G) {
if (B.fogoIds[G.id]) return;
var H = C.adicionarFogo({ pos: [G.pos[0] - E[0], G.pos[1] - E[1], G.pos[2] - E[2]], escala: G.escala }); if (H) B.fogoIds[G.id] = H;
});
},
_sincLuzes: function () {
var B = p, C = B.vivo.circuitos; if (!C || !C.estado) return;
var D = B.estado.luzes, E = C.estado();
Object.keys(D).forEach(function (F) { if (E[F] !== undefined && E[F] !== D[F]) C.ligar(F, D[F]); });
},
_sincAmbiente: function (B) {
var C = p, D = c(), E = d(), F = C.estado.ambiente, G = D.ambienteEfetivo(C.estado);
E.sobreAmb = { data: G.data, nuvens: G.nuvens, ceu: F.ceu };
C.vivo.definirComp(F.exposicao || 0);
clearTimeout(C.tAmb);
C.tAmb = setTimeout(function () { if (p) { E.hora(F.hora || k()); x(); } }, B ? 0 : 220);
},
mudar: function (B, C, D) {
var E = p; if (!E) return;
E.estado = B; E.hist.registrar(B, C);
this._aplicarPartes(D);
this._agendarSalvar(); this._pintarBarra();
},
_aplicarPartes: function (B) {
var C = p, D = B || [];
if (D.indexOf("ambiente") >= 0) this._sincAmbiente();
if (D.indexOf("materiais") >= 0) { C.mats.sincronizar(C.estado.materiais); }
if (D.indexOf("objetos") >= 0) {
this._sincObjetos();
var E = C.corpo && C.corpo.querySelector('[data-cn="contagem"]');
if (E && f()) { var F = f().orcamento(C.estado.objetos); E.textContent = E.textContent.replace(/\d+ objeto\(s\) na cena \([^)]*\)/, C.estado.objetos.length + " objeto(s) na cena (" + m(F.triangulos) + " triângulos)"); }
}
if (D.indexOf("plantios") >= 0 || D.indexOf("infra") >= 0) this._sincInfra();
if (D.indexOf("efeitos") >= 0) C.vivo.efeitos.definir(C.estado.efeitos);
if (D.indexOf("fogos") >= 0) this._sincFogos();
if (D.indexOf("luzes") >= 0) this._sincLuzes();
},
desfazer: function () { var B = p; if (!B || !B.hist.podeDesfazer()) return; this._voltar(B.hist.desfazer()); },
refazer: function () { var B = p; if (!B || !B.hist.podeRefazer()) return; this._voltar(B.hist.refazer()); },
_voltar: function (B) {
var C = p; C.estado = B; C.sel = null;
this._aplicarPartes(["ambiente", "materiais", "objetos", "efeitos", "fogos", "luzes", "plantios", "infra"]);
this._agendarSalvar(); this._pintarBarra(); this._pintarAba(); this._pintarSel();
},
_estadoParaSalvar: function () {
var B = p, C = c(), D = C.copia(B.estado), E = B.vivo;
try { var F = E.cameraAtual(); D.vista = C.cameraParaProjeto({ pos: F.pos, alvo: F.alvo, fov: F.fov }, this.origem()); } catch (G) {}
try { if (E.circuitos && E.circuitos.estado) D.luzes = E.circuitos.estado(); } catch (G) {}
D.nome = B.nomeCena || D.nome || "";
return D;
},
_agendarSalvar: function () {
var B = p, C = this; clearTimeout(B.tSalvar);
var D = g() && g().esperaAutosalvar ? g().esperaAutosalvar(Date.now(), B.ultimoAuto || 0) : 1500;
B.tSalvar = setTimeout(function () { C.salvarPadrao(); }, D);
B.sujo = true; this._pintarSalvo();
},
salvarPadrao: function () {
var B = p; if (!B) return { ok: false };
clearTimeout(B.tSalvar);
var C = g() ? g().salvarPadrao(B.obra, this._estadoParaSalvar()) : { ok: false, motivo: "O armazenamento da cena não carregou." };
B.ultimoRes = C;
if (C.ok) { B.sujo = false; if (!C.igual) B.ultimoAuto = Date.now(); } else if (!B.avisouSalvar) { B.avisouSalvar = true; j(C.motivo || "Não consegui salvar a cena.", "aviso", 8000); }
this._pintarSalvo(); return C;
},
_gravarAoSair: function () {
var B = p; if (!B || !B.vivo || !B.estado) return null;
if (B.sujo) return this.salvarPadrao();
if (!g() || !g().salvarVistaPadrao) return null;
var C = null;
try { C = this._estadoParaSalvar().vista; } catch (D) { C = null; }
return g().salvarVistaPadrao(B.obra, C);
},
salvarNomeada: function (B, C) {
var D = p, E = this; if (!D || !g()) return Promise.resolve({ ok: false });
return this._foto("image/jpeg", 0.7, 220).then(function (F) {
var G = E._estadoParaSalvar(); G.nome = B || D.nomeCena || "";
var H = g().salvar(D.obra, { id: C ? undefined : D.cenaId, nome: G.nome, estado: G, miniatura: F });
if (H.ok) { D.cenaId = H.id; D.nomeCena = G.nome || (H.registro && H.registro.nome) || ""; j("Cena salva no projeto: " + (H.registro && H.registro.nome || D.nomeCena), "ok", 3500); if (H.semMiniaturas) j("A cena ficou grande: as miniaturas das câmeras foram retiradas.", "aviso", 6000); }
else j(H.motivo || "Não consegui salvar a cena.", "erro", 8000);
D.cenasLista = null; E._pintarAba(); return H;
});
},
_foto: function (B, C, D) {
var E = p; if (!E || !E.vivo) return Promise.resolve("");
return new Promise(function (F) {
(E.pedidos = E.pedidos || []).push({ tipo: B, qual: C, largura: D, resolve: F });
setTimeout(function () { var G = E.pedidos && E.pedidos.filter(function (H) { return H.resolve === F; })[0]; if (G) { E.pedidos.splice(E.pedidos.indexOf(G), 1); F(""); } }, 4000);
});
},
_noQuadro: function () {
var B = p; if (!B || !B.pedidos || !B.pedidos.length) return;
var C = B.vivo, D = C.canvas, E = B.pedidos.splice(0);
E.forEach(function (F) {
var G = "";
try {
if (F.largura && D.width > F.largura) {
var H = F.largura / D.width, I = document.createElement("canvas"); I.width = F.largura; I.height = Math.max(1, Math.round(D.height * H));
var J = I.getContext("2d"); J.drawImage(D, 0, 0, I.width, I.height); G = I.toDataURL(F.tipo, F.qual);
} else G = D.toDataURL(F.tipo, F.qual);
} catch (K) { G = ""; }
F.resolve(G);
});
},
_tique: function () {
var B = p; if (!B || !B.vivo || !B.vivo.renderer) return;
var C = B.vivo, D = c();
try {
if (C.circuitos && C.circuitos.estado) {
var E = C.circuitos.estado(), F = false, G = B.estado;
Object.keys(E).forEach(function (K) { if (G.luzes[K] !== E[K]) F = true; });
if (F) { var H = Object.assign({}, G.luzes, E); this.mudar(D.normalizar(Object.assign({}, G, { luzes: H }), { normalizarObjeto: f() && f().normalizar }), "luzes", []); if (B.aba === "luzes") this._pintarAba(); }
}
} catch (K) {}
var I = (l() - B.t0 < 20000) || B.comparar || document.hidden || !!(C.assadaInfo && C.assadaInfo.calculando) || !!(C.luzInfo && C.luzInfo.calculando) || !!B.exportando || (C.circuitos && C.circuitos.info && !C.circuitos.info.pronto && C.circuitos.info.assados != null && false);
var J = B.ctrl.amostra(C.estado.qps, { ocupado: I });
if (J.acao === "resolucao") { C.escalaDinamica(J.escala); B.avisoFluidez = J.motivo; this._pintarSistema(); }
else if (J.acao === "nivel") { B.avisoFluidez = J.motivo; B.sugerirNivel = J.nivel; this._pintarSistema(); }
else if (J.acao === "limite") { B.avisoFluidez = J.motivo; this._pintarSistema(); }
this._pintarBarra();
},
fechar: function () {
var B = p; if (!B) return;
try { clearInterval(B.timer); clearTimeout(B.tSalvar); clearTimeout(B.tAmb); clearInterval(B.animSol); B.animSol = null; } catch (D) {}
try { this._gravarAoSair(); } catch (D) {}
this._desligarEventos();
if (B.comp) this._sairComparar();
try { if (B.mats) B.mats.descartar(); } catch (D) {}
var C = d();
try { if (B.painel && B.painel.parentNode) B.painel.parentNode.removeChild(B.painel); if (B.barra && B.barra.parentNode) B.barra.parentNode.removeChild(B.barra); if (B.dica && B.dica.parentNode) B.dica.parentNode.removeChild(B.dica); if (B.selBarra && B.selBarra.parentNode) B.selBarra.parentNode.removeChild(B.selBarra); } catch (D) {}
p = null;
this._limpar();
try { C.fechar(); } catch (D) {}
}
};
r._montarTela = function () {
var B = p, C = this, D = B.tela;
var E = B.barra = document.createElement("div"); E.className = "cn-barra"; E.setAttribute("data-cn", "barra");
E.innerHTML =
'<div class="cn-chip"><span class="cn-titulo">' + b + '</span><span data-cn="nome" style="color:#aeb6c4"></span></div>' +
'<div class="cn-chip" style="padding:3px"><button type="button" class="cn-btn" data-cn-a="desfazer" title="Desfazer (Ctrl+Z)">Desfazer</button><button type="button" class="cn-btn" data-cn-a="refazer" title="Refazer (Ctrl+Y)">Refazer</button></div>' +
'<div class="cn-chip" style="padding:3px"><button type="button" class="cn-btn" data-cn-a="orbita">Órbita</button><button type="button" class="cn-btn" data-cn-a="caminhar" title="W A S D para andar, arrastar para olhar">Caminhar</button></div>' +
'<div class="cn-chip" style="padding:3px"><button type="button" class="cn-btn" data-cn-a="cam-ant" title="Câmera anterior (PageUp)">&lsaquo;</button><span data-cn="cam" style="min-width:90px;text-align:center">Câmera livre</span><button type="button" class="cn-btn" data-cn-a="cam-prox" title="Próxima câmera (PageDown)">&rsaquo;</button></div>' +
'<div class="cn-chip" style="padding:3px"><button type="button" class="cn-btn" data-cn-a="antes" title="Guarda a imagem de agora para comparar depois">Marcar antes</button><button type="button" class="cn-btn" data-cn-a="comparar" disabled title="Compara o antes com a cena editada">Antes / depois</button></div>' +
'<button type="button" class="cn-btn" data-cn-a="imagem" title="Salva a imagem da cena em PNG">Imagem</button>' +
'<button type="button" class="cn-btn" data-cn-a="fechar">Fechar</button>' +
'<span class="cn-chip" data-cn="estado" style="margin-left:auto;font-variant-numeric:tabular-nums"></span>';
D.appendChild(E);
var F = B.painel = document.createElement("div"); F.className = "cn-painel"; F.setAttribute("data-cn", "painel");
var G = [["biblioteca", "Biblioteca"], ["materiais", "Materiais"], ["ambiente", "Ambiente"], ["luzes", "Luzes"], ["cameras", "Câmeras"], ["efeitos", "Efeitos"], ["cena", "Cena"]];
if (B.vivo && B.vivo.infra && B.vivo.infra.ativo) G.splice(3, 0, ["paisagem", "Paisagem"]);
F.innerHTML = '<div class="cn-abas">' + G.map(function (K) { return '<button type="button" class="cn-aba" data-cn-aba="' + K[0] + '">' + K[1] + "</button>"; }).join("") + '</div><div class="cn-corpo" data-cn="corpo"></div>';
D.appendChild(F);
B.corpo = F.querySelector('[data-cn="corpo"]');
var H = B.dica = document.createElement("div"); H.className = "cn-dica"; H.setAttribute("data-cn", "dica"); D.appendChild(H);
var I = B.selBarra = document.createElement("div"); I.className = "cn-sel"; I.style.display = "none"; D.appendChild(I);
var J = D.querySelector('[data-rv="luzes"]'); if (J) J.style.display = "none";
E.onclick = function (K) { var L = K.target.closest ? K.target.closest("[data-cn-a]") : null; if (L && !L.disabled) C._acaoBarra(L.getAttribute("data-cn-a")); };
F.querySelector(".cn-abas").onclick = function (K) { var L = K.target.closest ? K.target.closest("[data-cn-aba]") : null; if (L) { B.aba = L.getAttribute("data-cn-aba"); B.armado = null; C._pintarAba(); } };
this._pintarBarra();
};
r._acaoBarra = function (B) {
var C = p, D = this, E = c(), F = C.vivo;
if (B === "desfazer") this.desfazer();
else if (B === "refazer") this.refazer();
else if (B === "orbita" || B === "caminhar") { F.modo(B); this._pintarBarra(); }
else if (B === "cam-ant" || B === "cam-prox") { var G = E.vizinhaCamera(C.estado, B === "cam-prox" ? 1 : -1); if (G) this.irParaCamera(G.id); else j("Salve uma câmera na aba Câmeras para percorrer as vistas.", "info", 3500); }
else if (B === "antes") this.marcarAntes();
else if (B === "comparar") this.comparar();
else if (B === "imagem") { C.aba = "cena"; this._pintarAba(); }
else if (B === "fechar") this.fechar();
};
r._pintarBarra = function () {
var B = p; if (!B || !B.barra) return;
var C = B.barra, D = function (I) { return C.querySelector(I); };
D('[data-cn="nome"]').textContent = B.nomeCena ? "· " + B.nomeCena : "";
D('[data-cn-a="desfazer"]').disabled = !B.hist.podeDesfazer(); D('[data-cn-a="refazer"]').disabled = !B.hist.podeRefazer();
var E = B.vivo && B.vivo.nav ? B.vivo.nav.modo : "orbita";
D('[data-cn-a="orbita"]').classList.toggle("on", E === "orbita"); D('[data-cn-a="caminhar"]').classList.toggle("on", E === "caminhar");
var F = B.estado.cameras.filter(function (I) { return I.id === B.estado.camAtiva; })[0];
D('[data-cn="cam"]').textContent = F ? F.nome : "Câmera livre";
D('[data-cn-a="comparar"]').disabled = !B.antes; D('[data-cn-a="comparar"]').classList.toggle("on", !!B.comparar);
var G = B.vivo, H = "";
if (G && G.estado) {
H = m(G.estado.qps) + " qps";
if (G.assadaInfo && G.assadaInfo.calculando) H += " · luz da obra " + Math.round((G.assadaInfo.progresso || 0) * 100) + "%";
else if (G.luzInfo && G.luzInfo.calculando) H += " · luz da obra " + Math.round((G.luzInfo.progresso || 0) * 100) + "%";
}
D('[data-cn="estado"]').textContent = H;
this._pintarSalvo(); this._pintarDica();
};
r._pintarSalvo = function () {
var B = p; if (!B || !B.barra) return; var C = B.barra.querySelector('[data-cn="estado"]'); if (!C) return;
var D = B.sujo ? "salvando…" : (B.ultimoRes && B.ultimoRes.ok ? "salva no projeto" : "");
C.setAttribute("data-salvo", B.sujo ? "0" : (B.ultimoRes && B.ultimoRes.ok ? "1" : ""));
if (D && C.textContent.indexOf(D) < 0) C.textContent = C.textContent.replace(/ · (salvando…|salva no projeto)/, "") + " · " + D;
};
r._pintarDica = function () {
var B = p; if (!B || !B.dica) return;
var C = "Arraste para girar · botão direito para mover · roda para aproximar";
if (B.armado === "plantar") C = "Clique no terreno para marcar os cantos da área (" + ((B.poli || []).length) + " marcados) · Enter ou duplo clique fecha · Esc cancela";
else if (B.armado === "fogo") C = "Clique no chão para acender a fogueira · Esc cancela";
else if (B.armado) C = "Clique na cena para colocar o item · Esc cancela";
else if (B.aba === "materiais") C = "Clique numa superfície para editar o material dela";
else if (B.aba === "biblioteca") C = "Arraste um item da lista para a cena · clique num objeto para selecionar · arraste para mover";
if (B.comparar) C = "Arraste o divisor · Esc sai da comparação";
B.dica.textContent = C;
};
r._pintarAba = function () {
var B = p; if (!B || !B.corpo) return;
[].forEach.call(B.painel.querySelectorAll("[data-cn-aba]"), function (E) { E.classList.toggle("on", E.getAttribute("data-cn-aba") === B.aba); });
var C = this["_aba_" + B.aba]; B.corpo.innerHTML = ""; if (C) C.call(this, B.corpo);
var D = B.tela.querySelector('[data-rv="luzes"]'); if (D) D.style.display = B.aba === "luzes" && B.luzesCompleto ? "" : "none";
this._pintarDica();
};
function s(B, C, D, E, F, G, H, I) {
return '<div class="cn-lin"><label for="cn-' + C + '">' + B + '</label><input type="range" id="cn-' + C + '" data-cn-r="' + C + '" min="' + D + '" max="' + E + '" step="' + F + '" value="' + G + '"' + (I || "") + '><span class="cn-val" data-cn-v="' + C + '">' + H(G) + "</span></div>";
}
function t(B, C) {
[].forEach.call(B.querySelectorAll("[data-cn-r]"), function (D) {
var E = D.getAttribute("data-cn-r");
D.oninput = function () { var F = B.querySelector('[data-cn-v="' + E + '"]'); C(E, +D.value, F, true); };
D.onchange = function () { C(E, +D.value, null, false); };
});
}
r._aba_biblioteca = function (B) {
var C = p, D = this, E = f();
if (!E) { B.innerHTML = '<div class="cn-aviso">A biblioteca de objetos não carregou (js/bimcenaobjs.js).</div>'; return; }
var F = E.categorias();
var G = E.buscar(C.busca, C.cat || undefined), H = G.slice(0, C.mostrar);
var I = E.orcamento(C.estado.objetos);
B.innerHTML =
'<input type="search" data-cn="busca" placeholder="Buscar: sofá, mesa, carvalho, spot…" value="' + i(C.busca) + '" style="width:100%;box-sizing:border-box">' +
'<div class="cn-chips"><button type="button" class="cn-btn' + (C.cat ? "" : " on") + '" data-cn-cat="">Tudo (' + E.catalogo().length + ")</button>" +
F.map(function (L) { return '<button type="button" class="cn-btn' + (C.cat === L.cat ? " on" : "") + '" data-cn-cat="' + i(L.cat) + '">' + i(L.nome) + " (" + L.n + ")</button>"; }).join("") + "</div>" +
'<div class="cn-nota" data-cn="contagem">' + G.length + " itens · arraste para a cena, ou clique no item e depois no chão. " + C.estado.objetos.length + " objeto(s) na cena (" + m(I.triangulos) + " triângulos).</div>" +
'<div class="cn-lista" data-cn="itens">' + H.map(function (L) {
return '<div class="cn-item' + (C.armado === L.id ? " on" : "") + '" draggable="true" data-cn-item="' + i(L.id) + '" title="' + i(L.nome) + '"><span class="cn-n">' + i(L.nome) + "</span><small>" + (L.dim ? m(L.dim[0] * 100) + "×" + m(L.dim[1] * 100) + "×" + m(L.dim[2] * 100) : "") + (L.falta ? " · sem luz" : "") + "</small></div>";
}).join("") + "</div>" + (G.length > H.length ? '<button type="button" class="cn-btn" data-cn="mais" style="margin-top:6px">Mostrar mais (' + (G.length - H.length) + ")</button>" : "") +
'<h4>Pessoas</h4><div class="cn-nota">' + i(E.pendencias()[0]) + "</div>";
var J = B.querySelector('[data-cn="busca"]');
J.oninput = function () { C.busca = J.value; clearTimeout(C.tBusca); C.tBusca = setTimeout(function () { C.mostrar = 60; D._pintarAba(); var L = C.corpo.querySelector('[data-cn="busca"]'); if (L) { L.focus(); L.setSelectionRange(L.value.length, L.value.length); } }, 200); };
[].forEach.call(B.querySelectorAll("[data-cn-cat]"), function (L) { L.onclick = function () { C.cat = L.getAttribute("data-cn-cat"); C.mostrar = 60; D._pintarAba(); }; });
var K = B.querySelector('[data-cn="mais"]'); if (K) K.onclick = function () { C.mostrar += 120; D._pintarAba(); };
[].forEach.call(B.querySelectorAll("[data-cn-item]"), function (L) {
var M = L.getAttribute("data-cn-item");
L.ondragstart = function (N) { try { N.dataTransfer.setData("text/x-orcapro-cena", M); N.dataTransfer.setData("text/plain", M); N.dataTransfer.effectAllowed = "copy"; } catch (O) {} C.arrastando = M; };
L.ondragend = function () { C.arrastando = null; };
L.onclick = function () { C.armado = C.armado === M ? null : M; D._pintarAba(); };
});
};
r._aba_materiais = function (B) {
var C = p, D = this, E = c();
var F = C.mats.lista(), G = C.matSel && F.filter(function (K) { return K.id === C.matSel; })[0];
var H = (C.buscaMat || "").toLowerCase();
var I = F.filter(function (K) { return !H || K.nome.toLowerCase().indexOf(H) >= 0 || K.id.indexOf(H) >= 0; });
B.innerHTML = '<div class="cn-nota">Clique numa superfície da cena para escolher o material dela, ou escolha na lista. A mudança vale para todas as peças com esse material.</div>' +
'<input type="search" data-cn="buscamat" placeholder="Buscar material" value="' + i(C.buscaMat || "") + '" style="width:100%;box-sizing:border-box">' +
'<div class="cn-lista" style="max-height:170px;overflow:auto;margin-top:6px" data-cn="mats">' + I.map(function (K) {
var L = C.estado.materiais[K.id];
return '<div class="cn-item' + (C.matSel === K.id ? " on" : "") + '" style="cursor:pointer" data-cn-mat="' + i(K.id) + '"><span class="cn-n">' + i(K.nome) + (L ? " *" : "") + "</span><small>" + K.n + (K.textura ? " · textura" : "") + "</small></div>";
}).join("") + "</div>" + (G ? '<div data-cn="editor"></div>' : "");
var J = B.querySelector('[data-cn="buscamat"]'); J.oninput = function () { C.buscaMat = J.value; clearTimeout(C.tBM); C.tBM = setTimeout(function () { D._pintarAba(); var K = C.corpo.querySelector('[data-cn="buscamat"]'); if (K) { K.focus(); K.setSelectionRange(K.value.length, K.value.length); } }, 200); };
[].forEach.call(B.querySelectorAll("[data-cn-mat]"), function (K) { K.onclick = function () { C.matSel = K.getAttribute("data-cn-mat"); D._pintarAba(); }; });
if (G) this._editorMaterial(B.querySelector('[data-cn="editor"]'), G);
};
r._editorMaterial = function (B, C) {
var D = p, E = this, F = c(), G = D.estado.materiais[C.id] || {}, H = function (N) { return G[N] !== undefined ? G[N] : C.valores[N]; };
var I = function (N, O, P, Q, R, S) { return C.cap[N] ? s(O, "m-" + N, P, Q, R, H(N), function (T) { return m(T, S); }) : '<div class="cn-nota">' + O + ": este material não aceita (textura 2K ou liso)</div>"; };
B.innerHTML = "<h4>" + i(C.nome) + "</h4>" +
'<div class="cn-lin"><label for="cn-cor">Cor</label><input type="color" id="cn-cor" data-cn="cor" value="' + i(H("cor") || "#cccccc") + '"' + (C.cap.cor ? "" : " disabled") + '><input type="text" data-cn="corhex" value="' + i(H("cor") || "") + '" style="width:80px"></div>' +
I("rugosidade", "Rugosidade", 0, 1, 0.01, 2) + I("metal", "Metal", 0, 1, 0.01, 2) + I("verniz", "Verniz", 0, 1, 0.01, 2) +
(C.textura ? I("relevo", "Relevo", 0, 2, 0.05, 2) + I("escala", "Escala", 0.25, 4, 0.05, 2) : "") +
'<div style="display:flex;gap:6px;margin-top:8px"><button type="button" class="cn-btn" data-cn="restaurar"' + (D.estado.materiais[C.id] ? "" : " disabled") + ">Voltar ao do projeto</button></div>" +
(C.vidro ? '<div class="cn-nota">Vidro: a cor tinge a transmissão.</div>' : "");
var J = null;
var K = function (N, O) {
var P = F.definirMaterial(p.estado, C.id, N, { normalizarObjeto: f() && f().normalizar });
p.mats.aplicar(C.id, N); p.estado = P; p.hist.registrar(P, O); E._agendarSalvar(); E._pintarBarra();
if (J) J.disabled = false;
};
var L = B.querySelector('[data-cn="cor"]'), M = B.querySelector('[data-cn="corhex"]');
L.oninput = function () { M.value = L.value; K({ cor: L.value }, "mat:" + C.id + ":cor"); };
M.onchange = function () { var N = F.corHex(M.value, ""); if (N) { L.value = N; K({ cor: N }, "mat:" + C.id + ":cor"); } };
t(B, function (N, O, P) { var Q = N.slice(2); if (P) P.textContent = m(O, 2); var R = {}; R[Q] = O; K(R, "mat:" + C.id + ":" + Q); });
J = B.querySelector('[data-cn="restaurar"]');
J.onclick = function () { var N = F.restaurarMaterial(p.estado, C.id, { normalizarObjeto: f() && f().normalizar }); p.mats.restaurar(C.id); p.estado = N; p.hist.registrar(N, null); E._agendarSalvar(); E._pintarAba(); E._pintarBarra(); };
};
function u(B) {
try {
var C = e(), D = a.RenderMat, E = c().ambienteEfetivo(p.estado), F = C.local(), G = C.fuso(F);
for (var H = 14 * 60; H <= 23 * 60; H += 5) { var I = c().hm(H), J = D.sol({ lat: F.lat, lon: F.lon, data: E.data, hora: I, fuso: G, norte: F.norte }); if (J && J.elevacao <= B) return I; }
} catch (K) {}
return B > 0 ? "17:45" : "20:30";
}
function v(B) {
var C = e(), D = a.RenderMat, E = C.local(), F = C.fuso(E);
return { L: E, fz: F, f: function (G) { return D.sol({ lat: E.lat, lon: E.lon, data: B, hora: G, fuso: F, norte: E.norte }); } };
}
function w(B) {
var C = c(), D = "<h4>Estudo solar</h4>";
try {
var E = v(B.data), F = C.marcosSolares(+String(B.data).slice(0, 4), E.fz), G = C.trajetoriaSol(E.f, 10);
D += '<div class="cn-chips">' + F.map(function (I) { return '<button type="button" class="cn-btn' + (I.data === B.data ? " on" : "") + '" data-cn-marco="' + I.data + '" title="' + i(I.nome + " — " + I.data.split("-").reverse().join("/") + " às " + I.hora) + '">' + i(I.nome.replace(/ de (março|junho|setembro|dezembro)/, "").replace("Solstício", "Solst.").replace("Equinócio", "Equin.")) + "</button>"; }).join("") + "</div>";
D += '<label class="cn-lin"><input type="checkbox" data-cn="trajsol"' + (p.trajSol ? " checked" : "") + '> Mostrar a trajetória do sol no 3D</label>';
D += '<div class="cn-chips"><button type="button" class="cn-btn" data-cn="animsol">' + (p.animSol ? "Parar" : "Animar o dia") + "</button></div>";
var H = function (I) { return I == null ? "—" : m(I, 0) + "°"; };
D += '<div class="cn-nota" data-cn="quadrosol">' + (E.L.presumido ? "<b>Local presumido (Brasília)</b>: marque o endereço em Terreno › Norte e local. " : "") +
(G.semSol ? "Sem sol acima do horizonte nesta data." : "Nascer " + (G.nascer || "—") + " (azimute " + H(G.azNascer) + ") · pôr " + (G.por || "—") + " (" + H(G.azPor) + ") · " + (G.duracaoMin == null ? "sol o dia todo" : m(G.duracaoMin / 60, 1) + " h de sol") + "<br>Mais alto às " + G.horaMax + ": " + m(G.elevMax, 1) + "° de altura, azimute " + H(G.azMax) + " (0° = norte verdadeiro)") +
"<br>Norte do projeto girado " + m(E.L.norte, 2) + "° do norte verdadeiro.</div>";
} catch (I) { D += '<div class="cn-nota">Estudo solar indisponível: ' + i(String(I && I.message || I)) + "</div>"; }
return D;
}
function x() {
var B = p; if (!B || !B.vivo || !B.vivo.objetos || !B.vivo.objetos.trajetoriaSol) return;
if (!B.trajSol) { B.vivo.objetos.trajetoriaSol(null); return; }
try {
var C = c(), D = C.ambienteEfetivo(B.estado), E = v(D.data), F = C.trajetoriaSol(E.f, 10);
var G = B.vivo.caixaCasa || B.vivo.caixa, H = [0, 0, 0], I = 20;
if (G && !G.isEmpty()) { H = [(G.min.x + G.max.x) / 2, G.min.y, (G.min.z + G.max.z) / 2]; I = Math.max(8, 0.9 * Math.max(G.max.x - G.min.x, G.max.z - G.min.z)); }
var J = E.f(B.estado.ambiente.hora || k());
B.vivo.objetos.trajetoriaSol(F.pontos, H, I, J && J.elevacao > 0 ? J.direcao : null);
} catch (K) { try { console.warn("estudo solar:", K); } catch (L) {} }
}
function y(B, C) {
var D = c();
[].forEach.call(B.querySelectorAll("[data-cn-marco]"), function (G) {
G.onclick = function () { C.mudar(D.definirAmbiente(p.estado, { data: G.getAttribute("data-cn-marco"), estacao: "auto" }, { normalizarObjeto: f() && f().normalizar }), null, ["ambiente"]); C._pintarAba(); };
});
var E = B.querySelector('[data-cn="trajsol"]'); if (E) E.onchange = function () { p.trajSol = E.checked; x(); };
var F = B.querySelector('[data-cn="animsol"]');
if (F) F.onclick = function () {
if (p.animSol) { clearInterval(p.animSol); p.animSol = null; C._pintarAba(); return; }
var G = D.ambienteEfetivo(p.estado), H = D.trajetoriaSol(v(G.data).f, 10); if (H.semSol || H.nascer == null || H.por == null) return;
var I = p;
var J = D.minutos(H.nascer), K = D.minutos(H.por);
p.animSol = setInterval(function () {
if (p !== I || J > K) { clearInterval(I.animSol); I.animSol = null; if (p === I) C._pintarAba(); return; }
C.mudar(D.definirAmbiente(p.estado, { hora: D.hm(J) }, { normalizarObjeto: f() && f().normalizar }), "amb:hora", ["ambiente"]);
var L = B.querySelector('[data-cn-r="hora"]'), M = B.querySelector('[data-cn-v="hora"]'); if (L) L.value = J; if (M) M.textContent = D.hm(J);
J += 10;
}, 400);
C._pintarAba();
};
}
r._aba_ambiente = function (B) {
var C = p, D = this, E = c(), F = C.estado.ambiente, G = E.ambienteEfetivo(C.estado);
var H = E.minutos(F.hora || k());
B.innerHTML =
s("Hora", "hora", 0, 1435, 5, H, function (J) { return E.hm(J); }) +
'<div class="cn-chips"><button type="button" class="cn-btn" data-cn-per="manha">Manhã</button><button type="button" class="cn-btn" data-cn-per="dia">Meio-dia</button><button type="button" class="cn-btn" data-cn-per="tarde">Entardecer</button><button type="button" class="cn-btn" data-cn-per="noite">Noite</button></div>' +
"<h4>Estação e data</h4>" +
'<div class="cn-chips">' + ["auto", "verao", "outono", "inverno", "primavera"].map(function (J) { return '<button type="button" class="cn-btn' + (F.estacao === J ? " on" : "") + '" data-cn-est="' + J + '">' + (J === "auto" ? "Pela data" : E.ESTACOES[J].nome) + "</button>"; }).join("") + "</div>" +
'<div class="cn-lin"><label for="cn-data">Data</label><input type="date" id="cn-data" data-cn="data" value="' + i(G.data) + '"><span class="cn-nota" style="margin:0">' + i(E.ESTACOES[G.estacao] ? E.ESTACOES[G.estacao].nome : "") + "</span></div>" +
'<div class="cn-nota">A data e a hora mudam a altura do sol (e a luz que entra) para o local do projeto.</div>' +
w(G) +
"<h4>Céu</h4>" +
s("Nuvens", "nuvens", 0, 100, 1, Math.round(F.nuvens * 100), function (J) { return J + "%"; }) +
'<div class="cn-lin"><label for="cn-ceu">Céu</label><select id="cn-ceu" data-cn="ceu" style="flex:1"><option value="auto">Automático (foto de céu real)</option><option value="calculado">Calculado</option></select></div>' +
s("Exposição", "expo", -2, 2, 0.1, F.exposicao, function (J) { return (J > 0 ? "+" : "") + m(J, 1); });
t(B, function (J, K, L, M) {
var N = null;
if (J === "hora") { if (L) L.textContent = E.hm(K); N = { hora: E.hm(K) }; }
else if (J === "nuvens") { if (L) L.textContent = K + "%"; N = { nuvens: K / 100 }; }
else if (J === "expo") { if (L) L.textContent = (K > 0 ? "+" : "") + m(K, 1); N = { exposicao: K }; }
if (N) D.mudar(E.definirAmbiente(p.estado, N, { normalizarObjeto: f() && f().normalizar }), "amb:" + J, ["ambiente"]);
});
[].forEach.call(B.querySelectorAll("[data-cn-per]"), function (J) {
J.onclick = function () {
var K = J.getAttribute("data-cn-per"), L = K === "manha" ? "09:00" : K === "dia" ? "12:00" : K === "tarde" ? u(4) : u(-10);
D.mudar(E.definirAmbiente(p.estado, { hora: L }, { normalizarObjeto: f() && f().normalizar }), null, ["ambiente"]); D._pintarAba();
};
});
[].forEach.call(B.querySelectorAll("[data-cn-est]"), function (J) {
J.onclick = function () { var K = J.getAttribute("data-cn-est"); D.mudar(E.definirAmbiente(p.estado, K === "auto" ? { estacao: "auto", data: "" } : { estacao: K }, { normalizarObjeto: f() && f().normalizar }), null, ["ambiente"]); D._pintarAba(); };
});
y(B, D);
B.querySelector('[data-cn="data"]').onchange = function () { var J = this.value; D.mudar(E.definirAmbiente(p.estado, { data: J, estacao: "auto" }, { normalizarObjeto: f() && f().normalizar }), null, ["ambiente"]); D._pintarAba(); };
var I = B.querySelector('[data-cn="ceu"]');
import(h("bimceuhdri.js")).then(function (J) { return J.manifesto(); }).then(function (J) {
if (!p || p.aba !== "ambiente") return;
(J.ceus || []).forEach(function (K) { var L = document.createElement("option"); L.value = K.id; L.textContent = K.nome + " (" + String(K.tipo || "").replace(/-/g, " ") + ")"; I.appendChild(L); });
I.value = F.ceu;
})["catch"](function () {});
I.value = F.ceu;
I.onchange = function () { D.mudar(E.definirAmbiente(p.estado, { ceu: I.value }, { normalizarObjeto: f() && f().normalizar }), null, ["ambiente"]); };
};
r._aba_luzes = function (B) {
var C = p, D = this, E = c(), F = C.vivo.circuitos;
var G = '<div class="cn-nota">As luminárias do projeto, ligadas por comando (o que o interruptor acende). Clique num interruptor ou luminária na cena para acender.</div>' +
'<div class="cn-chips"><button type="button" class="cn-btn" data-cn-per="dia">Dia</button><button type="button" class="cn-btn" data-cn-per="tarde">Entardecer</button><button type="button" class="cn-btn" data-cn-per="noite">Noite</button></div>';
if (F && F.comandos && F.comandos.length) {
G += '<div class="cn-chips"><button type="button" class="cn-btn" data-cn-tudo="1">Tudo ligado</button><button type="button" class="cn-btn" data-cn-tudo="0">Tudo apagado</button></div>' +
'<div class="cn-nota">' + (F.info && F.info.pronto ? "Luz de " + F.comandos.length + " comando(s) gravada." : (F.info && F.info.assados ? "Gravando a luz: " + F.info.assados + " de " + F.comandos.length : "A luz por comando é gravada depois da luz do sol.")) + "</div>" +
'<div class="cn-lista">' + F.comandos.map(function (J) {
return '<label class="cn-item" style="cursor:pointer"><input type="checkbox" data-cn-cmd="' + i(J.id) + '"' + (J.ligado ? " checked" : "") + '><span class="cn-n">' + i(J.nome) + "</span><small>" + J.luzes.length + (J.luzes.length === 1 ? " ponto" : " pontos") + "</small></label>";
}).join("") + "</div>";
} else G += '<div class="cn-aviso">Este projeto não tem luminárias. Arraste luminárias da Biblioteca ou use <b>Sugerir iluminação</b> para pôr as do catálogo em cada ambiente.</div>';
G += '<div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="cn-btn" data-cn="sugerir">Sugerir iluminação…</button></div>' +
'<h4>Luzes dos objetos</h4><div class="cn-nota">Luminárias arrastadas da biblioteca aparecem no desenho. Para que elas também iluminem a cena (luz de verdade) ligue abaixo — a primeira vez recompila a cena inteira e leva alguns minutos num computador comum.</div>' +
'<label class="cn-item" style="cursor:pointer"><input type="checkbox" data-cn="luzreal"' + (C.vivo.objetos && C.vivo.objetos.info && C.vivo.objetos.info().luzes && C.vivo.objetos.info().luzes.luzReal ? " checked" : "") + '><span class="cn-n">Luminárias da cena iluminam de verdade</span></label>';
B.innerHTML = G;
[].forEach.call(B.querySelectorAll("[data-cn-per]"), function (J) {
J.onclick = function () { var K = J.getAttribute("data-cn-per"), L = K === "dia" ? "12:00" : K === "tarde" ? u(4) : u(-10); D.mudar(E.definirAmbiente(p.estado, { hora: L }, { normalizarObjeto: f() && f().normalizar }), null, ["ambiente"]); };
});
[].forEach.call(B.querySelectorAll("[data-cn-cmd]"), function (J) { J.onchange = function () { F.ligar(J.getAttribute("data-cn-cmd"), J.checked); D._tique(); }; });
[].forEach.call(B.querySelectorAll("[data-cn-tudo]"), function (J) { J.onclick = function () { F.tudo(J.getAttribute("data-cn-tudo") === "1"); D._tique(); D._pintarAba(); }; });
var H = B.querySelector('[data-cn="sugerir"]');
H.onclick = function () { C.luzesCompleto = true; var J = C.tela.querySelector('[data-rv="luzes"]'); if (J) { J.style.display = ""; J.style.top = "54px"; J.style.left = "10px"; var K = J.querySelector('[data-luz-acao="sugerir"]'); if (K) K.click(); } else j("O painel de sugestão ainda está carregando; tente de novo em instantes.", "info"); };
var I = B.querySelector('[data-cn="luzreal"]');
I.onchange = function () { try { C.vivo.objetos.luzesReais(I.checked); j(I.checked ? "Luz real ligada: a cena está recompilando, aguarde." : "Luz real desligada.", "info", 4000); } catch (J) { j("Não consegui mudar: " + (J && J.message || J), "erro"); } };
};
r._aba_cameras = function (B) {
var C = p, D = this, E = c();
B.innerHTML = '<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="cn-btn on" data-cn="salvarcam">Salvar câmera atual</button><button type="button" class="cn-btn" data-cn="percurso"' + (C.estado.cameras.length < 2 ? " disabled" : "") + ">" + (C.percurso ? "Parar percurso" : "Percorrer câmeras") + "</button></div>" +
'<div class="cn-nota">Cada câmera guarda a posição, o ângulo e a hora. As setas da barra de cima vão de uma à outra com transição suave. ' + C.estado.cameras.length + " de " + E.TETO.cameras + ".</div>" +
'<div class="cn-lista">' + C.estado.cameras.map(function (F) {
return '<div class="cn-item' + (F.id === C.estado.camAtiva ? " on" : "") + '" style="cursor:default;flex-wrap:wrap" data-cn-cam="' + i(F.id) + '">' + (F.miniatura ? '<img class="cn-mini" alt="" src="' + F.miniatura + '">' : '<span class="cn-mini"></span>') +
'<input type="text" value="' + i(F.nome) + '" data-cn-camnome="' + i(F.id) + '" style="flex:1;min-width:80px"><small>' + (F.hora || "") + "</small>" +
'<span style="display:flex;gap:3px;width:100%;justify-content:flex-end"><button type="button" class="cn-btn" data-cn-camacao="ir" title="Ir para esta câmera">Ir</button><button type="button" class="cn-btn" data-cn-camacao="atualizar" title="Regravar com a vista de agora">Atualizar</button><button type="button" class="cn-btn" data-cn-camacao="sobe" title="Subir na ordem">&uarr;</button><button type="button" class="cn-btn" data-cn-camacao="desce" title="Descer na ordem">&darr;</button><button type="button" class="cn-btn" data-cn-camacao="excluir">Excluir</button></span></div>';
}).join("") + "</div>";
B.querySelector('[data-cn="salvarcam"]').onclick = function () { D.salvarCamera(); };
B.querySelector('[data-cn="percurso"]').onclick = function () { D.percurso(); };
[].forEach.call(B.querySelectorAll("[data-cn-camnome]"), function (F) { F.onchange = function () { D.mudar(E.renomearCamera(p.estado, F.getAttribute("data-cn-camnome"), F.value, { normalizarObjeto: f() && f().normalizar }), null, []); D._pintarBarra(); }; });
[].forEach.call(B.querySelectorAll("[data-cn-camacao]"), function (F) {
F.onclick = function () {
var G = F.closest("[data-cn-cam]").getAttribute("data-cn-cam"), H = F.getAttribute("data-cn-camacao"), I = { normalizarObjeto: f() && f().normalizar };
if (H === "ir") D.irParaCamera(G);
else if (H === "atualizar") D.atualizarCamera(G);
else if (H === "sobe" || H === "desce") { D.mudar(E.moverCamera(p.estado, G, H === "sobe" ? -1 : 1, I), null, []); D._pintarAba(); }
else if (H === "excluir") { D.mudar(E.removerCamera(p.estado, G, I), null, []); D._pintarAba(); }
};
});
};
r._camAtualProjeto = function () {
var B = p.vivo, C = B.cameraAtual(); return c().cameraParaProjeto({ pos: C.pos, alvo: C.alvo, fov: C.fov }, this.origem());
};
r.salvarCamera = function () {
var B = p, C = this, D = c();
return this._foto("image/jpeg", 0.6, 160).then(function (E) {
var F = D.adicionarCamera(B.estado, { camera: C._camAtualProjeto(), hora: B.estado.ambiente.hora || undefined, miniatura: E || undefined }, { normalizarObjeto: f() && f().normalizar });
if (F.erro) { j(F.erro, "aviso", 5000); return null; }
C.mudar(F.estado, null, []); C._pintarAba(); j("Câmera salva: " + F.estado.cameras[F.estado.cameras.length - 1].nome, "ok", 2500); return F.id;
});
};
r.atualizarCamera = function (B) {
var C = p, D = this, E = c();
return this._foto("image/jpeg", 0.6, 160).then(function (F) {
D.mudar(E.atualizarCamera(C.estado, B, D._camAtualProjeto(), { miniatura: F || undefined, hora: C.estado.ambiente.hora || undefined }, { normalizarObjeto: f() && f().normalizar }), null, []); D._pintarAba();
});
};
r.irParaCamera = function (B, C) {
var D = p, E = this, F = c(), G = D.estado.cameras.filter(function (ca) { return ca.id === B; })[0]; if (!G) return;
var H = D.vivo, I = F.cameraParaMotor(G.camera, this.origem());
D.estado = Object.assign({}, D.estado, { camAtiva: B }); D.hist.registrar(D.estado, null);
if (G.hora && G.hora !== D.estado.ambiente.hora) this.mudar(F.definirAmbiente(D.estado, { hora: G.hora }, { normalizarObjeto: f() && f().normalizar }), null, ["ambiente"]);
var J = H.cameraAtual(), K = J.pos, L = J.alvo, M = J.fov, N = I.fov || 50;
if (!I.alvo) { var O = I.quat, P = [0, 0, -10]; var Q = O[0], R = O[1], S = O[2], T = O[3]; var U = P[0], V = P[1], W = P[2]; var X = 2 * (R * W - S * V), Y = 2 * (S * U - Q * W), Z = 2 * (Q * V - R * U); I.alvo = [I.pos[0] + U + T * X + (R * Z - S * Y), I.pos[1] + V + T * Y + (S * X - Q * Z), I.pos[2] + W + T * Z + (Q * Y - R * X)]; }
var _ = l(), $ = C ? 0 : 1200; clearTimeout(D.tCam); D.animCam = (D.animCam || 0) + 1; var aa = D.animCam;
var ba = function () {
if (!p || aa !== p.animCam) return;
var ca = $ ? Math.min(1, (l() - _) / $) : 1, da = ca < 0.5 ? 2 * ca * ca : 1 - Math.pow(-2 * ca + 2, 2) / 2;
var ea = function (fa, ga) { return [fa[0] + (ga[0] - fa[0]) * da, fa[1] + (ga[1] - fa[1]) * da, fa[2] + (ga[2] - fa[2]) * da]; };
H.definirCamera({ pos: ea(K, I.pos), alvo: ea(L, I.alvo), fov: M + (N - M) * da });
if (ca < 1) requestAnimationFrame(ba); else { E._pintarBarra(); if (p.aba === "cameras") E._pintarAba(); }
};
ba();
};
r.percurso = function () {
var B = p, C = this, D = c();
if (B.percurso) { clearInterval(B.percurso); B.percurso = null; this._pintarAba(); return; }
if (B.estado.cameras.length < 2) return;
var E = function () { var F = D.vizinhaCamera(p.estado, 1); if (F) C.irParaCamera(F.id); };
B.percurso = setInterval(E, 6000); E(); this._pintarAba();
};
var z = { carvalho: "Carvalho", freixo: "Freixo", choupo: "Choupo", palmeira: "Palmeira", arbusto1: "Arbusto 1", arbusto2: "Arbusto 2" };
r._aba_paisagem = function (B) {
var C = p, D = this, E = c(), F = C.vivo.infra, G = C.estado, H = F && F.dados;
if (!F || !F.ativo || !H) { B.innerHTML = '<div class="cn-nota">Esta obra não tem superfície da infraestrutura. Crie uma em Massa e terreno › Terreno pelo mapa (ou importe um levantamento).</div>'; return; }
var I = C.plantioInfo || {}, J = function (N) { D.mudar(E.definirInfra(p.estado, N, { normalizarObjeto: f() && f().normalizar }), null, ["infra"]); };
var K = [[0, "Automático"], [0.5, "0,5 m"], [1, "1 m"], [2, "2 m"], [5, "5 m"], [10, "10 m"]];
var L = C.polForm || { dens: 60, arbustos: 25, especies: { carvalho: true, freixo: true, choupo: true, arbusto1: true, arbusto2: true } };
B.innerHTML =
"<h4>Terreno</h4>" +
'<div class="cn-nota">' + i(H.superficie.nome) + " · " + H.G.nx + "×" + H.G.nz + " nós a " + H.G.dx.toFixed(1).replace(".", ",") + " m · cotas de " + H.G.zmin.toFixed(1).replace(".", ",") + " a " + H.G.zmax.toFixed(1).replace(".", ",") + " m" + (H.foto ? " · com foto de satélite" : " · material por classe (grama, solo, brita, asfalto)") + "</div>" +
'<label class="cn-item" style="cursor:pointer"><input type="checkbox" data-cn-pa="curvas"' + (G.infra.curvas ? " checked" : "") + '><span class="cn-n">Curvas de nível</span></label>' +
'<div class="cn-lin"><label for="cn-pa-passo">Intervalo</label><select id="cn-pa-passo" data-cn-pa="passoCurvas">' + K.map(function (N) { return '<option value="' + N[0] + '"' + (+G.infra.passoCurvas === N[0] ? " selected" : "") + ">" + N[1] + "</option>"; }).join("") + "</select></div>" +
(H.foto ? '<label class="cn-item" style="cursor:pointer"><input type="checkbox" data-cn-pa="foto"' + (G.infra.foto ? " checked" : "") + '><span class="cn-n">Foto de satélite no terreno</span></label>' : "") +
"<h4>Vegetação por área</h4>" +
'<div class="cn-nota">Árvores e arbustos da cena: não entram no BIM, no quantitativo nem no orçamento. Ficam fora de vias, do tanque/lago, de áreas de corte e de declive forte, e assentam na cota do terreno.</div>' +
(C.armado === "plantar"
? '<div class="cn-nota"><b>' + (C.poli || []).length + ' canto(s) marcados.</b> Clique no terreno para marcar os cantos da área.</div><div style="display:flex;gap:6px;flex-wrap:wrap">' +
'<button type="button" class="cn-btn on" data-cn="pl-fechar"' + ((C.poli || []).length < 3 ? " disabled" : "") + '>Concluir área</button><button type="button" class="cn-btn" data-cn="pl-voltar">Desfazer canto</button><button type="button" class="cn-btn" data-cn="pl-cancelar">Cancelar</button></div>'
: '<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="cn-btn" data-cn="pl-novo">Plantar vegetação…</button></div>') +
'<div class="cn-lin"><label for="cn-pl-dens">Densidade</label><input type="number" id="cn-pl-dens" data-cn-pf="dens" min="2" max="1500" step="5" value="' + L.dens + '" style="width:70px"> <span class="cn-nota" style="display:inline">árvores/ha</span></div>' +
'<div class="cn-lin"><label for="cn-pl-arb">Arbustos</label><input type="number" id="cn-pl-arb" data-cn-pf="arbustos" min="0" max="100" step="5" value="' + L.arbustos + '" style="width:70px"> <span class="cn-nota" style="display:inline">% do total</span></div>' +
'<div class="cn-chips">' + Object.keys(z).map(function (N) { return '<label class="cn-chip" style="cursor:pointer"><input type="checkbox" data-cn-pe="' + N + '"' + (L.especies[N] ? " checked" : "") + "> " + z[N] + "</label>"; }).join("") + "</div>" +
'<div class="cn-lista" style="margin-top:6px" data-cn="pl-lista">' + (G.plantios.length ? G.plantios.map(function (N) {
var O = (I.plantios || []).filter(function (P) { return P.id === N.id; })[0];
return '<div class="cn-item" style="cursor:default"><span class="cn-n">' + i(N.nome) + " · " + N.dens + "/ha · " + (O ? O.plantadas + " plantadas" + (O.cortadas ? " (+" + O.cortadas + " cortadas pelo limite do aparelho)" : "") : "…") + '</span><button type="button" class="cn-btn" data-cn-pl="' + i(N.id) + '">Apagar</button></div>';
}).join("") : '<div class="cn-nota">Nenhuma área plantada ainda.</div>') + "</div>" +
(I.arvores != null ? '<div class="cn-nota">' + I.arvores + " árvores no total (limite da qualidade " + F.dados.perfil.arvores + ").</div>" : "");
[].forEach.call(B.querySelectorAll("[data-cn-pa]"), function (N) {
N.onchange = function () { var O = N.getAttribute("data-cn-pa"), P = {}; P[O] = N.type === "checkbox" ? N.checked : +N.value; J(P); D._pintarAba(); };
});
[].forEach.call(B.querySelectorAll("[data-cn-pf]"), function (N) { N.onchange = function () { C.polForm = C.polForm || L; C.polForm[N.getAttribute("data-cn-pf")] = +N.value; }; });
[].forEach.call(B.querySelectorAll("[data-cn-pe]"), function (N) { N.onchange = function () { C.polForm = C.polForm || L; C.polForm.especies[N.getAttribute("data-cn-pe")] = N.checked; }; });
var M = function (N, O) { var P = B.querySelector('[data-cn="' + N + '"]'); if (P) P.onclick = O; };
M("pl-novo", function () { C.polForm = C.polForm || L; C.armado = "plantar"; C.poli = []; D._pintarAba(); });
M("pl-fechar", function () { D._fecharPlantio(); });
M("pl-voltar", function () { if (C.poli && C.poli.length) { C.poli.pop(); F.previa(C.poli); D._pintarAba(); } });
M("pl-cancelar", function () { C.armado = null; C.poli = null; F.previa(null); D._pintarAba(); });
[].forEach.call(B.querySelectorAll("[data-cn-pl]"), function (N) { N.onclick = function () { D.mudar(E.removerPlantio(p.estado, N.getAttribute("data-cn-pl"), { normalizarObjeto: f() && f().normalizar }), null, ["plantios"]); setTimeout(function () { if (p && p.aba === "paisagem") D._pintarAba(); }, 600); }; });
};
r._pontoPlantio = function (B, C) {
var D = p, E = D.vivo; if (!E.objetos) return;
var F = E.objetos.pontoNoChao(B, C); if (!F) { j("Clique sobre o terreno.", "aviso", 2500); return; }
D.poli = (D.poli || []).concat([[Math.round(F[0] * 100) / 100, Math.round(F[2] * 100) / 100, F[1]]]);
if (D.poli.length > 40) D.poli.pop();
E.infra.previa(D.poli); this._pintarAba(); this._pintarDica();
};
r._fecharPlantio = function () {
var B = p, C = c(); if (!B || B.armado !== "plantar" || !B.poli || B.poli.length < 3) { j("Marque pelo menos 3 cantos.", "aviso", 2500); return null; }
var D = B.polForm || { dens: 60, arbustos: 25, especies: { carvalho: true, freixo: true, choupo: true, arbusto1: true, arbusto2: true } };
var E = Object.keys(D.especies).filter(function (I) { return D.especies[I]; });
var F = "pl" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
var G = C.definirPlantio(B.estado, { id: F, nome: "Vegetação " + (B.estado.plantios.length + 1), poly: B.poli.map(function (I) { return [I[0], I[1]]; }), dens: D.dens, especies: E, arbustos: D.arbustos / 100, semente: Math.floor(Math.random() * 99999) + 1 }, { normalizarObjeto: f() && f().normalizar });
if (G.erro) { j(G.erro, "aviso", 5000); return null; }
B.armado = null; B.poli = null; B.vivo.infra.previa(null);
this.mudar(G.estado, null, ["plantios"]);
var H = this; setTimeout(function () { if (p && p.aba === "paisagem") H._pintarAba(); }, 900);
return F;
};
r._aba_efeitos = function (B) {
var C = p, D = this, E = c(), F = C.estado.efeitos;
var G = function (H, I, J, K) {
return "<h4>" + I + '</h4><label class="cn-item" style="cursor:pointer"><input type="checkbox" data-cn-ef="' + H + '"' + (F[H].on ? " checked" : "") + '><span class="cn-n">Ligado</span></label>' +
s("Força", H + "-forca", 0, 1, 0.05, F[H].forca, function (L) { return Math.round(L * 100) + "%"; }) + (K || "") + '<div class="cn-nota">' + J + "</div>";
};
B.innerHTML =
G("raios", "Raios de sol", "Luz que atravessa o ar em direção à câmera quando o sol está à frente. Pesa um pouco na placa de vídeo.") +
G("vento", "Vento", "Balança a grama, as árvores e as cortinas.", s("Direção", "vento-dir", 0, 359, 1, Math.round(F.vento.dir), function (H) { return H + "°"; })) +
G("agua", "Água em movimento", "Ondas na piscina e no espelho d'água.") +
"<h4>Fogueira e fumaça</h4>" +
'<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="cn-btn' + (C.armado === "fogo" ? " on" : "") + '" data-cn="acender">Colocar fogueira…</button></div>' +
'<div class="cn-lista" style="margin-top:6px">' + C.estado.fogos.map(function (H, I) { return '<div class="cn-item" style="cursor:default"><span class="cn-n">Fogueira ' + (I + 1) + "</span><button type=\"button\" class=\"cn-btn\" data-cn-fogo=\"" + i(H.id) + '">Apagar</button></div>'; }).join("") + "</div>" +
'<div class="cn-nota">A chama ainda não ilumina o entorno e some atrás de paredes inteiras (não pela metade).</div>';
[].forEach.call(B.querySelectorAll("[data-cn-ef]"), function (H) {
H.onchange = function () { var I = {}; I[H.getAttribute("data-cn-ef")] = { on: H.checked }; D.mudar(E.definirEfeitos(p.estado, I, { normalizarObjeto: f() && f().normalizar }), null, ["efeitos"]); };
});
t(B, function (H, I, J) {
var K = {};
if (H === "vento-dir") { K.vento = { dir: I }; if (J) J.textContent = Math.round(I) + "°"; }
else { var L = H.replace("-forca", ""); K[L] = { forca: I }; if (J) J.textContent = Math.round(I * 100) + "%"; }
D.mudar(E.definirEfeitos(p.estado, K, { normalizarObjeto: f() && f().normalizar }), "ef:" + H, ["efeitos"]);
});
B.querySelector('[data-cn="acender"]').onclick = function () { C.armado = C.armado === "fogo" ? null : "fogo"; D._pintarAba(); };
[].forEach.call(B.querySelectorAll("[data-cn-fogo]"), function (H) { H.onclick = function () { var I = H.getAttribute("data-cn-fogo"); D.mudar(E.normalizar(Object.assign({}, p.estado, { fogos: p.estado.fogos.filter(function (J) { return J.id !== I; }) }), { normalizarObjeto: f() && f().normalizar }), null, ["fogos"]); D._pintarAba(); }; });
};
r._aba_cena = function (B) {
var C = p, D = this, E = c(), F = C.nivelMax;
var G = F === "ultra" ? 4096 : (F === "alta" ? 2560 : 1920);
var H = g() ? g().listar(C.obra) : [];
B.innerHTML =
"<h4>Esta cena</h4>" +
'<div class="cn-lin"><label for="cn-nomecena">Nome</label><input type="text" id="cn-nomecena" data-cn="nomecena" value="' + i(C.nomeCena || "") + '" placeholder="Ex.: Fachada ao entardecer" style="flex:1"></div>' +
'<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="cn-btn on" data-cn="salvar">Salvar cena</button><button type="button" class="cn-btn" data-cn="salvarcomo">Salvar como nova</button></div>' +
'<div class="cn-nota">A cena é salva sozinha no projeto a cada mudança (a "última cena" da obra). "Salvar cena" guarda uma versão com nome e miniatura.' + (C.obra === "geral" ? " <b>Abra uma obra</b> para a cena ficar guardada nela." : "") + "</div>" +
'<h4>Cenas salvas (' + H.length + ")</h4><div class=\"cn-lista\">" + (H.length ? H.map(function (K) {
return '<div class="cn-item" style="cursor:default">' + (K.miniatura ? '<img class="cn-mini" alt="" src="' + K.miniatura + '">' : '<span class="cn-mini"></span>') + '<span class="cn-n">' + i(K.nome) + '</span><button type="button" class="cn-btn" data-cn-abrir="' + i(K.id) + '">Abrir</button><button type="button" class="cn-btn" data-cn-excl="' + i(K.id) + '">Excluir</button></div>';
}).join("") : '<div class="cn-nota">Nenhuma cena salva com nome ainda.</div>') + "</div>" +
"<h4>Imagem</h4>" +
'<div class="cn-lin"><label for="cn-res">Tamanho</label><select id="cn-res" data-cn="res" style="flex:1">' + Object.keys(E.RESOLUCOES).filter(function (K) { return K === "tela" || E.RESOLUCOES[K].w <= G; }).map(function (K) { return '<option value="' + K + '"' + ((C.res || "tela") === K ? " selected" : "") + ">" + E.RESOLUCOES[K].nome + "</option>"; }).join("") + "</select></div>" +
'<div style="display:flex;gap:6px"><button type="button" class="cn-btn on" data-cn="exportar">Salvar imagem (PNG)</button></div><div class="cn-nota" data-cn="expmsg">O tamanho máximo segue a qualidade do aparelho (' + G + " px).</div>" +
"<h4>Aparelho e qualidade</h4><div data-cn=\"sistema\"></div>";
var I = B.querySelector('[data-cn="nomecena"]'); I.onchange = function () { C.nomeCena = I.value.trim(); D._pintarBarra(); D._agendarSalvar(); };
B.querySelector('[data-cn="salvar"]').onclick = function () { C.nomeCena = I.value.trim(); D.salvarNomeada(C.nomeCena, false); };
B.querySelector('[data-cn="salvarcomo"]').onclick = function () { C.nomeCena = I.value.trim(); D.salvarNomeada(C.nomeCena, true); };
[].forEach.call(B.querySelectorAll("[data-cn-abrir]"), function (K) { K.onclick = function () { var L = K.getAttribute("data-cn-abrir"); D.fechar(); setTimeout(function () { r.abrir({ cenaId: L }); }, 300); }; });
[].forEach.call(B.querySelectorAll("[data-cn-excl]"), function (K) { K.onclick = function () { if (g().excluir(K.getAttribute("data-cn-excl"))) { j("Cena excluída.", "info", 2500); D._pintarAba(); } }; });
var J = B.querySelector('[data-cn="res"]'); J.onchange = function () { C.res = J.value; };
B.querySelector('[data-cn="exportar"]').onclick = function () { D.exportar(J.value); };
this._pintarSistema();
};
r._pintarSistema = function () {
var B = p; if (!B || !B.corpo) return; var C = B.corpo.querySelector('[data-cn="sistema"]'); if (!C) return;
var D = c(), E = B.vivo, F = B.cls, G = a.performance && performance.memory ? performance.memory.usedJSHeapSize / 1048576 : null;
C.innerHTML =
'<div class="cn-nota">Placa: ' + i(B.ap.descricao || "não informada") + (F.software ? " (por software)" : "") + "<br>Qualidade em uso: <b>" + i(B.nivel) + "</b> · resolução " + Math.round((E.escalaDin || 1) * 100) + "% · " + m(E.estado.qps) + " qps" + (G != null ? " · memória da página " + m(G) + " MB" : "") + "</div>" +
'<div class="cn-chips">' + ["auto", "leve", "alta", "ultra"].map(function (J) { return '<button type="button" class="cn-btn' + (B.estado.qualidade.modo === J ? " on" : "") + '" data-cn-q="' + J + '">' + (J === "auto" ? "Automática" : J.charAt(0).toUpperCase() + J.slice(1)) + "</button>"; }).join("") + "</div>" +
(B.avisoFluidez ? '<div class="cn-aviso">' + i(B.avisoFluidez) + (B.sugerirNivel ? ' <button type="button" class="cn-btn" data-cn="trocarnivel">Usar ' + i(B.sugerirNivel) + "</button>" : "") + "</div>" : "") +
'<div class="cn-nota">' + i((F.motivos || []).join(" · ")) + "</div>" +
'<div class="cn-nota">Automática: o OrçaPRO escolhe pela placa de vídeo e, se a imagem ficar abaixo de ' + B.ctrl.alvo + " quadros por segundo, reduz a resolução sozinho.</div>";
var H = this;
[].forEach.call(C.querySelectorAll("[data-cn-q]"), function (J) { J.onclick = function () { H._trocarQualidade(J.getAttribute("data-cn-q")); }; });
var I = C.querySelector('[data-cn="trocarnivel"]'); if (I) I.onclick = function () { H._trocarQualidade(B.sugerirNivel); };
};
r._trocarQualidade = function (B) {
var C = p, D = this, E = c();
var F = E.normalizar(Object.assign({}, C.estado, { qualidade: { modo: B } }), { normalizarObjeto: f() && f().normalizar });
var G = B === "auto" ? C.cls.nivel : B;
C.estado = F; C.hist.registrar(F, null);
if (G === C.nivel) { C.avisoFluidez = null; C.sugerirNivel = null; this._pintarSistema(); this._agendarSalvar(); return; }
j("Mudando a qualidade para " + G + ": a cena será remontada.", "info", 4000);
var H = this._estadoParaSalvar(); H.qualidade = { modo: B };
if (g()) g().salvarPadrao(C.obra, H);
this.fechar(); setTimeout(function () { r.abrir({ estado: H }); }, 400);
};
r.exportar = function (B) {
var C = p, D = this, E = c(), F = C.vivo, G = C.corpo && C.corpo.querySelector('[data-cn="expmsg"]');
if (C.exportando) return Promise.resolve(null);
var H = F.canvas.clientWidth / Math.max(1, F.canvas.clientHeight);
var I = Math.min(C.ap.maxTextura2D || 8192, C.nivelMax === "ultra" ? 4096 : (C.nivelMax === "alta" ? 2560 : 1920));
var J = E.tamanhoSaida(B, H, I);
C.exportando = true; if (G) G.textContent = "Gerando a imagem…";
var K = function () { C.exportando = false; if (F.escalaSaida && F.escalaSaida !== 1) { F.escalaSaida = 1; F._redimensionar(); } };
var L = Promise.resolve();
if (J) {
var M = Math.min(a.devicePixelRatio || 1, 2) * F.qual.escala * (F.escalaDin || 1);
F.escalaSaida = Math.max(0.5, Math.min(4, J.w / (Math.max(1, F.palco.clientWidth) * M))); F._redimensionar();
L = new Promise(function (N) { var O = F._quadros || 0, P = setInterval(function () { if ((F._quadros || 0) > O + 25 || !p) { clearInterval(P); N(); } }, 60); });
}
return L.then(function () { return D._foto("image/png", undefined, 0); }).then(function (N) {
var O = F.canvas.width, P = F.canvas.height; K();
if (!N) { if (G) G.textContent = "Não consegui capturar a imagem (o navegador recusou). Tente de novo com a câmera parada."; return null; }
var Q = C.estado.cameras.filter(function (S) { return S.id === C.estado.camAtiva; })[0];
var R = document.createElement("a"); R.href = N; R.download = E.nomeArquivo({ nome: C.nomeCena }, Q && Q.nome, new Date());
document.body.appendChild(R); R.click(); R.parentNode.removeChild(R);
if (G) G.textContent = "Imagem salva: " + R.download + " (" + O + "×" + P + ").";
C.ultimaImagem = { arquivo: R.download, w: O, h: P, bytes: N.length };
return C.ultimaImagem;
});
};
r.marcarAntes = function () {
var B = p, C = this, D = c();
return this._foto("image/jpeg", 0.85, 0).then(function (E) {
if (!E) { j("Não consegui guardar a imagem de antes.", "aviso", 4000); return; }
B.antes = { img: E, estado: D.copia(B.estado), camera: B.vivo.cameraAtual() };
j("Imagem de antes guardada. Faça as mudanças e use Antes / depois.", "ok", 4000); C._pintarBarra();
});
};
r.comparar = function () {
var B = p, C = this, D = c(), E = B.vivo;
if (!B.antes) return;
if (B.comparar) { this._sairComparar(); return; }
B.comparar = true;
E.definirCamera({ pos: B.antes.camera.pos, alvo: B.antes.camera.alvo, fov: B.antes.camera.fov });
var F = D.diferencas(B.antes.estado, B.estado);
var G = B.comp = document.createElement("div"); G.className = "cn-comp"; G.setAttribute("data-cn", "comparar");
G.innerHTML = '<img alt="Antes" src="' + B.antes.img + '"><div class="cn-div"></div><div class="cn-alca">&harr;</div><div class="cn-rot" style="left:12px">ANTES</div><div class="cn-rot" style="right:372px">DEPOIS</div>' +
'<div class="cn-rot" style="left:50%;bottom:10px;top:auto;transform:translateX(-50%);max-width:60%">' + (F.length ? i(F.slice(0, 4).join(" · ") + (F.length > 4 ? " · +" + (F.length - 4) : "")) : "Sem diferenças entre o antes e agora") + "</div>";
B.tela.appendChild(G);
var H = 0.5, I = G.querySelector("img"), J = G.querySelector(".cn-div"), K = G.querySelector(".cn-alca");
var L = function () { var O = G.clientWidth; I.style.clipPath = "inset(0 " + Math.round((1 - H) * O) + "px 0 0)"; J.style.left = Math.round(H * O) + "px"; K.style.left = Math.round(H * O) + "px"; };
var M = function (O) { var P = G.getBoundingClientRect(); H = D.posDivisor(O.clientX - P.left, P.width); L(); };
var N = function () { G.removeEventListener("pointermove", M); };
G.onpointerdown = function (O) { G.setPointerCapture(O.pointerId); M(O); G.addEventListener("pointermove", M); };
G.onpointerup = N;
B.compRedim = L; a.addEventListener("resize", L); L();
this._pintarBarra();
};
r._sairComparar = function () {
var B = p; if (!B) return;
if (B.comp && B.comp.parentNode) B.comp.parentNode.removeChild(B.comp);
if (B.compRedim) a.removeEventListener("resize", B.compRedim);
B.comp = null; B.comparar = false; this._pintarBarra(); this._pintarDica();
};
function A(B, C) { var D = C.getBoundingClientRect(); return [(B.clientX - D.left) / Math.max(1, D.width), (B.clientY - D.top) / Math.max(1, D.height)]; }
r.colocar = function (B, C, D) {
var E = p, F = c(), G = f(), H = E.vivo; if (!G || !H.objetos) return null;
var I = G.item(B); if (!I) return null;
var J = H.objetos.pontoNoChao(C, D);
if (!J) { j("Não achei o chão nesse ponto. Aponte para o piso ou o gramado.", "aviso", 3500); return null; }
var K = G.novo(B, J, 0);
var L = G.orcamento(E.estado.objetos.concat([K]));
if (!L.ok) { j(L.motivo, "aviso", 6000); return null; }
var M = F.normalizar(Object.assign({}, E.estado, { objetos: E.estado.objetos.concat([K]) }), { normalizarObjeto: G.normalizar });
this.mudar(M, null, ["objetos"]); this.selecionar(K.id);
return K.id;
};
r.selecionar = function (B) {
var C = p; C.sel = B; try { if (C.vivo.objetos) C.vivo.objetos.realcar(B); } catch (D) {}
this._pintarSel(); if (C.aba === "biblioteca") this._pintarDica();
};
r._pintarSel = function () {
var B = p, C = this, D = B.selBarra; if (!D) return;
var E = B.sel && B.estado.objetos.filter(function (G) { return G.id === B.sel; })[0], F = E && f().item(E.item);
if (!E || !F) { D.style.display = "none"; return; }
D.style.display = "flex";
D.innerHTML = '<b style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + i(F.nome) + '</b><button type="button" class="cn-btn" data-cn-o="giraE" title="Girar 15° (R)">&#8634;</button><button type="button" class="cn-btn" data-cn-o="giraD">&#8635;</button><button type="button" class="cn-btn" data-cn-o="menor" title="Menor ([)">&minus;</button><button type="button" class="cn-btn" data-cn-o="maior" title="Maior (])">+</button><button type="button" class="cn-btn" data-cn-o="dup">Duplicar</button><button type="button" class="cn-btn" data-cn-o="del" title="Excluir (Delete)">Excluir</button><button type="button" class="cn-btn" data-cn-o="x">&times;</button>';
D.onclick = function (G) { var H = G.target.closest && G.target.closest("[data-cn-o]"); if (H) C._acaoObjeto(H.getAttribute("data-cn-o")); };
};
r._acaoObjeto = function (B) {
var C = p, D = c(), E = f(), F = { normalizarObjeto: E.normalizar };
var G = -1; C.estado.objetos.forEach(function (K, L) { if (K.id === C.sel) G = L; }); if (G < 0) return;
var H = Object.assign({}, C.estado.objetos[G]), I = C.estado.objetos.slice();
if (B === "x") { this.selecionar(null); return; }
if (B === "giraE") H.rotY -= Math.PI / 12; else if (B === "giraD") H.rotY += Math.PI / 12;
else if (B === "menor") H.esc = Math.max(0.2, H.esc / 1.1); else if (B === "maior") H.esc = Math.min(5, H.esc * 1.1);
else if (B === "del") { I.splice(G, 1); C.sel = null; }
else if (B === "dup") { var J = E.novo(H.item, [H.pos[0] + 0.6, H.pos[1], H.pos[2] + 0.6], H.rotY, { esc: H.esc, par: H.par }); I.push(J); this.mudar(D.normalizar(Object.assign({}, C.estado, { objetos: I }), F), null, ["objetos"]); this.selecionar(J.id); return; }
if (B !== "del") I[G] = H;
this.mudar(D.normalizar(Object.assign({}, C.estado, { objetos: I }), F), B === "del" ? null : "obj:" + H.id + ":" + B, ["objetos"]);
this._pintarSel();
if (B === "del") this.selecionar(null);
};
r._ligarEventos = function () {
var B = p, C = this, D = B.palco, E = c(), F = f();
var G = B.ev = [];
var H = function (K, L, M, N) { K.addEventListener(L, M, N); G.push([K, L, M, N]); };
H(D, "dragover", function (K) { if (B.arrastando || (K.dataTransfer && Array.prototype.indexOf.call(K.dataTransfer.types || [], "text/x-orcapro-cena") >= 0)) { K.preventDefault(); K.dataTransfer.dropEffect = "copy"; } });
H(D, "drop", function (K) {
var L = ""; try { L = K.dataTransfer.getData("text/x-orcapro-cena"); } catch (N) {} L = L || B.arrastando; if (!L) return;
K.preventDefault(); var M = A(K, B.vivo.canvas); B.arrastando = null; C.colocar(L, M[0], M[1]);
});
var I = null;
H(D, "pointerdown", function (K) {
if (B.comparar) return;
I = { x: K.clientX, y: K.clientY, t: l(), b: K.button };
if (K.button === 0 && B.sel && B.vivo.objetos && !B.armado) {
var L = A(K, B.vivo.canvas), M = B.vivo.objetos.escolher(L[0], L[1]);
if (M === B.sel) { K.stopPropagation(); B.movendo = { id: M, moveu: false }; try { D.setPointerCapture(K.pointerId); } catch (N) {} }
}
}, true);
H(D, "pointermove", function (K) {
if (!B.movendo) return;
K.stopPropagation(); B.movendo.moveu = true;
var L = A(K, B.vivo.canvas), M = B.vivo.objetos.pontoNoChao(L[0], L[1]); if (!M) return;
var N = B.estado.objetos.map(function (O) { return O.id === B.movendo.id ? Object.assign({}, O, { pos: [M[0], M[1], M[2]] }) : O; });
B.estado = Object.assign({}, B.estado, { objetos: N });
if (!B.movQuadro) { B.movQuadro = true; requestAnimationFrame(function () { B.movQuadro = false; if (p) C._sincObjetos(); }); }
}, true);
H(D, "pointerup", function (K) {
if (B.movendo) {
var L = B.movendo; B.movendo = null; K.stopPropagation();
if (L.moveu) { var M = E.normalizar(B.estado, { normalizarObjeto: F.normalizar }); B.estado = M; B.hist.registrar(M, null); C._sincObjetos(); C._agendarSalvar(); C._pintarBarra(); }
I = null; return;
}
if (!I || B.comparar) return;
var N = Math.hypot(K.clientX - I.x, K.clientY - I.y), O = l() - I.t, P = I.b; I = null;
if (N > 4 || O > 450 || P !== 0) return;
var Q = A(K, B.vivo.canvas);
if (B.armado === "plantar") { C._pontoPlantio(Q[0], Q[1]); return; }
if (B.armado === "fogo") { C._acenderFogo(Q[0], Q[1]); return; }
if (B.armado) { var R = C.colocar(B.armado, Q[0], Q[1]); return; }
if (B.aba === "materiais" && B.mats) { var S = B.mats.materialSob(Q[0], Q[1]); if (S) { B.matSel = S; C._pintarAba(); } return; }
if (B.vivo.objetos) { var T = B.vivo.objetos.escolher(Q[0], Q[1]); C.selecionar(T || null); }
});
H(a, "pagehide", function () { try { C._gravarAoSair(); } catch (K) {} });
H(document, "visibilitychange", function () { if (document.hidden && p && p.sujo) { try { C.salvarPadrao(); } catch (K) {} } });
H(a, "keydown", function (K) {
if (!p || !p.vivo) return;
var L = (K.target && K.target.tagName) || ""; if (/input|select|textarea/i.test(L)) return;
var M = K.key;
if ((K.ctrlKey || K.metaKey) && (M === "z" || M === "Z")) { K.preventDefault(); if (K.shiftKey) C.refazer(); else C.desfazer(); }
else if ((K.ctrlKey || K.metaKey) && (M === "y" || M === "Y")) { K.preventDefault(); C.refazer(); }
else if (M === "Enter" && B.armado === "plantar") { C._fecharPlantio(); }
else if (M === "Escape") { if (B.comparar) C._sairComparar(); else if (B.armado) { B.armado = null; B.poli = null; if (B.vivo.infra) B.vivo.infra.previa(null); C._pintarAba(); } else if (B.sel) C.selecionar(null); }
else if (M === "Delete" && B.sel) C._acaoObjeto("del");
else if ((M === "r" || M === "R") && B.sel) C._acaoObjeto("giraD");
else if (M === "[" && B.sel) C._acaoObjeto("menor");
else if (M === "]" && B.sel) C._acaoObjeto("maior");
else if (M === "PageDown" || M === "PageUp") { var N = E.vizinhaCamera(B.estado, M === "PageDown" ? 1 : -1); if (N) { K.preventDefault(); C.irParaCamera(N.id); } }
});
var J = B.vivo.aoQuadro;
B.vivo.aoQuadro = function (K) { if (J) J(K); C._noQuadro(); };
B.aoQuadroAntes = J;
};
r._desligarEventos = function () {
var B = p; if (!B) return;
(B.ev || []).forEach(function (C) { try { C[0].removeEventListener(C[1], C[2], C[3]); } catch (D) {} });
B.ev = [];
};
r._acenderFogo = function (B, C) {
var D = p, E = c(), F = D.vivo, G = F.objetos && F.objetos.pontoNoChao(B, C);
if (!G) { j("Aponte para o chão para acender a fogueira.", "aviso", 3000); return; }
var H = this.origem(), I = F.efeitos.chaoEm ? F.efeitos.chaoEm(G[0] - H[0], G[2] - H[2], G[1] - H[1] + 2) : null;
var J = [G[0], I != null ? I + H[1] : G[1], G[2]];
var K = { id: E.novoId("fogo"), pos: J, escala: 1 };
this.mudar(E.normalizar(Object.assign({}, D.estado, { fogos: D.estado.fogos.concat([K]) }), { normalizarObjeto: f() && f().normalizar }), null, ["fogos"]);
D.armado = null; if (D.aba === "efeitos") this._pintarAba();
};
r.diagnostico = function () {
var B = p; if (!B) return null; var C = B.vivo;
return { obra: B.obra, nivel: B.nivel, escalaDin: C && C.escalaDin || 1, qps: C && C.estado && C.estado.qps, estado: B.estado, sel: B.sel, armado: B.armado, comparar: B.comparar, antes: !!B.antes,
aparelho: B.ap, classe: B.cls, ctrl: B.ctrl && { escala: B.ctrl.escala, nivel: B.ctrl.nivel, historico: B.ctrl.historico }, ultimoSalvo: B.ultimoRes, ultimaImagem: B.ultimaImagem || null, aba: B.aba,
desfazer: B.hist && { pode: B.hist.podeDesfazer(), refaz: B.hist.podeRefazer(), n: B.hist.pilha.length } };
};
r.inspecionarMaterial = function (B) { return p && p.mats ? p.mats.inspecionar(B) : null; };
a.BimCenaUI = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : this);
