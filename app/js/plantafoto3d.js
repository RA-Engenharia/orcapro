/*RA:d192c6a866b0eb39ec463389b6586feb:10281a098fe612739dcd76900695edf2*/
(function (a) {
"use strict";
var b = a.PlantaFoto, c = a.PlantaMat, d = "img/plantas/";
var e = {}, f = {}, g = {}, h = [], i = ["folha", "contorno", "folha-relevo", "casca", "casca-relevo"];
function j(qa) { return !!(b && c && b.tem(qa)); }
function k(qa, ra, sa) {
var ta = b.ESPECIES[ra], ua = e[ra]; if (ua) return ua.ok; var va = ta.flor && ta.flor.petala, wa = i.map(function (xa) { return [xa, xa.indexOf("casca") === 0 ? ta.cascaDe || ta.pasta : ta.pasta]; }); if (va) i.slice(0, 3).forEach(function (xa) { wa.push(["petala-" + xa, va.pasta]); });
ua = e[ra] = { ok: false, t: {}, falta: wa.length };
wa.forEach(function (xa) { var ya = xa[0]; m(qa, d + xa[1] + "-" + ya.replace("petala-", "") + ".webp", function (za) { za.anisotropy = 8; if (/folha$/.test(ya) || ya === "casca") { if ("colorSpace" in za) za.colorSpace = "srgb"; else za.encoding = qa.sRGBEncoding; } if (ya.indexOf("casca") === 0) za.wrapS = za.wrapT = qa.RepeatWrapping; ua.t[ya] = za; ua.falta--; if (!ua.falta) { ua.ok = true; if (sa) sa(); } }, undefined, function () { ua.erro = true; }); });
return false;
}
var l = {}; function m(qa, ra, sa, ta, ua) { var va = l[ra]; if (!va) { va = l[ra] = { fila: [] }; new qa.TextureLoader().load(ra, function (wa) { va.t = wa; va.fila.forEach(function (xa) { xa[0](wa); }); va.fila = []; }, undefined, function () { va.fila.forEach(function (wa) { wa[1](); }); delete l[ra]; }); } if (va.t) setTimeout(function () { sa(va.t); }, 0); else va.fila.push([sa, ua]); }
var n = "#include <uv_vertex>\nvUv.x = ( vUv.x + hidFolha ) / 8.0;";
var o = "{ float al = diffuseColor.a; vec2 d = fwidth( vUv ) * vec2( 2000.0, 500.0 ); al *= 1.0 + max( 0.0, 0.5 * log2( max( dot( d, d ), 1e-6 ) ) ) * 0.22; plBorda = clamp( ( al - 0.5 ) / max( fwidth( al ), 0.02 ) + 0.5, 0.0, 1.0 ); if ( plBorda < 0.02 ) discard; diffuseColor.a = 1.0; }";
var p = "#include <output_fragment>\ngl_FragColor.a = plBorda;";
var q = { ganho: 3.1, petala: 0.85, cor: [1.5, 1.1, 0.74], copa: 0.55, espelho: 4.5, tronco: 1.75 };
var r = "#include <defaultnormal_vertex>\nvCopa = normalMatrix * ( ( instanceMatrix[ 3 ].xyz - vec3( 0.0, uCopa.x, 0.0 ) ) * uCopa.yzy );";
function s(qa, ra, sa, ta) {
var ua = ra ? [0.98, 1, 1.03] : q.cor, va = ra ? q.petala : q.ganho;
qa.uniforms.uCopa = { value: sa };
qa.vertexShader = qa.vertexShader.replace("#include <common>", "varying vec3 vCopa;\nuniform vec3 uCopa;\n#include <common>").replace("#include <defaultnormal_vertex>", ta ? "#include <defaultnormal_vertex>\nvCopa = normalMatrix * vec3( 0.0, 1.0, 0.0 );" : r);
qa.fragmentShader = qa.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vCopa;").replace(/void RE_Direct_Planta[\s\S]*?#undef RE_Direct/, "void RE_Direct_Planta( const in IncidentLight dl, const in GeometricContext g, const in PhysicalMaterial mt, inout ReflectedLight r ) { vec3 d0 = r.directDiffuse, s0 = r.directSpecular; RE_Direct_Physical( dl, g, mt, r );\n" +
" vec3 n = normalize( mix( g.normal, normalize( vCopa ), " + q.copa.toFixed(2) + " ) ); float a = dot( n, dl.direction ), fr = pow( saturate( dot( g.viewDir, -dl.direction ) ), 3.0 ), at = saturate( 0.3 - dot( g.normal, dl.direction ) * 0.7 );\n" +
" r.directDiffuse = d0 + dl.color * vec3( " + ua.join(", ") + " ) * " + va.toFixed(2) + " * RECIPROCAL_PI * mt.diffuseColor * ( saturate( a * 0.85 + 0.15 ) + uTras * ( 0.75 * at + 1.1 * fr ) ); r.directSpecular = s0 + ( r.directSpecular - s0 ) * " + q.espelho.toFixed(2) + "; }\n#undef RE_Direct")
.replace(/reflectedLight\.indirectDiffuse \+= diffuseColor[^\n]*/, "{ float ce = 1.0 - vEsc; ce = ce * ( 0.18 + 0.82 * ce ) * 2.7;" + (ra ? " ce = 0.75 + 0.6 * ce;" : "") + " reflectedLight.indirectDiffuse *= ce; reflectedLight.indirectSpecular *= ce * ce; reflectedLight.indirectDiffuse += diffuseColor.rgb * uTras * 0.13 * ce; reflectedLight.directDiffuse *= 0.3 + 0.7 * smoothstep( 0.0, 0.45, 1.0 - vEsc ); }")
.replace(/outgoingLight \*= 1\.0 - clamp\( vEsc[^\n]*/, "");
}
var t = "if ( ! gl_FrontFacing ) { float lu = dot( diffuseColor.rgb, vec3( 0.25, 0.65, 0.1 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( COR ) * ( 0.5 + 1.8 * lu ), 0.55 ); }";
function u(qa, ra, sa, ta) {
var ua = (ta ? "petala|" : "folha|") + ra + "|" + sa.join(), va = b.ESPECIES[ra], wa = ta ? va.flor.petala : va, xa = e[ra].t, ya = f[ua]; if (ya) return ya; if (ta) xa = { folha: xa["petala-folha"], contorno: xa["petala-contorno"], "folha-relevo": xa["petala-folha-relevo"] };
ya = c.material(qa, { papel: "folha", cor: 0xffffff, tras: wa.tras, rug: wa.rug, brilho: wa.brilho, rasante: wa.rasante, balanco: sa[3], nervForca: 0, nervSec: 0, relevo: 0, novas: 0 });
ya.map = xa.folha; ya.alphaMap = xa.contorno; ya.normalMap = xa["folha-relevo"]; ya.alphaTest = 0.5; ya.alphaToCoverage = true; ya.blending = qa.CustomBlending; ya.blendSrc = qa.OneFactor; ya.blendDst = qa.ZeroFactor; ya.blendSrcAlpha = ya.blendDstAlpha = qa.OneFactor;
ya.side = qa.DoubleSide; ya.color.setRGB(wa.cor[0] * sa[0], wa.cor[1] * sa[1], wa.cor[2] * sa[2]); ya.defines = ya.defines || {}; ya.defines.PL_FOTO = 1;
var za = ya.userData.copa = new qa.Vector3(va.H * (va.meioCopa || 0.6) * 0.8, 1 / va.raio, 1 / (va.H * (va.altoCopa || 0.41))), Aa = ya.onBeforeCompile, Ba = ya.customProgramCacheKey; ya.onBeforeCompile = function (Da) { Aa(Da); s(Da, ta, za); Da.vertexShader = Da.vertexShader.replace("#include <uv_vertex>", n); Da.fragmentShader = Da.fragmentShader.replace("#include <common>", "float plBorda = 1.0;\n#include <common>").replace("#include <output_fragment>", p).replace("#include <alphatest_fragment>", o + (wa.avesso ? "\n" + t.replace("COR", wa.avesso.join(", ")) : "")); }; ya.customProgramCacheKey = function () { return "foto:" + (ta ? "p" : "") + (wa.avesso ? wa.avesso.join() : "") + Ba(); };
var Ca = new qa.MeshDepthMaterial({ depthPacking: qa.RGBADepthPacking, side: qa.DoubleSide, alphaMap: xa.contorno, alphaTest: 0.5 }); Ca.defines = Ca.defines || {}; Ca.defines.PL_FOTO = 1; Ca.onBeforeCompile = function (Da) { c.poeVento(qa, Da, sa[3]); Da.vertexShader = Da.vertexShader.replace("#include <uv_vertex>", n); }; Ca.customProgramCacheKey = function () { return "fotosombra:" + sa[3]; };
ya.userData.sombraPlanta = Ca; return (f[ua] = ya);
}
function v(qa) { return w.GRAMAS[qa].tipo === "haste" ? "vec3( dot( " + y + ", vec3( 0.3333 ) ) )" : y; }
var w = a.GramaFoto, x = {}, y = "mix( vec3( 1.0 ), " + (c ? c.GRAMADO : "vec3( 1.0 )") + ", 0.45 )";
function z(qa) { return !!(w && c && w.tem(qa)); }
function A(qa, ra, sa) {
var ta = w.GRAMAS[ra], ua = x[ra], va; if (ua) { if (!ua.ok && sa && ua.fila.indexOf(sa) < 0) ua.fila.push(sa); return ua.ok; }
va = [["folha", ta.pasta + "-folha"], ["relevo", ta.pasta + "-folha-relevo"], ["chao", "chao-" + ta.chao.foto]]; if (ta.petala) va.push(["petala", ta.petala.pasta + "-folha"], ["petala-relevo", ta.petala.pasta + "-folha-relevo"]);
ua = x[ra] = { ok: false, t: {}, falta: va.length, fila: sa ? [sa] : [] };
va.forEach(function (wa) { m(qa, d + wa[1] + ".webp", function (xa) { xa.anisotropy = 8; if (wa[0].indexOf("relevo") < 0) { if ("colorSpace" in xa) xa.colorSpace = "srgb"; else xa.encoding = qa.sRGBEncoding; } if (wa[0] === "chao") xa.wrapS = xa.wrapT = qa.RepeatWrapping; ua.t[wa[0]] = xa; if (!--ua.falta) { ua.ok = true; ua.fila.forEach(function (ya) { ya(); }); ua.fila = []; } }, undefined, function () { delete x[ra]; }); });
return false;
}
function B(qa, ra, sa, ta, ua) {
var va = w.GRAMAS[ra], wa = sa ? va.petala : va, xa = x[ra].t, ya = sa ? [1, 1, 1] : ua || [1, 1, 1], za = c.material(qa, { papel: "folha", cor: 0xffffff, tras: wa.tras, rug: 0.6, brilho: wa.brilho || 0.34, rasante: 0.07, balanco: 1, nervForca: 0, nervSec: 0, relevo: 0, novas: 0, mascara: ta });
za.map = xa[sa ? "petala" : "folha"]; za.normalMap = xa[sa ? "petala-relevo" : "relevo"]; za.normalScale.set(0.45, 0.45); za.side = qa.DoubleSide; za.color.setRGB(wa.cor[0] * ya[0], wa.cor[1] * ya[1], wa.cor[2] * ya[2]);
var Aa = new qa.Vector3(0, 1, 1), Ba = za.onBeforeCompile, Ca = za.customProgramCacheKey; za.onBeforeCompile = function (Da) { Ba(Da); s(Da, sa, Aa, true); if (!sa) Da.fragmentShader = Da.fragmentShader.replace("#include <normal_fragment_maps>", "diffuseColor.rgb *= " + v(ra) + ";\n#include <normal_fragment_maps>"); }; za.customProgramCacheKey = function () { return "grama:" + w.GRAMAS[ra].tipo + (sa ? "p" : "") + Ca(); }; return za;
}
function C(qa, ra, sa) {
var ta = w.ladrilho(ra, sa), ua = [{ papel: "folha", geo: c.geometria(qa, ta.folha), mat: B(qa, ra, false, sa.mascara, sa.tinta) }]; if (ta.flor) ua.push({ papel: "flor", geo: c.geometria(qa, ta.flor), mat: B(qa, ra, true, sa.mascara) }); return ua;
}
function D(qa, ra, sa) {
var ta = w.GRAMAS[sa], ua = { uChao: { value: x[sa].t.chao }, uLado: { value: 1 / ta.chao.lado }, uCorC: { value: new qa.Vector3().fromArray(ta.chao.cor) }, uTom: c.tom(qa), uTinta: { value: new qa.Vector3(1, 1, 1) } }; ra.userData.tintaGrama = ua.uTinta.value;
ra.onBeforeCompile = function (va) { var wa; for (wa in ua) va.uniforms[wa] = ua[wa];
va.vertexShader = va.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vMundo;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvMundo = ( modelMatrix * vec4( position, 1.0 ) ).xyz;");
va.fragmentShader = va.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vMundo;\nuniform sampler2D uChao;\nuniform float uLado;\nuniform vec3 uCorC;\nuniform vec3 uTom;\nuniform vec3 uTinta;\n" + c.RUIDO)
.replace("#include <color_fragment>", "#include <color_fragment>\n{ vec2 p = vMundo.xz * uLado; vec3 a = texture2D( uChao, p ).rgb, b = texture2D( uChao, vec2( p.y * 0.83 - p.x * 0.31, p.x * 0.83 + p.y * 0.31 ) + 0.37 ).rgb; float mi = smoothstep( 0.42, 0.58, plN( vMundo * 1.9 + 5.0 ) ), d = length( vViewPosition ); vec3 g = mix( mix( a, b, mi ), texture2D( uChao, p, 9.0 ).rgb, 0.65 * smoothstep( 5.0, 15.0, d ) ); diffuseColor.rgb = g * uCorC * uTinta * PL_CHAO * mix( 0.42, 1.0, smoothstep( 3.0, 7.5, d ) ) * " + v(sa) + "; }\n" + c.FIMTOM); };
ra.defines = ra.defines || {}; ra.defines.PL_CHAO = "1.0"; ra.customProgramCacheKey = function () { return "chaograma:" + w.GRAMAS[sa].tipo; }; ra.needsUpdate = true; return ra;
}
var E = "{ float h = plN( vLocal * vec3( 15.0, 8.0, 15.0 ) ) * 0.62 + plN( vLocal * vec3( 37.0, 21.0, 37.0 ) + 5.0 ) * 0.27 + plN( vLocal * vec3( 95.0, 60.0, 95.0 ) ) * 0.11, w = max( fwidth( h ), 0.006 ), a = smoothstep( 0.47 - w, 0.47 + w, h ), b = smoothstep( 0.57 - w, 0.57 + w, h ), e = ( 1.0 - smoothstep( 0.0, 0.022, abs( h - 0.47 ) ) ) + ( 1.0 - smoothstep( 0.0, 0.016, abs( h - 0.57 ) ) ), l = dot( diffuseColor.rgb, vec3( 0.3, 0.6, 0.1 ) );\n" +
" vec3 cla = mix( diffuseColor.rgb, vec3( l ) * vec3( 1.08, 1.0, 0.84 ), 0.5 ) * 1.38, mar = diffuseColor.rgb * vec3( 0.74, 0.59, 0.48 ), cin = vec3( l ) * vec3( 0.78, 0.76, 0.7 ); diffuseColor.rgb = mix( mix( mar, diffuseColor.rgb * 0.95, a ), cla, b ) * ( 1.0 - 0.34 * clamp( e, 0.0, 1.0 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, cin, 0.55 * smoothstep( 0.56, 0.68, plN( vLocal * vec3( 6.0, 3.5, 6.0 ) + 9.0 ) ) ); }\n";
var F = "diffuseColor.rgb *= mix( 0.5, 1.0, smoothstep( 0.0, 0.3, vLocal.y ) ); diffuseColor.rgb = mix( vec3( 0.085, 0.042, 0.022 ) * ( 0.6 + 0.8 * plN( vLocal * 80.0 ) ), diffuseColor.rgb, smoothstep( 0.015, 0.1, vLocal.y + 0.05 * ( plN( vLocal * 19.0 ) - 0.5 ) ) );\n";
var G = "if ( vHaste.a > 0.5 ) { float r = plN( vLocal * vec3( 90.0, 6.0, 90.0 ) ), m = plN( vLocal * vec3( 14.0, 9.0, 14.0 ) + 3.0 ); diffuseColor.rgb = vHaste.rgb * ( 0.72 + 0.4 * r + 0.3 * m ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( dot( diffuseColor.rgb, vec3( 0.34 ) ) ) * vec3( 1.25, 1.3, 1.1 ), 0.35 * smoothstep( 0.5, 0.8, m ) ); }\n";
function H(qa, ra, sa) {
var ta = "casca|" + ra + "|" + sa, ua = b.ESPECIES[ra], va = e[ra].t, wa = f[ta]; if (wa) return wa;
wa = new qa.MeshStandardMaterial({ map: va.casca, normalMap: va["casca-relevo"], roughness: 0.9, metalness: 0 }); wa.color.setRGB(ua.casca[0], ua.casca[1], ua.casca[2]); wa.normalScale.set(1.2, 1.2); wa.name = "planta:casca-foto";
wa.onBeforeCompile = function (xa) { c.poeVento(qa, xa, sa); xa.vertexShader = xa.vertexShader.replace("#include <common>", "varying vec3 vLocal;\n#include <common>").replace("#include <begin_vertex>", "#include <begin_vertex>\nvLocal = position;" + (ua.palmeira ? "\nvHaste = plHaste;" : "")); if (ua.palmeira) xa.vertexShader = "attribute vec4 plHaste;\nvarying vec4 vHaste;\n" + xa.vertexShader;
xa.fragmentShader = xa.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vEsc;\nvarying vec3 vLocal;\n" + (ua.palmeira ? "varying vec4 vHaste;\n" : "") + c.RUIDO).replace("#include <map_fragment>", "#include <map_fragment>\n" + (ua.placas ? E : "") + (ua.palmeira ? G : "") + F).replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>" + (ua.palmeira ? "\nnormal = normalize( mix( normal, geometryNormal, 0.93 * vHaste.a ) );" : "")).replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n{ float ce = 1.0 - vEsc; reflectedLight.indirectDiffuse *= 0.2 + 1.3 * ce; reflectedLight.indirectSpecular *= ce; reflectedLight.directDiffuse *= vec3( 1.1, 1.02, 0.9 ) * " + q.tronco.toFixed(2) + "; }"); };
wa.customProgramCacheKey = function () { return "fotocasca:" + sa + ":" + (ua.placas ? 1 : 0) + (ua.palmeira ? "p" : ""); }; wa.userData.sombraPlanta = c.sombra(qa, { balanco: sa }); return (f[ta] = wa);
}
function I(qa) { return J(qa, "pompom", function () { var ra = new qa.MeshStandardMaterial({ vertexColors: true, side: qa.DoubleSide, roughness: 0.6, metalness: 0 }); ra.color.setRGB(0.76, 0.77, 0.72); ra.emissive.setRGB(0.045, 0.047, 0.037); return ra; }); }
function J(qa, ra, sa) { return f[ra] || (f[ra] = sa()); }
function K(qa, ra) { var sa = new qa.BufferGeometry(); sa.setAttribute("position", new qa.Float32BufferAttribute(ra.v, 3)); if (ra.n) sa.setAttribute("normal", new qa.Float32BufferAttribute(ra.n, 3)); if (ra.uv) { sa.setAttribute("uv", new qa.Float32BufferAttribute(ra.uv, 2)); sa.setAttribute("plUv", sa.attributes.uv); } if (ra.cor) sa.setAttribute("color", new qa.Float32BufferAttribute(ra.cor, 3)); if (ra.esc) sa.setAttribute("hidEsc", new qa.Float32BufferAttribute(ra.esc, 1)); if (ra.ha) sa.setAttribute("plHaste", new qa.Float32BufferAttribute(ra.ha, 4)); if (ra.ve) sa.setAttribute("hidVento", new qa.Float32BufferAttribute(ra.ve, 3)); sa.setIndex(ra.f); if (!ra.n) sa.computeVertexNormals(); return sa; }
function L(qa, ra, sa) { var ta = sa.E.raio * sa.k; ra.boundingSphere = new qa.Sphere(new qa.Vector3(0, sa.altura * 0.5, 0), Math.sqrt(ta * ta + sa.altura * sa.altura * 0.3) * 1.15); return ra; }
function M(qa, ra, sa, ta, ua) {
var va = [ra.especie, Math.round((ra.altura || 0) * 100), ra.semente || 7, sa, ta].join("|"), wa = g[va], xa, ya, za; if (wa) { wa.uso = ++R; return wa; } if (ua) return undefined;
xa = b.gerar(ra.especie, { altura: ra.altura, semente: ra.semente }); wa = { k: va, A: xa, uso: ++R, n: 0, geos: [] };
if (sa === "tronco") { wa.casca = L(qa, K(qa, b.lenho(xa, ta)), xa); wa.terra = K(qa, b.terra(xa, ta)); wa.geos.push(wa.casca, wa.terra); if (ta < 2) { wa.secas = S(qa, xa, ta); if (wa.secas) wa.geos.push(wa.secas.geo); } }
else if (sa === "folha") { var Aa = b.folhas(xa, ta); ya = L(qa, K(qa, b.folha(Aa.linhas, 0, xa.E, ta)), xa); ya.setAttribute("hidEsc", new qa.InstancedBufferAttribute(Aa.escuro, 1)); ya.setAttribute("hidVento", new qa.InstancedBufferAttribute(Aa.vento, 3)); ya.setAttribute("hidFolha", new qa.InstancedBufferAttribute(Aa.desenho, 1)); wa.geo = ya; wa.matriz = new qa.InstancedBufferAttribute(Aa.matriz, 16); wa.cor = Aa.cor ? new qa.InstancedBufferAttribute(Aa.cor, 3) : null; wa.n = Aa.n; wa.geos.push(ya); }
else if (sa === "flor" && xa.E.flor && xa.E.flor.arranjo) { var Ba = b.petalas(xa, xa.E.flor), Ca = b.folhas(xa, ta, Ba); ya = L(qa, K(qa, xa.E.flor.corola ? b.corola(ta, xa.E.flor.corola) : b.folha(ta ? 1 : 3, xa.E.flor.crespo)), xa); ya.setAttribute("hidEsc", new qa.InstancedBufferAttribute(Ca.escuro, 1)); ya.setAttribute("hidVento", new qa.InstancedBufferAttribute(Ca.vento, 3)); ya.setAttribute("hidFolha", new qa.InstancedBufferAttribute(Ca.desenho, 1)); wa.geo = ya; wa.matriz = new qa.InstancedBufferAttribute(Ca.matriz, 16); wa.n = Ca.n; wa.petala = true; wa.geos.push(ya);
if (ta < 2) [[Ba.pecas, xa.E.flor.peca && b.peca(xa.E.flor.peca, ta)], [Ba.botoes, b.botao(ta)]].forEach(function (Ja) { if (Ja[1] && Ja[0].length) N(qa, wa, Ja[1], Ja[0], xa); }); }
else if (xa.E[sa] && ta < 2) { var Da = xa.E[sa], Ea = Da.tipo === "pompom", Fa = Ea ? b.florada(xa, Da) : null, Ga = Ea ? Fa.flores : b.frutos(xa, Da), Ha = new Float32Array(Ga.length * 3);
if (!Ea) for (za = 0; za < Ga.length; za++) { var Ia = P(Da, Ga[za].k); Ha[za * 3] = Ia[0]; Ha[za * 3 + 1] = Ia[1]; Ha[za * 3 + 2] = Ia[2]; }
wa.geo = L(qa, Ea ? K(qa, b.pompom(ta)) : Da.tipo === "bola" ? new qa.SphereGeometry(1, ta ? 7 : 20, ta ? 5 : 13) : K(qa, b.baga(ta, Da)), xa); wa.matriz = Q(qa, Ga); wa.cor = new qa.InstancedBufferAttribute(Ha, 3); wa.n = Ga.length; wa.flor = Ea; wa.geos.push(wa.geo);
if (Ea) N(qa, wa, b.botao(ta), Fa.botoes, xa); }
g[va] = wa; h.push(va); return wa;
}
function N(qa, ra, sa, ta, ua) { var va = { geo: L(qa, K(qa, sa), ua), matriz: Q(qa, ta), n: ta.length }; (ra.juntos = ra.juntos || []).push(va); ra.geos.push(va.geo); }
var O = [[0.9, [0.012, 0.004, 0.012]], [0.06, [0.1, 0.012, 0.02]], [0.04, [0.1, 0.17, 0.025]]];
function P(qa, ra) { var sa = qa.cores || O, ta; for (ta = 0; ta < sa.length - 1; ta++) { if (ra < sa[ta][0]) break; ra -= sa[ta][0]; } return sa[ta][1]; }
function Q(qa, ra) { var sa = new Float32Array(ra.length * 16), ta = new qa.Matrix4(), ua = new qa.Quaternion(), va = new qa.Quaternion(), wa = new qa.Vector3(0, 1, 0), xa = new qa.Vector3(), ya = new qa.Vector3(), za = new qa.Vector3(); ra.forEach(function (Aa, Ba) { ua.setFromUnitVectors(wa, xa.set(Aa.n[0], Aa.n[1], Aa.n[2])).multiply(va.setFromAxisAngle(wa, Aa.k * 6.283)); ta.compose(za.set(Aa.p[0], Aa.p[1], Aa.p[2]), ua, ya.set(Aa.s, Aa.s, Aa.s)).toArray(sa, Ba * 16); }); return new qa.InstancedBufferAttribute(sa, 16); }
var R = 0;
function S(qa, ra, sa) {
if (ra.E.palmeira && ra.E.palmeira.hastes) return null;
var ta = ra.E.palmeira, ua = ta ? 0.1 : 1, va = ta ? 90 : sa ? 220 : 620, wa = K(qa, b.folha(sa ? 1 : 3, 0, ra.E, sa + 1)), xa = new Float32Array(va * 16), ya = new Float32Array(va * 3), za = new Float32Array(va), Aa = 313, Ba, Ca = new qa.Matrix4(), Da = new qa.Quaternion(), Ea = new qa.Euler(), Fa = new qa.Vector3(), Ga = new qa.Vector3(), Ha = ra.E.media || [0.046, 0.109, 0.028], Ia = ra.k * (ra.E.terra ? ra.E.terra / 1.15 : ra.E.u || 1); function Ja() { Aa = (Aa * 16807) % 2147483647; return Aa / 2147483647; }
for (Ba = 0; Ba < va; Ba++) { var Ka = Ja() * 6.283, La = 0.12 + 1.2 * Math.sqrt(Ja()), Ma = (0.04 + 0.028 * Ja()) * (ra.E.folha[0] + ra.E.folha[1]) / 0.062, Na = 0.6 + 0.5 * Ja(), Oa = Ja(); Ea.set((Ja() - 0.5) * 0.7 * ua, Ja() * 6.283, (Ja() - 0.5) * 0.9 * ua); Fa.set(Math.cos(Ka) * La * Ia, 0.045 * Math.min(1, Ia * 1.2) + 0.05 * Math.exp(-La * La * 9) + 0.01 * Ja(), Math.sin(Ka) * La * Ia); Ga.set(Ma * ra.E.larga, Ma * (Ja() < 0.5 ? 1.6 : -1.6) * (ta ? 0.15 : 1), Ma); Ca.compose(Fa, Da.setFromEuler(Ea), Ga).toArray(xa, Ba * 16); za[Ba] = 3 + (Ja() * 5 | 0); ya[Ba * 3] = (2.5 + 1.5 * Oa) * Na * 0.046 / Ha[0]; ya[Ba * 3 + 1] = (0.62 + 0.3 * Oa) * Na * 0.109 / Ha[1]; ya[Ba * 3 + 2] = (1.1 + 0.5 * Oa) * Na * 0.028 / Ha[2]; }
wa.setAttribute("hidFolha", new qa.InstancedBufferAttribute(za, 1)); wa.boundingSphere = new qa.Sphere(new qa.Vector3(), 1.5 * Ia); return { geo: wa, matriz: new qa.InstancedBufferAttribute(xa, 16), cor: new qa.InstancedBufferAttribute(ya, 3), n: va };
}
var T = {}, U = 0, V = [2048, 1024, 512];
var W = "varying vec3 vSol;\nuniform mat4 uSolMat;\n#include <common>", X = "#include <begin_vertex>\n{ vec4 ps = vec4( position, 1.0 );\n#ifdef USE_INSTANCING\n ps = instanceMatrix * ps;\n#endif\n vSol = ( uSolMat * ps ).xyz; }";
var Y = "#include <common>\nvarying vec3 vSol;\nuniform sampler2D uSolMapa;\nuniform vec3 uSolDir;\nuniform vec2 uSolFolga;\n" +
"float plTem( vec2 u, float z ) { return step( z, dot( texture2D( uSolMapa, u ), vec4( 255.0 / 256.0 / ( 256.0 * 256.0 * 256.0 ), 255.0 / 256.0 / ( 256.0 * 256.0 ), 255.0 / 256.0 / 256.0, 255.0 / 256.0 ) ) ); }\n" +
"float plSol( vec3 d ) { if ( dot( d, normalize( ( viewMatrix * vec4( uSolDir, 0.0 ) ).xyz ) ) < 0.998 || vSol.x < 0.01 || vSol.y < 0.01 || vSol.x > 0.99 || vSol.y > 0.99 ) return 1.0; float z = vSol.z - uSolFolga.x, t = uSolFolga.y, s = 0.0; vec2 q = vSol.xy / t - 0.5, f = fract( q ), b = ( floor( q ) + 0.5 ) * t;\n" +
" for ( int j = -1; j < 3; j ++ ) for ( int i = -1; i < 3; i ++ ) s += plTem( b + vec2( float( i ), float( j ) ) * t, z ) * ( i < 0 ? 1.0 - f.x : i > 1 ? f.x : 1.0 ) * ( j < 0 ? 1.0 - f.y : j > 1 ? f.y : 1.0 ); return s / 9.0; }\n";
function Z(qa, ra, sa) {
var ta = sa.mats[ra.uuid], ua = ra.userData, va = ra.onBeforeCompile, wa = ra.customProgramCacheKey; if (ta) return ta;
ra.userData = {}; ta = ra.clone(); ra.userData = ta.userData = ua; ta.defines = Object.assign({}, ra.defines);
ta.onBeforeCompile = function (xa) { if (va) va.call(ra, xa); for (var ya in sa.un) xa.uniforms[ya] = sa.un[ya]; xa.vertexShader = xa.vertexShader.replace("#include <common>", W).replace("#include <begin_vertex>", X);
xa.fragmentShader = xa.fragmentShader.replace("#include <common>", Y).replace("#include <lights_fragment_begin>", qa.ShaderChunk.lights_fragment_begin.replace(/(getDirectionalLightInfo\([^;]*;)/, "$1\n directLight.color *= plSol( directLight.direction );")); };
ta.customProgramCacheKey = function () { return "sol:" + (wa ? wa.call(ra) : ""); }; return (sa.mats[ra.uuid] = ta);
}
function _(qa, ra, sa, ta) {
var ua = sa.rt || (sa.rt = new qa.WebGLRenderTarget(sa.lado, sa.lado, { minFilter: qa.NearestFilter, magFilter: qa.NearestFilter })), va = new qa.Scene(), wa = ta[0].esfera, xa = wa.radius, ya = wa.center, za = new qa.OrthographicCamera(-xa, xa, xa, -xa, 0.01, xa * 3), Aa = c.vento(qa).value, Ba = Aa.z, Ca = new qa.Color(), Da = ra.getClearAlpha(), Ea = ra.getRenderTarget(), Fa = { se: ra.shadowMap.enabled, au: ra.shadowMap.autoUpdate, xr: ra.xr.enabled, cp: ra.clippingPlanes, ac: ra.autoClear };
za.up.set(Math.abs(sa.dir.y) > 0.95 ? 1 : 0, Math.abs(sa.dir.y) > 0.95 ? 0 : 1, 0); za.position.copy(ya).addScaledVector(sa.dir, xa * 1.5); za.lookAt(ya); za.updateMatrixWorld();
ta.forEach(function (Ga) { var Ha = Ga.matriz ? new qa.InstancedMesh(Ga.geo, Ga.mat, 0) : new qa.Mesh(Ga.geo, Ga.mat); if (Ga.matriz) { Ha.instanceMatrix = Ga.matriz; Ha.count = Ga.n; } Ha.frustumCulled = false; va.add(Ha); });
ra.getClearColor(Ca); Aa.z = 0; ra.shadowMap.enabled = ra.shadowMap.autoUpdate = ra.xr.enabled = false; ra.clippingPlanes = []; ra.autoClear = true;
try { ra.setRenderTarget(ua); ra.setClearColor(0xffffff, 1); ra.clear(); ra.render(va, za); } finally { ra.setRenderTarget(Ea); ra.setClearColor(Ca, Da); ra.shadowMap.enabled = Fa.se; ra.shadowMap.autoUpdate = Fa.au; ra.xr.enabled = Fa.xr; ra.clippingPlanes = Fa.cp; ra.autoClear = Fa.ac; Aa.z = Ba; }
sa.un.uSolMapa.value = ua.texture; sa.un.uSolMat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(za.projectionMatrix).multiply(za.matrixWorldInverse); sa.un.uSolFolga.value.set((sa.nivel ? 0.035 : 0.014) * Math.max(0.3, Math.min(1, xa / 2.5)) / (xa * 3), 1 / sa.lado);
}
var $ = null, aa = null, ba = null;
function ca(qa, ra, sa, ta) {
if (!sa || !ta.length) return false; if (!$) { $ = new qa.Vector3(); aa = new qa.Vector3(); ba = new qa.Matrix4(); } var ua = 0, va = false, wa = {}; U++;
aa.setFromMatrixPosition(sa.matrixWorld).sub($.setFromMatrixPosition(sa.target.matrixWorld)).normalize();
ta.forEach(function (za) {
var Aa = g[za.userData.pacote]; if (!Aa) return; var Ba = za.userData.pacote.split("|"), Ca = +Ba[4], Da = Ba.slice(0, 3).join("|"), Ea = $.copy(aa).transformDirection(ba.copy(za.matrixWorld).invert()), Fa = 50, Ga = Math.round(Ea.x * Fa), Ha = Math.round(Ea.y * Fa), Ia = Math.round(Ea.z * Fa), Ja = [Da, Ca, Ga, Ha, Ia].join("|"), Ka = T[Ja];
var La = g[Da + "|folha|" + Ca], Ma = g[Da + "|tronco|" + Ca]; if (!La && !Ma) return; var Na = 0; ta.forEach(function (Sa) { if (Sa.userData.pacote === Da + "|folha|" + Ca && Sa.children[0]) Na = Math.max(Na, Sa.children[0].count); }); var Oa = (Ma ? 1 : 0) + "|" + Math.round(Na / (La && La.n || 1) * 25) + "|" + ta.some(function (Sa) { return Sa.userData.pacote === Da + "|flor|" + Ca; });
if (!Ka) Ka = T[Ja] = { dir: new qa.Vector3(Ga, Ha, Ia).normalize(), nivel: Ca, lado: V[Ca], mats: {}, un: { uSolMapa: { value: null }, uSolMat: { value: new qa.Matrix4() }, uSolDir: { value: new qa.Vector3() }, uSolFolga: { value: new qa.Vector2() } } };
Ka.uso = U; wa[Ja] = 1;
if (Ka.marca !== Oa) { if (ua) { va = true; return; } ua++; Ka.marca = Oa; var Pa = []; if (La && Na) { var Qa = null; ta.forEach(function (Sa) { if (!Qa && Sa.userData.pacote === Da + "|folha|" + Ca && Sa.children[0]) Qa = Sa.children[0]; }); if (Qa) Pa.push({ geo: La.geo, mat: Qa.customDepthMaterial, matriz: La.matriz, n: Na, esfera: La.geo.boundingSphere }); } var Ra = g[Da + "|flor|" + Ca]; if (Ra && Ra.petala) ta.some(function (Sa) { if (Sa.userData.pacote !== Da + "|flor|" + Ca || !Sa.children[0]) return false; Pa.push({ geo: Ra.geo, mat: Sa.children[0].customDepthMaterial, matriz: Ra.matriz, n: Sa.children[0].count, esfera: Ra.geo.boundingSphere }); return true; }); if (Ma) Pa.push({ geo: Ma.casca, mat: da(qa), esfera: Ma.casca.boundingSphere }); if (Pa.length) _(qa, ra, Ka, Pa); }
Ka.un.uSolDir.value.copy(aa);
if (za.userData.sol !== Ja) { za.userData.sol = Ja; za.children.forEach(function (Sa) { Sa.userData.semSol = Sa.userData.semSol || Sa.material; Sa.material = Z(qa, Sa.userData.semSol, Ka); }); }
});
for (var xa in T) if (!wa[xa] && U - T[xa].uso > 90) { if (T[xa].rt) T[xa].rt.dispose(); for (var ya in T[xa].mats) T[xa].mats[ya].dispose(); delete T[xa]; }
return va;
}
function da(qa) { return J(qa, "sombralisa", function () { return c.sombra(qa, { balanco: 0 }); }); }
function ea(qa) { qa.raycast = function () {}; qa.userData.sem2d = qa.userData.semIfc = qa.userData.famPremium = true; qa.receiveShadow = true; return qa; }
function fa(qa, ra, sa, ta, ua, va) { var wa = new qa.InstancedMesh(ra, sa, 0); wa.instanceMatrix = ta; wa.count = ua; if (va) wa.instanceColor = va; return ea(wa); }
function ga(qa, ra, sa, ta, ua, va, wa) {
var xa = sa === "tronco" ? 1 : ua[sa] == null ? (sa === "folha" ? 1 : 0) : ua[sa]; if (!xa) return null;
var ya = M(qa, ra, sa, ta, wa), za = ra.especie, Aa = b.ESPECIES[za], Ba = e[za].t, Ca, Da, Ea; if (ya === undefined) return undefined;
Ca = new qa.Group(); Ca.name = "planta-foto"; Ca.userData.sem2d = Ca.userData.semIfc = true; Ca.userData.pacote = ya.k; Ca.userData.parte = xa; if (sa !== "tronco" && !ya.n) return Ca;
if (sa === "tronco") { Da = ea(new qa.Mesh(ya.casca, H(qa, za, va))); Da.castShadow = true; Da.customDepthMaterial = Da.material.userData.sombraPlanta; Ca.add(Da);
if (ra.terra !== false) { Da = ea(new qa.Mesh(ya.terra, J(qa, "terra|" + (Aa.cascaDe || Aa.pasta), function () { var Fa = new qa.MeshStandardMaterial({ map: Ba.casca, normalMap: Ba["casca-relevo"], roughness: 1, metalness: 0 }); Fa.color.setRGB(0.15, 0.085, 0.052); Fa.normalScale.set(2.2, 2.2); return Fa; }))); Ca.add(Da);
if (ya.secas) { Ea = fa(qa, ya.secas.geo, J(qa, "secas|" + za, function () { var Fa = new qa.MeshStandardMaterial({ map: Ba.folha, alphaMap: Ba.contorno, alphaTest: 0.5, side: qa.DoubleSide, roughness: 0.9, metalness: 0 }); Fa.onBeforeCompile = function (Ga) { Ga.vertexShader = Ga.vertexShader.replace("#include <common>", "attribute float hidFolha;\n#include <common>").replace("#include <uv_vertex>", n); }; Fa.customProgramCacheKey = function () { return "fotosecas"; }; return Fa; }), ya.secas.matriz, ya.secas.n, ya.secas.cor); Ca.add(Ea); } }
} else if (sa === "folha") { Ea = fa(qa, ya.geo, u(qa, za, (ua.tom || [1, 1, 1]).concat([va])), ya.matriz, ya.n, ya.cor); Ea.castShadow = true; Ea.customDepthMaterial = Ea.material.userData.sombraPlanta; Ca.add(Ea); }
else { Ea = fa(qa, ya.geo, ya.petala ? u(qa, za, [1, 1, 1, va], true) : ya.flor ? I(qa) : J(qa, "fruto", function () { return new qa.MeshPhysicalMaterial({ roughness: 0.22, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.12 }); }), ya.matriz, ya.n, ya.flor || ya.petala ? null : ya.cor); Ea.castShadow = true; if (ya.petala) Ea.customDepthMaterial = Ea.material.userData.sombraPlanta; Ca.add(Ea);
(ya.juntos || []).forEach(function (Fa) { var Ga = fa(qa, Fa.geo, J(qa, "botao", function () { return new qa.MeshStandardMaterial({ vertexColors: true, side: qa.DoubleSide, roughness: 0.5, metalness: 0 }); }), Fa.matriz, Fa.n); Ga.castShadow = true; Ca.add(Ga); }); }
ha(Ca, 1); return Ca;
}
function ha(qa, ra) { var sa = g[qa.userData.pacote]; if (!sa || !sa.n || !qa.children[0]) return; var ta = Math.min(1, qa.userData.parte) * ra; qa.children[0].count = Math.max(1, Math.round(sa.n * ta)); (sa.juntos || []).forEach(function (ua, va) { if (qa.children[va + 1]) qa.children[va + 1].count = Math.max(1, Math.round(ua.n * ta)); }); }
function ia(qa, ra) { if (h.length <= (ra || 24)) return; h.sort(function (sa, ta) { return g[sa].uso - g[ta].uso; }); h = h.filter(function (sa) { if (qa[sa] || h.length - ja <= (ra || 24)) return true; ja++; g[sa].geos.forEach(function (ta) { ta.dispose(); }); delete g[sa]; return false; }); ja = 0; }
var ja = 0;
var ka = 64, la = {};
function ma(qa, ra) {
if (la[qa]) return la[qa]; var sa = 48, ta = a.document.createElement("canvas"), ua, va, wa = [], xa, ya, za, Aa, Ba; ta.width = sa * 8; ta.height = ka; ua = ta.getContext("2d"); ua.drawImage(ra.image, 0, 0, sa * 8, ka); va = ua.getImageData(0, 0, sa * 8, ka).data;
for (xa = 0; xa < 8; xa++) { wa.push([]); for (ya = 0; ya < ka; ya++) { Aa = -1; Ba = -1; for (za = 0; za < sa; za++) if (va[((ka - 1 - ya) * sa * 8 + xa * sa + za) * 4 + 1] > 127) { if (Aa < 0) Aa = za; Ba = za + 1; } wa[xa].push(Aa < 0 ? null : [Aa / sa, Ba / sa]); } }
return (la[qa] = wa);
}
function na(qa, ra, sa, ta, ua, va, wa, xa, ya) {
var za = ra ? ra.E : qa.E, Aa = b.folhas(qa, 0, ra), Ba = b.folha(Aa.linhas, ra ? qa.E.flor.crespo : 0, za, 0), Ca = Ba.v.length / 3, Da = Math.round(Aa.n * Math.min(1, ya)), Ea, Fa, Ga, Ha = 1, Ia, Ja = Aa.matriz, Ka = new Array(3), La = new Array(3);
while (Ha < Ca && Math.abs(Ba.uv[Ha * 2 + 1] - Ba.uv[1]) < 1e-6) Ha++;
for (Ea = 0; Ea < Da; Ea++) { var Ma = ta.length / 3, Na = Math.floor(Aa.desenho[Ea]) % 8, Oa = Aa.cor ? 1 : 0.88 + 0.24 * Math.abs(Math.sin(Ea * 12.9898)); Ia = Ea * 16; Oa *= 1 - 0.25 * Aa.escuro[Ea];
for (Fa = 0; Fa < Ca; Fa++) { var Pa = Fa - Fa % Ha, Qa = Ba.uv[Fa * 2 + 1], Ra = sa[Na][Math.max(0, Math.min(ka - 1, Math.floor(Qa * ka)))] || [0.5, 0.5], Sa = Math.max(0.01, Math.min(0.99, Ra[0] + (Ra[1] - Ra[0]) * (Ha > 1 ? (Fa - Pa) / (Ha - 1) : 0.5))), Ta = Ha > 1 ? Math.max(0, Math.min(Ha - 1.0001, (Sa - Ba.uv[Pa * 2]) / (Ba.uv[(Pa + Ha - 1) * 2] - Ba.uv[Pa * 2]) * (Ha - 1))) : 0, Ua = Pa + Math.floor(Ta), Va = Math.min(Pa + Ha - 1, Ua + 1), Wa = Ta - Math.floor(Ta);
for (Ga = 0; Ga < 3; Ga++) { Ka[Ga] = Ba.v[Ua * 3 + Ga] * (1 - Wa) + Ba.v[Va * 3 + Ga] * Wa; La[Ga] = Ba.n[Ua * 3 + Ga] * (1 - Wa) + Ba.n[Va * 3 + Ga] * Wa; }
for (Ga = 0; Ga < 3; Ga++) { ta.push(Ja[Ia + Ga] * Ka[0] + Ja[Ia + 4 + Ga] * Ka[1] + Ja[Ia + 8 + Ga] * Ka[2] + Ja[Ia + 12 + Ga]); ua.push(Ja[Ia + Ga] * La[0] + Ja[Ia + 4 + Ga] * La[1] + Ja[Ia + 8 + Ga] * La[2]); wa.push(Oa * (Aa.cor ? Aa.cor[Ea * 3 + Ga] : 1)); }
va.push((Na + Sa) / 8, Qa); }
Ba.f.forEach(function (Xa) { xa.push(Ma + Xa); }); }
}
function oa(qa, ra, sa, ta) {
var ua = qa.especie, va = b.ESPECIES[ua], wa = e[ua], xa, ya = [], za = [], Aa = [], Ba = [], Ca = [], Da, Ea, Fa, Ga, Ha; if (!wa || !wa.ok) return null; var Ia = ra === "tronco" ? 1 : sa[ra] == null ? (ra === "folha" ? 1 : 0) : sa[ra]; if (!Ia) return [];
xa = b.gerar(ua, { altura: qa.altura, semente: qa.semente }); function Ja(rb, sb) { return { count: rb.length / sb, getX: function (tb) { return rb[tb * sb]; }, getY: function (tb) { return rb[tb * sb + 1]; }, getZ: function (tb) { return rb[tb * sb + 2]; } }; }
function Ka(rb, sb, tb, ub, vb) { var wb = ta.parametros(rb, sb, tb, ub ? { tipo: "imagem", imagem: ub.image, repeat: [1, 1], offset: [0, 0] } : null, vb), xb = { attributes: { position: Ja(ya, 3), normal: Ja(za, 3), color: Ja(Ba, 3) }, index: { count: Ca.length, getX: function (yb) { return Ca[yb]; } } }; if (ub) xb.attributes.uv = Ja(Aa, 2); return { chave: "plantafoto|" + ua + "|" + rb + "|" + sb.join(), params: wb, geo: xb }; }
if (ra === "tronco") { var La = b.lenho(xa, 1); ya = La.v; za = La.n; Aa = La.uv; Ca = La.f; for (Da = 0; Da < La.esc.length; Da++) { Ga = 1 - 0.3 * La.esc[Da]; Ba.push(Ga, Ga, Ga); }
if (!La.ha) return [Ka("Casca: " + ua, va.casca.map(function (rb) { return rb * 1.15; }), 0.93, wa.t.casca)];
var Ma = Ca, Na = [], Oa = []; for (Da = 0; Da < Ma.length; Da += 3) (La.ha[Ma[Da] * 4 + 3] > 0.5 ? Oa : Na).push(Ma[Da], Ma[Da + 1], Ma[Da + 2]);
for (Da = 0; Da < La.esc.length; Da++) if (La.ha[Da * 4 + 3] > 0.5) for (Ea = 0; Ea < 3; Ea++) Ba[Da * 3 + Ea] *= La.ha[Da * 4 + Ea] * 1.35;
var Pa = []; if (Na.length) { Ca = Na; Pa.push(Ka("Casca: " + ua, va.casca.map(function (rb) { return rb * 1.15; }), 0.93, wa.t.casca)); } if (Oa.length) { Ca = Oa; Pa.push(Ka("Haste: " + ua, [1, 1, 1], 0.6, null, 1)); } return Pa; }
var Qa = ra === "flor" && va.flor && va.flor.arranjo ? b.petalas(xa, va.flor) : null;
if (ra === "folha" || Qa) {
if (!(Qa ? Qa.E : va).contorno) { var Ra = wa.t[Qa ? "petala-contorno" : "contorno"], Sa = Qa ? Qa.E.cor : va.cor, Ta = sa.tom || [1, 1, 1]; na(xa, Qa, ma((Qa ? "petala|" : "folha|") + ua, Ra), ya, za, Aa, Ba, Ca, Ia);
return [Ka((Qa ? "Pétala: " : "Folha: ") + ua, Qa ? Sa.map(function (rb) { return rb * 1.6; }) : ta.copaNoRender([Sa[0] * Ta[0], Sa[1] * Ta[1], Sa[2] * Ta[2]]), 0.55, wa.t[Qa ? "petala-folha" : "folha"])]; }
if (Qa) { va = Qa.E; sa = {}; } var Ua = Qa ? Qa.n : xa.n, Va = Math.round(Math.min(Ua * 0.34, 30000) * Math.min(1, Ia)), Wa = Math.pow(Ua / Math.min(Ua * 0.34, 30000), 0.45), Xa = Qa ? Qa.F : xa.folhas, Ya = [0, 0.18, 0.42, 0.68, 0.88, 1], Za = sa.tom || [1, 1, 1];
var _a = Qa && b.ESPECIES[ua].flor.corola ? b.corola(1, b.ESPECIES[ua].flor.corola) : null;
if (_a) for (Da = 0; Da < Va; Da++) { Fa = Da * b.CAMPOS; var $a = ya.length / 3, ab = Xa[Fa + 9] * Wa, bb = [Xa[Fa + 3], Xa[Fa + 4], Xa[Fa + 5]], cb = [Xa[Fa + 6], Xa[Fa + 7], Xa[Fa + 8]], db = [cb[1] * bb[2] - cb[2] * bb[1], cb[2] * bb[0] - cb[0] * bb[2], cb[0] * bb[1] - cb[1] * bb[0]];
for (Ea = 0; Ea < _a.v.length / 3; Ea++) { for (Ha = 0; Ha < 3; Ha++) { ya.push(Xa[Fa + Ha] + (db[Ha] * _a.v[Ea * 3] + cb[Ha] * _a.v[Ea * 3 + 1] + bb[Ha] * _a.v[Ea * 3 + 2]) * ab); za.push(db[Ha] * _a.n[Ea * 3] + cb[Ha] * _a.n[Ea * 3 + 1] + bb[Ha] * _a.n[Ea * 3 + 2]); Ba.push(0.9 + 0.2 * (Xa[Fa + 11] * 7.31 % 1)); } Aa.push((Xa[Fa + 10] + _a.uv[Ea * 2]) / 8, _a.uv[Ea * 2 + 1]); } _a.f.forEach(function (rb) { Ca.push($a + rb); }); }
else for (Da = 0; Da < Va; Da++) { Fa = Da * b.CAMPOS; var eb = va.contorno[Xa[Fa + 10]], fb = Xa[Fa + 9] * Wa, gb = [Xa[Fa + 3], Xa[Fa + 4], Xa[Fa + 5]], hb = [Xa[Fa + 6], Xa[Fa + 7], Xa[Fa + 8]], ib = [hb[1] * gb[2] - hb[2] * gb[1], hb[2] * gb[0] - hb[0] * gb[2], hb[0] * gb[1] - hb[1] * gb[0]], jb = ya.length / 3; Ga = (0.86 + 0.28 * (Xa[Fa + 11] * 7.31 % 1)) * (1 - 0.25 * Math.max(0, 1 - Xa[Fa + 12]));
for (Ea = 0; Ea < 6; Ea++) for (Ha = 0; Ha < 2; Ha++) { var kb = eb[Ea * 2 + Ha], lb = Ya[Ea], mb = (Math.abs(kb) * 0.14 - 0.16 * lb * lb) * fb, nb; for (nb = 0; nb < 3; nb++) { ya.push(Xa[Fa + nb] + gb[nb] * lb * fb + hb[nb] * mb + ib[nb] * kb * 0.5 * fb * va.larga); za.push(hb[nb] + gb[nb] * 0.3 * lb); Ba.push(Ga); } Aa.push((Xa[Fa + 10] + 0.5 + kb * 0.98) / 8, 0.03 + lb * 0.955); }
for (Ea = 0; Ea < 5; Ea++) { nb = jb + Ea * 2; Ca.push(nb, nb + 2, nb + 1, nb + 1, nb + 2, nb + 3); } }
return [Ka((Qa ? "Pétala: " : "Folha: ") + ua, Qa ? [va.cor[0] * 1.6, va.cor[1] * 1.6, va.cor[2] * 1.6] : ta.copaNoRender([va.cor[0] * Za[0], va.cor[1] * Za[1], va.cor[2] * Za[2]]), 0.6, wa.t[Qa ? "petala-folha" : "folha"])];
}
var ob = va[ra]; if (!ob) return []; if (ob.tipo === "pompom") {
var pb = b.florada(xa, ob), qb = function (rb, sb) { rb.slice(0, Math.round(Math.min(1400, rb.length * Math.min(1, Ia)))).forEach(function (tb) { var ub = ya.length / 3, vb = tb.n, wb = Math.abs(vb[0]) > 0.8 ? [0, 0, 1] : [1, 0, 0], xb, yb, zb; xb = [wb[1] * vb[2] - wb[2] * vb[1], wb[2] * vb[0] - wb[0] * vb[2], wb[0] * vb[1] - wb[1] * vb[0]]; yb = Math.sqrt(xb[0] * xb[0] + xb[1] * xb[1] + xb[2] * xb[2]) || 1; xb = xb.map(function (Ab) { return Ab / yb; }); wb = [vb[1] * xb[2] - vb[2] * xb[1], vb[2] * xb[0] - vb[0] * xb[2], vb[0] * xb[1] - vb[1] * xb[0]];
for (zb = 0; zb < sb.v.length; zb += 3) { for (yb = 0; yb < 3; yb++) ya.push(tb.p[yb] + (wb[yb] * sb.v[zb] + vb[yb] * sb.v[zb + 1] + xb[yb] * sb.v[zb + 2]) * tb.s); for (yb = 0; yb < 3; yb++) za.push(wb[yb] * sb.n[zb] + vb[yb] * sb.n[zb + 1] + xb[yb] * sb.n[zb + 2]); Ba.push(sb.cor[zb], sb.cor[zb + 1], sb.cor[zb + 2]); } sb.f.forEach(function (Ab) { Ca.push(ub + Ab); }); }); };
qb(pb.flores, b.pompom(1)); qb(pb.botoes, b.botao(1)); return [Ka("Flor: " + ua, [0.93, 0.93, 0.88], 0.6, null, 1)];
}
b.frutos(xa, ob).slice(0, 1400).forEach(function (rb) { var sb = ya.length / 3, tb, ub; for (tb = 0; tb <= 6; tb++) for (ub = 0; ub < 9; ub++) { var vb = tb / 6 * Math.PI, wb = ub / 9 * 6.283185, xb = [Math.sin(vb) * Math.cos(wb), Math.cos(vb), Math.sin(vb) * Math.sin(wb)]; ya.push(rb.p[0] + xb[0] * rb.s, rb.p[1] + xb[1] * rb.s, rb.p[2] + xb[2] * rb.s); za.push(xb[0], xb[1], xb[2]); Ba.push(1, 1, 1); } for (tb = 0; tb < 6; tb++) for (ub = 0; ub < 9; ub++) { var yb = sb + tb * 9 + ub, zb = sb + tb * 9 + (ub + 1) % 9; Ca.push(yb, zb, yb + 9, zb, zb + 9, yb + 9); } });
return [Ka("Fruto: " + ua, ob.cores ? ob.cores[0][1] : [0.012, 0.005, 0.012], 0.25, null, 1)];
}
var pa = { temGrama: z, prontaGrama: A, grama: C, chaoGrama: D, VERSAO: 1, tem: j, pronta: k, grupo: ga, sol: ca, rala: ha, soltar: ia, paraRender: oa, _estado: function () { return { pacotes: h.length, fotos: e }; } };
a.PlantaFoto3d = pa;
if (typeof module !== "undefined" && module.exports) module.exports = pa;
})(typeof window !== "undefined" ? window : this);
