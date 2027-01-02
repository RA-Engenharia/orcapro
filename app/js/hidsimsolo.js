/*RA:754f3d29032ee8161b4e18a56c52a4a6:c69a53f4751670ea6b085ba0bb0933b9*/
(function (a) {
"use strict";
var b = 10;
var c = [
"varying vec2 vP;uniform vec4 tb[" + b + "];uniform float tr[" + b + "];uniform vec2 cx,cal;uniform float px;",
"float h1(vec2 p){p=fract(p*vec2(127.34,311.21));p+=dot(p,p+34.23);return fract(p.x*p.y);}vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n*17.3+3.1));}",
"float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}",
"float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}",
"vec3 vo(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h2(i+g);vec2 r=g+o*.86+.07-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h1(i+g+9.1);}else if(d<b)b=d;}return vec3(sqrt(a),sqrt(b),id);}",
"float torrao(vec2 p,out float id){vec3 v=vo(p);id=v.z;float e=v.y-v.x;return smoothstep(-.10,.42,e)*(.55+.45*v.z)*(1.-.35*v.x);}",
"float pedra(vec2 p,float q,out float id){vec2 i=floor(p),f=fract(p);float m=0.;id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);float k=h1(i+g+5.7);if(k>q)continue;vec2 o=h2(i+g+2.3),r=g+.2+o*.6-f;float an=o.x*6.28;r=mat2(cos(an),sin(an),-sin(an),cos(an))*r;r.y*=1.25+.7*o.y;float R=.16+.24*h1(i+g+8.9),at=atan(r.y,r.x);R*=1.+.16*sin(at*3.+o.x*9.)+.10*sin(at*5.+o.y*20.);float d=length(r)/R;if(d<1.){float h=sqrt(1.-d*d);h=min(h,.72+.2*vn(r*9./R));if(h>m){m=h;id=h1(i+g+1.3)+.001;}}}return m;}",
"float seg(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;return length(a-b*clamp(dot(a,b)/dot(b,b),0.,1.));}",
"float areia(vec2 p){float w=(fb(p*9.)-.5)*.034+(fb(p*55.)-.5)*.010,k=max(smoothstep(cx.x+.055,cx.x+.040,abs(p.x)+w)*smoothstep(-cx.y+.01,-cx.y,p.y)*smoothstep(-cx.y-.062,-cx.y-.052,p.y+w),0.);for(int i=0;i<" + b + ";i++){if(tr[i]<=0.)continue;float d=seg(p,tb[i]);k=max(k,smoothstep(tr[i]+.040,tr[i]+.022,d+w*1.6)*smoothstep(.012,-.012,p.y-min(tb[i].y,tb[i].w)-w));}return k;}",
"vec4 solo(vec2 p){float i1,i2,i3,ip,ip2;vec2 w=p+.006*vec2(fb(p*26.)-.5,fb(p*26.+7.)-.5);float y=p.y+(fb(vec2(p.x*2.3,1.))-.5)*.09;",
"float a=torrao(w*vec2(44.,52.),i1),b=torrao(w*118.+4.,i2),c=torrao(w*310.+9.,i3);float gr=vn(p*900.);float fo=smoothstep(-.155,-.215,y+(fb(p*16.)-.5)*.05);",
"float ra=smoothstep(.06,.0,abs(p.x)-cx.x-.10+(fb(p*7.)-.5)*.07)*smoothstep(-cx.y-.10,-cx.y-.04,p.y);",
"vec3 veg=mix(vec3(.085,.052,.032),vec3(.165,.105,.066),i1*.5+i2*.5),sub=mix(vec3(.270,.112,.055),vec3(.430,.200,.100),i1*.45+i2*.35+fb(p*5.)*.35);sub=mix(sub,vec3(.47,.29,.15),smoothstep(.56,.74,fb(p*3.1+11.))*.55);",
"vec3 k=mix(veg,sub,fo);vec3 mi=mix(veg*1.25,sub,smoothstep(.36,.60,vn(w*30.)*.6+i1*.4));k=mix(k,mi,ra*.85);float h=a*.0040*(1.-ra*.35)*smoothstep(.30,.62,fb(p*9.+5.))+b*.0026+c*.0013+fb(p*19.)*.006+gr*.00025+fb(p*70.)*.0016;k*=.66+.20*a+.20*b+.20*c;k*=.86+.28*gr;",
"float po=smoothstep(.66,.74,fb(w*64.+2.))*smoothstep(.46,.60,fb(w*12.+8.));k*=1.-.75*po;h-=po*.002;",
"float q=pedra(p*vec2(17.,19.)+1.7,.11,ip),q2=pedra(p*58.+6.,.13,ip2);if(q2>0.){k=mix(vec3(.30,.235,.175),vec3(.56,.47,.37),ip2)*(.70+.5*vn(p*500.));h=.0015+q2*.0042;}if(q>0.){vec3 pc=ip<.35?vec3(.33,.30,.27):ip<.7?vec3(.50,.43,.35):vec3(.40,.26,.18);k=pc*(.62+.55*fb(p*150.+ip*40.))*(.9+.25*gr);h=.003+q*.0120;}",
"float ar=areia(p);if(ar>.0){float g1=vn(p*1500.),g2=vn(p*720.);vec3 ac=mix(vec3(.43,.315,.19),vec3(.64,.51,.335),g1)*(.80+.3*g2)*(.9+.2*fb(p*30.));float e=smoothstep(.25,.75,ar+(vn(p*260.)-.5)*.5);k=mix(k,ac,e);h=mix(h,g1*.0009+g2*.0009+fb(p*60.)*.0012,e);}",
"if(p.x>cal.x&&p.x<cal.y&&p.y<.001){float bo=(fb(p*40.)-.5)*.006;if(p.y>-.052+bo){float id;vec2 cp=p*vec2(74.,82.);float g=pedra(cp,.92,id),f2=pedra(p*190.+3.,.7,ip2);vec3 cc=mix(vec3(.40,.395,.38),vec3(.52,.515,.495),vn(p*420.))*(.9+.2*fb(p*50.));h=vn(p*700.)*.0006;if(f2>.25){cc=mix(cc,mix(vec3(.30,.29,.28),vec3(.62,.58,.52),ip2),.75);}if(g>.18){cc=(id<.4?vec3(.235,.245,.255):id<.75?vec3(.37,.365,.36):vec3(.50,.45,.40))*(.75+.5*vn(p*600.));h+=.0006;}cc*=1.-.5*smoothstep(.76,.82,vn(p*230.+5.));k=cc;}else if(p.y>-.078+bo*1.6){float id;float g=pedra(p*120.,1.,id);k=mix(vec3(.25,.22,.19),vec3(.47,.44,.40),id)*(.35+.75*g)*(.8+.4*gr);h=g*.005;}}",
"float rz=fb(p*vec2(13.,5.)+3.);float r1=smoothstep(.010,.004,abs(rz-.5)*1.)*smoothstep(-.19,-.03,y)*step(-.05,0.);float r2=smoothstep(.007,.002,abs(fb(p*vec2(31.,12.)+9.)-.48))*smoothstep(-.12,-.02,y);if(!(p.x>cal.x-.02&&p.x<cal.y+.02)){float r=max(r1*.8,r2)*(1.-step(.01,q));k=mix(k,vec3(.42,.32,.20)*(.7+.5*gr),r*.75);h+=r*.0016;}",
"return vec4(h,k);}",
"vec3 luz(vec2 p){float e=max(px*.8,.00035);vec4 a=solo(p);float hx=solo(p+vec2(e,0.)).x-a.x,hy=solo(p+vec2(0.,e)).x-a.x;vec3 N=normalize(vec3(-hx/e*.62,-hy/e*.62,1.));float d=max(dot(N,normalize(vec3(-.50,.66,.56))),0.);vec3 k=a.yzw*(.34+1.18*d)+a.yzw*max(N.y,0.)*vec3(.10,.13,.17);",
"float s=1.;vec2 b=abs(vec2(p.x,p.y+cx.y*.5))-vec2(cx.x,cx.y*.5);float dc=length(max(b,0.));s=mix(.52,1.,smoothstep(0.,.034,dc));for(int i=0;i<" + b + ";i++){if(tr[i]<=0.)continue;s=min(s,mix(.55,1.,smoothstep(0.,.026,seg(p,tb[i])-tr[i])));}k*=s*mix(1.,.80,smoothstep(-.1,-1.3,p.y));return k;}",
"void main(){vec3 c=(luz(vP+vec2(-.25,-.12)*px)+luz(vP+vec2(.25,.12)*px))*.5;gl_FragColor=vec4(pow(clamp(c*1.25,0.,1.),vec3(1./2.2)),1.);}"
].join("\n");
var d = "#include <tonemapping_fragment>\n#include <encodings_fragment>\n}";
function e(g, h, i) {
var j = new g.Group(), k = [], l = [], m = 5; function n() { m = (m * 16807) % 2147483647; return m / 2147483647; }
function o(Y) { k.push(Y); return Y; }
function p(Y, Z, _, $, aa, ba) {
var ca = Math.round(aa * ($ - _) / (Z - Y)), da = h.capabilities.maxTextureSize; if (aa > da) { ca = Math.round(ca * da / aa); aa = da; }
var ea = (ba ? function (ra) { return ra; } : o)(new g.WebGLRenderTarget(aa, ca, { generateMipmaps: true, minFilter: g.LinearMipmapLinearFilter, magFilter: g.LinearFilter, depthBuffer: false })), fa = [], ga = [], ha; ea.texture.anisotropy = 8; ea.texture.wrapS = ea.texture.wrapT = g.MirroredRepeatWrapping;
for (ha = 0; ha < b; ha++) { var ia = i.tubos[ha]; fa.push(new g.Vector4(ia ? ia[0] : 0, ia ? ia[1] : 0, ia ? ia[2] : 1, ia ? ia[3] : 0)); ga.push(ia ? ia[4] : -1); }
var ja = new g.ShaderMaterial({ vertexShader: "varying vec2 vP;uniform vec4 ex;void main(){vP=mix(ex.xy,ex.zw,uv);gl_Position=vec4(position.xy*2.,0.,1.);}", fragmentShader: c, depthTest: false, uniforms: { ex: { value: new g.Vector4(Y, _, Z, $) }, tb: { value: fa }, tr: { value: ga }, cx: { value: new g.Vector2(i.caixa.meia, i.caixa.fundo) }, cal: { value: new g.Vector2(i.calcada[0], i.calcada[1]) }, px: { value: (Z - Y) / aa } } });
var ka = new g.Scene(), la = new g.Mesh(new g.PlaneGeometry(1, 1), ja), ma = h.getRenderTarget(); la.frustumCulled = false; ka.add(la);
var na = 12, oa, pa = new g.Camera(), qa = h.autoClear; h.autoClear = false; ea.scissorTest = true; for (oa = 0; oa < na; oa++) { ea.scissor.set(0, Math.floor(ca * oa / na), aa, Math.ceil(ca / na) + 1); h.setRenderTarget(ea); h.render(ka, pa); if (h.getContext().flush) h.getContext().flush(); } ea.scissorTest = false; h.autoClear = qa; h.setRenderTarget(ma); ja.dispose(); la.geometry.dispose(); return ba ? { rt: ea, tex: ea.texture } : ea.texture;
}
function q(Y, Z, _, $, aa, ba, ca, da) {
var ea = o(new g.ShaderMaterial({ transparent: false, blending: g.CustomBlending, blendSrc: g.OneFactor, blendDst: g.OneMinusSrcAlphaFactor, depthWrite: false, depthTest: false, uniforms: { m: { value: Y }, ex: { value: new g.Vector4(Z, $, _, aa) } }, vertexShader: "varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
fragmentShader: "varying vec2 vP;uniform sampler2D m;uniform vec4 ex;void main(){vec2 u=(vP-ex.xy)/(ex.zw-ex.xy);float a=1.;" + (ca ? "vec2 b=min(vP-ex.xy,ex.zw-vP);a=smoothstep(0.,.09,min(b.x,vP.y-ex.y));" : "") + "gl_FragColor=vec4(pow(texture2D(m,u).rgb,vec3(2.2))*.98,1.);\n" + d.slice(0, -1) + "gl_FragColor*=a;}" }));
var fa = new g.Mesh(o(new g.ShapeGeometry(ba)), ea); fa.renderOrder = da; j.add(fa); return fa;
}
function r(Y, Z, _, $) { var aa = new g.Shape(); aa.moveTo(Y, _); aa.lineTo(Z, _); aa.lineTo(Z, $); aa.lineTo(Y, $); aa.closePath(); return aa; }
var s = i.fino || 2816; var t = i.topo > 0 ? i.topo : 0; q(p(-8, 4, -2.6, t, Math.round(s * 1.35)), -8, 4, -2.6, t, i.forma || r(-30, 30, -6, 0), false, -10);
var u = 1.9, v = 1.7, w = {}, x = [];
function y(Y, Z) {
var _ = Math.floor((Y - Z / 2 + u / 2) / v), $ = Math.floor((Y + Z / 2 + u / 2) / v), aa, ba = false; if (Z > 3) return false;
for (aa = Math.max(_, $ - 3); aa <= $; aa++) { if (w[aa]) continue; if (ba) return true; ba = true; var ca = aa * v - u / 2, da = ca + u, ea = [], fa = i.x0; if (fa == null || ca >= fa) ea = [r(ca, da, -0.86, 0)]; else if (da <= fa) ea = [r(ca, da, -0.86, t)]; else ea = [r(ca, fa, -0.86, t), r(fa, da, -0.86, 0)];
var ga = p(ca, da, -0.86, t, s, true); w[aa] = { rt: ga.rt, q: ea.map(function (ia) { return q(ga.tex, ca, da, -0.86, t, ia, true, -9.5); }) }; x.push(aa); if (x.length > 4) { var ha = w[x[0]]; delete w[x.shift()]; ha.q.forEach(function (ia) { j.remove(ia); ia.geometry.dispose(); ia.material.dispose(); }); ha.rt.dispose(); } }
return ba;
}
var z = o(new g.MeshStandardMaterial({ color: new g.Color(0.050, 0.060, 0.022), roughness: 1, envMapIntensity: 0.4 }));
i.grama.forEach(function (Y) { var Z = new g.Mesh(o(new g.PlaneGeometry(Y[1] - Y[0], 9)), z); Z.rotation.x = -Math.PI / 2; Z.position.set((Y[0] + Y[1]) / 2, -0.006, -4.5); Z.receiveShadow = true; j.add(Z); });
if (i.calcada[1] > i.calcada[0]) { var A = new g.Mesh(o(new g.PlaneGeometry(i.calcada[1] - i.calcada[0], 9 - i.z)), z); A.rotation.x = -Math.PI / 2; A.position.set((i.calcada[0] + i.calcada[1]) / 2, -0.006, -i.z - (9 - i.z) / 2); A.receiveShadow = true; j.add(A); }
var B = [], C = [], D = [], E = [], F = 0;
function G(Y, Z, _, $) {
var aa = n() * 6.28, ba = Math.cos(aa) * $, ca = Math.sin(aa) * $, da = (n() - 0.5) * _ * 1.1, ea = (n() - 0.5) * _ * 1.1, fa = n(), ga = fa > 0.90 ? [0.30, 0.26, 0.10] : [0.075 + 0.075 * n(), 0.155 + 0.13 * n(), 0.028 + 0.03 * n()], ha, ia = F;
for (ha = 0; ha < 3; ha++) { var ja = ha / 2, ka = 1 - ja * 0.55, la = -0.004 + _ * ja * (1 - 0.12 * ja), ma = da * ja * ja, na = ea * ja * ja, oa = 0.34 + 0.72 * ja; B.push(Y - ba * ka + ma, la, Z - ca * ka + na, Y + ba * ka + ma, la, Z + ca * ka + na); C.push(-ca * 20, 0.8, ba * 20, -ca * 20, 0.8, ba * 20); D.push(ga[0] * oa, ga[1] * oa, ga[2] * oa, ga[0] * oa, ga[1] * oa, ga[2] * oa); }
B.push(Y + da * 1.25, _ * 1.05, Z + ea * 1.25); C.push(0, 1, 0); D.push(ga[0] * 1.15, ga[1] * 1.15, ga[2] * 1.15); E.push(ia, ia + 1, ia + 3, ia, ia + 3, ia + 2, ia + 2, ia + 3, ia + 5, ia + 2, ia + 5, ia + 4, ia + 4, ia + 5, ia + 6); F += 7;
}
i.grama.concat([[i.calcada[0], i.calcada[1]]]).forEach(function (Y) {
var Z = Math.min(Y[1], 4) - Math.max(Y[0], -4), _ = Math.max(Y[0], -4), $, aa = Math.round(Math.min(26000, Z * 6400)); if (Z <= 0) return;
for ($ = 0; $ < aa; $++) { var ba = _ + n() * Z, ca = -Math.pow(n(), 1.9) * 4.2 - 0.002; if (ba > i.calcada[0] - 0.01 && ba < i.calcada[1] + 0.006 && ca > -i.z) continue; var da = 0.75 + 0.5 * Math.sin(ba * 9 + Math.sin(ca * 7) * 2) * Math.sin(ca * 11 + ba * 3); G(ba, ca, (0.014 + 0.021 * n()) * da, (0.0011 + 0.0009 * n()) * (1 - ca * 0.7)); }
});
if (F) { var H = o(new g.BufferGeometry()); H.setAttribute("position", new g.Float32BufferAttribute(B, 3)); H.setAttribute("normal", new g.Float32BufferAttribute(C, 3)); H.setAttribute("color", new g.Float32BufferAttribute(D, 3)); H.setIndex(new g.BufferAttribute(new Uint32Array(E), 1)); var I = o(new g.MeshStandardMaterial({ vertexColors: true, side: g.DoubleSide, roughness: 0.62, envMapIntensity: 0.55 })), J = new g.Mesh(H, I); J.receiveShadow = true; J.castShadow = true; j.add(J); l.push(J); }
if (i.calcada[1] > i.calcada[0]) {
var K = i.doc, L = K.createElement("canvas"); L.width = L.height = 512; var M = L.getContext("2d"), N, O, P; M.fillStyle = "#a9a7a0"; M.fillRect(0, 0, 512, 512); for (P = 0; P < 130; P++) { var Q = 30 + n() * 90, R = n() * 512, S = n() * 512, T = M.createRadialGradient(R, S, 0, R, S, Q), U = n() > 0.5 ? "255,255,250," : "70,68,62,"; T.addColorStop(0, "rgba(" + U + (0.03 + n() * 0.06) + ")"); T.addColorStop(1, "rgba(" + U + "0)"); M.fillStyle = T; M.fillRect(0, 0, 512, 512); } N = M.getImageData(0, 0, 512, 512); O = N.data; for (P = 0; P < O.length; P += 4) { var V = (n() - 0.5) * 30; O[P] += V; O[P + 1] += V; O[P + 2] += V; } M.putImageData(N, 0, 0);
var W = o(new g.CanvasTexture(L)); W.encoding = g.sRGBEncoding; W.wrapS = W.wrapT = g.RepeatWrapping; W.repeat.set((i.calcada[1] - i.calcada[0]) / 0.6, i.z / 0.6); W.anisotropy = 8;
var X = new g.Mesh(o(new g.PlaneGeometry(i.calcada[1] - i.calcada[0], i.z)), o(new g.MeshStandardMaterial({ map: W, roughness: 0.92, envMapIntensity: 0.5 }))); X.rotation.x = -Math.PI / 2; X.position.set((i.calcada[0] + i.calcada[1]) / 2, -0.0015, -i.z / 2); X.receiveShadow = true; j.add(X);
}
return { grupo: j, grama: l[0] || null, perto: y, descartar: function () { x.forEach(function (Y) { w[Y].rt.dispose(); w[Y].q.forEach(function (Z) { Z.geometry.dispose(); Z.material.dispose(); }); }); x = []; w = {}; k.forEach(function (Y) { Y.dispose(); }); } };
}
var f = { VERSAO: 1, criar: e, FS: c };
a.HidSimSolo = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
