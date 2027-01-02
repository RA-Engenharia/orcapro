/*RA:422717ad00ed87505f7b5c10a906427c:ca3f3986383ec0e39b32cdf149b775b9*/
(function (a) {
"use strict";
function b(m) { return a[m] || null; }
function c(m) { return Array.isArray(m) ? m : []; }
var d = [
"float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}",
"float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}",
"float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}",
"vec3 bolha(vec2 p){vec2 i=floor(p),f=fract(p);float a=8.,b=8.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);float h=hs(i+g);vec2 q=g+vec2(h,hs(i+g+31.7))*.8+.1-f;float d=dot(q,q);if(d<a){b=a;a=d;id=h;}else if(d<b)b=d;}return vec3(sqrt(a),sqrt(b),id);}",
"uniform sampler2D tF;uniform vec2 res;uniform float t;",
"vec3 fundo(vec2 o){return texture2D(tF,clamp(gl_FragCoord.xy/res+o,.002,.998)).rgb;}",
"vec3 ceu(vec3 r){vec3 c=mix(vec3(.20,.21,.22),vec3(.78,.84,.90),smoothstep(-.35,.75,r.y));float j=smoothstep(.05,.0,abs(abs(r.x+.15)-.28)-.2)*smoothstep(.06,.0,abs(r.y-.62)-.2);return c+j*vec3(1.5,1.5,1.4);}",
"vec3 espuma(vec2 p,float fd){vec3 a=bolha(p*150.),b=bolha(p*330.+9.);float e1=smoothstep(.02,.22,a.y-a.x),e2=smoothstep(.02,.25,b.y-b.x);float l=mix(.72,1.,e1*.55+e2*.45);float br=smoothstep(.34,.0,length(vec2(a.x))-.02)*.10;return mix(vec3(.50,.57,.61),vec3(1.0,1.0,.985),l)*(.74+.26*fd)+br;}"
].join("\n");
var e = "#include <tonemapping_fragment>\n#include <encodings_fragment>\n}";
var f = [d,
"varying vec2 vP;uniform sampler2D tC,tT,tM;uniform vec4 cx,mc;uniform vec2 px;uniform float R;uniform float nt;",
"vec4 C(vec2 u){vec4 a=texture2D(tC,u)*.28;a+=(texture2D(tC,u+vec2(px.x,0))+texture2D(tC,u-vec2(px.x,0))+texture2D(tC,u+vec2(0,px.y))+texture2D(tC,u-vec2(0,px.y)))*.13;a+=(texture2D(tC,u+px)+texture2D(tC,u-px)+texture2D(tC,u+vec2(px.x,-px.y))+texture2D(tC,u+vec2(-px.x,px.y)))*.05;return a;}",
"vec2 T(float x){float s=clamp((x-cx.x)/(cx.z-cx.x),0.,1.)*nt-.5,i=floor(s);vec2 a=texture2D(tT,vec2((i+.5)/nt,.5)).rg,b=texture2D(tT,vec2((i+1.5)/nt,.5)).rg;if(a.r<-9.)a=b;if(b.r<-9.)b=a;return mix(a,b,s-i);}",
"void main(){float vao=smoothstep(.35,.65,texture2D(tM,(vP-mc.xy)/mc.zw).r);if(vao<.01)discard;vec2 u=(vP-cx.xy)/(cx.zw-cx.xy);vec4 c=C(u);vec2 e=px*1.5;vec4 cr=C(u+vec2(e.x,0)),cu=C(u+vec2(0,e.y));vec2 tp=T(vP.x);",
"float d=c.r,ac=vP.y-tp.x,a=max(smoothstep(.40,.56,d),smoothstep(.08,.2,d)*smoothstep(-.012,-.020,ac));if(vP.x>R-.004)discard;",
"float L=sqrt(max(0.,R*R-vP.x*vP.x));",
"if(tp.y>.002&&ac>-.003&&ac<tp.y){float q=smoothstep(0.,.006,tp.y-ac+.004*(ns(vP.xx*160.)-.5));vec3 f=espuma(vP+vec2(0.,-t*.0015),ac/tp.y);gl_FragColor=vec4(f*(.84+.16*q),max(a,q)*vao);",
"#include <tonemapping_fragment>\n#include <encodings_fragment>\nreturn;}",
"if(a<.01)discard;",
"vec2 gd=vec2(cr.r-c.r,cu.r-c.r),go=vec2(cr.g-c.g,cu.g-c.g);",
"float mx=c.a,pf=clamp(-ac/.30,0.,1.);vec2 w=vec2(fb(vP*30.+vec2(t*.20,-t*.12)),fb(vP*30.+vec2(-t*.15,t*.18)+40.))-.5;",
"vec2 n=w*(.16+1.1*mx)-gd*1.4;float Lz=max(L,.02);vec3 bg=vec3(fundo(n*.0185).r,fundo(n*.0205).g,fundo(n*.0225).b);",
"vec2 cp=vP*vec2(15.,11.)+n*1.6;float ca=1.-abs(ns(cp+vec2(t*.34,t*.22))-ns(cp*1.13+vec2(-t*.27,t*.30)+9.))*2.3;ca=pow(clamp(ca,0.,1.),7.)*(1.-pf)*(1.-pf);bg*=1.+ca*1.15;",
"vec3 tr=exp(-vec3(5.0,2.1,2.3)*Lz);vec3 ag=bg*tr*1.20+vec3(.034,.078,.078)*(1.-exp(-7.*Lz))*mix(1.55,.62,pf);",
"float fx=pow(fb(vec2(vP.x*17.+vP.y*4.+w.x+t*.07,vP.y*1.6-t*.03)),2.6)*pow(1.-pf,1.6);ag+=vec3(.20,.26,.25)*fx*.55;",
"vec3 pz=bolha(vP*95.+vec2(t*.10+w.x*.8,t*.06));ag+=vec3(.62,.60,.50)*smoothstep(.055,.015,pz.x)*step(.62,pz.z)*(.20+.8*fx);",
"float lt=clamp(c.b*1.25,0.,1.);ag=mix(ag,vec3(.66,.69,.64)*(1.02-.30*pf)*(.90+.20*fb(vP*48.+w*1.5+t*.08)),lt*.90);",
"float o=smoothstep(.40,.58,c.g),og=clamp(c.g,0.,1.)*(1.-o);vec2 gp=vP*vec2(1.,1.25)+w*.0018;float r0=fb(gp*62.),r1=fb(gp*62.+vec2(.10,0.)),r2=fb(gp*62.+vec2(0.,.10)),g3=fb(gp*210.+4.);",
"float esp=.0135+.010*(fb(vec2(vP.x*24.,3.))-.35),pl=smoothstep(-esp-.0065,-esp+.0035,ac+.006*(r0-.5));vec3 N=normalize(vec3((r0-r1)*9.-go.x*1.6,(r0-r2)*9.-go.y*1.6-gd.y*.8,1.));float df=.52+.62*max(dot(N,normalize(vec3(-.42,.72,.55))),0.);",
"vec3 liq=bg*exp(-vec3(3.2,9.5,34.)*Lz)*1.05+vec3(.330,.185,.030)*(1.-exp(-9.*Lz))*(.80+.45*r0);vec3 gt=bolha(vP*120.+w*.4+2.);float gb=smoothstep(.30,.24,gt.x)*step(.66,gt.z);liq=mix(liq,liq*.72+vec3(.10,.085,.045),gb*.8);liq+=smoothstep(.10,.03,length(gt.xy*vec2(1.,0.)-vec2(.16,0.)))*gb*.10;",
"vec3 cr0=mix(vec3(.60,.475,.265),vec3(.845,.765,.575),smoothstep(.30,.66,r0*.65+g3*.35));cr0*=1.-.45*smoothstep(.64,.74,fb(gp*128.+21.));cr0=mix(cr0,vec3(.42,.285,.115),smoothstep(.58,.72,fb(gp*27.+33.))*.55);vec3 ol=mix(liq,cr0*df,pl);",
"float sp=pow(max(dot(N,normalize(vec3(-.30,.60,.74))),0.),38.);ol+=sp*mix(.26,.16,pl)*vec3(1.,.96,.86);ol*=1.-.30*smoothstep(.0,.22,go.y)*step(0.,go.y);",
"vec3 k=mix(ag,ag*.55+vec3(.300,.200,.055),og*.85);k=mix(k,ol,o);",
"float ar=smoothstep(.30,.72,mx)*(1.-o);vec3 b=bolha(vP*175.+vec2(w.x*1.2,-t*1.3)),b2=bolha(vP*330.+vec2(w.y*1.2,-t*1.9)+7.);float e1=smoothstep(.30,.24,b.x)*step(.50,b.z),e2=smoothstep(.30,.20,b2.x)*step(.45,b2.z);float an=smoothstep(.13,.25,b.x)*e1;k=mix(k,k*1.15+vec3(.10,.13,.13),e1*ar*.5);k+=(an*.42+e2*.20+smoothstep(.09,.03,length(vec2(b.x-.08,0.)))*e1*.22)*ar*vec3(.86,.96,1.);",
"float so=smoothstep(-.020,-.004,ac)*(1.-o);k=mix(k,k*.66+vec3(.035,.060,.062),so*.55);float bd=smoothstep(.54,.64,d)*(1.-smoothstep(.72,.90,d))*smoothstep(-.016,-.005,ac);k+=bd*mix(vec3(.34,.40,.41),vec3(.26,.22,.12),o)*.85;",
"gl_FragColor=vec4(k,a*vao);", e].join("\n");
var g = "attribute vec3 q;varying vec3 vW;varying vec3 vQ;varying vec2 vL;void main(){vQ=q;vL=position.xz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}";
var h = [d, "varying vec3 vW,vQ;varying vec2 vL;",
"float al(vec2 p){return fb(p*34.+vec2(t*.35,t*.21))+.5*fb(p*71.-vec2(t*.5,t*.3));}",
"void main(){float e=.0016;vec2 p=vL;float h0=al(p),am=.07+.5*vQ.z;vec3 N=normalize(vec3((h0-al(p+vec2(e,0)))*am/e*.02,1.,(h0-al(p+vec2(0,e)))*am/e*.02));",
"vec3 V=normalize(cameraPosition-vW);float o=smoothstep(.35,.6,vQ.x);float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);",
"vec3 bg=fundo(N.xz*.035);vec3 k=bg*vec3(.56,.74,.76)+vec3(.018,.050,.053);",
"float g0=fb(p*40.+3.),g1=fb(p*40.+vec2(3.12,3.)),g2=fb(p*40.+vec2(3.,3.12)),cr=smoothstep(.36,.60,g0);vec3 M=normalize(vec3((g0-g1)*7.,1.,(g0-g2)*7.));float df=.42+.70*max(dot(M,normalize(vec3(-.42,.72,.45))),0.);vec3 ol=mix(vec3(.40,.245,.055),mix(vec3(.64,.52,.30),vec3(.86,.78,.60),fb(p*150.)),cr)*df;ol+=pow(max(dot(reflect(-V,normalize(mix(N,M,.6))),normalize(vec3(-.3,.9,.3))),0.),30.)*.30;k=mix(k,ol,o);if(o>.5)N=normalize(mix(N,M,.5));",
"vec3 rf=ceu(reflect(-V,N));k=mix(k,rf,F*mix(1.,.30,o));",
"if(vQ.y>.5){k=espuma(p+vec2(t*.001,0.),1.)*(.90+.1*N.y);}",
"gl_FragColor=vec4(k,1.);", e].join("\n");
var i = "attribute vec4 q;varying vec4 vQ;varying vec3 vW,vN;void main(){vQ=q;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}";
var j = [d, "varying vec4 vQ;varying vec3 vW,vN;uniform float m,r,vel,oleo,sabao,cheio;",
"void main(){float s=vQ.x,y=vQ.y,la=vQ.z;vec3 k;vec3 V=normalize(cameraPosition-vW);",
"if(m>2.5){float n=fb(vec2(y*9.,s*16.+t*26.));vec2 w=vec2(vN.x*.5+(n-.5)*.35,(n-.5)*.3);vec3 bg=fundo(w*.030);float F=pow(1.-abs(dot(normalize(vN),V)),2.2);k=bg*vec3(.86,.93,.95)+ceu(reflect(-V,normalize(vN+vec3(n-.5,0.,n-.5)*.5)))*(.10+.55*F);float a=.94;gl_FragColor=vec4(k,a*la);",
"}else if(m>1.5){if(la<.002)discard;float x=y/r;float f=fb(vec2(x*3.2+2.,(s*-1.)*7.+t*-15.)),g=ns(vec2(x*9.,s*-22.-t*-40.*-1.));float pa=smoothstep(.45,.98,abs(x));float a=clamp(pa*.75+smoothstep(.46-.22*min(1.,la*9.),.80,f)*.85,0.,1.)*smoothstep(.0,.02,la);vec3 bg=fundo(vec2(f-.5,g-.5)*.030);k=bg*vec3(.62,.80,.84)+vec3(.10,.16,.17)+pow(f,5.)*1.3*vec3(.9,.97,1.);k=mix(k,vec3(.92,.94,.93),sabao*.55*smoothstep(.35,.7,g));k=mix(k,vec3(.74,.62,.36),oleo*.55*smoothstep(.78,.84,ns(vec2(x*7.,s*-16.-t*16.*-1.))));gl_FragColor=vec4(k,a);",
"}else{float u=s*1.-vel*t;float yt=m<.5?y:vQ.w*1.4;vec2 w=vec2(fb(vec2(u*34.,yt*90.)),fb(vec2(u*34.+19.,yt*90.+t)))-.5;float h=max(1e-4,la*2.*r),q=clamp(y/h,0.,1.);",
"if(m<.5){float L=sqrt(max(0.,r*r-pow(y-r,2.)));vec3 bg=fundo(w*.022);float fw=fb(vec2(u*13.,y*120.+t*.6));k=bg*exp(-vec3(6.4,2.3,2.0)*L*13.)*(.86+.26*fw)+vec3(.030,.105,.112)*(1.-exp(-L*55.));k*=mix(.84,1.10,q);k+=pow(fb(vec2(u*20.,y*150.)),4.)*.55*vec3(.8,.95,1.)*(.4+.6*q);k=mix(k,vec3(.74,.77,.73),sabao*.72);",
"float og=smoothstep(.60,.68,fb(vec2(u*46.,2.+y*150.))+.20*q-.12);k=mix(k,mix(vec3(.50,.35,.10),vec3(.84,.74,.50),fb(vec2(u*150.,y*300.)))*(.75+.35*q),oleo*og*smoothstep(.35,.75,q)*.92);float ln=smoothstep(.0016,.0003,h-y);k+=ln*vec3(.34,.40,.41);k=mix(k,espuma(vec2(u,y),q),sabao*smoothstep(.0075,.0035,h-y)*step(.002,h));",
"}else{vec3 N=normalize(vec3(w.x*.9,1.,w.y*.9));float F=.03+.97*pow(1.-max(dot(N,V),0.),5.);k=fundo(N.xz*.03)*vec3(.60,.77,.80)+vec3(.018,.050,.053);k=mix(k,ceu(reflect(-V,N)),min(1.,F+.06));k=mix(k,vec3(.80,.70,.46),oleo*smoothstep(.62,.70,fb(vec2(u*46.,2.+vQ.w*110.)))*.9);k=mix(k,espuma(vec2(u,vQ.w),1.),sabao*.92);}",
"if(la<.004)discard;gl_FragColor=vec4(k,1.);}", e].join("\n");
function k(m, n, o) {
o = o || {}; var p = m.Vector3, q = n.ownerDocument, r = [], s = false, t = 0;
var u = new m.WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); u.outputEncoding = m.sRGBEncoding; u.toneMapping = m.ACESFilmicToneMapping; u.toneMappingExposure = 1.12;
u.localClippingEnabled = true; u.shadowMap.enabled = true; u.shadowMap.type = m.PCFSoftShadowMap; u.domElement.style.cssText = "display:block;width:100%;height:100%;touch-action:none"; n.appendChild(u.domElement);
var v = new m.Scene(), w = new m.PerspectiveCamera(34, 1, 0.02, 60), x = null, y = null; w.layers.enable(0);
var z = new m.Color("#808080").r < 0.4;
function A(Bb) { var Cb = new m.Color(Bb); return z ? Cb : Cb.convertSRGBToLinear(); }
v.background = (function () { var Bb = q.createElement("canvas"); Bb.width = 4; Bb.height = 256; var Cb = Bb.getContext("2d"), Db = Cb.createLinearGradient(0, 0, 0, 256); Db.addColorStop(0, "#8fb6d6"); Db.addColorStop(0.6, "#cfe0ea"); Db.addColorStop(1, "#e9eeee"); Cb.fillStyle = Db; Cb.fillRect(0, 0, 4, 256); var Eb = new m.CanvasTexture(Bb); Eb.encoding = m.sRGBEncoding; r.push(Eb); return Eb; })();
(function () {
var Bb = new m.Scene(), Cb = new m.PMREMGenerator(u); Bb.background = new m.Color(0.42, 0.45, 0.48);
[[-3, 4, 3, 3, 2, 5], [4, 3.5, 2, 2, 3, 3], [0, 5, -3, 6, 2, 2.2], [0, -4, 0, 12, 12, 0.16]].forEach(function (Db, Eb) { var Fb = new m.Mesh(new m.PlaneGeometry(Db[3], Db[4]), new m.MeshBasicMaterial({ color: new m.Color(Db[5], Db[5], Db[5] * 0.98), side: m.DoubleSide })); Fb.position.set(Db[0], Db[1], Db[2]); Fb.lookAt(0, Eb === 3 ? 1 : 0, 0); Bb.add(Fb); });
v.environment = Cb.fromScene(Bb, 0.03).texture; Cb.dispose();
})();
var B = new m.DirectionalLight(0xfff4e6, 1.55), C = new m.HemisphereLight(0xffffff, 0x8f887c, 0.25); B.castShadow = true; B.shadow.mapSize.set(2048, 2048); B.shadow.bias = -0.0004; B.shadow.normalBias = 0.004; B.shadow.radius = 5; v.add(B, B.target, C);
var D = 1, E = null, F = 1, G = 1, H = { tF: { value: null }, res: { value: new m.Vector2(1, 1) }, t: { value: 0 } };
var I = {}, J = [".70,.72,.70", ".012,.013,.014", ".062,.068,.074", ".205,.262,.345"], K = {};
function L(Bb, Cb) { var Db = K[Bb] = K[Bb] || { n: Cb.n, d0: Cb.n[0] * Cb.p[0] + Cb.n[1] * Cb.p[1] + Cb.n[2] * Cb.p[2], p: [] }, Eb = new m.Plane(new p(-Cb.n[0], -Cb.n[1], -Cb.n[2]), 0); Eb.constant = Db.d0; Db.p.push(Eb); return Eb; }
function M(Bb) {
var Cb = [Bb.cor, Bb.papel, Bb.mov || "", Bb.corte ? Bb.corte.n.join() + "|" + (Bb.corte.n[0] * Bb.corte.p[0] + Bb.corte.n[1] * Bb.corte.p[1] + Bb.corte.n[2] * Bb.corte.p[2]).toFixed(4) : ""].join("|"); if (I[Cb]) return I[Cb];
var Db = new m.MeshStandardMaterial({ color: A(Bb.cor), roughness: Bb.rug != null ? Bb.rug : Bb.papel === "tubo" || Bb.papel === "conexao" ? 0.30 : Bb.papel === "anel" ? 0.75 : 0.40, metalness: Bb.metal || 0, side: m.DoubleSide, envMapIntensity: Bb.metal ? 1 : 0.75 });
if (Bb.corte) { var Eb = Bb.papel === "tubo" || Bb.papel === "conexao" ? 0 : Bb.papel === "anel" ? 1 : Bb.mov ? 2 : 3;
Db.clippingPlanes = [Bb.mov ? L(Bb.mov, Bb.corte) : new m.Plane().setFromNormalAndCoplanarPoint(new p(-Bb.corte.n[0], -Bb.corte.n[1], -Bb.corte.n[2]), new p(Bb.corte.p[0], Bb.corte.p[1], Bb.corte.p[2]))];
Db.onBeforeCompile = function (Fb) { Fb.fragmentShader = Fb.fragmentShader.replace("#include <tonemapping_fragment>", "if(!gl_FrontFacing)gl_FragColor.rgb=vec3(" + J[Eb] + ");\n#include <tonemapping_fragment>"); };
Db.customProgramCacheKey = function () { return "corte" + Eb; };
}
return (I[Cb] = Db);
}
function N(Bb) {
var Cb = new m.BufferGeometry(); Cb.setAttribute("position", new m.BufferAttribute(new Float32Array(Bb.pos), 3)); Cb.setIndex(Bb.idx.length > 65535 || Bb.pos.length > 196600 ? new m.BufferAttribute(new Uint32Array(Bb.idx), 1) : new m.BufferAttribute(new Uint16Array(Bb.idx), 1));
if (Bb.nrm) Cb.setAttribute("normal", new m.BufferAttribute(new Float32Array(Bb.nrm), 3)); else if (Bb.papel === "louca" && Cb.toNonIndexed) { var Db = O(Bb); Cb.setAttribute("position", new m.BufferAttribute(Db.p, 3)); Cb.setAttribute("normal", new m.BufferAttribute(Db.n, 3)); Cb.setIndex(null); } else Cb.computeVertexNormals();
var Eb = new m.Mesh(Cb, M(Bb)); Eb.castShadow = Eb.receiveShadow = true; return Eb;
}
function O(Bb) {
var Cb = Bb.pos, Db = Bb.idx, Eb = Db.length / 3, Fb = new Float32Array(Eb * 3), Gb = {}, Hb, Ib, Jb, Kb = new Float32Array(Eb * 9), Lb = new Float32Array(Eb * 9), Mb = [];
for (Hb = 0; Hb < Eb; Hb++) { var Nb = Db[Hb * 3] * 3, Ob = Db[Hb * 3 + 1] * 3, Pb = Db[Hb * 3 + 2] * 3, Qb = Cb[Ob] - Cb[Nb], Rb = Cb[Ob + 1] - Cb[Nb + 1], Sb = Cb[Ob + 2] - Cb[Nb + 2], Tb = Cb[Pb] - Cb[Nb], Ub = Cb[Pb + 1] - Cb[Nb + 1], Vb = Cb[Pb + 2] - Cb[Nb + 2]; Fb[Hb * 3] = Rb * Vb - Sb * Ub; Fb[Hb * 3 + 1] = Sb * Tb - Qb * Vb; Fb[Hb * 3 + 2] = Qb * Ub - Rb * Tb;
for (Ib = 0; Ib < 3; Ib++) { Jb = Db[Hb * 3 + Ib] * 3; var Wb = Math.round(Cb[Jb] * 2e4) + "," + Math.round(Cb[Jb + 1] * 2e4) + "," + Math.round(Cb[Jb + 2] * 2e4); Mb.push(Wb); (Gb[Wb] = Gb[Wb] || []).push(Hb); Kb[Hb * 9 + Ib * 3] = Cb[Jb]; Kb[Hb * 9 + Ib * 3 + 1] = Cb[Jb + 1]; Kb[Hb * 9 + Ib * 3 + 2] = Cb[Jb + 2]; } }
for (Hb = 0; Hb < Eb; Hb++) { var Xb = Fb[Hb * 3], Yb = Fb[Hb * 3 + 1], Zb = Fb[Hb * 3 + 2], _b = Math.sqrt(Xb * Xb + Yb * Yb + Zb * Zb) || 1; for (Ib = 0; Ib < 3; Ib++) { var $b = 0, ac = 0, bc = 0; Gb[Mb[Hb * 3 + Ib]].forEach(function (dc) { var ec = Fb[dc * 3], fc = Fb[dc * 3 + 1], gc = Fb[dc * 3 + 2], hc = Math.sqrt(ec * ec + fc * fc + gc * gc) || 1; if ((ec * Xb + fc * Yb + gc * Zb) / hc / _b > 0.82) { $b += ec; ac += fc; bc += gc; } }); var cc = Math.sqrt($b * $b + ac * ac + bc * bc) || 1; Lb[Hb * 9 + Ib * 3] = $b / cc; Lb[Hb * 9 + Ib * 3 + 1] = ac / cc; Lb[Hb * 9 + Ib * 3 + 2] = bc / cc; } }
return { p: Kb, n: Lb };
}
function P(Bb, Cb, Db, Eb) { var Fb = { tF: H.tF, res: H.res, t: H.t }; Object.keys(Db || {}).forEach(function (Gb) { Fb[Gb] = { value: Db[Gb] }; }); return new m.ShaderMaterial({ vertexShader: Bb, fragmentShader: Cb, uniforms: Fb, transparent: true, side: m.DoubleSide, depthWrite: !(Eb && Eb.semZ), polygonOffset: !!(Eb && Eb.frente), polygonOffsetFactor: -1, polygonOffsetUnits: -4 }); }
function Q(Bb, Cb, Db, Eb, Fb) { var Gb = q.createElement("canvas"); Gb.width = Bb; Gb.height = Cb; Db(Gb.getContext("2d"), Bb, Cb); var Hb = new m.CanvasTexture(Gb); Hb.wrapS = Hb.wrapT = m.RepeatWrapping; Hb.encoding = m.sRGBEncoding; Hb.repeat.set(Eb, Fb); Hb.anisotropy = 8; r.push(Hb); return Hb; }
function R(Bb, Cb, Db) { var Eb = 9, Fb, Gb, Hb; function Ib() { Eb = (Eb * 16807) % 2147483647; return Eb / 2147483647; } Bb.fillStyle = "#cdbfa6"; Bb.fillRect(0, 0, Cb, Db); for (Fb = 0; Fb < 90; Fb++) { var Jb = 40 + Ib() * 110, Kb = Ib() * Cb, Lb = Ib() * Db, Mb = Bb.createRadialGradient(Kb, Lb, 0, Kb, Lb, Jb), Nb = Ib() > 0.5 ? "255,246,226," : "120,104,80,"; Mb.addColorStop(0, "rgba(" + Nb + "0.07)"); Mb.addColorStop(1, "rgba(" + Nb + "0)"); Bb.fillStyle = Mb; Bb.fillRect(0, 0, Cb, Db); } Gb = Bb.getImageData(0, 0, Cb, Db); Hb = Gb.data; for (Fb = 0; Fb < Hb.length; Fb += 4) { var Ob = (Ib() - 0.5) * 16; Hb[Fb] += Ob; Hb[Fb + 1] += Ob; Hb[Fb + 2] += Ob; } Bb.putImageData(Gb, 0, 0); }
function S(Bb, Cb, Db) { Bb.fillStyle = "#eef1ef"; Bb.fillRect(0, 0, Cb, Db); Bb.strokeStyle = "#b9c3c0"; Bb.lineWidth = 5; Bb.strokeRect(0, 0, Cb, Db); }
function T(Bb, Cb, Db) { var Eb = 5, Fb; function Gb() { Eb = (Eb * 16807) % 2147483647; return Eb / 2147483647; } Bb.fillStyle = "#b3b3ae"; Bb.fillRect(0, 0, Cb, Db); for (Fb = 0; Fb < 2600; Fb++) { var Hb = 110 + Gb() * 110 | 0; Bb.fillStyle = "rgba(" + Hb + "," + Hb + "," + (Hb - 4) + ",.5)"; var Ib = 0.5 + Gb() * Gb() * 5; Bb.beginPath(); Bb.ellipse(Gb() * Cb, Gb() * Db, Ib * 1.3, Ib, Gb() * 3, 0, 7); Bb.fill(); } }
var U = null, V = {}, W = 0, X = 0, Y = null, Z = null, _ = null, $ = null, aa = {}, ba = null, ca = [], da = [], ea = [], fa = null, ga = null, ha = null, ia = null, ja = 0.028, ka = null, la = 0, ma = false, na = 0, oa = null, pa = 0, qa = null, ra = 0, sa = 0, ta = 0, ua = 0, va = 0, wa = false, xa = true;
function ya() { [x, y].forEach(function (Bb) { if (!Bb) return; v.remove(Bb); Bb.traverse(function (Cb) { if (Cb.geometry) Cb.geometry.dispose(); if (Cb.material && Cb.material.uniforms) Cb.material.dispose(); }); }); Object.keys(I).forEach(function (Bb) { I[Bb].dispose(); }); I = {}; K = {}; x = y = null; ca = []; da = []; ea = []; }
function za(Bb, Cb, Db) { var Eb = Z.cena; return new p(Eb.origem[0] + Bb * Eb.eixo[0] + Db * Eb.normal[0], Eb.origem[1] + Cb, Eb.origem[2] + Bb * Eb.eixo[2] + Db * Eb.normal[2]); }
function Aa(Bb) {
ya(); Z = Bb; var Cb = Bb.cena, Db = Cb.geo; Bb.cenario.geo = Db; x = new m.Group(); y = new m.Group(); v.add(x, y);
var Eb = new m.Box3(); V = { cesto: new m.Group(), tampa: new m.Group(), alca: new m.Group() }; V.cesto.add(V.alca); x.add(V.cesto, V.tampa); Cb.malhas.forEach(function (Fb) { var Gb = N(Fb); (Fb.papel === "alca" ? V.alca : Fb.mov ? V[Fb.mov] : x).add(Gb); Gb.geometry.computeBoundingBox(); Eb.union(Gb.geometry.boundingBox); });
Bb.caixaTudo = Eb;
oa = new m.Group(); oa.matrixAutoUpdate = false; oa.matrix.makeBasis(new p(Cb.eixo[0], 0, Cb.eixo[2]), new p(0, 1, 0), new p(Cb.normal[0], 0, Cb.normal[2])).setPosition(Cb.origem[0], Cb.origem[1], Cb.origem[2]); y.add(oa);
Ia(Cb, Eb); Ca(); La(); Ea(); Ta(aa); Qa(); Ka(Eb); mb(); if (!Bb.mantemVista) $a(Va || "caixa", true);
}
function Ba(Bb, Cb, Db) { var Eb = Math.max(0, Math.min(1, (Db - Bb) / (Cb - Bb))); return Eb * Eb * (3 - 2 * Eb); }
function Ca() {
var Bb = Z.cena.cesto; if (!Bb) return; var Cb = 17, Db = [], Eb = [], Fb = [], Gb, Hb, Ib = b("HidSimCaixa"), Jb = { rAro: Bb.r * 1000, yAro: Bb.aro * 1000, yFundo: Bb.fundo * 1000 }; function Kb() { Cb = (Cb * 16807) % 2147483647; return Cb / 2147483647; }
function Lb(ic) { return Ib ? Ib.planta(Jb, ic, Jb.yFundo + 12, 1) / 1000 : 0.1; }
var Mb = [[0.0032, 0.0011, 0.0011, [0.80, 0.77, 0.66]], [0.0030, 0.0010, 0.0010, [0.74, 0.70, 0.56]], [0.0052, 0.0040, 0.0014, [0.13, 0.20, 0.05]], [0.0046, 0.0042, 0.0032, [0.62, 0.20, 0.035]], [0.0022, 0.0020, 0.0016, [0.055, 0.035, 0.022]], [0.0090, 0.0030, 0.0009, [0.36, 0.26, 0.10]], [0.0060, 0.0050, 0.0036, [0.60, 0.50, 0.33]]];
for (Gb = 0; Gb < 260; Gb++) {
var Nb = Mb[Math.floor(Kb() * Mb.length)], Ob = Kb() * 6.283, Pb = Lb(Ob) * Math.sqrt(Kb()) * 0.93, Qb = new m.IcosahedronGeometry(1, 1), Rb = Qb.attributes.position, Sb = new m.Matrix4().compose(new p(Math.cos(Ob) * Pb, Bb.fundo + 0.0058 + Nb[2] + 0.010 * Kb() * Kb(), Math.sin(Ob) * Pb), new m.Quaternion().setFromEuler(new m.Euler((Kb() - 0.5) * 0.9, Kb() * 6.3, (Kb() - 0.5) * 0.9)), new p(Nb[0], Nb[2], Nb[1])), Tb = new p(), Ub = Db.length / 3, Vb = 0.75 + 0.5 * Kb();
for (Hb = 0; Hb < Rb.count; Hb++) { Tb.set(Rb.getX(Hb), Rb.getY(Hb), Rb.getZ(Hb)).multiplyScalar(0.84 + 0.16 * Math.sin(Rb.getX(Hb) * 5 + Gb) * Math.sin(Rb.getZ(Hb) * 4 + Gb * 2)).applyMatrix4(Sb); Db.push(Tb.x, Tb.y, Tb.z); Eb.push(Nb[3][0] * Vb, Nb[3][1] * Vb, Nb[3][2] * Vb); Fb.push(Ub + Hb); }
}
hc(Db, Eb, Fb, 0.55, "restos");
Db = []; Eb = []; Fb = []; var Wb = 16, Xb = 60, Yb; for (Gb = 0; Gb <= Wb; Gb++) for (Yb = 0; Yb < Xb; Yb++) { var Zb = Yb / Xb * 6.2832, _b = Gb / Wb, $b = Lb(Zb) * 0.985 * _b, ac = Math.cos(Zb) * $b, bc = Math.sin(Zb) * $b, cc = 0.030 + 0.011 * Math.sin(ac * 95 + 1) * Math.sin(bc * 82 + 2) + 0.006 * Math.sin(ac * 210 + bc * 160) + 0.003 * Math.sin(ac * 520) * Math.sin(bc * 470) - 0.016 * Math.pow(_b, 6), dc = 0.5 + 0.5 * Math.sin(ac * 130 + 3) * Math.sin(bc * 150); Db.push(ac, Bb.fundo + 0.005 + cc, bc); Eb.push(0.60 + 0.16 * dc, 0.47 + 0.20 * dc, 0.24 + 0.20 * dc); if (Gb < Wb) { Hb = Gb * Xb + Yb; var ec = Gb * Xb + (Yb + 1) % Xb; Fb.push(Hb, ec, Hb + Xb, ec, ec + Xb, Hb + Xb); } }
hc(Db, Eb, Fb, 0.34, "bolo");
var fc = new m.SphereGeometry(0.0021, 8, 6); Da = []; for (Gb = 0; Gb < 26; Gb++) { var gc = new m.Mesh(fc, new m.MeshStandardMaterial({ color: A("#dfeaec"), roughness: 0.05, transparent: true, opacity: 0.75 })); gc.visible = false; x.add(gc); Da.push({ m: gc, t: -Kb() * 1.1, x: (Kb() - 0.5) * 0.17, z: -Kb() * 0.08 }); }
function hc(ic, jc, kc, lc, mc) { var nc = new m.BufferGeometry(), oc = [], pc; for (pc = 0; pc < ic.length; pc += 3) { var qc = za(ic[pc], ic[pc + 1], ic[pc + 2]); oc.push(qc.x, qc.y, qc.z); } nc.setAttribute("position", new m.Float32BufferAttribute(oc, 3)); nc.setAttribute("color", new m.Float32BufferAttribute(jc, 3)); nc.setIndex(kc); nc.computeVertexNormals(); var rc = new m.MeshStandardMaterial({ vertexColors: true, roughness: lc, side: m.DoubleSide, envMapIntensity: 0.7 }); rc.clippingPlanes = [L("cesto", { p: Z.cena.origem, n: Z.cena.normal })]; I[mc] = rc; var sc = new m.Mesh(nc, rc); sc.castShadow = sc.receiveShadow = true; V.cesto.add(sc); V[mc] = sc; }
}
var Da = [];
function Ea() {
if (!Z || !Z.cena.cesto || !V.cesto) return; var Bb = W, Cb = Z.cena.normal, Db = Z.cena.cesto, Eb = Ba(0, 0.26, Bb), Fb = Ba(0, 0.10, Bb), Gb = Ba(0.24, 0.92, Bb), Hb = Ba(0.55, 0.92, Bb), Ib = Gb * 0.56;
V.tampa.position.set(-Cb[0] * 0.47 * Eb, 0.035 * Fb - 0.029 * Ba(0.2, 0.28, Bb), -Cb[2] * 0.47 * Eb); V.cesto.position.y = Ib;
if (K.tampa) K.tampa.p.forEach(function (Nb) { Nb.constant = K.tampa.d0 - 0.47 * Eb + 0.6 * Ba(0.06, 0.26, Bb); }); if (K.cesto) K.cesto.p.forEach(function (Nb) { Nb.constant = K.cesto.d0 + 0.17 * Hb; });
var Jb = za(0, Db.pino, 0), Kb = new p(Cb[0], 0, Cb[2]), Lb = new m.Quaternion().setFromAxisAngle(Kb, Math.PI / 2 * 0.94 * (1 - Ba(0.20, 0.34, Bb))), Mb = Jb.clone().applyQuaternion(Lb); V.alca.quaternion.copy(Lb); V.alca.position.copy(Jb).sub(Mb);
if (V.bolo) { V.bolo.visible = Bb > 0.24 && X > 0; } if (V.restos) V.restos.visible = !Fa;
if (fa && fa.m) fa.m.material.uniforms.tM.value = Bb > 0.27 ? fa.mv : fa.mc;
}
var Fa = false;
function Ga(Bb) {
if (W === X && !(X && va < Ha)) { Da.forEach(function (Hb) { Hb.m.visible = false; }); return; } var Cb = W, Db = Bb / 4.2; W = X > W ? Math.min(1, W + Db) : Math.max(0, W - Db); if (!X) Fa = true; if (X && W > 0.95) ja = 0.002; Ea(); if (X && Cb < 1 && W >= 1) Ha = va + 7;
var Eb = Z.cena.cesto, Fb = Eb.fundo + Ba(0.24, 0.92, W) * 0.56, Gb = X && W > 0.55; Da.forEach(function (Hb) { Hb.t += Bb; if (Hb.t > 1.1 && Gb) Hb.t = -Math.random() * (W < 1 ? 0.25 : 1.6); var Ib = Fb - 4.9 * Hb.t * Hb.t; Hb.m.visible = Gb && Hb.t > 0 && Ib > Z.cena.geo.nivel + ra; if (Hb.m.visible) { Hb.m.position.copy(za(Hb.x, Ib, Hb.z)); Hb.m.scale.set(1, 1 + Hb.t * 3.2, 1); Hb.cai = true; } else if (Hb.cai && Hb.t > 0) { Hb.cai = false; if (Y) Y.pingo(); } });
}
var Ha = 0;
function Ia(Bb, Cb) {
var Db = new m.Group(), Eb = Bb.geo, Fb = 0, Gb = -40, Hb = {}; Db.matrixAutoUpdate = false; Db.matrix.copy(oa.matrix); x.add(Db); if (U) U.descartar(); U = null;
var Ib = new m.Matrix4().copy(oa.matrix).invert(), Jb = c(Bb.fontes).filter(function (_b) { return _b.topo; }), Kb = o.piso;
var Lb = new m.Shape(), Mb = [-0.5, 0.62], Nb = [], Ob;
Lb.moveTo(-30, -6); Lb.lineTo(30, -6); Lb.lineTo(30, Fb); if (Kb) { var Pb = new p(Kb.x1, Kb.y, 0).applyMatrix4(Ib); Lb.lineTo(Pb.x, Fb); Lb.lineTo(Pb.x, Pb.y - 0.1); Lb.lineTo(-30, Pb.y - 0.1); Hb.x = Mb[0] = Pb.x; Hb.y = Pb.y; } else Lb.lineTo(-30, Fb); Lb.closePath();
Z.cenario.trechos.concat(Z.cenario.saida).forEach(function (_b) { var $b = new p(_b.a[0], _b.a[1], _b.a[2]).applyMatrix4(Ib), ac = new p(_b.b[0], _b.b[1], _b.b[2]).applyMatrix4(Ib), bc = b("HidSim").dInterno(_b.material, _b.dn) || 0.05; Ob = Math.max(Math.abs($b.z), Math.abs(ac.z)); if (_b.vertical || Ob > 0.1 || _b.L < 0.15) return; Nb.push([$b.x, $b.y, ac.x, ac.y, bc / 2 + 0.002]); });
Nb.sort(function (_b, $b) { return Math.min(Math.abs(_b[0]), Math.abs(_b[2])) - Math.min(Math.abs($b[0]), Math.abs($b[2])); });
var Qb = b("HidSimSolo").criar(m, u, { doc: q, fino: o.fino, tubos: Nb.slice(0, 10), caixa: { meia: Eb.D / 2, fundo: -Eb.fundo + Eb.parede }, calcada: Mb, z: 0.62, grama: Kb ? [[Mb[1], 30]] : [[-30, Mb[0]], [Mb[1], 30]], forma: Lb, topo: Kb ? Hb.y - 0.1 : 0, x0: Kb ? Hb.x : null }); Db.add(Qb.grupo); U = Qb;
if (Kb) { var Rb = new m.Mesh(new m.PlaneGeometry(34 - Hb.x, 2.1), new m.MeshStandardMaterial({ map: Q(512, 512, R, 1 / 1.4, 1 / 1.4), roughness: 0.95, envMapIntensity: 0.6 })); Ja(Rb); Rb.position.set((34 + Hb.x) / 2, 1.05, -3.4); Rb.receiveShadow = true; Db.add(Rb); }
if (Kb) {
var Sb = new m.MeshStandardMaterial({ map: Q(512, 512, T, 1 / 0.5, 1 / 0.5), roughness: 0.95, depthWrite: false }), Tb = new m.Shape(); r.push(Sb); Tb.moveTo(-30, Hb.y - 0.1); Tb.lineTo(Hb.x, Hb.y - 0.1); Tb.lineTo(Hb.x, Hb.y); Tb.lineTo(-30, Hb.y); Tb.closePath(); var Ub = new m.Mesh(new m.ShapeGeometry(Tb), Sb); Ub.renderOrder = -9; Db.add(Ub);
var Vb = new m.MeshStandardMaterial({ map: Q(128, 128, S, 1 / 0.6, 1 / 0.6), roughness: 0.35, color: A("#c9c2b4") }); r.push(Vb); var Wb = new m.Mesh(new m.PlaneGeometry(30 + Hb.x, 3.2), Vb); Ja(Wb); Wb.rotation.x = -Math.PI / 2; Wb.position.set((Hb.x - 30) / 2, Hb.y, -1.6); Wb.receiveShadow = true; Wb.renderOrder = -8; Db.add(Wb);
var Xb = new m.Mesh(new m.PlaneGeometry(30 + Hb.x, 3), new m.MeshStandardMaterial({ map: Q(128, 128, S, 1 / 0.3, 1 / 0.3), roughness: 0.3, color: A("#c3d3d2") })); Ja(Xb); Xb.position.set((Hb.x - 30) / 2, Hb.y + 1.5, -2.4); Xb.receiveShadow = true; Db.add(Xb);
var Yb = new m.Mesh(new m.BoxGeometry(0.15, 3, 2.4), new m.MeshStandardMaterial({ color: A("#cfcabd"), roughness: 0.9 })); Yb.position.set(Hb.x - 0.075, Hb.y + 1.5, -1.2); Yb.receiveShadow = true; Db.add(Yb);
}
var Zb = new m.MeshStandardMaterial({ color: A("#dfe3e6"), metalness: 1, roughness: 0.13 }); r.push(Zb);
Jb.forEach(function (_b) { if (!_b.ralo) return; var $b = new p(_b.ralo[0] - _b.frente[0] * 0.19, _b.topo[1] - 0.004, _b.ralo[2] - _b.frente[2] * 0.19), ac = new p(_b.ralo[0], _b.topo[1] + 0.20, _b.ralo[2]), bc = $b.clone().lerp(ac, 0.5); bc.y = ac.y + 0.055;
var cc = new m.CatmullRomCurve3([$b, new p($b.x, ac.y - 0.02, $b.z), bc, ac.clone().add(new p(0, 0.012, 0)), ac.clone().add(new p(0, -0.03, 0))], false, "catmullrom", 0.35), dc = new m.Mesh(new m.TubeGeometry(cc, 40, 0.0105, 16), Zb), ec = new m.Mesh(new m.CylinderGeometry(0.021, 0.024, 0.03, 24), Zb); ec.position.copy($b).add(new p(0, 0.012, 0)); var fc = new m.Mesh(new m.CylinderGeometry(0.0125, 0.0125, 0.02, 20), Zb); fc.position.copy(ac).add(new p(0, -0.03, 0)); [dc, ec, fc].forEach(function (gc) { gc.castShadow = true; x.add(gc); }); _b.bica = ac.clone().add(new p(0, -0.04, 0)); });
}
function Ja(Bb) { var Cb = Bb.geometry.attributes.position, Db = Bb.geometry.attributes.uv, Eb; for (Eb = 0; Eb < Cb.count; Eb++) Db.setXY(Eb, Cb.getX(Eb), Cb.getY(Eb)); }
function Ka(Bb) { var Cb = Bb.getCenter(new p()), Db = Z.cena.normal, Eb = Z.cena.eixo, Fb = Bb.getSize(new p()).length() / 2; B.position.set(Cb.x + Db[0] * 6 - Eb[0] * 3, Cb.y + 6.5, Cb.z + Db[2] * 6 - Eb[2] * 3); B.target.position.copy(Cb); var Gb = B.shadow.camera; Gb.left = Gb.bottom = -Fb; Gb.right = Gb.top = Fb; Gb.near = 1; Gb.far = 20; Gb.updateProjectionMatrix(); }
function La() {
var Bb = b("HidSim"), Cb = Z.cenario, Db = Z.cena.geo, Eb = new p(Z.cena.normal[0], 0, Z.cena.normal[2]);
_ = Bb.onda(Cb); var Fb = { id: "cx", Q: 0, no: Cb.saida.length ? Cb.saida[0].de : null }; $ = Cb.saida.length ? { f: Fb, o: Bb.onda({ trechos: Cb.saida, fontes: [Fb] }) } : null;
Cb.trechos.concat(Cb.saida).forEach(function (Gb) {
var Hb = Bb.dInterno(Gb.material, Gb.dn); if (Hb == null) return; var Ib = new p(Gb.a[0], Gb.a[1], Gb.a[2]), Jb = new p(Gb.b[0], Gb.b[1], Gb.b[2]), Kb = Cb.saida.indexOf(Gb) >= 0, Lb = Jb.clone().sub(Ib), Mb = Lb.length(); Lb.divideScalar(Mb);
var Nb = Eb.clone().sub(Lb.clone().multiplyScalar(Eb.dot(Lb))); if (Nb.length() < 0.35) return; Nb.normalize(); if (Gb.vertical && Lb.y > 0) return;
var Ob = Math.max(4, Math.min(140, Math.ceil(Mb / 0.02))), Pb = new m.BufferGeometry(), Qb = Gb.vertical ? 7 : 2, Rb = new Float32Array((Ob + 1) * Qb * 3), Sb = new Float32Array((Ob + 1) * Qb * 4), Tb = [], Ub, Vb; Pb.setAttribute("position", new m.BufferAttribute(Rb, 3)); Pb.setAttribute("q", new m.BufferAttribute(Sb, 4)); Pb.setAttribute("normal", new m.BufferAttribute(new Float32Array(Rb.length), 3));
for (Ub = 0; Ub < Ob; Ub++) for (Vb = 0; Vb < Qb - 1; Vb++) { var Wb = Ub * Qb + Vb; Tb.push(Wb, Wb + 1, Wb + Qb, Wb + 1, Wb + Qb + 1, Wb + Qb); } Pb.setIndex(Tb);
var Xb = { m: Gb.vertical ? 2 : 0, r: Hb / 2, vel: 0.5, oleo: 0, sabao: 0, cheio: 0 }, Yb = { t: Gb, sai: Kb, a: Ib, d: Lb, L: Mb, N: Ob, M: Qb, D: Hb, lado: Nb, cima: new p().crossVectors(Nb, Lb).normalize(), g: Pb, lam: new Float32Array(Ob + 1), m1: new m.Mesh(Pb, P(i, j, Xb)), m2: null }; if (Yb.cima.y < 0) Yb.cima.negate();
Yb.m1.frustumCulled = false; Yb.m1.renderOrder = 5; y.add(Yb.m1);
if (!Gb.vertical) { var Zb = new m.BufferGeometry(); Zb.setAttribute("position", new m.BufferAttribute(new Float32Array(Rb.length), 3)); Zb.setAttribute("q", new m.BufferAttribute(new Float32Array(Sb.length), 4)); Zb.setAttribute("normal", new m.BufferAttribute(new Float32Array(Rb.length), 3)); Zb.setIndex(Tb); var _b = {}; Object.keys(Xb).forEach(function ($b) { _b[$b] = Xb[$b]; }); _b.m = 1; Yb.m2 = new m.Mesh(Zb, P(i, j, _b)); Yb.m2.frustumCulled = false; Yb.m2.renderOrder = 4; y.add(Yb.m2); }
ca.push(Yb);
});
ha = Ma(26, { m: 0, r: Db.entrada.r, vel: 0.5, oleo: 0, sabao: 0, cheio: 0 }); ha.t = Ma(26, { m: 1, r: Db.entrada.r, vel: 0.5, oleo: 0, sabao: 0, cheio: 0 }); oa.add(ha.m, ha.t.m);
ha.s = Ma(14, { m: 0, r: Db.saida.r, vel: 0.4, oleo: 0, sabao: 0, cheio: 0 }); ha.s.t = Ma(14, { m: 1, r: Db.saida.r, vel: 0.4, oleo: 0, sabao: 0, cheio: 0 }); oa.add(ha.s.m, ha.s.t.m);
c(Z.cena.fontes).forEach(function (Gb) {
if (!Gb.bica) return; var Hb = Gb.bica.y - Gb.ralo[1], Ib = new m.CylinderGeometry(0.0052, 0.0036, Hb, 14, 30, true), Jb = new Float32Array(Ib.attributes.position.count * 4), Kb = Ib.attributes.position, Lb; for (Lb = 0; Lb < Kb.count; Lb++) { Jb[Lb * 4] = Hb / 2 - Kb.getY(Lb); Jb[Lb * 4 + 1] = Math.atan2(Kb.getZ(Lb), Kb.getX(Lb)) / 3; Jb[Lb * 4 + 2] = 1; } Ib.setAttribute("q", new m.BufferAttribute(Jb, 4));
var Mb = new m.Mesh(Ib, P(i, j, { m: 3, r: 0.005, vel: 1, oleo: 0, sabao: 0, cheio: 0 })); Mb.position.set(Gb.ralo[0], Gb.ralo[1] + Hb / 2, Gb.ralo[2]); Mb.visible = false; Mb.renderOrder = 7; y.add(Mb);
var Nb = new m.CircleGeometry(0.085, 40), Ob = new Float32Array(Nb.attributes.position.count * 3); for (Lb = 0; Lb < Nb.attributes.position.count; Lb++) Ob[Lb * 3 + 2] = 0.9; Nb.rotateX(-Math.PI / 2); Nb.setAttribute("q", new m.BufferAttribute(Ob, 3)); var Pb = new m.Mesh(Nb, P(g, h, {})); Pb.position.set(Gb.ralo[0], Gb.ralo[1] + 0.004, Gb.ralo[2]); Pb.visible = false; Pb.renderOrder = 6; y.add(Pb); da.push({ id: Gb.id, m: Mb, p: Pb, k: 0 });
});
}
function Ma(Bb, Cb) { var Db = new m.BufferGeometry(), Eb = [], Fb; Db.setAttribute("position", new m.BufferAttribute(new Float32Array((Bb + 1) * 6), 3)); Db.setAttribute("q", new m.BufferAttribute(new Float32Array((Bb + 1) * 8), 4)); Db.setAttribute("normal", new m.BufferAttribute(new Float32Array((Bb + 1) * 6), 3)); for (Fb = 0; Fb < Bb; Fb++) Eb.push(Fb * 2, Fb * 2 + 1, Fb * 2 + 2, Fb * 2 + 1, Fb * 2 + 3, Fb * 2 + 2); Db.setIndex(Eb); var Gb = new m.Mesh(Db, P(i, j, Cb, { frente: 1 })); Gb.frustumCulled = false; Gb.renderOrder = 9; return { m: Gb, N: Bb, g: Db }; }
function Na(Bb, Cb) {
var Db = Bb.t, Eb = !!(ba && ba.trechos[Db.id] && ba.trechos[Db.id].situacao === "cheio"), Fb = Bb.sai ? $.o : _, Gb, Hb, Ib = Bb.g.attributes.position.array, Jb = Bb.g.attributes.q.array, Kb = Bb.D / 2, Lb = 0, Mb, Nb, Ob = new p(), Pb = Bb.m2 && Bb.m2.geometry.attributes.position.array, Qb = Bb.m2 && Bb.m2.geometry.attributes.q.array;
var Rb = Db.vertical || Bb.sai ? null : ca.filter(function (ic) { return !ic.sai && !ic.t.vertical && ic.t.de === Db.para; })[0], Sb = Rb ? Math.min(1, Fb.lamina(Rb.t.id, 0) * Rb.D / Bb.D) : 0, Tb = Math.min(0.3, Bb.L * 0.6);
var Ub = Z.cena.chegada, Vb = Ub && !Bb.sai && !Db.vertical && String(Db.trecho) === String(Ub.trecho) ? Ub.rec : 0, Wb = Vb > 0.02 ? Math.max(0, Z.cena.geo.entrada.r - Kb) : 0;
for (Gb = 0; Gb <= Bb.N; Gb++) {
Mb = Gb / Bb.N; var Xb = Fb.lamina(Db.id, Mb), Yb = Mb * Bb.L; if (Eb && Xb > 0.6) Xb = Math.min(1, Xb + (Xb - 0.6) * 1.2);
if (Sb > Xb && Xb > 0.004 && Bb.L - Yb < Tb) { var Zb = 1 - (Bb.L - Yb) / Tb; Xb += (Sb - Xb) * Zb * Zb * (3 - 2 * Zb); }
if (!Db.vertical && Xb > 0.004) Xb = Math.min(1, Xb + (Xb < 0.97 ? 0.018 * Math.sin(Yb * 31 - va * 9) * Math.sin(Yb * 11 + va * 4) : 0)); Bb.lam[Gb] = Xb; Lb = Math.max(Lb, Xb);
Ob.copy(Bb.a).addScaledVector(Bb.d, Yb); if (Wb && Bb.L - Yb < Vb) { var _b = 1 - (Bb.L - Yb) / Vb; Ob.addScaledVector(Bb.cima, -Wb * _b * _b * (3 - 2 * _b)); }
if (Db.vertical) for (Hb = 0; Hb < Bb.M; Hb++) { var $b = (Hb / (Bb.M - 1) * 2 - 1) * Kb, ac = Gb * Bb.M + Hb, bc = Bb.cima; Ib[ac * 3] = Ob.x + bc.x * $b; Ib[ac * 3 + 1] = Ob.y + bc.y * $b; Ib[ac * 3 + 2] = Ob.z + bc.z * $b; Jb[ac * 4] = Yb; Jb[ac * 4 + 1] = $b; Jb[ac * 4 + 2] = Xb; Jb[ac * 4 + 3] = 0; }
else {
Nb = Xb * Bb.D; var cc = Gb * 2, dc = Nb - Kb, ec = Math.sqrt(Math.max(0, Kb * Kb - dc * dc));
[[-Kb, 0], [dc, Nb]].forEach(function (ic, jc) { var kc = cc + jc; Ib[kc * 3] = Ob.x + Bb.cima.x * ic[0]; Ib[kc * 3 + 1] = Ob.y + Bb.cima.y * ic[0]; Ib[kc * 3 + 2] = Ob.z + Bb.cima.z * ic[0]; Jb[kc * 4] = Yb; Jb[kc * 4 + 1] = ic[1]; Jb[kc * 4 + 2] = Xb;
Pb[kc * 3] = Ob.x + Bb.cima.x * dc - Bb.lado.x * ec * jc; Pb[kc * 3 + 1] = Ob.y + Bb.cima.y * dc - Bb.lado.y * ec * jc; Pb[kc * 3 + 2] = Ob.z + Bb.cima.z * dc - Bb.lado.z * ec * jc; Qb[kc * 4] = Yb; Qb[kc * 4 + 1] = 0; Qb[kc * 4 + 2] = Xb; Qb[kc * 4 + 3] = ec * jc; });
}
}
var fc = 0, gc = 0, hc = 0; if (Bb.sai) { fc = 0; gc = Math.min(1, ua * 0.7 + (qa && qa.emulsao > 60 ? 0.3 : 0)); } else Db.fontes.forEach(function (ic) { if (!aa[ic]) return; var jc = Z.cenario.fontes.filter(function (kc) { return kc.id === ic; })[0]; hc += jc.Q; if (b("HidSim").sabao(jc.aparelho)) gc += jc.Q; else if (xa) fc += jc.Q; }); if (!Bb.sai && hc) { fc /= hc; gc /= hc; }
[Bb.m1, Bb.m2].forEach(function (ic) { if (!ic) return; ic.visible = Lb > 0.002; var jc = ic.material.uniforms, kc = Math.min(1, Cb * 1.5); jc.oleo.value += (fc - jc.oleo.value) * kc; jc.sabao.value += (gc - jc.sabao.value) * kc; jc.vel.value = Math.max(0.35, ba && ba.trechos[Db.id] && ba.trechos[Db.id].v || 0.5); ic.geometry.attributes.position.needsUpdate = ic.geometry.attributes.q.needsUpdate = true; });
}
function Oa() {
var Bb = Z.cena.geo, Cb = Bb.entrada, Db = Bb.saida, Eb = b("HidSim"), Fb, Gb = sa > 0.002 ? 1 : 0, Hb = ca.filter(function (ac) { return !ac.sai && !Z.cenario.trechos.some(function (bc) { return bc.de === ac.t.para; }); })[0], Ib = Hb ? Hb.lam[Hb.N] : 0, Jb = Hb && ba.trechos[Hb.t.id] && ba.trechos[Hb.t.id].v || 0.5, Kb = Hb ? Hb.D : Cb.r * 2, Lb = Cb.y - Cb.r, Mb = Bb.nivel + ra, Nb = ha.g.attributes.position.array, Ob = ha.g.attributes.q.array, Pb = ha.N, Qb = 8, Rb, Sb, Tb;
for (Fb = 0; Fb <= Pb; Fb++) { if (Fb <= Qb) { Rb = Cb.ponta + (-Bb.R - Cb.ponta) * Fb / Qb; Sb = Lb; Tb = Math.max(Lb + Ib * Kb, Mb > Lb && Ib > 0.01 ? Math.min(Mb, Lb + 2 * Cb.r) : 0 - 9); } else { var Ub = (Fb - Qb) / (Pb - Qb) * 0.16; Rb = -Bb.R + Jb * Ub; Sb = Lb - 4.9 * Ub * Ub; Tb = Lb + Ib * Kb * (1 - Ub * 1.6) - 4.9 * Ub * Ub; var Vb = Mb - 0.012; if (Sb < Vb) Sb = Vb; if (Tb < Sb) Tb = Sb; }
Nb[Fb * 6] = Nb[Fb * 6 + 3] = Rb; Nb[Fb * 6 + 1] = Sb; Nb[Fb * 6 + 4] = Tb; Nb[Fb * 6 + 2] = Nb[Fb * 6 + 5] = 0; Ob[Fb * 8] = Ob[Fb * 8 + 4] = Rb; Ob[Fb * 8 + 1] = 0; Ob[Fb * 8 + 5] = Tb - Sb; Ob[Fb * 8 + 2] = Ob[Fb * 8 + 6] = Math.max(0, (Tb - Sb) / (2 * Cb.r)); }
ha.m.visible = Ib > 0.004; ha.g.attributes.position.needsUpdate = ha.g.attributes.q.needsUpdate = true; if (Hb) ["oleo", "sabao", "vel"].forEach(function (ac) { ha.m.material.uniforms[ac].value = Hb.m1.material.uniforms[ac].value; });
var Wb = ca.filter(function (ac) { return ac.sai; })[0], Xb = Wb ? Wb.lam[0] * Wb.D : Math.max(0, ra * 0.7), Yb = Bb.R - 0.006, Zb = Math.max(Db.ponta, Yb + 0.01); Nb = ha.s.g.attributes.position.array; Ob = ha.s.g.attributes.q.array;
for (Fb = 0; Fb <= 14; Fb++) { var _b = Fb / 14, $b = 0.5 - 0.5 * Math.cos(_b * Math.PI); Rb = Yb + (Zb - Yb) * _b; Sb = Db.y - Db.r; Tb = Sb + ra * (1 - $b) + Xb * $b; Nb[Fb * 6] = Nb[Fb * 6 + 3] = Rb; Nb[Fb * 6 + 1] = Sb; Nb[Fb * 6 + 4] = Tb; Ob[Fb * 8] = Ob[Fb * 8 + 4] = Rb; Ob[Fb * 8 + 5] = Tb - Sb; Ob[Fb * 8 + 2] = Ob[Fb * 8 + 6] = (Tb - Sb) / (2 * Db.r); } ha.s.m.visible = ra > 0.002; ha.s.g.attributes.position.needsUpdate = ha.s.g.attributes.q.needsUpdate = true; if (Wb) ha.s.m.material.uniforms.sabao.value = Wb.m1.material.uniforms.sabao.value;
Pa(ha, ha.t, Cb); Pa(ha.s, ha.s.t, Db);
}
function Pa(Bb, Cb, Db) {
var Eb = Bb.g.attributes.position.array, Fb = Bb.g.attributes.q.array, Gb = Cb.g.attributes.position.array, Hb = Cb.g.attributes.q.array, Ib, Jb, Kb; Cb.m.visible = Bb.m.visible; if (!Bb.m.visible) return; if (Cb !== Bb) ["oleo", "sabao", "vel"].forEach(function (Lb) { Cb.m.material.uniforms[Lb].value = Bb.m.material.uniforms[Lb].value; });
for (Ib = 0; Ib <= Bb.N; Ib++) { Jb = Eb[Ib * 6 + 4] - (Db.y - Db.r); Kb = Math.sqrt(Math.max(0, Db.r * Db.r - Math.pow(Math.min(Jb, 2 * Db.r) - Db.r, 2))); if (Jb < 0) Kb = Math.min(0.02, Db.r * 0.5); Gb[Ib * 6] = Gb[Ib * 6 + 3] = Eb[Ib * 6]; Gb[Ib * 6 + 1] = Gb[Ib * 6 + 4] = Eb[Ib * 6 + 4]; Gb[Ib * 6 + 2] = 0; Gb[Ib * 6 + 5] = -Kb; Hb[Ib * 8] = Hb[Ib * 8 + 4] = Fb[Ib * 8]; Hb[Ib * 8 + 2] = Hb[Ib * 8 + 6] = Fb[Ib * 8 + 2]; Hb[Ib * 8 + 7] = Kb; }
Cb.g.attributes.position.needsUpdate = Cb.g.attributes.q.needsUpdate = true; Cb.m.renderOrder = 4;
}
function Qa() {
la++; ma = false; na = 0; var Bb = Z.cena.geo, Cb = Bb.D / 58;
if (!ka) { try { ka = new Worker((o.base || "js/") + "hidsimworker.js"); ka.onmessage = function (Db) { ma = false; if (Db.data.n === la) Sa(Db.data); }; ka.onerror = function () { ka = null; if (Ab.aoErro) Ab.aoErro("A água da caixa não pôde ser simulada neste navegador. O cálculo ao lado continua valendo."); }; } catch (Db) { ka = null; } }
if (ka) { ma = true; ka.postMessage({ criar: { geo: Bb, h: Cb, oleo: ja, n: la } }); }
}
function Ra(Bb, Cb) { var Db = Cb && Bb.lc || Bb.l; var Eb = new Uint8Array(Bb.nx * Bb.ny * 4), Fb, Gb, Hb, Ib; for (Fb = 0; Fb < Bb.ny; Fb++) for (Gb = 0; Gb < Db[Fb].length; Gb += 2) for (Hb = Db[Fb][Gb]; Hb < Db[Fb][Gb + 1]; Hb++) Eb[(Fb * Bb.nx + Hb) * 4] = 255; Ib = new m.DataTexture(Eb, Bb.nx, Bb.ny, m.RGBAFormat); Ib.minFilter = Ib.magFilter = m.LinearFilter; Ib.needsUpdate = true; r.push(Ib); return Ib; }
function Sa(Bb) {
if (s || !Z) return; qa = Bb.conta; var Cb = Z.cena.geo.R, Db, Eb, Fb = Bb.nx, Gb = 10;
if (!fa || fa.nx !== Bb.nx || fa.ny !== Bb.ny || fa.dono !== oa) {
var Hb = new m.DataTexture(Bb.campo, Bb.nx, Bb.ny, m.RGBAFormat), Ib = new m.DataTexture(new Float32Array(Fb * 4), Fb, 1, m.RGBAFormat, m.FloatType); Hb.minFilter = Hb.magFilter = m.LinearFilter; Ib.minFilter = Ib.magFilter = m.NearestFilter;
var Jb = -Cb, Kb = Z.cena.geo.saida.x + 0.045, Lb = Z.cena.geo.fundo, Mb = Z.cena.geo.topo, Nb = new m.PlaneGeometry(Kb - Jb, Mb - Lb); Nb.translate((Jb + Kb) / 2, (Lb + Mb) / 2, 0.0002);
var Ob = new m.Mesh(Nb, P("varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", f, { tC: Hb, tT: Ib, tM: null, mc: new m.Vector4(Z.cena.geo.vao.x0, Z.cena.geo.vao.y0, Z.cena.geo.vao.nx * Z.cena.geo.vao.d, Z.cena.geo.vao.ny * Z.cena.geo.vao.d), cx: new m.Vector4(Bb.x0, Bb.y0, Bb.x1, Bb.y1), px: new m.Vector2(1 / Bb.nx, 1 / Bb.ny), R: Cb, nt: Fb }, { semZ: 1 })); Ob.renderOrder = 8; oa.add(Ob);
var Pb = new m.BufferGeometry(), Qb = []; for (Db = 0; Db < Fb - 1; Db++) for (Eb = 0; Eb < Gb; Eb++) { var Rb = Db * (Gb + 1) + Eb; Qb.push(Rb, Rb + 1, Rb + Gb + 1, Rb + 1, Rb + Gb + 2, Rb + Gb + 1); } Pb.setIndex(Qb.length > 65535 ? new m.BufferAttribute(new Uint32Array(Qb), 1) : Qb); Pb.setAttribute("position", new m.BufferAttribute(new Float32Array(Fb * (Gb + 1) * 3), 3)); Pb.setAttribute("q", new m.BufferAttribute(new Float32Array(Fb * (Gb + 1) * 3), 3));
var Sb = new m.Mesh(Pb, P(g, h, {})); Sb.frustumCulled = false; Sb.renderOrder = 6; oa.add(Sb); fa = { nx: Bb.nx, ny: Bb.ny, dono: oa, tc: Hb, tt: Ib, m: Ob, mt: Sb, mv: Ra(Z.cena.geo.vao), mc: Ra(Z.cena.geo.vao, true) }; Ea();
}
fa.tc.image.data = Bb.campo; fa.tc.needsUpdate = true; var Tb = fa.tt.image.data, Ub = new Float32Array(Fb), Vb = new Float32Array(Fb), Wb = Z.cena.geo.sifao, Xb = (Bb.x1 - Bb.x0) / Fb, Yb;
for (Db = 0; Db < Fb; Db++) { Tb[Db * 4] = Bb.topo[Db] < -1e6 ? -99 : Bb.topo[Db]; Tb[Db * 4 + 1] = Bb.espuma[Db]; var Zb = -1e9, _b = 0, $b = 0; for (Yb = -3; Yb <= 3; Yb++) { Eb = Math.max(0, Math.min(Fb - 1, Db + Yb)); if (Bb.topo[Eb] > -1e6) { $b += Bb.topo[Eb]; _b++; } } Ub[Db] = _b ? $b / _b : Zb; var ac = Math.round((Ub[Db] - Bb.y0) / (Bb.y1 - Bb.y0) * Bb.ny) - 3; Vb[Db] = ac > 0 && _b ? Bb.campo[(ac * Fb + Db) * 4 + 1] / 255 : 0; }
fa.tt.needsUpdate = true;
var bc = Math.max(0, Math.floor((Wb.x - Wb.r - 0.012 - Bb.x0) / Xb)), cc = fa.mt.geometry.attributes.position.array, dc = fa.mt.geometry.attributes.q.array;
for (Db = 0; Db < Fb; Db++) { var ec = Bb.x0 + (Db + 0.5) * Xb, fc = Math.sqrt(Math.max(0, Cb * Cb - ec * ec)), gc = (Wb.rz || Wb.r) / Wb.r * Math.sqrt(Math.max(0, Math.pow(Wb.r - Wb.esp, 2) - Math.pow(ec - Wb.x, 2))), hc = ec > Wb.x - Wb.r && ec < Cb; for (Eb = 0; Eb <= Gb; Eb++) { var ic = -fc * Eb / Gb, jc = hc && -ic > gc, kc = jc ? bc : Db, lc = (Db * (Gb + 1) + Eb) * 3, mc = Bb.espuma[kc] * (1 - 0.25 * Math.pow(Eb / Gb, 3)); cc[lc] = ec; cc[lc + 1] = Ub[kc] < -1e6 || ec > Cb || ec < -Cb ? Z.cena.geo.fundo - 0.002 : Ub[kc] + mc - 0.0004; cc[lc + 2] = Math.abs(ec) < Cb ? ic : 0; dc[lc] = Vb[kc]; dc[lc + 1] = mc > 0.003 ? 1 : 0; dc[lc + 2] = Math.min(1, sa * 0.8); } }
fa.mt.geometry.attributes.position.needsUpdate = fa.mt.geometry.attributes.q.needsUpdate = true;
}
function Ta(Bb) { aa = {}; Object.keys(Bb || {}).forEach(function (Cb) { if (Bb[Cb]) aa[Cb] = true; }); if (Z) ba = b("HidSim").calcular(Z.cenario, aa); return ba; }
var Ua = -1, Va = null, Wa = new p(), Xa = 0.0, Ya = 0.12, Za = 2, _a = null;
function $a(Bb, Cb) {
Va = Bb; if (!Z) return; var Db = Z.cena, Eb = Db.geo, Fb = Z.caixaTudo, Gb, Hb, Ib = F / G, Jb = Math.tan(w.fov * Math.PI / 360), Kb = function (Ub, Vb) { return Math.max(Vb / 2 / Jb, Ub / 2 / Jb / Ib); };
if (Bb === "caixa") { Gb = za(0.01, (Eb.fundo + Eb.topo) / 2 + (F < 560 ? 0.055 : 0.01), 0); Hb = Kb(0.52, 0.53) + 0.1; Xa = -0.16; Ya = 0.20; }
else if (Bb === "limpeza") { Gb = za(0, 0.085, 0); Hb = Kb(0.72, 1.24) + 0.1; Xa = -0.30; Ya = 0.40; }
else if (Bb === "ramal") { var Lb = Z.cenario.trechos.filter(function (Ub) { return !Ub.vertical && Ub.L > 0.3; }), Mb = Lb.filter(function (Ub) { return !Z.cenario.trechos.some(function (Vb) { return Vb.de === Ub.para; }); })[0] || Lb[0]; var Nb = Math.min(Mb.L + 0.06, 0.95), Ob = Nb / Mb.L * 0.5, Pb = Eb.R + 0.05; Gb = new p(Mb.b[0] + (Mb.a[0] - Mb.b[0]) * Ob, Mb.b[1] + (Mb.a[1] - Mb.b[1]) * Ob + 0.02, Mb.b[2] + (Mb.a[2] - Mb.b[2]) * Ob); Gb.x += Z.cena.eixo[0] * Pb * 0.3; Gb.z += Z.cena.eixo[2] * Pb * 0.3; Hb = Kb(Nb + 0.34, 0.34); Xa = 0.10; Ya = 0.20; }
else if (Bb === "no") { var Qb = Db.conexoes && Db.conexoes.nos || []; if (!Qb.length) return; if (!Cb || Ua < 0) Ua = (Ua + 1) % Qb.length; Gb = new p(Qb[Ua].p[0], Qb[Ua].p[1], Qb[Ua].p[2]); Hb = Kb(0.44, 0.40); Xa = 0.30; var Rb = za(0, 0, 0), Sb = -((Gb.x - Rb.x) * Db.normal[0] + (Gb.z - Rb.z) * Db.normal[2]); Ya = Math.min(0.26, Math.atan(0.05 / Math.max(0.05, Sb))); }
else { Gb = Fb.getCenter(new p()); var Tb = Fb.getSize(new p()); Gb.y += Tb.y * 0.2; Hb = Kb(Math.sqrt(Tb.x * Tb.x + Tb.z * Tb.z) * 1.04, Tb.y * 1.12) + Tb.z * 0.3; Xa = 0.08; Ya = 0.14; }
_a = { f: Gb, d: Hb }; if (Cb || (a.matchMedia && a.matchMedia("(prefers-reduced-motion: reduce)").matches)) { Wa.copy(Gb); Za = Hb; _a = null; }
}
var ab = {}, bb = u.domElement; function cb() { return Object.keys(ab); }
function db(Bb) { bb.setPointerCapture && bb.setPointerCapture(Bb.pointerId); ab[Bb.pointerId] = [Bb.clientX, Bb.clientY, Bb.button]; _a = null; }
function eb(Bb) {
var Cb = ab[Bb.pointerId]; if (!Cb) return; var Db = Bb.clientX - Cb[0], Eb = Bb.clientY - Cb[1], Fb = cb();
if (Fb.length === 2) { var Gb = ab[Fb[0] === String(Bb.pointerId) ? Fb[1] : Fb[0]], Hb = Math.hypot(Cb[0] - Gb[0], Cb[1] - Gb[1]), Ib = Math.hypot(Bb.clientX - Gb[0], Bb.clientY - Gb[1]); if (Hb > 5) Za = fb(Za * Hb / Ib); gb(Db / 2, Eb / 2); } else if (Cb[2] === 2 || Cb[2] === 1 || Bb.shiftKey) gb(Db, Eb); else { Xa = Math.max(-1.13, Math.min(1.13, Xa - Db * 0.006)); Ya = Math.max(-0.25, Math.min(1.25, Ya + Eb * 0.005)); }
Cb[0] = Bb.clientX; Cb[1] = Bb.clientY;
}
function fb(Bb) { return Math.max(0.16, Math.min(14, Bb)); }
function gb(Bb, Cb) { var Db = 2 * Za * Math.tan(w.fov * Math.PI / 360) / G, Eb = new p().setFromMatrixColumn(w.matrix, 0), Fb = new p().setFromMatrixColumn(w.matrix, 1); Wa.addScaledVector(Eb, -Bb * Db).addScaledVector(Fb, Cb * Db); }
function hb(Bb) { delete ab[Bb.pointerId]; } function ib(Bb) { Bb.preventDefault(); _a = null; Za = fb(Za * Math.exp(Bb.deltaY * 0.0012)); } function jb(Bb) { Bb.preventDefault(); }
bb.addEventListener("pointerdown", db); bb.addEventListener("pointermove", eb); bb.addEventListener("pointerup", hb); bb.addEventListener("pointercancel", hb); bb.addEventListener("wheel", ib, { passive: false }); bb.addEventListener("contextmenu", jb);
var kb = q.createElement("div"), lb = []; kb.className = "hs-nomes"; n.appendChild(kb);
function mb() {
kb.textContent = ""; lb = []; var Bb = Z.cena.geo, Cb = (-Bb.R + Bb.sifao.x - Bb.sifao.r) / 2;
[["caixa", "Entrada", -Bb.R - 0.085, Bb.entrada.y + Bb.entrada.r + 0.022, "b"], ["caixa", "Gordura boiando", Cb, null, "o"], ["caixa", "Cesto de limpeza", -Bb.R * 0.42, Bb.nivel - 0.125, "b"], ["caixa", "Sifão", Bb.sifao.x, Bb.nivel - 0.10, "b"], ["caixa", "Água", Cb, Bb.nivel - 0.195, "a"], ["caixa", "A água sai por baixo", Bb.sifao.x - Bb.sifao.r - 0.004, Bb.sifao.y - 0.022, "a"], ["caixa", "Saída", Bb.R + 0.10, Bb.saida.y + Bb.saida.r + 0.018, "b"]].forEach(function (Db) { nb(Db[1], za(Db[2], Db[3] == null ? Bb.nivel - ja / 2 : Db[3], 0), Db[0], Db[4]); });
Ua = -1; (Z.cena.conexoes && Z.cena.conexoes.nos || []).forEach(function (Db, Eb) { nb(Db.nome, new p(Db.p[0], Db.p[1] + 0.085, Db.p[2]), "no" + Eb, "b"); });
Z.cenario.fontes.forEach(function (Db) { var Eb = Z.cena.fontes.filter(function (Gb) { return Gb.id === Db.id; })[0], Fb = Eb && Eb.topo ? new p(Eb.topo[0], Eb.topo[1] + 0.34, Eb.topo[2]) : new p(Db.ponto[0], Db.ponto[1] + 0.12, Db.ponto[2]); nb(Db.nome, Fb, "tudo", "b"); });
}
function nb(Bb, Cb, Db, Eb) { var Fb = q.createElement("span"); Fb.textContent = Bb; Fb.className = "hs-n hs-n-" + Eb; kb.appendChild(Fb); lb.push({ e: Fb, p: Cb, em: Db }); }
function ob() { var Bb = new p(), Cb = Za < 1.1; lb.forEach(function (Db) { Bb.copy(Db.p).project(w); var Eb = Ab.nomes && Bb.z < 1 && Math.abs(Bb.x) < 0.97 && Math.abs(Bb.y) < 0.96 && (Db.em.slice(0, 2) === "no" ? Va === "no" && Db.em === "no" + Ua && Za < 2 : Db.em === "caixa" ? Va !== "no" && Cb && W < 0.05 : !Cb); Db.e.style.display = Eb ? "" : "none"; if (Eb) Db.e.style.transform = "translate(-50%,-50%) translate(" + ((Bb.x + 1) / 2 * n.clientWidth).toFixed(1) + "px," + ((1 - Bb.y) / 2 * n.clientHeight).toFixed(1) + "px)"; }); }
function pb(Bb) { F = Math.max(2, n.clientWidth); G = Math.max(2, n.clientHeight); var Cb = Math.min(o.pixel || a.devicePixelRatio || 1, 2) * D; u.setPixelRatio(Cb); u.setSize(F, G, false); w.aspect = F / G; w.updateProjectionMatrix(); if (E) E.dispose(); E = new m.WebGLRenderTarget(Math.round(F * Cb), Math.round(G * Cb), { type: m.HalfFloatType, samples: 2 }); H.tF.value = E.texture; H.res.value.set(Math.round(F * Cb), Math.round(G * Cb)); if (Bb !== true && Z && Va && !cb().length) $a(Va, true); }
function qb(Bb) {
if (!Z) return; va += Bb; H.t.value = va; Ga(Bb);
sa = _.passo(Bb, aa); var Cb = b("HidSim"), Db = Cb.dInterno("pvc_esgoto", Z.cena.geo.dnSaida), Eb = Cb.carga(sa / 1000, Db), Fb = 0, Gb = 0; ra += (Eb - ra) * Math.min(1, Bb * 2.2);
Z.cenario.fontes.forEach(function (Jb) { if (!aa[Jb.id]) return; if (Cb.sabao(Jb.aparelho)) Fb += Jb.Q; else Gb += Jb.Q; }); var Hb = Fb + Gb; if (sa > 0.01) { pa += ((Hb ? Fb / Hb : pa) - pa) * Math.min(1, Bb * 0.8); } ua = sa > 0.01 ? pa : ua * Math.exp(-Bb * 0.05); ta = sa > 0.01 && xa ? 0.05 * (1 - pa) : 0;
if ($) { $.f.Q = sa; $.o.passo(Bb, { cx: true }); }
ca.forEach(function (Jb) { Na(Jb, Bb); }); Oa();
da.forEach(function (Jb) { Jb.k += ((aa[Jb.id] ? 1 : 0) - Jb.k) * Math.min(1, Bb * 5); Jb.m.visible = Jb.p.visible = Jb.k > 0.03; Jb.m.scale.set(0.4 + 0.6 * Jb.k, 1, 0.4 + 0.6 * Jb.k); Jb.p.scale.setScalar(0.3 + 0.7 * Jb.k); });
na = Math.min(0.06, na + Bb); if (ka && !ma && na > 0.012) { ma = true; var Ib = ba && ba.pior; ka.postMessage({ passo: na, c: { Q: sa > 0.004 ? sa : 0, v: Ib && Ib.v || 0.5, largura: Z.cena.geo.litros / 1000 / (Z.cena.geo.nivel - Z.cena.geo.fundo) / (2 * Z.cena.geo.R), oleo: ta, sabao: ua * 0.85, sobe: ra, colher: X && W > 0.3 && W < 0.98 ? 2.4 : 0 } }); na = 0; } rb();
}
function rb() { if (!Y) return; var Bb = Math.max.apply(null, [0].concat(ca.map(function (Fb) { return Fb.lam[Fb.N >> 1]; }))), Cb = da.filter(function (Fb) { return Fb.k > 0.1; }).length, Db = Za < 1.3 ? 1 : 0.55, Eb = ba && ba.pior && /acima|cheio/.test(ba.pior.situacao) && sa > 0.05; Y.nivel({ torneira: Math.min(1, Cb * 0.28) * (Za > 1.3 ? 1 : 0.45), tubo: Math.min(1, Bb * 1.5) * Db, caixa: Math.min(1, Math.sqrt(sa) * 0.95) * Db, gole: Eb ? 0.9 : ra > 0.03 ? 0.30 : 0, espuma: ua * Math.min(1, sa * 4) }); }
function sb() {
if (!Z) return; if (_a) { Wa.lerp(_a.f, 0.1); Za += (_a.d - Za) * 0.1; if (Math.abs(Za - _a.d) < 0.002 && Wa.distanceTo(_a.f) < 0.002) _a = null; }
var Bb = Z.cena.normal, Cb = Z.cena.eixo, Db = Math.cos(Ya), Eb = Math.sin(Xa) * Db, Fb = Math.cos(Xa) * Db;
var Gb = za(0, 0, 0), Hb = Math.max(Za, (0.22 - (Wa.x - Gb.x) * Bb[0] - (Wa.z - Gb.z) * Bb[2]) / Math.max(0.2, Fb)); w.zoom = Hb / Za;
w.position.set(Wa.x + (Cb[0] * Eb + Bb[0] * Fb) * Hb, Wa.y + Math.sin(Ya) * Hb, Wa.z + (Cb[2] * Eb + Bb[2] * Fb) * Hb); w.near = Math.max(0.01, Hb * 0.08); w.updateProjectionMatrix(); w.lookAt(Wa); w.updateMatrixWorld(); if (U) { var Ib = Wa.clone().sub(za(0, 0, 0)); U.perto(Ib.x * Cb[0] + Ib.z * Cb[2], 2.1 * Za * Math.tan(w.fov * Math.PI / 360) * F / G); }
y.visible = false; u.setRenderTarget(E); u.render(v, w); u.setRenderTarget(null); y.visible = true; u.shadowMap.autoUpdate = false; u.render(v, w); u.shadowMap.autoUpdate = true; ob();
}
var tb = 16; function ub(Bb) { tb += (Math.min(200, Bb) - tb) * 0.04; if (tb > 42 && D > 0.55) { D *= 0.8; tb = 24; pb(true); } }
var vb = 0, wb = 0; function xb(Bb) { if (s) return; t = a.requestAnimationFrame(xb); if (n.clientWidth < 2) return; if (vb && Bb - vb < 1000) ub(Bb - vb); var Cb = Math.min(0.05, vb ? (Bb - vb) / 1000 : 0.016); vb = Bb; if (!wa) qb(Cb); sb(); wb++; if (Ab.aoQuadro && wb % 6 === 0) Ab.aoQuadro(yb()); }
function yb() { var Bb = {}; ca.forEach(function (Cb) { Bb[Cb.t.id] = Cb.lam[Cb.N >> 1]; }); return { calc: ba, chega: sa, sobe: ra, laminas: Bb, demo: qa, volumes: _ ? _.volumes() : null, tempo: va }; }
var zb = a.ResizeObserver ? new a.ResizeObserver(function () { pb(); }) : null; if (zb) zb.observe(n); pb();
var Ab = { nomes: o.nomes !== false, aoQuadro: null, aoErro: null, projeto: Aa, ligar: Ta, vista: $a, estado: yb,
gordura: function (Bb) { ja = 0.012 + 0.085 * Math.max(0, Math.min(1, Bb)); if (Z) { Fa = false; if (V.restos) V.restos.visible = true; Qa(); mb(); } }, comOleo: function (Bb) { xa = !!Bb; }, pausar: function (Bb) { wa = !!Bb; }, recomecar: function () { ua = pa = 0; Qa(); },
limpar: function (Bb) { X = Bb ? 1 : 0; if (Bb) Fa = false; if (Z) $a(Bb ? "limpeza" : "caixa"); }, limpando: function () { return X > 0; }, som: function (Bb) { if (!Y) { var Cb = b("HidSimSom"); Y = Cb ? Cb.criar(a) : null; } return Y ? Y.ligar(Bb) : false; }, _som: function () { return Y; }, _limpeza: function (Bb) { X = Bb > 0 ? 1 : 0; W = Bb; Fa = false; Ea(); },
_nitido: function () { D = 1; pb(true); },
adiantar: function (Bb, Cb) { for (var Db = 0; Db < Bb * 30 - 0.01; Db++) qb(1 / 30); if (!Cb) sb(); },
destruir: function () { s = true; a.cancelAnimationFrame(t); if (ka) ka.terminate(); if (Y) Y.destruir(); if (U) U.descartar(); U = null; if (zb) zb.disconnect(); ya(); r.forEach(function (Bb) { Bb.dispose && Bb.dispose(); }); if (E) E.dispose(); if (v.environment) v.environment.dispose(); u.dispose(); if (u.forceContextLoss) u.forceContextLoss(); n.textContent = ""; } };
t = a.requestAnimationFrame(xb); return Ab;
}
var l = { VERSAO: 1, criar: k };
a.HidSimVista = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
