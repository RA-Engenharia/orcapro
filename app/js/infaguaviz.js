/*RA:03a7ef9cdf831205251a3f98558786c1:94d463594f7589655922cf60de72aeb4*/
(function (a) {
"use strict";
var b = 0.01;
function c(C, D, E) { return C < D ? D : (C > E ? E : C); }
function d(C, D, E, F) { var G = 1 / Math.tan(C / 2), H = new Float32Array(16); H[0] = G / D; H[5] = G; H[10] = (F + E) / (E - F); H[11] = -1; H[14] = 2 * F * E / (E - F); return H; }
function e(C, D) { return [C[0] - D[0], C[1] - D[1], C[2] - D[2]]; }
function f(C, D) { return [C[1] * D[2] - C[2] * D[1], C[2] * D[0] - C[0] * D[2], C[0] * D[1] - C[1] * D[0]]; }
function g(C) { var D = Math.sqrt(C[0] * C[0] + C[1] * C[1] + C[2] * C[2]) || 1; return [C[0] / D, C[1] / D, C[2] / D]; }
function h(C, D) { return C[0] * D[0] + C[1] * D[1] + C[2] * D[2]; }
function i(C, D, E) {
var F = g(e(D, C)), G = g(f(F, E)), H = f(G, F), I = new Float32Array(16);
I[0] = G[0]; I[4] = G[1]; I[8] = G[2]; I[1] = H[0]; I[5] = H[1]; I[9] = H[2]; I[2] = -F[0]; I[6] = -F[1]; I[10] = -F[2];
I[12] = -h(G, C); I[13] = -h(H, C); I[14] = h(F, C); I[15] = 1; return I;
}
function j(C, D) { var E = new Float32Array(16); for (var F = 0; F < 4; F++) for (var G = 0; G < 4; G++) { var H = 0; for (var I = 0; I < 4; I++) H += C[I * 4 + G] * D[F * 4 + I]; E[F * 4 + G] = H; } return E; }
var k = "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n";
var l =
"uniform sampler2D uT;uniform ivec2 uN;uniform vec4 uG;uniform mat4 uVP;uniform float uZref;\n" +
"vec4 T(int i,int j){return texelFetch(uT,ivec2(clamp(i,0,uN.x-1),clamp(j,0,uN.y-1)),0);}\n";
var m = k + l +
"out vec3 vW;out vec3 vN;out float vZ;\n" +
"float zv(int i,int j,float d){vec4 t=T(i,j);return t.y>0.5?t.x:d;}\n" +
"void main(){int id=gl_VertexID;int i=id%uN.x,j=id/uN.x;float z=T(i,j).x;\n" +
" float zl=zv(i-1,j,z),zr=zv(i+1,j,z),zu=zv(i,j-1,z),zd=zv(i,j+1,z);\n" +
" vN=normalize(vec3((zl-zr)*uG.y,2.0*uG.x,(zu-zd)*uG.y));\n" +
" vW=vec3((float(i)+0.5)*uG.x-uG.z,(z-uZref)*uG.y,(float(j)+0.5)*uG.x-uG.w);vZ=z;gl_Position=uVP*vec4(vW,1.0);}\n";
var n = k +
"in vec3 vW;in vec3 vN;in float vZ;uniform vec3 uSol;uniform vec2 uZ;uniform float uCurva;out vec4 o;\n" +
"void main(){float k=clamp((vZ-uZ.x)/max(uZ.y-uZ.x,0.01),0.0,1.0);\n" +
" vec3 baixo=vec3(0.33,0.49,0.25),meio=vec3(0.57,0.48,0.31),alto=vec3(0.78,0.72,0.58);\n" +
" vec3 c=k<0.5?mix(baixo,meio,k*2.0):mix(meio,alto,(k-0.5)*2.0);\n" +
" vec3 n=normalize(vN);float d=max(dot(n,uSol),0.0);float hemi=0.5+0.5*n.y;\n" +
" float l=0.22*hemi+0.95*d;c*=l;\n" +
" float f=vZ/uCurva;float g=abs(fract(f-0.5)-0.5)/max(fwidth(f),1e-5);float lin=1.0-clamp(g,0.0,1.0);c=mix(c,c*0.62,lin*0.55);\n" +
" o=vec4(c,1.0);}\n";
var o = k + l +
"uniform sampler2D uA;uniform sampler2D uB;uniform float uMix;uniform float uThr;\n" +
"out vec3 vW;out vec3 vN;out float vH;out vec2 vV;\n" +
"vec3 S(int i,int j){ivec2 p=ivec2(clamp(i,0,uN.x-1),clamp(j,0,uN.y-1));return mix(texelFetch(uA,p,0).rgb,texelFetch(uB,p,0).rgb,uMix);}\n" +
"float E(int i,int j,float d){vec4 t=T(i,j);if(t.y<0.5)return d;return t.x+S(i,j).x;}\n" +
"void main(){int id=gl_VertexID;int i=id%uN.x,j=id/uN.x;vec4 t=T(i,j);vec3 s=S(i,j);float h=s.x;\n" +
" float e=t.x+h;float el=E(i-1,j,e),er=E(i+1,j,e),eu=E(i,j-1,e),ed=E(i,j+1,e);\n" +
" vN=normalize(vec3((el-er)*uG.y,2.0*uG.x,(eu-ed)*uG.y));\n" +
" float wet=step(uThr,h);float y=(wet>0.5)?(e-uZref)*uG.y+0.012*uG.y:(t.x-uZref)*uG.y-0.15;\n" +
" vH=h;vV=s.yz;vW=vec3((float(i)+0.5)*uG.x-uG.z,y,(float(j)+0.5)*uG.x-uG.w);gl_Position=uVP*vec4(vW,1.0);}\n";
var p = k +
"in vec3 vW;in vec3 vN;in float vH;in vec2 vV;uniform sampler2D uNm;uniform vec3 uCam;uniform vec3 uSol;uniform float uTime;uniform float uThr;uniform float uBrilho;uniform float uFluxo;uniform float uEsc;out vec4 o;\n" +
"vec3 ceu(vec3 r){float k=clamp(r.y,0.0,1.0);vec3 c=mix(vec3(0.80,0.88,0.93),vec3(0.28,0.50,0.80),pow(k,0.6));float sd=max(dot(r,uSol),0.0);c+=vec3(1.0,0.93,0.78)*(pow(sd,300.0)*4.0+pow(sd,12.0)*0.18);return c;}\n" +
"void main(){if(vH<uThr)discard;\n" +
" float sp=length(vV);vec2 dir=sp>0.02?vV/sp:vec2(0.0);\n" +
" float vis=uFluxo*(0.12+min(sp,3.0)*0.30);\n" +
" vec2 uv=vW.xz*uEsc;float p0=fract(uTime*0.30),p1=fract(uTime*0.30+0.5);float w0=1.0-abs(1.0-2.0*p0);\n" +
" vec2 d=dir*vis;vec3 n0=texture(uNm,uv-d*p0).xyz*2.0-1.0;vec3 n1=texture(uNm,uv*1.37+vec2(0.31,0.17)-d*p1*1.37).xyz*2.0-1.0;\n" +
" vec3 dn=n0*w0+n1*(1.0-w0);\n" +
" float rip=0.20+0.55*min(sp,2.0)/2.0;vec3 N=normalize(vN+vec3(dn.x,0.0,dn.y)*rip);\n" +
" vec3 V=normalize(uCam-vW);float nv=max(dot(N,V),0.0);float fr=0.03+0.97*pow(1.0-nv,5.0);\n" +
" vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 sk=ceu(R);\n" +
" float sd=pow(max(dot(R,uSol),0.0),220.0)*uBrilho;\n" +
" float prof=1.0-exp(-vH*6.0);vec3 raso=vec3(0.22,0.58,0.82),fundo=vec3(0.02,0.15,0.40);vec3 c=mix(raso,fundo,prof);\n" +
" c=mix(c,sk,clamp(fr*0.85,0.0,0.9))+vec3(1.0,0.95,0.85)*sd;\n" +
" float esp=smoothstep(1.4,2.8,sp);c=mix(c,vec3(0.93,0.97,1.0),esp*0.35*(0.5+0.5*dn.x));\n" +
" float edge=smoothstep(uThr,uThr*2.5,vH);float a=mix(0.66,0.95,prof)*edge;a=max(a,fr*0.9*edge);\n" +
" o=vec4(c,clamp(a,0.0,1.0));}\n";
var q = k + "layout(location=0) in vec3 aP;layout(location=1) in float aA;uniform mat4 uVP;out float vA;void main(){vA=aA;gl_Position=uVP*vec4(aP,1.0);}\n";
var r = k + "in float vA;out vec4 o;void main(){o=vec4(0.80,0.92,1.0,vA*0.30);}\n";
function s(C) {
var D = new Float32Array(C * C), E = 1337, F, G, H;
function I() { E = (E * 1664525 + 1013904223) >>> 0; return E / 4294967296; }
for (F = 0; F < 5; F++) {
var J = 4 << F, K = 1 / (1 << F), L = new Float32Array(J * J);
for (G = 0; G < L.length; G++) L[G] = I();
for (H = 0; H < C; H++) for (G = 0; G < C; G++) {
var M = G / C * J, N = H / C * J, O = Math.floor(M), P = Math.floor(N), Q = M - O, R = N - P;
Q = Q * Q * (3 - 2 * Q); R = R * R * (3 - 2 * R);
var S = L[(P % J) * J + (O % J)], T = L[(P % J) * J + ((O + 1) % J)], U = L[((P + 1) % J) * J + (O % J)], V = L[((P + 1) % J) * J + ((O + 1) % J)];
D[H * C + G] += K * ((S + (T - S) * Q) * (1 - R) + (U + (V - U) * Q) * R);
}
}
var W = new Uint8Array(C * C * 4), X = 6.0;
for (H = 0; H < C; H++) for (G = 0; G < C; G++) {
var Y = D[H * C + (G + 1) % C] - D[H * C + (G + C - 1) % C], Z = D[((H + 1) % C) * C + G] - D[((H + C - 1) % C) * C + G];
var _ = -Y * X, $ = -Z * X, aa = 1, ba = Math.sqrt(_ * _ + $ * $ + aa * aa), ca = (H * C + G) * 4;
W[ca] = Math.round((_ / ba * 0.5 + 0.5) * 255); W[ca + 1] = Math.round(($ / ba * 0.5 + 0.5) * 255); W[ca + 2] = Math.round((aa / ba * 0.5 + 0.5) * 255); W[ca + 3] = 255;
}
return W;
}
function t(C, D) {
D = D || {};
var E = a.document, F = E.createElement("canvas"), G = null;
F.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;cursor:grab";
C.appendChild(F);
try { G = F.getContext("webgl2", { antialias: true, alpha: false, preserveDrawingBuffer: true }); } catch (pa) { G = null; }
if (!G) { C.removeChild(F); return { ok: false, motivo: "Este navegador não tem WebGL2 (necessário para a água em 3D)." }; }
function H(pa, qa) {
function ra(xa, ya) { var za = G.createShader(xa); G.shaderSource(za, ya); G.compileShader(za); if (!G.getShaderParameter(za, G.COMPILE_STATUS)) throw new Error(G.getShaderInfoLog(za)); return za; }
var sa = G.createProgram(); G.attachShader(sa, ra(G.VERTEX_SHADER, pa)); G.attachShader(sa, ra(G.FRAGMENT_SHADER, qa)); G.linkProgram(sa);
if (!G.getProgramParameter(sa, G.LINK_STATUS)) throw new Error(G.getProgramInfoLog(sa));
var ta = {}, ua = G.getProgramParameter(sa, G.ACTIVE_UNIFORMS);
for (var va = 0; va < ua; va++) { var wa = G.getActiveUniform(sa, va); ta[wa.name] = G.getUniformLocation(sa, wa.name); }
return { p: sa, u: ta };
}
var I, J, K;
try { I = H(m, n); J = H(o, p); K = H(q, r); }
catch (pa) { C.removeChild(F); return { ok: false, motivo: "Falha ao compilar o visualizador: " + (pa && pa.message ? pa.message : pa) }; }
G.getExtension("EXT_color_buffer_float");
var L = G.getExtension("EXT_texture_filter_anisotropic");
var M = { ok: true, canvas: F, gl: G, opcoes: { exagero: N(D.exagero, 1), particulas: D.particulas !== false, brilho: 1.0, fluxoVisual: 6, curva: 1, depurar: !!D.depurar },
cam: { az: -0.5, el: 0.58, dist: 100, alvo: [0, 0, 0] }, tempo: 0, G: null, quadros: [], rodando: false, info: { tris: 0 } };
function N(pa, qa) { return pa == null || !isFinite(Number(pa)) ? qa : Number(pa); }
function O(pa, qa, ra, sa, ta, ua, va) {
var wa = G.createTexture(); G.bindTexture(G.TEXTURE_2D, wa);
G.texImage2D(G.TEXTURE_2D, 0, ra, pa, qa, 0, sa, ta, ua);
G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, va); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.NEAREST === va ? G.NEAREST : G.LINEAR);
G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_S, G.CLAMP_TO_EDGE); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_T, G.CLAMP_TO_EDGE);
return wa;
}
var P = 512, Q = G.createTexture();
G.bindTexture(G.TEXTURE_2D, Q);
G.texImage2D(G.TEXTURE_2D, 0, G.RGBA8, P, P, 0, G.RGBA, G.UNSIGNED_BYTE, s(P));
G.generateMipmap(G.TEXTURE_2D);
G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.LINEAR_MIPMAP_LINEAR); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MAG_FILTER, G.LINEAR);
G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_S, G.REPEAT); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_WRAP_T, G.REPEAT);
if (L) G.texParameterf(G.TEXTURE_2D, L.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, G.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
var R = G.getError();
var S = G.createVertexArray(), T = G.createBuffer(), U = 0, V = null, W = null, X = null, Y = null, Z = null, _ = -1, $ = -1;
var aa = G.createVertexArray(), ba = G.createBuffer(), ca = G.createBuffer(), da = { n: 0, x: null, z: null, vida: null, idade: null, dados: null }, ea = [], fa = 0;
function ga(pa) { if (M.opcoes.depurar && !M.erroGL) { var qa = G.getError(); if (qa) M.erroGL = pa + ':' + qa; } }
M.definirGrade = function (pa) {
M.G = pa; var qa = pa.nx, ra = pa.nz, sa = qa * ra, ta, ua, va, wa = Infinity, xa = -Infinity;
var ya = new Float32Array(sa * 4);
for (va = 0; va < sa; va++) { ya[4 * va] = pa.zb[va]; ya[4 * va + 1] = pa.ativo[va] ? 1 : 0; if (pa.ativo[va]) { if (pa.zb[va] < wa) wa = pa.zb[va]; if (pa.zb[va] > xa) xa = pa.zb[va]; } }
M.zmin = wa; M.zmax = xa;
V = O(qa, ra, G.RGBA32F, G.RGBA, G.FLOAT, ya, G.NEAREST);
W = O(qa, ra, G.RGBA32F, G.RGBA, G.FLOAT, new Float32Array(sa * 4), G.NEAREST); X = O(qa, ra, G.RGBA32F, G.RGBA, G.FLOAT, new Float32Array(sa * 4), G.NEAREST);
Y = new Float32Array(sa * 4); Z = new Float32Array(sa * 4); _ = $ = -1;
var za = []; for (ua = 0; ua < ra - 1; ua++) for (ta = 0; ta < qa - 1; ta++) {
var Aa = ua * qa + ta, Ba = Aa + 1, Ca = Aa + qa, Da = Ca + 1;
if (pa.ativo[Aa] && pa.ativo[Ba] && pa.ativo[Ca] && pa.ativo[Da]) za.push(Aa, Ca, Ba, Ba, Ca, Da);
}
U = za.length; M.info.tris = U / 3;
G.bindVertexArray(S); G.bindBuffer(G.ELEMENT_ARRAY_BUFFER, T); G.bufferData(G.ELEMENT_ARRAY_BUFFER, new Uint32Array(za), G.STATIC_DRAW);
var Ea = Math.max(qa, ra) * pa.dx; M.ext = Ea;
M.cam.dist = Ea * 1.0; M.cam.alvo = [0, ((wa + xa) / 2 - wa) * M.opcoes.exagero * 0.5, 0];
M.opcoes.curva = Ea > 400 ? 5 : (Ea > 120 ? 2 : (Ea > 40 ? 1 : 0.5));
var Fa = Math.min(7000, Math.max(800, Math.round(M.info.tris * 0.35)));
da.n = Fa; da.x = new Float32Array(Fa); da.z = new Float32Array(Fa); da.vida = new Float32Array(Fa); da.idade = new Float32Array(Fa); da.dados = new Float32Array(Fa * 4 * 4);
var Ga = new Uint32Array(Fa * 6); for (ta = 0; ta < Fa; ta++) { var Ha = ta * 4; Ga.set([Ha, Ha + 1, Ha + 2, Ha + 1, Ha + 3, Ha + 2], ta * 6); }
G.bindVertexArray(aa); G.bindBuffer(G.ELEMENT_ARRAY_BUFFER, ca); G.bufferData(G.ELEMENT_ARRAY_BUFFER, Ga, G.STATIC_DRAW);
G.bindBuffer(G.ARRAY_BUFFER, ba); G.bufferData(G.ARRAY_BUFFER, da.dados.byteLength, G.DYNAMIC_DRAW);
G.enableVertexAttribArray(0); G.vertexAttribPointer(0, 3, G.FLOAT, false, 16, 0); G.enableVertexAttribArray(1); G.vertexAttribPointer(1, 1, G.FLOAT, false, 16, 12);
for (ta = 0; ta < Fa; ta++) { da.idade[ta] = 1e9; }
G.bindVertexArray(null);
M.erroGrade = G.getError(); M.erroInit = R;
};
M.addQuadro = function (pa) { M.quadros.push(pa); };
function ha(pa, qa, ra) {
var sa = pa.length / 4, ta;
for (ta = 0; ta < sa; ta++) { pa[4 * ta] = ra.h[ta] / 2000; pa[4 * ta + 1] = ra.u[ta] / 200; pa[4 * ta + 2] = ra.w[ta] / 200; pa[4 * ta + 3] = 0; }
G.bindTexture(G.TEXTURE_2D, qa); G.texSubImage2D(G.TEXTURE_2D, 0, 0, 0, M.G.nx, M.G.nz, G.RGBA, G.FLOAT, pa); ga('carregar');
}
var ia = 0;
M.setTempo = function (pa) {
M.tempo = pa; var qa = M.quadros; if (!qa.length || !M.G) return;
var ra = 0; while (ra < qa.length - 2 && qa[ra + 1].t <= pa) ra++;
var sa = Math.min(ra + 1, qa.length - 1);
if (ra !== _) { ha(Y, W, qa[ra]); _ = ra; ea = null; }
if (sa !== $) { ha(Z, X, qa[sa]); $ = sa; }
ia = (sa === ra) ? 0 : c((pa - qa[ra].t) / (qa[sa].t - qa[ra].t), 0, 1);
};
function ja(pa, qa) {
var ra = M.G, sa = (pa - ra.x0) / ra.dx - 0.5, ta = (qa - ra.z0) / ra.dx - 0.5, ua = Math.floor(sa), va = Math.floor(ta);
if (ua < 0 || va < 0 || ua >= ra.nx - 1 || va >= ra.nz - 1) return null;
var wa = sa - ua, xa = ta - va, ya = (va * ra.nx + ua) * 4, za = ya + ra.nx * 4, Aa = [0, 0, 0], Ba = [(1 - wa) * (1 - xa), wa * (1 - xa), (1 - wa) * xa, wa * xa], Ca = [ya, ya + 4, za, za + 4], Da, Ea;
for (Da = 0; Da < 4; Da++) for (Ea = 0; Ea < 3; Ea++) Aa[Ea] += Ba[Da] * (Y[Ca[Da] + Ea] * (1 - ia) + Z[Ca[Da] + Ea] * ia);
return Aa;
}
function ka(pa) {
var qa = M.G, ra = ea ? ea.length : 0;
if (!ea) { ea = []; for (var sa = 0; sa < qa.nx * qa.nz; sa++) if (Y[4 * sa] > 0.03 && Y[4 * sa + 1] * Y[4 * sa + 1] + Y[4 * sa + 2] * Y[4 * sa + 2] > 0.0064) ea.push(sa); ra = ea.length; }
if (!ra) { da.idade[pa] = 1e9; return false; }
var ta = ea[Math.floor(Math.random() * ra)], ua = ta % qa.nx, va = Math.floor(ta / qa.nx);
da.x[pa] = qa.x0 + (ua + Math.random()) * qa.dx; da.z[pa] = qa.z0 + (va + Math.random()) * qa.dx; da.idade[pa] = 0; da.vida[pa] = 1.2 + Math.random() * 2.2; return true;
}
function la(pa) {
var qa = M.G, ra = da.n, sa, ta = M.ext, ua = ta * 0.0004, va = M.opcoes.exagero, wa = M.opcoes.fluxoVisual, xa = 0;
for (sa = 0; sa < ra; sa++) {
if (ea && sa >= Math.max(40, Math.ceil(ea.length * 1.0))) { ma(sa, 0, 0, 0, 0, 0, 0, 0); continue; }
if (da.idade[sa] >= da.vida[sa]) { if (!ka(sa)) { ma(sa, 0, 0, 0, 0, 0, 0, 0); continue; } }
var ya = ja(da.x[sa], da.z[sa]);
if (!ya || ya[0] < 0.02) { da.idade[sa] = 1e9; ma(sa, 0, 0, 0, 0, 0, 0, 0); continue; }
var za = ya[1], Aa = ya[2], Ba = Math.sqrt(za * za + Aa * Aa);
if (Ba < 0.05) { da.idade[sa] = 1e9; ma(sa, 0, 0, 0, 0, 0, 0, 0); continue; }
da.x[sa] += za * wa * pa; da.z[sa] += Aa * wa * pa; da.idade[sa] += pa;
var Ca = Math.min(1, da.idade[sa] * 2.5, (da.vida[sa] - da.idade[sa]) * 2.5);
var Da = Ba > 1e-4 ? za / Ba : 1, Ea = Ba > 1e-4 ? Aa / Ba : 0, Fa = c(Ba * wa * 0.25, ua * 2.0, ta * 0.03);
var Ga = da.x[sa] - qa.x0 - 0.0, Ha = da.z[sa] - qa.z0;
var Ia = c(Math.floor(Ga / qa.dx), 0, qa.nx - 1), Ja = c(Math.floor(Ha / qa.dx), 0, qa.nz - 1), Ka = (Ja * qa.nx + Ia) * 4;
var La = Y[Ka] * (1 - ia) + Z[Ka] * ia, Ma = (qa.zb[Ja * qa.nx + Ia] + La - M.zref) * va + 0.02 * va + ua * 0.5;
var Na = da.x[sa] - qa.x0 - qa.nx * qa.dx / 2, Oa = da.z[sa] - qa.z0 - qa.nz * qa.dx / 2, Pa = -Ea * ua, Qa = Da * ua, Ra = Na - Da * Fa, Sa = Oa - Ea * Fa;
var Ta = 0.8 * Ca * c((Ba - 0.08) / 0.9, 0.0, 1.0), Ua = 0.0;
ma(sa, Na - Pa, Ma, Oa - Qa, Ta, Na + Pa, Ma, Oa + Qa, Ta, Ra - Pa, Ma, Sa - Qa, Ua, Ra + Pa, Ma, Sa + Qa, Ua); xa++;
}
G.bindVertexArray(aa); G.bindBuffer(G.ARRAY_BUFFER, ba); G.bufferSubData(G.ARRAY_BUFFER, 0, da.dados);
return xa;
}
function ma(pa, qa, ra, sa, ta, ua, va, wa, xa, ya, za, Aa, Ba, Ca, Da, Ea, Fa) {
var Ga = pa * 16, Ha = da.dados;
if (arguments.length < 10) { for (var Ia = 0; Ia < 16; Ia++) Ha[Ga + Ia] = 0; return; }
Ha[Ga] = qa; Ha[Ga + 1] = ra; Ha[Ga + 2] = sa; Ha[Ga + 3] = ta; Ha[Ga + 4] = ua; Ha[Ga + 5] = va; Ha[Ga + 6] = wa; Ha[Ga + 7] = xa; Ha[Ga + 8] = ya; Ha[Ga + 9] = za; Ha[Ga + 10] = Aa; Ha[Ga + 11] = Ba; Ha[Ga + 12] = Ca; Ha[Ga + 13] = Da; Ha[Ga + 14] = Ea; Ha[Ga + 15] = Fa;
}
function na() {
var pa = Math.min(a.devicePixelRatio || 1, 2), qa = Math.max(2, Math.round(C.clientWidth * pa)), ra = Math.max(2, Math.round(C.clientHeight * pa));
if (F.width !== qa || F.height !== ra) { F.width = qa; F.height = ra; }
}
M.desenhar = function (pa) {
if (!M.G || !V) return; na(); pa = pa == null ? 0.016 : pa; fa += pa;
var qa = M.G, ra = M.opcoes.exagero, sa = M.cam; M.zref = M.zmin;
var ta = sa.dist * Math.cos(sa.el) * Math.sin(sa.az), ua = sa.dist * Math.sin(sa.el), va = sa.dist * Math.cos(sa.el) * Math.cos(sa.az);
var wa = [sa.alvo[0] + ta, sa.alvo[1] + ua, sa.alvo[2] + va], xa = F.width / F.height;
var ya = j(d(0.8, xa, Math.max(0.05, M.ext * 0.002), M.ext * 12), i(wa, sa.alvo, [0, 1, 0]));
G.viewport(0, 0, F.width, F.height); G.clearColor(0.78, 0.86, 0.92, 1); G.clear(G.COLOR_BUFFER_BIT | G.DEPTH_BUFFER_BIT); G.enable(G.DEPTH_TEST);
var za = g([-0.45, 0.62, 0.55]), Aa = [qa.dx, ra, qa.nx * qa.dx / 2, qa.nz * qa.dx / 2];
function Ba(Ca) {
G.uniform4fv(Ca.u.uG, Aa); G.uniform2i(Ca.u.uN, qa.nx, qa.nz); G.uniformMatrix4fv(Ca.u.uVP, false, ya); G.uniform1f(Ca.u.uZref, M.zref);
G.activeTexture(G.TEXTURE0); G.bindTexture(G.TEXTURE_2D, V); G.uniform1i(Ca.u.uT, 0);
}
G.bindVertexArray(S);
ga('antes'); G.useProgram(I.p); Ba(I); G.uniform3fv(I.u.uSol, za); G.uniform2f(I.u.uZ, M.zmin, M.zmax); G.uniform1f(I.u.uCurva, M.opcoes.curva);
G.disable(G.BLEND); ga('terreno-uniforms'); G.drawElements(G.TRIANGLES, U, G.UNSIGNED_INT, 0); ga('terreno-draw');
if (_ >= 0) {
G.useProgram(J.p); Ba(J);
G.activeTexture(G.TEXTURE1); G.bindTexture(G.TEXTURE_2D, W); G.uniform1i(J.u.uA, 1);
G.activeTexture(G.TEXTURE2); G.bindTexture(G.TEXTURE_2D, X); G.uniform1i(J.u.uB, 2);
G.activeTexture(G.TEXTURE3); G.bindTexture(G.TEXTURE_2D, Q); G.uniform1i(J.u.uNm, 3);
G.uniform1f(J.u.uMix, ia); G.uniform1f(J.u.uThr, b); G.uniform3fv(J.u.uCam, wa); G.uniform3fv(J.u.uSol, za); G.uniform1f(J.u.uTime, fa);
G.uniform1f(J.u.uBrilho, M.opcoes.brilho); G.uniform1f(J.u.uFluxo, 0.9); G.uniform1f(J.u.uEsc, 1 / Math.max(2.5, qa.dx * 2.2));
G.enable(G.BLEND); G.blendFunc(G.SRC_ALPHA, G.ONE_MINUS_SRC_ALPHA); G.depthMask(false);
ga('agua-uniforms'); G.drawElements(G.TRIANGLES, U, G.UNSIGNED_INT, 0); ga('agua-draw');
if (M.opcoes.particulas) {
la(pa); ga('particulas-buf');
G.useProgram(K.p); G.uniformMatrix4fv(K.u.uVP, false, ya); G.blendFunc(G.SRC_ALPHA, G.ONE); G.bindVertexArray(aa);
G.drawElements(G.TRIANGLES, da.n * 6, G.UNSIGNED_INT, 0); ga('particulas-draw');
}
G.depthMask(true); G.disable(G.BLEND);
}
G.bindVertexArray(null); ga('fim');
};
M.iniciar = function () {
if (M.rodando) return; M.rodando = true; var pa = 0;
(function qa(ra) { if (!M.rodando) return; var sa = pa ? Math.min(0.1, (ra - pa) / 1000) : 0.016; pa = ra; if (M.aoQuadro) M.aoQuadro(sa); M.desenhar(sa); a.requestAnimationFrame(qa); })(0);
};
M.parar = function () { M.rodando = false; };
M.destruir = function () { M.rodando = false; try { C.removeChild(F); } catch (pa) {} };
M.enquadrar = function (pa, qa) { if (pa != null) M.cam.az = pa; if (qa != null) M.cam.el = qa; M.cam.dist = M.ext * 1.0; };
var oa = null;
F.addEventListener("pointerdown", function (pa) { oa = { x: pa.clientX, y: pa.clientY, pan: pa.button === 2 || pa.shiftKey }; try { F.setPointerCapture(pa.pointerId); } catch (qa) {} F.style.cursor = "grabbing"; });
F.addEventListener("pointerup", function () { oa = null; F.style.cursor = "grab"; });
F.addEventListener("pointermove", function (pa) {
if (!oa) return; var qa = pa.clientX - oa.x, ra = pa.clientY - oa.y; oa.x = pa.clientX; oa.y = pa.clientY;
if (oa.pan) { var sa = M.cam.dist * 0.0012; M.cam.alvo[0] -= (Math.cos(M.cam.az) * qa + Math.sin(M.cam.az) * Math.sin(M.cam.el) * ra) * sa; M.cam.alvo[2] -= (-Math.sin(M.cam.az) * qa + Math.cos(M.cam.az) * Math.sin(M.cam.el) * ra) * sa; }
else { M.cam.az -= qa * 0.006; M.cam.el = c(M.cam.el + ra * 0.006, 0.08, 1.52); }
if (!M.rodando) M.desenhar(0);
});
F.addEventListener("wheel", function (pa) { pa.preventDefault(); M.cam.dist = c(M.cam.dist * (pa.deltaY > 0 ? 1.1 : 0.9), M.ext * 0.05, M.ext * 6); if (!M.rodando) M.desenhar(0); }, { passive: false });
F.addEventListener("contextmenu", function (pa) { pa.preventDefault(); });
return M;
}
var u = {
lamina: [[0, [235, 245, 252]], [0.25, [150, 200, 232]], [0.55, [58, 130, 200]], [1, [8, 48, 107]]],
velocidade: [[0, [255, 255, 217]], [0.35, [127, 205, 187]], [0.65, [44, 127, 184]], [1, [37, 52, 148]]],
risco: [[0, [255, 245, 200]], [0.35, [253, 174, 97]], [0.7, [215, 48, 39]], [1, [74, 0, 70]]],
acumulo: [[0, [253, 230, 138]], [0.5, [245, 158, 11]], [1, [120, 53, 15]]],
erosao: [[0, [254, 226, 226]], [0.4, [248, 113, 113]], [0.75, [185, 28, 28]], [1, [69, 10, 10]]]
};
var v = [[186, 228, 179], [255, 237, 120], [253, 174, 97], [244, 109, 67], [215, 48, 39], [90, 0, 90]];
function w(C, D) {
D = c(D, 0, 1);
for (var E = 1; E < C.length; E++) if (D <= C[E][0]) { var F = C[E - 1], G = C[E], H = (D - F[0]) / (G[0] - F[0]); return [F[1][0] + (G[1][0] - F[1][0]) * H, F[1][1] + (G[1][1] - F[1][1]) * H, F[1][2] + (G[1][2] - F[1][2]) * H]; }
return C[C.length - 1][1];
}
function x(C, D, E, F) {
F = F || {}; var G = D.nx, H = D.nz, I = G * H, J, K, L, M = F.max;
if (!(M > 0)) { M = 0; for (J = 0; J < I; J++) if (D.ativo[J] && E[J] > M) M = E[J]; if (!(M > 0)) M = 1; }
var N = u[F.rampa || "lamina"], O = F.limiar == null ? M * 0.002 : F.limiar;
var P = C.clientWidth || 800, Q = C.clientHeight || 500, R = Math.min(a.devicePixelRatio || 1, 2);
C.width = Math.round(P * R); C.height = Math.round(Q * R);
var S = C.getContext("2d"), T = a.document.createElement("canvas"); T.width = G; T.height = H;
var U = T.getContext("2d"), V = U.createImageData(G, H);
for (L = 0; L < H; L++) for (K = 0; K < G; K++) {
J = L * G + K; var W = J * 4;
if (!D.ativo[J]) { V.data[W + 3] = 0; continue; }
var X = D.ativo[J - (K > 0 ? 1 : 0)] ? D.zb[J - (K > 0 ? 1 : 0)] : D.zb[J], Y = D.ativo[J + (K < G - 1 ? 1 : 0)] ? D.zb[J + (K < G - 1 ? 1 : 0)] : D.zb[J];
var Z = L > 0 && D.ativo[J - G] ? D.zb[J - G] : D.zb[J], _ = L < H - 1 && D.ativo[J + G] ? D.zb[J + G] : D.zb[J];
var $ = (X - Y) / (2 * D.dx), aa = (Z - _) / (2 * D.dx), ba = c(0.62 + (-0.45 * $ * 1.0 + 0.55 * aa * 1.0) * 1.6, 0.35, 1.0), ca = 214 * ba + 20;
var da = [ca, ca * 0.99, ca * 0.95];
if (F.classes) { var ea = F.classes[J]; if (ea > 0) { var fa = v[Math.min(ea, 6) - 1]; da = [da[0] * 0.15 + fa[0] * 0.85, da[1] * 0.15 + fa[1] * 0.85, da[2] * 0.15 + fa[2] * 0.85]; } }
else if (E[J] > O) { var ga = w(N, E[J] / M), ha = 0.88; da = [da[0] * (1 - ha) + ga[0] * ha, da[1] * (1 - ha) + ga[1] * ha, da[2] * (1 - ha) + ga[2] * ha]; }
V.data[W] = da[0]; V.data[W + 1] = da[1]; V.data[W + 2] = da[2]; V.data[W + 3] = 255;
}
U.putImageData(V, 0, 0);
S.fillStyle = "#f4f6f3"; S.fillRect(0, 0, C.width, C.height);
var ia = Math.min(C.width / G, (C.height - 44 * R) / H) * 0.97, ja = G * ia, ka = H * ia, la = (C.width - ja) / 2, ma = (C.height - 40 * R - ka) / 2;
S.imageSmoothingEnabled = ia < 3; S.drawImage(T, la, ma, ja, ka);
S.strokeStyle = "#7d8f7c"; S.lineWidth = 1; S.strokeRect(la, ma, ja, ka);
S.fillStyle = "#2b3d2a"; S.font = (11 * R) + "px sans-serif";
var na = z(G * D.dx / 5), oa = na / D.dx * ia; S.beginPath(); S.moveTo(la, ma + ka + 14 * R); S.lineTo(la + oa, ma + ka + 14 * R); S.lineWidth = 2 * R; S.stroke();
S.fillText(na + " m   (x para a direita, z para baixo)", la + oa + 8 * R, ma + ka + 18 * R);
var pa = []; for (K = 0; K <= 5; K++) { var qa = M * K / 5; pa.push({ v: qa, cor: w(N, K / 5) }); }
return { max: M, faixas: pa };
}
function y(C, D, E) {
var F = "<div class='ia-leg'><b>Perigo da lâmina e da velocidade (classes H1 a H6)</b>";
C.forEach(function (G, H) { var I = v[H]; F += "<div title='" + String(G.descricao).replace(/'/g, "") + "' style='display:flex;gap:6px;align-items:center;margin:2px 0;font-size:11px'><i style='flex:none;width:14px;height:14px;border-radius:3px;border:1px solid rgba(0,0,0,.25);background:rgb(" + I.join(",") + ")'></i><span><b>" + G.classe + "</b> " + (G.curta || G.descricao) + (D && D[H] != null ? " · " + (Math.round(D[H] * 10) / 10).toString().replace(".", ",") + " m²" : "") + "</span></div>"; });
return F + "<small>Fonte: " + E + ". Cada célula leva a pior classe que atingiu na chuva.</small></div>";
}
function z(C) { var D = Math.pow(10, Math.floor(Math.log(C) / Math.LN10)), E = C / D; return (E < 1.5 ? 1 : E < 3.5 ? 2 : E < 7.5 ? 5 : 10) * D; }
function A(C, D, E, F) {
var G = "<div class='ia-leg'><b>" + D + "</b><div class='ia-rampa' style='background:linear-gradient(90deg," + C.faixas.map(function (H) { return "rgb(" + H.cor.map(Math.round).join(",") + ")"; }).join(",") + ")'></div><div class='ia-rampa-n'>";
C.faixas.forEach(function (H) { G += "<span>" + H.v.toFixed(F).replace(".", ",") + "</span>"; });
return G + "</div><small>" + E + "</small></div>";
}
var B = { criar: t, mapa: x, legendaHtml: A, mapaNormais: s, legendaClassesHtml: y, PALETA_CLASSES: v, RAMPAS: u, LIM: b };
a.InfAguaViz = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
