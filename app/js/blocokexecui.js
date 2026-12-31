/*RA:86d87b4e8dab988107b17f7e56c65c92:6e86705679e231524ca80b87081b6879*/
(function (a) {
"use strict";
var b = a.document;
var c = "orcapro:blocok:exec:v1";
var d = { aba: "paredes", fonte: "", obra: null, res: null, erro: "", avisos: [], parede: null, pecas3d: false, param: r() };
var e = null, f = null, g = [], h = null, i = null;
function j(Ta, Ua) {
var Va;
if (typeof Ta === "number") Va = Ta;
else { var Wa = String(Ta == null ? "" : Ta).trim(); Va = parseFloat(Wa.indexOf(",") >= 0 ? Wa.replace(/\./g, "").replace(",", ".") : Wa); }
return isFinite(Va) ? Va : (Ua == null ? 0 : Ua);
}
function k(Ta, Ua) { var Va = +Ta; if (!isFinite(Va)) return "—"; return Va.toLocaleString("pt-BR", { minimumFractionDigits: Ua == null ? 2 : Ua, maximumFractionDigits: Ua == null ? 2 : Ua }); }
function l(Ta) { return String(Ta == null ? "" : Ta).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(Ta, Ua, Va) { try { if (a.UI && a.UI.toast) a.UI.toast(Ta, Ua || "ok", Va || 6000); } catch (Wa) {} }
function n(Ta, Ua) { try { if (a.Icones && Icones.get) return Icones.get(Ta, Ua || 16) || ""; } catch (Va) {} return ""; }
function o() { return a.Modulo || null; }
function p(Ta, Ua, Va) {
Va = Va || {};
return '<button type="button" class="btn' + (Va.sm ? " sm" : "") + (Va.pri ? " primary" : "") + '" data-bkx="' + Ta + '"' + (Va.v != null ? ' data-bkx-v="' + l(Va.v) + '"' : "") +
(Va.dis ? " disabled" : "") + (Va.dica ? ' title="' + l(Va.dica) + '"' : "") + ">" + (Va.ico ? n(Va.ico, 15) + " " : "") + l(Ua) + "</button>";
}
var q = {
dividir: "Dividir as duas últimas fiadas (padrão): a sobra é repartida por igual entre as duas últimas — 2,80 m sai 90 / 90 / ≈49 / ≈49 cm.",
cinta: "Fiadas inteiras + sobra na cinta: só fiadas de 90 cm; a sobra menor que o recorte mínimo é concretada na cinta de respaldo, que cresce até ela.",
topo: "Uma só fiada recortada no topo: fiadas inteiras e uma fiada no topo com o recorte mínimo (15 cm); a fiada de baixo dela cede o que falta."
};
function r() { var Ta; try { Ta = JSON.parse(a.localStorage.getItem(c) || "null") || y(); } catch (Ua) { Ta = y(); } if (Ta.vento) delete Ta.vento.aberturaDominante; return Ta; }
function s() { try { var Ta = JSON.parse(JSON.stringify(d.param)); if (Ta.vento) delete Ta.vento.aberturaDominante; a.localStorage.setItem(c, JSON.stringify(Ta)); } catch (Ua) {} }
var t = {};
function u(Ta) { var Ua = (Ta || []).map(function (Xa) { return [Xa.id, (Xa.p1 || []).join(","), (Xa.p2 || []).join(","), Xa.esp].join(":"); }).join("|"), Va = 0; for (var Wa = 0; Wa < Ua.length; Wa++) Va = (Va * 31 + Ua.charCodeAt(Wa)) | 0; return "m" + Va; }
function v() { return d.fonte === "referencia" ? "ref:" + (ra().versao || "construida") : d.fonte === "exemplo" ? "exemplo" : (d.chaveAb || ""); }
function w() { var Ta = t[v()]; return Ta === "sim" || Ta === "nao" ? Ta : ""; }
function x() { var Ta = w(); return Ta === "sim" ? true : (Ta === "nao" ? false : null); }
function y() {
return { laje: { tipo: "macica", espessura: 0.10, revestimento: 1.0, uso: "residencial", vao: 4.0 },
cobertura: { g: 0.5, q: 0.25, vao: 4.0 }, vento: { v0: "", categoria: "IV", grupoS3: 20233, aberturaDominante: "" }, solo: { tensaoAdm: "" },
painel: { MRdX: "", MRdY: "", fonte: "" }, fck: 25, caa: "II", apoia: {}, nome: "", local: "", fiadaAcerto: "dividir",
condicoes: { validadeDias: "", formaPagamento: "", medicao: "", prazoPagamentoDias: "", bdiPct: "", frete: "", reajuste: "", garantia: "", observacoes: "" },
precosFabrica: { forma: "", desmoldante: "", eletroduto: "", caixa4x2: "", caixa4x4: "" }, refUf: "", refDeso: "" };
}
function z() {
var Ta = d.param.condicoes || {}, Ua = d.param.precosFabrica || {}, Va = {}, Wa = {};
["validadeDias", "prazoPagamentoDias", "bdiPct"].forEach(function (Ya) { if (String(Ta[Ya] == null ? "" : Ta[Ya]).trim() !== "") Va[Ya] = j(Ta[Ya], 0); });
["formaPagamento", "medicao", "frete", "reajuste", "garantia", "observacoes"].forEach(function (Ya) { if (String(Ta[Ya] || "").trim()) Va[Ya] = String(Ta[Ya]).trim(); });
["forma", "desmoldante", "eletroduto", "caixa4x2", "caixa4x4"].forEach(function (Ya) { if (String(Ua[Ya] == null ? "" : Ua[Ya]).trim() !== "") Wa[Ya] = j(Ua[Ya], 0); });
var Xa = E();
return { condicoes: Va, precosFabrica: Wa, uf: A(), desonerado: B(), baseSinapi: Xa || undefined };
}
function A() {
var Ta = a.BlocokOrcDoc, Ua = String(d.param.refUf || "").toUpperCase();
if (Ta && Ta.UFS.indexOf(Ua) >= 0) return Ua;
var Va = d.fonte === "referencia" && d.obra ? d.obra.local : d.param.local, Wa = Ta && Ta.ufDoLocal ? Ta.ufDoLocal(Va) : null;
if (Wa) return Wa;
try { var Xa = String((a.App && App._baseUf) || (a.Sinapi && Sinapi.uf) || (a.CONFIG && CONFIG.ufPadrao) || "").toUpperCase(); if (Ta && Ta.UFS.indexOf(Xa) >= 0) return Xa; } catch (Ya) {}
return "MG";
}
function B() { return d.param.refDeso === "sim"; }
var C = {};
function D() { return A() + "|" + (B() ? "d" : "o"); }
function E() { var Ta = C[D()]; return Ta || null; }
function F(Ta) {
var Ua = D(), Va = A(), Wa = B(), Xa = a.BlocokOrcDoc;
if (Object.prototype.hasOwnProperty.call(C, Ua) || C[Ua + "!"]) return Ta && Ta();
C[Ua + "!"] = true;
var Ya = a.App && App._nomeAnalitico ? App._nomeAnalitico(Va, null, Wa) : "sinapi-" + Va + (Wa ? "-desonerada" : "") + "-analitico.json";
var Za = a.Analitico && Analitico._fetchJson ? Analitico._fetchJson(["data/" + Ya]) : Promise.reject(new Error("Analitico indisponível"));
Za.then(function (_a) { C[Ua] = Xa.criarBase(_a, Wa); }, function () { C[Ua] = null; }).then(function () { delete C[Ua + "!"]; if (Ta) Ta(); });
}
function G() {
var Ta = D(); if (Object.prototype.hasOwnProperty.call(C, Ta) || C[Ta + "!"]) return;
F(function () { if ($()) wa(); });
}
function H() {
var Ta = [];
try { var Ua = a.Auth; if (Ua && Ua.usuario && Ua.usuario() && Ua.usuario().email) Ta.push(Ua.usuario().email); } catch (Wa) {}
try { var Va = a.Nuvem; if (Va && Va.auth && Va.auth.currentUser && Va.auth.currentUser.email) Ta.push(Va.auth.currentUser.email); } catch (Wa) {}
return Ta;
}
function I() {
try { if (a.localStorage && a.localStorage.getItem("orcapro:blocok:owner") === "1") return true; } catch (Ta) {}
try { if (a.Modela && Modela.tem && Modela.tem("blocok")) return true; } catch (Ta) {}
try { if (typeof a.blocokEmailLiberado === "function" && H().some(function (Ta) { return a.blocokEmailLiberado(Ta); })) return true; } catch (Ta) {}
try { if (a.BIM && BIM.temBotao && BIM.temBotao("blocok")) return true; } catch (Ta) {}
return false;
}
function J() { try { if (a.AlvTipos) a.AlvTipos.moduloLiberado = function (Ta) { return Ta === "blocok" && I(); }; } catch (Ta) {} }
J();
function K(Ta) {
var Ua = Ta && Ta.tipoParede; if (!Ua) return false;
if (/^blk-/.test(String(Ua.id || ""))) return true;
return (Ua.camadas || []).some(function (Va) { return Va.face === "nucleo" && /^blocok_/.test(String(Va.id || "")); });
}
function L(Ta) {
var Ua = (Ta.tipoParede.camadas || []).filter(function (Wa) { return Wa.face === "nucleo"; })[0];
var Va = Ua ? j(Ua.e) : j(Ta.espessura);
return a.BlocokExec ? BlocokExec.espCm(Va) : Math.round(Va * 100);
}
function M() {
if (i) return i;
try { var Ta = a.BIM && BIM.editarEstado ? BIM.editarEstado() : null; return Ta && Ta.estado ? Ta.estado : null; } catch (Ua) { return null; }
}
function N(Ta) { var Ua = a.BimVinculos; try { return Ua && Ua.assinatura && Ta ? Ua.assinatura(Ta, { paredes: true }) : null; } catch (Va) { return null; } }
function O(Ta, Ua) { if (!Ta) return false; var Va = N(Ua); return Va != null && Va !== Ta; }
function P() { return !!d.res && d.fonte === "modelo" && O(d.assin, M()); }
var Q = "DESATUALIZADO — as paredes mudaram no modelo depois deste cálculo: recalcule antes de gerar pranchas, DXF, planilha, memorial ou manual.";
function R() {
var Ta = M(), Ua = a.BimArq; if (!Ta || !Ua || !Ua.frameDe) return [];
var Va = {};
try { Va = e && e.vaos ? e.vaos(Ta) : (a.BimEdit && BimEdit.vaosDasParedes ? BimEdit.vaosDasParedes(Ta, function (Wa, Xa, Ya) { return a.BIM && BIM.familiaAvaliar ? BIM.familiaAvaliar(Wa, Xa, Ya) : null; }) : {}); } catch (Wa) { Va = {}; }
return (Ta.caixas || []).filter(function (Wa) { return Wa.tipo === "parede" && K(Wa); }).map(function (Wa) {
var Xa = Ua.frameDe(Wa), Ya = Ua.aMundo(Xa, -Xa.L / 2, 0), Za = Ua.aMundo(Xa, Xa.L / 2, 0);
var _a = Va[Wa.id] || {}, $a = _a.aceitos || [];
var ab = a.BlocokModelo && BlocokModelo.perfilDoTopo ? BlocokModelo.perfilDoTopo(Wa.topo, Xa) : null, bb = Xa.H;
if (ab) { bb = 0; ab.forEach(function (cb) { bb = Math.max(bb, cb.y0, cb.y1); }); }
return { id: String(Wa.id), nome: Wa.nome || ("Parede " + Wa.id), p1: Ya, p2: Za, t: Xa.t, H: bb, topoPerfil: ab || undefined, y0: Xa.y0, esp: L(Wa), fonte: "modelo",
vaos: $a.map(function (cb) { return { id: cb.id, tipo: j(cb.y0) < 0.05 ? "porta" : "janela", x0: j(cb.x0) + Xa.L / 2, x1: j(cb.x1) + Xa.L / 2, y0: j(cb.y0), y1: j(cb.y1) }; }) };
});
}
function S() {
var Ta; try { Ta = a.BIM && BIM.blocokParedes ? BIM.blocokParedes() : null; } catch (Ua) { Ta = null; }
return ((Ta && Ta.paredes) || []).map(function (Ua) {
return { id: String(Ua.id), nome: Ua.nome, p1: Ua.p1, p2: Ua.p2, t: j(Ua.espM, 0.15), H: j(Ua.altura), y0: j(Ua.yMin, 0), esp: j(Ua.espessura, 15), fonte: "ifc", uid: Ua.uid,
vaos: (Ua.vaos || []).map(function (Va) { return { tipo: j(Va.y) < 0.05 ? "porta" : "janela", x0: j(Va.x), x1: j(Va.x) + j(Va.w), y0: j(Va.y), y1: j(Va.y) + j(Va.h) }; }) };
});
}
function T() {
var Ta = d.param, Ua = Ta.laje, Va = Ua.tipo === "nenhuma" ? 0 : 25 * j(Ua.espessura, 0.1) + j(Ua.revestimento, 1);
var Wa = Ua.uso === "servico" ? 2.0 : (Ua.uso === "cobertura" ? 1.0 : 1.5);
var Xa = {
nome: Ta.nome || "", local: Ta.local || "",
laje: { tipo: Ua.tipo, g: Va, q: Ua.tipo === "nenhuma" ? 0 : Wa, vao: j(Ua.vao, 4) },
cobertura: { g: j(Ta.cobertura.g, 0.5), q: j(Ta.cobertura.q, 0.25), vao: j(Ta.cobertura.vao, 4) },
vento: { v0: Ta.vento.v0 === "" ? null : j(Ta.vento.v0), categoria: Ta.vento.categoria, grupoS3: j(Ta.vento.grupoS3, 2),
aberturaDominante: x() },
solo: { tensaoAdm: Ta.solo.tensaoAdm === "" ? null : j(Ta.solo.tensaoAdm) },
painel: (Ta.painel.MRdX !== "" && Ta.painel.MRdY !== "") ? { MRdX: j(Ta.painel.MRdX), MRdY: j(Ta.painel.MRdY), fonte: Ta.painel.fonte || "fabricante" } : {},
fiadaAcerto: q[Ta.fiadaAcerto] ? Ta.fiadaAcerto : "dividir",
apoiaLaje: Ta.apoia || {}
};
return Xa;
}
function U() {
var Ta = R(), Ua = "modelo";
if (!Ta.length) { Ta = S(); Ua = "ifc"; }
d.fonte = Ta.length ? Ua : "";
if (!Ta.length) { d.obra = null; d.res = null; return false; }
if (Ta.length) d.chaveAb = u(Ta);
var Va = BlocokModelo.obra(Ta, T());
Va.obra.parametros.fck = j(d.param.fck, 25); Va.obra.parametros.caa = d.param.caa;
d.obra = Va.obra; d.avisos = Va.avisos; d.mapaParedes = Ta;
return true;
}
function V() {
d.erro = "";
try {
if (!U()) { d.res = null; d.assin = null; wa(); return; }
d.assin = d.fonte === "modelo" ? N(M()) : null;
d.res = BlocokCalc.calcular(d.obra);
try { if (a.BlocokOrc) { d.orc = BlocokOrc.orcar(d.res, {}); d.crono = BlocokOrc.cronograma(d.res, {}); } } catch (Ta) { d.orc = null; d.crono = null; }
} catch (Ta) { d.erro = String(Ta && Ta.message || Ta); d.res = null; }
wa();
if (d.pecas3d) X();
}
function W() {
if (f && f.parent) f.parent.remove(f);
if (f) f.traverse(function (Ta) { if (Ta.geometry) Ta.geometry.dispose(); });
f = null;
g.forEach(function (Ta) { Ta.visible = true; }); g = [];
}
function X() {
W();
if (!d.pecas3d || !e || !e.THREE) return;
if (!d.obra && !U()) return;
var Ta = e.THREE, Ua = e.S;
var Va = d.res ? d.res.paredes.map(function (ab) { return ab.pag; }) : d.obra.paredes.map(function (ab) { return BlocokExec.paginar(ab, ab.cfg); });
var Wa = { face: 0xc9c5bc, eps: 0xf3efe2, concreto: 0x9a5b4f, junta: 0x6f6f6f };
var Xa = { face: [], eps: [], concreto: [], junta: [] }, Ya = [];
var Za = {}; (d.mapaParedes || []).forEach(function (ab) { Za[ab.id] = ab; });
Va.forEach(function (ab) {
var bb = d.obra.paredes.filter(function (lb) { return lb.id === ab.id; })[0]; if (!bb || !bb.planta) return;
var cb = bb.planta.p1, db = bb.planta.p2, eb = Math.sqrt(Math.pow(db[0] - cb[0], 2) + Math.pow(db[1] - cb[1], 2)) || 1;
var fb = (db[0] - cb[0]) / eb, gb = (db[1] - cb[1]) / eb, hb = Math.atan2(-gb, fb);
var ib = Za[ab.id] ? j(Za[ab.id].y0) : 0;
var jb = new Ta.Matrix4().makeRotationY(hb); jb.setPosition(cb[0], ib, cb[1]);
BlocokExec.geometria3d(ab, { juntas: true }).forEach(function (lb) {
if (lb.pts && lb.pts.length >= 3 && Ta.Shape && Ta.ExtrudeGeometry) { Ya.push({ cx: lb, mw: jb }); return; }
var mb = new Ta.Matrix4().compose(new Ta.Vector3(lb.x + lb.w / 2, lb.y + lb.h / 2, lb.z + lb.d / 2), new Ta.Quaternion(), new Ta.Vector3(Math.max(lb.w, 1e-4), Math.max(lb.h, 1e-4), Math.max(lb.d, 1e-4)));
(Xa[lb.tipo] || Xa.face).push(new Ta.Matrix4().multiplyMatrices(jb, mb));
});
var kb = Za[ab.id];
if (Ua && Ua.modelRoot) Ua.modelRoot.traverse(function (lb) {
if (!lb.isMesh || !lb.visible) return; var mb = lb.userData || {};
var nb = kb && ((kb.fonte === "modelo" && mb.mid === "edit" && String(mb.expressID) === ab.id) || (kb.fonte === "ifc" && kb.uid && (String(mb.mid) + ":" + String(mb.expressID)) === kb.uid));
if (nb) { lb.visible = false; g.push(lb); }
});
});
f = new Ta.Group(); f.name = "blocok-pecas"; f.renderOrder = 2;
var _a = new Ta.BoxGeometry(1, 1, 1);
var $a = {};
Ya.forEach(function (ab) {
var bb = ab.cx, cb = new Ta.Shape();
bb.pts.forEach(function (gb, hb) { if (hb === 0) cb.moveTo(gb[0], gb[1]); else cb.lineTo(gb[0], gb[1]); });
cb.closePath();
var db = new Ta.ExtrudeGeometry(cb, { depth: Math.max(bb.d, 1e-4), bevelEnabled: false });
db.applyMatrix4(new Ta.Matrix4().multiplyMatrices(ab.mw, new Ta.Matrix4().makeTranslation(0, 0, bb.z)));
var eb = bb.tipo;
if (!$a[eb]) $a[eb] = new Ta.MeshStandardMaterial({ color: Wa[eb], roughness: eb === "eps" ? 0.95 : 0.85, metalness: 0, side: Ta.DoubleSide });
var fb = new Ta.Mesh(db, $a[eb]); fb.userData = { blocok: eb }; fb.raycast = function () {};
f.add(fb);
});
Object.keys(Xa).forEach(function (ab) {
var bb = Xa[ab]; if (!bb.length) return;
var cb = new Ta.MeshStandardMaterial({ color: Wa[ab], roughness: ab === "eps" ? 0.95 : 0.85, metalness: 0 });
var db = new Ta.InstancedMesh(_a, cb, bb.length);
bb.forEach(function (eb, fb) { db.setMatrixAt(fb, eb); });
db.instanceMatrix.needsUpdate = true; db.userData = { blocok: ab }; db.raycast = function () {};
f.add(db);
});
(e.scene || (Ua && Ua.scene)).add(f);
}
function Y(Ta) {
d.pecas3d = Ta == null ? !d.pecas3d : !!Ta;
if (d.pecas3d) { if (!d.obra) U(); if (!d.obra) { d.pecas3d = false; m("Nenhuma parede Blocok no modelo. Escolha um tipo \"Blocok\" nas paredes (ou traga um IFC).", "alerta"); return; } X(); m("Peças Blocok no 3D: face, EPS, concreto dos reforços e juntas.", "ok", 4000); }
else W();
if ($()) wa();
}
function Z(Ta) {
e = Ta || null;
return {
aposRebuild: function (Ua) {
i = Ua || null;
if (d.fonte === "exemplo" || d.fonte === "referencia") return;
if (!d.pecas3d && !$()) return;
clearTimeout(h);
h = setTimeout(function () { d.obra = null; if ($()) V(); else if (d.pecas3d) { U(); X(); } }, 350);
}
};
}
function _() {
if (!b || b.getElementById("bkx-estilo")) return;
var Ta = b.createElement("style"); Ta.id = "bkx-estilo";
Ta.textContent = [
".bkx-veu{position:fixed;inset:0;z-index:49;background:var(--bg);color:var(--texto);display:flex;flex-direction:column}",
".bkx-jan{position:relative;flex:1;overflow:auto;padding:18px 24px 40px;outline:none}",
".bkx-in{max-width:1320px;margin:0 auto;display:flex;flex-direction:column;gap:16px}",
".bkx-fechar{position:absolute;top:14px;right:16px;z-index:2}",
".bkx-in .mod-cab{padding-right:48px}",
".bkx-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px 16px}",
".bkx-campo{display:flex;flex-direction:column;gap:4px;font-size:var(--t-peq);color:var(--texto-fraco)}",
".bkx-campo input,.bkx-campo select{font-size:var(--t-base);color:var(--texto)}",
".bkx-fraco{color:var(--texto-fraco);font-size:var(--t-peq)}",
".bkx-tab-rola{overflow-x:auto}",
"table.tbl.bkx-t th,table.tbl.bkx-t td{padding:7px 9px;white-space:nowrap}",
".bkx-elev{background:white;border:1px solid var(--linha);border-radius:var(--raio);overflow:auto;padding:8px}",
".bkx-elev svg{display:block;max-width:100%;height:auto}",
".bkx-modelo{display:inline-flex;align-items:center;gap:8px;font-size:var(--t-peq)} .bkx-modelo select{min-height:32px}",
".bkx-docs{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}",
".bkx-doc{border:1px solid var(--linha);border-radius:var(--raio);padding:14px;display:flex;flex-direction:column;gap:8px;background:var(--surface)}",
".bkx-doc b{font-weight:var(--p-forte)} .bkx-doc p{margin:0;color:var(--texto-fraco);font-size:var(--t-peq)} .bkx-doc .btn{align-self:flex-start}",
".bkx-lista{margin:0;padding-left:18px} .bkx-lista li{margin:4px 0}",
".bkx-2col{display:grid;grid-template-columns:1fr 1fr;gap:16px} .bkx-2col table.tbl.bkx-t td{white-space:normal}",
".bkx-h3{font-size:var(--t-base);font-weight:var(--p-forte);margin:4px 0 6px}",
"@media (max-width:900px){.bkx-2col{grid-template-columns:1fr}}",
"@media (max-width:640px){.bkx-jan{padding:12px 12px 32px}.bkx-docs{grid-template-columns:1fr}}"
].join("\n");
b.head.appendChild(Ta);
}
function $() { return b ? b.getElementById("bkx-veu") : null; }
function aa() {
_();
var Ta = $(); if (Ta) return Ta;
Ta = b.createElement("div"); Ta.id = "bkx-veu"; Ta.className = "bkx-veu";
Ta.innerHTML = '<div class="bkx-jan" role="dialog" aria-modal="true" aria-labelledby="bkx-tit" tabindex="-1"></div>';
b.body.appendChild(Ta);
Ta.addEventListener("click", function (Ua) { var Va = Ua.target.closest("[data-bkx]"); if (Va && !Va.disabled) Ma(Va.getAttribute("data-bkx"), Va.getAttribute("data-bkx-v"), Va); });
Ta.addEventListener("change", function (Ua) { var Va = Ua.target.closest("[data-bkx-p]"); if (Va) ca(Va.getAttribute("data-bkx-p"), Va.type === "checkbox" ? Va.checked : Va.value); });
Ta.addEventListener("keydown", function (Ua) { if (Ua.key === "Escape" && !b.querySelector(".modal-bg, .mod-mais-menu:not([hidden])")) { Ua.stopPropagation(); ba(); } });
setTimeout(function () { var Ua = Ta.querySelector(".bkx-jan"); if (Ua) try { Ua.focus({ preventScroll: true }); } catch (Va) {} }, 0);
return Ta;
}
function ba() { var Ta = $(); if (Ta) Ta.remove(); }
function ca(Ta, Ua) {
var Va = d.param, Wa = Ta.split(".");
if (Ta === "vento.aberturaDominante") { t[v()] = Ua === "sim" || Ua === "nao" ? Ua : ""; if (d.fonte === "exemplo") return Na(); if (d.fonte === "referencia") return ua(false); d.obra = null; return V(); }
if (Ta === "modeloFolha") { Va.modeloFolha = Ua === "blocok" ? "blocok" : "ra"; s(); return wa(); }
if (Ta === "refUf" || Ta === "refDeso") { Va[Ta] = Ta === "refDeso" ? (Ua === "sim" ? "sim" : "nao") : String(Ua || ""); s(); return F(function () { wa(); }); }
if (Wa[0] === "condicoes" || Wa[0] === "precosFabrica") { Va[Wa[0]] = Va[Wa[0]] || {}; Va[Wa[0]][Wa[1]] = Ua; s(); return; }
if (Wa[0] === "apoia") { Va.apoia = Va.apoia || {}; Va.apoia[Wa[1]] = !!Ua; }
else { var Xa = Va; for (var Ya = 0; Ya < Wa.length - 1; Ya++) { Xa[Wa[Ya]] = Xa[Wa[Ya]] || {}; Xa = Xa[Wa[Ya]]; } Xa[Wa[Wa.length - 1]] = Ua; }
s();
if (d.fonte === "exemplo") return Na();
if (d.fonte === "referencia") return ua(false);
d.obra = null;
V();
}
function da() {
var Ta = o(), Ua = d.param.nome || "";
var Va = (Ua ? Ua + " · " : "") + "Diretriz SiNAT 019 · NBR 6118 · NBR 6123 · NBR 15575-4";
var Wa = [p("ler", "Ler o modelo", { ico: "ciclo", dica: "Relê as paredes com tipo Blocok do modelador (ou as paredes do IFC, se não houver) e recalcula" }),
p("pecas3d", d.pecas3d ? "Esconder peças no 3D" : "Mostrar peças no 3D", { ico: "camadas", dica: "Mostra cada peça Blocok no 3D: as duas faces, o EPS, o concreto de pilaretes/vergas/cintas e as juntas" })];
if (Ta) Wa.push(Ta.SEP);
Wa.push(p("exemplo", "Carregar exemplo", { ico: "livro", dica: "Casa térrea 10 × 8 m com laje, para conhecer o módulo sem modelo" }));
if (a.BlocokRef) Wa.push(p("referencia", "Abrir obra de referência", { ico: "casa", dica: "Casa real de Itacaré/BA construída com Blocok (artigo BJD 2024): área, custo e prazo comparados com a alvenaria convencional" }));
var Xa = '<button type="button" class="btn primary" data-bkx="calcular">' + n("raio", 15) + " Calcular</button>";
var Ya = Ta ? Ta.cab({ iconeHtml: n("bloco", 22), titulo: "Blocok — paredes prontas", sub: Va, acoes: Wa, primariaHtml: Xa }).replace("<h1>", '<h1 id="bkx-tit">')
: '<header class="mod-cab"><h1 id="bkx-tit">Blocok — paredes prontas</h1>' + Wa.join("") + Xa + "</header>";
return Ya;
}
function ea() {
var Ta = o(), Ua = d.res; if (!Ta) return "";
if (d.erro) return Ta.aviso({ tom: "erro", titulo: "O cálculo não terminou", texto: d.erro });
if (!d.obra) return Ta.aviso({ tom: "info", titulo: "Nenhuma parede Blocok no modelo", texto: "Desenhe as paredes escolhendo um tipo \"Blocok\" (Propriedades › Tipo) — ou traga um IFC. As peças, a paginação e o cálculo saem daqui.", acaoHtml: p("exemplo", "Carregar exemplo", { sm: 1 }) + (a.BlocokRef ? " " + p("referencia", "Obra de referência", { sm: 1 }) : "") });
if (!Ua) return "";
if (P()) return '<div data-bkx-desatualizado="1">' + Ta.aviso({ tom: "erro", titulo: "DESATUALIZADO — recalcular", texto: "As paredes mudaram no modelo depois deste cálculo (parede movida ou esticada, porta ou janela alterada). Resultado, paginação e quantitativos abaixo são do cálculo anterior; pranchas, DXF, planilha, memorial, manual e peças no 3D ficam bloqueados até recalcular.", acaoHtml: p("calcular", "Recalcular", { sm: 1, pri: 1 }) }) + "</div>";
if (d.fonte === "referencia") {
var Va = (d.obra && d.obra.referencia) || {};
if (Ua.erros.length && Va.versao === "construida") return Ta.aviso({ tom: "alerta", titulo: "Obra de referência como construída: " + Ua.erros.length + " item(ns) que a peça de 10 cm não comporta",
texto: "A casa de Itacaré/BA foi feita com placa de 10 cm e pilares embutidos (artigo BJD 2024). O cálculo mostra por que a RA não faria assim: o concreto embutido de 7 cm fica abaixo da NBR 6118. A variante RA (fachadas 20 cm, internas 13 cm) atende.",
acaoHtml: p("ref-versao", "Ver a variante RA", { v: "ra", sm: 1 }) + " " + p("aba", "Comparativo", { v: "referencia", sm: 1 }) });
return Ta.aviso({ tom: Ua.erros.length ? "erro" : "info", titulo: "Obra de referência — " + (Va.versaoNome || "") + (Ua.erros.length ? ": " + Ua.erros.length + " problema(s)" : ""),
texto: "Casa real de Itacaré/BA (artigo BJD 2024) remodelada no sistema." + (Ua.pendencias.length ? " Pendência: " + Ua.pendencias[0].texto : "") + " Área, custo e prazo comparados com a alvenaria convencional na aba Referência.",
acaoHtml: p("aba", "Comparativo", { v: "referencia", sm: 1 }) + (Va.versao === "ra" ? " " + p("ref-versao", "Ver como construída", { v: "construida", sm: 1 }) : "") });
}
if (Ua.erros.length) return Ta.aviso({ tom: "erro", titulo: "Não emitir: " + Ua.erros.length + " problema(s)", texto: Ua.erros[0] + (Ua.erros.length > 1 ? " (e mais " + (Ua.erros.length - 1) + " — ver Resultado)" : ""), acaoHtml: p("aba", "Ver", { v: "resultado", sm: 1 }) });
if (Ua.pendencias.length) return Ta.aviso({ tom: "alerta", titulo: Ua.pendencias.length + " pendência(s) para o responsável técnico", texto: Ua.pendencias[0].texto, acaoHtml: p("aba", "Premissas", { v: "premissas", sm: 1 }) });
return Ta.aviso({ tom: "ok", titulo: "Paredes calculadas", texto: "Sem erro nem pendência. Confira os documentos antes de emitir." });
}
function fa() {
var Ta = o(), Ua = d.res; if (!Ta || !Ua) return "";
var Va = Ua.consolidado.totais;
return Ta.kpis([
{ rotulo: "Situação", valor: Ua.erros.length ? "Não atende" : (Ua.pendencias.length ? "Pendente" : "Atende"), sub: Ua.resumo.aprovadas + " de " + Ua.resumo.paredes + " paredes", tom: Ua.erros.length ? "neg" : (Ua.pendencias.length ? "alerta" : "pos"), id: "bkx-k-sit" },
{ rotulo: "Placas a comprar", valor: k(Va.placasCompra, 0), sub: k(Va.pecas, 0) + " peças assentadas (com recortes)", id: "bkx-k-placas" },
{ rotulo: "Área de parede", valor: k(Va.areaPecas, 1) + " m²", sub: "líquida dos vãos", id: "bkx-k-area" },
{ rotulo: "Peso", valor: k(Va.pesoTotalKg / 1000, 2) + " t", sub: "peças + concreto + argamassa", id: "bkx-k-peso" },
{ rotulo: "Concreto e aço", valor: k(Va.concretoM3, 2) + " m³", sub: k(Va.acoKg, 0) + " kg de aço (construtivo/calculado)", tom: "info", id: "bkx-k-conc" }
]);
}
function ga() {
var Ta = o(), Ua = [{ id: "paredes", r: "Paredes" }, { id: "premissas", r: "Premissas" }, { id: "resultado", r: "Resultado" }, { id: "orcamento", r: "Orçamento" }, { id: "documentos", r: "Documentos" }];
if (d.fonte === "referencia") Ua.push({ id: "referencia", r: "Referência" });
return Ta ? Ta.abas(Ua.map(function (Va) { return { rotulo: Va.r, ativa: d.aba === Va.id, attrs: 'data-bkx="aba" data-bkx-v="' + Va.id + '"' }; })) : "";
}
function ha(Ta, Ua, Va, Wa) { var Xa = o(); return Xa ? Xa.secao({ titulo: Ta, sub: Ua || "", corpoHtml: Va, acoesHtml: Wa || "" }) : "<section><h2>" + l(Ta) + "</h2>" + Va + "</section>"; }
function ia(Ta, Ua) { var Va = o(); return Va && Va.pilula ? Va.pilula(Ta, Ua) : l(Ta); }
function ja(Ta) { return !Ta ? "—" : (Ta.tipo === "canto" ? "canto (" + (Ta.passaPar === 0 ? "atravessa nas fiadas ímpares" : "atravessa nas pares") + ")" : (Ta.tipo === "T" ? "encosta em T" : (Ta.tipo === "pilar" ? "pilar" : "livre"))); }
function ka(Ta) {
var Ua = 110, Va = Ta.comprimento + 0.4, Wa = Ta.altura + 0.3, Xa = Va * Ua + 20, Ya = Wa * Ua + 20;
function Za(fb) { return 10 + (fb + 0.2) * Ua; } function _a(fb) { return Ya - 10 - fb * Ua; }
var $a = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Xa.toFixed(0) + " " + Ya.toFixed(0) + '" width="' + Xa.toFixed(0) + '" font-family="sans-serif" font-size="10">';
var ab = Ta.reforcos, bb = { pilarete: "#e57373", verga: "#ba68c8", contraverga: "#ba68c8", cinta: "#ffb74d" };
function cb(fb) { return fb.map(function (gb) { return Za(gb[0]).toFixed(1) + "," + _a(gb[1]).toFixed(1); }).join(" "); }
[].concat(ab.pilaretes, ab.vergas, ab.contravergas, ab.cintas).forEach(function (fb) {
if (fb.pts) { $a += '<polygon points="' + cb(fb.pts) + '" fill="' + (bb[fb.tipo] || "#ccc") + '" opacity=".45"><title>' + l(fb.id) + "</title></polygon>"; return; }
$a += '<rect x="' + Za(fb.x).toFixed(1) + '" y="' + _a(fb.y + fb.h).toFixed(1) + '" width="' + (fb.w * Ua).toFixed(1) + '" height="' + (fb.h * Ua).toFixed(1) + '" fill="' + (bb[fb.tipo] || "#ccc") + '" opacity=".45"><title>' + l(fb.id) + "</title></rect>";
});
(Ta.enchimentos || []).forEach(function (fb) { $a += '<polygon points="' + cb(fb.pts) + '" fill="' + bb.cinta + '" opacity=".45"><title>enchimento da cinta</title></polygon>'; });
Ta.pecas.forEach(function (fb) {
if (fb.pts) $a += '<polygon points="' + cb(fb.pts) + '" fill="none" stroke="#1d2b3a" stroke-width="1.2"><title>' + l(fb.cod + " · corte inclinado " + k(fb.corteTopo.hEsq, 2) + " → " + k(fb.corteTopo.hDir, 2) + " m · " + k(fb.peso, 1) + " kg") + "</title></polygon>";
else $a += '<rect x="' + Za(fb.x).toFixed(1) + '" y="' + _a(fb.y + fb.h).toFixed(1) + '" width="' + (fb.w * Ua).toFixed(1) + '" height="' + (fb.h * Ua).toFixed(1) + '" fill="none" stroke="#1d2b3a" stroke-width="1.2"><title>' + l(fb.cod + " · " + fb.tipo + " · " + k(fb.w, 2) + "×" + k(fb.h, 2) + " m · " + k(fb.peso, 1) + " kg") + "</title></rect>";
(fb.furos || []).forEach(function (gb) { $a += '<rect x="' + Za(gb.x).toFixed(1) + '" y="' + _a(gb.y + gb.h).toFixed(1) + '" width="' + (gb.w * Ua).toFixed(1) + '" height="' + (gb.h * Ua).toFixed(1) + '" fill="white" stroke="#1d2b3a" stroke-width="1.2"/>'; });
if (fb.w * Ua > 22 && fb.h * Ua > 14) $a += '<text x="' + Za(fb.x + fb.w / 2).toFixed(1) + '" y="' + (_a(fb.y + fb.h / 2) + 3).toFixed(1) + '" text-anchor="middle" fill="#1d2b3a">' + fb.n + "</text>";
});
(Ta.vaos || []).forEach(function (fb) { $a += '<rect x="' + Za(fb.x).toFixed(1) + '" y="' + _a(fb.y + fb.h).toFixed(1) + '" width="' + (fb.w * Ua).toFixed(1) + '" height="' + (fb.h * Ua).toFixed(1) + '" fill="none" stroke="#1565c0" stroke-dasharray="5 3"/>'; });
if (Ta.perfil && Ta.perfil.length) {
var db = Ta.perfil, eb = [[db[0].x0, db[0].y0]]; db.forEach(function (fb) { eb.push([fb.x1, fb.y1]); });
$a += '<polyline points="' + cb(eb) + '" fill="none" stroke="#c62828" stroke-width="1.5" stroke-dasharray="6 3"><title>topo da parede (telhado)</title></polyline>';
$a += '<text x="' + Za(0).toFixed(1) + '" y="' + (_a(eb[0][1]) - 4).toFixed(1) + '" fill="#c62828">' + k(eb[0][1], 2) + " m</text>";
$a += '<text x="' + Za(db[db.length - 1].x1).toFixed(1) + '" y="' + (_a(eb[eb.length - 1][1]) - 4).toFixed(1) + '" text-anchor="end" fill="#c62828">' + k(eb[eb.length - 1][1], 2) + " m</text>";
}
return $a + "</svg>";
}
function la() {
if (!d.obra) return "";
var Ta = d.res, Ua = d.obra.paredes.map(function (bb, cb) {
var db = Ta ? Ta.paredes[cb] : null, eb = db ? db.pag : null;
var fb = !db ? "" : (db.erros.length ? ia("Não atende", "neg") : (db.painel && db.painel.status === "pendente" ? ia("Pendente", "alerta") : ia("Atende", "pos")));
return "<tr><td><b>" + l(bb.id) + "</b>" + (bb.nome ? '<br><span class="bkx-fraco">' + l(bb.nome) + "</span>" : "") + "</td><td>" + bb.espessura + " cm</td><td>" + k(bb.comprimento) + " × " + (eb && eb.perfil ? k(eb.alturaMin) + " a " + k(eb.altura) + " (topo inclinado)" : k(bb.altura)) + "</td>" +
"<td>" + ja(bb.ini) + "<br>" + ja(bb.fim) + "</td><td>" + (bb.externa ? "fachada" : "interna") + "</td>" +
'<td><label><input type="checkbox" data-bkx-p="apoia.' + l(bb.id) + '"' + (bb.apoiaLaje ? " checked" : "") + "> recebe laje</label></td>" +
"<td>" + (bb.vaos.length || "—") + "</td><td>" + (eb ? eb.quant.pecas + " / " + eb.quant.placasCompra : "—") + "</td><td>" + (eb && eb.validacao.menorTranspasse != null ? k(eb.validacao.menorTranspasse * 100, 0) + " cm" : "—") + "</td><td>" + fb + "</td>" +
"<td>" + p("ver", "Paginação", { v: bb.id, sm: 1 }) + "</td></tr>";
}).join("");
var Va = '<div class="bkx-tab-rola"><table class="tbl bkx-t"><thead><tr><th>Parede</th><th>Peça</th><th>Comp. × alt. (m)</th><th>Encontros</th><th>Posição</th><th>Laje</th><th>Vãos</th><th>Peças / placas</th><th>Menor transpasse</th><th>Situação</th><th></th></tr></thead><tbody>' + Ua + "</tbody></table></div>";
var Wa = d.fonte === "ifc" ? "Paredes lidas do IFC (medidas pela malha). Para o projeto executivo, prefira desenhar com o tipo Blocok no modelador." : "Paredes do modelador com tipo Blocok.";
var Xa = ha("Paredes Blocok", Wa + " A amarração alterna nos cantos e nenhuma junta fica a menos de 33 % da peça da de baixo (Diretriz SiNAT 019).", Va);
var Ya = d.parede && Ta ? Ta.paredes.filter(function (bb) { return bb.id === d.parede; })[0] : null;
if (Ya) {
var Za = Ya.pag.validacao, _a = Ya.pag.quant;
var $a = "<p class=\"bkx-fraco\">" + _a.pecas + " peças (" + _a.porTipo.inteira + " inteiras, " + (_a.porTipo.meia || 0) + " meias, " + _a.porTipo.recorte + " recortes, " + (_a.porTipo["recorte-L"] || 0) + " em L) · " + _a.placasCompra + " placas a comprar · menor transpasse " + k((Za.menorTranspasse || 0) * 100, 0) + " cm (mínimo " + k(Za.transpasseMin * 100, 0) + " cm)</p>";
var ab = Ya.pag.avisos.length ? '<ul class="bkx-lista">' + Ya.pag.avisos.map(function (bb) { return "<li>" + l(bb) + "</li>"; }).join("") + "</ul>" : "";
Xa += ha("Paginação — " + Ya.id, "Peças numeradas de baixo para cima; em vermelho os pilaretes, em lilás vergas/contravergas, em laranja a cinta (EPS retirado e concretado).", $a + ab + '<div class="bkx-elev">' + ka(Ya.pag) + "</div>", p("fechar-par", "Fechar", { sm: 1 }));
}
return Xa;
}
function ma(Ta, Ua, Va, Wa, Xa, Ya, Za) {
var _a = Xa ? '<select data-bkx-p="' + Ua + '">' + Xa.map(function ($a) { return '<option value="' + l($a[0]) + '"' + (String(Va) === String($a[0]) ? " selected" : "") + ">" + l($a[1]) + "</option>"; }).join("") + "</select>"
: '<input type="' + (Wa || "text") + '" data-bkx-p="' + Ua + '" value="' + l(Va) + '"' + (Ya ? ' placeholder="' + l(Ya) + '"' : "") + ">";
return '<label class="bkx-campo"' + (Za ? ' title="' + l(Za) + '"' : "") + ">" + l(Ta) + _a + "</label>";
}
function na() {
var Ta = d.param;
var Ua = '<div class="bkx-grade">' + ma("Nome da obra", "nome", Ta.nome) + ma("Local (cidade/UF)", "local", Ta.local) +
ma("Concreto dos reforços (fck, MPa)", "fck", Ta.fck, "number") + ma("Agressividade (CAA)", "caa", Ta.caa, null, [["I", "I — fraca (rural/interno seco)"], ["II", "II — moderada (urbana)"], ["III", "III — forte (marinha/industrial)"], ["IV", "IV — muito forte"]]) + "</div>";
var Va = '<div class="bkx-grade">' + ma("Laje", "laje.tipo", Ta.laje.tipo, null, [["macica", "Maciça"], ["pre-moldada", "Pré-moldada/treliçada"], ["nenhuma", "Sem laje (só telhado)"]]) +
ma("Espessura da laje (m)", "laje.espessura", Ta.laje.espessura, "number") + ma("Revestimento + contrapiso (kN/m²)", "laje.revestimento", Ta.laje.revestimento, "number") +
ma("Uso (NBR 6120, Tabela 10)", "laje.uso", Ta.laje.uso, null, [["residencial", "Residencial — 1,5 kN/m²"], ["servico", "Área de serviço — 2,0 kN/m²"], ["cobertura", "Laje de cobertura (manutenção) — 1,0 kN/m²"]]) +
ma("Vão da laje entre apoios (m)", "laje.vao", Ta.laje.vao, "number") + "</div>";
var Wa = '<div class="bkx-grade">' + ma("Telhado: peso (kN/m²)", "cobertura.g", Ta.cobertura.g, "number") + ma("Telhado: sobrecarga (kN/m²)", "cobertura.q", Ta.cobertura.q, "number", null, "NBR 6120 6.4: 0,25 a 0,50") + ma("Telhado: vão (m)", "cobertura.vao", Ta.cobertura.vao, "number") + "</div>";
var Xa = '<div class="bkx-grade">' + ma("V0 — velocidade básica (m/s)", "vento.v0", Ta.vento.v0, "number", null, "isopletas da NBR 6123") +
ma("Categoria do terreno", "vento.categoria", Ta.vento.categoria, null, [["I", "I"], ["II", "II"], ["III", "III"], ["IV", "IV — cidade, subúrbio"], ["V", "V — centro de cidade grande"]]) +
ma("Grupo do fator S3", "vento.grupoS3", Ta.vento.grupoS3, null, a.AcoVento && a.AcoVento.opcoesS3 ? a.AcoVento.opcoesS3(Ta.vento.grupoS3) : [[String(Ta.vento.grupoS3), "3 — moradia, comércio, indústria (1,00)"]]) +
ma("Abertura dominante (NBR 6123 6.3.2.1) — desta obra", "vento.aberturaDominante", w(), null, [["", "A confirmar — calcula sem, com pendência"], ["nao", "Não — cobertura impermeável, 4 faces igualmente permeáveis, esquadrias comuns fechadas e resistentes"], ["sim", "Sim — porta de enrolar ou vão grande que pode ficar aberto"]], "com abertura dominante a pressão interna sobe (cpi até +0,8)") + "</div>";
var Ya = '<div class="bkx-grade">' + ma("Tensão admissível do solo (kPa)", "solo.tensaoAdm", Ta.solo.tensaoAdm, "number", null, "da sondagem SPT") + "</div>";
var Za = Ta.condicoes || {}, _a = Ta.precosFabrica || {};
var $a = '<div class="bkx-grade">' + ma("Validade da proposta (dias)", "condicoes.validadeDias", Za.validadeDias, "number") + ma("Forma de pagamento", "condicoes.formaPagamento", Za.formaPagamento, null, null, "ex.: 30 % na assinatura, saldo em medições") +
ma("Medição", "condicoes.medicao", Za.medicao, null, null, "ex.: mensal, até o dia 10") + ma("Prazo de pagamento da medição (dias)", "condicoes.prazoPagamentoDias", Za.prazoPagamentoDias, "number") +
ma("BDI incluindo impostos (%)", "condicoes.bdiPct", Za.bdiPct, "number", null, "vazio = sem BDI no documento") + ma("Frete e descarga dos painéis", "condicoes.frete", Za.frete, null, null, "quem paga e quem descarrega") +
ma("Reajuste", "condicoes.reajuste", Za.reajuste, null, null, "índice e periodicidade") + ma("Garantia", "condicoes.garantia", Za.garantia, null, null, "prazo e o que cobre") + ma("Observações", "condicoes.observacoes", Za.observacoes) + "</div>";
var ab = a.BlocokOrcDoc, bb = E(), cb = A();
function db(jb, kb) {
var lb = ab && ab.referencia ? ab.referencia(kb, bb) : { ok: false, aviso: "" };
var mb = (_a[kb] === "" || _a[kb] == null) ? (lb.ok ? lb.preco : "") : _a[kb];
var nb = lb.ok ? "Referência SINAPI " + lb.codigo + " (" + lb.uf + " " + lb.competencia + (lb.desonerado ? ", desonerado" : ", não desonerado") + "): " + lb.descricao + ". " + lb.conta + ". Referência — editável; apagar o campo volta à referência."
: (lb.aviso || "Carregando a base da UF…");
return ma(jb, "precosFabrica." + kb, mb, "number", null, lb.ok ? "referência editável" : "a informar", nb);
}
var eb = [["", "Automática (do local da obra): " + cb]].concat((ab ? ab.UFS : []).map(function (jb) { return [jb, jb]; }));
var fb = '<div class="bkx-grade">' + ma("UF da referência de preços (SINAPI)", "refUf", d.param.refUf || "", null, eb) +
ma("Regime da referência", "refDeso", d.param.refDeso === "sim" ? "sim" : "nao", null, [["nao", "Não desonerado"], ["sim", "Desonerado"]]) + "</div>";
var gb = fb + '<div class="bkx-grade">' + db("Fôrma removível (R$/m², já com a vida útil)", "forma") + db("Desmoldante (R$/m² de fôrma)", "desmoldante") +
db("Eletroduto embutido (R$/m)", "eletroduto") + db("Caixa 4x2 (R$/un)", "caixa4x2") + db("Caixa 4x4 (R$/un)", "caixa4x4") + "</div>" +
(bb ? '<p class="bkx-fraco">Preços de referência da ' + l(bb.rotulo) + " (passe o mouse no campo para ver código e conta). Fôrma = chapa compensada plastificada × perda ÷ 10 reutilizações; desmoldante = consumo da SINAPI × preço. Edite para usar o preço do seu fornecedor; item sem insumo na UF fica \"a informar\".</p>" : '<p class="bkx-fraco">Base SINAPI de ' + l(cb) + " indisponível ou ainda carregando: os preços de referência ficam “a informar” até carregar.</p>");
var hb = '<div class="bkx-grade">' + ma("M resistente horizontal (kN·m/m)", "painel.MRdX", Ta.painel.MRdX, "number", null, "vazio = ensaio simulado") + ma("M resistente vertical (kN·m/m)", "painel.MRdY", Ta.painel.MRdY, "number", null, "vazio = ensaio simulado") + ma("Fonte (laudo do fabricante)", "painel.fonte", Ta.painel.fonte) + "</div>";
var ib = '<div class="bkx-grade">' + ma("Acerto da altura (última fiada menor que o recorte mínimo)", "fiadaAcerto", (q[Ta.fiadaAcerto] ? Ta.fiadaAcerto : "dividir"), null, [["dividir", "Dividir as duas últimas fiadas (padrão)"], ["cinta", "Fiadas inteiras + sobra na cinta"], ["topo", "Uma só fiada recortada no topo"]]) + "</div>" +
'<p class="bkx-fraco">' + l(q[q[Ta.fiadaAcerto] ? Ta.fiadaAcerto : "dividir"]) + "</p>";
return ha("Obra e materiais", "", Ua) + ha("Altura das fiadas", "Vale quando a altura da parede não fecha em fiadas de 90 cm e a última sairia menor que o recorte mínimo. Muda só a paginação e a cinta; o padrão continua sendo dividir as duas últimas.", ib) + ha("Laje", "As paredes marcadas \"recebe laje\" levam a reação (g + q)·vão/2. Só a peça de 20 cm aceita pilar estrutural (NBR 6118 13.2.3).", Va) +
ha("Cobertura (telhado)", "", Wa) + ha("Vento (NBR 6123)", "Sem V0, o vento fica pendente." + (a.AcoVento && a.AcoVento.avisoS3 && a.AcoVento.avisoS3(Ta.vento.grupoS3) ? " " + a.AcoVento.avisoS3(Ta.vento.grupoS3) : ""), Xa) + ha("Solo", "Sem a sondagem, a fundação fica pendente.", Ya) +
ha("Resistência do painel — valores do fabricante (opcional)", "Sem preencher, vale o ENSAIO SIMULADO do sistema: o painel calculado como sanduíche pelos materiais (faces de microconcreto, núcleo de EPS e junta de argamassa) — flexão, cisalhamento, compressão e deslocamento. Com o laudo do fabricante, os valores dele passam a valer.", hb) +
ha("Condições comerciais do orçamento", "Saem no documento de orçamento. Campo vazio aparece como a definir, em vermelho, — o sistema não preenche prazo, pagamento nem validade por conta própria.", $a) +
ha("Preços de fábrica (peças F e E) — referência editável", "Fôrma removível, desmoldante, eletroduto e caixas não têm preço publicado. Informe o seu preço; vazio = a informar, e o total do orçamento sai marcado como parcial.", gb);
}
function oa(Ta, Ua) { return '<div class="bkx-tab-rola"><table class="tbl bkx-t"><thead><tr>' + Ta.map(function (Va) { return "<th>" + l(Va) + "</th>"; }).join("") + "</tr></thead><tbody>" + Ua.join("") + "</tbody></table></div>"; }
function pa() {
var Ta = d.res; if (!Ta) return "";
var Ua = "";
if (Ta.erros.length || Ta.pendencias.length || Ta.avisos.length) Ua += ha("Para resolver", "", '<ul class="bkx-lista">' + Ta.erros.map(function (Za) { return "<li><b>Erro:</b> " + l(Za) + "</li>"; }).join("") + Ta.pendencias.map(function (Za) { return "<li><b>Pendência:</b> " + l(Za.texto) + "</li>"; }).join("") + Ta.avisos.map(function (Za) { return "<li>" + l(Za) + "</li>"; }).join("") + "</ul>");
var Va = Ta.vento;
Ua += ha("Vento", Va.ok ? "q = " + k(Va.qVed, 3) + " kN/m² · " + l(Va.fonte) : "Pendente", Va.ok ? oa(["Face", "p (kN/m²)"], Object.keys(Va.porFace).map(function (Za) { return "<tr><td>" + Za + "</td><td>" + k(Va.porFace[Za], 3) + "</td></tr>"; }).concat(["<tr><td>paredes internas</td><td>" + k(Va.interna, 3) + "</td></tr>"])) : "");
Ua += ha("Painel (vedação) ao vento e por contato", "Placa apoiada nos 4 lados (Navier), γf = 1,4. Resistência: " + (Ta.paredes[0] && Ta.paredes[0].painel && Ta.paredes[0].painel.fonte ? l(Ta.paredes[0].painel.fonte) : "ensaio simulado") + ".", oa(["Parede", "Vão horiz. × vert. (m)", "MSd h / v", "MRd h / v", "VSd / VRd (kN/m)", "NSd / NRd (kN/m)", "Deslocamento / limite (mm)", "Ajuste", "Situação"], Ta.paredes.map(function (Za) {
var _a = Za.painel || {}, $a = Za.ajustePainel;
return "<tr><td>" + l(Za.id) + "</td><td>" + k(_a.vaoHorizontal) + " × " + k(_a.vaoVertical) + "</td><td>" + k(_a.MSdX, 3) + " / " + k(_a.MSdY, 3) + "</td><td>" + k(_a.MRdX, 3) + " / " + k(_a.MRdY, 3) + "</td><td>" + k(_a.VSd, 2) + " / " + k(_a.VRd, 2) + "</td><td>" + k(_a.NSd, 1) + " / " + k(_a.NRd, 1) + "</td><td>" + k(_a.flechaMm || 0, 2) + " / " + k((_a.flechaLim || 0) * 1000, 1) + "</td><td>" + ($a ? "pilaretes a " + k($a.espMaxPilaretes, 1) + " m" + ($a.cintaIntermediaria ? " + cinta intermediária" : "") : "—") + "</td><td>" + (_a.status === "atende" ? ia("Atende", "pos") : ia("Não atende", "neg")) + "</td></tr>";
})));
var Wa = [];
Ta.paredes.forEach(function (Za) { (Za.vergas || []).forEach(function (_a) { Wa.push("<tr><td>" + l(Za.id) + "</td><td>" + l(_a.id) + (_a.viga ? " (viga)" : "") + "</td><td>" + k(_a.vao) + "</td><td>" + k((_a.hRecomendada || _a.h) * 100, 0) + " cm</td><td>" + k(_a.Md, 2) + "</td><td>" + l(_a.armadura || "—") + "</td><td>" + (_a.cisalhamento && _a.cisalhamento.ok ? "φ" + k(_a.cisalhamento.phi, 1) + " c/" + k(_a.cisalhamento.s * 100, 0) : "—") + "</td><td>" + (_a.ok ? ia("Atende", "pos") : ia("Não atende", "neg")) + "</td></tr>"); }); });
Ua += ha("Vergas", "NBR 6118 — flexão, cisalhamento e flecha (L/250).", Wa.length ? oa(["Parede", "Verga", "Vão (m)", "Altura", "Md (kN·m)", "Armadura", "Estribos", "Situação"], Wa) : '<p class="bkx-fraco">Sem vãos.</p>');
Ua += ha("Cintas de respaldo", "", oa(["Parede", "Vão entre pilaretes (m)", "Altura", "Md (kN·m)", "Armadura", "Vento sem laje", "Situação"], Ta.paredes.filter(function (Za) { return Za.cinta; }).map(function (Za) {
var _a = Za.cinta; return "<tr><td>" + l(Za.id) + "</td><td>" + k(_a.vaoEntrePilaretes) + "</td><td>" + k((_a.hRecomendada || _a.h) * 100, 0) + " cm</td><td>" + k(_a.Md, 2) + "</td><td>" + l(_a.armadura || "—") + "</td><td>" + (_a.ventoHorizontal ? (_a.ventoHorizontal.flexao.ok ? "verificada" : "não passa") : "travada pela laje") + "</td><td>" + (_a.ok ? ia("Atende", "pos") : ia("Ver", "alerta")) + "</td></tr>";
})));
var Xa = [];
Ta.paredes.forEach(function (Za) { (Za.pilaretes || []).forEach(function (_a) { Xa.push("<tr><td>" + l(Za.id) + "</td><td>" + l(_a.id) + "</td><td>" + l(_a.motivo) + "</td><td>" + k(_a.h * 100, 0) + " × " + k(_a.b * 100, 0) + "</td><td>" + (_a.estrutural ? "estrutural" : "travamento") + "</td><td>" + k(_a.trib) + " m</td><td>" + l(_a.armadura || "—") + "</td><td>" + (_a.ok ? ia("Atende", "pos") : ia("Não atende", "neg")) + "</td></tr>"); }); });
Ua += ha("Pilaretes", "Estruturais (recebem laje/telhado): flexo-compressão com 2ª ordem. De travamento: só vento.", oa(["Parede", "Pilarete", "Por quê", "Seção (cm)", "Função", "Faixa de vento", "Armadura", "Situação"], Xa));
var Ya = Ta.fundacao;
Ua += ha("Fundação", Ya.recomendacao, '<ul class="bkx-lista">' + Ya.justificativa.map(function (Za) { return "<li>" + l(Za) + "</li>"; }).join("") + "</ul>" + oa(["Parede", "Parede (kN/m)", "Laje/telhado g (kN/m)", "q (kN/m)", "Total (kN/m)"], Ta.paredes.map(function (Za) { var _a = Za.fundacao || {}; return "<tr><td>" + l(Za.id) + "</td><td>" + k(_a.gParede) + "</td><td>" + k(_a.gTopo) + "</td><td>" + k(_a.qTopo) + "</td><td><b>" + k(_a.qk) + "</b></td></tr>"; })));
return Ua;
}
function qa() {
if (!a.BlocokOrc) return ha("Orçamento", "", '<p class="bkx-fraco">O motor de orçamento do Blocok não está carregado nesta versão.</p>');
var Ta = d.orc, Ua = d.crono; if (!Ta) return "";
var Va = (Ta.linhas || []).map(function (_a) { return "<tr><td>" + l(_a.etapa || "") + "</td><td>" + l(_a.codigo) + "</td><td>" + l(_a.descricao) + "</td><td>" + l(_a.unidade) + "</td><td>" + k(_a.quantidade, 2) + "</td><td>" + (_a.custoUnitario != null ? "R$ " + k(_a.custoUnitario) : '<span class="bkx-fraco">sem preço</span>') + "</td><td>" + (_a.custoUnitario != null ? "R$ " + k(_a.custoUnitario * _a.quantidade) : "—") + '</td><td class="bkx-fraco">' + l(_a.origemPreco || "") + "</td></tr>"; });
var Wa = Ta.totais || {}, Xa = Wa.custoPorM2 || Wa.porM2 || null;
var Ya = (Wa.total != null || Wa.direto != null) ? '<p><b>Total direto: R$ ' + k(Wa.total != null ? Wa.total : Wa.direto) + "</b>" + (Xa ? " · R$ " + k(typeof Xa === "object" ? (Xa.total || Xa.valor) : Xa) + "/m² de parede" : "") + ' <span class="bkx-fraco">(BDI não incluso)</span></p>' : "";
var Za = ha("Composições e quantidades", "Composições próprias BLK com preços de referência RA de mercado (out/2026) e coeficientes da RA — tudo editável; confira com o seu fornecedor.", Ya + oa(["Etapa", "Código", "Serviço", "Un.", "Quant.", "Custo unit.", "Total", "Origem do preço"], Va));
if (Ua && Ua.atividades) Za += ha("Cronograma", "Pela produtividade parametrizada (estimada até a calibração em obra).", oa(["Atividade", "Duração (dias)", "Início", "Fim", "Depende de"], Ua.atividades.map(function (_a) { return "<tr><td>" + l(_a.nome) + "</td><td>" + (_a.duracao != null ? k(_a.duracao, 0) : "a definir") + "</td><td>" + (_a.inicio != null ? _a.inicio : "—") + "</td><td>" + (_a.fim != null ? _a.fim : "—") + "</td><td>" + l((_a.predecessoras || []).join(", ")) + "</td></tr>"; })));
return Za;
}
function ra() { d.param.ref = d.param.ref || {}; return d.param.ref; }
function sa(Ta) { return "R$ " + k(Ta, 2); }
function ta() {
var Ta = a.BlocokRef, Ua = d.ref;
if (!Ta) return ha("Obra de referência", "", '<p class="bkx-fraco">O motor da obra de referência não está carregado nesta versão.</p>');
if (d.fonte !== "referencia" || !Ua) return ha("Obra de referência", "", "<p>A casa real de Itacaré/BA, construída com Blocok e publicada no Brazilian Journal of Development (2024), remodelada no sistema para comparar área, custo e prazo com a alvenaria convencional.</p>" + p("referencia", "Abrir obra de referência", { pri: 1 }));
var Va = Ta.FONTES, Wa = ra(), Xa = Ua.crono, Ya = Ua.area, Za = Ua.artigo, _a = Ua.custo, $a = Ta.ARTIGO, ab = d.refObra;
var bb = "";
bb += ha("A obra", Ta.NOME, "<p class=\"bkx-fraco\">" + l(Va.artigo.ref) + " DOI " + l(Va.artigo.doi) + ". " + l(Va.site.ref) + "</p>" +
'<div class="bkx-grade">' + ma("Versão", "ref.versao", Wa.versao || "construida", null, [["construida", Ta.VERSOES.construida.nome], ["ra", Ta.VERSOES.ra.nome]]) +
ma("Linha cozinha / sala", "ref.bancada", Wa.bancada ? "1" : "", null, [["", "Bancada (fora da placa)"], ["1", "Parede de placa (como na Fig. 8)"]]) +
ma("Produtividade Blocok (m²/dia)", "ref.m2Dia", Wa.m2Dia || Xa.parametros.blocok.m2Dia, "number", null, "48,20 — quadro não oficial") +
ma("Equipe (profissionais)", "ref.equipe", Wa.equipe || Xa.parametros.blocok.equipe, "number", null, "3 — artigo, p. 8") + "</div>" +
oa(["Premissa", "Valor", "Fonte"], ab.premissas.map(function (pb) { return "<tr><td>" + l(pb.item) + "</td><td>" + l(pb.valor) + "</td><td class=\"bkx-fraco\">" + l(pb.fonte) + "</td></tr>"; })));
bb += ha("Área de placa: sistema × artigo", "O artigo diz " + k($a.areaParede, 0) + " m² de parede de placa (p. 16).",
oa(["Medida", "Área (m²)"], [["Comprimento nos eixos", k(Ya.comprimentoEixos) + " m"], ["Bruta (eixos × " + k(Ya.altura, 3) + " m, " + Ya.fiadas + " fiadas)", k(Ya.bruta)],
[Ya.temBancada ? "Bruta (já com a bancada como parede)" : "Bruta + linha cozinha/sala como parede (" + k(Ya.bancadaM2) + " m²)", k(Ya.brutaComBancada)], ["Portas e janelas (estimadas das figuras)", "− " + k(Ya.vaos)],
["<b>Líquida (compra, orçamento e cronograma)</b>", "<b>" + k(Ya.liquida) + "</b>"], ["Peças (sem as juntas)", k(Ya.areaPecas)], ["Artigo", k($a.areaParede, 0)]].map(function (pb) { return "<tr><td>" + pb[0] + "</td><td>" + pb[1] + "</td></tr>"; })) +
'<ul class="bkx-lista">' + Ya.explicacao.map(function (pb) { return "<li>" + l(pb) + "</li>"; }).join("") + "</ul>");
var cb = oa(["Item", "R$/m²", "Total"], $a.blocok.itens.map(function (pb) { return "<tr><td>Blocok — " + l(pb.item) + "</td><td>" + k(pb.m2) + "</td><td>" + sa(pb.total) + "</td></tr>"; }).concat([
"<tr><td><b>Blocok (144 m²)</b></td><td>" + k(Za.blocok.porM2) + "</td><td><b>" + sa($a.blocok.total) + "</b></td></tr>",
"<tr><td>Convencional — alvenaria (144 m²)</td><td>" + k($a.alvenaria.m2) + "</td><td>" + sa($a.alvenaria.total) + "</td></tr>",
"<tr><td>Convencional — reboco 2 lados (288 m²)</td><td>" + k($a.reboco.m2) + "</td><td>" + sa($a.reboco.total) + "</td></tr>",
"<tr><td><b>Convencional</b></td><td>" + k(Za.convencional.porM2) + "</td><td><b>" + sa($a.convencionalTotal) + "</b></td></tr>",
"<tr><td>Redução publicada (só parede + reboco)</td><td></td><td>" + k($a.reducaoPct) + " %</td></tr>"]));
function db(pb) { return pb == null ? "—" : (pb >= 0 ? "+" : "") + k(pb) + " %"; }
function eb(pb) { return "<tr><td>Convencional — " + l(pb.etapa) + (pb.codigo ? " (SINAPI " + l(pb.codigo) + (pb.onde ? ", " + l(pb.onde) : "") + ")" : " — " + l(pb.descricao)) + "</td><td>" + (pb.quantidade != null ? k(pb.quantidade) + " " + l(pb.unidade || "") : "—") + "</td><td>" + (pb.total != null ? sa(pb.total) : "pendente") + "</td></tr>"; }
var fb = _a.quadros, gb = _a.convencional.linhas.filter(function (pb) { return pb.grupo === "vedacao"; }), hb = _a.convencional.linhas.filter(function (pb) { return pb.grupo === "estrutura"; });
var ib = oa(["Item", "Qtd.", "Total"], ["<tr><td>Blocok — peça, assentamento, juntas e ligações</td><td>" + k(_a.area) + " m²</td><td>" + sa(_a.blocok.parede) + "</td></tr>"].concat(gb.map(eb)).concat([
"<tr><td><b>Blocok</b></td><td></td><td><b>" + sa(fb.vedacao.blocok) + "</b></td></tr>",
"<tr><td><b>Convencional</b></td><td></td><td><b>" + sa(fb.vedacao.convencional) + "</b></td></tr>",
"<tr><td>Blocok × convencional</td><td></td><td><b>" + db(fb.vedacao.diferencaPct) + "</b></td></tr>"]));
var jb = oa(["Item", "Qtd.", "Total"], ["<tr><td>Quadro (a) — Blocok</td><td></td><td>" + sa(fb.vedacao.blocok) + "</td></tr>",
"<tr><td>Blocok — estrutura embutida (concreto e aço na peça, escoramento das vergas)</td><td></td><td>" + sa(_a.blocok.estrutura) + "</td></tr>",
"<tr><td>Quadro (a) — convencional</td><td></td><td>" + sa(fb.vedacao.convencional) + "</td></tr>"].concat(hb.map(eb)).concat([
"<tr><td><b>Blocok</b></td><td></td><td><b>" + sa(fb.comEstrutura.blocok) + "</b></td></tr>",
"<tr><td><b>Convencional</b></td><td></td><td><b>" + sa(fb.comEstrutura.convencional) + "</b></td></tr>",
"<tr><td>Blocok × convencional</td><td></td><td><b>" + db(fb.comEstrutura.diferencaPct) + "</b></td></tr>"]));
bb += ha("Custo: Blocok × convencional", "Duas fontes que não se misturam. Sem BDI nos dois lados.",
'<div class="bkx-2col"><div><h3 class="bkx-h3">Referência publicada (2023, BA) — recorte do quadro (a)</h3><p class="bkx-fraco">' + l(Za.fonte) + ". Só parede + reboco, sem estrutura.</p>" + cb + "</div>" +
'<div><h3 class="bkx-h3">Sistema — ' + l(fb.vedacao.titulo) + '</h3><p class="bkx-fraco">' + l(fb.vedacao.texto) + "</p>" + ib +
'<h3 class="bkx-h3">Sistema — ' + l(fb.comEstrutura.titulo) + '</h3><p class="bkx-fraco">' + l(fb.comEstrutura.texto) + "</p>" + jb +
'<p class="bkx-fraco">Preços: Blocok — ' + l(_a.blocok.fonte) + ". Convencional — " + l(_a.convencional.fonte) + ". " + l(_a.notas.join(" ")) + "</p></div></div>");
var kb = { vedacao: "(a)", estrutura: "(b)", acabamento: "acab.", instalacoes: "a definir" };
function lb(pb) { return pb.etapas.map(function (qb) { return "<tr><td>" + qb.n + ". " + l(qb.nome) + "</td><td>" + (kb[qb.grupo] || "") + "</td><td>" + (qb.dias == null ? "a definir" : k(qb.dias, 1)) + "</td><td>" + (qb.diasUteis == null ? "—" : qb.diasUteis) + "</td><td class=\"bkx-fraco\">" + l(qb.conta) + "</td></tr>"; }); }
var mb = Xa.comparacao, nb = oa(["Recorte", "Blocok (dias úteis)", "Convencional (dias úteis)", "Redução"], [mb.vedacao, mb.comEstrutura, mb.total].map(function (pb) { return "<tr><td>" + l(pb.titulo) + "</td><td>" + pb.blocok + "</td><td>" + pb.convencional + "</td><td>" + (pb.reducaoPct == null ? "—" : k(pb.reducaoPct) + " %") + "</td></tr>"; }));
bb += ha("Prazo: dias por etapa", "Mesma equipe nos dois métodos, etapas em sequência. (a) vedação + revestimento; (b) + a estrutura de reforço de cada método, com fôrma (no convencional), concretagem e cura.",
nb + '<h3 class="bkx-h3">Blocok</h3>' + oa(["Etapa", "Recorte", "Dias", "Dias úteis", "Conta e fonte"], lb(Xa.blocok)) +
'<h3 class="bkx-h3">Alvenaria convencional (SINAPI BA ' + l(Ta.SINAPI.mes) + ")</h3>" + oa(["Etapa", "Recorte", "Dias", "Dias úteis", "Conta e fonte"], lb(Xa.convencional)) +
'<ul class="bkx-lista">' + Xa.pendencias.map(function (pb) { return "<li>" + l(pb.texto) + "</li>"; }).join("") + "</ul>");
bb += ha("O que não fecha no artigo", "Conferido à mão (Tabelas 2 a 4, Figs. 8, 16 e 17).", '<ul class="bkx-lista">' + Za.inconsistencias.map(function (pb) { return "<li>" + l(pb.texto) + "</li>"; }).join("") + "</ul>");
var ob = Ua.peso;
bb += ha("Peso da peça", "Calculado pelos materiais; o número não oficial não é usado.", '<ul class="bkx-lista"><li>Pelos materiais: ' + l(ob.conta) + " — " + l(ob.fonte) + ".</li><li>Tabela do franqueado: " + k(ob.catalogo.kg, 0) + " kg por peça (" + k(ob.catalogo.kNm2, 2) + " kN/m²) — " + l(ob.catalogo.fonte) + ".</li><li>Quadro não oficial: 4,7 kN/m² — " + l(ob.naoOficial.leitura) + "</li></ul>");
return bb;
}
function ua(Ta) {
var Ua = a.BlocokRef;
if (!Ua) { m("Obra de referência indisponível nesta versão.", "alerta"); return; }
var Va = ra();
d.erro = "";
try {
d.fonte = "referencia";
var Wa = Ua.obra({ versao: Va.versao || "construida", bancadaComoParede: !!Va.bancada, param: { fck: j(d.param.fck, 25), caa: d.param.caa, aberturaDominante: x() } });
d.obra = Wa.obra; d.avisos = Wa.avisos; d.fonte = "referencia"; d.refObra = Wa; d.mapaParedes = Wa.paredesModelo; d.parede = null;
d.res = BlocokCalc.calcular(d.obra);
try { if (a.BlocokOrc) { d.orc = BlocokOrc.orcar(d.res, {}); d.crono = BlocokOrc.cronograma(d.res, {}); } } catch (Ya) { d.orc = null; d.crono = null; }
var Xa = { blocok: {}, convencional: {} };
if (j(Va.m2Dia) > 0) Xa.blocok.m2Dia = j(Va.m2Dia);
if (j(Va.equipe) > 0) { Xa.blocok.equipe = j(Va.equipe); Xa.convencional.equipe = j(Va.equipe); }
Xa.obra = d.obra;
d.ref = { area: Ua.areaPlaca(d.res), artigo: Ua.contaArtigo(), custo: Ua.custoSistema(d.res, { obra: d.obra }), crono: Ua.cronograma(d.res, Xa), peso: Ua.pesoPorMateriais(d.obra.paredes[0].espessura) };
} catch (Ya) { d.erro = String(Ya && Ya.message || Ya); d.res = null; d.ref = null; }
if (Ta) d.aba = "referencia";
wa();
if (d.pecas3d) X();
}
function va() {
var Ta = d.res, Ua = !Ta || P();
function Va(Ya, Za, _a, $a) { var ab = !!a[$a]; return '<div class="bkx-doc"><b>' + l(Ya) + "</b><p>" + l(Za) + "</p>" + p(_a, ab ? "Gerar" : "Indisponível", { sm: 1, dis: Ua || !ab }) + "</div>"; }
var Wa = d.param.modeloFolha === "blocok" ? "blocok" : "ra";
var Xa = '<label class="bkx-modelo">Modelo da folha das pranchas <select data-bkx-p="modeloFolha">' + [["ra", "RA (padrão)"], ["blocok", "Blocok"]].map(function (Ya) { return '<option value="' + Ya[0] + '"' + (Wa === Ya[0] ? " selected" : "") + ">" + Ya[1] + "</option>"; }).join("") + "</select></label>" +
'<p class="bkx-fraco" style="margin:4px 0 12px">Blocok = cores da marca na moldura, nos destaques do carimbo e no cabeçalho das tabelas; o desenho técnico imprime em preto e branco. O logo do carimbo é o da conta (⚙ Empresa).</p>';
return ha("Documentos", Ta && Ta.erros.length ? "Há erro de cálculo: os documentos saem marcados como NÃO EMITIR." : "", Xa + '<div class="bkx-docs">' +
Va("Memorial de cálculo", "Vento, painel, vergas, cintas, pilaretes, fundação, pendências e a memória passo a passo.", "memorial", "BlocokMemorial") +
Va("Pranchas executivas", "Paginação de cada parede com peças numeradas e peso, locação dos reforços, detalhes típicos e tabela de aço.", "pranchas", "BlocokPranchas") +
Va("DXF das pranchas", "Para abrir no AutoCAD (salvar como DWG lá).", "dxf", "BlocokDxf") +
Va("Manual de montagem", "Uma etapa por página para a equipe: marcação, fiadas, cantos, vergas, pilaretes, juntas.", "manual", "BlocokManual") +
Va("Orçamento (documento)", "Capa, resumo por etapa, composições, peças F e E, curva ABC, prazo e condições comerciais.", "orcamento", "BlocokOrcDoc") +
Va("Planilha (.xlsx)", "Romaneio de peças, compra, reforços, aço, composições, orçamento e cronograma.", "xlsx", "BlocokExecXLS") +
"</div>");
}
function wa() {
if (d.aba === "premissas" || d.aba === "orcamento" || d.aba === "documentos") G();
var Ta = aa(), Ua = Ta.querySelector(".bkx-jan"), Va = Ua.scrollTop;
var Wa = d.aba === "premissas" ? na() : d.aba === "resultado" ? pa() : d.aba === "orcamento" ? qa() : d.aba === "documentos" ? va() : d.aba === "referencia" ? ta() : la();
Ua.innerHTML = '<button type="button" class="btn sm bkx-fechar" data-bkx="fechar" title="Fechar (Esc)">' + (n("fechar", 15) || "×") + '</button><div class="bkx-in">' + da() + ea() + fa() + ga() + Wa + "</div>";
Ua.scrollTop = Va;
}
function xa(Ta) { var Ua = a.open("", "_blank"); if (Ua) { Ua.document.write("<!doctype html><meta charset=utf-8><title>" + l(Ta) + "</title><p style='font-family:sans-serif;padding:24px'>Montando…</p>"); } return Ua; }
function ya(Ta, Ua, Va) {
if (a.TesteModulo && TesteModulo.marcarHtml) { var Wa = TesteModulo.marcarHtml(Ua, "blocok"); if (Wa == null) { try { if (Ta) Ta.close(); } catch (Xa) {} return; } Ua = Wa; }
if (Ta && !Ta.closed) { Ta.document.open(); Ta.document.write(Ua); Ta.document.close(); return; }
za(Va, Ua, "text/html");
}
function za(Ta, Ua, Va) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var Wa = TesteModulo.marcarArquivo(Ta, Ua, Va, "blocok"); if (!Wa) return false; Ta = Wa.nome; Ua = Wa.dados; }
var Xa = Ua instanceof Blob ? Ua : new Blob([Ua], { type: Va || "application/octet-stream" });
var Ya = b.createElement("a"); Ya.href = URL.createObjectURL(Xa); Ya.download = Ta; b.body.appendChild(Ya); Ya.click();
setTimeout(function () { URL.revokeObjectURL(Ya.href); Ya.remove(); }, 1500);
}
function Aa() { return "Blocok - " + ((d.param.nome || "obra").replace(/[\\/:*?"<>|]/g, "-")); }
function Ba() {
try { if (d.fonte === "modelo" && d.obra && a.BlocokFabrica && BlocokFabrica.eletricaDoModelo) return BlocokFabrica.eletricaDoModelo(M(), d.obra.paredes); } catch (Ta) {}
return null;
}
function Ca() {
var Ta = Da(); var Ua = Ba(); if (Ua) Ta.eletrica = Ua; return Ta;
}
function Da() {
var Ta = d.obra ? { paredes: d.obra.paredes.filter(function (Ua) { return Ua.planta; }).map(function (Ua) { return { id: Ua.id, x1: Ua.planta.p1[0], y1: Ua.planta.p1[1], x2: Ua.planta.p2[0], y2: Ua.planta.p2[1] }; }) } : null;
if (d.fonte === "referencia" && d.obra) return Object.assign({ obra: d.obra.nome, cliente: d.obra.cliente || "", local: d.obra.local || "", data: new Date().toISOString().slice(0, 10), planta: Ta }, z());
return Object.assign({ obra: d.param.nome, cliente: "", local: d.param.local, data: new Date().toISOString().slice(0, 10), planta: Ta }, z());
}
function Ea() { var Ta = new Date(); function Ua(Va) { return (Va < 10 ? "0" : "") + Va; } return Ua(Ta.getDate()) + "/" + Ua(Ta.getMonth() + 1) + "/" + Ta.getFullYear(); }
function Fa() { var Ta = {}, Ua = null; try { if (a.Empresa && Empresa.dados) Ta = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) Ua = Empresa.logo(); } catch (Va) {} return { d: Ta, logo: Ua }; }
function Ga() { var Ta = a.Gestao, Ua = null; try { if (Ta && Ta._bimSel && a.Store && a.Auth) Ua = Store.obter(Auth.empresaId(), "obras", Ta._bimSel); } catch (Va) {} return Ua; }
function Ha() {
var Ta = Ca(), Ua = Fa(), Va = Ga() || {}, Wa = Va.clienteNome || Va.cliente || "";
Ta.obra = Ta.obra || Va.nome || ""; Ta.local = Ta.local || Va.endereco || Va.local || ""; Ta.contratante = Wa; Ta.proprietario = Wa; Ta.cliente = Wa;
Ta.empresa = Ua.d && Ua.d.nome ? Ua.d : ""; Ta.responsavel = Ua.d.responsavel || ""; Ta.registro = Ua.d.crea || ""; Ta.tituloProfissional = Ua.d.titulo || ""; Ta.logo = Ua.logo || null;
Ta.data = Ea(); Ta.codigo = "BLK"; Ta.revisao = "R00"; Ta.formato = "auto"; Ta.modelo = d.param.modeloFolha === "blocok" ? "blocok" : "ra";
return Ta;
}
function Ia() { var Ta = Ca(); Ta.obra = { nome: Ta.obra || "", cliente: Ta.cliente || "", local: Ta.local || "" }; return Ta; }
var Ja = {
memorial: function () { var Ta = xa("Memorial"); var Ua = BlocokMemorial.gerar(d.res, Ia()); ya(Ta, Ua.html, Aa() + " - memorial.html"); },
manual: function () { var Ta = xa("Manual"); var Ua = BlocokManual.gerar(d.res, Ia()); ya(Ta, Ua.html, Aa() + " - manual de montagem.html"); },
orcamento: function () {
var Ta = xa("Orçamento");
F(function () {
var Ua = BlocokOrcDoc.gerar(d.res, Ia());
ya(Ta, Ua.html, Aa() + " - orcamento.html");
if (Ua.avisos && Ua.avisos.length) m(Ua.avisos[0], "alerta", 8000);
});
},
pranchas: function () {
var Ta = xa("Pranchas"), Ua = BlocokPranchas.gerar(d.res, Ha());
var Va = BlocokPranchas.htmlImpressao(Ua.folhas || [], Aa() + " - pranchas", { imprimir: true });
ya(Ta, Va, Aa() + " - pranchas.html");
},
dxf: function () {
var Ta = BlocokDxf.gerar(d.res, Ha()); var Ua = Ta.arquivos || [];
if (a.BimBcf && BimBcf.zipEscrever && Ua.length > 1) { var Va = {}; Ua.forEach(function (Wa) { Va[Wa.nome] = Wa.texto; }); za(Aa() + " - DXF.zip", BimBcf.zipEscrever(Va), "application/zip"); }
else Ua.forEach(function (Wa) { za(Wa.nome, Wa.texto, "application/dxf"); });
m("DXF gerado. Para DWG: abra no AutoCAD e salve como DWG.", "ok");
},
xlsx: function () {
F(function () { BlocokExecXLS.gerar({ resultado: d.res, orcamento: d.orc, cronograma: d.crono, obra: d.obra, nome: d.param.nome, eletrica: Ba(), condicoes: z().condicoes, precosFabrica: z().precosFabrica, uf: A(), desonerado: B(), local: d.param.local, baseSinapi: E() || undefined }, { nome: Aa(), ok: function () { m("Planilha baixada.", "ok"); }, erro: function (Ta) { m("Planilha: " + (Ta && Ta.message || Ta), "erro"); } }); });
}
};
function Ka() {
try { if (a.App && App._demo) return false; var Ta = a.Licenca, Ua = Ta && Ta.status ? Ta.status() : null; return !!(Ua && Ua.suspensa); } catch (Va) { return false; }
}
function La() {
try { if (a.App && App._avisoTrial) { App._avisoTrial(); return false; } } catch (Ta) {}
m("Licença suspensa por falta de pagamento: o Blocok não exporta até o pagamento compensar. Seus dados estão preservados.", "erro", 9000);
return false;
}
function Ma(Ta, Ua) {
try {
if (Ta === "fechar") return ba();
if (Ta === "aba") { d.aba = Ua; return wa(); }
if (Ta === "ler") { d.obra = null; d.fonte = ""; if (d.aba === "referencia") d.aba = "paredes"; return V(); }
if (Ta === "calcular") { if (d.fonte === "exemplo") { d.res = BlocokCalc.calcular(d.obra); return wa(); } if (d.fonte === "referencia") return ua(false); d.obra = null; return V(); }
if (Ta === "referencia") return ua(true);
if (Ta === "ref-versao") { ra().versao = Ua === "ra" ? "ra" : "construida"; s(); return ua(false); }
if (Ta === "pecas3d") { if (!d.pecas3d && P()) { m(Q, "alerta", 9000); return wa(); } return Y(); }
if (Ta === "exemplo") return Na();
if (Ta === "ver") { d.parede = Ua; d.aba = "paredes"; return wa(); }
if (Ta === "fechar-par") { d.parede = null; return wa(); }
if (Ja[Ta]) { if (!d.res) return m("Calcule primeiro.", "alerta"); if (P()) { m(Q, "alerta", 9000); return wa(); } if (Ka()) return La(); return Ja[Ta](); }
} catch (Va) { m("Blocok: " + (Va && Va.message ? Va.message : Va), "erro", 8000); }
}
function Na() {
var Ta = 0.2, Ua = 2.75;
var Va = [
{ id: "P1", nome: "Fachada frontal", p1: [0, 0], p2: [10, 0], t: Ta, H: Ua, y0: 0, esp: 20, vaos: [{ tipo: "porta", x0: 1, x1: 1.9, y0: 0, y1: 2.1 }, { tipo: "janela", x0: 5.2, x1: 6.7, y0: 0.915, y1: 1.915 }] },
{ id: "P2", nome: "Lateral direita", p1: [10, 0], p2: [10, 8], t: Ta, H: Ua, y0: 0, esp: 20, vaos: [{ tipo: "janela", x0: 3, x1: 4.2, y0: 0.915, y1: 1.915 }] },
{ id: "P3", nome: "Fundos", p1: [10, 8], p2: [0, 8], t: Ta, H: Ua, y0: 0, esp: 20, vaos: [{ tipo: "porta", x0: 1.7, x1: 2.5, y0: 0, y1: 2.1 }] },
{ id: "P4", nome: "Lateral esquerda", p1: [0, 8], p2: [0, 0], t: Ta, H: Ua, y0: 0, esp: 20, vaos: [] },
{ id: "P5", nome: "Divisória quartos", p1: [4, 0], p2: [4, 4], t: 0.15, H: Ua, y0: 0, esp: 15, vaos: [{ tipo: "porta", x0: 2.6, x1: 3.4, y0: 0, y1: 2.1 }] }
];
if (!d.param.vento.v0) d.param.vento.v0 = 35;
if (d.param.solo.tensaoAdm === "") d.param.solo.tensaoAdm = 120;
if (!d.param.nome) d.param.nome = "Residência exemplo";
d.fonte = "exemplo";
var Wa = BlocokModelo.obra(Va, T());
d.obra = Wa.obra; d.mapaParedes = Va; d.fonte = "exemplo"; d.avisos = Wa.avisos; d.assin = null;
try { d.res = BlocokCalc.calcular(d.obra); if (a.BlocokOrc) { d.orc = BlocokOrc.orcar(d.res, {}); d.crono = BlocokOrc.cronograma(d.res, {}); } } catch (Xa) { d.erro = String(Xa && Xa.message || Xa); }
wa();
}
var Oa = [
{ id: "blocok-exec", rotulo: "Blocok\nexecutivo", icone: "bloco", grande: true, dica: "Paredes Blocok: paginação em amarração, reforços, cálculo (NBR 6118/6123), orçamento e documentos." },
{ id: "blocok-pecas", rotulo: "Peças\nno 3D", icone: "camadas", grande: true, dica: "Mostra/esconde cada peça Blocok no 3D (faces, EPS, concreto dos reforços, juntas)." },
{ id: "blocok-docs", rotulo: "Documentos\nBlocok", icone: "relatorio", dica: "Memorial, pranchas, DXF, manual de montagem e planilha." }
];
function Pa() { try { return !!(a.TesteModulo && TesteModulo.visivel && TesteModulo.visivel("blocok")); } catch (Ta) { return false; } }
function Qa(Ta) {
return function () {
if (!I()) { try { if (a.TesteModuloUI) TesteModuloUI.oferta("blocok"); } catch (Ua) {} return false; }
try { if (a.TesteModulo && TesteModulo.emTeste && TesteModulo.emTeste("blocok")) TesteModulo.tocar("blocok"); } catch (Ua) {}
return Ta();
};
}
function Ra(Ta) {
J();
var Ua = a.BimRibbon;
if (!(I() || Pa()) || !Ua || !Ta) return false;
Ua.acrescentar("alvenaria", "Alvenaria", "Blocok", Oa);
var Va = Oa.map(function (Wa) { return Wa.id; });
if (a.BimDisciplinas && typeof a.BimDisciplinas.declarar === "function") { try { a.BimDisciplinas.declarar(Va, "civil"); } catch (Wa) {} }
Ta["blocok-exec"] = Qa(function () { Sa(); return true; });
Ta["blocok-pecas"] = Qa(function () { Y(); return true; });
Ta["blocok-docs"] = Qa(function () { Sa("documentos"); return true; });
setTimeout(function () { try { var Wa = a.BimShell; if (Wa && Wa._raiz && typeof Wa._sincAbas === "function") Wa._sincAbas(); } catch (Xa) {} }, 0);
return true;
}
function Sa(Ta) {
if (!I()) { m("O módulo Blocok não está liberado nesta conta.", "alerta"); return false; }
aa(); if (Ta) d.aba = Ta;
if (!d.res) V(); else wa();
return true;
}
a.BlocokExecUI = {
registrar: Ra, abrir: Sa, fechar: ba, montar3d: Z, liberado: I, alternar3d: Y, exemplo: Na, referencia: function () { ua(true); },
estado: function () { return { aba: d.aba, fonte: d.fonte, paredes: d.obra ? d.obra.paredes.length : 0, ok: d.res ? d.res.ok : null, erros: d.res ? d.res.erros.length : 0, pendencias: d.res ? d.res.pendencias.length : 0, pecas3d: d.pecas3d, instancias: f ? f.children.reduce(function (Ta, Ua) { return Ta + (Ua.count || 0); }, 0) : 0,
prismas: f ? f.children.filter(function (Ta) { return Ta.isMesh && !Ta.isInstancedMesh; }).length : 0,
topoW1: (function () { var Ta = d.res && d.res.paredes.filter(function (Ua) { return Ua.id === "W1"; })[0]; return Ta ? { altura: Ta.pag.altura, alturaMin: Ta.pag.alturaMin, cintaInclinada: !!(Ta.pag.reforcos.cintas[0] && Ta.pag.reforcos.cintas[0].inclinada) } : null; })(),
erro: d.erro,
ref: d.ref ? { versao: d.obra && d.obra.referencia ? d.obra.referencia.versao : null, bruta: d.ref.area.bruta, liquida: d.ref.area.liquida, brutaComBancada: d.ref.area.brutaComBancada, diasBlocok: d.ref.crono.blocok.total.diasUteis, diasConvencional: d.ref.crono.convencional.total.diasUteis, m2Dia: d.ref.crono.parametros.blocok.m2Dia } : null }; },
_paredesDoModelo: R,
_suspensa: Ka,
_resultado: function () { return d.res; },
desatualizado: function () { return P(); },
_desatualizadoDe: O,
_opDocs: function () { return Ca(); },
_opcoesDaObra: function () { return T(); },
_aberturaObra: function () { return { chave: v(), valor: w() }; },
_baseFab: function (Ta) { F(Ta); }, _ufRef: function () { return A(); }, _parametro: function (Ta, Ua) { return ca(Ta, Ua); },
_opPranchas: function () { return Ha(); }
};
})(typeof window !== "undefined" ? window : this);
