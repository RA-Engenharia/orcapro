/*RA:feec46fe5bd50f92593c6a67e47fa6fa:2acc690413da4a2f1a8c197a71606953*/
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
function m($) {
var aa = String(($ || (a && a.location) || {}).hostname || "").toLowerCase();
return aa === "localhost" || aa === "127.0.0.1" || aa === "[::1]" || aa === "::1";
}
function n($) { for (var aa = $; aa; aa = aa.parent) if (aa.visible === false && !(aa.userData && aa.userData._vgOc)) return false; return true; }
function o($) { return Array.isArray($) ? $.map(o) : ($ && $._vgBase ? $._vgBase : $); }
function p($) {
if ($.revest) return "rev:" + $.revest.peca + ":" + $.revest.face + ":" + ($.revest.camada || "0");
if ($.expressID != null) return String($.expressID);
if ($.acabPiso) return "piso:" + $.acabPiso;
if ($.p4Pintura) return "pint:" + $.p4Pintura + ":" + ($.face || "") + ":" + ($.regiao || "") + ($.requadro ? ":requadro" : "");
return null;
}
var q = /(^|-)pais-/;
function r($) { return $ && $.famSolido ? String($.famSolido).split(":")[0] : ""; }
function s($) { return !!($ && $.planta) || q.test(r($)); }
function t($, aa, ba) {
if (h[aa.tipo]) return null;
if (s(aa)) return null;
if (k[aa.tipo] && ba) return null;
if (aa.linhaDivisa) return null;
if (aa.tipo === "IFCLIGHTFIXTURE") return "luz";
if (aa.tipo === "IFCDOOR" || aa.tipo === "IFCWINDOW") return "abertura";
if (aa.acabPiso) return "piso";
if (aa.p4Pintura) return "pintura";
if (aa.revest) return "revestimento";
return "fixo";
}
function u($, aa) {
var ba = $.color ? $.color.getHexString() : "000000";
return (aa ? aa.replace(/[^A-Za-z0-9_-]+/g, "_") + "__" : ($.name ? $.name.replace(/[^A-Za-z0-9_]+/g, "_") + "_" : "")) + ba +
($.opacity < 0.99 ? "_t" + Math.round($.opacity * 100) : "") + ($.transmission > 0 ? "_vidro" : "");
}
var v = /coz-ilha/;
function w($, aa, ba) {
var ca = aa.index ? aa.toNonIndexed() : aa.clone(), da = ca.attributes.position, ea = [];
for (var fa = 0; fa < da.count; fa += 3) { var ga = (da.getZ(fa) + da.getZ(fa + 1) + da.getZ(fa + 2)) / 3; if (ga <= ba) ea.push(fa); }
if (!ea.length) return null;
var ha = new $.BufferGeometry();
Object.keys(ca.attributes).forEach(function (ia) {
var ja = ca.attributes[ia], ka = ja.itemSize, la = new ja.array.constructor(ea.length * 3 * ka), ma = 0;
ea.forEach(function (na) { for (var oa = 0; oa < 3; oa++) for (var pa = 0; pa < ka; pa++) la[ma++] = ja.array[(na + oa) * ka + pa]; });
ha.setAttribute(ia, new $.BufferAttribute(la, ka, ja.normalized));
});
return ha;
}
function x($) {
if (!$ || typeof $ !== "object") return null;
var aa = [];
(Array.isArray($.materiais) ? $.materiais : []).forEach(function (ca) {
if (!ca || !ca.id || !ca.nome) return;
var da; try { da = new RegExp(ca.id); } catch (ea) { return; }
aa.push({ re: da, ifc: ca.ifc || null, nome: String(ca.nome), cor: ca.cor ? parseInt(String(ca.cor).replace("#", ""), 16) : null, metal: ca.metal, rug: ca.rug });
});
var ba = $.trocas && typeof $.trocas === "object" ? $.trocas : null;
return (aa.length || (ba && Object.keys(ba).length)) ? { trocas: ba, materiais: aa } : null;
}
function y($, aa, ba) {
if (!$) return null;
for (var ca = 0; ca < $.materiais.length; ca++) { var da = $.materiais[ca]; if (da.re.test(aa) && (!da.ifc || da.ifc === ba)) return da; }
return null;
}
function z($, aa, ba) {
var ca = new $.Matrix4().fromArray(ba), da = new $.Vector3(), ea = new $.Quaternion(), fa = new $.Vector3(), ga = function (ma) { return Math.round(ma * 1e5) / 1e5; };
ca.decompose(da, ea, fa);
if (Math.abs(fa.x - 1) + Math.abs(fa.y - 1) + Math.abs(fa.z - 1) > 1e-3) return null;
if (ea.w < 0) ea.set(-ea.x, -ea.y, -ea.z, -ea.w);
var ha = Math.sqrt(ea.x * ea.x + ea.y * ea.y + ea.z * ea.z), ia = 2 * Math.atan2(ha, ea.w);
if (ia < 1e-3) return da.length() < 1e-3 ? null : { mov: "corre", vetor: [ga(da.x), ga(da.y), ga(da.z)] };
var ja = new $.Vector3(ea.x / ha, ea.y / ha, ea.z / ha);
if (Math.PI - ia < 0.02) { var ka = new $.Quaternion().setFromRotationMatrix(new $.Matrix4().fromArray(aa)); if (ka.w < 0) ka.set(-ka.x, -ka.y, -ka.z, -ka.w); if (ka.x * ja.x + ka.y * ja.y + ka.z * ja.z < 0) ja.negate(); }
if (Math.abs(da.dot(ja)) > 1e-3) return null;
var la = da.clone().multiplyScalar(0.5).add(ja.clone().cross(da).multiplyScalar(0.5 / Math.tan(ia / 2)));
return { mov: "giro", pivo: [la.x, la.y, la.z], eixo: [ga(ja.x), ga(ja.y), ga(ja.z)], graus: ga(ia * 180 / Math.PI) };
}
function A($, aa) {
var ba = {}, ca = 0;
(aa || []).forEach(function (da) {
var ea = z($, da.meio, da.fim); if (!ea || !da.malhas.length) return;
var fa = { chave: "PORTA|" + da.id + "|" + da.parte, nome: da.nome || "", id: String(da.id), janela: !!da.janela, mov: ea }; ca++;
da.malhas.forEach(function (ga) { ba[ga.uuid] = { folha: fa, fechada: ga.fechada }; });
});
return { de: ba, total: ca };
}
function B($, aa, ba, ca, da, ea) {
aa.updateMatrixWorld(true);
var fa = x(ba);
var ga = new $.Scene(), ha = {}, ia = {}, ja = new Map(), ka = 0, la = 0;
function ma(ua, va, wa) {
var xa = ua.uuid + (va ? "|" + va : "") + (wa ? "|t" + wa.join() : "");
if (ja.has(xa)) return ja.get(xa);
var ya = ua.clone();
["normalMap", "roughnessMap", "metalnessMap", "aoMap", "bumpMap", "emissiveMap", "lightMap", "displacementMap", "clearcoatMap", "clearcoatNormalMap", "clearcoatRoughnessMap", "transmissionMap", "thicknessMap"].forEach(function (Ca) {
if (!ya[Ca]) return;
if (Ca === "normalMap" && da && da.normal) return;
if (Ca === "roughnessMap" && da && da.rugosidade) return;
ya[Ca] = null;
});
var za = ua.userData || {}, Aa = j[(za.tex && za.tex.slug) || ""];
if (Aa != null) ya.roughnessMap = null;
if (ua.roughnessMap && !ya.roughnessMap && ya.roughness === 1) ya.roughness = Aa != null ? Aa : (za._fis && za._fis.r >= 0 && za._fis.r < 1 ? za._fis.r : 0.85);
if (ya.roughnessMap) ya.metalnessMap = ya.roughnessMap;
if (wa) { ya.vertexColors = false; if (ya.color) { ya.color.r *= wa[0]; ya.color.g *= wa[1]; ya.color.b *= wa[2]; } }
[ya.color, ya.emissive].forEach(function (Ca) { if (Ca && Ca.isColor) { var Da = !isFinite(Ca.r) || !isFinite(Ca.g) || !isFinite(Ca.b), Ea = Ca === ya.color ? 0.8 : 0; if (Da) Ca.setRGB(Ea, Ea, Ea); Ca.r = Math.min(1, Math.max(0, Ca.r)); Ca.g = Math.min(1, Math.max(0, Ca.g)); Ca.b = Math.min(1, Math.max(0, Ca.b)); } });
if ("attenuationDistance" in ya && !isFinite(ya.attenuationDistance)) ya.attenuationDistance = 1e6;
if (fa && fa.trocas && ya.color) { var Ba = ya.color.getHexString(); if (fa.trocas[Ba]) ya.color.set("#" + fa.trocas[Ba]); }
ya.name = u(ya, va); ja.set(xa, ya); return ya;
}
var na = {};
aa.traverse(function (ua) {
if (!ua.isMesh || !ua.geometry || !n(ua)) return;
var va = ua.userData || {}; if (va.expressID == null || !v.test(String(va.famSolido || ""))) return;
ua.geometry.computeBoundingBox(); var wa = ua.geometry.boundingBox; if (wa.min.y < 0.8) return;
var xa = String(va.expressID); na[xa] = Math.max(na[xa] == null ? -1e9 : na[xa], wa.max.z - 0.2);
});
var oa = [], pa = function (ua) { ua.geometry.computeBoundingBox(); return ua.geometry.boundingBox.clone().applyMatrix4(ua.matrixWorld); };
aa.traverse(function (ua) { if (ua.isMesh && ua.geometry && n(ua) && ua.userData && ua.userData.tipo === "IFCWALL" && !ua.isInstancedMesh) oa.push(pa(ua).expandByScalar(0.02)); });
function qa(ua) {
if (ua.isInstancedMesh) return false;
var va = pa(ua);
for (var wa = 0; wa < oa.length; wa++) if (oa[wa].containsBox(va)) return true;
return false;
}
var ra = {};
aa.traverse(function (ua) { if (ua.isMesh && ua.userData && ua.userData.acabPiso && n(ua) && !Array.isArray(ua.material)) ra[String(ua.userData.acabPiso)] = o(ua.userData._p10orig || ua.material); });
aa.traverse(function (ua) {
if (!ua.isMesh || !ua.geometry || !n(ua)) return;
var va = ea ? ea.de[ua.uuid] : null; if (ea && !!va !== (ea.modo === "so")) return;
var wa = ua.userData || {}, xa = p(wa); if (!xa) return;
var ya = t(xa, wa, k[wa.tipo] ? qa(ua) : false); if (!ya) return;
var za = ua.geometry, Aa = null;
if (da && da.vento && wa.tecidoVento && wa.tecidoVento.intensidade > 0 && a.PanoUI && a.PanoUI.malhaVento) { var Ba = null; try { Ba = a.PanoUI.malhaVento(ua); } catch (Ya) {} if (Ba) { za = Ba; Aa = wa.tecidoVento.intensidade; } }
if (na[xa] != null && v.test(r(wa))) {
var Ca = na[xa]; za.computeBoundingBox();
if (za.boundingBox.min.z > Ca) return;
if (za.boundingBox.max.z > Ca) { za = w($, za, Ca); if (!za) return; }
}
var Da = va ? va.folha.chave : xa, Ea = ia[Da];
if (!Ea) {
Ea = new $.Group(); Ea.name = Da;
Ea.userData = { ra_id: xa, ra_cat: ya, ra_tipo: wa.tipo || "" };
if (va) {
var Fa = va.folha.mov; Ea.userData.ra_porta = { id: va.folha.id, nome: va.folha.nome, mov: Fa.mov, pivo: Fa.pivo || null, eixo: Fa.eixo || null, graus: Fa.graus || 0, vetor: Fa.vetor || null }; if (va.folha.janela) Ea.userData.ra_porta.tipo = "janela";
if (Fa.pivo) Ea.position.fromArray(Fa.pivo);
}
ga.add(Ea); ia[Da] = Ea; la++;
}
var Ga = [];
if (ua.isInstancedMesh) {
var Ha = new $.Matrix4();
for (var Ia = 0; Ia < ua.count; Ia++) { ua.getMatrixAt(Ia, Ha); Ga.push(new $.Matrix4().multiplyMatrices(ua.matrixWorld, Ha)); }
} else Ga.push(va ? new $.Matrix4().makeTranslation(-Ea.position.x, -Ea.position.y, -Ea.position.z).multiply(new $.Matrix4().fromArray(va.fechada)) : ua.matrixWorld.clone());
var Ja = o(wa._p10orig || ua.material); if (!Ja) return;
if (/(^|-)mob-rack-tv/.test(r(wa)) && [].concat(Ja).some(function (Ya) { return Ya && Ya.color && Ya.color.getHexString() === "0b0c0e"; })) return;
var Ka = (ya === "piso" || ya === "pintura" || i[wa.tipo]) ? xa : null;
if (ya === "revestimento") Ka = "rev:" + (wa.revest.item || wa.revest.material) + (wa.revest.papel === "fundo" ? ":junta" : "");
if (wa.rodapePiso != null) { Ka = "piso:" + wa.rodapePiso; if (ra[String(wa.rodapePiso)]) Ja = ra[String(wa.rodapePiso)]; }
var La = Aa ? (([].concat(Ja)[0] || {}).userData || {}).pano : null;
if (Aa) Ka = "vento:" + xa + ":" + (wa.pano || "pano") + (La && La.t ? ":" + La.t : "");
var Ma = Aa ? null : y(fa, xa, wa.tipo); if (Ma) Ka = Ma.nome;
var Na = a.UnrealExport, Oa = za.attributes.color;
if (Oa && Oa.itemSize >= 3 && Na && Na.tonsDe && !Ma && !Array.isArray(Ja) && Ja.vertexColors) {
var Pa = za.index ? za.index.array : null, Qa = new Float32Array(Oa.count * 3), Ra; if (!Pa) { Pa = new Uint32Array(Oa.count); for (Ra = 0; Ra < Pa.length; Ra++) Pa[Ra] = Ra; }
for (Ra = 0; Ra < Oa.count; Ra++) { Qa[Ra * 3] = Oa.getX(Ra); Qa[Ra * 3 + 1] = Oa.getY(Ra); Qa[Ra * 3 + 2] = Oa.getZ(Ra); }
var Sa = Na.tonsDe(Pa, Qa), Ta = new $.BufferGeometry(), Ua = new Uint32Array(Sa.reduce(function (Ya, Za) { return Ya + Za.idx.length; }, 0)), Va = 0;
Object.keys(za.attributes).forEach(function (Ya) { if (Ya !== "color") Ta.setAttribute(Ya, za.attributes[Ya]); });
Sa.forEach(function (Ya, Za) { Ua.set(Ya.idx, Va); Ta.addGroup(Va, Ya.idx.length, Za); Va += Ya.idx.length; });
Ta.setIndex(new $.BufferAttribute(Ua, 1)); za = Ta;
Ja = Sa.map(function (Ya) { return { base: Ja, cor: Ya.cor }; });
var Wa = Ja.map(function (Ya) { return ma(Ya.base, Ka, Ya.cor); });
}
var Xa = Wa || (Array.isArray(Ja) ? Ja.map(function (Ya, Za) { return ma(Ya, Ka ? Ka + (Za ? "_" + Za : "") : null); }) : ma(Ja, Ka)); Wa = null;
if (Aa) [].concat(Xa).forEach(function (Ya) { Ya.side = $.DoubleSide; });
if (Ma) [].concat(Xa).forEach(function (Ya) {
if (Ma.cor != null && Ya.color) Ya.color.setHex(Ma.cor);
Ya.name = Ma.nome;
if (Ma.metal != null && "metalness" in Ya) Ya.metalness = Ma.metal;
if (Ma.rug != null && "roughness" in Ya) Ya.roughness = Ma.rug;
});
Ga.forEach(function (Ya) {
var Za = new $.Mesh(za, Xa);
Ya.decompose(Za.position, Za.quaternion, Za.scale);
Za.name = xa + "|" + (wa.parte || "") + "|" + (wa.famSolido ? String(wa.famSolido) : "") + "|" + (ha[Da] = (ha[Da] || 0) + 1); ka++;
Za.userData = { ra_id: xa, ra_parte: wa.parte || "", ra_solido: wa.famSolido ? String(wa.famSolido) : "", ra_parteDe: wa.parteDe || "" }; if (Aa) Za.userData.ra_vento = { intensidade: Aa, material: [].concat(Xa)[0].name };
Ea.add(Za);
});
});
var sa = 0;
(ca || []).forEach(function (ua) {
if (!ua || !ua.posicao || !(ua.fluxo > 0)) return;
var va = a.UnrealExport, wa = new $.Object3D(); wa.name = "LUZ|" + ua.id; wa.position.set(ua.posicao[0], ua.posicao[1], ua.posicao[2]);
wa.userData = { ra_luz: { pos: [ua.posicao[0], ua.posicao[1], ua.posicao[2]], id: String(ua.id), nome: ua.nome || "", circuito: ua.comando || ua.circuito || "", tipo: ua.tipo === "painel" || ua.tipo === "spot" ? ua.tipo : "ponto", lm: ua.fluxo, k: ua.K, dir: va && va.direcaoLuz ? va.direcaoLuz(ua) : [0, -1, 0],
facho: ua.angulo, largura: ua.largura, profundidade: ua.profundidade, circular: !!ua.circular, giro: ua.rotY || 0 } };
ga.add(wa); sa++;
});
var ta = 0; ja.forEach(function (ua) { if (ua.map) ta++; });
return { cena: ga, grupos: la, malhas: ka, materiais: ja.size, luzes: sa, texturas: ta, ids: Object.keys(ia) };
}
function C($, aa) {
if (!$ || !$.ids.length || !aa.ids.length) return "";
var ba = {}, ca = 0; $.ids.forEach(function (da) { ba[da] = 1; }); aa.ids.forEach(function (da) { if (ba[da]) ca++; });
if (ca / aa.ids.length < 0.7) return "";
if (aa.ids.length < $.ids.length * 0.6) return "a vista mostra " + aa.ids.length + " de " + $.ids.length + " peças";
if (aa.texturas < $.texturas * 0.7) return "a vista está sem as texturas do estilo realista";
return "";
}
var D = typeof WeakMap === "function" ? new WeakMap() : null;
function E($) {
return !!$ && ((typeof HTMLImageElement !== "undefined" && $ instanceof HTMLImageElement && $.complete && $.naturalWidth > 0) || (typeof ImageBitmap !== "undefined" && $ instanceof ImageBitmap && $.width > 0));
}
function F($) {
var aa = $.processImage;
$.processImage = function (ba, ca, da, ea) {
var fa = this, ga = ea || "image/png", ha = fa.options.maxTextureSize;
if (!D || fa.options.binary !== true || typeof document === "undefined" || !E(ba)) return aa.call(fa, ba, ca, da, ea);
if (!fa.cache.images.has(ba)) fa.cache.images.set(ba, {});
var ia = fa.cache.images.get(ba), ja = ga + ":flipY/" + String(da);
if (ia[ja] !== undefined) return ia[ja];
var ka = D.get(ba), la = ja + "|" + ha + "|" + (ba.currentSrc || ba.src || ""); if (!ka) { ka = {}; D.set(ba, ka); }
if (!ka[la]) {
ka[la] = new Promise(function (na, oa) {
var pa = document.createElement("canvas"); pa.width = Math.min(ba.width, ha); pa.height = Math.min(ba.height, ha);
var qa = pa.getContext("2d"); if (da === true) { qa.translate(0, pa.height); qa.scale(1, -1); }
qa.drawImage(ba, 0, 0, pa.width, pa.height);
pa.toBlob(function (ra) { if (ra) na(ra); else oa(new Error("não consegui converter uma textura")); }, ga);
});
ka[la]["catch"](function () { delete ka[la]; });
}
if (!fa.json.images) fa.json.images = [];
var ma = { mimeType: ga };
fa.pending.push(ka[la].then(function (na) { return fa.processBufferViewImage(na); }).then(function (na) { ma.bufferView = na; }));
return (ia[ja] = fa.json.images.push(ma) - 1);
};
return {};
}
function G($, aa, ba, ca, da) {
if (a.PanoMat && a.PanoMat.garantir) a.PanoMat.garantir();
var ea = B($, ba, ca, da && da.luzes, da && da.mapas, da && da.portas);
if (da && da.aceita && !da.aceita(ea)) return Promise.resolve(null);
return new Promise(function (fa, ga) {
var ha = new aa(); if (ha.register) ha.register(F);
ha.parse(ea.cena, function (ia) { fa({ buffer: ia, grupos: ea.grupos, malhas: ea.malhas, materiais: ea.materiais, luzes: ea.luzes, texturas: ea.texturas, ids: ea.ids }); }, ga,
{ binary: true, onlyVisible: true, maxTextureSize: 2048 });
});
}
function H($) {
var aa = $.userData; if (!aa || !aa._solta || !aa._matFechada) return "";
return "|p" + $.matrix.elements.map(function (ba) { return Math.round(ba * 1000); }).join(",");
}
function I($) {
var aa = 5381, ba = [];
$.cena.children.forEach(function (da) {
ba.push(da.name, JSON.stringify(da.userData), da.position.toArray().map(function (ea) { return Math.round(ea * 1000); }).join());
da.children.forEach(function (ea) {
ea.updateMatrix(); ea.geometry.computeBoundingBox(); var fa = ea.geometry.boundingBox;
ba.push([].concat(ea.material).map(function (ga) { return ga.name + (ga.map && ga.map.image ? "+" + (ga.map.image.src || "") : ""); }).join(), ea.geometry.attributes.position.count,
ea.matrix.elements.concat(fa.min.toArray(), fa.max.toArray()).map(function (ga) { return Math.round(ga * 1000) || 0; }).join());
});
});
ba = ba.join("|"); for (var ca = 0; ca < ba.length; ca++) aa = ((aa << 5) + aa + ba.charCodeAt(ca)) | 0;
return (aa >>> 0).toString(16);
}
function J($, aa) {
var ba = 0, ca = 5381;
$.traverse(function (da) {
if (!da.isMesh || !da.geometry) return;
var ea = da.userData || {}, fa = p(ea); if (!fa || !n(da)) return;
if (s(ea)) return;
var ga = o(ea._p10orig || da.material), ha = Array.isArray(ga) ? ga.map(function (ka) { return ka && ka.uuid; }).join(",") : (ga && ga.uuid), ia = fa + "|" + ha + "|" + (da.isInstancedMesh ? da.count : 1) + (aa && aa[da.uuid] ? "" : H(da)) + (ea.tecidoVento ? "|v" + ea.tecidoVento.intensidade : "");
ba++; for (var ja = 0; ja < ia.length; ja++) ca = ((ca << 5) + ca + ia.charCodeAt(ja)) | 0;
});
return ba + ":" + ca;
}
function K($, aa, ba, ca) {
if (!aa || !aa.isPerspectiveCamera) return null;
aa.updateMatrixWorld(true);
var da = new $.Vector3().setFromMatrixPosition(aa.matrixWorld);
var ea = new $.Vector3(); aa.getWorldDirection(ea);
var fa = ba ? da.distanceTo(ba) : 10;
if (!(fa > 0.5)) fa = 10;
var ga = da.clone().add(ea.multiplyScalar(fa));
var ha = new $.Vector3(0, 1, 0).applyQuaternion(aa.quaternion);
var ia = ca && ca.clientHeight > 0 ? ca.clientWidth / ca.clientHeight : (aa.aspect || 16 / 9);
var ja = function (ka) { return Math.round(ka * 10000) / 10000; };
return { pos: [ja(da.x), ja(da.y), ja(da.z)], alvo: [ja(ga.x), ja(ga.y), ja(ga.z)], up: [ja(ha.x), ja(ha.y), ja(ha.z)], fov: ja(aa.fov), aspecto: ja(ia) };
}
function L($, aa) {
if (!$ || !aa) return true;
var ba = ["pos", "alvo", "up"];
for (var ca = 0; ca < ba.length; ca++) for (var da = 0; da < 3; da++) if (Math.abs($[ba[ca]][da] - aa[ba[ca]][da]) > g) return true;
return Math.abs($.fov - aa.fov) > g || Math.abs($.aspecto - aa.aspecto) > g;
}
var M = ".rv-tw{display:inline-flex;align-items:center;gap:6px;margin-left:6px;padding-left:6px;border-left:1px solid rgba(128,128,128,.35)}" +
".rv-tw button{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:5px;padding:3px 6px;background:transparent;color:inherit;font:600 11px var(--fonte,system-ui),sans-serif;cursor:pointer}" +
".rv-tw button:hover{background:rgba(128,128,128,.22)}.rv-tw button[aria-pressed=true]{background:var(--aco,#2d6a9c);color:var(--sobre-aco,#fff)}.rv-tw button:focus-visible{outline:2px solid var(--aco,#2d6a9c);outline-offset:1px}" +
".rv-tw [data-tw=status]{font:500 11px var(--fonte,system-ui),sans-serif;opacity:.85;white-space:nowrap}.rv-tw [data-tw=status][data-ok=sim]{color:#2e9e5b;opacity:1}";
var N = [], O = null;
function P() {
if (typeof document === "undefined" || document.getElementById("rv-tw-css")) return;
var $ = document.createElement("style"); $.id = "rv-tw-css"; $.textContent = M; document.head.appendChild($);
}
function Q($, aa) {
if (!m()) return null;
P();
var ba = $("span", "rv-tw"); ba.setAttribute("data-rv-tw", "1");
var ca = $("button", null, ""); ca.type = "button"; ca.setAttribute("data-tw", "botao");
ca.innerHTML = aa("ciclo", 14) + "<span>Twinmotion</span>";
ca.title = "Sincronizar com Twinmotion: a câmera do Twinmotion acompanha o 3D e o modelo atualiza lá a cada edição, sem salvar. Precisa do programa OrçaPRO Direct Link aberto.";
ca.setAttribute("aria-label", "Sincronizar com Twinmotion"); ca.setAttribute("aria-pressed", "false");
ca.onclick = function () { if (O) O.alternar(); else X("O 3D ainda não está pronto para sincronizar. Abra um projeto e tente de novo."); };
var da = $("span", null, ""); da.setAttribute("data-tw", "status"); da.hidden = true;
ba.appendChild(ca); ba.appendChild(da);
N.push(ba);
Y();
return ba;
}
var R = "orcapro:twvivo";
function S($) {
var aa = ""; try { aa = a.Licenca.chave(); } catch (ba) {}
if (!aa || typeof fetch !== "function" || !m()) return Promise.resolve(false);
return fetch("/__directlink/" + $, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: aa }) })
.then(function (ba) { return ba.json(); }).then(function (ba) { return !!(ba && ba.liberado); })["catch"](function () { return false; });
}
function T() {
return S("status").then(function ($) { try { if ($) localStorage.setItem(R, "1"); else localStorage.removeItem(R); } catch (aa) {} return $; });
}
function U() { try { return m() && localStorage.getItem(R) === "1"; } catch ($) { return false; } }
function V($) {
var aa = a.BimRibbon; if (!aa || !$) return false;
if (!U()) {
T().then(function (ba) { if (ba && V($)) { try { a.BimCmd.registrar("twvivo", $.twvivo); a.BimCmd.registrar("twjanelas", $.twjanelas); a.BimShell.pintarFita(); } catch (ca) {} } });
return false;
}
aa.acrescentar("vista", "Vista", "Apresentação", [{ id: "twvivo", rotulo: "Twinmotion\nao vivo", icone: "ciclo", grande: true,
dica: "Abre o Direct Link e liga o envio ao vivo: modelo, cores, texturas, luzes e câmera acompanham o que você faz aqui. Clique de novo para desligar." },
{ id: "twjanelas", rotulo: "Janelas no\nTwinmotion", icone: "ciclo", grande: false,
dica: "Abre todas as janelas da casa dentro do Twinmotion. Clique de novo para fechar. Precisa do Twinmotion ao vivo ligado." }]);
$.twjanelas = function () {
if (!O) { X("Abra um projeto no 3D e tente de novo."); return true; }
O.janelas();
return true;
};
$.twvivo = function () {
if (!O) { X("Abra um projeto no 3D e tente de novo."); return true; }
O.alternar().then(function (ba) { if (ba) W("Twinmotion ao vivo ligado, em segundo plano. No Twinmotion, escolha a fonte OrcaPRO 3D no Direct Link. Para desligar, clique no botão de novo."); });
return true;
};
return true;
}
function W($) { try { a.UI.toast($, "ok"); } catch (aa) {} }
if (typeof document !== "undefined" && typeof setTimeout === "function") setTimeout(T, 1500);
function X($) {
try { if (a.UI && a.UI.toast) { a.UI.toast($, "erro"); return; } } catch (aa) {}
try { if (O && O.S._hint) { O.S._hint($); return; } } catch (aa) {}
}
function Y() {
var $ = !!(O && O.ligado()), aa = !!(O && O.conectado()), ba = O ? O.dicaStatus() : "";
N = N.filter(function (ca) { if (ca.isConnected) ca._visto = true; return ca.isConnected || !ca._visto; });
N.forEach(function (ca) {
var da = ca.querySelector('[data-tw="botao"]'), ea = ca.querySelector('[data-tw="status"]');
if (da) da.setAttribute("aria-pressed", $ ? "true" : "false");
if (ea) {
ea.hidden = !$; ea.setAttribute("data-ok", aa ? "sim" : "nao");
ea.textContent = aa && O.segurado() ? "Twinmotion: vista parcial, não enviada" : aa ? "Twinmotion: conectado" : O && O.reabrindo() ? "Twinmotion: reabrindo…" : "Twinmotion: sem conexão"; ea.title = ba;
}
});
}
function Z($, aa, ba) {
ba = ba || {};
var ca = ba.win || (typeof window !== "undefined" ? window : null);
if (!ca || !$ || !aa) return null;
if (ca.__bimTwDispor) { try { ca.__bimTwDispor(); } catch (ub) {} }
var da = false, ea = false, fa = false, ga = "", ha = null, ia = 0, ja = null, ka = null, la = false, ma = false, na = 0;
var oa = null, pa = 0, qa = null;
var ra = false, sa = 0, ta = null, ua = false, va = false, wa = false, xa = false, ya = "", za = null, Aa = "", Ba = "";
var Ca = false, Da = "", Ea = {}, Fa = false, Ga = 0;
var Ha = null, Ia = null, Ja = "", Ka = null, La = 0, Ma = null, Na = false, Oa = 0, Pa = false;
var Qa = null, Ra = null, Sa = "", Ta = 0, Ua = 0, Va = false, Wa = false;
function Xa() { try { return a.BimRender && a.BimRender.luzesDaCena ? a.BimRender.luzesDaCena() : []; } catch (ub) { return []; } }
function Ya() { var ub = ""; try { ub = JSON.stringify(a.BimRender.cfg().luzes || {}); } catch (vb) {} return J($.scene, za) + ub; }
var Za = { glb: 0, cam: 0, falhas: 0 };
function _a(ub, vb) {
var wb = typeof AbortController === "function" ? new AbortController() : null, xb = wb ? setTimeout(function () { wb.abort(); }, vb) : null;
return fetch(ub, { signal: wb ? wb.signal : undefined }).then(function (yb) { if (xb) clearTimeout(xb); return yb; }, function (yb) { if (xb) clearTimeout(xb); throw yb; });
}
function $a() {
var ub = sa, vb = Ga;
return _a(l() + "/estado?vivo=1", 1500).then(function (wb) { return wb.ok ? wb.json() : Promise.reject(new Error("estado " + wb.status)); }).then(function (wb) {
if (wb && (ra || ub !== sa)) wb.portasSig = ya;
if (wb && (Fa || vb !== Ga)) wb._passeioVelho = true;
return wb;
});
}
function ab(ub) {
fa = !!ub && !Na;
Ia = (ub && ub.regras) || null; Ha = (ub && ub.mapas) || null;
Ca = !!(ub && ub.passeio);
if (!(ub && ub._passeioVelho)) {
var vb = String((ub && ub.passeioSig) || "");
if (vb !== Da) { Da = vb; Ea = vb ? fb(ub.passeioIds) : {}; if (da && oa !== null) nb(); }
}
var wb = !!(ub && ub.portas), xb = wb && !!ub.janelas, yb = String((ub && ub.portasSig) || "");
if (wb !== ua || xb !== va || yb !== ya) { var zb = wb !== ua || xb !== va || (Aa && yb !== Aa) || (yb && yb === Ba); if (yb === Ba) Ba = ""; ua = wb; va = xb; ya = yb; if (zb && da && oa !== null) { Aa = ""; if (la) ma = true; else nb(); } }
var Ab = Ia ? JSON.stringify(Ia) : "";
if (Ab !== Ja) { Ja = Ab; if (da && Ka !== null && Ab !== Ka) nb(); }
ga = fa && Sa ? "Não enviei: " + Sa + ". O Twinmotion guarda o último envio. Volte para a vista 3D completa, ou desligue e ligue este botão para mandar só o que está na tela." : fa ? "Fonte \"" + ((ub && ub.fonte) || "OrçaPRO") + "\" publicada. No Twinmotion: Importar › Direct Link e, para a câmera, escolha \"OrçaPRO — Vista 3D\"." : "";
Y();
}
function bb() {
fa = false;
ga = Va ? "O Direct Link fechou. Estou abrindo de novo e reenvio o modelo em seguida." : !U() ? "Sem resposta do OrçaPRO Direct Link. Abra o atalho na área de trabalho." :
"Sem resposta do OrçaPRO Direct Link. Desligue e ligue este botão para abrir de novo.";
Y();
}
function cb(ub) {
if (!ub || (ub.name !== "TypeError" && ub.message !== "estado 502")) { Ta = 0; return; }
Ta++; Wa = true;
if (Ta < 2 || Va || Ua >= 3 || !U()) return;
Va = true; Ua++; Ta = 0; Za.reabriu = Ua;
var vb = na;
S("abrir").then(function (wb) {
setTimeout(function () { if (vb === na) { Va = false; Ta = 0; } }, wb ? 20000 : 0);
});
bb();
}
function db() {
if (Qa) return Promise.resolve(Qa);
var ub = ba.importar || function () { return import("three/examples/jsm/exporters/GLTFExporter.js"); };
return ub().then(function (vb) { Qa = vb.GLTFExporter; return Qa; });
}
function eb(ub) {
var vb = Object.keys(Ea).length > 0;
if ((!ua && !vb) || !$._folhasDePorta) return Promise.resolve(null);
var wb, xb, yb, zb = {}, Ab = {}, Bb = null;
try {
wb = A(aa, $._folhasDePorta(va));
Object.keys(wb.de).forEach(function (Eb) { (Ea[wb.de[Eb].folha.id] ? Ab : zb)[Eb] = wb.de[Eb]; });
Bb = vb ? { de: Ab } : null;
if (!ua) return Promise.resolve(Bb);
xb = B(aa, $.scene, Ia, null, Ha, { de: zb, modo: "so" });
if (!xb.grupos) {
if (!ya && !Aa) return Promise.resolve(Bb);
return fetch(l() + "/portas?sig=&n=0", { method: "POST" }).then(function (Eb) { if (Eb.ok) { Aa = ""; ya = ""; } return Bb; }, function () { return Bb; });
}
yb = I(xb);
} catch (Eb) { return Promise.resolve(Bb); }
if (yb === ya || yb === Aa) { Aa = yb; return Promise.resolve(wb); }
var Cb = typeof AbortController === "function" ? new AbortController() : null, Db = null;
return G(aa, ub, $.scene, Ia, { mapas: Ha, portas: { de: zb, modo: "so" } }).then(function (Eb) {
Db = Cb ? setTimeout(function () { Cb.abort(); }, 180000) : null; ra = true; sa++; Ba = "";
return fetch(l() + "/portas?sig=" + yb + "&n=" + Eb.grupos, { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: Eb.buffer, signal: Cb ? Cb.signal : undefined });
}).then(function (Eb) { if (!Eb.ok) throw new Error("portas " + Eb.status); }, function (Eb) {
if (Db) clearTimeout(Db); Db = null; if (!ra) throw Eb;
return _a(l() + "/estado?vivo=1", 5000).then(function (Fb) { return Fb.ok ? Fb.json() : null; }, function () { return null; }).then(function (Fb) { if (!Fb || Fb.portasSig !== yb) { Ba = yb; throw Eb; } });
}).then(function () {
if (Db) clearTimeout(Db); ra = false; sa++;
Aa = ya = yb; Za.portas = (Za.portas || 0) + 1; return wb;
})["catch"](function () { if (Db) clearTimeout(Db); ra = false; Za.portasFalhas = (Za.portasFalhas || 0) + 1; Aa = ""; return Bb; });
}
function fb(ub) { var vb = {}; (Array.isArray(ub) ? ub : Object.keys(ub || {})).forEach(function (wb) { vb[String(wb)] = 1; }); return vb; }
function gb() {
if (!da || !fa) { X("Ligue primeiro o Twinmotion ao vivo e espere a casa chegar lá."); return false; }
if (!Ca) { X("O Direct Link deste computador ainda não recebe o passeio. Ele precisa ser atualizado."); return false; }
return !Fa;
}
function hb(ub, vb) {
var wb = typeof AbortController === "function" ? new AbortController() : null, xb = wb ? setTimeout(function () { wb.abort(); }, 180000) : null;
Fa = true; Ga++;
function yb() { if (xb) clearTimeout(xb); Fa = false; Ga++; }
return fetch(l() + "/passeio?" + ub, { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: vb, signal: wb ? wb.signal : undefined }).then(function (zb) { yb(); if (!zb.ok) throw new Error("resposta " + zb.status); }, function (zb) { yb(); throw zb; });
}
function ib(ub) {
if (!gb()) return Promise.resolve(false);
if (!ub || !ub.pessoa || !ub.pessoa.byteLength) { X("O passeio está vazio. Ponha a pessoa para andar e tente de novo."); return Promise.resolve(false); }
var vb = new Uint8Array(ub.pessoa), wb = ub.portas ? new Uint8Array(ub.portas) : new Uint8Array(0), xb = new Uint8Array(vb.length + wb.length), yb = 5381, zb, Ab = wb.length ? fb(ub.ids) : {}, Bb = na;
xb.set(vb); xb.set(wb, vb.length); for (zb = 0; zb < xb.length; zb++) yb = ((yb << 5) + yb + xb[zb]) | 0;
var Cb = (yb >>> 0).toString(16); W("Mandando o passeio para o Twinmotion…");
return hb("sig=" + Cb + "&pessoa=" + vb.length + "&portas=" + wb.length + "&ids=" + encodeURIComponent(Object.keys(Ab).join(",")), xb).then(function () {
if (Bb !== na) return false;
Da = Cb; Ea = Ab; nb();
W("O passeio chegou ao Twinmotion. Aperte o play lá para ver a pessoa andando."); return true;
})["catch"](function (Db) { X("O passeio não entrou no Twinmotion (" + ((Db && Db.message) || Db) + "). Confira se ele está aberto e tente de novo."); return false; });
}
function jb() {
if (!gb()) return Promise.resolve(false);
var ub = na;
return hb("sig=&pessoa=0&portas=0&ids=").then(function () { if (ub !== na) return false; Da = ""; Ea = {}; nb(); W("O passeio saiu do Twinmotion. As portas dele voltam no próximo envio."); return true; })["catch"](function (vb) { X("Não consegui tirar o passeio do Twinmotion (" + ((vb && vb.message) || vb) + ")."); return false; });
}
function kb() {
if (!da) return Promise.resolve(false);
if (la) { ma = true; return Promise.resolve(false); }
la = true; ma = false; var ub = na, vb = null;
return db().then(function (wb) {
var xb = null; try { xb = $._texCompletar && $._texCompletar(true); } catch (yb) {}
return Promise.resolve(xb).then(function () { return wb; }, function () { return wb; }); }).then(function (wb) { if (!da || ub !== na) return null; if ($._revest && $._revest.pendentes()) $._revest.terminar();
if (ua) { vb = B(aa, $.scene, Ia, null, Ha); Sa = C(ta, vb); if (Sa) return null; vb = { ids: vb.ids, texturas: vb.texturas }; }
return eb(wb).then(function (xb) { za = xb ? xb.de : null; return wb; }); }).then(function (wb) { if (!wb || !da || ub !== na) return null; Ka = Ja; try { oa = Ya(); } catch (xb) { oa = null; } if ($._revest && $._revest.pendentes()) $._revest.terminar(); return G(aa, wb, $.scene, Ia, { luzes: Xa(), mapas: Ha, portas: za ? { de: za, modo: "fora" } : null, aceita: function (xb) { Sa = vb ? "" : C(Ra, xb); return !Sa; } }); }).then(function (wb) {
if (!da || ub !== na) return false;
if (!wb) { Za.segurados = (Za.segurados || 0) + 1; return $a().then(ab, bb).then(function () { return false; }); }
return fetch(l() + "/glb", { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: wb.buffer }).then(function (xb) {
if (!xb.ok) throw new Error("glb " + xb.status);
Za.glb++; La = 0; Na = false; Ra = { ids: wb.ids, texturas: wb.texturas }; ta = vb || Ra;
if (Ma) { clearTimeout(Ma); Ma = null; }
return $a().then(ab, bb).then(function () { return true; });
}).catch(function (xb) { Za.falhas++; lb(); return false; });
}).catch(function (wb) { Za.falhas++; bb(); return false; }).then(function (wb) {
la = false;
if (ma && da) kb();
return wb;
});
}
function lb() {
bb();
if (!da) return;
if (La < e) {
La++;
if (Ma) clearTimeout(Ma);
Ma = setTimeout(function () { Ma = null; kb(); }, d);
} else { Na = true; Oa = Date.now(); Pa = false; }
}
function mb() {
if (!da) return;
var ub = (typeof performance !== "undefined" ? performance.now() : Date.now());
if (ub - pa > 1000) {
pa = ub;
if (!ja && !la && !Ma && !Na && oa !== null) { try { if (Ya() !== oa) nb(); } catch (wb) {} }
}
if (ub - ia < f) return;
var vb = K(aa, $.camera, $.orbit ? $.orbit.target : null, $.renderer && $.renderer.domElement);
if (!vb || !L(vb, ha)) return;
ia = ub; ha = vb;
Za.cam++;
try { fetch(l() + "/camera", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(vb) }).catch(function () {}); } catch (wb) {}
}
$._tickExtra.push(mb);
qa = function () { nb(); };
try { ca.addEventListener("bim:p10-vista", qa); } catch (ub) {}
function nb() {
if (!da) return;
if (ja) clearTimeout(ja);
ja = setTimeout(function () { ja = null; kb(); }, c);
}
function ob() {
var ub = da;
da = false; na++; ma = false; La = 0; Na = false; Ka = null; Ra = null; Sa = ""; ta = null; za = null; Aa = ""; Ba = ""; ya = ""; ua = false; va = false; wa = false; xa = false; Ca = false; Da = ""; Ea = {}; Fa = false; Ta = 0; Ua = 0; Va = false; Wa = false;
if (Ma) { clearTimeout(Ma); Ma = null; }
if (ub) { try { fetch(l() + "/estado?vivo=0").catch(function () {}); } catch (vb) {} }
if (ja) { clearTimeout(ja); ja = null; }
if (ka) { clearInterval(ka); ka = null; }
ha = null; fa = false; Y();
}
function pb() {
var ub = a.BIM, vb = null; try { vb = ub && ub.estiloVisual && ub.estiloVisualModo ? ub.estiloVisualModo() : null; } catch (zb) {}
if (!vb || vb.modo === "realista") return Promise.resolve(false);
W("Passando a vista para o estilo Realista, para as texturas irem junto…");
var wb = Date.now() + 20000, xb = -1;
function yb() { try { var zb = ub.estiloVisualEstado().texturas || {}; return [].concat(zb.carregadas || [], zb.erros || []).length; } catch (Ab) { return 0; } }
return Promise.resolve(ub.estiloVisual("realista", { naoGravar: true })).then(function zb() {
var Ab = yb(); if ((Ab === xb && Ab > 0) || Date.now() > wb) return true;
if (Ab === 0 && Date.now() > wb - 16000) return true;
xb = Ab; return new Promise(function (Bb) { setTimeout(Bb, 700); }).then(zb);
})["catch"](function () { return false; });
}
function qb() {
if (ea) return Promise.resolve(false);
ea = true;
return $a()["catch"](function (ub) {
if (!U()) throw ub;
W("Abrindo o Direct Link…");
return S("abrir").then(function (vb) {
if (!vb) throw ub;
var wb = Date.now() + 25000;
return (function xb() { return new Promise(function (yb) { setTimeout(yb, 800); }).then($a)["catch"](function (yb) { if (Date.now() > wb) throw yb; return xb(); }); })();
});
}).then(function (ub) { return pb().then(function () { return ub; }); }).then(function (ub) {
if (!$.scene) throw new Error("sem cena");
da = true; na++; ha = null; ia = 0; oa = null; ab(ub);
ka = setInterval(function () {
if (!da) return;
$a().then(function (vb) {
Ta = 0; Va = false;
if (Wa) { Wa = false; Na = true; Pa = true; }
ab(vb);
if (Na && da && (Pa || Date.now() - Oa >= 30000)) { Na = false; Pa = false; La = 0; kb(); }
}, function (vb) { if (!da) return; Pa = true; bb(); cb(vb); });
}, 5000);
return kb().then(function () { mb(); return true; });
}, function () {
X("Abra o OrçaPRO Direct Link (atalho na área de trabalho) e tente de novo. Sem ele, leve o projeto em arquivo: Vista › Apresentação › Twinmotion e Unreal.");
return false;
}).then(function (ub) { ea = false; return ub; }, function (ub) { ea = false; X("Não consegui sincronizar com o Twinmotion: " + ((ub && ub.message) || ub)); return false; });
}
function rb(ub) {
if (!da || !fa) { X("Ligue primeiro o Twinmotion ao vivo e espere a casa chegar lá."); return Promise.resolve(null); }
if (!va) { X("O Direct Link deste computador ainda não sabe abrir janelas. Ele precisa ser atualizado."); return Promise.resolve(null); }
if (xa) return Promise.resolve(null);
var vb = ub == null ? !wa : !!ub, wb = na; xa = true;
return fetch(l() + "/janelas?abrir=" + (vb ? 1 : 0), { method: "POST" }).then(function (xb) { if (!xb.ok) throw new Error("resposta " + xb.status); return xb.json(); }).then(function (xb) {
xa = false; if (wb !== na) return null;
if (!xb || xb.ok === false) throw new Error("o Twinmotion não aceitou o comando");
var yb = +xb.folhas || 0; if (!yb) { X("Nenhuma janela que abre chegou ao Twinmotion. Vidro fixo não abre."); return 0; }
wa = vb; W((yb === 1 ? "1 folha de janela " + (vb ? "aberta" : "fechada") : yb + " folhas de janela " + (vb ? "abertas" : "fechadas")) + " no Twinmotion."); return yb;
})["catch"](function (xb) { xa = false; X("Não consegui mexer nas janelas do Twinmotion (" + ((xb && xb.message) || xb) + "). Confira se ele está aberto e tente de novo."); return null; });
}
function sb() { if (da) { ob(); return Promise.resolve(false); } return qb(); }
function tb() { ob(); try { ca.removeEventListener("bim:p10-vista", qa); } catch (ub) {} if (ca.__bimTwDispor === tb) ca.__bimTwDispor = null; if (O && O.dispor === tb) { O = null; Y(); } }
ca.__bimTwDispor = tb;
O = {
S: $, alternar: sb, ligar: qb, desligar: ob, dispor: tb, aoReconstruir: nb, enviarGlb: kb, janelas: rb, passeio: ib, tirarPasseio: jb, temPasseio: function () { return da && fa && !!Da; }, aceitaPasseio: function () { return da && fa && Ca; },
ligado: function () { return da; }, conectado: function () { return fa; }, dicaStatus: function () { return ga; }, segurado: function () { return Sa; }, reabrindo: function () { return Va; }, diag: Za
};
return O;
}
var _ = {
URL_PADRAO: b, DEBOUNCE_GLB: c, INTERVALO_CAM: f,
ehLocal: m, baseUrl: l, idDe: p, categoria: t, nomeMaterial: u,
movimentoDe: z, indicePortas: A, assinaturaPortas: I, montarCena: B, parcial: C, exportarGLB: G, cameraPayload: K, cameraMudou: L,
registrar: V, liberado: U, conferirLiberado: T, instalar: Z, botaoBarra: Q, assinatura: J, prepararRegras: x, cortarZ: w, RETRY_GLB: d, TENTATIVAS_GLB: e,
aoReconstruir: function () { if (O) O.aoReconstruir(); },
atual: function () { return O; }
};
a.BimTwinmotion = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
