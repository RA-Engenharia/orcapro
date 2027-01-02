/*RA:cdd6eaff6cb4ad44bb98e7c8cfa541ae:ce58e78ba4614a320de329e819986ced*/
(function (a) {
"use strict";
var b = a.PlantaFoto, c = a.PlantaMat, d = "img/plantas/";
var e = {}, f = {}, g = {}, h = [], i = ["folha", "contorno", "folha-relevo", "casca", "casca-relevo"];
function j(Da) { return !!(b && c && b.tem(Da)); }
function k(Da, Ea, Fa) {
var Ga = b.ESPECIES[Ea], Ha = e[Ea]; if (Ha) return Ha.ok; var Ia = Ga.flor && Ga.flor.petala, Ja = i.map(function (Ka) { return [Ka, Ka.indexOf("casca") === 0 ? Ga.cascaDe || Ga.pasta : Ga.pasta]; }); if (Ia) i.slice(0, 3).forEach(function (Ka) { Ja.push(["petala-" + Ka, Ia.pasta]); });
Ha = e[Ea] = { ok: false, t: {}, falta: Ja.length };
Ja.forEach(function (Ka) { var La = Ka[0]; m(Da, d + Ka[1] + "-" + La.replace("petala-", "") + ".webp", function (Ma) { Ma.anisotropy = 8; if (/folha$/.test(La) || La === "casca") { if ("colorSpace" in Ma) Ma.colorSpace = "srgb"; else Ma.encoding = Da.sRGBEncoding; } if (La.indexOf("casca") === 0) Ma.wrapS = Ma.wrapT = Da.RepeatWrapping; q(Ma, function () { Ha.t[La] = Ma; Ha.falta--; if (!Ha.falta) { Ha.ok = true; if (Fa) Fa(); } }); }, undefined, function () { Ha.erro = true; }); });
return false;
}
var l = {}; function m(Da, Ea, Fa, Ga, Ha) { var Ia = l[Ea]; if (!Ia) { Ia = l[Ea] = { fila: [] }; new Da.TextureLoader().load(Ea, function (Ja) { Ia.t = Ja; Ia.fila.forEach(function (Ka) { Ka[0](Ja); }); Ia.fila = []; }, undefined, function () { Ia.fila.forEach(function (Ja) { Ja[1](); }); delete l[Ea]; }); } if (Ia.t) setTimeout(function () { Fa(Ia.t); }, 0); else Ia.fila.push([Fa, Ha]); }
var n = null, o = null, p = [];
function q(Da, Ea) {
if (!n || !n.initTexture || Da.userData.naPlaca || !a.createImageBitmap || !a.fetch || !Da.image || !/^https?:/.test(Da.image.src || "")) { Ea(); return; }
a.fetch(Da.image.src).then(function (Fa) { if (!Fa.ok) throw new Error(Fa.status); return Fa.blob(); }).then(function (Fa) { return a.createImageBitmap(Fa, { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" }); })
.then(function (Fa) { p.push([Da, Fa, Ea]); if (o) o(); }, function () { Ea(); });
}
function r(Da, Ea) {
n = Da; o = Ea; var Fa = Date.now(), Ga = 0, Ha, Ia;
while (Ga++ < 4 && Date.now() - Fa < 6 && (Ha = p.shift())) { Ia = Ha[0].image;
if (!Ha[0].userData.naPlaca) { try { Ha[0].image = Ha[1]; Ha[0].needsUpdate = true; Da.initTexture(Ha[0]); Ha[0].userData.naPlaca = true; } catch (Ja) { Ha[0].needsUpdate = true; } finally { Ha[0].image = Ia; } }
if (Ha[1].close) Ha[1].close(); Ha[2](); }
if (p.length && Ea) Ea();
}
var s = "#include <uv_vertex>\nvUv.x = ( vUv.x + hidFolha ) / 8.0;";
var t = "{ float al = diffuseColor.a; vec2 d = fwidth( vUv ) * vec2( 2000.0, 500.0 ); al *= 1.0 + max( 0.0, 0.5 * log2( max( dot( d, d ), 1e-6 ) ) ) * 0.22; plBorda = clamp( ( al - 0.5 ) / max( fwidth( al ), 0.02 ) + 0.5, 0.0, 1.0 ); if ( plBorda < 0.02 ) discard; diffuseColor.a = 1.0; }";
var u = "#include <output_fragment>\ngl_FragColor.a = plBorda;";
var v = { ganho: 3.1, petala: 0.85, cor: [1.5, 1.1, 0.74], copa: 0.55, espelho: 4.5, tronco: 1.75 };
var w = "#include <defaultnormal_vertex>\nvCopa = normalMatrix * ( ( instanceMatrix[ 3 ].xyz - vec3( 0.0, uCopa.x, 0.0 ) ) * uCopa.yzy );";
function x(Da, Ea, Fa, Ga) {
var Ha = Ea ? [0.98, 1, 1.03] : v.cor, Ia = Ea ? v.petala : v.ganho;
Da.uniforms.uCopa = { value: Fa };
Da.vertexShader = Da.vertexShader.replace("#include <common>", "varying vec3 vCopa;\nuniform vec3 uCopa;\n#include <common>").replace("#include <defaultnormal_vertex>", Ga ? "#include <defaultnormal_vertex>\nvCopa = normalMatrix * vec3( 0.0, 1.0, 0.0 );" : w);
Da.fragmentShader = Da.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vCopa;").replace(/void RE_Direct_Planta[\s\S]*?#undef RE_Direct/, "void RE_Direct_Planta( const in IncidentLight dl, const in GeometricContext g, const in PhysicalMaterial mt, inout ReflectedLight r ) { vec3 d0 = r.directDiffuse, s0 = r.directSpecular; RE_Direct_Physical( dl, g, mt, r );\n" +
" vec3 n = normalize( mix( g.normal, normalize( vCopa ), " + v.copa.toFixed(2) + " ) ); float a = dot( n, dl.direction ), fr = pow( saturate( dot( g.viewDir, -dl.direction ) ), 3.0 ), at = saturate( 0.3 - dot( g.normal, dl.direction ) * 0.7 );\n" +
" r.directDiffuse = d0 + dl.color * vec3( " + Ha.join(", ") + " ) * " + Ia.toFixed(2) + " * RECIPROCAL_PI * mt.diffuseColor * ( saturate( a * 0.85 + 0.15 ) + uTras * ( 0.75 * at + 1.1 * fr ) ); r.directSpecular = s0 + ( r.directSpecular - s0 ) * " + v.espelho.toFixed(2) + "; }\n#undef RE_Direct")
.replace(/reflectedLight\.indirectDiffuse \+= diffuseColor[^\n]*/, "{ float ce = 1.0 - vEsc; ce = ce * ( 0.18 + 0.82 * ce ) * 2.7;" + (Ea ? " ce = 0.75 + 0.6 * ce;" : "") + " reflectedLight.indirectDiffuse *= ce; reflectedLight.indirectSpecular *= ce * ce; reflectedLight.indirectDiffuse += diffuseColor.rgb * uTras * 0.13 * ce; reflectedLight.directDiffuse *= 0.3 + 0.7 * smoothstep( 0.0, 0.45, 1.0 - vEsc ); }")
.replace(/outgoingLight \*= 1\.0 - clamp\( vEsc[^\n]*/, "");
}
var y = "if ( ! gl_FrontFacing ) { float lu = dot( diffuseColor.rgb, vec3( 0.25, 0.65, 0.1 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( COR ) * ( 0.5 + 1.8 * lu ), 0.55 ); }";
function z(Da, Ea, Fa, Ga) {
var Ha = (Ga ? "petala|" : "folha|") + Ea + "|" + Fa.join(), Ia = b.ESPECIES[Ea], Ja = Ga ? Ia.flor.petala : Ia, Ka = e[Ea].t, La = f[Ha]; if (La) return La; if (Ga) Ka = { folha: Ka["petala-folha"], contorno: Ka["petala-contorno"], "folha-relevo": Ka["petala-folha-relevo"] };
La = c.material(Da, { papel: "folha", cor: 0xffffff, tras: Ja.tras, rug: Ja.rug, brilho: Ja.brilho, rasante: Ja.rasante, balanco: Fa[3], nervForca: 0, nervSec: 0, relevo: 0, novas: 0 });
La.map = Ka.folha; La.alphaMap = Ka.contorno; La.normalMap = Ka["folha-relevo"]; La.alphaTest = 0.5; La.alphaToCoverage = true; La.blending = Da.CustomBlending; La.blendSrc = Da.OneFactor; La.blendDst = Da.ZeroFactor; La.blendSrcAlpha = La.blendDstAlpha = Da.OneFactor;
La.side = Da.DoubleSide; La.color.setRGB(Ja.cor[0] * Fa[0], Ja.cor[1] * Fa[1], Ja.cor[2] * Fa[2]); La.defines = La.defines || {}; La.defines.PL_FOTO = 1;
var Ma = La.userData.copa = new Da.Vector3(Ia.H * (Ia.meioCopa || 0.6) * 0.8, 1 / Ia.raio, 1 / (Ia.H * (Ia.altoCopa || 0.41))), Na = La.onBeforeCompile, Oa = La.customProgramCacheKey; La.onBeforeCompile = function (Qa) { Na(Qa); x(Qa, Ga, Ma); Qa.vertexShader = Qa.vertexShader.replace("#include <uv_vertex>", s); Qa.fragmentShader = Qa.fragmentShader.replace("#include <common>", "float plBorda = 1.0;\n#include <common>").replace("#include <output_fragment>", u).replace("#include <alphatest_fragment>", t + (Ja.avesso ? "\n" + y.replace("COR", Ja.avesso.join(", ")) : "")); }; La.customProgramCacheKey = function () { return "foto:" + (Ga ? "p" : "") + (Ja.avesso ? Ja.avesso.join() : "") + Oa(); };
var Pa = new Da.MeshDepthMaterial({ depthPacking: Da.RGBADepthPacking, side: Da.DoubleSide, alphaMap: Ka.contorno, alphaTest: 0.5 }); Pa.defines = Pa.defines || {}; Pa.defines.PL_FOTO = 1; Pa.onBeforeCompile = function (Qa) { c.poeVento(Da, Qa, Fa[3]); Qa.vertexShader = Qa.vertexShader.replace("#include <uv_vertex>", s); }; Pa.customProgramCacheKey = function () { return "fotosombra"; };
La.userData.sombraPlanta = Pa; return (f[Ha] = La);
}
function A(Da) { return B.GRAMAS[Da].tipo === "haste" ? "vec3( dot( " + D + ", vec3( 0.3333 ) ) )" : D; }
var B = a.GramaFoto, C = {}, D = "mix( vec3( 1.0 ), " + (c ? c.GRAMADO : "vec3( 1.0 )") + ", 0.45 )";
function E(Da) { return !!(B && c && B.tem(Da)); }
function F(Da, Ea, Fa) {
var Ga = B.GRAMAS[Ea], Ha = C[Ea], Ia; if (Ha) { if (!Ha.ok && Fa && Ha.fila.indexOf(Fa) < 0) Ha.fila.push(Fa); return Ha.ok; }
Ia = [["folha", Ga.pasta + "-folha"], ["relevo", Ga.pasta + "-folha-relevo"], ["chao", "chao-" + Ga.chao.foto]]; if (Ga.petala) Ia.push(["petala", Ga.petala.pasta + "-folha"], ["petala-relevo", Ga.petala.pasta + "-folha-relevo"]);
Ha = C[Ea] = { ok: false, t: {}, falta: Ia.length, fila: Fa ? [Fa] : [] };
Ia.forEach(function (Ja) { m(Da, d + Ja[1] + ".webp", function (Ka) { Ka.anisotropy = 8; if (Ja[0].indexOf("relevo") < 0) { if ("colorSpace" in Ka) Ka.colorSpace = "srgb"; else Ka.encoding = Da.sRGBEncoding; } if (Ja[0] === "chao") Ka.wrapS = Ka.wrapT = Da.RepeatWrapping; q(Ka, function () { Ha.t[Ja[0]] = Ka; if (!--Ha.falta) { Ha.ok = true; Ha.fila.forEach(function (La) { La(); }); Ha.fila = []; } }); }, undefined, function () { delete C[Ea]; }); });
return false;
}
function G(Da, Ea, Fa, Ga, Ha) {
var Ia = B.GRAMAS[Ea], Ja = Fa ? Ia.petala : Ia, Ka = C[Ea].t, La = Fa ? [1, 1, 1] : Ha || [1, 1, 1], Ma = c.material(Da, { papel: "folha", cor: 0xffffff, tras: Ja.tras, rug: 0.6, brilho: Ja.brilho || 0.34, rasante: 0.07, balanco: 1, nervForca: 0, nervSec: 0, relevo: 0, novas: 0, mascara: Ga });
Ma.map = Ka[Fa ? "petala" : "folha"]; Ma.normalMap = Ka[Fa ? "petala-relevo" : "relevo"]; Ma.normalScale.set(0.45, 0.45); Ma.side = Da.DoubleSide; Ma.color.setRGB(Ja.cor[0] * La[0], Ja.cor[1] * La[1], Ja.cor[2] * La[2]);
var Na = new Da.Vector3(0, 1, 1), Oa = Ma.onBeforeCompile, Pa = Ma.customProgramCacheKey; Ma.onBeforeCompile = function (Qa) { Oa(Qa); x(Qa, Fa, Na, true); if (!Fa) Qa.fragmentShader = Qa.fragmentShader.replace("#include <normal_fragment_maps>", "diffuseColor.rgb *= " + A(Ea) + ";\n#include <normal_fragment_maps>"); }; Ma.customProgramCacheKey = function () { return "grama:" + B.GRAMAS[Ea].tipo + (Fa ? "p" : "") + Pa(); }; return Ma;
}
function H(Da, Ea, Fa) {
var Ga = B.ladrilho(Ea, Fa), Ha = [{ papel: "folha", geo: c.geometria(Da, Ga.folha), mat: G(Da, Ea, false, Fa.mascara, Fa.tinta) }]; if (Ga.flor) Ha.push({ papel: "flor", geo: c.geometria(Da, Ga.flor), mat: G(Da, Ea, true, Fa.mascara) }); return Ha;
}
function I(Da, Ea, Fa) {
var Ga = B.GRAMAS[Fa], Ha = { uChao: { value: C[Fa].t.chao }, uLado: { value: 1 / Ga.chao.lado }, uCorC: { value: new Da.Vector3().fromArray(Ga.chao.cor) }, uTom: c.tom(Da), uTinta: { value: new Da.Vector3(1, 1, 1) } }; Ea.userData.tintaGrama = Ha.uTinta.value;
Ea.onBeforeCompile = function (Ia) { var Ja; for (Ja in Ha) Ia.uniforms[Ja] = Ha[Ja];
Ia.vertexShader = Ia.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vMundo;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvMundo = ( modelMatrix * vec4( position, 1.0 ) ).xyz;");
Ia.fragmentShader = Ia.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vMundo;\nuniform sampler2D uChao;\nuniform float uLado;\nuniform vec3 uCorC;\nuniform vec3 uTom;\nuniform vec3 uTinta;\n" + c.RUIDO)
.replace("#include <color_fragment>", "#include <color_fragment>\n{ vec2 p = vMundo.xz * uLado; vec3 a = texture2D( uChao, p ).rgb, b = texture2D( uChao, vec2( p.y * 0.83 - p.x * 0.31, p.x * 0.83 + p.y * 0.31 ) + 0.37 ).rgb; float mi = smoothstep( 0.42, 0.58, plN( vMundo * 1.9 + 5.0 ) ), d = length( vViewPosition ); vec3 g = mix( mix( a, b, mi ), texture2D( uChao, p, 9.0 ).rgb, 0.65 * smoothstep( 5.0, 15.0, d ) ); diffuseColor.rgb = g * uCorC * uTinta * PL_CHAO * mix( 0.42, 1.0, smoothstep( 3.0, 7.5, d ) ) * " + A(Fa) + "; }\n" + c.FIMTOM); };
Ea.defines = Ea.defines || {}; Ea.defines.PL_CHAO = "1.0"; Ea.customProgramCacheKey = function () { return "chaograma:" + B.GRAMAS[Fa].tipo; }; Ea.needsUpdate = true; return Ea;
}
var J = "{ float h = plN( vLocal * vec3( 15.0, 8.0, 15.0 ) ) * 0.62 + plN( vLocal * vec3( 37.0, 21.0, 37.0 ) + 5.0 ) * 0.27 + plN( vLocal * vec3( 95.0, 60.0, 95.0 ) ) * 0.11, w = max( fwidth( h ), 0.006 ), a = smoothstep( 0.47 - w, 0.47 + w, h ), b = smoothstep( 0.57 - w, 0.57 + w, h ), e = ( 1.0 - smoothstep( 0.0, 0.022, abs( h - 0.47 ) ) ) + ( 1.0 - smoothstep( 0.0, 0.016, abs( h - 0.57 ) ) ), l = dot( diffuseColor.rgb, vec3( 0.3, 0.6, 0.1 ) );\n" +
" vec3 cla = mix( diffuseColor.rgb, vec3( l ) * vec3( 1.08, 1.0, 0.84 ), 0.5 ) * 1.38, mar = diffuseColor.rgb * vec3( 0.74, 0.59, 0.48 ), cin = vec3( l ) * vec3( 0.78, 0.76, 0.7 ); diffuseColor.rgb = mix( mix( mar, diffuseColor.rgb * 0.95, a ), cla, b ) * ( 1.0 - 0.34 * clamp( e, 0.0, 1.0 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, cin, 0.55 * smoothstep( 0.56, 0.68, plN( vLocal * vec3( 6.0, 3.5, 6.0 ) + 9.0 ) ) ); }\n";
var K = "diffuseColor.rgb *= mix( 0.5, 1.0, smoothstep( 0.0, 0.3, vLocal.y ) ); diffuseColor.rgb = mix( vec3( 0.085, 0.042, 0.022 ) * ( 0.6 + 0.8 * plN( vLocal * 80.0 ) ), diffuseColor.rgb, smoothstep( 0.015, 0.1, vLocal.y + 0.05 * ( plN( vLocal * 19.0 ) - 0.5 ) ) );\n";
var L = "if ( vHaste.a > 0.5 ) { float r = plN( vLocal * vec3( 90.0, 6.0, 90.0 ) ), m = plN( vLocal * vec3( 14.0, 9.0, 14.0 ) + 3.0 ); diffuseColor.rgb = vHaste.rgb * ( 0.72 + 0.4 * r + 0.3 * m ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( dot( diffuseColor.rgb, vec3( 0.34 ) ) ) * vec3( 1.25, 1.3, 1.1 ), 0.35 * smoothstep( 0.5, 0.8, m ) ); }\n";
function M(Da, Ea, Fa) {
var Ga = "casca|" + Ea + "|" + Fa, Ha = b.ESPECIES[Ea], Ia = e[Ea].t, Ja = f[Ga]; if (Ja) return Ja;
Ja = new Da.MeshStandardMaterial({ map: Ia.casca, normalMap: Ia["casca-relevo"], roughness: 0.9, metalness: 0 }); Ja.color.setRGB(Ha.casca[0], Ha.casca[1], Ha.casca[2]); Ja.normalScale.set(1.2, 1.2); Ja.name = "planta:casca-foto";
Ja.onBeforeCompile = function (Ka) { c.poeVento(Da, Ka, Fa); Ka.vertexShader = Ka.vertexShader.replace("#include <common>", "varying vec3 vLocal;\n#include <common>").replace("#include <begin_vertex>", "#include <begin_vertex>\nvLocal = position;" + (Ha.palmeira ? "\nvHaste = plHaste;" : "")); if (Ha.palmeira) Ka.vertexShader = "attribute vec4 plHaste;\nvarying vec4 vHaste;\n" + Ka.vertexShader;
Ka.fragmentShader = Ka.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vEsc;\nvarying vec3 vLocal;\n" + (Ha.palmeira ? "varying vec4 vHaste;\n" : "") + c.RUIDO).replace("#include <map_fragment>", "#include <map_fragment>\n" + (Ha.placas ? J : "") + (Ha.palmeira ? L : "") + K).replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>" + (Ha.palmeira ? "\nnormal = normalize( mix( normal, geometryNormal, 0.93 * vHaste.a ) );" : "")).replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n{ float ce = 1.0 - vEsc; reflectedLight.indirectDiffuse *= 0.2 + 1.3 * ce; reflectedLight.indirectSpecular *= ce; reflectedLight.directDiffuse *= vec3( 1.1, 1.02, 0.9 ) * " + v.tronco.toFixed(2) + "; }"); };
Ja.customProgramCacheKey = function () { return "fotocasca:" + (Ha.placas ? 1 : 0) + (Ha.palmeira ? "p" : ""); }; Ja.userData.sombraPlanta = c.sombra(Da, { balanco: Fa }); return (f[Ga] = Ja);
}
function N(Da) { return O(Da, "pompom", function () { var Ea = new Da.MeshStandardMaterial({ vertexColors: true, side: Da.DoubleSide, roughness: 0.6, metalness: 0 }); Ea.color.setRGB(0.76, 0.77, 0.72); Ea.emissive.setRGB(0.045, 0.047, 0.037); return Ea; }); }
function O(Da, Ea, Fa) { return f[Ea] || (f[Ea] = Fa()); }
function P(Da, Ea) { function Fa(Ha, Ia) { return new Da.BufferAttribute(Ha instanceof Float32Array ? Ha : new Float32Array(Ha), Ia); }
var Ga = new Da.BufferGeometry(); Ga.setAttribute("position", Fa(Ea.v, 3)); if (Ea.n) Ga.setAttribute("normal", Fa(Ea.n, 3)); if (Ea.uv) { Ga.setAttribute("uv", Fa(Ea.uv, 2)); Ga.setAttribute("plUv", Ga.attributes.uv); } if (Ea.cor) Ga.setAttribute("color", Fa(Ea.cor, 3)); if (Ea.esc) Ga.setAttribute("hidEsc", Fa(Ea.esc, 1)); if (Ea.ha) Ga.setAttribute("plHaste", Fa(Ea.ha, 4)); if (Ea.ve) Ga.setAttribute("hidVento", Fa(Ea.ve, 3)); Ga.setIndex(Ea.f.BYTES_PER_ELEMENT ? new Da.BufferAttribute(Ea.f, 1) : Ea.f); if (!Ea.n) Ga.computeVertexNormals(); return Ga; }
function Q(Da, Ea, Fa) { var Ga = Fa.E.raio * Fa.k; Ea.boundingSphere = new Da.Sphere(new Da.Vector3(0, Fa.altura * 0.5, 0), Math.sqrt(Ga * Ga + Fa.altura * Fa.altura * 0.3) * 1.15); return Ea; }
function R(Da, Ea, Fa) { return [Da.especie, Math.round((Da.altura || 0) * 100), Da.semente || 7, Ea, Fa].join("|"); }
function S(Da, Ea, Fa, Ga, Ha) {
var Ia = R(Ea, Fa, Ga), Ja = g[Ia]; if (Ja) { Ja.uso = ++ca; return Ja; } if (Ha) return undefined;
return T(Da, Ia, b.pacote(Ea.especie, { altura: Ea.altura, semente: Ea.semente }, Fa, Ga), Fa, Ga);
}
function T(Da, Ea, Fa, Ga, Ha) {
var Ia = Fa.A, Ja = { k: Ea, A: Ia, uso: ++ca, n: 0, geos: [] }, Ka = Fa.folhas, La = Ka, Ma; Ia.E = b.ESPECIES[Ia.id];
if (Ga === "tronco") { Ja.casca = Q(Da, P(Da, Fa.lenho), Ia); Ja.terra = P(Da, Fa.terra); Ja.geos.push(Ja.casca, Ja.terra); if (Ha < 2) { Ja.secas = da(Da, Ia, Ha); if (Ja.secas) Ja.geos.push(Ja.secas.geo); } }
else if (Ga === "folha") { Ma = Q(Da, P(Da, Fa.molde), Ia); Ma.setAttribute("hidEsc", new Da.InstancedBufferAttribute(Ka.escuro, 1)); Ma.setAttribute("hidVento", new Da.InstancedBufferAttribute(Ka.vento, 3)); Ma.setAttribute("hidFolha", new Da.InstancedBufferAttribute(Ka.desenho, 1)); Ja.geo = Ma; Ja.matriz = new Da.InstancedBufferAttribute(Ka.matriz, 16); Ja.cor = Ka.cor ? new Da.InstancedBufferAttribute(Ka.cor, 3) : null; Ja.n = Ka.n; Ja.geos.push(Ma); }
else if (Ga === "flor" && Ia.E.flor && Ia.E.flor.arranjo) { Ma = Q(Da, P(Da, Fa.molde), Ia); Ma.setAttribute("hidEsc", new Da.InstancedBufferAttribute(La.escuro, 1)); Ma.setAttribute("hidVento", new Da.InstancedBufferAttribute(La.vento, 3)); Ma.setAttribute("hidFolha", new Da.InstancedBufferAttribute(La.desenho, 1)); Ja.geo = Ma; Ja.matriz = new Da.InstancedBufferAttribute(La.matriz, 16); Ja.n = La.n; Ja.petala = true; Ja.geos.push(Ma);
Fa.juntos.forEach(function (Ta) { _(Da, Ja, Ta[0], Ta[1], Ia); }); }
else if (Fa.lista) { var Na = Ia.E[Ga], Oa = Na.tipo === "pompom", Pa = Fa.lista, Qa = new Float32Array(Pa.length * 3), Ra;
if (!Oa) for (Ra = 0; Ra < Pa.length; Ra++) { var Sa = aa(Na, Pa[Ra].k); Qa[Ra * 3] = Sa[0]; Qa[Ra * 3 + 1] = Sa[1]; Qa[Ra * 3 + 2] = Sa[2]; }
Ja.geo = Q(Da, Fa.molde ? P(Da, Fa.molde) : new Da.SphereGeometry(1, Ha ? 7 : 20, Ha ? 5 : 13), Ia); Ja.matriz = ba(Da, Pa); Ja.cor = new Da.InstancedBufferAttribute(Qa, 3); Ja.n = Pa.length; Ja.flor = Oa; Ja.geos.push(Ja.geo);
Fa.juntos.forEach(function (Ta) { _(Da, Ja, Ta[0], Ta[1], Ia); }); }
g[Ea] = Ja; h.push(Ea); return Ja;
}
var U = { w: [], pedidos: {}, n: 0, falhou: false, sono: 0, feitos: 0, MAX: 4 };
function V() { U.w.forEach(function (Da) { if (Da) Da.terminate(); }); U.w = []; U.pedidos = {}; U.n = 0; }
function W(Da) {
if (U.w[Da]) return U.w[Da]; var Ea = new a.Worker("js/plantafotoworker.js" + (a.ORCAPRO_VER ? "?v=" + a.ORCAPRO_VER : ""));
Ea.onmessage = function (Fa) { var Ga = Fa.data || {}, Ha = U.pedidos[Ga.k]; if (!Ha) return; delete U.pedidos[Ga.k]; U.n--; if (Ga.erro || !Ga.D) { X(Ha, Ga.erro); return; } if (!g[Ga.k]) T(Ha.THREE, Ga.k, Ga.D, Ha.parte, Ha.nivel); U.feitos++; Y(); Ha.aviso(); };
Ea.onerror = function (Fa) { if (Fa && Fa.preventDefault) Fa.preventDefault(); var Ga = Object.keys(U.pedidos)[0]; X(Ga && U.pedidos[Ga], Fa && Fa.message); }; return (U.w[Da] = Ea);
}
function X(Da, Ea) { U.falhou = true; V(); try { console.warn("Plantas: calculando na tela (" + (Ea || "sem processo paralelo") + ")"); } catch (Fa) { } if (Da) Da.aviso(); }
function Y() { if (U.sono) clearTimeout(U.sono); U.sono = setTimeout(function () { U.sono = 0; if (U.n) Y(); else V(); }, 20000); }
function Z(Da, Ea, Fa, Ga, Ha) {
if (U.falhou || typeof a.Worker === "undefined" || !a.location || !/^https?:$/.test(a.location.protocol)) return false;
var Ia = R(Ea, Fa, Ga), Ja = 0, Ka = 0, La = Ia.split("|").slice(0, 3).join("|"); if (g[Ia] || U.pedidos[Ia] || U.n >= U.MAX) return true;
for (; Ja < La.length; Ja++) Ka = (Ka * 31 + La.charCodeAt(Ja)) % 9973;
try { W(Ka % 2).postMessage({ k: Ia, id: Ea.especie, o: { altura: Ea.altura, semente: Ea.semente }, parte: Fa, nivel: Ga }); } catch (Ma) { X(null, Ma && Ma.message); return false; }
U.pedidos[Ia] = { THREE: Da, parte: Fa, nivel: Ga, aviso: Ha }; U.n++; Y(); return true;
}
function _(Da, Ea, Fa, Ga, Ha) { var Ia = { geo: Q(Da, P(Da, Fa), Ha), matriz: ba(Da, Ga), n: Ga.length }; (Ea.juntos = Ea.juntos || []).push(Ia); Ea.geos.push(Ia.geo); }
var $ = [[0.9, [0.012, 0.004, 0.012]], [0.06, [0.1, 0.012, 0.02]], [0.04, [0.1, 0.17, 0.025]]];
function aa(Da, Ea) { var Fa = Da.cores || $, Ga; for (Ga = 0; Ga < Fa.length - 1; Ga++) { if (Ea < Fa[Ga][0]) break; Ea -= Fa[Ga][0]; } return Fa[Ga][1]; }
function ba(Da, Ea) { var Fa = new Float32Array(Ea.length * 16), Ga = new Da.Matrix4(), Ha = new Da.Quaternion(), Ia = new Da.Quaternion(), Ja = new Da.Vector3(0, 1, 0), Ka = new Da.Vector3(), La = new Da.Vector3(), Ma = new Da.Vector3(); Ea.forEach(function (Na, Oa) { Ha.setFromUnitVectors(Ja, Ka.set(Na.n[0], Na.n[1], Na.n[2])).multiply(Ia.setFromAxisAngle(Ja, Na.k * 6.283)); Ga.compose(Ma.set(Na.p[0], Na.p[1], Na.p[2]), Ha, La.set(Na.s, Na.s, Na.s)).toArray(Fa, Oa * 16); }); return new Da.InstancedBufferAttribute(Fa, 16); }
var ca = 0;
function da(Da, Ea, Fa) {
if (Ea.E.palmeira && Ea.E.palmeira.hastes) return null;
var Ga = Ea.E.palmeira, Ha = Ga ? 0.1 : 1, Ia = Ga ? 90 : Fa ? 220 : 620, Ja = P(Da, b.folha(Fa ? 1 : 3, 0, Ea.E, Fa + 1)), Ka = new Float32Array(Ia * 16), La = new Float32Array(Ia * 3), Ma = new Float32Array(Ia), Na = 313, Oa, Pa = new Da.Matrix4(), Qa = new Da.Quaternion(), Ra = new Da.Euler(), Sa = new Da.Vector3(), Ta = new Da.Vector3(), Ua = Ea.E.media || [0.046, 0.109, 0.028], Va = Ea.k * (Ea.E.terra ? Ea.E.terra / 1.15 : Ea.E.u || 1); function Wa() { Na = (Na * 16807) % 2147483647; return Na / 2147483647; }
for (Oa = 0; Oa < Ia; Oa++) { var Xa = Wa() * 6.283, Ya = 0.12 + 1.2 * Math.sqrt(Wa()), Za = (0.04 + 0.028 * Wa()) * (Ea.E.folha[0] + Ea.E.folha[1]) / 0.062, _a = 0.6 + 0.5 * Wa(), $a = Wa(); Ra.set((Wa() - 0.5) * 0.7 * Ha, Wa() * 6.283, (Wa() - 0.5) * 0.9 * Ha); Sa.set(Math.cos(Xa) * Ya * Va, 0.045 * Math.min(1, Va * 1.2) + 0.05 * Math.exp(-Ya * Ya * 9) + 0.01 * Wa(), Math.sin(Xa) * Ya * Va); Ta.set(Za * Ea.E.larga, Za * (Wa() < 0.5 ? 1.6 : -1.6) * (Ga ? 0.15 : 1), Za); Pa.compose(Sa, Qa.setFromEuler(Ra), Ta).toArray(Ka, Oa * 16); Ma[Oa] = 3 + (Wa() * 5 | 0); La[Oa * 3] = (2.5 + 1.5 * $a) * _a * 0.046 / Ua[0]; La[Oa * 3 + 1] = (0.62 + 0.3 * $a) * _a * 0.109 / Ua[1]; La[Oa * 3 + 2] = (1.1 + 0.5 * $a) * _a * 0.028 / Ua[2]; }
Ja.setAttribute("hidFolha", new Da.InstancedBufferAttribute(Ma, 1)); Ja.boundingSphere = new Da.Sphere(new Da.Vector3(), 1.5 * Va); return { geo: Ja, matriz: new Da.InstancedBufferAttribute(Ka, 16), cor: new Da.InstancedBufferAttribute(La, 3), n: Ia };
}
var ea = {}, fa = 0, ga = [2048, 1024, 512];
var ha = "varying vec3 vSol;\nuniform mat4 uSolMat;\n#include <common>", ia = "#include <begin_vertex>\n{ vec4 ps = vec4( position, 1.0 );\n#ifdef USE_INSTANCING\n ps = instanceMatrix * ps;\n#endif\n vSol = ( uSolMat * ps ).xyz; }";
var ja = "#include <common>\nvarying vec3 vSol;\nuniform sampler2D uSolMapa;\nuniform vec3 uSolDir;\nuniform vec2 uSolFolga;\n" +
"float plTem( vec2 u, float z ) { return step( z, dot( texture2D( uSolMapa, u ), vec4( 255.0 / 256.0 / ( 256.0 * 256.0 * 256.0 ), 255.0 / 256.0 / ( 256.0 * 256.0 ), 255.0 / 256.0 / 256.0, 255.0 / 256.0 ) ) ); }\n" +
"float plSol( vec3 d ) { if ( dot( d, normalize( ( viewMatrix * vec4( uSolDir, 0.0 ) ).xyz ) ) < 0.998 || vSol.x < 0.01 || vSol.y < 0.01 || vSol.x > 0.99 || vSol.y > 0.99 ) return 1.0; float z = vSol.z - uSolFolga.x, t = uSolFolga.y, s = 0.0; vec2 q = vSol.xy / t - 0.5, f = fract( q ), b = ( floor( q ) + 0.5 ) * t;\n" +
" for ( int j = -1; j < 3; j ++ ) for ( int i = -1; i < 3; i ++ ) s += plTem( b + vec2( float( i ), float( j ) ) * t, z ) * ( i < 0 ? 1.0 - f.x : i > 1 ? f.x : 1.0 ) * ( j < 0 ? 1.0 - f.y : j > 1 ? f.y : 1.0 ); return s / 9.0; }\n";
function ka(Da, Ea, Fa) {
var Ga = Fa.mats[Ea.uuid], Ha = Ea.userData, Ia = Ea.onBeforeCompile, Ja = Ea.customProgramCacheKey; if (Ga) return Ga;
Ea.userData = {}; Ga = Ea.clone(); Ea.userData = Ga.userData = Ha; Ga.defines = Object.assign({}, Ea.defines);
Ga.onBeforeCompile = function (Ka) { if (Ia) Ia.call(Ea, Ka); for (var La in Fa.un) Ka.uniforms[La] = Fa.un[La]; Ka.vertexShader = Ka.vertexShader.replace("#include <common>", ha).replace("#include <begin_vertex>", ia);
Ka.fragmentShader = Ka.fragmentShader.replace("#include <common>", ja).replace("#include <lights_fragment_begin>", Da.ShaderChunk.lights_fragment_begin.replace(/(getDirectionalLightInfo\([^;]*;)/, "$1\n directLight.color *= plSol( directLight.direction );")); };
Ga.customProgramCacheKey = function () { return "sol:" + (Ja ? Ja.call(Ea) : ""); }; return (Fa.mats[Ea.uuid] = Ga);
}
function la(Da, Ea, Fa, Ga) {
var Ha = Fa.rt || (Fa.rt = new Da.WebGLRenderTarget(Fa.lado, Fa.lado, { minFilter: Da.NearestFilter, magFilter: Da.NearestFilter })), Ia = new Da.Scene(), Ja = Ga[0].esfera, Ka = Ja.radius, La = Ja.center, Ma = new Da.OrthographicCamera(-Ka, Ka, Ka, -Ka, 0.01, Ka * 3), Na = c.vento(Da).value, Oa = Na.z, Pa = new Da.Color(), Qa = Ea.getClearAlpha(), Ra = Ea.getRenderTarget(), Sa = { se: Ea.shadowMap.enabled, au: Ea.shadowMap.autoUpdate, xr: Ea.xr.enabled, cp: Ea.clippingPlanes, ac: Ea.autoClear };
Ma.up.set(Math.abs(Fa.dir.y) > 0.95 ? 1 : 0, Math.abs(Fa.dir.y) > 0.95 ? 0 : 1, 0); Ma.position.copy(La).addScaledVector(Fa.dir, Ka * 1.5); Ma.lookAt(La); Ma.updateMatrixWorld();
Ga.forEach(function (Ta) { var Ua = Ta.matriz ? new Da.InstancedMesh(Ta.geo, Ta.mat, 0) : new Da.Mesh(Ta.geo, Ta.mat); if (Ta.matriz) { Ua.instanceMatrix = Ta.matriz; Ua.count = Ta.n; } Ua.frustumCulled = false; Ia.add(Ua); });
Ea.getClearColor(Pa); Na.z = 0; Ea.shadowMap.enabled = Ea.shadowMap.autoUpdate = Ea.xr.enabled = false; Ea.clippingPlanes = []; Ea.autoClear = true;
try { Ea.setRenderTarget(Ha); Ea.setClearColor(0xffffff, 1); Ea.clear(); Ea.render(Ia, Ma); } finally { Ea.setRenderTarget(Ra); Ea.setClearColor(Pa, Qa); Ea.shadowMap.enabled = Sa.se; Ea.shadowMap.autoUpdate = Sa.au; Ea.xr.enabled = Sa.xr; Ea.clippingPlanes = Sa.cp; Ea.autoClear = Sa.ac; Na.z = Oa; }
Fa.un.uSolMapa.value = Ha.texture; Fa.un.uSolMat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(Ma.projectionMatrix).multiply(Ma.matrixWorldInverse); Fa.un.uSolFolga.value.set((Fa.nivel ? 0.035 : 0.014) * Math.max(0.3, Math.min(1, Ka / 2.5)) / (Ka * 3), 1 / Fa.lado);
}
var ma = null, na = null, oa = null;
function pa(Da, Ea, Fa, Ga) {
if (!Fa || !Ga.length) return false; if (!ma) { ma = new Da.Vector3(); na = new Da.Vector3(); oa = new Da.Matrix4(); } var Ha = 0, Ia = false, Ja = {}; fa++;
na.setFromMatrixPosition(Fa.matrixWorld).sub(ma.setFromMatrixPosition(Fa.target.matrixWorld)).normalize();
Ga.forEach(function (Ma) {
var Na = g[Ma.userData.pacote]; if (!Na) return; var Oa = Ma.userData.pacote.split("|"), Pa = +Oa[4], Qa = Oa.slice(0, 3).join("|"), Ra = ma.copy(na).transformDirection(oa.copy(Ma.matrixWorld).invert()), Sa = 50, Ta = Math.round(Ra.x * Sa), Ua = Math.round(Ra.y * Sa), Va = Math.round(Ra.z * Sa), Wa = [Qa, Pa, Ta, Ua, Va].join("|"), Xa = ea[Wa];
var Ya = g[Qa + "|folha|" + Pa], Za = g[Qa + "|tronco|" + Pa]; if (!Ya && !Za) return; var _a = 0; Ga.forEach(function (db) { if (db.userData.pacote === Qa + "|folha|" + Pa && db.children[0]) _a = Math.max(_a, db.children[0].count); }); var $a = (Za ? 1 : 0) + "|" + Math.round(_a / (Ya && Ya.n || 1) * 25) + "|" + Ga.some(function (db) { return db.userData.pacote === Qa + "|flor|" + Pa; });
if (!Xa) Xa = ea[Wa] = { dir: new Da.Vector3(Ta, Ua, Va).normalize(), nivel: Pa, lado: ga[Pa], mats: {}, un: { uSolMapa: { value: null }, uSolMat: { value: new Da.Matrix4().set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1) }, uSolDir: { value: new Da.Vector3() }, uSolFolga: { value: new Da.Vector2() } } };
Xa.uso = fa; Ja[Wa] = 1;
Xa.un.uSolDir.value.copy(na); if (Ma.userData.sol !== Wa) { Ma.userData.sol = Wa; Ma.children.forEach(function (db) { db.userData.semSol = db.userData.semSol || db.material; db.material = ka(Da, db.userData.semSol, Xa); }); }
if (Xa.marca !== $a) { if (Ha) { Ia = true; return; } Ha++; Xa.marca = $a; var ab = []; if (Ya && _a) { var bb = null; Ga.forEach(function (db) { if (!bb && db.userData.pacote === Qa + "|folha|" + Pa && db.children[0]) bb = db.children[0]; }); if (bb) ab.push({ geo: Ya.geo, mat: bb.customDepthMaterial, matriz: Ya.matriz, n: _a, esfera: Ya.geo.boundingSphere }); } var cb = g[Qa + "|flor|" + Pa]; if (cb && cb.petala) Ga.some(function (db) { if (db.userData.pacote !== Qa + "|flor|" + Pa || !db.children[0]) return false; ab.push({ geo: cb.geo, mat: db.children[0].customDepthMaterial, matriz: cb.matriz, n: db.children[0].count, esfera: cb.geo.boundingSphere }); return true; }); if (Za) ab.push({ geo: Za.casca, mat: qa(Da), esfera: Za.casca.boundingSphere }); if (ab.length) la(Da, Ea, Xa, ab); }
});
for (var Ka in ea) if (!Ja[Ka] && fa - ea[Ka].uso > 90) { if (ea[Ka].rt) ea[Ka].rt.dispose(); for (var La in ea[Ka].mats) ea[Ka].mats[La].dispose(); delete ea[Ka]; }
return Ia;
}
function qa(Da) { return O(Da, "sombralisa", function () { return c.sombra(Da, { balanco: 0 }); }); }
function ra(Da) { Da.raycast = function () {}; Da.userData.sem2d = Da.userData.semIfc = Da.userData.famPremium = true; Da.receiveShadow = true; return Da; }
function sa(Da, Ea, Fa, Ga, Ha, Ia) { var Ja = new Da.InstancedMesh(Ea, Fa, 0); Ja.instanceMatrix = Ga; Ja.count = Ha; if (Ia) Ja.instanceColor = Ia; return ra(Ja); }
function ta(Da, Ea, Fa, Ga, Ha, Ia, Ja) {
var Ka = Fa === "tronco" ? 1 : Ha[Fa] == null ? (Fa === "folha" ? 1 : 0) : Ha[Fa]; if (!Ka) return null;
var La = S(Da, Ea, Fa, Ga, Ja), Ma = Ea.especie, Na = b.ESPECIES[Ma], Oa = e[Ma].t, Pa, Qa, Ra; if (La === undefined) return undefined;
Pa = new Da.Group(); Pa.name = "planta-foto"; Pa.userData.sem2d = Pa.userData.semIfc = true; Pa.userData.pacote = La.k; Pa.userData.parte = Ka; if (Fa !== "tronco" && !La.n) return Pa;
if (Fa === "tronco") { Qa = ra(new Da.Mesh(La.casca, M(Da, Ma, Ia))); Qa.castShadow = true; Qa.customDepthMaterial = Qa.material.userData.sombraPlanta; Pa.add(Qa);
if (Ea.terra !== false) { Qa = ra(new Da.Mesh(La.terra, O(Da, "terra|" + (Na.cascaDe || Na.pasta), function () { var Sa = new Da.MeshStandardMaterial({ map: Oa.casca, normalMap: Oa["casca-relevo"], roughness: 1, metalness: 0 }); Sa.color.setRGB(0.15, 0.085, 0.052); Sa.normalScale.set(2.2, 2.2); return Sa; }))); Pa.add(Qa);
if (La.secas) { Ra = sa(Da, La.secas.geo, O(Da, "secas|" + Ma, function () { var Sa = new Da.MeshStandardMaterial({ map: Oa.folha, alphaMap: Oa.contorno, alphaTest: 0.5, side: Da.DoubleSide, roughness: 0.9, metalness: 0 }); Sa.onBeforeCompile = function (Ta) { Ta.vertexShader = Ta.vertexShader.replace("#include <common>", "attribute float hidFolha;\n#include <common>").replace("#include <uv_vertex>", s); }; Sa.customProgramCacheKey = function () { return "fotosecas"; }; return Sa; }), La.secas.matriz, La.secas.n, La.secas.cor); Pa.add(Ra); } }
} else if (Fa === "folha") { Ra = sa(Da, La.geo, z(Da, Ma, (Ha.tom || [1, 1, 1]).concat([Ia])), La.matriz, La.n, La.cor); Ra.castShadow = true; Ra.customDepthMaterial = Ra.material.userData.sombraPlanta; Pa.add(Ra); }
else { Ra = sa(Da, La.geo, La.petala ? z(Da, Ma, [1, 1, 1, Ia], true) : La.flor ? N(Da) : O(Da, "fruto", function () { return new Da.MeshPhysicalMaterial({ roughness: 0.22, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.12 }); }), La.matriz, La.n, La.flor || La.petala ? null : La.cor); Ra.castShadow = true; if (La.petala) Ra.customDepthMaterial = Ra.material.userData.sombraPlanta; Pa.add(Ra);
(La.juntos || []).forEach(function (Sa) { var Ta = sa(Da, Sa.geo, O(Da, "botao", function () { return new Da.MeshStandardMaterial({ vertexColors: true, side: Da.DoubleSide, roughness: 0.5, metalness: 0 }); }), Sa.matriz, Sa.n); Ta.castShadow = true; Pa.add(Ta); }); }
ua(Pa, 1); return Pa;
}
function ua(Da, Ea) { var Fa = g[Da.userData.pacote]; if (!Fa || !Fa.n || !Da.children[0]) return; var Ga = Math.min(1, Da.userData.parte) * Ea; Da.children[0].count = Math.max(1, Math.round(Fa.n * Ga)); (Fa.juntos || []).forEach(function (Ha, Ia) { if (Da.children[Ia + 1]) Da.children[Ia + 1].count = Math.max(1, Math.round(Ha.n * Ga)); }); }
function va(Da, Ea) { if (h.length <= (Ea || 24)) return; h.sort(function (Fa, Ga) { return g[Fa].uso - g[Ga].uso; }); h = h.filter(function (Fa) { if (Da[Fa] || h.length - wa <= (Ea || 24)) return true; wa++; g[Fa].geos.forEach(function (Ga) { Ga.dispose(); }); delete g[Fa]; return false; }); wa = 0; }
var wa = 0;
var xa = 64, ya = {};
function za(Da, Ea) {
if (ya[Da]) return ya[Da]; var Fa = 48, Ga = a.document.createElement("canvas"), Ha, Ia, Ja = [], Ka, La, Ma, Na, Oa; Ga.width = Fa * 8; Ga.height = xa; Ha = Ga.getContext("2d"); Ha.drawImage(Ea.image, 0, 0, Fa * 8, xa); Ia = Ha.getImageData(0, 0, Fa * 8, xa).data;
for (Ka = 0; Ka < 8; Ka++) { Ja.push([]); for (La = 0; La < xa; La++) { Na = -1; Oa = -1; for (Ma = 0; Ma < Fa; Ma++) if (Ia[((xa - 1 - La) * Fa * 8 + Ka * Fa + Ma) * 4 + 1] > 127) { if (Na < 0) Na = Ma; Oa = Ma + 1; } Ja[Ka].push(Na < 0 ? null : [Na / Fa, Oa / Fa]); } }
return (ya[Da] = Ja);
}
function Aa(Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka, La) {
var Ma = Ea ? Ea.E : Da.E, Na = b.folhas(Da, 0, Ea), Oa = b.folha(Na.linhas, Ea ? Da.E.flor.crespo : 0, Ma, 0), Pa = Oa.v.length / 3, Qa = Math.round(Na.n * Math.min(1, La)), Ra, Sa, Ta, Ua = 1, Va, Wa = Na.matriz, Xa = new Array(3), Ya = new Array(3);
while (Ua < Pa && Math.abs(Oa.uv[Ua * 2 + 1] - Oa.uv[1]) < 1e-6) Ua++;
for (Ra = 0; Ra < Qa; Ra++) { var Za = Ga.length / 3, _a = Math.floor(Na.desenho[Ra]) % 8, $a = Na.cor ? 1 : 0.88 + 0.24 * Math.abs(Math.sin(Ra * 12.9898)); Va = Ra * 16; $a *= 1 - 0.25 * Na.escuro[Ra];
for (Sa = 0; Sa < Pa; Sa++) { var ab = Sa - Sa % Ua, bb = Oa.uv[Sa * 2 + 1], cb = Fa[_a][Math.max(0, Math.min(xa - 1, Math.floor(bb * xa)))] || [0.5, 0.5], db = Math.max(0.01, Math.min(0.99, cb[0] + (cb[1] - cb[0]) * (Ua > 1 ? (Sa - ab) / (Ua - 1) : 0.5))), eb = Ua > 1 ? Math.max(0, Math.min(Ua - 1.0001, (db - Oa.uv[ab * 2]) / (Oa.uv[(ab + Ua - 1) * 2] - Oa.uv[ab * 2]) * (Ua - 1))) : 0, fb = ab + Math.floor(eb), gb = Math.min(ab + Ua - 1, fb + 1), hb = eb - Math.floor(eb);
for (Ta = 0; Ta < 3; Ta++) { Xa[Ta] = Oa.v[fb * 3 + Ta] * (1 - hb) + Oa.v[gb * 3 + Ta] * hb; Ya[Ta] = Oa.n[fb * 3 + Ta] * (1 - hb) + Oa.n[gb * 3 + Ta] * hb; }
for (Ta = 0; Ta < 3; Ta++) { Ga.push(Wa[Va + Ta] * Xa[0] + Wa[Va + 4 + Ta] * Xa[1] + Wa[Va + 8 + Ta] * Xa[2] + Wa[Va + 12 + Ta]); Ha.push(Wa[Va + Ta] * Ya[0] + Wa[Va + 4 + Ta] * Ya[1] + Wa[Va + 8 + Ta] * Ya[2]); Ja.push($a * (Na.cor ? Na.cor[Ra * 3 + Ta] : 1)); }
Ia.push((_a + db) / 8, bb); }
Oa.f.forEach(function (ib) { Ka.push(Za + ib); }); }
}
function Ba(Da, Ea, Fa, Ga) {
var Ha = Da.especie, Ia = b.ESPECIES[Ha], Ja = e[Ha], Ka, La = [], Ma = [], Na = [], Oa = [], Pa = [], Qa, Ra, Sa, Ta, Ua; if (!Ja || !Ja.ok) return null; var Va = Ea === "tronco" ? 1 : Fa[Ea] == null ? (Ea === "folha" ? 1 : 0) : Fa[Ea]; if (!Va) return [];
Ka = b.gerar(Ha, { altura: Da.altura, semente: Da.semente }); function Wa(Eb, Fb) { return { count: Eb.length / Fb, getX: function (Gb) { return Eb[Gb * Fb]; }, getY: function (Gb) { return Eb[Gb * Fb + 1]; }, getZ: function (Gb) { return Eb[Gb * Fb + 2]; } }; }
function Xa(Eb, Fb, Gb, Hb, Ib) { var Jb = Ga.parametros(Eb, Fb, Gb, Hb ? { tipo: "imagem", imagem: Hb.image, repeat: [1, 1], offset: [0, 0] } : null, Ib), Kb = { attributes: { position: Wa(La, 3), normal: Wa(Ma, 3), color: Wa(Oa, 3) }, index: { count: Pa.length, getX: function (Lb) { return Pa[Lb]; } } }; if (Hb) Kb.attributes.uv = Wa(Na, 2); return { chave: "plantafoto|" + Ha + "|" + Eb + "|" + Fb.join(), params: Jb, geo: Kb }; }
if (Ea === "tronco") { var Ya = b.lenho(Ka, 1); La = Ya.v; Ma = Ya.n; Na = Ya.uv; Pa = Ya.f; for (Qa = 0; Qa < Ya.esc.length; Qa++) { Ta = 1 - 0.3 * Ya.esc[Qa]; Oa.push(Ta, Ta, Ta); }
if (!Ya.ha) return [Xa("Casca: " + Ha, Ia.casca.map(function (Eb) { return Eb * 1.15; }), 0.93, Ja.t.casca)];
var Za = Pa, _a = [], $a = []; for (Qa = 0; Qa < Za.length; Qa += 3) (Ya.ha[Za[Qa] * 4 + 3] > 0.5 ? $a : _a).push(Za[Qa], Za[Qa + 1], Za[Qa + 2]);
for (Qa = 0; Qa < Ya.esc.length; Qa++) if (Ya.ha[Qa * 4 + 3] > 0.5) for (Ra = 0; Ra < 3; Ra++) Oa[Qa * 3 + Ra] *= Ya.ha[Qa * 4 + Ra] * 1.35;
var ab = []; if (_a.length) { Pa = _a; ab.push(Xa("Casca: " + Ha, Ia.casca.map(function (Eb) { return Eb * 1.15; }), 0.93, Ja.t.casca)); } if ($a.length) { Pa = $a; ab.push(Xa("Haste: " + Ha, [1, 1, 1], 0.6, null, 1)); } return ab; }
var bb = Ea === "flor" && Ia.flor && Ia.flor.arranjo ? b.petalas(Ka, Ia.flor) : null;
if (Ea === "folha" || bb) {
if (!(bb ? bb.E : Ia).contorno) { var cb = Ja.t[bb ? "petala-contorno" : "contorno"], db = bb ? bb.E.cor : Ia.cor, eb = Fa.tom || [1, 1, 1]; Aa(Ka, bb, za((bb ? "petala|" : "folha|") + Ha, cb), La, Ma, Na, Oa, Pa, Va);
return [Xa((bb ? "Pétala: " : "Folha: ") + Ha, bb ? db.map(function (Eb) { return Eb * Math.min(1.6, 1.9 / Math.max(db[0], db[1], db[2])); }) : Ga.copaNoRender([db[0] * eb[0], db[1] * eb[1], db[2] * eb[2]]), 0.55, Ja.t[bb ? "petala-folha" : "folha"])]; }
if (bb) { Ia = bb.E; Fa = {}; } var fb = bb ? bb.n : Ka.n, gb = Math.round(Math.min(fb * 0.34, 30000) * Math.min(1, Va)), hb = Math.pow(fb / Math.min(fb * 0.34, 30000), 0.45), ib = bb ? bb.F : Ka.folhas, jb = [0, 0.18, 0.42, 0.68, 0.88, 1], kb = Fa.tom || [1, 1, 1];
var lb = bb && b.ESPECIES[Ha].flor.corola ? b.corola(1, b.ESPECIES[Ha].flor.corola) : null;
if (lb) for (Qa = 0; Qa < gb; Qa++) { Sa = Qa * b.CAMPOS; var mb = La.length / 3, nb = ib[Sa + 9] * hb, ob = [ib[Sa + 3], ib[Sa + 4], ib[Sa + 5]], pb = [ib[Sa + 6], ib[Sa + 7], ib[Sa + 8]], qb = [pb[1] * ob[2] - pb[2] * ob[1], pb[2] * ob[0] - pb[0] * ob[2], pb[0] * ob[1] - pb[1] * ob[0]];
for (Ra = 0; Ra < lb.v.length / 3; Ra++) { for (Ua = 0; Ua < 3; Ua++) { La.push(ib[Sa + Ua] + (qb[Ua] * lb.v[Ra * 3] + pb[Ua] * lb.v[Ra * 3 + 1] + ob[Ua] * lb.v[Ra * 3 + 2]) * nb); Ma.push(qb[Ua] * lb.n[Ra * 3] + pb[Ua] * lb.n[Ra * 3 + 1] + ob[Ua] * lb.n[Ra * 3 + 2]); Oa.push(0.9 + 0.2 * (ib[Sa + 11] * 7.31 % 1)); } Na.push((ib[Sa + 10] + lb.uv[Ra * 2]) / 8, lb.uv[Ra * 2 + 1]); } lb.f.forEach(function (Eb) { Pa.push(mb + Eb); }); }
else for (Qa = 0; Qa < gb; Qa++) { Sa = Qa * b.CAMPOS; var rb = Ia.contorno[ib[Sa + 10]], sb = ib[Sa + 9] * hb, tb = [ib[Sa + 3], ib[Sa + 4], ib[Sa + 5]], ub = [ib[Sa + 6], ib[Sa + 7], ib[Sa + 8]], vb = [ub[1] * tb[2] - ub[2] * tb[1], ub[2] * tb[0] - ub[0] * tb[2], ub[0] * tb[1] - ub[1] * tb[0]], wb = La.length / 3; Ta = (0.86 + 0.28 * (ib[Sa + 11] * 7.31 % 1)) * (1 - 0.25 * Math.max(0, 1 - ib[Sa + 12]));
for (Ra = 0; Ra < 6; Ra++) for (Ua = 0; Ua < 2; Ua++) { var xb = rb[Ra * 2 + Ua], yb = jb[Ra], zb = (Math.abs(xb) * 0.14 - 0.16 * yb * yb) * sb, Ab; for (Ab = 0; Ab < 3; Ab++) { La.push(ib[Sa + Ab] + tb[Ab] * yb * sb + ub[Ab] * zb + vb[Ab] * xb * 0.5 * sb * Ia.larga); Ma.push(ub[Ab] + tb[Ab] * 0.3 * yb); Oa.push(Ta); } Na.push((ib[Sa + 10] + 0.5 + xb * 0.98) / 8, 0.03 + yb * 0.955); }
for (Ra = 0; Ra < 5; Ra++) { Ab = wb + Ra * 2; Pa.push(Ab, Ab + 2, Ab + 1, Ab + 1, Ab + 2, Ab + 3); } }
return [Xa((bb ? "Pétala: " : "Folha: ") + Ha, bb ? [Ia.cor[0] * 1.6, Ia.cor[1] * 1.6, Ia.cor[2] * 1.6] : Ga.copaNoRender([Ia.cor[0] * kb[0], Ia.cor[1] * kb[1], Ia.cor[2] * kb[2]]), 0.6, Ja.t[bb ? "petala-folha" : "folha"])];
}
var Bb = Ia[Ea]; if (!Bb) return []; if (Bb.tipo === "pompom") {
var Cb = b.florada(Ka, Bb), Db = function (Eb, Fb) { Eb.slice(0, Math.round(Math.min(1400, Eb.length * Math.min(1, Va)))).forEach(function (Gb) { var Hb = La.length / 3, Ib = Gb.n, Jb = Math.abs(Ib[0]) > 0.8 ? [0, 0, 1] : [1, 0, 0], Kb, Lb, Mb; Kb = [Jb[1] * Ib[2] - Jb[2] * Ib[1], Jb[2] * Ib[0] - Jb[0] * Ib[2], Jb[0] * Ib[1] - Jb[1] * Ib[0]]; Lb = Math.sqrt(Kb[0] * Kb[0] + Kb[1] * Kb[1] + Kb[2] * Kb[2]) || 1; Kb = Kb.map(function (Nb) { return Nb / Lb; }); Jb = [Ib[1] * Kb[2] - Ib[2] * Kb[1], Ib[2] * Kb[0] - Ib[0] * Kb[2], Ib[0] * Kb[1] - Ib[1] * Kb[0]];
for (Mb = 0; Mb < Fb.v.length; Mb += 3) { for (Lb = 0; Lb < 3; Lb++) La.push(Gb.p[Lb] + (Jb[Lb] * Fb.v[Mb] + Ib[Lb] * Fb.v[Mb + 1] + Kb[Lb] * Fb.v[Mb + 2]) * Gb.s); for (Lb = 0; Lb < 3; Lb++) Ma.push(Jb[Lb] * Fb.n[Mb] + Ib[Lb] * Fb.n[Mb + 1] + Kb[Lb] * Fb.n[Mb + 2]); Oa.push(Fb.cor[Mb], Fb.cor[Mb + 1], Fb.cor[Mb + 2]); } Fb.f.forEach(function (Nb) { Pa.push(Hb + Nb); }); }); };
Db(Cb.flores, b.pompom(1)); Db(Cb.botoes, b.botao(1)); return [Xa("Flor: " + Ha, [0.93, 0.93, 0.88], 0.6, null, 1)];
}
b.frutos(Ka, Bb).slice(0, 1400).forEach(function (Eb) { var Fb = La.length / 3, Gb, Hb; for (Gb = 0; Gb <= 6; Gb++) for (Hb = 0; Hb < 9; Hb++) { var Ib = Gb / 6 * Math.PI, Jb = Hb / 9 * 6.283185, Kb = [Math.sin(Ib) * Math.cos(Jb), Math.cos(Ib), Math.sin(Ib) * Math.sin(Jb)]; La.push(Eb.p[0] + Kb[0] * Eb.s, Eb.p[1] + Kb[1] * Eb.s, Eb.p[2] + Kb[2] * Eb.s); Ma.push(Kb[0], Kb[1], Kb[2]); Oa.push(1, 1, 1); } for (Gb = 0; Gb < 6; Gb++) for (Hb = 0; Hb < 9; Hb++) { var Lb = Fb + Gb * 9 + Hb, Mb = Fb + Gb * 9 + (Hb + 1) % 9; Pa.push(Lb, Mb, Lb + 9, Mb, Mb + 9, Lb + 9); } });
return [Xa("Fruto: " + Ha, Bb.cores ? Bb.cores[0][1] : [0.012, 0.005, 0.012], 0.25, null, 1)];
}
var Ca = { temGrama: E, prontaGrama: F, grama: H, chaoGrama: I, VERSAO: 1, tem: j, pronta: k, grupo: ta, pedir: Z, envia: r, _fora: U, sol: pa, rala: ua, soltar: va, paraRender: Ba, _estado: function () { return { pacotes: h.length, fotos: e }; } };
a.PlantaFoto3d = Ca;
if (typeof module !== "undefined" && module.exports) module.exports = Ca;
})(typeof window !== "undefined" ? window : this);
