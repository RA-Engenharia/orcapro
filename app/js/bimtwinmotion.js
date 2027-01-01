/*RA:fe4584bb37441fe97135647509225b19:a22ae9e6eca01222be2d028df858f331*/
(function (a) {
"use strict";
var b = "http://127.0.0.1:8892";
var c = 1500;
var d = 3000;
var e = 3;
var f = 150;
var g = 1e-4;
var h = { IFCPIPESEGMENT: 1, IFCPIPEFITTING: 1, IFCVALVE: 1, IFCWASTETERMINAL: 1 };
var i = { IFCWALL: 1, IFCSLAB: 1, IFCCOVERING: 1, IFCCOLUMN: 1 };
var j = { porcelanato_acetinado_claro: 0.45 };
var k = { IFCBEAM: 1, IFCCOLUMN: 1 };
function l() { return String((a && a.OrcaTwURL) || b).replace(/\/+$/, ""); }
function m(_) {
var $ = String((_ || (a && a.location) || {}).hostname || "").toLowerCase();
return $ === "localhost" || $ === "127.0.0.1" || $ === "[::1]" || $ === "::1";
}
function n(_) { for (var $ = _; $; $ = $.parent) if ($.visible === false && !($.userData && $.userData._vgOc)) return false; return true; }
function o(_) { return Array.isArray(_) ? _.map(o) : (_ && _._vgBase ? _._vgBase : _); }
function p(_) {
if (_.revest) return "rev:" + _.revest.peca + ":" + _.revest.face + ":" + (_.revest.camada || "0");
if (_.expressID != null) return String(_.expressID);
if (_.acabPiso) return "piso:" + _.acabPiso;
if (_.p4Pintura) return "pint:" + _.p4Pintura + ":" + (_.face || "") + ":" + (_.regiao || "") + (_.requadro ? ":requadro" : "");
return null;
}
var q = /(^|-)mob-(sofa|mesa|cadeira|poltrona|cama|criado|tapete|aparador|escrivaninha|banqueta|pufe|puff)|(^|-)lazer-(mesa|espreguic|guarda-sol|cadeira)|(^|-)pais-/;
function r(_) { return _ && _.famSolido ? String(_.famSolido).split(":")[0] : ""; }
function s(_, $, aa) {
if (h[$.tipo]) return null;
if (q.test(r($))) return null;
if (k[$.tipo] && aa) return null;
if ($.linhaDivisa) return null;
if ($.tipo === "IFCLIGHTFIXTURE") return "luz";
if ($.tipo === "IFCDOOR" || $.tipo === "IFCWINDOW") return "abertura";
if ($.acabPiso) return "piso";
if ($.p4Pintura) return "pintura";
if ($.revest) return "revestimento";
return "fixo";
}
function t(_, $) {
var aa = _.color ? _.color.getHexString() : "000000";
return ($ ? $.replace(/[^A-Za-z0-9_-]+/g, "_") + "__" : (_.name ? _.name.replace(/[^A-Za-z0-9_]+/g, "_") + "_" : "")) + aa +
(_.opacity < 0.99 ? "_t" + Math.round(_.opacity * 100) : "") + (_.transmission > 0 ? "_vidro" : "");
}
var u = /coz-ilha/;
function v(_, $, aa) {
var ba = $.index ? $.toNonIndexed() : $.clone(), ca = ba.attributes.position, da = [];
for (var ea = 0; ea < ca.count; ea += 3) { var fa = (ca.getZ(ea) + ca.getZ(ea + 1) + ca.getZ(ea + 2)) / 3; if (fa <= aa) da.push(ea); }
if (!da.length) return null;
var ga = new _.BufferGeometry();
Object.keys(ba.attributes).forEach(function (ha) {
var ia = ba.attributes[ha], ja = ia.itemSize, ka = new ia.array.constructor(da.length * 3 * ja), la = 0;
da.forEach(function (ma) { for (var na = 0; na < 3; na++) for (var oa = 0; oa < ja; oa++) ka[la++] = ia.array[(ma + na) * ja + oa]; });
ga.setAttribute(ha, new _.BufferAttribute(ka, ja, ia.normalized));
});
return ga;
}
function w(_) {
if (!_ || typeof _ !== "object") return null;
var $ = [];
(Array.isArray(_.materiais) ? _.materiais : []).forEach(function (ba) {
if (!ba || !ba.id || !ba.nome) return;
var ca; try { ca = new RegExp(ba.id); } catch (da) { return; }
$.push({ re: ca, ifc: ba.ifc || null, nome: String(ba.nome), cor: ba.cor ? parseInt(String(ba.cor).replace("#", ""), 16) : null, metal: ba.metal, rug: ba.rug });
});
var aa = _.trocas && typeof _.trocas === "object" ? _.trocas : null;
return ($.length || (aa && Object.keys(aa).length)) ? { trocas: aa, materiais: $ } : null;
}
function x(_, $, aa) {
if (!_) return null;
for (var ba = 0; ba < _.materiais.length; ba++) { var ca = _.materiais[ba]; if (ca.re.test($) && (!ca.ifc || ca.ifc === aa)) return ca; }
return null;
}
function y(_, $, aa) {
var ba = new _.Matrix4().fromArray(aa), ca = new _.Vector3(), da = new _.Quaternion(), ea = new _.Vector3(), fa = function (la) { return Math.round(la * 1e5) / 1e5; };
ba.decompose(ca, da, ea);
if (Math.abs(ea.x - 1) + Math.abs(ea.y - 1) + Math.abs(ea.z - 1) > 1e-3) return null;
if (da.w < 0) da.set(-da.x, -da.y, -da.z, -da.w);
var ga = Math.sqrt(da.x * da.x + da.y * da.y + da.z * da.z), ha = 2 * Math.atan2(ga, da.w);
if (ha < 1e-3) return ca.length() < 1e-3 ? null : { mov: "corre", vetor: [fa(ca.x), fa(ca.y), fa(ca.z)] };
var ia = new _.Vector3(da.x / ga, da.y / ga, da.z / ga);
if (Math.PI - ha < 0.02) { var ja = new _.Quaternion().setFromRotationMatrix(new _.Matrix4().fromArray($)); if (ja.w < 0) ja.set(-ja.x, -ja.y, -ja.z, -ja.w); if (ja.x * ia.x + ja.y * ia.y + ja.z * ia.z < 0) ia.negate(); }
if (Math.abs(ca.dot(ia)) > 1e-3) return null;
var ka = ca.clone().multiplyScalar(0.5).add(ia.clone().cross(ca).multiplyScalar(0.5 / Math.tan(ha / 2)));
return { mov: "giro", pivo: [ka.x, ka.y, ka.z], eixo: [fa(ia.x), fa(ia.y), fa(ia.z)], graus: fa(ha * 180 / Math.PI) };
}
function z(_, $) {
var aa = {}, ba = 0;
($ || []).forEach(function (ca) {
var da = y(_, ca.meio, ca.fim); if (!da || !ca.malhas.length) return;
var ea = { chave: "PORTA|" + ca.id + "|" + ca.parte, nome: ca.nome || "", id: String(ca.id), mov: da }; ba++;
ca.malhas.forEach(function (fa) { aa[fa.uuid] = { folha: ea, fechada: fa.fechada }; });
});
return { de: aa, total: ba };
}
function A(_, $, aa, ba, ca, da) {
$.updateMatrixWorld(true);
var ea = w(aa);
var fa = new _.Scene(), ga = {}, ha = {}, ia = new Map(), ja = 0, ka = 0;
function la(ta, ua, va) {
var wa = ta.uuid + (ua ? "|" + ua : "") + (va ? "|t" + va.join() : "");
if (ia.has(wa)) return ia.get(wa);
var xa = ta.clone();
["normalMap", "roughnessMap", "metalnessMap", "aoMap", "bumpMap", "emissiveMap", "lightMap", "displacementMap", "clearcoatMap", "clearcoatNormalMap", "clearcoatRoughnessMap", "transmissionMap", "thicknessMap"].forEach(function (Ba) {
if (!xa[Ba]) return;
if (Ba === "normalMap" && ca && ca.normal) return;
if (Ba === "roughnessMap" && ca && ca.rugosidade) return;
xa[Ba] = null;
});
var ya = ta.userData || {}, za = j[(ya.tex && ya.tex.slug) || ""];
if (za != null) xa.roughnessMap = null;
if (ta.roughnessMap && !xa.roughnessMap && xa.roughness === 1) xa.roughness = za != null ? za : (ya._fis && ya._fis.r >= 0 && ya._fis.r < 1 ? ya._fis.r : 0.85);
if (xa.roughnessMap) xa.metalnessMap = xa.roughnessMap;
if (va) { xa.vertexColors = false; if (xa.color) { xa.color.r *= va[0]; xa.color.g *= va[1]; xa.color.b *= va[2]; } }
[xa.color, xa.emissive].forEach(function (Ba) { if (Ba && Ba.isColor) { var Ca = !isFinite(Ba.r) || !isFinite(Ba.g) || !isFinite(Ba.b), Da = Ba === xa.color ? 0.8 : 0; if (Ca) Ba.setRGB(Da, Da, Da); Ba.r = Math.min(1, Math.max(0, Ba.r)); Ba.g = Math.min(1, Math.max(0, Ba.g)); Ba.b = Math.min(1, Math.max(0, Ba.b)); } });
if ("attenuationDistance" in xa && !isFinite(xa.attenuationDistance)) xa.attenuationDistance = 1e6;
if (ea && ea.trocas && xa.color) { var Aa = xa.color.getHexString(); if (ea.trocas[Aa]) xa.color.set("#" + ea.trocas[Aa]); }
xa.name = t(xa, ua); ia.set(wa, xa); return xa;
}
var ma = {};
$.traverse(function (ta) {
if (!ta.isMesh || !ta.geometry || !n(ta)) return;
var ua = ta.userData || {}; if (ua.expressID == null || !u.test(String(ua.famSolido || ""))) return;
ta.geometry.computeBoundingBox(); var va = ta.geometry.boundingBox; if (va.min.y < 0.8) return;
var wa = String(ua.expressID); ma[wa] = Math.max(ma[wa] == null ? -1e9 : ma[wa], va.max.z - 0.2);
});
var na = [], oa = function (ta) { ta.geometry.computeBoundingBox(); return ta.geometry.boundingBox.clone().applyMatrix4(ta.matrixWorld); };
$.traverse(function (ta) { if (ta.isMesh && ta.geometry && n(ta) && ta.userData && ta.userData.tipo === "IFCWALL" && !ta.isInstancedMesh) na.push(oa(ta).expandByScalar(0.02)); });
function pa(ta) {
if (ta.isInstancedMesh) return false;
var ua = oa(ta);
for (var va = 0; va < na.length; va++) if (na[va].containsBox(ua)) return true;
return false;
}
var qa = {};
$.traverse(function (ta) { if (ta.isMesh && ta.userData && ta.userData.acabPiso && n(ta) && !Array.isArray(ta.material)) qa[String(ta.userData.acabPiso)] = o(ta.userData._p10orig || ta.material); });
$.traverse(function (ta) {
if (!ta.isMesh || !ta.geometry || !n(ta)) return;
var ua = da ? da.de[ta.uuid] : null; if (da && !!ua !== (da.modo === "so")) return;
var va = ta.userData || {}, wa = p(va); if (!wa) return;
var xa = s(wa, va, k[va.tipo] ? pa(ta) : false); if (!xa) return;
var ya = ta.geometry;
if (ma[wa] != null && u.test(r(va))) {
var za = ma[wa]; ya.computeBoundingBox();
if (ya.boundingBox.min.z > za) return;
if (ya.boundingBox.max.z > za) { ya = v(_, ya, za); if (!ya) return; }
}
var Aa = ua ? ua.folha.chave : wa, Ba = ha[Aa];
if (!Ba) {
Ba = new _.Group(); Ba.name = Aa;
Ba.userData = { ra_id: wa, ra_cat: xa, ra_tipo: va.tipo || "" };
if (ua) {
var Ca = ua.folha.mov; Ba.userData.ra_porta = { id: ua.folha.id, nome: ua.folha.nome, mov: Ca.mov, pivo: Ca.pivo || null, eixo: Ca.eixo || null, graus: Ca.graus || 0, vetor: Ca.vetor || null };
if (Ca.pivo) Ba.position.fromArray(Ca.pivo);
}
fa.add(Ba); ha[Aa] = Ba; ka++;
}
var Da = [];
if (ta.isInstancedMesh) {
var Ea = new _.Matrix4();
for (var Fa = 0; Fa < ta.count; Fa++) { ta.getMatrixAt(Fa, Ea); Da.push(new _.Matrix4().multiplyMatrices(ta.matrixWorld, Ea)); }
} else Da.push(ua ? new _.Matrix4().makeTranslation(-Ba.position.x, -Ba.position.y, -Ba.position.z).multiply(new _.Matrix4().fromArray(ua.fechada)) : ta.matrixWorld.clone());
var Ga = o(va._p10orig || ta.material); if (!Ga) return;
if (/(^|-)mob-rack-tv/.test(r(va)) && [].concat(Ga).some(function (Ua) { return Ua && Ua.color && Ua.color.getHexString() === "0b0c0e"; })) return;
var Ha = (xa === "piso" || xa === "pintura" || i[va.tipo]) ? wa : null;
if (xa === "revestimento") Ha = "rev:" + (va.revest.item || va.revest.material) + (va.revest.papel === "fundo" ? ":junta" : "");
if (va.rodapePiso != null) { Ha = "piso:" + va.rodapePiso; if (qa[String(va.rodapePiso)]) Ga = qa[String(va.rodapePiso)]; }
var Ia = x(ea, wa, va.tipo); if (Ia) Ha = Ia.nome;
var Ja = a.UnrealExport, Ka = ya.attributes.color;
if (Ka && Ka.itemSize >= 3 && Ja && Ja.tonsDe && !Ia && !Array.isArray(Ga) && Ga.vertexColors) {
var La = ya.index ? ya.index.array : null, Ma = new Float32Array(Ka.count * 3), Na; if (!La) { La = new Uint32Array(Ka.count); for (Na = 0; Na < La.length; Na++) La[Na] = Na; }
for (Na = 0; Na < Ka.count; Na++) { Ma[Na * 3] = Ka.getX(Na); Ma[Na * 3 + 1] = Ka.getY(Na); Ma[Na * 3 + 2] = Ka.getZ(Na); }
var Oa = Ja.tonsDe(La, Ma), Pa = new _.BufferGeometry(), Qa = new Uint32Array(Oa.reduce(function (Ua, Va) { return Ua + Va.idx.length; }, 0)), Ra = 0;
Object.keys(ya.attributes).forEach(function (Ua) { if (Ua !== "color") Pa.setAttribute(Ua, ya.attributes[Ua]); });
Oa.forEach(function (Ua, Va) { Qa.set(Ua.idx, Ra); Pa.addGroup(Ra, Ua.idx.length, Va); Ra += Ua.idx.length; });
Pa.setIndex(new _.BufferAttribute(Qa, 1)); ya = Pa;
Ga = Oa.map(function (Ua) { return { base: Ga, cor: Ua.cor }; });
var Sa = Ga.map(function (Ua) { return la(Ua.base, Ha, Ua.cor); });
}
var Ta = Sa || (Array.isArray(Ga) ? Ga.map(function (Ua, Va) { return la(Ua, Ha ? Ha + (Va ? "_" + Va : "") : null); }) : la(Ga, Ha)); Sa = null;
if (Ia) [].concat(Ta).forEach(function (Ua) {
if (Ia.cor != null && Ua.color) Ua.color.setHex(Ia.cor);
Ua.name = Ia.nome;
if (Ia.metal != null && "metalness" in Ua) Ua.metalness = Ia.metal;
if (Ia.rug != null && "roughness" in Ua) Ua.roughness = Ia.rug;
});
Da.forEach(function (Ua) {
var Va = new _.Mesh(ya, Ta);
Ua.decompose(Va.position, Va.quaternion, Va.scale);
Va.name = wa + "|" + (va.parte || "") + "|" + (va.famSolido ? String(va.famSolido) : "") + "|" + (ga[Aa] = (ga[Aa] || 0) + 1); ja++;
Va.userData = { ra_id: wa, ra_parte: va.parte || "", ra_solido: va.famSolido ? String(va.famSolido) : "", ra_parteDe: va.parteDe || "" };
Ba.add(Va);
});
});
var ra = 0;
(ba || []).forEach(function (ta) {
if (!ta || !ta.posicao || !(ta.fluxo > 0)) return;
var ua = a.UnrealExport, va = new _.Object3D(); va.name = "LUZ|" + ta.id; va.position.set(ta.posicao[0], ta.posicao[1], ta.posicao[2]);
va.userData = { ra_luz: { pos: [ta.posicao[0], ta.posicao[1], ta.posicao[2]], id: String(ta.id), nome: ta.nome || "", circuito: ta.comando || ta.circuito || "", tipo: ta.tipo === "painel" || ta.tipo === "spot" ? ta.tipo : "ponto", lm: ta.fluxo, k: ta.K, dir: ua && ua.direcaoLuz ? ua.direcaoLuz(ta) : [0, -1, 0],
facho: ta.angulo, largura: ta.largura, profundidade: ta.profundidade, circular: !!ta.circular, giro: ta.rotY || 0 } };
fa.add(va); ra++;
});
var sa = 0; ia.forEach(function (ta) { if (ta.map) sa++; });
return { cena: fa, grupos: ka, malhas: ja, materiais: ia.size, luzes: ra, texturas: sa, ids: Object.keys(ha) };
}
function B(_, $) {
if (!_ || !_.ids.length || !$.ids.length) return "";
var aa = {}, ba = 0; _.ids.forEach(function (ca) { aa[ca] = 1; }); $.ids.forEach(function (ca) { if (aa[ca]) ba++; });
if (ba / $.ids.length < 0.7) return "";
if ($.ids.length < _.ids.length * 0.6) return "a vista mostra " + $.ids.length + " de " + _.ids.length + " peças";
if ($.texturas < _.texturas * 0.7) return "a vista está sem as texturas do estilo realista";
return "";
}
var C = typeof WeakMap === "function" ? new WeakMap() : null;
function D(_) {
return !!_ && ((typeof HTMLImageElement !== "undefined" && _ instanceof HTMLImageElement && _.complete && _.naturalWidth > 0) || (typeof ImageBitmap !== "undefined" && _ instanceof ImageBitmap && _.width > 0));
}
function E(_) {
var $ = _.processImage;
_.processImage = function (aa, ba, ca, da) {
var ea = this, fa = da || "image/png", ga = ea.options.maxTextureSize;
if (!C || ea.options.binary !== true || typeof document === "undefined" || !D(aa)) return $.call(ea, aa, ba, ca, da);
if (!ea.cache.images.has(aa)) ea.cache.images.set(aa, {});
var ha = ea.cache.images.get(aa), ia = fa + ":flipY/" + String(ca);
if (ha[ia] !== undefined) return ha[ia];
var ja = C.get(aa), ka = ia + "|" + ga + "|" + (aa.currentSrc || aa.src || ""); if (!ja) { ja = {}; C.set(aa, ja); }
if (!ja[ka]) {
ja[ka] = new Promise(function (ma, na) {
var oa = document.createElement("canvas"); oa.width = Math.min(aa.width, ga); oa.height = Math.min(aa.height, ga);
var pa = oa.getContext("2d"); if (ca === true) { pa.translate(0, oa.height); pa.scale(1, -1); }
pa.drawImage(aa, 0, 0, oa.width, oa.height);
oa.toBlob(function (qa) { if (qa) ma(qa); else na(new Error("não consegui converter uma textura")); }, fa);
});
ja[ka]["catch"](function () { delete ja[ka]; });
}
if (!ea.json.images) ea.json.images = [];
var la = { mimeType: fa };
ea.pending.push(ja[ka].then(function (ma) { return ea.processBufferViewImage(ma); }).then(function (ma) { la.bufferView = ma; }));
return (ha[ia] = ea.json.images.push(la) - 1);
};
return {};
}
function F(_, $, aa, ba, ca) {
var da = A(_, aa, ba, ca && ca.luzes, ca && ca.mapas, ca && ca.portas);
if (ca && ca.aceita && !ca.aceita(da)) return Promise.resolve(null);
return new Promise(function (ea, fa) {
var ga = new $(); if (ga.register) ga.register(E);
ga.parse(da.cena, function (ha) { ea({ buffer: ha, grupos: da.grupos, malhas: da.malhas, materiais: da.materiais, luzes: da.luzes, texturas: da.texturas, ids: da.ids }); }, fa,
{ binary: true, onlyVisible: true, maxTextureSize: 2048 });
});
}
function G(_) {
var $ = _.userData; if (!$ || !$._solta || !$._matFechada) return "";
return "|p" + _.matrix.elements.map(function (aa) { return Math.round(aa * 1000); }).join(",");
}
function H(_) {
var $ = 5381, aa = [];
_.cena.children.forEach(function (ca) {
aa.push(ca.name, JSON.stringify(ca.userData), ca.position.toArray().map(function (da) { return Math.round(da * 1000); }).join());
ca.children.forEach(function (da) {
da.updateMatrix(); da.geometry.computeBoundingBox(); var ea = da.geometry.boundingBox;
aa.push([].concat(da.material).map(function (fa) { return fa.name + (fa.map && fa.map.image ? "+" + (fa.map.image.src || "") : ""); }).join(), da.geometry.attributes.position.count,
da.matrix.elements.concat(ea.min.toArray(), ea.max.toArray()).map(function (fa) { return Math.round(fa * 1000) || 0; }).join());
});
});
aa = aa.join("|"); for (var ba = 0; ba < aa.length; ba++) $ = (($ << 5) + $ + aa.charCodeAt(ba)) | 0;
return ($ >>> 0).toString(16);
}
function I(_, $) {
var aa = 0, ba = 5381;
_.traverse(function (ca) {
if (!ca.isMesh || !ca.geometry) return;
var da = ca.userData || {}, ea = p(da); if (!ea || !n(ca)) return;
var fa = o(da._p10orig || ca.material), ga = Array.isArray(fa) ? fa.map(function (ja) { return ja && ja.uuid; }).join(",") : (fa && fa.uuid), ha = ea + "|" + ga + "|" + (ca.isInstancedMesh ? ca.count : 1) + ($ && $[ca.uuid] ? "" : G(ca));
aa++; for (var ia = 0; ia < ha.length; ia++) ba = ((ba << 5) + ba + ha.charCodeAt(ia)) | 0;
});
return aa + ":" + ba;
}
function J(_, $, aa, ba) {
if (!$ || !$.isPerspectiveCamera) return null;
$.updateMatrixWorld(true);
var ca = new _.Vector3().setFromMatrixPosition($.matrixWorld);
var da = new _.Vector3(); $.getWorldDirection(da);
var ea = aa ? ca.distanceTo(aa) : 10;
if (!(ea > 0.5)) ea = 10;
var fa = ca.clone().add(da.multiplyScalar(ea));
var ga = new _.Vector3(0, 1, 0).applyQuaternion($.quaternion);
var ha = ba && ba.clientHeight > 0 ? ba.clientWidth / ba.clientHeight : ($.aspect || 16 / 9);
var ia = function (ja) { return Math.round(ja * 10000) / 10000; };
return { pos: [ia(ca.x), ia(ca.y), ia(ca.z)], alvo: [ia(fa.x), ia(fa.y), ia(fa.z)], up: [ia(ga.x), ia(ga.y), ia(ga.z)], fov: ia($.fov), aspecto: ia(ha) };
}
function K(_, $) {
if (!_ || !$) return true;
var aa = ["pos", "alvo", "up"];
for (var ba = 0; ba < aa.length; ba++) for (var ca = 0; ca < 3; ca++) if (Math.abs(_[aa[ba]][ca] - $[aa[ba]][ca]) > g) return true;
return Math.abs(_.fov - $.fov) > g || Math.abs(_.aspecto - $.aspecto) > g;
}
var L = ".rv-tw{display:inline-flex;align-items:center;gap:6px;margin-left:6px;padding-left:6px;border-left:1px solid rgba(128,128,128,.35)}" +
".rv-tw button{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:5px;padding:3px 6px;background:transparent;color:inherit;font:600 11px var(--fonte,system-ui),sans-serif;cursor:pointer}" +
".rv-tw button:hover{background:rgba(128,128,128,.22)}.rv-tw button[aria-pressed=true]{background:var(--aco,#2d6a9c);color:var(--sobre-aco,#fff)}.rv-tw button:focus-visible{outline:2px solid var(--aco,#2d6a9c);outline-offset:1px}" +
".rv-tw [data-tw=status]{font:500 11px var(--fonte,system-ui),sans-serif;opacity:.85;white-space:nowrap}.rv-tw [data-tw=status][data-ok=sim]{color:#2e9e5b;opacity:1}";
var M = [], N = null;
function O() {
if (typeof document === "undefined" || document.getElementById("rv-tw-css")) return;
var _ = document.createElement("style"); _.id = "rv-tw-css"; _.textContent = L; document.head.appendChild(_);
}
function P(_, $) {
if (!m()) return null;
O();
var aa = _("span", "rv-tw"); aa.setAttribute("data-rv-tw", "1");
var ba = _("button", null, ""); ba.type = "button"; ba.setAttribute("data-tw", "botao");
ba.innerHTML = $("ciclo", 14) + "<span>Twinmotion</span>";
ba.title = "Sincronizar com Twinmotion: a câmera do Twinmotion acompanha o 3D e o modelo atualiza lá a cada edição, sem salvar. Precisa do programa OrçaPRO Direct Link aberto.";
ba.setAttribute("aria-label", "Sincronizar com Twinmotion"); ba.setAttribute("aria-pressed", "false");
ba.onclick = function () { if (N) N.alternar(); else W("O 3D ainda não está pronto para sincronizar. Abra um projeto e tente de novo."); };
var ca = _("span", null, ""); ca.setAttribute("data-tw", "status"); ca.hidden = true;
aa.appendChild(ba); aa.appendChild(ca);
M.push(aa);
X();
return aa;
}
var Q = "orcapro:twvivo";
function R(_) {
var $ = ""; try { $ = a.Licenca.chave(); } catch (aa) {}
if (!$ || typeof fetch !== "function" || !m()) return Promise.resolve(false);
return fetch("/__directlink/" + _, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: $ }) })
.then(function (aa) { return aa.json(); }).then(function (aa) { return !!(aa && aa.liberado); })["catch"](function () { return false; });
}
function S() {
return R("status").then(function (_) { try { if (_) localStorage.setItem(Q, "1"); else localStorage.removeItem(Q); } catch ($) {} return _; });
}
function T() { try { return m() && localStorage.getItem(Q) === "1"; } catch (_) { return false; } }
function U(_) {
var $ = a.BimRibbon; if (!$ || !_) return false;
if (!T()) {
S().then(function (aa) { if (aa && U(_)) { try { a.BimCmd.registrar("twvivo", _.twvivo); a.BimShell.pintarFita(); } catch (ba) {} } });
return false;
}
$.acrescentar("vista", "Vista", "Apresentação", [{ id: "twvivo", rotulo: "Twinmotion\nao vivo", icone: "ciclo", grande: true,
dica: "Abre o Direct Link e liga o envio ao vivo: modelo, cores, texturas, luzes e câmera acompanham o que você faz aqui. Clique de novo para desligar." }]);
_.twvivo = function () {
if (!N) { W("Abra um projeto no 3D e tente de novo."); return true; }
N.alternar().then(function (aa) { if (aa) V("Twinmotion ao vivo ligado, em segundo plano. No Twinmotion, escolha a fonte OrcaPRO 3D no Direct Link. Para desligar, clique no botão de novo."); });
return true;
};
return true;
}
function V(_) { try { a.UI.toast(_, "ok"); } catch ($) {} }
if (typeof document !== "undefined" && typeof setTimeout === "function") setTimeout(S, 1500);
function W(_) {
try { if (a.UI && a.UI.toast) { a.UI.toast(_, "erro"); return; } } catch ($) {}
try { if (N && N.S._hint) { N.S._hint(_); return; } } catch ($) {}
}
function X() {
var _ = !!(N && N.ligado()), $ = !!(N && N.conectado()), aa = N ? N.dicaStatus() : "";
M = M.filter(function (ba) { if (ba.isConnected) ba._visto = true; return ba.isConnected || !ba._visto; });
M.forEach(function (ba) {
var ca = ba.querySelector('[data-tw="botao"]'), da = ba.querySelector('[data-tw="status"]');
if (ca) ca.setAttribute("aria-pressed", _ ? "true" : "false");
if (da) {
da.hidden = !_; da.setAttribute("data-ok", $ ? "sim" : "nao");
da.textContent = $ && N.segurado() ? "Twinmotion: vista parcial, não enviada" : $ ? "Twinmotion: conectado" : N && N.reabrindo() ? "Twinmotion: reabrindo…" : "Twinmotion: sem conexão"; da.title = aa;
}
});
}
function Y(_, $, aa) {
aa = aa || {};
var ba = aa.win || (typeof window !== "undefined" ? window : null);
if (!ba || !_ || !$) return null;
if (ba.__bimTwDispor) { try { ba.__bimTwDispor(); } catch (eb) {} }
var ca = false, da = false, ea = false, fa = "", ga = null, ha = 0, ia = null, ja = null, ka = false, la = false, ma = 0;
var na = null, oa = 0, pa = null;
var qa = false, ra = 0, sa = null, ta = false, ua = "", va = null, wa = "";
var xa = null, ya = null, za = "", Aa = null, Ba = 0, Ca = null, Da = false, Ea = 0, Fa = false;
var Ga = null, Ha = null, Ia = "", Ja = 0, Ka = 0, La = false, Ma = false;
function Na() { try { return a.BimRender && a.BimRender.luzesDaCena ? a.BimRender.luzesDaCena() : []; } catch (eb) { return []; } }
function Oa() { var eb = ""; try { eb = JSON.stringify(a.BimRender.cfg().luzes || {}); } catch (fb) {} return I(_.scene, va) + eb; }
var Pa = { glb: 0, cam: 0, falhas: 0 };
function Qa(eb, fb) {
var gb = typeof AbortController === "function" ? new AbortController() : null, hb = gb ? setTimeout(function () { gb.abort(); }, fb) : null;
return fetch(eb, { signal: gb ? gb.signal : undefined }).then(function (ib) { if (hb) clearTimeout(hb); return ib; }, function (ib) { if (hb) clearTimeout(hb); throw ib; });
}
function Ra() {
var eb = ra;
return Qa(l() + "/estado?vivo=1", 1500).then(function (fb) { return fb.ok ? fb.json() : Promise.reject(new Error("estado " + fb.status)); }).then(function (fb) {
if (fb && (qa || eb !== ra)) fb.portasSig = ua;
return fb;
});
}
function Sa(eb) {
ea = !!eb && !Da;
ya = (eb && eb.regras) || null; xa = (eb && eb.mapas) || null;
var fb = !!(eb && eb.portas), gb = String((eb && eb.portasSig) || "");
if (fb !== ta || gb !== ua) { var hb = fb !== ta || (wa && gb !== wa); ta = fb; ua = gb; if (hb && ca && na !== null) { wa = ""; if (ka) la = true; else _a(); } }
var ib = ya ? JSON.stringify(ya) : "";
if (ib !== za) { za = ib; if (ca && Aa !== null && ib !== Aa) _a(); }
fa = ea && Ia ? "Não enviei: " + Ia + ". O Twinmotion guarda o último envio. Volte para a vista 3D completa, ou desligue e ligue este botão para mandar só o que está na tela." : ea ? "Fonte \"" + ((eb && eb.fonte) || "OrçaPRO") + "\" publicada. No Twinmotion: Importar › Direct Link e, para a câmera, escolha \"OrçaPRO — Vista 3D\"." : "";
X();
}
function Ta() {
ea = false;
fa = La ? "O Direct Link fechou. Estou abrindo de novo e reenvio o modelo em seguida." : !T() ? "Sem resposta do OrçaPRO Direct Link. Abra o atalho na área de trabalho." :
"Sem resposta do OrçaPRO Direct Link. Desligue e ligue este botão para abrir de novo.";
X();
}
function Ua(eb) {
if (!eb || (eb.name !== "TypeError" && eb.message !== "estado 502")) { Ja = 0; return; }
Ja++; Ma = true;
if (Ja < 2 || La || Ka >= 3 || !T()) return;
La = true; Ka++; Ja = 0; Pa.reabriu = Ka;
var fb = ma;
R("abrir").then(function (gb) {
setTimeout(function () { if (fb === ma) { La = false; Ja = 0; } }, gb ? 20000 : 0);
});
Ta();
}
function Va() {
if (Ga) return Promise.resolve(Ga);
var eb = aa.importar || function () { return import("three/examples/jsm/exporters/GLTFExporter.js"); };
return eb().then(function (fb) { Ga = fb.GLTFExporter; return Ga; });
}
function Wa(eb) {
if (!ta || !_._folhasDePorta) return Promise.resolve(null);
var fb, gb, hb;
try {
fb = z($, _._folhasDePorta());
gb = A($, _.scene, ya, null, xa, { de: fb.de, modo: "so" });
if (!gb.grupos) {
if (!ua && !wa) return Promise.resolve(null);
return fetch(l() + "/portas?sig=&n=0", { method: "POST" }).then(function (kb) { if (kb.ok) { wa = ""; ua = ""; } return null; }, function () { return null; });
}
hb = H(gb);
} catch (kb) { return Promise.resolve(null); }
if (hb === ua || hb === wa) { wa = hb; return Promise.resolve(fb); }
var ib = typeof AbortController === "function" ? new AbortController() : null, jb = null;
return F($, eb, _.scene, ya, { mapas: xa, portas: { de: fb.de, modo: "so" } }).then(function (kb) {
jb = ib ? setTimeout(function () { ib.abort(); }, 60000) : null; qa = true; ra++;
return fetch(l() + "/portas?sig=" + hb + "&n=" + kb.grupos, { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: kb.buffer, signal: ib ? ib.signal : undefined });
}).then(function (kb) {
if (jb) clearTimeout(jb); qa = false; if (!kb.ok) throw new Error("portas " + kb.status);
wa = ua = hb; Pa.portas = (Pa.portas || 0) + 1; return fb;
})["catch"](function () { if (jb) clearTimeout(jb); qa = false; Pa.portasFalhas = (Pa.portasFalhas || 0) + 1; wa = ""; return null; });
}
function Xa() {
if (!ca) return Promise.resolve(false);
if (ka) { la = true; return Promise.resolve(false); }
ka = true; la = false; var eb = ma, fb = null;
return Va().then(function (gb) { if (_._revest && _._revest.pendentes()) _._revest.terminar();
if (ta) { fb = A($, _.scene, ya, null, xa); Ia = B(sa, fb); if (Ia) return null; fb = { ids: fb.ids, texturas: fb.texturas }; }
return Wa(gb).then(function (hb) { va = hb ? hb.de : null; return gb; }); }).then(function (gb) { if (!gb || !ca || eb !== ma) return null; Aa = za; try { na = Oa(); } catch (hb) { na = null; } if (_._revest && _._revest.pendentes()) _._revest.terminar(); return F($, gb, _.scene, ya, { luzes: Na(), mapas: xa, portas: va ? { de: va, modo: "fora" } : null, aceita: function (hb) { Ia = fb ? "" : B(Ha, hb); return !Ia; } }); }).then(function (gb) {
if (!ca || eb !== ma) return false;
if (!gb) { Pa.segurados = (Pa.segurados || 0) + 1; return Ra().then(Sa, Ta).then(function () { return false; }); }
return fetch(l() + "/glb", { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: gb.buffer }).then(function (hb) {
if (!hb.ok) throw new Error("glb " + hb.status);
Pa.glb++; Ba = 0; Da = false; Ha = { ids: gb.ids, texturas: gb.texturas }; sa = fb || Ha;
if (Ca) { clearTimeout(Ca); Ca = null; }
return Ra().then(Sa, Ta).then(function () { return true; });
}).catch(function (hb) { Pa.falhas++; Ya(); return false; });
}).catch(function (gb) { Pa.falhas++; Ta(); return false; }).then(function (gb) {
ka = false;
if (la && ca) Xa();
return gb;
});
}
function Ya() {
Ta();
if (!ca) return;
if (Ba < e) {
Ba++;
if (Ca) clearTimeout(Ca);
Ca = setTimeout(function () { Ca = null; Xa(); }, d);
} else { Da = true; Ea = Date.now(); Fa = false; }
}
function Za() {
if (!ca) return;
var eb = (typeof performance !== "undefined" ? performance.now() : Date.now());
if (eb - oa > 1000) {
oa = eb;
if (!ia && !ka && !Ca && !Da && na !== null) { try { if (Oa() !== na) _a(); } catch (gb) {} }
}
if (eb - ha < f) return;
var fb = J($, _.camera, _.orbit ? _.orbit.target : null, _.renderer && _.renderer.domElement);
if (!fb || !K(fb, ga)) return;
ha = eb; ga = fb;
Pa.cam++;
try { fetch(l() + "/camera", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fb) }).catch(function () {}); } catch (gb) {}
}
_._tickExtra.push(Za);
pa = function () { _a(); };
try { ba.addEventListener("bim:p10-vista", pa); } catch (eb) {}
function _a() {
if (!ca) return;
if (ia) clearTimeout(ia);
ia = setTimeout(function () { ia = null; Xa(); }, c);
}
function $a() {
var eb = ca;
ca = false; ma++; la = false; Ba = 0; Da = false; Aa = null; Ha = null; Ia = ""; sa = null; va = null; wa = ""; ua = ""; ta = false; Ja = 0; Ka = 0; La = false; Ma = false;
if (Ca) { clearTimeout(Ca); Ca = null; }
if (eb) { try { fetch(l() + "/estado?vivo=0").catch(function () {}); } catch (fb) {} }
if (ia) { clearTimeout(ia); ia = null; }
if (ja) { clearInterval(ja); ja = null; }
ga = null; ea = false; X();
}
function ab() {
var eb = a.BIM, fb = null; try { fb = eb && eb.estiloVisual && eb.estiloVisualModo ? eb.estiloVisualModo() : null; } catch (jb) {}
if (!fb || fb.modo === "realista") return Promise.resolve(false);
V("Passando a vista para o estilo Realista, para as texturas irem junto…");
var gb = Date.now() + 20000, hb = -1;
function ib() { try { var jb = eb.estiloVisualEstado().texturas || {}; return [].concat(jb.carregadas || [], jb.erros || []).length; } catch (kb) { return 0; } }
return Promise.resolve(eb.estiloVisual("realista", { naoGravar: true })).then(function jb() {
var kb = ib(); if ((kb === hb && kb > 0) || Date.now() > gb) return true;
if (kb === 0 && Date.now() > gb - 16000) return true;
hb = kb; return new Promise(function (lb) { setTimeout(lb, 700); }).then(jb);
})["catch"](function () { return false; });
}
function bb() {
if (da) return Promise.resolve(false);
da = true;
return Ra()["catch"](function (eb) {
if (!T()) throw eb;
V("Abrindo o Direct Link…");
return R("abrir").then(function (fb) {
if (!fb) throw eb;
var gb = Date.now() + 25000;
return (function hb() { return new Promise(function (ib) { setTimeout(ib, 800); }).then(Ra)["catch"](function (ib) { if (Date.now() > gb) throw ib; return hb(); }); })();
});
}).then(function (eb) { return ab().then(function () { return eb; }); }).then(function (eb) {
if (!_.scene) throw new Error("sem cena");
ca = true; ma++; ga = null; ha = 0; na = null; Sa(eb);
ja = setInterval(function () {
if (!ca) return;
Ra().then(function (fb) {
Ja = 0; La = false;
if (Ma) { Ma = false; Da = true; Fa = true; }
Sa(fb);
if (Da && ca && (Fa || Date.now() - Ea >= 30000)) { Da = false; Fa = false; Ba = 0; Xa(); }
}, function (fb) { if (!ca) return; Fa = true; Ta(); Ua(fb); });
}, 5000);
return Xa().then(function () { Za(); return true; });
}, function () {
W("Abra o OrçaPRO Direct Link (atalho na área de trabalho) e tente de novo. Sem ele, leve o projeto em arquivo: Vista › Apresentação › Twinmotion e Unreal.");
return false;
}).then(function (eb) { da = false; return eb; }, function (eb) { da = false; W("Não consegui sincronizar com o Twinmotion: " + ((eb && eb.message) || eb)); return false; });
}
function cb() { if (ca) { $a(); return Promise.resolve(false); } return bb(); }
function db() { $a(); try { ba.removeEventListener("bim:p10-vista", pa); } catch (eb) {} if (ba.__bimTwDispor === db) ba.__bimTwDispor = null; if (N && N.dispor === db) { N = null; X(); } }
ba.__bimTwDispor = db;
N = {
S: _, alternar: cb, ligar: bb, desligar: $a, dispor: db, aoReconstruir: _a, enviarGlb: Xa,
ligado: function () { return ca; }, conectado: function () { return ea; }, dicaStatus: function () { return fa; }, segurado: function () { return Ia; }, reabrindo: function () { return La; }, diag: Pa
};
return N;
}
var Z = {
URL_PADRAO: b, DEBOUNCE_GLB: c, INTERVALO_CAM: f,
ehLocal: m, baseUrl: l, idDe: p, categoria: s, nomeMaterial: t,
movimentoDe: y, indicePortas: z, assinaturaPortas: H, montarCena: A, parcial: B, exportarGLB: F, cameraPayload: J, cameraMudou: K,
registrar: U, liberado: T, conferirLiberado: S, instalar: Y, botaoBarra: P, assinatura: I, prepararRegras: w, cortarZ: v, RETRY_GLB: d, TENTATIVAS_GLB: e,
aoReconstruir: function () { if (N) N.aoReconstruir(); },
atual: function () { return N; }
};
a.BimTwinmotion = Z;
if (typeof module !== "undefined" && module.exports) module.exports = Z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
