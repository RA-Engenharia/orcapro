/*RA:8295a8d5eb4227f2d40a61f0030295d7:1d1a58a16090c1144b9b6f27aad63fe7*/
(function (a) {
"use strict";
var b = a.document;
function c(Ab, Bb) { if (Ab == null || Ab === "") return Bb; var Cb = Number(String(Ab).replace(/\s/g, "").replace(",", ".")); return isFinite(Cb) ? Cb : Bb; }
function d(Ab) { return String(Ab == null ? "" : Ab).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(Ab) { return Array.isArray(Ab) ? Ab : []; }
function f(Ab) { return JSON.parse(JSON.stringify(Ab)); }
function g(Ab, Bb) { if (Ab == null || !isFinite(Ab)) return "—"; Bb = Bb == null ? 2 : Bb; var Cb = Math.abs(Ab).toFixed(Bb).split("."), Db = Cb[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (Ab < 0 && Number(Cb.join(".")) !== 0 ? "−" : "") + Db + (Bb ? "," + Cb[1] : ""); }
function h(Ab) { return Ab == null || Ab === "" ? "" : String(Ab).replace(".", ","); }
function i(Ab, Bb, Cb) { try { if (a.UI && UI.toast) UI.toast(Ab, Bb || "ok", Cb || 6000); } catch (Db) {} }
function j(Ab) { try { if (a.BimShell && BimShell.status) BimShell.status(Ab); } catch (Bb) {} }
function k() { return a.AcoModeloLivre; }
function l() { return a.AcoDimLivre; }
function m() { return a.BimMetalUI; }
function n() { return a.AcoEnvoltorio; }
function o() { return a.AcoPranchasLivre; }
function p() { return a.AcoResolverLivre; }
function q() { if (a.ProblemaCard) return a.ProblemaCard; try { return typeof require === "function" ? require("./problemacard.js") : null; } catch (Ab) { return null; } }
function r() {
var Ab = u();
if (Ab && Ab.lat != null && Ab.lon != null && isFinite(+Ab.lat) && isFinite(+Ab.lon)) return { lat: +Ab.lat, lon: +Ab.lon, fonte: "cadastro da obra", endereco: String(Ab.local || Ab.endereco || Ab.cidade || "") };
try { var Bb = a.localStorage && JSON.parse(localStorage.getItem("orcapro:metal:calc:" + t()) || "null"), Cb = Bb && Bb.local; if (Cb && isFinite(+Cb.lat) && isFinite(+Cb.lon) && Cb.lat !== null && Cb.lon !== null) return { lat: +Cb.lat, lon: +Cb.lon, fonte: "local do assistente do galpão desta obra", endereco: String(Cb.endereco || "") }; } catch (Db) {}
return null;
}
function s() { try { var Ab = a.BIM && BIM.editarEstado ? BIM.editarEstado().estado : null; return (Ab && Ab.eixos) || []; } catch (Bb) { return []; } }
function t() { var Ab = a.Gestao; return String((Ab && Ab._bimSel) || "geral"); }
function u() { var Ab = a.Gestao, Bb = null; try { if (Ab && Ab._bimSel && a.Store && a.Auth) Bb = Store.obter(Auth.empresaId(), "obras", Ab._bimSel); } catch (Cb) {} return Bb; }
function v() { return "orcapro:metal:livre:" + t(); }
var w = { apoios: { basePadrao: "engastada", bases: {}, fckFundacao: "" }, ligacoes: { vigaPilarX: "auto", vigaPilarY: "auto", vigaViga: "rotulada" }, areas: [], pontuais: [], escadas: [],
vento: { ativo: false, v0: "", lat: "", lon: "", local: "", endereco: "", fonte: "", categoria: "II", grupoS3: 20233, faces: { frente: true, fundo: true, esquerda: true, direita: true } }, otimizar: false, soSelecao: false, acrescimo: 0.05,
envoltorio: { situacao: "livre", porChave: {}, cobertura: { tipo: "sem" } }, acoEstrutura: "" };
var x = { est: null, obra: null, passo: 1, modo: "passos", r: null, lido: null, G: null, calculando: false, sel: [] };
function y() { try { var Ab = a.localStorage && localStorage.getItem(v()); return Ab ? JSON.parse(Ab) : null; } catch (Bb) { return null; } }
function z() { try { if (a.localStorage) localStorage.setItem(v(), JSON.stringify(x.est)); } catch (Ab) {} }
function A() {
if (x.obra !== t()) { x.obra = t(); x.est = null; x.r = null; }
if (!x.est) { var Ab = y(), Bb = f(w); if (Ab) Object.keys(Ab).forEach(function (Cb) { Bb[Cb] = Ab[Cb]; }); x.est = E(Bb, Ab); }
return x.est;
}
var B = { rigida: 1, rotulada: 1, auto: 1 };
var C = "Padrão desde a 1.2.149: base engastada e viga × pilar automática — confira.";
function D(Ab) { return !!(Ab && ((Ab.apoios && Ab.apoios.padraoNovo) || (Ab.ligacoes && Ab.ligacoes.padraoNovo))); }
function E(Ab, Bb) {
var Cb = Bb && Bb.apoios, Db = Bb && Bb.ligacoes;
var Eb = !!(Cb && (Cb.basePadrao === "rotulada" || Cb.basePadrao === "engastada")), Fb = !!(Db && ((B[Db.vigaPilarX] && B[Db.vigaPilarY]) || Db.vigaPilar === "rigida" || Db.vigaPilar === "rotulada"));
var Gb = Ab.apoios = Ab.apoios && typeof Ab.apoios === "object" ? Ab.apoios : f(w.apoios);
if (Gb.basePadrao !== "rotulada" && Gb.basePadrao !== "engastada") Gb.basePadrao = w.apoios.basePadrao;
if (!Eb && Gb.padraoNovo == null) Gb.padraoNovo = true;
if (!Gb.bases || typeof Gb.bases !== "object") Gb.bases = {};
if (Gb.fckFundacao == null) Gb.fckFundacao = "";
var Hb = Ab.ligacoes = Ab.ligacoes && typeof Ab.ligacoes === "object" ? Ab.ligacoes : f(w.ligacoes);
var Ib = Hb.vigaPilar === "rigida" || Hb.vigaPilar === "rotulada" ? Hb.vigaPilar : null;
if (!B[Hb.vigaPilarX]) Hb.vigaPilarX = Ib || w.ligacoes.vigaPilarX;
if (!B[Hb.vigaPilarY]) Hb.vigaPilarY = Ib || w.ligacoes.vigaPilarY;
if (!Fb && Hb.padraoNovo == null) Hb.padraoNovo = true;
delete Hb.vigaPilar;
if (Hb.vigaViga !== "rigida" && Hb.vigaViga !== "rotulada") Hb.vigaViga = "rotulada";
return Ab;
}
function F() { var Ab = m(), Bb = Ab && Ab.estado ? Ab.estado() : null; return (Bb && Bb.caixas) || []; }
function G() { var Ab = a.BimVinculos, Bb = m(), Cb = null; try { Cb = Bb && Bb.estado ? Bb.estado() : null; } catch (Db) { Cb = null; } return Ab && Ab.assinatura && Cb ? Ab.assinatura(Cb) : null; }
function H(Ab) {
if (!Ab || J()) return null;
if (Ab._pesoTot !== undefined) return Ab._pesoTot;
var Bb = a.MetalOrc, Cb = m() && m().estado ? m().estado() : null, Db = null;
try { Db = Bb && Bb.levantar && Cb ? Bb.levantar(Cb) : null; } catch (Gb) { Db = null; }
if (!Db || !Db.ok) { Ab._pesoTot = null; return null; }
var Eb = 0, Fb = 0; e(Db.perfis).forEach(function (Gb) { Eb += Number(Gb.kg) || 0; }); e(Db.chapas).forEach(function (Gb) { Fb += Number(Gb.kg) || 0; });
Ab._pesoTot = { total: Db.kgTotal, perfis: Eb, chapas: Fb, fixacao: (Number(Db.kgParafusos) || 0) + (Number(Db.kgChumbadores) || 0), semPeso: e(Db.semPeso).length };
return Ab._pesoTot;
}
function I(Ab) {
var Bb = H(Ab); if (!Bb || !(Bb.total > 0)) return "";
var Cb = "perfis " + g(Bb.perfis, 0) + " kg + chapas/placas/enrijecedores " + g(Bb.chapas, 0) + " kg + fixação " + g(Bb.fixacao, 0) + " kg" + (Bb.semPeso ? " · " + Bb.semPeso + " peça(s) sem peso" : "");
return '<div class="ml-kpi" data-ml-kpi="peso-total" title="' + d("Peso total = " + Cb + " (o mesmo levantamento do orçamento)") + '"><small>Peso total da estrutura</small><b>' + g(Bb.total, 0) + ' kg</b><span class="ml-nota" data-ml="peso-total-det">' + d(Cb) + "</span></div>";
}
function J() { var Ab = x.r; if (!Ab || !Ab._assin) return false; var Bb = G(); return Bb != null && Bb !== Ab._assin; }
var K = "DESATUALIZADO — o modelo mudou depois deste cálculo (peças movidas, esticadas ou fundação deslocada): recalcule antes de usar o resultado.";
function L() { if (!J()) return false; i(K, "aviso", 9000); j(K); return true; }
function M() { var Ab = m(); try { return Ab && Ab.selecao ? Ab.selecao() : []; } catch (Bb) { return []; } }
function N(Ab) {
if (!Ab || !Ab.portico) return null;
var Bb = F().filter(function (Cb) { return Cb && String(Cb.portico || "") === String(Ab.portico); }).map(function (Cb) { return String(Cb.id); });
return Bb.length ? Bb : null;
}
function O() {
var Ab = k(), Bb = A(); if (!Ab) return null;
var Cb = Bb.soSelecao ? M() : N(Bb);
x.lido = Ab.ler(F(), { ids: Cb && Cb.length ? Cb : null, acoEstrutura: Bb.acoEstrutura || null });
x.G = null; x.env = null;
if (x.lido.pecas.length) { try { x.G = Ab.montar(x.lido, { basePadrao: Bb.apoios.basePadrao, bases: Bb.apoios.bases, vigaPilarX: Bb.ligacoes.vigaPilarX, vigaPilarY: Bb.ligacoes.vigaPilarY, padraoNovo: D(Bb), vigaViga: Bb.ligacoes.vigaViga, rigidezLigacoes: Bb.ligacoes.rigidez === "sim", ligacoes: Bb.ligacoes.pontas || {} }); } catch (Db) { x.G = null; } }
if (x.G && n()) { try { x.env = n().ler(x.G, { eixos: s() }); } catch (Db) { x.env = null; } }
return x.lido;
}
function P() {
var Ab = A(), Bb = Ab.soSelecao ? M() : N(Ab);
var Cb = Ab.areas.map(function (Ib) { var Jb = f(Ib); Jb.g = c(Ib.g, 0); Jb.qInformado = c(Ib.qInformado, null); Jb.alturaEstoque = c(Ib.alturaEstoque, null); Jb.inclinacaoPct = c(Ib.inclinacaoPct, 3); if (!Jb.uso) delete Jb.uso; return Jb; });
var Db = Ab.envoltorio || w.envoltorio, Eb = Db.situacao !== "interna";
var Fb = Eb ? { v0: c(Ab.vento.v0, null), lat: c(Ab.vento.lat, null), lon: c(Ab.vento.lon, null), endereco: Ab.vento.endereco || "", categoria: Ab.vento.categoria, grupoS3: c(Ab.vento.grupoS3, 2) } : null;
if (Fb && Fb.v0 == null && (Fb.lat == null || Fb.lon == null)) { var Gb = r(); if (Gb) { Fb.lat = Gb.lat; Fb.lon = Gb.lon; Fb.endereco = Fb.endereco || Gb.endereco || ""; Fb.fonteLocal = Gb.fonte; } }
var Hb = e(Ab.escadas).map(function (Ib) { var Jb = f(Ib); Jb.g = c(Ib.g, 0); Jb.largura = c(Ib.largura, 0); if (!Jb.uso) delete Jb.uso; return Jb; });
return { caixas: F(), ids: Bb && Bb.length ? Bb : null, apoios: f(Ab.apoios), ligacoes: f(Ab.ligacoes), acoEstrutura: Ab.acoEstrutura || null,
envoltorio: { situacao: Db.situacao || "livre", porChave: f(Db.porChave || {}), cobertura: f(Db.cobertura || { tipo: "sem" }), eixos: s(), todasAbertas: !!Db.todasAbertas },
cargas: { areas: Cb, pontuais: f(Ab.pontuais), escadas: Hb, acrescimoLigacoes: c(Ab.acrescimo, 0.05), vento: Fb }, otimizar: !!Ab.otimizar };
}
function Q() {
if (!b || b.getElementById("ml-css")) return;
var Ab = b.createElement("style"); Ab.id = "ml-css";
Ab.textContent = [
".ml-veu{position:fixed;inset:0;z-index:49;background:rgba(9,20,33,.5);display:flex;align-items:center;justify-content:center;padding:18px}",
".ml-jan{--ml-bg:#f3f6fa;--ml-sup:#fff;--ml-sup2:#eef3f8;--ml-linha:#d8e1ea;--ml-tx:#13202e;--ml-tx2:#55677a;--ml-navy:#0f2740;--ml-aco:#0d6ebd;--ml-ambar:#e9a23b;--ml-ok:#15803d;--ml-aviso:#aa6200;--ml-erro:#c81e25;--ml-okbg:#e9f6ee;--ml-errobg:#fdecec;--ml-avbg:#fff6e6;",
"width:min(1180px,100%);height:min(820px,100%);display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:var(--ml-bg);border-radius:16px;overflow:hidden;color:var(--ml-tx);font-family:var(--fonte,'Segoe UI',system-ui,sans-serif);font-size:13.5px;line-height:1.45;box-shadow:0 30px 90px rgba(4,12,24,.5)}",
"[data-tema='dark'] .ml-jan{--ml-bg:#0e1824;--ml-sup:#142130;--ml-sup2:#1b2b3c;--ml-linha:#28394b;--ml-tx:#e3ecf5;--ml-tx2:#9db0c4;--ml-okbg:#12301f;--ml-errobg:#3a1517;--ml-avbg:#3a2a10}",
".ml-jan *{box-sizing:border-box} .ml-jan:focus{outline:none}",
".ml-cab{display:flex;align-items:center;gap:14px;padding:13px 18px;background:linear-gradient(120deg,#0f2740,#1d4a74);color:#fff;border-bottom:3px solid var(--ml-ambar)}",
".ml-cab h2{margin:0;font-size:17px;font-weight:700;color:#fff} .ml-cab p{margin:1px 0 0;font-size:12px;color:#a9c3dc} .ml-esp{flex:1}",
".ml-cb{height:34px;padding:0 12px;border-radius:9px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#e6eff8;font:600 12.5px inherit;cursor:pointer} .ml-cb:hover{background:rgba(255,255,255,.15)}",
".ml-corpo{display:grid;grid-template-columns:230px minmax(0,1fr);min-height:0} .ml-corpo.cheio{grid-template-columns:minmax(0,1fr)}",
".ml-trilho{background:var(--ml-sup);border-right:1px solid var(--ml-linha);padding:14px 10px;display:flex;flex-direction:column;gap:4px}",
".ml-passo{display:grid;grid-template-columns:28px 1fr;gap:9px;text-align:left;background:none;border:0;border-radius:10px;padding:9px;cursor:pointer;color:inherit;font:inherit}",
".ml-passo:hover{background:var(--ml-sup2)} .ml-passo[aria-current='step']{background:var(--ml-sup2);box-shadow:inset 3px 0 0 var(--ml-ambar)}",
".ml-passo .n{width:26px;height:26px;border-radius:50%;border:2px solid var(--ml-linha);display:grid;place-items:center;font-weight:700;font-size:12px}",
".ml-passo[aria-current='step'] .n{background:var(--ml-navy);border-color:var(--ml-navy);color:#fff} .ml-passo b{display:block;font-size:13.5px} .ml-passo small{display:block;color:var(--ml-tx2);font-size:11.5px}",
".ml-palco{overflow:auto;padding:18px 22px} .ml-palco h3{margin:0 0 4px;font-size:16px} .ml-palco .ml-d{margin:0 0 14px;color:var(--ml-tx2)}",
".ml-card{background:var(--ml-sup);border:1px solid var(--ml-linha);border-radius:12px;padding:12px 14px;margin:0 0 12px}",
".ml-card h4{margin:0 0 8px;font-size:13.5px} .ml-lin{display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin:6px 0}",
".ml-campo{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--ml-tx2)} .ml-campo input,.ml-campo select{height:32px;border:1px solid var(--ml-linha);border-radius:8px;padding:0 8px;background:var(--ml-sup);color:var(--ml-tx);font:inherit;min-width:90px}",
".ml-campo select{max-width:420px}",
".ml-seg{display:inline-flex;border:1px solid var(--ml-linha);border-radius:9px;overflow:hidden} .ml-seg button{border:0;background:var(--ml-sup);color:var(--ml-tx);padding:7px 12px;font:600 12.5px inherit;cursor:pointer}",
".ml-seg button[aria-pressed='true']{background:var(--ml-navy);color:#fff}",
".ml-bt{height:34px;padding:0 14px;border-radius:9px;border:1px solid var(--ml-linha);background:var(--ml-sup);color:var(--ml-tx);font:600 13px inherit;cursor:pointer} .ml-bt:hover{border-color:var(--ml-aco)}",
".ml-bt.pri{background:var(--ml-aco);border-color:var(--ml-aco);color:#fff} .ml-bt.mini{height:28px;padding:0 10px;font-size:12px} .ml-bt:disabled{opacity:.5;cursor:default}",
".ml-rod{display:flex;align-items:center;gap:10px;padding:11px 18px;background:var(--ml-sup);border-top:1px solid var(--ml-linha)} .ml-rod .ml-msg{flex:1;color:var(--ml-tx2);font-size:12.5px}",
"table.ml-t{width:100%;border-collapse:collapse;font-size:12.5px;font-variant-numeric:tabular-nums} table.ml-t th{text-align:left;font-weight:650;color:var(--ml-tx2);border-bottom:1px solid var(--ml-linha);padding:5px 6px} table.ml-t td{border-bottom:1px solid var(--ml-linha);padding:5px 6px;vertical-align:top} table.ml-t td.n{text-align:right;white-space:nowrap}",
".ml-chip{display:inline-block;padding:2px 9px;border-radius:99px;font-size:11.5px;font-weight:650;background:var(--ml-sup2);color:var(--ml-tx2)} .ml-chip.ok{background:var(--ml-okbg);color:var(--ml-ok)} .ml-chip.erro{background:var(--ml-errobg);color:var(--ml-erro)} .ml-chip.av{background:var(--ml-avbg);color:var(--ml-aviso)}",
".ml-kpi span{display:block;margin-top:2px} .ml-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 12px} .ml-kpi{background:var(--ml-sup);border:1px solid var(--ml-linha);border-radius:12px;padding:10px 12px} .ml-kpi small{display:block;color:var(--ml-tx2);font-size:11.5px} .ml-kpi b{font-size:19px}",
".ml-barra{height:7px;border-radius:9px;background:var(--ml-sup2);overflow:hidden;min-width:70px} .ml-barra i{display:block;height:100%;border-radius:9px}",
".ml-prob{border:1px solid var(--ml-erro);background:var(--ml-errobg);border-radius:12px;padding:12px 14px;margin:0 0 12px} .ml-prob p{margin:0 0 8px}",
".ml-aviso{color:var(--ml-aviso);font-size:12.5px} .ml-nota{color:var(--ml-tx2);font-size:12px} ul.ml-l{margin:4px 0;padding-left:18px} ul.ml-l li{margin:2px 0}"
].join("");
b.head.appendChild(Ab);
}
function R() { return b ? b.getElementById("ml-veu") : null; }
function S() {
Q(); A();
var Ab = R(); if (Ab) return Ab;
Ab = b.createElement("div"); Ab.id = "ml-veu"; Ab.className = "ml-veu";
Ab.innerHTML = '<div class="ml-jan" role="dialog" aria-modal="true" aria-labelledby="ml-tit" tabindex="-1"></div>';
b.body.appendChild(Ab);
Ab.addEventListener("click", function (Bb) { var Cb = Bb.target.closest("[data-ml-acao]"); if (Cb && Ab.contains(Cb)) { Bb.preventDefault(); ua(Cb.getAttribute("data-ml-acao"), Cb.getAttribute("data-ml-v"), Cb); } });
Ab.addEventListener("change", function (Bb) { var Cb = Bb.target.closest("[data-ml-campo]"); if (Cb) sa(Cb); });
U(b);
Ab.addEventListener("keydown", function (Bb) {
if (Bb.key === "Escape") { Bb.stopPropagation(); if (x.modo === "folha") { x.modo = "pranchas"; ba(); } else if (x.modo === "vista" || x.modo === "pranchas") { x.modo = "resultado"; ba(); } else Z(); } });
return Ab;
}
function T(Ab) {
var Bb = Ab.target || {}; if (!R() || (Bb.ownerDocument || Bb) !== b || !(Ab.ctrlKey || Ab.metaKey) || Ab.shiftKey || Ab.altKey || !(Ab.key === "z" || Ab.key === "Z") || /^(INPUT|TEXTAREA|SELECT)$/.test(Bb.tagName || "")) return;
if ((x.pilhaApoios || []).length) { Ab.preventDefault(); Ab.stopPropagation(); Oa(); }
}
function U(Ab) { if (Ab && Ab.addEventListener && !Ab.__mlCtrlZ) { Ab.__mlCtrlZ = true; Ab.addEventListener("keydown", T, true); } }
function V(Ab) { b = Ab; U(Ab); }
function W() {
var Ab = a.JanelaDestacavel, Bb = R(); if (!Ab || !Bb) return false;
if (x.jd) { x.jd.focar(); return true; }
var Cb = x.modo === "vista"; nb();
var Db = Ab.destacar(Bb, { titulo: "Calcular a estrutura desenhada — OrçaPRO", nome: "orcapro-calculo", chaveArmazem: "orcapro:calc:janela", barra: false,
css: ".ml-veu{position:fixed;inset:0;background:#0e1824;padding:0!important}.ml-jan{width:100%!important;height:100%!important;border-radius:0!important;box-shadow:none!important}",
aoMudarDocumento: V,
aoVoltar: function () { x.jd = null; ba(); if (Cb && x.modo === "vista") Y(); } });
if (!Db || !Db.ok) return false;
x.jd = Db; ba(); if (Cb && x.modo === "vista") Y();
return true;
}
function X() { if (x.jd) { var Ab = x.jd; Ab.voltar(); } return true; }
function Y() { var Ab = a.MetalCalcVista, Bb = x.r; if (!Bb || !Ab || !Ab.abrir) return; try { mb = Ab.abrir(b.querySelector("[data-ml='vista3d']"), Bb, { modo: "aproveitamento", tema: "auto" }); } catch (Cb) { i("Vista 3D: " + Cb.message, "erro", 8000); } }
function Z() { nb(); z(); if (x.jd) { var Ab = x.jd; x.jd = null; Ab.descartar(); } var Bb = R(); if (Bb) Bb.remove(); }
var _ = [{ n: 1, t: "Estrutura, envoltório e apoios" }, { n: 2, t: "Cargas" }, { n: 3, t: "Calcular" }];
function $(Ab) {
var Bb = A(), Cb = x.lido;
if (Ab === 1) return Cb ? Cb.pecas.length + " barras · bases " + (Bb.apoios.basePadrao === "engastada" ? "engastadas" : "rotuladas") : "—";
if (Ab === 2) return Bb.areas.length + " área(s) · " + Bb.pontuais.length + " pontual(is)" + (e(Bb.escadas).length ? " · " + Bb.escadas.length + " escada(s)" : "") + (Bb.vento.ativo ? " · vento" : "");
return x.r ? (x.r.ok ? (x.r.aprovado ? "Aprovado" : x.r.situacao && x.r.situacao.id === "incompleto" ? "Incompleto" : "Reprovado") + " · " + g(x.r.peso, 0) + " kg" : "Não calculou") : "Pronto para calcular";
}
function aa() {
var Ab = u();
return '<header class="ml-cab"><div><h2 id="ml-tit">Calcular a estrutura desenhada</h2><p>' + d((Ab && Ab.nome ? Ab.nome + " · " : "") + "NBR 8800 · NBR 14762 · NBR 6120 · NBR 8681 · NBR 6123") + '</p></div><span class="ml-esp"></span>' +
(a.MetalCalcUI ? '<button class="ml-cb" data-ml-acao="galpao" title="O assistente do galpão (pórticos, terças, vento pelo endereço)">Assistente de galpão</button>' : "") +
(x.r && x.modo !== "resultado" ? '<button class="ml-cb" data-ml-acao="resultado">Resultado</button>' : "") +
(a.JanelaDestacavel ? (x.jd ? '<button class="ml-cb" data-ml-acao="janela-voltar" title="Traz a tela de volta para a janela principal">Voltar para a tela principal</button>'
: '<button class="ml-cb" data-ml-acao="janela-destacar" aria-label="Abrir em outra janela" title="Abrir em outra janela — para o outro monitor; o 3D fica livre"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px;margin-right:6px"><path d="M9.5 2.5h4v4M13.5 2.5 8 8M7 3.5H3.5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9"/></svg>Abrir em outra janela</button>') : "") +
'<button class="ml-cb" data-ml-acao="fechar" aria-label="Fechar" title="Fechar (Esc) — os dados ficam na obra">✕</button></header>';
}
function ba() {
var Ab = S(), Bb = Ab.querySelector(".ml-jan"), Cb = aa();
if (x.modo !== "vista") nb();
if (x.modo === "passos") {
Cb += '<div class="ml-corpo"><nav class="ml-trilho" aria-label="Passos">' + _.map(function (Db) { return '<button class="ml-passo" data-ml-acao="passo" data-ml-v="' + Db.n + '"' + (Db.n === x.passo ? ' aria-current="step"' : "") + '><span class="n">' + Db.n + "</span><span><b>" + Db.t + "</b><small data-ml-resumo=\"" + Db.n + "\">" + d($(Db.n)) + "</small></span></button>"; }).join("") + "</nav>" +
'<main class="ml-palco" data-ml-passo="' + x.passo + '">' + (x.passo === 1 ? da() : x.passo === 2 ? ha() : ma()) + "</main></div>" +
'<footer class="ml-rod"><span class="ml-msg">' + d(x.passo === 3 ? "O sistema decide nós, flambagem e travamentos; o que ele não sabe vira aviso, nunca número chutado." : "Os dados ficam salvos na obra.") + "</span>" +
(x.passo > 1 ? '<button class="ml-bt" data-ml-acao="passo" data-ml-v="' + (x.passo - 1) + '">Voltar</button>' : "") +
(x.passo < 3 ? '<button class="ml-bt" data-ml-acao="passo" data-ml-v="' + (x.passo + 1) + '">Próximo</button>' : "") + '<button class="ml-bt pri" data-ml-acao="calcular"' + (x.calculando ? " disabled" : "") + ">Calcular</button>" + '<button class="ml-bt" data-ml-acao="corrigir" title="Calcula e corrige sozinho, em até 5 voltas: barras (o perfil mais leve que passa), nós de tubo e com chapa, mecanismo e ligações/placas — tudo recalculado, num lote só no modelo (Ctrl+Z desfaz). O que não tem correção automática aparece como pendência."' + (x.calculando ? " disabled" : "") + ">Calcular e corrigir</button></footer>";
} else if (x.modo === "calculando") {
Cb += '<div class="ml-corpo cheio"><main class="ml-palco" data-ml-modo="calculando"><div class="ml-card" style="max-width:520px;margin:60px auto;text-align:center"><h3>Calculando a estrutura</h3><p class="ml-nota">Modelo, combinações, 2ª ordem, verificação de cada barra' + (A().otimizar ? " e a busca do perfil mais leve por grupo" : "") + ".</p><div data-ml=\"progresso\" style=\"text-align:left\"></div></div></main></div><footer class=\"ml-rod\"><span class=\"ml-msg\"></span></footer>";
} else if (x.modo === "resultado") {
Cb += '<div class="ml-corpo cheio"><main class="ml-palco" data-ml-modo="resultado">' + pa(x.r) + "</main></div>" + qa();
} else if (x.modo === "pranchas" || x.modo === "folha") {
Cb += '<div class="ml-corpo cheio"><main class="ml-palco" data-ml-modo="' + x.modo + '">' + (x.modo === "pranchas" ? Xa() : Ya()) + "</main></div>" +
'<footer class="ml-rod"><span class="ml-msg">' + d(x.pranchas ? x.pranchas.folhas.length + " folhas · carimbo RA · Padrão RA de detalhamento (penas, letra RomanS, cotas em mm)" : "") + "</span>" +
(x.modo === "folha" ? '<button class="ml-bt" data-ml-acao="pranchas-voltar">Todas as folhas</button><button class="ml-bt" data-ml-acao="folha-nav" data-ml-v="-1">← Anterior</button><button class="ml-bt" data-ml-acao="folha-nav" data-ml-v="1">Próxima →</button>'
: '<button class="ml-bt" data-ml-acao="resultado">Voltar ao resultado</button><button class="ml-bt" data-ml-acao="pranchas-svg">Baixar SVG (.zip)</button><button class="ml-bt" data-ml-acao="pranchas-dxf">DXF (.zip)</button><button class="ml-bt" data-ml-acao="pranchas-dwg">DWG</button><button class="ml-bt pri" data-ml-acao="pranchas-imprimir">Imprimir / PDF</button>') + "</footer>";
} else if (x.modo === "vista") {
Cb += '<div class="ml-corpo cheio"><main class="ml-palco" style="padding:0" data-ml-modo="vista"><div data-ml="vista3d" style="position:relative;width:100%;height:100%;min-height:420px"></div></main></div><footer class="ml-rod"><span class="ml-msg">Aproveitamento, deformada e flambagem global do cálculo.</span><button class="ml-bt" data-ml-acao="resultado">Voltar ao resultado</button></footer>';
}
Bb.innerHTML = Cb; Bb.setAttribute("data-ml-modo", x.modo);
if (!Ab.contains(b.activeElement)) { try { Bb.focus({ preventScroll: true }); } catch (Db) {} }
}
function ca(Ab, Bb, Cb) { return '<div class="ml-seg" role="group">' + Cb.map(function (Db) { return '<button type="button" data-ml-acao="' + Ab + '" data-ml-v="' + Db[0] + '" aria-pressed="' + (String(Bb) === String(Db[0])) + '">' + d(Db[1]) + "</button>"; }).join("") + "</div>"; }
function da() {
var Ab = A(), Bb = O(), Cb = x.G, Db = '<h3>Estrutura e apoios</h3><p class="ml-d">O sistema lê as peças desenhadas na Metálica: as pontas que se tocam viram nós; a peça que passa por um nó continua por ele. Diga só como são as bases e as ligações que não foram desenhadas.</p>';
if (!Bb) return Db + '<div class="ml-prob"><p>O motor do cálculo não carregou nesta tela.</p></div>';
var Eb = {}; Bb.pecas.forEach(function (Lb) { Eb[Lb.papel] = (Eb[Lb.papel] || 0) + 1; });
Db += '<div class="ml-card"><h4>O que o sistema leu</h4><div class="ml-lin">' +
["pilar", "viga", "terca", "diagonal"].map(function (Lb) { return '<span class="ml-chip">' + (Eb[Lb] || 0) + " " + { pilar: "pilares", viga: "vigas", terca: "terças", diagonal: "diagonais" }[Lb] + "</span>"; }).join("") +
(Cb ? '<span class="ml-chip">' + Cb.modelo.nos.length + " nós</span><span class=\"ml-chip\">" + Cb.modelo.apoios.length + " apoios</span>" : "") +
(Object.keys(Bb.ligacoes).length ? '<span class="ml-chip ok">' + Object.keys(Bb.ligacoes).length + " ligação(ões) desenhada(s)</span>" : "") + "</div>" +
'<label class="ml-lin" style="gap:6px;font-size:12.5px"><input type="checkbox" data-ml-campo="soSelecao"' + (Ab.soSelecao ? " checked" : "") + "> Calcular só as peças selecionadas no modelo (" + M().length + " selecionada(s))</label>";
var Fb = !Ab.soSelecao ? N(Ab) : null;
if (Fb) {
var Gb = F().filter(function (Lb) { return Lb && Fb.indexOf(String(Lb.id)) < 0 && ((Lb.tipo === "metal" && Lb.metal && Lb.metal.kind === "perfil" && !Lb.metal.lig) || ((Lb.tipo === "pilar" || Lb.tipo === "viga") && Lb.material === "aco")); }).length;
Db += '<p class="' + (Gb ? "ml-aviso" : "ml-nota") + '" data-ml="portico">Calculando só as <b>' + Fb.length + " peças do pórtico paramétrico</b> da biblioteca" + (Gb ? " — <b>" + Gb + " outra(s) barra(s) de aço do modelo ficam fora</b>" : "") + '. <button class="ml-bt mini" data-ml-acao="todas-pecas">Calcular todas as barras do modelo</button></p>';
}
if (!Bb.pecas.length) Db += '<p class="ml-aviso">Nenhuma barra de aço desenhada' + (Ab.soSelecao ? " na seleção" : "") + ": use Metálica › Peças (Pilar, Viga, Diagonal, Terça).</p>";
if (Bb.semPerfil.length) Db += '<p class="ml-aviso">' + Bb.semPerfil.length + " peça(s) sem perfil do catálogo: " + d(Bb.semPerfil.map(function (Lb) { return Lb.nome; }).join("; ")) + ' — escolha o perfil nas Propriedades. <button class="ml-bt mini" data-ml-acao="selecionar" data-ml-v="' + d(Bb.semPerfil.map(function (Lb) { return Lb.id; }).join(",")) + '">Selecionar</button></p>';
if (Bb.semAco.length) Db += '<p class="ml-aviso">' + Bb.semAco.length + " peça(s) com aço desconhecido: " + d(Bb.semAco.map(function (Lb) { return Lb.nome + " (" + Lb.aco + ")"; }).join("; ")) + "." + (Bb.semAco.some(function (Lb) { return Lb.estrutura; }) ? ' <button class="ml-bt mini pri" data-ml-acao="solucao" data-ml-v="aco-estrutura">Usar ASTM A572 Gr.50 nas peças da aba Estrutura</button>' : "") + "</p>";
if (Bb.estrutura && Bb.estrutura.aco) Db += '<p class="ml-nota" data-ml="estrutura-aco">' + Bb.estrutura.aco + " pilar(es)/viga(s) de aço da aba Estrutura lido(s)" + (Ab.acoEstrutura ? " (aço " + d(Ab.acoEstrutura) + ")" : "") + ".</p>";
e(Bb.avisos).forEach(function (Lb) { Db += '<p class="ml-nota">' + d(Lb) + "</p>"; });
Db += "</div>";
Db += ja() + Pa();
var Hb = Cb ? Cb.bases : [];
var Ib = Ab.apoios.fckFundacao, Jb = Ib == null || String(Ib).trim() === "" || !(c(String(Ib).replace(",", "."), 0) > 0);
var Kb = Hb.some(function (Lb) { return Lb.tipo === "engastada"; }) || (!Hb.length && Ab.apoios.basePadrao === "engastada");
Db += '<div class="ml-card" data-ml="bases"><h4>Bases dos pilares</h4><div class="ml-lin">' + ca("basePadrao", Ab.apoios.basePadrao, [["engastada", "Todas engastadas"], ["rotulada", "Todas rotuladas"]]) + '<span class="ml-nota">Padrão: engastada (em galpão a maioria das bases é engastada). Engastada: a fundação recebe momento (bloco maior, chumbadores fora das mesas). Rotulada: recebe só forças.</span></div>' +
'<div class="ml-lin"><label class="ml-campo">fck da fundação (MPa)<input data-ml-campo="fckFundacao" value="' + d(Ib == null ? "" : String(Ib)) + '" inputmode="decimal" placeholder="ex.: 25" style="width:7em"></label><span class="ml-nota">Os chumbadores da placa ancoram no concreto da fundação: sem o fck a ancoragem não é verificada e a placa fica A CONFIRMAR. O fck informado na fundação desenhada (Propriedades) manda sobre este; vale a partir do próximo cálculo.</span></div>' +
(Jb && Kb ? za(Hb) : "") +
(Hb.length ? '<table class="ml-t"><thead><tr><th>Pilar</th><th>Peça</th><th>Cota da base</th><th>Base</th></tr></thead><tbody>' + Hb.map(function (Lb) {
var Mb = Ab.apoios.bases[Lb.peca] || "";
return "<tr><td>" + d(Lb.mid) + "</td><td>" + d((x.lido.pecas.filter(function (Nb) { return Nb.id === Lb.peca; })[0] || {}).nome || Lb.peca) + '</td><td class="n">' + g(Lb.cota, 2) + ' m</td><td><select data-ml-campo="base" data-ml-peca="' + d(Lb.peca) + '"><option value=""' + (!Mb ? " selected" : "") + ">como todas (" + (Ab.apoios.basePadrao === "engastada" ? "engastada" : "rotulada") + ')</option><option value="rotulada"' + (Mb === "rotulada" ? " selected" : "") + '>rotulada</option><option value="engastada"' + (Mb === "engastada" ? " selected" : "") + ">engastada</option></select></td></tr>";
}).join("") + "</tbody></table>" : '<p class="ml-nota">Nenhuma base encontrada: a ponta de baixo do pilar que não encosta em nenhuma peça vira base.</p>') + "</div>";
Db += '<div class="ml-card"><h4>Ligações que NÃO foram desenhadas</h4><p class="ml-nota" style="margin-top:0">A ligação desenhada (chapa de extremidade → rígida; cantoneira dupla, clip, gusset → rotulada; cobrejunta → contínua) sempre manda.</p>' +
ea(Cb, Ab) +
'<div class="ml-lin"><span style="min-width:120px">Viga × viga</span>' + ca("vigaViga", Ab.ligacoes.vigaViga, [["rotulada", "Rotulada"], ["rigida", "Rígida"]]) + "</div>" +
'<div class="ml-lin" title="Ligação de momento desenhada com rigidez calculada (método dos componentes, EN 1993-1-8): a ponta da viga vira mola rotacional Sj,ini/η (5.1.2). Sem rigidez válida, a ponta fica rígida e o motivo sai nas decisões."><span style="min-width:120px">Rigidez das ligações</span>' + ca("rigidezLig", Ab.ligacoes.rigidez === "sim" ? "sim" : "nao", [["nao", "Não considerar"], ["sim", "Considerar (mola Sj)"]]) + "</div>" + fa(Cb, Ab) + "</div>";
return Db;
}
function ea(Ab, Bb) {
var Cb = Ab && Ab.ligDirecao, Db = Cb && Cb.auto;
function Eb(Gb) { var Hb = Bb.ligacoes["vigaPilar" + Gb]; return '<div class="ml-lin" data-ml="vp' + Gb + '"><span style="min-width:150px">Vigas na direção ' + Gb + '</span>' + ca("vigaPilar" + Gb, Hb, [["auto", "Automático"], ["rotulada", "Rotulada"], ["rigida", "Rígida (pórtico)"]]) + (Cb && Hb === "auto" ? '<span class="ml-nota">agora: ' + d(Cb[Gb].txt) + "</span>" : "") + "</div>"; }
var Fb = Db ? (Db.plano ? "Plano do pórtico identificado na direção " + Db.plano + ": " + Db.motivo + "." : "Não deu para identificar o plano do pórtico com segurança (" + Db.motivo + "): no Automático as duas direções ficam rotuladas — escolha Rígida na direção do pórtico.") : "";
return '<p class="ml-nota" style="margin:6px 0 0"><b>Viga × pilar</b> — no galpão: rígida no plano do pórtico, rotulada na longitudinal (o X do contraventamento segura). X e Y são os eixos da planta; a viga oblíqua usa a direção dominante; Ponta a ponta e a ligação desenhada mandam sobre a direção.</p>' +
Eb("X") + Eb("Y") + (Fb ? '<p class="ml-nota" data-ml="plano-portico">' + d(Fb) + "</p>" : "");
}
function fa(Ab, Bb) {
if (!Ab) return "";
var Cb = Bb.ligacoes.pontas || {}, Db = [];
Ab.membros.forEach(function (Eb) {
if (Eb.papelLivre !== "viga") return;
var Fb = ["ini", "fim"].map(function (Gb) {
var Hb = (Eb.pontas || {})[Gb] || {}; if (Hb.tipo === "livre" || Hb.tipo === "apoio" || Hb.lig) return "<td>" + d(Hb.tipo === "livre" ? "livre" : Hb.tipo === "apoio" ? "apoio" : "desenhada (" + (Hb.tipo === "continua" ? "contínua" : Hb.tipo) + ")") + "</td>";
var Ib = Eb.peca + ":" + Gb, Jb = Cb[Ib] || "";
return '<td><select data-ml-campo="ponta" data-ml-chave="' + d(Ib) + '"><option value=""' + (!Jb ? " selected" : "") + ">padrão</option><option value=\"rigida\"" + (Jb === "rigida" ? " selected" : "") + ">rígida</option><option value=\"rotulada\"" + (Jb === "rotulada" ? " selected" : "") + ">rotulada</option></select></td>";
}).join("");
Db.push('<tr data-ml-viga="' + d(Eb.peca) + '"><td><b>' + d(Eb.id) + "</b></td><td>" + d(Eb.nome) + '</td><td class="n">' + g(Eb.L, 2) + " m</td>" + Fb + "</tr>");
});
if (!Db.length) return "";
return '<details class="ml-card" data-ml="pontas" style="margin:10px 0 0"' + (Object.keys(Cb).length ? " open" : "") + '><summary><b>Ponta a ponta</b> — a ligação de cada viga (quando uma é rígida e outra rotulada: pórtico com vigas de ligação)</summary>' +
'<table class="ml-t"><thead><tr><th>Viga</th><th>Peça</th><th>L</th><th>Início</th><th>Fim</th></tr></thead><tbody>' + Db.join("") + "</tbody></table></details>";
}
function ga(Ab) {
var Bb = k(), Cb = {}, Db = '<option value=""' + (!Ab ? " selected" : "") + ">sem sobrecarga de uso</option>";
Bb.USOS.forEach(function (Eb) { (Cb[Eb.grupo] = Cb[Eb.grupo] || []).push(Eb); });
Object.keys(Cb).forEach(function (Eb) { Db += '<optgroup label="' + d(Eb) + '">' + Cb[Eb].map(function (Fb) { return '<option value="' + Fb.id + '"' + (Fb.id === Ab ? " selected" : "") + ">" + d(Fb.local) + (Fb.q != null ? " — " + g(Fb.q, Fb.q < 1 ? 2 : 1) + " kN/m²" : "") + (Fb.pag ? " (p. " + Fb.pag + ")" : "") + "</option>"; }).join("") + "</optgroup>"; });
return Db;
}
function ha() {
var Ab = A(), Bb = k(), Cb = '<h3>Cargas</h3><p class="ml-d">Peso próprio automático (perfis + ' + g(c(Ab.acrescimo, 0.05) * 100, 0) + ' % de ligações). Por área: o revestimento (permanente) e o USO da NBR 6120 — a carga vai para as vigas por faixas. Pontual: na peça selecionada.</p>';
Cb += '<div class="ml-card"><h4>Áreas carregadas</h4><div class="ml-lin"><button class="ml-bt" data-ml-acao="area-niveis">Um piso por nível</button><button class="ml-bt" data-ml-acao="area-sel">Área com as vigas selecionadas</button><span class="ml-nota">O contorno é o das vigas; a placa vence o menor vão entre vigas paralelas.</span></div>';
if (!Ab.areas.length) Cb += '<p class="ml-nota">Nenhuma área ainda.</p>';
Ab.areas.forEach(function (Gb, Hb) {
var Ib = Gb.uso ? Bb.usoDe(Gb.uso) : null, Jb = Gb.uso ? Bb.usoCarga({ uso: Gb.uso, qInformado: c(Gb.qInformado, null), alturaEstoque: c(Gb.alturaEstoque, null), inclinacaoPct: c(Gb.inclinacaoPct, 3) }) : null;
Cb += '<div class="ml-card" style="background:var(--ml-sup2)" data-ml-area="' + Hb + '"><div class="ml-lin" style="justify-content:space-between"><b>' + d(Gb.nome) + '</b><span class="ml-nota">' + g(Bb.areaPoligono(Gb.poligono), 2) + " m² · cota " + g(Gb.cota, 2) + " m · " + e(Gb.vigas).length + ' vigas</span><button class="ml-bt mini" data-ml-acao="area-tirar" data-ml-v="' + Hb + '">Remover</button></div>' +
'<div class="ml-lin"><label class="ml-campo">Revestimento / piso g (kN/m²)<input data-grandeza="superficie" data-ml-campo="area.g" data-ml-k="' + Hb + '" value="' + d(h(Gb.g)) + '" inputmode="decimal"></label>' +
'<label class="ml-campo">γ do permanente<select data-ml-campo="area.gCategoria" data-ml-k="' + Hb + '">' + [["G-geral", "em geral / equipamentos (1,50)"], ["G-insitu", "industrializado + in loco, p. ex. steel deck com concreto (1,40)"], ["G-industrializado", "industrializado, p. ex. grade, chapa (1,35)"]].map(function (Kb) { return '<option value="' + Kb[0] + '"' + ((Gb.gCategoria || "G-geral") === Kb[0] ? " selected" : "") + ">" + Kb[1] + "</option>"; }).join("") + "</select></label>" +
'<label class="ml-campo">Uso — NBR 6120:2019, Tabela 10<select data-grandeza="superficie" data-ml-campo="area.uso" data-ml-k="' + Hb + '">' + ga(Gb.uso) + "</select></label>" +
(Ib && (Ib.informado || Ib.q == null) && !Ib.cobertura ? '<label class="ml-campo">q informado (kN/m²)<input data-grandeza="superficie" data-ml-campo="area.qInformado" data-ml-k="' + Hb + '" value="' + d(h(Gb.qInformado)) + '" inputmode="decimal"></label>' : "") +
(Ib && Ib.estoque ? '<label class="ml-campo">Altura de estoque (m)<input data-ml-campo="area.alturaEstoque" data-ml-k="' + Hb + '" value="' + d(h(Gb.alturaEstoque == null ? 2.5 : Gb.alturaEstoque)) + '" inputmode="decimal"></label>' : "") +
(Ib && Ib.cobertura ? '<label class="ml-campo">Inclinação (%)<input data-ml-campo="area.inclinacaoPct" data-ml-k="' + Hb + '" value="' + d(h(Gb.inclinacaoPct == null ? 3 : Gb.inclinacaoPct)) + '" inputmode="decimal"></label>' : "") +
'<label class="ml-campo">Direção da placa<select data-ml-campo="area.direcao" data-ml-k="' + Hb + '">' + [["auto", "automática (menor vão)"], ["x", "vigas em x"], ["z", "vigas em z"]].map(function (Kb) { return '<option value="' + Kb[0] + '"' + ((Gb.direcao || "auto") === Kb[0] ? " selected" : "") + ">" + Kb[1] + "</option>"; }).join("") + "</select></label>" +
'<label class="ml-lin" style="gap:6px;font-size:12.5px"><input type="checkbox" data-ml-campo="area.cobertura" data-ml-k="' + Hb + '"' + (Gb.cobertura ? " checked" : "") + "> é cobertura (flecha L/250; recebe o vento)</label></div>" +
(Jb ? (Jb.ok ? '<p class="ml-nota" style="margin:2px 0 0">' + d(Jb.texto) + " — " + d(Jb.referencia) + (Jb.avisos.length ? '<br><span class="ml-aviso">' + d(Jb.avisos.join(" ")) + "</span>" : "") + "</p>" : '<p class="ml-aviso" style="margin:2px 0 0">' + d(Jb.motivo) + "</p>") : "") + "</div>";
});
Cb += "</div>";
Cb += '<div class="ml-card"><h4>Cargas pontuais (equipamento, talha, reação de outra estrutura)</h4><div class="ml-lin"><label class="ml-campo">Distância do início da peça (m)<input data-ml-campo="pt.s" value="' + d(h(x.ptS)) + '" inputmode="decimal" placeholder="meio"></label>' +
'<label class="ml-campo">Fx (kN)<input data-grandeza="forca" data-ml-campo="pt.fx" value="' + d(h(x.ptF && x.ptF[0])) + '" inputmode="decimal" placeholder="0"></label><label class="ml-campo">Fy (kN, − para baixo)<input data-grandeza="forca" data-ml-campo="pt.fy" value="' + d(h(x.ptF && x.ptF[1])) + '" inputmode="decimal" placeholder="−10"></label><label class="ml-campo">Fz (kN)<input data-grandeza="forca" data-ml-campo="pt.fz" value="' + d(h(x.ptF && x.ptF[2])) + '" inputmode="decimal" placeholder="0"></label>' +
'<label class="ml-campo">Caso<select data-ml-campo="pt.caso"><option value="G">permanente (equipamento fixo)</option><option value="Q"' + (x.ptCaso === "Q" ? " selected" : "") + '>variável</option></select></label><button class="ml-bt" data-ml-acao="pt-add">Na peça selecionada</button></div>' +
(Ab.pontuais.length ? '<table class="ml-t"><thead><tr><th>Carga</th><th>Peça</th><th>s (m)</th><th>F x; y; z (kN)</th><th>Caso</th><th></th></tr></thead><tbody>' + Ab.pontuais.map(function (Gb, Hb) { return "<tr><td>" + d(Gb.nome) + "</td><td>" + d(Gb.peca) + '</td><td class="n">' + g(Gb.s, 2) + '</td><td class="n">' + Gb.F.map(function (Ib) { return g(Ib, 2); }).join("; ") + "</td><td>" + d(Gb.caso) + '</td><td><button class="ml-bt mini" data-ml-acao="pt-tirar" data-ml-v="' + Hb + '">Remover</button></td></tr>'; }).join("") + "</tbody></table>" : "") + "</div>";
var Db = k(), Eb = Db.USOS.filter(function (Gb) { return /Escadas e passarelas/.test(Gb.grupo); });
Cb += '<div class="ml-card" data-ml="escadas"><h4>Escadas (NBR 6120)</h4><div class="ml-lin"><button class="ml-bt" data-ml-acao="esc-achar">Achar as escadas</button><span class="ml-nota">Longarinas aos pares: cada uma leva (degraus + uso) × largura/2 por metro em planta; o pé apoia no piso.</span></div>' +
(e(Ab.escadas).length ? '<table class="ml-t"><thead><tr><th>Escada</th><th>Largura</th><th>Degraus (kN/m²)</th><th>Uso — NBR 6120:2019, Tabela 10</th><th></th></tr></thead><tbody>' + Ab.escadas.map(function (Gb, Hb) {
return '<tr data-ml-escada="' + Hb + '"><td>' + d(Gb.nome) + '</td><td class="n">' + g(c(Gb.largura, 0), 2) + ' m</td><td><input data-ml-campo="esc.g" data-ml-k="' + Hb + '" value="' + d(h(Gb.g)) + '" inputmode="decimal" style="width:6em"></td><td><select data-ml-campo="esc.uso" data-ml-k="' + Hb + '"><option value=""' + (!Gb.uso ? " selected" : "") + '>sem sobrecarga</option>' + Eb.map(function (Ib) { return '<option value="' + Ib.id + '"' + (Gb.uso === Ib.id ? " selected" : "") + ">" + d(Ib.local) + " — " + g(Ib.q, 1) + " kN/m²</option>"; }).join("") + '</select></td><td><button class="ml-bt mini" data-ml-acao="esc-tirar" data-ml-v="' + Hb + '">Remover</button></td></tr>';
}).join("") + "</tbody></table>" : '<p class="ml-nota">Nenhuma escada nesta obra ainda.</p>') + "</div>";
var Fb = (Ab.envoltorio || {}).situacao === "interna";
Cb += '<div class="ml-card" data-ml="vento-recado"><h4>Vento (NBR 6123)</h4><p class="ml-nota" style="margin:0">' + (Fb ? "Estrutura dentro de outra edificação: sem vento (o memorial diz isso)." : "O vento sai do envoltório: as faces que o sistema leu da geometria, o fechamento de cada uma e o local da obra — no passo 1.") + ' <button class="ml-bt mini" data-ml-acao="passo" data-ml-v="1">Envoltório e vento</button></p></div>';
return Cb;
}
function ia(Ab) {
var Bb = Ab.caixa; if (!Bb) return "";
var Cb = 300, Db = 180, Eb = 26, Fb = Math.max(0.5, Bb.x1 - Bb.x0), Gb = Math.max(0.5, Bb.z1 - Bb.z0), Hb = Math.min((Cb - 2 * Eb) / Fb, (Db - 2 * Eb) / Gb);
function Ib(Mb) { return Eb + (Mb - Bb.x0) * Hb + ((Cb - 2 * Eb) - Fb * Hb) / 2; } function Jb(Mb) { return Eb + (Mb - Bb.z0) * Hb + ((Db - 2 * Eb) - Gb * Hb) / 2; }
var Kb = '<svg viewBox="0 0 ' + Cb + " " + Db + '" width="' + Cb + '" height="' + Db + '" role="img" aria-label="Planta: contorno e faces" data-ml="planta-faces" style="background:var(--ml-sup2);border-radius:10px;flex:none">';
e(Ab.eixos).forEach(function (Mb) { Kb += '<line x1="' + Ib(Mb.x0).toFixed(1) + '" y1="' + Jb(Mb.z0).toFixed(1) + '" x2="' + Ib(Mb.x1).toFixed(1) + '" y2="' + Jb(Mb.z1).toFixed(1) + '" stroke="#8aa0b6" stroke-width="0.6" stroke-dasharray="6 2 1 2"/>'; var Nb = Mb.dir === "x" ? Ib(Mb.c) : Math.max(9, Ib(Mb.x0) - 8), Ob = Mb.dir === "x" ? Math.max(9, Jb(Mb.z0) - 8) : Jb(Mb.c); Kb += '<circle cx="' + Nb.toFixed(1) + '" cy="' + Ob.toFixed(1) + '" r="7" fill="var(--ml-sup)" stroke="#8aa0b6"/><text x="' + Nb.toFixed(1) + '" y="' + (Ob + 3.5).toFixed(1) + '" font-size="9" text-anchor="middle" fill="currentColor">' + d(Mb.nome) + "</text>"; });
if (e(Ab.contorno).length >= 3) Kb += '<polygon points="' + Ab.contorno.map(function (Mb) { return Ib(Mb[0]).toFixed(1) + "," + Jb(Mb[1]).toFixed(1); }).join(" ") + '" fill="rgba(13,110,189,.08)" stroke="none"/>';
e(Ab.faces).forEach(function (Mb, Nb) { var Ob = (x.fechV || {})[Mb.id], Pb = Ob && Ob !== "aberta" ? "#0d6ebd" : "#e9a23b"; Kb += '<line x1="' + Ib(Mb.a[0]).toFixed(1) + '" y1="' + Jb(Mb.a[1]).toFixed(1) + '" x2="' + Ib(Mb.b[0]).toFixed(1) + '" y2="' + Jb(Mb.b[1]).toFixed(1) + '" stroke="' + Pb + '" stroke-width="' + (Ob && Ob !== "aberta" ? 3.2 : 1.6) + '"' + (Ob && Ob !== "aberta" ? "" : ' stroke-dasharray="5 3"') + "/>";
var Qb = (Ib(Mb.a[0]) + Ib(Mb.b[0])) / 2 + Mb.normal[0] * 11, Rb = (Jb(Mb.a[1]) + Jb(Mb.b[1])) / 2 + Mb.normal[1] * 11; Kb += '<text x="' + Qb.toFixed(1) + '" y="' + (Rb + 3.5).toFixed(1) + '" font-size="9.5" font-weight="700" text-anchor="middle" fill="' + Pb + '">' + (Nb + 1) + "</text>"; });
var Lb = n(); e(Lb && x.G ? Lb.pilaresPlanta(x.G) : []).forEach(function (Mb) { Kb += '<rect x="' + (Ib(Mb.x) - 2.5).toFixed(1) + '" y="' + (Jb(Mb.z) - 2.5).toFixed(1) + '" width="5" height="5" fill="currentColor"/>'; });
return Kb + '<text x="' + (Cb - 6) + '" y="12" font-size="9" text-anchor="end" fill="#8aa0b6">N ↑ (z−)</text></svg>';
}
function ja() {
var Ab = A(), Bb = x.env, Cb = n(); if (!Cb || !Bb || !x.G) return "";
var Db = Cb.casarFechamentos(Bb, Ab.envoltorio), Eb = Db.situacao, Fb = Ab.vento;
x.fechV = {}; Object.keys(Db.faces).forEach(function (Lb) { x.fechV[Lb] = Db.faces[Lb].tipo; });
var Gb = '<div class="ml-card" data-ml="entendeu"><h4>O que o sistema entendeu da geometria</h4><div class="ml-lin" style="align-items:flex-start;gap:14px">' + ia(Bb) +
'<ul class="ml-l" style="flex:1;min-width:240px">' + Bb.resumo.map(function (Lb) { return "<li>" + d(Lb) + "</li>"; }).join("") + "</ul></div></div>";
Gb += '<div class="ml-card" data-ml="faces"><h4>Envoltório e vento (NBR 6123)</h4><div class="ml-lin">' + ca("situacao", Eb, [["livre", "Ao ar livre (vento da NBR 6123)"], ["interna", "Dentro de outra edificação (sem vento)"]]) + "</div>";
if (Eb === "interna") return Gb + '<p class="ml-nota">Sem vento: o memorial registra que a estrutura fica protegida dentro de outra edificação (decisão do engenheiro).</p></div>';
if (Bb.faces.length) Gb += '<table class="ml-t" data-ml="tabela-faces"><thead><tr><th>#</th><th>Face</th><th>Comprimento</th><th>Altura</th><th>Pilares</th><th>Fechamento</th><th>h (m)</th></tr></thead><tbody>' + Bb.faces.map(function (Lb, Mb) {
var Nb = Db.faces[Lb.id] || {}, Ob = Cb.fechamentoDe(Nb.tipo), Pb = Cb.chaveFace(Lb);
return '<tr data-ml-face="' + d(Lb.id) + '"><td><b>' + (Mb + 1) + "</b></td><td>" + d(Lb.nome) + '</td><td class="n">' + g(Lb.L, 2) + ' m</td><td class="n">' + g(Lb.altura, 2) + ' m</td><td>' + d(Lb.marcas.join(", ") || "—") + "</td>" +
'<td><select data-ml-campo="face.tipo" data-ml-face="' + d(Lb.id) + '" data-ml-chave="' + d(Pb) + '"' + (Nb.semEscolha ? ' style="border-color:var(--ml-erro)"' : "") + ">" + (Nb.semEscolha ? '<option value="" selected>— escolha —</option>' : "") + Cb.FECHAMENTOS.map(function (Qb) { return '<option value="' + Qb.id + '"' + (!Nb.semEscolha && Qb.id === Ob.id ? " selected" : "") + ">" + d(Qb.nome) + "</option>"; }).join("") + "</select></td>" +
"<td>" + (Ob.comH ? '<input data-ml-campo="face.h" data-ml-chave="' + d(Pb) + '" value="' + d(h(Nb.h != null ? Nb.h : Math.min(Lb.altura, 1.2))) + '" inputmode="decimal" style="width:5em">' : "—") + "</td></tr>";
}).join("") + "</tbody></table>";
var Hb = Db.cobertura || { tipo: "sem" }, Ib = Cb.coberturaDe(Hb.tipo), Jb = Ib.grupoTelha ? Cb.telhaInfo(Hb.telha || Cb.telhaPadrao(Ib.grupoTelha)) : null;
if (Bb.cobertura) Gb += '<div class="ml-lin" data-ml="cobertura"><span style="min-width:120px"><b>Cobertura</b> (' + (Bb.cobertura.tipo === "plana" ? "topo a " + g(Bb.cobertura.cota, 2) + " m" : "vigas a " + g(Bb.cobertura.inclinacaoGraus, 1) + "°") + ')</span><label class="ml-campo">Fechamento<select data-ml-campo="cob.tipo">' + Cb.COBERTURAS.map(function (Lb) { return '<option value="' + Lb.id + '"' + (Lb.id === Ib.id ? " selected" : "") + ">" + d(Lb.nome) + "</option>"; }).join("") + "</select></label>" +
(Ib.id !== "sem" ? '<label class="ml-campo">Inclinação (%)<input data-ml-campo="cob.incl" value="' + d(h(Hb.inclinacaoPct)) + '" placeholder="' + d(Bb.cobertura.inclinacaoPct >= 1 ? g(Bb.cobertura.inclinacaoPct, 1) : (Jb && Jb.inclMin ? g(Jb.inclMin, 0) + " (mín. da telha)" : "")) + '" inputmode="decimal" style="width:7em"></label><span class="ml-nota">' + d(Jb ? Jb.nome + " — " + g(Jb.peso, 4) + " kN/m² (" + Jb.texto + ")" : "") + "</span>" : "") + "</div>";
if ((Ab.envoltorio || {}).todasAbertas) Gb += '<p class="ml-aviso" data-ml="faces-todas-abertas">As faces sem fechamento escolhido estão DECLARADAS abertas (cálculo de plataforma dos Acessos). <button class="ml-bt mini" data-ml-acao="faces-escolher">Escolher face a face</button></p>';
if (Db.semEscolha.length) Gb += '<p class="ml-aviso" data-ml="faces-sem-escolha">' + Db.semEscolha.length + ' face(s) sem fechamento escolhido — nada vira "aberta" sozinho. <button class="ml-bt mini" data-ml-acao="faces-abertas">As faces sem escolha são abertas</button></p>';
var Kb = Cb.vento(Bb, Db, { coberturaArea: e(Ab.areas).some(function (Lb) { return Lb.cobertura; }) });
Gb += Kb.ok ? '<p class="ml-nota" data-ml="vento-status">' + (Kb.coberturaIsolada ? "Vento: cobertura isolada (faces abertas) — NBR 6123, Tabelas 17/18." : "Vento: calculado pela NBR 6123 com o fechamento destas faces (Tabela 4 nas paredes, Tabelas 5/6 na cobertura, cpi pelo 6.2 e Anexo D).") + "</p>"
: '<p class="ml-aviso" data-ml="vento-status"><b>Vento NÃO VERIFICADO:</b> ' + d(Kb.naoVerificado) + ' <button class="ml-bt mini" data-ml-acao="situacao" data-ml-v="interna">É dentro de outra edificação</button></p>';
Gb += ka(Fb) + '<div class="ml-lin"><label class="ml-campo">V0 (m/s)<input data-ml-campo="vento.v0" value="' + d(h(Fb.v0)) + '" inputmode="decimal" placeholder="mapa"></label><label class="ml-campo">ou latitude<input data-ml-campo="vento.lat" value="' + d(h(Fb.lat)) + '"></label><label class="ml-campo">longitude<input data-ml-campo="vento.lon" value="' + d(h(Fb.lon)) + '"></label>' +
'<label class="ml-campo">Rugosidade<select data-ml-campo="vento.categoria">' + ["I", "II", "III", "IV", "V"].map(function (Lb) { return '<option value="' + Lb + '"' + (Fb.categoria === Lb ? " selected" : "") + ">Categoria " + Lb + "</option>"; }).join("") + "</select></label>" +
'<label class="ml-campo">Uso (S3)<select data-ml-campo="vento.grupoS3">' + (a.AcoVento && a.AcoVento.opcoesS3 ? a.AcoVento.opcoesS3(Fb.grupoS3) : [["20233", "3 (1,00)"]]).map(function (Lb) { return '<option value="' + Lb[0] + '"' + (String(Fb.grupoS3) === Lb[0] ? " selected" : "") + ">" + d(Lb[1]) + "</option>"; }).join("") + "</select></label></div>";
return Gb + "</div>";
}
function ka(Ab) {
var Bb = u() || {}, Cb = Ab.local || [Bb.endereco, Bb.cidade].filter(Boolean).join(", "), Db = c(Ab.lat, null), Eb = c(Ab.lon, null), Fb = a.AcoIsopletas, Gb = null;
if ((Db == null || Eb == null) && c(Ab.v0, null) == null) { var Hb = r(); if (Hb) { Db = Hb.lat; Eb = Hb.lon; Ab = { fonte: Hb.fonte, endereco: Hb.endereco, local: Ab.local }; } }
if (Db != null && Eb != null && Fb && Fb.v0) { try { Gb = Fb.v0(Db, Eb); } catch (Ib) { Gb = null; } }
return '<div class="ml-lin" data-ml="local-vento"><label class="ml-campo" style="flex:1;min-width:260px">Endereço da obra, link do mapa ou coordenadas<input data-ml-campo="vento.local" value="' + d(Cb) + '" placeholder="Rua, número, cidade/UF · link do Google Maps · −18,92, −48,28"></label>' +
'<button class="ml-bt" data-ml-acao="vento-localizar"' + (x.localizando ? " disabled" : "") + ">" + (x.localizando ? "Procurando…" : "Localizar") + "</button></div>" +
(Db != null && Eb != null ? '<p class="ml-nota" data-ml="v0-mapa">Obra em ' + g(Db, 4) + "°; " + g(Eb, 4) + "°" + (Ab.fonte ? " (" + d(Ab.fonte) + ")" : "") + (Ab.endereco ? " — " + d(Ab.endereco) : "") + (Gb && Gb.v0Adotado ? " · V0 = " + g(Gb.v0Adotado, 0) + " m/s no mapa de isopletas da NBR 6123" : "") + "</p>" : "") +
(x.erroLocal ? '<p class="ml-aviso">' + d(x.erroLocal) + "</p>" : "");
}
function la() {
var Ab = A(), Bb = Ab.vento, Cb = b && b.querySelector('#ml-veu [data-ml-campo="vento.local"]'), Db = String((Cb && Cb.value) || Bb.local || "").replace(/[−–]/g, "-").trim();
Bb.local = Db; x.erroLocal = null;
function Eb(Lb, Mb, Nb, Ob) { Bb.lat = Math.round(Lb * 1e6) / 1e6; Bb.lon = Math.round(Mb * 1e6) / 1e6; Bb.fonte = Nb || ""; Bb.endereco = Ob || ""; Bb.v0 = ""; z(); ba(); i("Obra localizada (" + (Nb || "coordenadas") + "): o V0 sai do mapa de isopletas.", "ok", 5000); }
var Fb = a.IcarGeo, Gb = null;
try { Gb = Fb && Fb.lerCoordenada ? Fb.lerCoordenada(Db) : null; } catch (Lb) { Gb = null; }
if (!Gb) { var Hb = /^\s*(-?\d+(?:[.,]\d+)?)\s*[;,\s]\s*(-?\d+(?:[.,]\d+)?)\s*$/.exec(Db); if (Hb) { var Ib = c(Hb[1], NaN), Jb = c(Hb[2], NaN); if (Math.abs(Ib) <= 90 && Math.abs(Jb) <= 180) Gb = { lat: Ib, lon: Jb, fonte: "coordenadas" }; } }
if (Gb) return Eb(Gb.lat, Gb.lon, Gb.fonte, "");
if (Db.length < 4) { x.erroLocal = "Escreva o endereço (rua, número, cidade/UF), cole o link do mapa ou as coordenadas."; ba(); return; }
var Kb = a.Gestao;
if (!Kb || !Kb._icarGeoPost) { x.erroLocal = "A busca de endereço não está disponível aqui: cole o link do mapa ou as coordenadas."; ba(); return; }
x.localizando = true; ba();
Kb._icarGeoPost("/ia/geo/busca", { q: Db }).then(function (Lb) {
x.localizando = false;
var Mb = Lb && Lb.s === 200 && Lb.j && Lb.j.ok ? e(Lb.j.resultados) : [];
if (!Mb.length) { x.erroLocal = (Lb && Lb.s === 200 ? "Não achei esse endereço." : "A busca de endereço não respondeu.") + " Tente com cidade e estado, ou cole o link do mapa ou as coordenadas."; if (R()) ba(); return; }
Eb(+Mb[0].lat, +Mb[0].lon, "endereço (OpenStreetMap)", Mb[0].nome);
}, function () { x.localizando = false; x.erroLocal = "Sem conexão com a busca de endereço: cole o link do mapa ou as coordenadas."; if (R()) ba(); });
}
function ma() {
var Ab = A(), Bb = x.lido || O(), Cb = x.G, Db = Cb ? Object.keys(Cb.grupos) : [];
return '<h3>Calcular</h3><p class="ml-d">Combinações da NBR 8681, análise de 2ª ordem, verificação de todas as barras (NBR 8800 / NBR 14762), flechas (NBR 8800, Anexo C), reações e o memorial.</p>' +
'<div class="ml-card"><label class="ml-lin" style="gap:6px"><input type="checkbox" data-ml-campo="otimizar"' + (Ab.otimizar ? " checked" : "") + "> <b>Achar o perfil mais leve</b> de cada grupo de peças iguais (mesmo papel e mesmo perfil) — o cálculo inteiro é refeito a cada troca</label>" +
(Db.length ? '<table class="ml-t"><thead><tr><th>Grupo</th><th>Perfil</th><th>Peças</th></tr></thead><tbody>' + Db.map(function (Eb) { var Fb = Cb.grupos[Eb]; return "<tr><td>" + d({ pilar: "Pilares", viga: "Vigas", terca: "Terças", diagonal: "Diagonais" }[Fb.papel] || Fb.papel) + "</td><td>" + d(Fb.perfil) + '</td><td class="n">' + Fb.membros.length + "</td></tr>"; }).join("") + "</tbody></table>" : "") + "</div>" +
'<div class="ml-card"><h4>Resumo</h4><ul class="ml-l"><li>' + d($(1)) + "</li><li>" + d($(2)) + "</li><li>Ligações sem desenho: viga × pilar X " + d(Ab.ligacoes.vigaPilarX === "auto" ? "automático" : Ab.ligacoes.vigaPilarX) + " / Y " + d(Ab.ligacoes.vigaPilarY === "auto" ? "automático" : Ab.ligacoes.vigaPilarY) + ", viga × viga " + d(Ab.ligacoes.vigaViga) + "</li>" + (D(Ab) ? '<li class="ml-aviso" data-ml="padrao-novo">' + d(C) + "</li>" : "") + "</ul>" + (!Ab.areas.length && !Ab.pontuais.length ? '<p class="ml-aviso">Sem área nem carga pontual: só o peso próprio será calculado.</p>' : "") + "</div>";
}
function na(Ab) { return Ab > 1 ? "var(--ml-erro)" : Ab > 0.9 ? "var(--ml-aviso)" : Ab > 0.7 ? "#d4a017" : "var(--ml-ok)"; }
function oa(Ab) { return '<div class="ml-barra"><i style="width:' + Math.min(100, Math.round(Ab * 100)) + "%;background:" + na(Ab) + '"></i></div>'; }
function pa(Ab) {
if (!Ab) return '<p class="ml-nota">Ainda não há cálculo.</p>';
var Bb = (x.pilhaSol || []).length ? '<div class="ml-lin" data-ml="sol-desfazer" style="margin-bottom:8px"><span class="ml-nota">Última solução: ' + d(x.pilhaSol[x.pilhaSol.length - 1].texto.split(" (")[0]) + '</span><button class="ml-bt mini" data-ml-acao="sol-desfazer">Desfazer a solução</button></div>' : "";
if (!Ab.ok) {
var Cb = function (Jb) { return e(Jb.solucoes).filter(function (Kb) { return p() && p().TESTAVEIS[Kb.id]; }).length; };
Bb += q() ? q().lista(Ab.problemas, { pre: "ml", titulo: "O cálculo não seguiu", attrs: 'data-ml="problemas"', acoes: wa, vazio: Ab.motivo || "",
antes: function (Jb, Kb) { var Lb = Cb(Jb); return (e(Jb.pecas).length ? '<button class="ml-bt mini" data-ml-acao="selecionar" data-ml-v="' + d(Jb.pecas.join(",")) + '">Selecionar no modelo</button>' : "") +
(Lb >= 2 ? ' <button class="ml-bt mini pri" data-ml-acao="resolver" data-ml-p="' + Kb + '" title="Testa cada solução numa cópia do modelo (o cálculo inteiro refeito, nada gravado) e propõe a mais leve que fecha">Resolver (testar ' + Lb + " soluções)</button>" : ""); },
depois: function (Jb, Kb) { return x.resolver && x.resolver.r === Ab && x.resolver.kP === Kb ? Da(x.resolver) : ""; } })
: '<div class="ml-prob" data-ml="problemas"><h3>O cálculo não seguiu</h3>' + e(Ab.problemas).map(function (Jb) { return '<p data-ml-prob="' + d(Jb.tipo) + '"><b>' + d(Jb.texto) + "</b></p>"; }).join("") + "</div>";
x.probExtra = x.probExtra || {}; Bb += kb(Ab);
return Bb;
}
var Db = e(Ab.flambagem).reduce(function (Jb, Kb) { return Kb.lambda > 0 && Kb.lambda < Jb ? Kb.lambda : Jb; }, Infinity);
var Eb = Ab.situacao ? Ab.situacao.id : (Ab.aprovado ? "aprovado" : "reprovado"), Fb = e(Ab.naoVerificados);
if (J()) {
Eb = "desatualizado";
Bb += '<div class="ml-prob" data-ml="desatualizado" style="border-color:var(--ml-aviso);background:var(--ml-avbg)"><h3 style="margin:0 0 6px">DESATUALIZADO — recalcular</h3><p>O modelo mudou depois deste cálculo (peças movidas ou esticadas — inclusive as que acompanharam pelos vínculos — ou fundação deslocada). Os números abaixo são do modelo de antes e <b>não valem</b> para o de agora; memorial, pranchas e a troca de perfis ficam bloqueados até recalcular.</p><button class="ml-bt pri" data-ml-acao="calcular">Recalcular</button></div>';
}
var Gb = Ab.parametros || {};
if (D({ apoios: Gb.apoios, ligacoes: Gb.ligacoes })) Bb += '<p class="ml-aviso" data-ml="padrao-novo" style="margin:0 0 10px"><b>' + d(C) + "</b> Escolha a base e a ligação viga × pilar em Dados para tirar este aviso.</p>";
Bb += '<div class="ml-kpis"><div class="ml-kpi" data-ml-kpi="situacao"><small>Situação</small><b style="color:' + (Eb === "aprovado" ? "var(--ml-ok)" : Eb === "incompleto" ? "var(--ml-aviso)" : "var(--ml-erro)") + '">' + ({ aprovado: "Aprovado", reprovado: "Reprovado", incompleto: "Incompleto", desatualizado: "Desatualizado" }[Eb] || "Reprovado") + '</b><span class="ml-nota">' + (Eb === "desatualizado" ? "o modelo mudou depois deste cálculo — recalcule" : Eb === "aprovado" ? (tb(Ab) ? "barras, nós e ligações atendem — conferir e assinar pelo responsável técnico" : "as verificações das barras atendem — emitir só com as ligações e as placas de base dimensionadas (o memorial e as pranchas dizem o que falta)") : Eb === "incompleto" ? "barras atendem; NÃO verificado: " + d(Fb.map(function (Jb) { return Jb.tema; }).join(", ")) : Ab.falhas + " verificação(ões) não atende(m)") + "</span></div>" +
'<div class="ml-kpi" data-ml-kpi="peso"><small>Aço dos perfis</small><b>' + g(Ab.peso, 0) + ' kg</b><span class="ml-nota">' + (Ab.taxa ? g(Ab.taxa, 1) + " kg/m² da área carregada" : "") + "</span></div>" +
I(Ab) +
'<div class="ml-kpi"><small>Flambagem global</small><b>' + (isFinite(Db) ? "λcr " + g(Db, 2) : "—") + '</b><span class="ml-nota">deslocabilidade ' + d(Ab.deslocabilidade.classe) + " (Δ2/Δ1 " + g(Ab.deslocabilidade.razao, 2) + ")</span></div>" +
'<div class="ml-kpi"><small>Modelo</small><b>' + Ab.modelo.membros.length + ' barras</b><span class="ml-nota">' + Ab.modelo.modelo.nos.length + " nós · " + Ab.combinacoes.length + " combinações · " + g(Ab.tempoMs / 1000, 1) + " s</span></div></div>";
x.probExtra = {};
Bb += kb(Ab);
if (Ab.estabilidadeGlobal && !Ab.estabilidadeGlobal.ok) Bb += ya("estabilidade", { tipo: "estabilidade", titulo: "A estrutura se desloca demais de lado (grande deslocabilidade)", texto: Ab.estabilidadeGlobal.texto,
solucoes: [{ id: "engastar-bases", texto: "Engastar as bases dos pilares", muda: "bases engastadas e novo cálculo (\"Desfazer a solução\" volta)" }, { id: "ligacoes-rigidas", texto: "Ligações viga × pilar rígidas", muda: "ligações rígidas e novo cálculo (\"Desfazer a solução\" volta)" }, { id: "contraventar", texto: "Gerar o contraventamento (X nos planos que se movem)", muda: "diagonais novas no modelo (Ctrl+Z desfaz)" }] }, 'data-ml="estabilidade"');
if (Fb.length) Bb += q() ? q().lista(Fb.map(function (Jb, Kb) {
var Lb = /Vento/.test(Jb.tema), Mb = Lb ? [{ id: "interna", texto: "A estrutura fica dentro de outra edificação (sem vento)" }, { id: "vento-local", texto: "Informar o local da obra (vento)" }] : [];
if (Lb) Mb.push({ id: "rever-envoltorio", texto: "Rever o envoltório (faces e fechamentos)" });
var Nb = { tipo: "nao-verificado", titulo: Jb.tema + " não foi verificado", texto: Jb.motivo, gravidade: "aviso", solucoes: Mb }; x.probExtra["nv" + Kb] = Nb; return Nb;
}), { pre: "ml", titulo: "Não verificado", gravidade: "aviso", attrs: 'data-ml="nao-verificado"', acoes: wa, prefixoIndice: "x:nv" })
: '<div class="ml-prob" data-ml="nao-verificado"><h4>Não verificado</h4>' + Fb.map(function (Jb) { return "<p><b>" + d(Jb.tema) + ":</b> " + d(Jb.motivo) + "</p>"; }).join("") + "</div>";
if (Ab.ligDim && Ab.ligDim.n && a.MetalLigDim) Bb += '<div class="ml-card" data-ml="lig-dim"><h4>Ligações dimensionadas (NBR 8800:2008)</h4><p class="ml-nota" style="margin-top:0">' + d(Ab.ligDim.resumo) + "</p>" +
(Ab.ligDim.pendencias.length ? '<ul class="ml-l">' + Ab.ligDim.pendencias.map(function (Jb) { return '<li class="ml-aviso">' + d(Jb) + "</li>"; }).join("") + "</ul>" : "") +
'<button class="ml-bt mini pri" data-ml-acao="ligdim-modelo">Atualizar parafusos, placas e chumbadores no modelo</button> <span class="ml-nota">memória completa de cada ligação: selecione a peça e abra a Ligação inteligente</span>' +
MetalLigDim.memoriaHtml(Ab.ligDim, { max: 12 }) + "</div>";
if (x.ligAuto && x.ligAuto.r === Ab && a.MetalLigAutoUI) { try { Bb += MetalLigAutoUI.quadroHtml(x.ligAuto); } catch (Jb) {} }
var Hb = Ja(); if (Hb.length) Bb += '<div class="ml-card" data-ml="ajuste-cota" style="border-color:var(--ml-aviso)"><h4>Ajuste de cota das fundações</h4><ul class="ml-l">' + Hb.map(function (Jb) { return '<li class="ml-aviso">' + d(Jb.texto) + "</li>"; }).join("") + '</ul><button class="ml-bt mini pri" data-ml-acao="solucao" data-ml-v="ajustar-topos">Ajustar o topo das fundações (' + Hb.length + ")</button></div>";
if (Ab.trocas) Bb += '<div class="ml-card" data-ml="trocas" style="border-color:var(--ml-aco)"><b>' + Ab.trocas + " peça(s) com perfil novo</b> (o mais leve que passa): " + d(Object.keys(Ab.pecas).filter(function (Jb) { return Ab.pecas[Jb].mudou; }).map(function (Jb) { var Kb = Ab.membros && Ab.membros[Ab.pecas[Jb].membro]; return Ab.pecas[Jb].membro + " " + Ab.pecas[Jb].de + " → " + Ab.pecas[Jb].para + (Kb && isFinite(Kb.razao) ? " (razão " + String(Math.round(Kb.razao * 100) / 100).replace(".", ",") + ")" : ""); }).slice(0, 40).join("; ")) + (Ab.aplicado ? ' <span class="ml-chip ok">aplicado no modelo</span>' : ' — <button class="ml-bt mini pri" data-ml-acao="aplicar">Aplicar os perfis no modelo</button>') + "</div>";
Bb += '<div class="ml-card"><h4>Barras (estado-limite último e deslocamentos)</h4><table class="ml-t" data-ml="barras"><thead><tr><th>Barra</th><th>Peça</th><th>Perfil</th><th>Razão</th><th></th><th>Governa</th><th>Flecha / desloc.</th></tr></thead><tbody>' +
Ab.modelo.membros.map(function (Jb) {
var Kb = Ab.membros[Jb.id] || {}, Lb = Ab.servico.filter(function (Mb) { return Mb.membro === Jb.id; }).sort(function (Mb, Nb) { return Nb.razao - Mb.razao; })[0];
return '<tr data-ml-membro="' + d(Jb.id) + '"><td><b>' + d(Jb.id) + "</b></td><td>" + d(Jb.nome) + "</td><td>" + d(Jb.secao.nome) + '</td><td class="n" style="color:' + na(Kb.razao) + '">' + g(Kb.razao, 2) + "</td><td>" + oa(Kb.razao || 0) + "</td><td>" + d(Kb.governante || "—") + (Kb.sugestao ? '<br><span class="ml-aviso">' + d(Kb.sugestao) + "</span>" : "") + "</td><td>" + (Lb ? '<span style="color:' + na(Lb.razao) + '">' + g(Lb.valor * 1000, 1) + " / " + g(Lb.limite * 1000, 1) + " mm</span>" : "—") + "</td></tr>";
}).join("") + "</tbody></table></div>";
var Ib = Object.keys(Ab.reacoes);
if (Ib.length) Bb += '<div class="ml-card"><h4>Cargas na fundação (envoltória ELU)</h4><table class="ml-t"><thead><tr><th>Apoio</th><th>Pilar</th><th>Tipo</th><th>Fy mín./máx. (kN)</th><th>H máx. (kN)</th><th>M máx. (kN·m)</th></tr></thead><tbody>' + Ib.map(function (Jb) {
var Kb = Ab.reacoes[Jb], Lb = Kb.envELU, Mb = Math.max(Math.abs(Lb.Fx[0]), Math.abs(Lb.Fx[1]), Math.abs(Lb.Fz[0]), Math.abs(Lb.Fz[1])), Nb = Math.max(Math.abs(Lb.Mx[0]), Math.abs(Lb.Mx[1]), Math.abs(Lb.Mz[0]), Math.abs(Lb.Mz[1]));
return "<tr><td>" + d(Jb) + "</td><td>" + d(Kb.membro || "") + "</td><td>" + d(Kb.tipo || "") + '</td><td class="n">' + g(Lb.Fy[0], 1) + " / " + g(Lb.Fy[1], 1) + '</td><td class="n">' + g(Mb, 1) + '</td><td class="n">' + g(Nb, 1) + "</td></tr>";
}).join("") + "</tbody></table></div>";
Bb += '<div class="ml-card"><h4>Decisões do sistema</h4><table class="ml-t"><tbody>' + Ab.decisoes.map(function (Jb) { return "<tr><td><b>" + d(Jb.tema) + "</b></td><td>" + d(Jb.decisao) + '<br><span class="ml-nota">' + d(Jb.motivo) + "</span></td></tr>"; }).join("") + "</tbody></table></div>";
if (Ab.avisos.length) Bb += '<div class="ml-card"><h4>Avisos</h4><ul class="ml-l">' + Ab.avisos.map(function (Jb) { return '<li class="ml-aviso">' + d(Jb) + "</li>"; }).join("") + "</ul></div>";
Bb += '<div class="ml-card"><h4>Itens não abrangidos (vão para o memorial)</h4><ul class="ml-l">' + e(Ab.naoAbrangidos).map(function (Jb) { return '<li class="ml-nota">' + d(Jb) + "</li>"; }).join("") + "</ul></div>";
if (Ab.otimizacao && Ab.otimizacao.log.length) Bb += '<details class="ml-card"><summary><b>Otimização</b> — ' + Ab.otimizacao.iteracoes + " rodadas</summary><ul class=\"ml-l\">" + Ab.otimizacao.log.map(function (Jb) { return '<li class="ml-nota">' + d(Jb) + "</li>"; }).join("") + "</ul></details>";
return Bb;
}
function qa() {
var Ab = x.r, Bb = Ab && Ab.ok;
return '<footer class="ml-rod"><span class="ml-msg">' + (Bb ? "Memorial, pranchas (DXF/DWG) e vista 3D saem deste resultado." : "Resolva o problema e calcule de novo.") + '</span><button class="ml-bt" data-ml-acao="passo" data-ml-v="1">Dados</button>' +
(Bb ? '<button class="ml-bt" data-ml-acao="ver3d">Ver em 3D</button><button class="ml-bt" data-ml-acao="memorial">Memorial</button><button class="ml-bt" data-ml-acao="memorial-docx">Memorial em Word (.docx)</button>' + (a.MetalNativUI ? '<button class="ml-bt" data-ml-acao="nativ" title="Cada verificação do cálculo, o 3D por aproveitamento e o memorial no padrão NativBIM">Verificações NativBIM</button>' : "") + (o() ? '<button class="ml-bt" data-ml-acao="pranchas">Pranchas</button>' : "") + '' : "") +
'<button class="ml-bt pri" data-ml-acao="calcular">Calcular de novo</button></footer>';
}
function ra() {
if (!a.MetalNativUI || !x.r) return null;
var Ab = x.r;
return a.MetalNativUI.abrir("livre", { resultado: function () { return Ab; }, velho: function () { return x.r !== Ab || J(); },
podeMemorial: function () { return sb("gerar o memorial"); }, completo: function () { ub(); } });
}
function sa(Ab) {
var Bb = A(), Cb = Ab.getAttribute("data-ml-campo"), Db = +Ab.getAttribute("data-ml-k"), Eb = Ab.type === "checkbox" ? Ab.checked : (a.UnidadesUI ? UnidadesUI.texto(Ab) : Ab.value), Fb = false;
if (Cb === "soSelecao") { Bb.soSelecao = Eb; Fb = true; }
else if (Cb === "fckFundacao") { Bb.apoios.fckFundacao = String(Eb == null ? "" : Eb).trim(); Fb = true; }
else if (Cb === "base") { var Gb = Ab.getAttribute("data-ml-peca"); if (Eb) Bb.apoios.bases[Gb] = Eb; else delete Bb.apoios.bases[Gb]; }
else if (Cb === "ponta") { var Hb = Ab.getAttribute("data-ml-chave"); Bb.ligacoes.pontas = Bb.ligacoes.pontas || {}; if (Eb) Bb.ligacoes.pontas[Hb] = Eb; else delete Bb.ligacoes.pontas[Hb]; Fb = true; }
else if (/^area\./.test(Cb)) { var Ib = Bb.areas[Db]; if (!Ib) return; var Jb = Cb.slice(5); Ib[Jb] = Eb; if (Jb === "uso" || Jb === "cobertura") Fb = true; if (Jb === "qInformado" || Jb === "alturaEstoque" || Jb === "inclinacaoPct") Fb = true; }
else if (Cb === "pt.s") x.ptS = c(Eb, null);
else if (/^pt\.f[xyz]$/.test(Cb)) { x.ptF = x.ptF || [0, 0, 0]; x.ptF["xyz".indexOf(Cb.slice(4))] = c(Eb, 0); }
else if (Cb === "pt.caso") x.ptCaso = Eb;
else if (Cb === "vento.ativo") { Bb.vento.ativo = Eb; Fb = true; }
else if (Cb === "face.tipo" && !Eb) { return; }
else if (Cb === "face.tipo" || Cb === "face.h") { var Kb = Ab.getAttribute("data-ml-chave"), Lb = Bb.envoltorio = Bb.envoltorio || f(w.envoltorio); Lb.porChave = Lb.porChave || {}; var Mb = Lb.porChave[Kb] || { tipo: "aberta" }; if (Cb === "face.tipo") Mb.tipo = Eb; else Mb.h = c(Eb, null); Lb.porChave[Kb] = Mb; Fb = true; }
else if (Cb === "cob.tipo" || Cb === "cob.incl") { var Nb = Bb.envoltorio = Bb.envoltorio || f(w.envoltorio); Nb.cobertura = Nb.cobertura || { tipo: "sem" }; if (Cb === "cob.tipo") Nb.cobertura.tipo = Eb; else Nb.cobertura.inclinacaoPct = c(Eb, null); Fb = true; }
else if (Cb === "vento.face") Bb.vento.faces[Ab.getAttribute("data-ml-f")] = Eb;
else if (Cb === "vento.local") Bb.vento.local = Eb;
else if (/^esc\./.test(Cb)) { var Ob = Bb.escadas[Db]; if (Ob) Ob[Cb.slice(4)] = Eb; }
else if (/^vento\./.test(Cb)) Bb.vento[Cb.slice(6)] = Eb;
else if (Cb === "otimizar") Bb.otimizar = Eb;
else if (Cb === "ligAutoModo") { if (a.MetalLigAutoUI) MetalLigAutoUI.definir("aposCalculo", Eb === "sugerir" ? "sugerir" : "ajustar"); return; }
z();
if (Cb === "face.tipo" || Cb === "face.h" || Cb === "cob.tipo") { try { Ka(); } catch (Pb) { i("Fechamento no modelo: " + (Pb && Pb.message ? Pb.message : Pb), "erro", 8000); } }
if (Fb) ba(); else ta();
}
function ta() { _.forEach(function (Ab) { var Bb = b.querySelector('[data-ml-resumo="' + Ab.n + '"]'); if (Bb) Bb.textContent = $(Ab.n); }); }
function ua(Ab, Bb, Cb) {
var Db = A();
if (Ab === "fechar") return Z();
if (Ab === "janela-destacar") return W();
if (Ab === "janela-voltar") return X();
if (Ab === "galpao") { Z(); if (a.MetalCalcUI) MetalCalcUI.abrir(); return; }
if (Ab === "passo") { x.modo = "passos"; x.passo = Math.max(1, Math.min(3, +Bb)); ba(); return; }
if (Ab === "resultado") { x.modo = x.r ? "resultado" : "passos"; ba(); return; }
if (Ab === "basePadrao") { Db.apoios.basePadrao = Bb; delete Db.apoios.padraoNovo; z(); ba(); return; }
if (Ab === "vigaPilarX" || Ab === "vigaPilarY" || Ab === "vigaViga") { Db.ligacoes[Ab] = Bb; if (Ab !== "vigaViga") delete Db.ligacoes.padraoNovo; z(); ba(); return; }
if (Ab === "rigidezLig") { Db.ligacoes.rigidez = Bb === "sim" ? "sim" : "nao"; z(); ba(); return; }
if (Ab === "selecionar") { cb(String(Bb || "").split(",").filter(Boolean)); return; }
if (Ab === "area-niveis") {
if (!x.G) O(); if (!x.G) { i("Nenhuma estrutura lida para achar os níveis.", "aviso"); return; }
var Eb = k().areasPorNivel(x.G); if (!Eb.length) { i("Nenhuma viga horizontal para formar um piso.", "aviso"); return; }
Eb.forEach(function (Yb) { if (!Db.areas.some(function (Zb) { return Zb.id === Yb.id; })) Db.areas.push({ id: Yb.id, nome: Yb.nome, cota: Yb.cota, poligono: Yb.poligono, vigas: Yb.vigas, g: "", gCategoria: "G-geral", uso: "", direcao: "auto" }); });
z(); ba(); i(Eb.length + " piso(s) — escolha o revestimento e o uso de cada um.", "ok", 4000); return;
}
if (Ab === "area-sel") {
if (!x.G) O(); var Fb = M(); var Gb = x.G ? k().areaDasVigas(x.G, Fb, "Área " + (Db.areas.length + 1)) : null;
if (!Gb) { i("Selecione no modelo as vigas (horizontais) da área.", "aviso", 5000); return; }
Gb.g = ""; Gb.gCategoria = "G-geral"; Gb.uso = ""; Gb.direcao = "auto"; Db.areas.push(Gb); z(); ba(); return;
}
if (Ab === "area-tirar") { Db.areas.splice(+Bb, 1); z(); ba(); return; }
if (Ab === "pt-add") {
var Hb = M(); if (Hb.length !== 1) { i("Selecione UMA peça no modelo para receber a carga.", "aviso", 5000); return; }
var Ib = (x.ptF || [0, 0, 0]).slice(); if (!Ib.some(function (Yb) { return Yb; })) { i("Informe a força (Fy negativa = para baixo).", "aviso"); return; }
var Jb = null; try { var Kb = F().filter(function (Yb) { return String(Yb.id) === String(Hb[0]); })[0], Lb = Kb && a.MetalCriar ? MetalCriar.linhaAtual(Kb) : null;
if (Lb) { var Mb = [Lb.b[0] - Lb.a[0], Lb.b[1] - Lb.a[1], Lb.b[2] - Lb.a[2]], Nb = Math.sqrt(Mb[0] * Mb[0] + Mb[1] * Mb[1] + Mb[2] * Mb[2]), Ob = x.ptS == null ? Nb / 2 : Math.max(0, Math.min(Nb, x.ptS)); if (Nb > 0) Jb = [0, 1, 2].map(function (Yb) { return Math.round((Lb.a[Yb] + Mb[Yb] * Ob / Nb) * 1e6) / 1e6; }); } } catch (Yb) { Jb = null; }
var Pb = null; try { var Qb = F().filter(function (Yb) { return String(Yb.id) === String(Hb[0]); })[0], Rb = Qb && a.MetalCriar ? MetalCriar.linhaAtual(Qb) : null; if (Rb) Pb = { a: Rb.a.map(function (Yb) { return Math.round(Yb * 1e6) / 1e6; }), b: Rb.b.map(function (Yb) { return Math.round(Yb * 1e6) / 1e6; }) }; } catch (Yb) { Pb = null; }
Db.pontuais.push({ nome: "Carga " + (Db.pontuais.length + 1), peca: Hb[0], s: x.ptS, P: Jb, ref: Pb, F: Ib, caso: x.ptCaso === "Q" ? "Q" : "G" }); z(); ba(); return;
}
if (Ab === "pt-tirar") { Db.pontuais.splice(+Bb, 1); z(); ba(); return; }
if (Ab === "vento-localizar") return la();
if (Ab === "esc-achar") {
if (!x.G) O(); var Sb = x.G && k().escadas ? k().escadas(F(), x.G) : [];
if (!Sb.length) { i("Nenhuma escada no modelo (longarinas aos pares, paralelas).", "aviso", 5000); return; }
Db.escadas = Sb.map(function (Yb) { var Zb = e(Db.escadas).filter(function (_b) { return _b.pecas && _b.pecas.join() === Yb.pecas.join(); })[0]; return { id: Yb.id, nome: Yb.nome, pecas: Yb.pecas, largura: Yb.largura, g: Zb ? Zb.g : Yb.g, gCategoria: "G-industrializado", uso: Zb ? Zb.uso : "passarela-sem-publico", kgDegraus: Yb.kgDegraus, nDegraus: Yb.nDegraus }; });
z(); ba(); i(Sb.length + " escada(s): degraus pelo peso das chapas do modelo; confira o uso.", "ok", 5000); return;
}
if (Ab === "esc-tirar") { Db.escadas.splice(+Bb, 1); z(); ba(); return; }
if (Ab === "calcular") return hb();
if (Ab === "apoio-tirar") { var Tb = Db.apoios.extras || {}; x.pilhaApoios = x.pilhaApoios || []; x.pilhaApoios.push(f(Tb)); if (Bb === "*") Db.apoios.extras = {}; else delete Tb[Bb]; z(); O(); ba(); return; }
if (Ab === "apoio-desfazer") { Oa(); return; }
if (Ab === "faces-abertas") { va(); return; }
if (Ab === "faces-escolher") { if (Db.envoltorio) delete Db.envoltorio.todasAbertas; z(); O(); ba(); return; }
if (Ab === "todas-pecas") { Db.portico = null; z(); O(); ba(); return; }
if (Ab === "situacao") { Db.envoltorio = Db.envoltorio || f(w.envoltorio); Db.envoltorio.situacao = Bb === "interna" ? "interna" : "livre"; z(); ba(); return; }
if (Ab === "solucao") return Aa(Bb, Cb);
if (Ab === "mostrar3d") return Ia(Cb);
if (Ab === "resolver") return Ca(Cb);
if (Ab === "resolver-cancelar") { if (x.resolver) x.resolver.cancelado = true; x.resolver = null; ba(); return; }
if (Ab === "resolver-aplicar") { var Ub = x.resolver, Vb = Ub && e(Ub.solucoes).filter(function (Yb) { return Yb.id === Bb; })[0]; if (!Vb) return; x.resolver = null; return Ea(Vb); }
if (Ab === "sol-desfazer") return Ha();
if (Ab === "pranchas") return Ua();
if (Ab === "pranchas-voltar") { x.modo = "pranchas"; ba(); return; }
if (Ab === "prancha-ver") { x.folha = +Bb || 0; x.modo = "folha"; ba(); return; }
if (Ab === "folha-nav") { var Wb = x.pranchas ? x.pranchas.folhas.length : 1; x.folha = ((x.folha || 0) + (+Bb || 0) + Wb) % Wb; ba(); return; }
if (Ab === "pranchas-imprimir") return Za();
if (Ab === "pranchas-svg") return $a();
if (Ab === "pranchas-dxf") return ab();
if (Ab === "pranchas-dwg") return bb();
if (Ab === "aplicar") return lb();
if (Ab === "ligdim-modelo") { if (L()) return; var Xb = a.MetalPorticosUI; if (Xb && Xb.atualizarLigacoes) { Xb.atualizarLigacoes(x.r); x.convergirLig = 3; } else i("A biblioteca de pórticos não carregou.", "aviso"); return; }
if (Ab === "corrigir") return jb();
if (Ab === "ver3d") return ob();
if (Ab === "memorial") return ub();
if (Ab === "memorial-docx") return xb();
if (Ab === "nativ") return ra();
if (Ab === "cype") return yb();
}
function va() {
var Ab = A(), Bb = n(); O(); if (!Bb || !x.env) return;
var Cb = Ab.envoltorio = Ab.envoltorio || f(w.envoltorio); Cb.porChave = Cb.porChave || {};
var Db = Bb.casarFechamentos(x.env, Cb), Eb = 0;
x.env.faces.forEach(function (Fb) { if (Db.semEscolha.indexOf(Fb.id) >= 0) { Cb.porChave[Bb.chaveFace(Fb)] = { tipo: "aberta" }; Eb++; } });
z(); try { Ka(); } catch (Fb) {} ba(); i(Eb ? Eb + " face(s) sem escolha marcada(s) como ABERTAS." : "Todas as faces já têm fechamento.", "ok", 5000);
}
var wa = { "engastar-bases": true, "ligacoes-rigidas": true, "completar-x": "Completar o X (diagonal do outro sentido)", "completar-x-todos": "Completar o X em todos os planos", "trocar-diagonais": "Trocar a barra redonda por cantoneira/tubo", contraventar: "Gerar o contraventamento (X nos planos que se movem)", "contraventar-plano": "Gerar o X no plano do piso",
ligar: "Ligar as peças soltas (a ponta vai à peça mais perto)", base: "Apoiar os cantos numa parede/estrutura existente", "aco-estrutura": true, "vento-local": true, interna: true, "faces-abertas": true, "rever-envoltorio": true, "informar-fck": true };
function xa(Ab) {
var Bb = Ab && Ab.getAttribute ? String(Ab.getAttribute("data-ml-p") == null ? "" : Ab.getAttribute("data-ml-p")) : "";
if (/^x:/.test(Bb)) return (x.probExtra || {})[Bb.slice(2)] || null;
return Bb !== "" && x.r ? e(x.r.problemas)[+Bb] || null : null;
}
function ya(Ab, Bb, Cb) {
x.probExtra = x.probExtra || {}; x.probExtra[Ab] = Bb;
if (!q()) return '<div class="ml-prob" ' + (Cb || "") + "><p><b>" + d(Bb.texto || Bb.titulo) + "</b></p></div>";
return q().html(Bb, { pre: "ml", indice: "x:" + Ab, acoes: wa, attrs: Cb || "" });
}
function za(Ab) {
var Bb = e(Ab).filter(function (Cb) { return Cb.tipo === "engastada"; }).map(function (Cb) { return Cb.peca; });
return ya("sem-fck", { tipo: "sem-fck", gravidade: "aviso", titulo: "Falta o fck da fundação", texto: "Com a base engastada, os chumbadores da placa ancoram no concreto da fundação. Sem o fck do concreto a ancoragem não é verificada e as placas de base ficam A CONFIRMAR.",
pecas: Bb, solucoes: [{ id: "informar-fck", texto: "Informar o fck da fundação" }] }, 'data-ml="sem-fck"');
}
function Aa(Ab, Bb) {
var Cb = A(), Db = xa(Bb);
var Eb = Db && e(Db.solucoes).filter(function (Gb) { return Gb.id === Ab; })[0];
if (Eb && (Eb.novas || Eb.trocas || (p() && p().estadoDe(Eb)))) return Ea(Eb);
if (Ab === "engastar-bases") { Cb.apoios.basePadrao = "engastada"; delete Cb.apoios.padraoNovo; z(); return hb(); }
if (Ab === "ligacoes-rigidas") { Cb.ligacoes.vigaPilarX = "rigida"; Cb.ligacoes.vigaPilarY = "rigida"; delete Cb.ligacoes.padraoNovo; z(); return hb(); }
if (Ab === "aco-estrutura") { Cb.acoEstrutura = "ASTM A572 Gr.50"; z(); i("Peças de aço da aba Estrutura: ASTM A572 Gr.50 (fy 345 MPa) — o padrão de pilar e viga da Metálica. Vai para as decisões do memorial.", "ok", 6000); if (x.modo === "passos") { O(); ba(); return; } return hb(); }
if (Ab === "interna") { Cb.envoltorio = Cb.envoltorio || f(w.envoltorio); Cb.envoltorio.situacao = "interna"; z(); return hb(); }
if (Ab === "vento-local") { x.modo = "passos"; x.passo = 1; ba(); setTimeout(function () { var Gb = b.querySelector('#ml-veu [data-ml-campo="vento.local"]'); if (Gb) { Gb.scrollIntoView({ block: "center" }); Gb.focus(); } }, 60); return; }
if (Ab === "ajustar-topos") { var Fb = a.MetalLigSugUI && MetalLigSugUI.ajustarTopos ? MetalLigSugUI.ajustarTopos(Ja()) : false; if (Fb) { x.ajustesFeitos = true; ba(); } return; }
if (Ab === "contraventar" || Ab === "contraventar-plano") return La(Ab === "contraventar-plano");
if (Ab === "ligar") return Ma(Db ? e(Db.pecas) : []);
if (Ab === "base") return Na(Db ? e(Db.pecas) : []);
if (Ab === "faces-abertas") { va(); return hb(); }
if (Ab === "informar-fck") { x.modo = "passos"; x.passo = 1; ba(); if (q()) q().irPara('[data-ml-campo="fckFundacao"]', R()); return; }
if (Ab === "lig-todos") { if (a.MetalLigSugUI && MetalLigSugUI.lote) MetalLigSugUI.lote(); return; }
if (Ab === "lig-tipos") { if (a.MetalLigSugUI && MetalLigSugUI.tipos) MetalLigSugUI.tipos(); return; }
if (Ab === "recalcular") { x.modo = "passos"; x.passo = 3; ba(); return; }
if (Ab === "rever-envoltorio") { x.modo = "passos"; x.passo = 1; ba(); setTimeout(function () { var Gb = b.querySelector('#ml-veu [data-ml="faces"]'); if (Gb) Gb.scrollIntoView({ block: "start" }); }, 60); return; }
}
var Ba = 45000;
function Ca(Ab) {
if (!sb("resolver o problema")) return;
var Bb = p(), Cb = l(), Db = x.r, Eb = Ab ? +Ab.getAttribute("data-ml-p") : 0, Fb = Db && e(Db.problemas)[Eb];
if (!Bb || !Cb || !Fb) { i("O Resolver não carregou (js/acoresolverlivre.js).", "erro"); return; }
if (L()) return;
var Gb = e(Fb.solucoes).filter(function (Jb) { return Bb.TESTAVEIS[Jb.id]; });
if (!Gb.length) { i("Nenhuma solução deste problema tem teste automático.", "aviso"); return; }
var Hb = x.resolver = { r: Db, kP: Eb, solucoes: Gb, ent: P(), testes: [], i: 0, t0: Date.now(), rodando: true, cancelado: false };
ba();
function Ib() {
if (x.resolver !== Hb || Hb.cancelado) return;
if (Hb.i >= Gb.length) { var Jb = Bb.escolher(Hb.testes); Hb.proposta = Jb.proposta; Hb.porque = Jb.porque; Hb.rodando = false; ba(); j(Hb.proposta ? "Resolver: proposta pronta — confira e aplique (nada foi mudado)." : "Resolver: nenhuma solução fecha a análise."); return; }
var Kb = Gb[Hb.i];
if (Date.now() - Hb.t0 > Ba) Hb.testes.push({ id: Kb.id, texto: Kb.texto, muda: Kb.muda, massa: Kb.massa, fecha: false, naoTestada: true, motivo: "não testada: passou do limite de " + Math.round(Ba / 1000) + " s" });
else { try { Hb.testes.push(Bb.testar(Hb.ent, Kb)); } catch (Lb) { Hb.testes.push({ id: Kb.id, texto: Kb.texto, fecha: false, motivo: "erro: " + (Lb && Lb.message) }); } }
Hb.i++; ba(); setTimeout(Ib, 30);
}
setTimeout(Ib, 40);
}
function Da(Ab) {
var Bb = '<div class="ml-card" data-ml="resolver" style="margin-top:10px;border-color:var(--ml-aco)"><h4 style="margin:0 0 6px">Resolver o problema</h4>';
if (Ab.rodando) {
var Cb = Ab.solucoes[Ab.i];
Bb += '<p class="ml-nota" data-ml="resolver-progresso">Testando ' + Math.min(Ab.i + 1, Ab.solucoes.length) + " de " + Ab.solucoes.length + (Cb ? ": " + d(Cb.texto.split(":")[0]) : "") + "… (o cálculo inteiro numa cópia do modelo; nada é gravado)</p>" +
'<button class="ml-bt mini" data-ml-acao="resolver-cancelar">Cancelar</button></div>';
return Bb;
}
var Db = Ab.proposta ? e(Ab.solucoes).filter(function (Fb) { return Fb.id === Ab.proposta; })[0] : null, Eb = Db ? Ab.testes.filter(function (Fb) { return Fb.id === Db.id; })[0] : null;
if (Db) {
Bb += '<p data-ml="resolver-proposta"><b>Proposta: ' + d(Db.texto) + '</b></p><ul class="ml-l"><li>O que muda: ' + d(Db.muda || "") + "</li>" +
(e(Db.novas).length ? "<li>Peças criadas: " + Db.novas.length + " (" + d(Db.novas[0].cat || "") + ")</li>" : "") +
(e(Db.trocas).length ? "<li>Peças trocadas: " + d(Db.trocas.map(function (Fb) { return Fb.membro + " " + Fb.de + " → " + Fb.para; }).join("; ")) + "</li>" : "") +
"<li>Aço a mais: " + g(Eb ? Eb.massa : Db.massa, 1) + " kg (perfis)</li>" + (Eb && Eb.efeito ? '<li class="ml-aviso" data-ml="resolver-efeito">Efeito: ' + d(Eb.efeito) + "</li>" : "") +
(Eb ? "<li>Recalculada: a análise fecha — " + (Eb.aprovado ? "barras aprovadas" : (Eb.falhas || 0) + " verificação(ões) ainda não atende(m) (ajuste os perfis depois)") + "</li>" : "") + "</ul>" +
'<p class="ml-nota">' + d(Ab.porque || "") + "</p>" +
'<div class="ml-lin"><button class="ml-bt pri" data-ml-acao="resolver-aplicar" data-ml-v="' + d(Db.id) + '">Aplicar</button> <button class="ml-bt" data-ml-acao="resolver-cancelar">Cancelar</button></div>';
} else Bb += '<p class="ml-aviso" data-ml="resolver-nenhuma"><b>Nenhuma solução automática fecha a análise.</b> ' + d(Ab.porque || "") + "</p>" + '<button class="ml-bt mini" data-ml-acao="resolver-cancelar">Fechar</button>';
Bb += '<table class="ml-t" data-ml="resolver-testes" style="margin-top:8px"><thead><tr><th>Solução testada</th><th>Análise</th><th>Aço a mais</th><th></th></tr></thead><tbody>' + Ab.testes.map(function (Fb) {
return "<tr><td>" + d(String(Fb.texto || Fb.id).split(" — ")[0].split(":")[0]) + (Fb.efeito ? '<br><span class="ml-nota">global — ' + d(Fb.efeito) + "</span>" : "") + "</td><td>" + (Fb.fecha ? '<span style="color:var(--ml-ok)">fecha' + (Fb.aprovado ? ", aprovada" : ", " + (Fb.falhas || 0) + " falha(s)") + "</span>" : '<span class="ml-aviso">' + d(Fb.naoTestada || Fb.inconsistente ? Fb.motivo : "não fecha") + "</span>") + '</td><td class="n">' + (Fb.fecha ? g(Fb.massa, 1) + " kg" : "—") + "</td><td>" +
(Fb.fecha && Fb.id !== Ab.proposta ? '<button class="ml-bt mini" data-ml-acao="resolver-aplicar" data-ml-v="' + d(Fb.id) + '">Aplicar esta</button>' : "") + "</td></tr>";
}).join("") + "</tbody></table></div>";
return Bb;
}
function Ea(Ab) {
var Bb = p(), Cb = m(), Db = A(); if (!Bb || !Ab) return;
if (L()) return;
var Eb = Bb.estadoDe(Ab);
if (Eb) {
var Fb = [];
function muda(Hb, Ib, Jb, Kb) {
var Lb = Object.prototype.hasOwnProperty.call(Db[Hb], Ib);
Fb.push({ o: Hb, k: Ib, tinha: Lb, antes: Lb ? Fa(Db[Hb][Ib]) : undefined, pos: Kb ? undefined : Fa(Jb), apagou: !!Kb });
if (Kb) delete Db[Hb][Ib]; else Db[Hb][Ib] = Jb;
}
if (Eb.basePadrao) { muda("apoios", "basePadrao", Eb.basePadrao); muda("apoios", "padraoNovo", null, true); }
if (Eb.vigaPilar) { muda("ligacoes", "padraoNovo", null, true); muda("ligacoes", "vigaPilar", Eb.vigaPilar); muda("ligacoes", "vigaPilarX", Eb.vigaPilar); muda("ligacoes", "vigaPilarY", Eb.vigaPilar); }
x.pilhaSol = x.pilhaSol || []; x.pilhaSol.push({ campos: Fb, texto: Ab.texto });
z(); i("Aplicado: " + (Ab.muda || Ab.texto) + " — \"Desfazer a solução\" no resultado volta como estava. Calculando…", "ok", 8000);
return hb();
}
if (!Cb || !Cb.enviar) { i("O editor do modelo não está aberto.", "erro"); return; }
var Gb = Bb.opsModelo(Ab, F(), function () { return Cb.novoId(); });
if (!Gb.lote) { i("Nada a aplicar" + (Gb.erros.length ? ": " + Gb.erros.join("; ") : "."), "aviso", 8000); return; }
if (!Cb.enviar(Gb.lote)) { i("O editor recusou a solução.", "erro"); return; }
i("Aplicado: " + (Ab.muda || Ab.texto) + (Gb.erros.length ? " (não feito: " + Gb.erros.join("; ") + ")" : "") + " — Ctrl+Z desfaz. Calculando…", "ok", 9000);
setTimeout(hb, 300);
}
function Fa(Ab) { return Ab === undefined ? undefined : JSON.parse(JSON.stringify(Ab)); }
function Ga(Ab, Bb) {
var Cb = [];
Bb.slice().reverse().forEach(function (Db) {
var Eb = Ab[Db.o] = Ab[Db.o] || {}, Fb = Object.prototype.hasOwnProperty.call(Eb, Db.k);
var Gb = Db.apagou ? !Fb : (Fb && JSON.stringify(Eb[Db.k]) === JSON.stringify(Db.pos));
if (!Gb) { if (Cb.indexOf(Db.k) < 0) Cb.push(Db.k); return; }
if (Db.tinha) Eb[Db.k] = Fa(Db.antes); else delete Eb[Db.k];
});
return Cb;
}
function Ha() {
var Ab = A(), Bb = x.pilhaSol || []; if (!Bb.length) return false;
var Cb = Bb.pop(), Db = [];
if (Cb.campos) Db = Ga(Ab, Cb.campos);
else { Ab.apoios = Cb.apoios; Ab.ligacoes = Cb.ligacoes; }
z(); i("Desfeito: " + Cb.texto.split(" (")[0] + "." + (Db.length ? " Mantido o que você mudou depois: " + Db.join(", ") + "." : ""), "ok", 6000); hb(); return true;
}
function Ia(Ab) {
var Bb = xa(Ab); if (!Bb) return;
var Cb = q() ? q().pecasDe(Bb) : e(Bb.pecas).map(String);
if (!Cb.length) { i("Este problema não aponta peças no modelo.", "aviso"); return; }
var Db = Cb.map(function (Gb) { return "edit:" + Gb; }), Eb = false;
try { if (a.BIM && BIM.selecionar) { BIM.selecionar(Db, "trocar"); Eb = true; } } catch (Gb) {}
var Fb = false; try { if (a.BIM && BIM.enquadrarUids) Fb = !!BIM.enquadrarUids(Db); } catch (Gb) {}
x.ultimoMostrar = { ids: Cb, no: Bb.no || null, selecionou: Eb, enquadrou: Fb };
if (!Eb && !Fb) { i("O 3D não está disponível aqui.", "aviso"); return; }
Z();
i(Cb.length + " peça(s) do problema selecionada(s)" + (Bb.no ? " (nó " + Bb.no + ")" : "") + (Fb ? " e enquadrada(s)" : "") + ". Reabra \"Calcular a estrutura desenhada\" para voltar ao resultado.", "ok", 8000);
}
function Ja() {
if (x.ajustesFeitos) return [];
var Ab = [], Bb = {};
var Cb = {}; Ta().forEach(function (Db) { if (Db && Db.id != null) Cb[String(Db.id)] = Db; });
e(x.ultimasLigacoes).concat(a.MetalLigSugUI && MetalLigSugUI.ajustesCota ? MetalLigSugUI.ajustesCota() : []).forEach(function (Db) {
var Eb = Db && (Db.ajusteCota || (Db.fundacao != null && Db.deslocTopoNovo != null ? Db : null)); if (!Eb || Bb[Eb.fundacao]) return;
var Fb = Cb[String(Eb.fundacao)]; if (Fb && Math.abs(c(Fb.deslocTopo, 0) - c(Eb.deslocTopoNovo, 0)) < 1e-4) return;
Bb[Eb.fundacao] = true; Ab.push(Eb);
});
return Ab;
}
function Ka() {
var Ab = m(), Bb = n(), Cb = a.AcoVedacao; if (!Ab || !Bb || !Cb || !Ab.enviar) return null;
O(); if (!x.G || !x.env) return null;
var Db = A(), Eb = Bb.casarFechamentos(x.env, Db.envoltorio || w.envoltorio), Fb = {}, Gb = {};
F().forEach(function (Pb) { if (Pb && Pb.id != null) Fb[String(Pb.id)] = Pb; });
e(x.lido && x.lido.pecas).forEach(function (Pb) { Gb[String(Pb.id)] = c(Pb.alt, 0); });
var Hb = {};
x.env.faces.forEach(function (Pb) {
var Qb = 0, Rb = Math.abs(c(Pb.normal[0], 0)), Sb = Math.abs(c(Pb.normal[1], 0));
e(Pb.pilares).forEach(function (Tb) { var Ub = Fb[String(Tb)]; if (Ub) Qb = Math.max(Qb, (Rb * c(Ub.comprimento, 0) + Sb * c(Ub.espessura, 0)) / 2); });
Hb[Pb.id] = Qb > 0 ? Qb : 0.10;
});
var Ib = 0; e(x.env.cobertura && x.env.cobertura.vigas).forEach(function (Pb) { Ib = Math.max(Ib, c(Gb[String(Pb)], 0) / 2); });
var Jb = Cb.estrutura(x.env, Eb, { membros: x.G.membros, afastamento: Hb, apoio: Ib || 0.10 });
var Kb = F().filter(function (Pb) { return Pb && Pb.tipo === "vedacao" && Pb.vedacaoDe === "livre"; });
var Lb = Kb.map(function (Pb) { return { op: "apagar", id: Pb.id }; }), Mb = [];
e(Jb.pecas).forEach(function (Pb) { var Qb = Cb.caixa(Pb); if (Qb.erro) { Mb.push(Pb.nome + ": " + Qb.erro); return; } Qb.vedacaoDe = "livre"; Lb.push({ op: "criar", id: String(Ab.novoId()), caixa: Qb }); });
x.vedacao = { pecas: Jb.pecas.length - Mb.length, quantidades: Jb.quantidades, avisos: e(Jb.avisos).concat(Mb) };
if (!Lb.length) return x.vedacao;
if (!Ab.enviar({ op: "lote", id: String(Ab.novoId()), origem: "metal-calc-livre-vedacao", pedido: "Fechamento da estrutura desenhada (" + x.vedacao.pecas + " peças)", ops: Lb })) { i("O editor recusou as peças do fechamento.", "erro"); return x.vedacao; }
var Nb = Jb.quantidades, Ob = [];
if (Nb.cobertura.area > 0) Ob.push("cobertura " + g(Nb.cobertura.area, 1) + " m²");
if (Nb.fechamento.area > 0) Ob.push("fechamento " + g(Nb.fechamento.area, 1) + " m²");
if (Nb.paredes.area > 0) Ob.push("alvenaria " + g(Nb.paredes.area, 1) + " m²");
j(x.vedacao.pecas ? "Fechamento no modelo: " + x.vedacao.pecas + " peça(s) — " + Ob.join(", ") + ". Ctrl+Z desfaz." : "Fechamento no modelo: nenhuma face fechada nem cobertura — as peças anteriores saíram. Ctrl+Z desfaz.");
return x.vedacao;
}
function La(Ab) {
var Bb = m(), Cb = n(), Db = a.MetalCriar; if (!Bb || !Cb || !Db) return;
O(); if (!x.G || !x.env) { i("Não deu para ler a estrutura para gerar o contraventamento.", "aviso"); return; }
var Eb = Cb.contraventar(x.G, x.env); if (Ab) Eb = Eb.filter(function (Kb) { return Math.abs(Kb.a[1] - Kb.b[1]) < 1e-6; });
var Fb = [], Gb = [], Hb = 'BR 5/8" (D 15,88 mm) Gerdau', Ib = Db.perfilCat && Db.perfilCat(Hb) ? Hb : ((Db.FERRAMENTAS && Db.FERRAMENTAS.diagonal && Db.FERRAMENTAS.diagonal.perfil) || "L51X51X4.8");
Eb.forEach(function (Kb) { var Lb = Db.barra(Kb.a, Kb.b, { ferr: "diagonal", cat: Ib }); if (Lb && !Lb.erro) Fb.push({ op: "criar", id: String(Bb.novoId()), caixa: Lb }); else Gb.push(Lb && Lb.erro); });
if (!Fb.length) { i("Nenhum plano para contraventar automaticamente" + (x.env.tipo === "plano" ? ": o pórtico é plano — fora do plano dele só engastando as bases" : "") + ".", "aviso", 8000); return; }
if (!Bb.enviar({ op: "lote", id: String(Bb.novoId()), origem: "metal-calc-livre-contravento", ops: Fb })) { i("O editor recusou o contraventamento.", "erro"); return; }
var Jb = []; Eb.forEach(function (Kb) { if (Jb.indexOf(Kb.plano) < 0) Jb.push(Kb.plano); });
i(Fb.length + " diagonais " + (Ib === Hb ? "de barra redonda 5/8\" em X (só tração)" : Ib.replace(/X/g, " × ")) + " em " + Jb.join("; ") + " — Ctrl+Z desfaz; o cálculo confere (e o perfil mais leve acha outra se precisar). Calculando…", "ok", 8000);
setTimeout(hb, 300);
}
function Ma(Ab) {
var Bb = m(), Cb = n(), Db = a.MetalCriar; if (!Bb || !Cb || !Db) return;
O(); if (!x.G) return;
var Eb = Cb.ligarSoltas(x.G, Ab), Fb = {}; F().forEach(function (Ib) { Fb[String(Ib.id)] = Ib; });
var Gb = [], Hb = Eb.semAlvo.slice();
Eb.linhas.forEach(function (Ib) {
var Jb = Fb[Ib.peca]; if (!Jb || Jb.tipo !== "metal") { Hb.push(Ib.peca); return; }
var Kb = Db.linhaAtual(Jb), Lb = Db.barra(Ib.a, Ib.b, { ferr: Kb.ferr || "viga", perfil: Jb.metal.perfil, giro: Kb.giro, just: Kb.just, lado: Kb.lado, espelhar: Kb.espelhar, papel: Jb.metal.papel, ifc: Jb.ifc, aco: Jb.metal.aco, nivel: Kb.nivel });
if (Lb && !Lb.erro) Gb.push(Db.opAjustar(Ib.peca, Lb)); else Hb.push(Ib.peca);
});
if (Gb.length && !Bb.enviar({ op: "lote", id: String(Bb.novoId()), origem: "metal-calc-livre-ligar", ops: Gb })) { i("O editor recusou a ligação das peças soltas.", "erro"); return; }
i((Gb.length ? Gb.length + " peça(s) ligada(s): a ponta foi até a peça mais perto (" + Eb.linhas.map(function (Ib) { return g(Ib.d * 100, 0) + " cm"; }).join(", ") + ") — Ctrl+Z desfaz." : "") + (Hb.length ? " Sem peça a até 1 m: " + Hb.join(", ") + " — encoste à mão ou apague." : ""), Gb.length ? "ok" : "aviso", 9000);
if (Gb.length) setTimeout(hb, 300);
}
function Na(Ab) {
O(); var Bb = x.G, Cb = A(), Db = x.env; if (!Bb) return;
var Eb = Cb.apoios.extras = Cb.apoios.extras || {}, Fb = f(Eb), Gb = 0, Hb = n();
(Hb && Hb.cantosApoio ? Hb.cantosApoio(Bb, Db, Ab) : []).forEach(function (Ib) { if (Eb[Ib.chave] !== "fixo") { Eb[Ib.chave] = "fixo"; Gb++; } });
if (!Gb) { i("Nenhum vértice do contorno sem peça passando para apoiar — marque o apoio na ponta certa ou desça um pilar.", "aviso", 9000); return; }
x.pilhaApoios = x.pilhaApoios || []; x.pilhaApoios.push(Fb); z();
i(Gb + " canto(s) do contorno apoiado(s) (apoio fixo: parede ou estrutura existente — declarado pelo engenheiro; lista no passo 1, Ctrl+Z desfaz).", "ok", 9000);
hb();
}
function Oa() {
var Ab = A(), Bb = x.pilhaApoios || []; if (!Bb.length) return false;
Ab.apoios.extras = Bb.pop(); z(); i("Apoios declarados desfeitos (o último \"Apoiar os cantos\").", "ok", 6000); if (x.modo === "resultado") hb(); else { O(); ba(); } return true;
}
function Pa() {
var Ab = A(), Bb = (Ab.apoios && Ab.apoios.extras) || {}, Cb = Object.keys(Bb); if (!Cb.length) return "";
var Db = x.G, Eb = {}; if (Db) Db.membros.forEach(function (Fb) { [["ini", Fb.nos[0]], ["fim", Fb.nos[Fb.nos.length - 1]]].forEach(function (Gb) { var Hb = Db.noInfo[Gb[1]]; if (Hb) Eb[Fb.peca + ":" + Gb[0]] = { P: Hb.P, mid: Fb.id }; }); });
return '<div class="ml-card" data-ml="apoios-declarados"><h4>Apoios declarados (parede ou estrutura existente)</h4><table class="ml-t"><thead><tr><th>Ponta</th><th>Posição (m)</th><th>Apoio</th><th></th></tr></thead><tbody>' + Cb.map(function (Fb) { var Gb = Eb[Fb]; return "<tr><td>" + d(Gb ? Gb.mid + (/:ini$/.test(Fb) ? " (início)" : " (fim)") : Fb) + '</td><td class="n">' + (Gb ? g(Gb.P[0], 2) + "; " + g(Gb.P[1], 2) + "; " + g(Gb.P[2], 2) : "—") + "</td><td>" + d(Bb[Fb]) + '</td><td><button class="ml-bt mini" data-ml-acao="apoio-tirar" data-ml-v="' + d(Fb) + '">Remover</button></td></tr>'; }).join("") + "</tbody></table>" +
'<div class="ml-lin"><button class="ml-bt mini" data-ml-acao="apoio-tirar" data-ml-v="*">Remover todos</button>' + ((x.pilhaApoios || []).length ? '<button class="ml-bt mini" data-ml-acao="apoio-desfazer">Desfazer o último (Ctrl+Z)</button>' : "") + '<span class="ml-nota">Vão para as decisões do memorial: confirme na obra que a parede/estrutura recebe as reações.</span></div></div>';
}
function Qa() { var Ab = new Date(), Bb = function (Cb) { return (Cb < 10 ? "0" : "") + Cb; }; return Bb(Ab.getDate()) + "/" + Bb(Ab.getMonth() + 1) + "/" + Ab.getFullYear(); }
function Ra() {
var Ab = {}, Bb = null, Cb = u() || {}; try { if (a.Empresa && Empresa.dados) Ab = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) Bb = Empresa.logo(); } catch (Fb) {}
var Db = A().vento || {};
var Eb = Sa(Cb, Ab);
return { empresa: Ab && Ab.nome ? Ab : "", responsavel: Ab.responsavel || "", registro: Ab.crea || "", tituloProfissional: Ab.titulo || "", obra: Cb.nome || "", proprietario: Eb.cliente, contratante: Eb.cliente,
local: Eb.local || Db.endereco || "", foto3d: a.BIM && a.BIM.fotoIso ? function (Fb) { return a.BIM.fotoIso(Fb); } : undefined, codigo: "EST-MET", revisao: "R00", data: Qa(), formato: "A1", logo: Bb, ligacoes: x.ultimasLigacoesCompletas || null, caixas: F(), fundacoes: Ta() };
}
function Sa(Ab, Bb) {
Ab = Ab || {}; Bb = Bb || {};
var Cb = String(Ab.clienteNome || Ab.cliente || "").trim();
if (!Cb && Ab.clienteId) { try { var Db = Store.obter(Auth.empresaId(), "clientes", Ab.clienteId); Cb = String((Db && (Db.nome || Db.razaoSocial)) || "").trim(); } catch (Gb) { Cb = ""; } }
var Eb = function (Gb) { return String(Gb || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); };
if (Cb && Bb.nome && Eb(Cb) === Eb(Bb.nome)) Cb = "";
var Fb = String(Ab.local || "").trim() || [Ab.endereco, Ab.cidade].filter(Boolean).join(", ");
return { cliente: Cb, local: Fb };
}
function Ta() { try { var Ab = a.BIM && BIM.editarEstado ? BIM.editarEstado().estado : null; return (Ab && Ab.fundacoes) || []; } catch (Bb) { return []; } }
function Ua() {
if (!sb("gerar as pranchas")) return;
var Ab = x.r, Bb = o(); if (!Ab || !Ab.ok || !Bb) { i("As pranchas saem de um cálculo que fechou.", "aviso"); return; }
if (L()) return;
var Cb = []; try { if (a.MetalLigSugUI && MetalLigSugUI.ligacoesComCalculo) Cb = MetalLigSugUI.ligacoesComCalculo(Ab); } catch (Fb) { Cb = []; }
x.ultimasLigacoesCompletas = Cb;
var Db; try { Db = Bb.gerar(Ab, Ra()); } catch (Fb) { i("Pranchas: " + Fb.message, "erro", 9000); return; }
if (!Db || !Db.ok || !e(Db.folhas).length) { i("Pranchas: " + ((Db && e(Db.avisos)[0]) || "nada gerado") + ".", "erro", 9000); return; }
x.pranchas = Db; x.modo = "pranchas"; ba();
var Eb = null; try { Eb = a.MetalFolhasBim ? a.MetalFolhasBim.enviar(Db, {}) : null; } catch (Fb) { Eb = null; }
j("Pranchas da estrutura desenhada: " + Db.folhas.length + " folhas" + (Eb && Eb.cancelado ? " (as Folhas do BIM ficaram como estavam)." : Eb ? " (também em Navegador › Folhas)." : "."));
}
function Va(Ab) {
Ab = String(Ab);
if (/Nenhuma ligação dimensionada/.test(Ab)) return [{ id: "lig-todos", texto: "Ligar todos os nós (dimensiona as ligações do modelo)" }];
if (/ligação\(ões\) que NÃO atende|Ligações: \d+ verificação/.test(Ab)) return [{ id: "lig-tipos", texto: "Ver as ligações que não atendem, por Tipo" }];
if (/O cálculo não está aprovado|SEM vento|casos de vento/.test(Ab)) return [{ id: "recalcular", texto: "Voltar ao cálculo e refazê-lo" }];
if (/Correntes de terça|Correntes das terças|Mãos-francesas|Sem perfil no resultado/.test(Ab)) return [{ id: "sem-acao", texto: "o diâmetro / perfil é definido no dimensionamento das peças secundárias; a folha sai com a pendência em vermelho" }];
return [];
}
function Wa(Ab) {
var Bb = q();
if (!Bb) return '<div class="ml-card" data-ml="pranchas-avisos"><h4>Avisos</h4><ul class="ml-l">' + Ab.map(function (Db) { return '<li class="ml-aviso">' + d(Db) + "</li>"; }).join("") + "</ul></div>";
function Cb(Db) {
if (!Db) return false;
if (Db.id === "lig-todos") return !!(a.MetalLigSugUI && MetalLigSugUI.lote);
if (Db.id === "lig-tipos") return !!(a.MetalLigSugUI && MetalLigSugUI.tipos);
return Db.id === "recalcular";
}
return '<div class="ml-card" data-ml="pranchas-avisos"><h4>Avisos das pranchas</h4>' + Ab.map(function (Db, Eb) {
x.probExtra = x.probExtra || {};
var Fb = { tipo: "prancha-aviso", gravidade: "aviso", titulo: String(Db), texto: "", solucoes: Va(Db) };
x.probExtra["prancha" + Eb] = Fb;
return Bb.html(Fb, { pre: "ml", indice: "x:prancha" + Eb, acoes: Cb, attrs: 'data-ml="prancha-aviso"' });
}).join("") + "</div>";
}
function Xa() {
var Ab = x.pranchas || { folhas: [], avisos: [] };
var Bb = '<h3>Pranchas do projeto executivo — estrutura desenhada</h3><p class="ml-d">' + Ab.folhas.length + " folhas " + d((Ab.folhas[0] || {}).formato || "A1") + " no Padrão RA (carimbo RA). Abra uma folha, imprima em PDF ou baixe os desenhos (SVG, DXF com as penas por camada; DWG pelo DXF).</p>";
if (e(Ab.avisos).length) Bb += Wa(Ab.avisos);
Bb += '<div data-ml="pranchas" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px">' + Ab.folhas.map(function (Cb, Db) {
return '<div class="ml-card" style="margin:0;padding:8px" data-ml-folha="' + d(Cb.id) + '"><div style="background:#fff;border:1px solid var(--ml-linha);border-radius:8px;overflow:hidden;cursor:zoom-in;aspect-ratio:841/594" data-ml-acao="prancha-ver" data-ml-v="' + Db + '" title="Ver a folha grande">' + Cb.svg.replace("<svg ", '<svg style="width:100%;height:100%;display:block" ') + '</div><p style="margin:6px 2px 0"><b>' + d(Cb.numero) + "</b> — " + d(Cb.titulo) + '<br><span class="ml-nota">Escala ' + d(Cb.escala || "indicada") + "</span></p></div>";
}).join("") + "</div>";
return Bb;
}
function Ya() {
var Ab = x.pranchas || { folhas: [] }, Bb = x.folha || 0, Cb = Ab.folhas[Bb];
if (!Cb) return '<p class="ml-nota">Sem folha.</p>';
return '<h3 style="margin-bottom:8px">' + d(Cb.numero + " — " + Cb.titulo) + ' <span class="ml-nota">folha ' + (Bb + 1) + " de " + Ab.folhas.length + " · escala " + d(Cb.escala || "indicada") + '</span></h3><div data-ml="folha" style="background:#fff;border-radius:8px;overflow:hidden">' + Cb.svg.replace("<svg ", '<svg style="width:100%;height:auto;display:block" ') + "</div>";
}
function Za() {
var Ab = x.pranchas; if (!Ab) return;
if (!sb("imprimir as pranchas")) return;
var Bb = Ab.folhas[0] || {}, Cb = { A0: [1189, 841], A1: [841, 594], A2: [594, 420], A3: [420, 297] }[Bb.formato || "A1"] || [841, 594];
var Db = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Pranchas — estrutura metálica — ' + d((u() || {}).nome || "") + "</title><style>@page{size:" + Cb[0] + "mm " + Cb[1] + "mm;margin:0}html,body{margin:0;background:#888}.f{width:" + Cb[0] + "mm;height:" + Cb[1] + "mm;background:#fff;page-break-after:always;overflow:hidden;margin:0 auto 8mm}.f svg{width:100%;height:100%;display:block}@media print{body{background:#fff}.f{margin:0}}</style></head><body>" +
Ab.folhas.map(function (Gb) { return '<div class="f">' + Gb.svg + "</div>"; }).join("") + "</body></html>";
var Eb = a.TesteModulo && TesteModulo.marcarHtml ? TesteModulo.marcarHtml(Db, "modela:metalica") : Db;
if (Eb == null) return;
x.ultimoPrint = Eb;
var Fb = null; try { Fb = a.open("", "_blank"); } catch (Gb) { Fb = null; }
if (Fb && Fb.document) { Fb.document.open(); Fb.document.write(Eb); Fb.document.close(); i("Pranchas abertas em outra aba: imprima em PDF no tamanho " + (Bb.formato || "A1") + ".", "ok", 7000); }
else rb(qb() + "-pranchas-estrutura-desenhada.html", Db, "text/html");
}
function _a(Ab, Bb, Cb) { return (Ab.numero || ("folha-" + (Bb + 1))).replace(/[^\w.-]+/g, "-") + "-" + String(Ab.titulo || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w.-]+/g, "-").slice(0, 40) + "." + Cb; }
function $a() {
var Ab = x.pranchas; if (!Ab || !a.BimBcf || !BimBcf.zipEscrever) { i("O gerador de .zip não carregou.", "erro"); return; }
if (!sb("baixar as pranchas")) return;
var Bb = {}; Ab.folhas.forEach(function (Cb, Db) { Bb[_a(Cb, Db, "svg")] = Cb.svg; });
rb(qb() + "-pranchas-estrutura-desenhada-svg.zip", BimBcf.zipEscrever(Bb), "application/zip");
}
function ab() {
var Ab = x.pranchas, Bb = o(); if (!Ab || !Bb || !Bb.dxf) { i("O DXF das pranchas não carregou.", "erro"); return; }
if (!sb("baixar o DXF das pranchas")) return;
var Cb = {}, Db = [];
try { Ab.folhas.forEach(function (Eb, Fb) { var Gb = _a(Eb, Fb, "dxf"); Cb[Gb] = Bb.dxf(Eb); Db.push(Gb); }); } catch (Eb) { i("DXF: " + Eb.message, "erro", 9000); return; }
x.ultimoDxf = { nomes: Db, bytes: Object.keys(Cb).reduce(function (Eb, Fb) { return Eb + Cb[Fb].length; }, 0), primeiro: Cb[Db[0]], arquivos: Cb };
if (a.BimBcf && BimBcf.zipEscrever) rb(qb() + "-pranchas-estrutura-desenhada-dxf.zip", BimBcf.zipEscrever(Cb), "application/zip");
else Db.forEach(function (Eb) { rb(Eb, Cb[Eb], "application/dxf"); });
i(Db.length + " DXF (R2000, mm de papel 1:1, camadas do Padrão RA com a pena e a cor do CTB, carimbo RA). O AutoCAD abre direto e salva em DWG.", "ok", 9000);
}
function bb() {
var Ab = (a.BimDxf && BimDxf.DWG && BimDxf.DWG.motivo) || "Use o DXF: o AutoCAD abre direto e salva em DWG.";
if (a.UI && UI.modal) UI.modal("DWG das pranchas", '<p style="font-size:13px;line-height:1.5">' + d(Ab) + '</p><p class="muted" style="font-size:12px">O DXF das pranchas sai com as camadas do Padrão RA (pena = espessura de linha da camada; cor = a do CTB), o texto em RomanS e o carimbo RA: no AutoCAD, Abrir → Salvar como → DWG — as camadas, as espessuras e o carimbo vão junto.</p>',
[{ texto: "Baixar o DXF", classe: "primary", onClick: function () { UI.fecharModal(); ab(); } }, { texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
else ab();
}
function cb(Ab) { try { if (a.BIM && BIM.selecionar) BIM.selecionar(Ab.map(function (Bb) { return "edit:" + Bb; }), "trocar"); i(Ab.length + " peça(s) selecionada(s) no modelo.", "ok", 3000); } catch (Bb) { i("Não deu para selecionar: " + Bb.message, "aviso"); } }
var db = { modelo: "Montando o modelo", analise: "Análise", analise80: "Análise com rigidez 0,8 (2ª ordem)", flambagem: "Flambagem global", verificacao: "Verificando as barras" };
function eb(Ab) {
var Bb = db[Ab.fase] || "Calculando";
if (Ab.n && (Ab.fase === "analise" || Ab.fase === "analise80")) Bb += " — combinação " + Ab.k + " de " + Ab.n;
if (Ab.n && Ab.fase === "verificacao") Bb += " — barra " + Ab.k + " de " + Ab.n;
if (Ab.rodada > 1) Bb = "Otimizador, rodada " + Ab.rodada + ": " + Bb;
return Bb;
}
function fb(Ab) {
var Bb = a.Progresso, Cb = Bb ? Bb.ETAPAS_CALCULO.slice() : [];
return Ab ? Cb.map(function (Db) { return { id: Db.id, peso: Db.peso * 0.3, rotulo: Db.rotulo }; }).concat([{ id: "otimizador", peso: 70, rotulo: "Otimizador" }]) : Cb;
}
function gb(Ab, Bb) {
if (!Ab) return;
if (Bb.rodada > 1) { Ab.etapa("otimizador", 1 - Math.pow(0.85, Bb.rodada - 1), eb(Bb)); return; }
var Cb = Bb.n ? Bb.k / Bb.n : 0.5; Ab.etapa(Bb.fase === "flambagem" ? "flambagem" : Bb.fase, Cb, eb(Bb));
}
function hb() {
if (!sb("calcular a estrutura desenhada")) return false;
var Ab = l(); if (!Ab) { i("O cálculo da estrutura desenhada não carregou (js/acodimlivre.js).", "erro", 8000); return false; }
var Bb = P(), Cb = "c" + Date.now(), Db = !!Bb.otimizar, Eb = null, Fb = null;
x.calculando = true; x.modo = "calculando"; x.calcId = Cb; ba();
function Gb(Kb) {
if (x.calcId !== Cb) return;
if (Fb) { try { Fb.terminate(); } catch (Nb) {} Fb = null; }
if (Eb) Eb.fim();
if (Kb) Kb._assin = G();
x.ligAuto = null;
if (Kb && Kb.ok && a.MetalLigAutoUI) { try { x.ligAuto = MetalLigAutoUI.aposCalculo(Kb); if (x.ligAuto) x.ligAuto.r = Kb; } catch (Nb) { x.ligAuto = null; i("Ligações a confirmar: " + (Nb && Nb.message ? Nb.message : Nb), "aviso", 8000); } }
x.calculando = false; x.r = Kb; x.modo = "resultado";
var Lb = x.corrigir; x.corrigir = false; if (Lb) A().otimizar = Lb.otimizarAntes;
ba();
if (Lb && Kb && Kb.ok) { if (Kb.trocas) lb(); else i("Calcular e corrigir: nenhuma peça precisou trocar.", "ok", 6000); }
var Mb = Kb && Kb.ok ? e(Kb.ligacoesDesatualizadas).filter(function (Nb) { return Nb.ligDim; }) : [];
if (x.convergirLig > 0 && Mb.length && Kb.ligDim && a.MetalPorticosUI && MetalPorticosUI.atualizarLigacoes) {
x.convergirLig--;
i("Ligações: o cálculo de agora pede mais que o posto em " + Mb.length + " ligação(ões) — atualizando o modelo e recalculando.", "info", 6000);
try { MetalPorticosUI.atualizarLigacoes(Kb); } catch (Nb) { x.convergirLig = 0; }
if (x.convergirLig >= 0) { setTimeout(function () { hb(); }, 0); return; }
}
if (!Mb.length) x.convergirLig = 0;
j(Kb && Kb.ok ? "Estrutura desenhada: " + (Kb.situacao && Kb.situacao.id === "incompleto" ? "INCOMPLETA (não verificado: " + e(Kb.naoVerificados).map(function (Nb) { return Nb.tema; }).join(", ") + ")" : Kb.aprovado ? "APROVADA" : "REPROVADA") : "Estrutura desenhada: não calculou");
}
function Hb(Kb) { return { ok: false, motivo: "Erro no cálculo: " + Kb, problemas: [{ tipo: "erro", texto: "Erro no cálculo: " + Kb, solucoes: [] }] }; }
function Ib() {
if (x.calcId !== Cb) return;
x.calcId = null; if (Fb) { try { Fb.terminate(); } catch (Kb) {} Fb = null; } if (wAnt) { try { wAnt.terminate(); } catch (Kb) {} wAnt = null; }
x.calculando = false; x.corrigir = false; x.modo = x.r ? "resultado" : "passos"; ba();
i("Cálculo cancelado — nada foi gravado.", "aviso", 6000);
}
function Jb() {
setTimeout(function () {
if (x.calcId !== Cb) return;
var Kb; try { Kb = Ab.calcular(Bb); } catch (Lb) { Kb = Hb(Lb && Lb.message); }
Gb(Kb);
}, 40);
}
setTimeout(function () {
var Kb = document.querySelector('[data-ml="progresso"]');
if (Kb && a.UI && UI.progresso) Eb = UI.progresso(Kb, { titulo: Db ? "Calcular e otimizar" : "Calcular", etapas: fb(Db), cancelar: Ib, texto: "Montando o modelo", fundo: true });
var Lb = typeof Worker === "function" && !(a.location && a.location.protocol === "file:");
if (Lb) { try { Fb = new Worker("js/acolivreworker.js" + (a.ORCAPRO_VER ? "?v=" + a.ORCAPRO_VER : "")); } catch (Mb) { Fb = null; } }
if (!Fb) { if (Eb) Eb.texto("Calculando nesta tela (sem processo paralelo) — a tela fica parada até terminar"); Jb(); return; }
Fb.onmessage = function (Mb) {
var Nb = Mb.data || {}; if (Nb.id !== Cb || x.calcId !== Cb) return;
if (Nb.tipo === "progresso") gb(Eb, Nb);
else if (Nb.tipo === "fim") { var Ob; try { Ob = JSON.parse(Nb.texto); } catch (Pb) { Ob = Hb("resultado ilegível do processo paralelo"); } Gb(Ob); }
else if (Nb.tipo === "erro") { try { Fb.terminate(); } catch (Pb) {} Fb = null; if (Eb) Eb.texto("O processo paralelo falhou (" + Nb.mensagem + ") — calculando nesta tela"); Jb(); }
};
Fb.onerror = function (Mb) { if (x.calcId !== Cb) return; if (Mb && Mb.preventDefault) Mb.preventDefault(); try { Fb.terminate(); } catch (Nb) {} Fb = null; Jb(); };
Fb.postMessage({ tipo: "calcular", id: Cb, entrada: JSON.parse(JSON.stringify(Bb)), op: {} });
}, 30);
return true;
}
var ib = 5;
function jb() {
var Ab = a.AcoAutoCorrigir, Bb = l(), Cb = m();
if (!Ab || !Bb || !Cb || !Cb.enviar) { var Db = A(); x.corrigir = { otimizarAntes: !!Db.otimizar }; Db.otimizar = true; return hb(); }
if (!sb("calcular a estrutura desenhada")) return false;
var Eb = P(), Fb = f(F()), Gb = "a" + Date.now(), Hb = null, Ib = null, Jb = null, Kb = {}, Lb = null, Mb = 0, Nb = 1, Ob = [];
x.calculando = true; x.modo = "calculando"; x.calcId = Gb; x.auto = null; ba();
var Pb = function () { return x.calcId !== Gb; };
var Qb = null; try { if (a.localStorage && localStorage.getItem("orcapro:metal:tempo") === "1") Qb = { t0: Date.now(), u: "" }; } catch (Xb) {}
function Rb() {
if (x.calcId !== Gb) return;
x.calcId = null; if (Ib) { try { Ib.terminate(); } catch (Xb) {} Ib = null; }
if (Hb) Hb.fim();
x.calculando = false; x.modo = x.r ? "resultado" : "passos"; ba();
i("Calcular e corrigir cancelado — nada foi gravado no modelo.", "aviso", 6000);
}
function Sb() { var Xb = []; for (var Yb = 1; Yb <= ib; Yb++) Xb.push({ id: "v" + Yb, peso: 1, rotulo: "Volta " + Yb + " de " + ib }); return Xb; }
function Tb(Xb, Yb) {
if (Pb()) return;
var Zb = Gb + "-" + (++Mb), _b = false;
function $b() { setTimeout(function () { if (Pb()) return; var bc; try { bc = Bb.calcular(Xb); } catch (cc) { bc = { ok: false, motivo: "Erro no cálculo: " + (cc && cc.message) }; } Yb(bc); }, 30); }
var ac = typeof Worker === "function" && !(a.location && a.location.protocol === "file:");
if (ac) {
if (Ib) { if (Jb && Jb !== Ib) { try { Jb.terminate(); } catch (bc) {} } Jb = Ib; Kb[Lb] = Jb; }
try { Ib = new Worker("js/acolivreworker.js" + (a.ORCAPRO_VER ? "?v=" + a.ORCAPRO_VER : "")); } catch (bc) { Ib = null; }
Object.keys(Kb).forEach(function (bc) { if (Kb[bc] !== Jb) delete Kb[bc]; });
if (Ib) { Kb[Zb] = Ib; Lb = Zb; }
}
if (!Ib) { if (Hb) Hb.texto("Volta " + Nb + " de " + ib + ": calculando nesta tela (sem processo paralelo)"); $b(); return; }
Ib.onmessage = function (bc) {
var cc = bc.data || {}; if (cc.id !== Zb || Pb()) return;
if (Qb && cc.tipo === "progresso" && cc.fase + cc.rodada !== Qb.u) { Qb.u = cc.fase + cc.rodada; console.log("[auto-tempo] " + ((Date.now() - Qb.t0) / 1000).toFixed(1) + " s volta " + Nb + " rodada " + cc.rodada + " fase " + cc.fase); }
if (Qb && cc.tipo === "fim") console.log("[auto-tempo] " + ((Date.now() - Qb.t0) / 1000).toFixed(1) + " s volta " + Nb + " fim do Worker: " + cc.ms + " ms no Worker, " + cc.bytes + " bytes");
if (cc.tipo === "progresso") { if (Hb) Hb.etapa("v" + Nb, cc.rodada > 1 ? 1 - Math.pow(0.85, cc.rodada - 1) : (cc.n ? 0.3 * cc.k / cc.n : 0.1), "Volta " + Nb + " de " + ib + " — " + eb(cc)); }
else if (cc.tipo === "fim") { _b = true; var dc; try { dc = JSON.parse(cc.texto); } catch (ec) { dc = { ok: false, motivo: "resultado ilegível do processo paralelo" }; } Yb(dc); }
else if (cc.tipo === "erro") { try { Ib.terminate(); } catch (ec) {} Ib = null; $b(); }
};
Ib.onerror = function (bc) { if (Pb() || _b) return; if (bc && bc.preventDefault) bc.preventDefault(); try { Ib.terminate(); } catch (cc) {} Ib = null; $b(); };
Ib.postMessage({ tipo: "calcular", id: Zb, entrada: JSON.parse(JSON.stringify(Xb)), op: { leve: true } });
}
function Ub(Xb, Yb) {
var Zb = Xb && Xb._analiseNoWorker ? Kb[Xb._analiseNoWorker] : null;
if (!Xb || !Xb._analiseNoWorker || !Zb) { if (Xb && Xb._analiseNoWorker && Xb.avisos) Xb.avisos.push("A análise completa desta volta não voltou do processo paralelo: calcule de novo para ver a deformada e o memorial completos."); Yb(); return; }
var _b = Xb._analiseNoWorker, $b = Gb + "-an";
Zb.onmessage = function (ac) {
var bc = ac.data || {}; if (bc.id !== $b) return;
var cc = null; try { cc = bc.achou ? JSON.parse(bc.texto) : null; } catch (dc) { cc = null; }
if (cc) { Xb.analise = cc; delete Xb._analiseNoWorker; } else if (Xb.avisos) Xb.avisos.push("A análise completa desta volta não voltou do processo paralelo: calcule de novo para ver a deformada e o memorial completos.");
Yb();
};
Zb.postMessage({ tipo: "analise", id: $b, de: _b });
}
var Vb = {
entrada: Eb,
novoId: function () { return Cb.novoId(); },
calcular: function (Xb, Yb) { Tb(Xb, Yb); },
cancelado: Pb,
progresso: function (Xb) { Nb = Math.max(1, Math.min(ib, Xb.volta || 1)); if (Hb) Hb.etapa("v" + Nb, Xb.etapa === "calculo" ? 0.02 : 0.95, Xb.texto); },
ligacoes: function (Xb, Yb) {
var Zb = a.MetalPorticosUI; if (!Zb || !Zb.ligacoesLote) return null;
var _b = Zb.ligacoesLote(Xb, Yb.caixas); if (!_b) return null;
var $b = {}; _b.alvo.pecas.forEach(function (bc) { $b[String(bc)] = true; });
var ac = f(Yb); ac.caixas = e(Yb.caixas).filter(function (bc) { return bc && !$b[String(bc.id)]; }).concat(_b.caixas);
if (Array.isArray(ac.ids)) ac.ids = ac.ids.filter(function (bc) { return !$b[String(bc)]; }).concat(_b.caixas.map(function (bc) { return String(bc.id); }));
Ob = _b.extras;
return { entrada: Ab.reaplicar(ac, Yb), texto: _b.lote.pedido || "" };
}
};
setTimeout(function () {
var Xb = document.querySelector('[data-ml="progresso"]');
if (Xb && a.UI && UI.progresso) Hb = UI.progresso(Xb, { titulo: "Calcular e corrigir", etapas: Sb(), cancelar: Rb, texto: "Volta 1 de " + ib + ": calculando", fundo: true });
Ab.rodar(Vb, { voltas: ib, aoFim: function (Yb) { if (x.calcId !== Gb) return; Ub(Yb.resultado, function () { Wb(Yb); }); } });
}, 30);
function Wb(Xb) {
{
if (x.calcId !== Gb) return;
if (Ib) { try { Ib.terminate(); } catch (cc) {} Ib = null; } if (Jb) { try { Jb.terminate(); } catch (cc) {} Jb = null; }
if (Hb) Hb.fim();
x.calculando = false;
if (Xb.cancelado) { x.modo = x.r ? "resultado" : "passos"; ba(); return; }
var Yb = Xb.resultado;
var Zb = Date.now(), _b = Ab.loteModelo(Fb, Xb.entrada.caixas, function () { return Cb.novoId(); }), $b = false;
if (_b) {
var ac = {}; e(Xb.entrada.caixas).forEach(function (cc) { ac[String(cc.id)] = true; });
Ob.forEach(function (cc) { if (cc && cc.id != null && ac[String(cc.id)]) _b.ops.push(cc); });
$b = !!Cb.enviar(_b);
if (!$b) i("O editor recusou as correções — o modelo ficou como estava.", "erro", 9000);
}
if (Yb) { Yb._assin = $b || !_b ? G() : null; if ($b || !_b) Yb.aplicado = true; }
x.auto = { tempos: Xb.tempos, gravarMs: Date.now() - Zb, voltas: Xb.voltas, tempoMs: Xb.tempoMs, aplicadas: Xb.aplicadas, pendencias: Xb.pendencias, relatorio: Xb.relatorio, convergiu: Xb.convergiu, gravou: $b, r: Yb };
x.ligAuto = null;
x.r = Yb; x.modo = "resultado"; ba();
var bc = Xb.aplicadas.length;
i(Xb.convergiu ? "Calcular e corrigir: APROVADO em " + Xb.voltas + " volta(s)" + (bc ? " — " + bc + " correção(ões) no modelo (Ctrl+Z desfaz tudo)" : "") + "." : "Calcular e corrigir: " + Xb.voltas + " volta(s), " + bc + " correção(ões); " + Xb.pendencias.length + " pendência(s) sem correção automática (ver abaixo).", Xb.convergiu ? "ok" : "aviso", 10000);
j(Yb && Yb.ok ? "Estrutura desenhada: " + (Yb.aprovado ? "APROVADA" : Yb.situacao && Yb.situacao.id === "incompleto" ? "INCOMPLETA" : "REPROVADA") + " — Calcular e corrigir (" + Xb.voltas + " volta(s))" : "Estrutura desenhada: não calculou");
}
}
return true;
}
function kb(Ab) {
var Bb = x.auto; if (!Bb || Bb.r !== Ab) return "";
var Cb = '<div class="ml-card" data-ml="autocorrigir" style="border-color:' + (Bb.convergiu ? "var(--ml-ok)" : "var(--ml-aviso)") + '"><h4>Calcular e corrigir — ' + Bb.voltas + " volta(s), " + g(Bb.tempoMs / 1000, 0) + " s</h4>" +
(Bb.aplicadas.length ? '<ul class="ml-l" data-ml="auto-aplicadas">' + Bb.aplicadas.slice(0, 30).map(function (Db) { return "<li>" + d(Db.texto) + "</li>"; }).join("") + "</ul>" + (Bb.gravou ? '<p class="ml-nota">Tudo isso foi para o modelo num lote só — Ctrl+Z desfaz de uma vez.</p>' : "") : '<p class="ml-nota">Nada precisou mudar.</p>') +
'<details><summary class="ml-nota">Como foi cada volta</summary><ul class="ml-l">' + Bb.relatorio.map(function (Db) { return '<li class="ml-nota">' + d(Db) + "</li>"; }).join("") + "</ul></details></div>";
if (Bb.pendencias.length && q()) {
x.probExtra = x.probExtra || {};
Cb += q().lista(Bb.pendencias.map(function (Db, Eb) { x.probExtra["auto" + Eb] = Db; return Db; }), { pre: "ml", titulo: "O que não tem correção automática", gravidade: "aviso", attrs: 'data-ml="auto-pendencias"', acoes: function () { return false; }, prefixoIndice: "x:auto" });
}
return Cb;
}
function lb() {
var Ab = x.r, Bb = l(), Cb = m(); if (!Ab || !Ab.ok || !Ab.trocas || !Bb || !Cb) return;
if (L()) return;
var Db = Bb.opsAplicar(Ab, F(), function () { return Cb.novoId(); });
if (!Db || !Db.lote) { i("Nada a aplicar" + (Db && Db.erros.length ? ": " + Db.erros.join("; ") : "."), "aviso", 7000); return; }
if (!Cb.enviar(Db.lote)) { i("O editor recusou a troca de perfis.", "erro"); return; }
Ab.aplicado = true; ba();
i(Db.n + " peça(s) trocada(s) no lugar — Ctrl+Z desfaz tudo de uma vez." + (Db.erros.length ? " Não trocadas: " + Db.erros.join("; ") : ""), "ok", 8000);
}
var mb = null;
function nb() { if (mb && mb.destruir) { try { mb.destruir(); } catch (Ab) {} } mb = null; }
function ob() {
var Ab = x.r, Bb = a.MetalCalcVista; if (!Ab || !Ab.ok || !Bb || !Bb.abrir) { i("A vista 3D dos resultados não carregou.", "aviso"); return; }
if (L()) return;
x.modo = "vista"; ba();
try { mb = Bb.abrir(b.querySelector("[data-ml='vista3d']"), Ab, { modo: "aproveitamento", tema: "auto" }); } catch (Cb) { i("Vista 3D: " + Cb.message, "erro", 8000); x.modo = "resultado"; ba(); }
}
function pb(Ab) {
var Bb = a.MetalCalcVista; if (!Bb || !Bb.abrir || !b) return Promise.resolve({});
return new Promise(function (Cb) {
var Db = b.createElement("div"), Eb = null, Fb = {}; Db.style.cssText = "position:fixed;left:-12000px;top:0;width:1400px;height:900px;pointer-events:none"; b.body.appendChild(Db);
function Gb() { try { if (Eb && Eb.destruir) Eb.destruir(); } catch (Hb) {} Db.remove(); Cb(Fb); }
try { Eb = Bb.abrir(Db, Ab, { modo: "aproveitamento", tema: "claro", animar: false, barra: false }); } catch (Hb) { Gb(); return; }
setTimeout(function () {
try { Fb.perspectiva = Eb.foto(1400, 900); } catch (Hb) {}
try { Eb.modo("deformada"); Fb.deformada = Eb.foto(1400, 900); } catch (Hb) {}
try { Eb.modo("flambagem"); if (Eb.animar) Eb.animar(false); Fb.flambagem = Eb.foto(1400, 900); } catch (Hb) {}
Object.keys(Fb).forEach(function (Hb) { if (!/^data:image\/png/.test(String(Fb[Hb] || ""))) delete Fb[Hb]; });
Gb();
}, 450);
});
}
function qb() { var Ab = u(), Bb = String((Ab && Ab.nome) || "obra"); try { Bb = Bb.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (Cb) {} return Bb.replace(/[^\w.-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "obra"; }
function rb(Ab, Bb, Cb) { var Db = m(); if (Db && Db.baixar) return Db.baixar(Ab, Bb, Cb); return false; }
function sb(Ab) { var Bb = a.LicencaFuncao; return Bb && Bb.guarda ? Bb.guarda("metalica", Ab) : true; }
function tb(Ab) {
var Bb = false;
try {
var Cb = a.MetalLigSugUI && MetalLigSugUI.ligacoesComCalculo ? e(MetalLigSugUI.ligacoesComCalculo(Ab)) : [];
var Db = a.AcoMemorialLivre, Eb = Db && Db._int && Db._int.encontros ? e(Db._int.encontros(Ab, Cb)) : [];
Bb = Cb.length > 0 && Eb.length > 0 && !Eb.some(function (Fb) { return !Fb.lig || Fb.incoerente; }) &&
!Cb.some(function (Fb) { var Gb = Fb.resultado; return !(Gb && Gb.ok) || !Fb.comCalculo || Fb.confere === false || e(Gb.naoVerificadoCritico).length || Gb.ajusteCota; });
} catch (Fb) { Bb = false; }
return Bb;
}
function ub() {
if (!sb("gerar o memorial")) return;
var Ab = x.r, Bb = a.AcoMemorialLivre; if (!Ab || !Ab.ok || !Bb) { i("O memorial sai de um cálculo que fechou.", "aviso"); return; }
if (L()) return;
var Cb = null; try { Cb = a.open("", "_blank"); } catch (Gb) { Cb = null; }
var Db = {}, Eb = null; try { if (a.Empresa && Empresa.dados) Db = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) Eb = Empresa.logo(); } catch (Gb) {}
var Fb = u() || {};
j("Montando o memorial (fotos do 3D, verificações)…");
pb(Ab).then(function (Gb) {
var Hb = []; try { if (a.MetalLigSugUI && MetalLigSugUI.ligacoesComCalculo) Hb = MetalLigSugUI.ligacoesComCalculo(Ab); } catch (Mb) { Hb = []; }
x.ultimasLigacoesCompletas = Hb;
x.ultimasLigacoes = Hb.map(function (Mb) { return { id: Mb.id, tipologia: Mb.info && Mb.info.tipologia, ok: !!(Mb.resultado && Mb.resultado.ok), razao: Mb.resultado && Mb.resultado.razao, confere: Mb.confere, comCalculo: Mb.comCalculo, fundacao: Mb.resultado && Mb.resultado.fundacao ? Mb.resultado.fundacao.id : null, ajusteCota: Mb.resultado && Mb.resultado.ajusteCota ? Mb.resultado.ajusteCota : null }; });
var Ib = null, Jb = []; try { if (a.MetalEscadaLinhaUI && MetalEscadaLinhaUI.fixacoesDoModelo) { Ib = MetalEscadaLinhaUI.fixacoesDoModelo(); Jb = MetalEscadaLinhaUI.pendenciasMemorial ? MetalEscadaLinhaUI.pendenciasMemorial(Ib) : []; } } catch (Mb) { Ib = null; Jb = []; }
var Kb = Bb.gerar(Ab, { pendenciasExternas: Jb, ligacoes: Hb, obra: { nome: Fb.nome, endereco: Fb.endereco, cidade: Fb.cidade, cliente: Fb.cliente }, empresa: { nome: Db.nome || Db.razaoSocial, cnpj: Db.cnpj, logoDataUrl: Eb }, responsavel: { nome: Db.responsavel, titulo: Db.titulo, crea: Db.crea }, imagens: Gb, versao: a.CONFIG && CONFIG.versao });
if (Kb && Kb.ok && a.MetalEscadaLinhaUI && MetalEscadaLinhaUI.secaoMemorial) try { Kb.html = MetalEscadaLinhaUI.secaoMemorial(Kb.html, Ib); } catch (Mb) {}
if (Kb && Kb.ok) try { Kb.html = wb(Kb.html, Hb); } catch (Mb) {}
if (Kb && Kb.ok && a.UnidadesMemorial) Kb.html = UnidadesMemorial.preparar(Kb.html);
x.ultimoMemorial = Kb && Kb.ok ? { titulo: Kb.titulo, secoes: Kb.secoes.length, bytes: Kb.html.length, avisos: Kb.avisos.length, ids: Kb.secoes.map(function (Mb) { return Mb.id; }) } : null;
x.ultimoHtml = Kb && Kb.ok ? Kb.html : null;
if (!Kb || !Kb.ok) { if (Cb) try { Cb.close(); } catch (Mb) {} i("Memorial: " + ((Kb && Kb.motivo) || "falhou"), "erro"); return; }
var Lb = a.TesteModulo && TesteModulo.marcarHtml ? TesteModulo.marcarHtml(Kb.html, "modela:metalica") : Kb.html;
if (Lb == null) { if (Cb) try { Cb.close(); } catch (Mb) {} return; }
if (Cb && Cb.document) { Cb.document.open(); Cb.document.write(Lb); Cb.document.close(); i("Memorial aberto em outra aba: imprima ou salve em PDF (Ctrl+P).", "ok", 7000); }
else { rb(qb() + "-memorial-estrutura-metalica.html", Kb.html, "text/html"); i("Memorial baixado (.html).", "ok", 6000); }
try { vb(Ib, Jb, Kb); } catch (Mb) { if (a.console) a.console.error(Mb); }
});
}
function vb(Ab, Bb, Cb) {
var Db = q(), Eb = a.MetalEscadaLinhaUI; if (!Db || !a.UI || !UI.modal || !Cb || !Cb.ok) return null;
var Fb = Eb && Eb.problemasFixacao ? Eb.problemasFixacao(Ab) : [], Gb = e(Bb).map(String);
e(Cb.avisos).filter(function (Jb) { return Gb.indexOf(String(Jb)) < 0; }).forEach(function (Jb) {
var Kb = /Equilíbrio do caso|Peso da lista/.test(Jb);
Fb.push({ tipo: "memorial-aviso", gravidade: "aviso", titulo: String(Jb), texto: "Divergência do memorial — não emita até resolver.",
solucoes: [Kb ? { id: "recalcular", texto: "Refazer o cálculo (passo 3)" } : { id: "sem-acao", texto: "o texto do motor ficou com valor indefinido: não emita e avise o suporte" }] });
});
if (!Fb.length) return null;
function Hb(Jb) { return Jb && Jb.id === "recalcular" ? true : (Eb && Eb.acoesFixacao ? Eb.acoesFixacao(Jb) : false); }
var Ib = UI.modal("O que barra a emissão do memorial", Db.lista(Fb, { acoes: Hb, titulo: Fb.length + " pendência(s) — o memorial saiu com o aviso \"não emitir\"", attrs: 'data-ml="emissao"' }), [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
Db.ligar(Ib, {
corrigir: function (Jb, Kb) {
var Lb = Fb[+Kb]; if (!Lb) return;
UI.fecharModal();
if (Jb === "recalcular") { if (a.MetalCalcLivreUI) zb.abrir(3); return; }
if (Eb && Eb.corrigirFixacao) Eb.corrigirFixacao(Jb, Lb);
},
mostrar: function (Jb) { UI.fecharModal(); var Kb = Db.mostrarNo3D(Jb); i(Kb.selecionou ? Jb.length + " peça(s) selecionada(s)" + (Kb.enquadrou ? " e enquadrada(s)" : "") + "." : "O 3D não está disponível aqui.", Kb.selecionou ? "ok" : "aviso", 6000); }
});
x.ultimaEmissao = Fb;
return Fb;
}
function wb(Ab, Bb) {
var Cb = a.AcoLigLote; Ab = String(Ab == null ? "" : Ab);
if (!Cb || !Cb.dimensionarTodas || !Cb.relatorioHtml || !e(Bb).length) return Ab;
var Db = [];
e(Bb).forEach(function (Gb) {
var Hb = (Gb && Gb.info) || {}; if (!Hb.tipologia) return;
var Ib = String(Gb.titulo || Gb.id || ""), Jb = Gb.entrada || Hb.entrada;
var Kb = Gb.aConfirmar || Gb.aDimensionar || Gb.desatualizada || Hb.aConfirmar || Hb.aDimensionar || (Gb.resultado && (Gb.resultado.aConfirmar || Gb.resultado.aDimensionar)) || null;
if (Jb && e(Jb.esforcos).length) { var Lb = f(Jb); if (Kb && !Lb.aConfirmar) Lb.aConfirmar = String(Kb); Db.push({ no: Ib, tipologia: Hb.tipologia, nome: Hb.nome || Hb.tipologia, entrada: Lb, relacao: Hb.relacao || "", face: Hb.face || Jb.face || "" }); }
else Db.push({ no: Ib, semOpcao: "sem esforços do cálculo" });
});
if (!Db.length) return Ab;
var Eb = '<section id="ligacoes-por-tipo"><h2>Ligações por Tipo</h2><p>Nós iguais (mesma tipologia, perfis, aços e componentes) formam um Tipo; cada Tipo é verificado no nó de maior esforço e vale para todos os nós dele. A situação de cada Tipo é a do motor de cálculo.</p>' + Cb.relatorioHtml(Cb.dimensionarTodas(Db)) + "</section>";
var Fb = Ab.lastIndexOf("</body>");
return Fb < 0 ? Ab + Eb : Ab.slice(0, Fb) + Eb + Ab.slice(Fb);
}
function xb() {
if (!sb("baixar o memorial em Word")) return false;
if (!x.ultimoHtml) { i("Gere o memorial primeiro.", "aviso"); return false; }
if (!a.Docx || !Docx.deHtml) { i("O gerador de Word não carregou (js/docx.js).", "erro"); return false; }
var Ab; try { Ab = Docx.deHtml(x.ultimoHtml, { titulo: "Memorial — estrutura metálica" }); } catch (Bb) { i("Memorial em Word: " + (Bb && Bb.message ? Bb.message : Bb), "erro", 9000); return false; }
x.ultimoDocx = { bytes: Ab && Ab.bytes ? Ab.bytes.length : 0 };
rb(qb() + "-memorial-estrutura-metalica.docx", Ab.bytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
i("Memorial baixado (.docx).", "ok", 6000); return true;
}
function yb() {
if (!sb("exportar para o CYPE 3D")) return;
var Ab = x.r, Bb = a.AcoCype; if (!Ab || !Ab.ok || !Bb) { i("A exportação para o CYPE sai de um cálculo que fechou.", "aviso"); return; }
if (L()) return;
var Cb = (qb() + "-estrutura-cype3d").replace(/[^A-Za-z0-9_-]+/g, "_"), Db;
try { Db = Bb.arquivos(Ab, { base: Cb, arquivoIfc: Cb + ".ifc", obra: (u() || {}).nome || "" }); } catch (Fb) { i("CYPE: " + Fb.message, "erro", 9000); return; }
x.ultimoCype = Db.map(function (Fb) { return Fb.nome; });
if (a.BimBcf && BimBcf.zipEscrever) { var Eb = {}; Db.forEach(function (Fb) { Eb[Fb.nome] = Fb.conteudo; }); rb(Cb + ".zip", BimBcf.zipEscrever(Eb), "application/zip"); }
else Db.forEach(function (Fb) { rb(Fb.nome, Fb.conteudo, Fb.tipo); });
i("Pacote para o CYPE 3D baixado: IFC analítico, texto da geometria e o roteiro com seções, cargas e combinações.", "ok", 8000);
}
var zb = {
localObra: r,
fckFundacao: function () { var Ab = A(); return Ab && Ab.apoios ? Ab.apoios.fckFundacao : null; },
abrir: function (Ab) { A(); S(); if (x.jd) { x.jd.focar(); } x.modo = "passos"; if (Ab) x.passo = Math.max(1, Math.min(3, +Ab)); O(); ba(); return true; },
preparar: function (Ab) {
var Bb = A(); Ab = Ab || {};
if (Ab.apoios) Bb.apoios = f(Ab.apoios);
if (Ab.ligacoes) Bb.ligacoes = f(Ab.ligacoes);
E(Bb, { apoios: Ab.apoios || Bb.apoios, ligacoes: Ab.ligacoes || Bb.ligacoes });
if (Ab.areas) Bb.areas = f(Ab.areas);
if (Ab.pontuais) Bb.pontuais = f(Ab.pontuais);
if (Ab.envoltorio) { var Cb = Bb.envoltorio || f(w.envoltorio); Cb.situacao = Ab.envoltorio.situacao || Cb.situacao || "livre"; Cb.porChave = f(Ab.envoltorio.porChave || {}); Cb.cobertura = f(Ab.envoltorio.cobertura || { tipo: "sem" }); Bb.envoltorio = Cb; }
if (Ab.vento) Object.keys(Ab.vento).forEach(function (Db) { Bb.vento[Db] = Ab.vento[Db]; });
Bb.portico = Ab.portico ? String(Ab.portico) : null; Bb.soSelecao = false;
if (Ab.otimizar != null) Bb.otimizar = !!Ab.otimizar;
x.r = null; z();
return Bb;
},
calcular: function () { if (!sb("calcular a estrutura desenhada")) return false; A(); S(); return hb(); },
calcularCorrigir: function () { if (!sb("calcular a estrutura desenhada")) return false; A(); S(); return jb(); },
licenca: function (Ab) { return sb(Ab || "usar a função"); },
resultado: function () { return x.r; },
autocorrecao: function () { var Ab = x.auto; return Ab ? { tempos: Ab.tempos || [], gravarMs: Ab.gravarMs, voltas: Ab.voltas, tempoMs: Ab.tempoMs, convergiu: Ab.convergiu, gravou: Ab.gravou, aplicadas: Ab.aplicadas.map(function (Bb) { return Bb.tipo + ": " + Bb.texto; }), pendencias: Ab.pendencias.map(function (Bb) { return Bb.titulo; }), relatorio: Ab.relatorio.slice() } : null; },
convergindo: function () { return !!x.calculando || (x.convergirLig > 0 && e(x.r && x.r.ligacoesDesatualizadas).some(function (Ab) { return Ab.ligDim; })); },
ligAuto: function () { return x.ligAuto || null; },
desatualizado: function () { return J(); },
estado: function () { return A(); },
fechar: Z,
destacar: W, voltarJanela: X, janela: function () { return x.jd || null; },
tela: function () { return R() ? x.modo : null; },
_avisosPranchasHtml: function (Ab) { return Wa(e(Ab)); },
_quadroEmissao: vb,
ultimas: function () { return { memorial: x.ultimoMemorial || null, cype: x.ultimoCype || null, ligacoes: x.ultimasLigacoes || null, html: x.ultimoHtml || null, pranchas: x.pranchas || null, dxf: x.ultimoDxf || null }; },
envoltorio: function () { return x.env || null; },
vedacaoNoModelo: function () { A(); return Ka(); },
pranchas: function () { A(); S(); if (!x.r) { x.modo = "passos"; O(); ba(); i("Calcule primeiro: as pranchas saem do resultado.", "aviso"); return false; } Ua(); return true; },
irParaFck: function () { A(); S(); Aa("informar-fck", null); return true; },
abrirResultado: function () { A(); S(); if (!x.r) { x.modo = "passos"; O(); ba(); return false; } x.modo = "resultado"; ba(); return true; },
memorial: function () { A(); S(); if (!x.r || !x.r.ok) { x.modo = "passos"; O(); ba(); i("Calcule primeiro: o memorial sai do resultado.", "aviso"); return false; } x.modo = "resultado"; ba(); ub(); return true; },
cype: function () { A(); S(); if (!x.r || !x.r.ok) { x.modo = "passos"; O(); ba(); i("Calcule primeiro: o pacote do CYPE sai do resultado.", "aviso"); return false; } x.modo = "resultado"; ba(); yb(); return true; },
secaoTiposLigacoes: wb,
memorialDocx: xb,
ultimoDocx: function () { return x.ultimoDocx || null; },
resolverEstado: function () { var Ab = x.resolver; return Ab ? { rodando: Ab.rodando, proposta: Ab.proposta || null, porque: Ab.porque || "", testes: Ab.testes.slice() } : null; },
ultimoMostrar: function () { return x.ultimoMostrar || null; },
entrada: P,
_padrao: function () { return f(w); },
_msgPadrao: C, _padraoNovo: D,
_migrar: function (Ab) { var Bb = f(w); if (Ab) Object.keys(Ab).forEach(function (Cb) { if (Ab[Cb] !== undefined) Bb[Cb] = f(Ab[Cb]); }); return E(Bb, Ab); }
};
a.MetalCalcLivreUI = zb;
if (typeof module !== "undefined" && module.exports) module.exports = zb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
