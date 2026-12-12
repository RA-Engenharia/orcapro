/* =====================================================================
 * infaguaviz.js — A ÁGUA NO 3D e NA PLANTA (INF-H1, NativBIM Infra). Visualizador PRÓPRIO em WebGL2 (a janela da simulação não depende da cena do BIM).
 *
 *   InfAguaViz.criar(container, opts) -> viz
 *     viz.definirGrade({ x0, z0, dx, nx, nz, zb, ativo })   terreno (malha de células ativas; a cota vem de uma textura)
 *     viz.addQuadro({ t, h:Uint16Array, u:Int16Array, w:Int16Array })   quadros do Worker (h em 0,5 mm; u, w em 5 mm/s)
 *     viz.setTempo(t)   mostra o instante t (interpola entre dois quadros)
 *     viz.opcoes { exagero, particulas, brilho }   viz.desenhar()   viz.iniciar() / parar()   viz.destruir()
 *   A ÁGUA: malha com a lâmina (h > limiar), cor e transparência por profundidade, reflexo do céu (Fresnel), brilho do sol e uma textura de NORMAIS que corre
 *   na direção da velocidade (flowmap de duas fases, o truque clássico de jogos: cada fase some e a outra aparece, sem "pulo"), mais TRAÇOS (partículas)
 *   levados pelo campo de velocidade. A velocidade do traço é ampliada por um fator VISUAL (rótulo na tela): fluxo lento ficaria imperceptível.
 *   InfAguaViz.mapa(canvas, grade, campo, opts) -> legenda   pinta a planta (lâmina máxima, velocidade máxima, risco h·v) sobre o relevo sombreado.
 * ===================================================================== */
(function (global) {
  "use strict";
  var LIM = 0.01;   /* lâmina mínima (m) para a água aparecer */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  /* ---------------------------------------------------------- matrizes (coluna maior, como o GL) */
  function mPersp(fov, asp, n, f) { var t = 1 / Math.tan(fov / 2), m = new Float32Array(16); m[0] = t / asp; m[5] = t; m[10] = (f + n) / (n - f); m[11] = -1; m[14] = 2 * f * n / (n - f); return m; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function mLook(e, c, up) {
    var f = norm(sub(c, e)), s = norm(cross(f, up)), u = cross(s, f), m = new Float32Array(16);
    m[0] = s[0]; m[4] = s[1]; m[8] = s[2]; m[1] = u[0]; m[5] = u[1]; m[9] = u[2]; m[2] = -f[0]; m[6] = -f[1]; m[10] = -f[2];
    m[12] = -dot(s, e); m[13] = -dot(u, e); m[14] = dot(f, e); m[15] = 1; return m;
  }
  function mMul(a, b) { var o = new Float32Array(16); for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }

  /* ---------------------------------------------------------- shaders */
  var HEAD = "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n";
  var VS_COMUM =
    "uniform sampler2D uT;uniform ivec2 uN;uniform vec4 uG;uniform mat4 uVP;uniform float uZref;\n" +   /* uG = dx, exagero, meioX, meioZ */
    "vec4 T(int i,int j){return texelFetch(uT,ivec2(clamp(i,0,uN.x-1),clamp(j,0,uN.y-1)),0);}\n";
  var VS_TERRENO = HEAD + VS_COMUM +
    "out vec3 vW;out vec3 vN;out float vZ;\n" +
    "float zv(int i,int j,float d){vec4 t=T(i,j);return t.y>0.5?t.x:d;}\n" +
    "void main(){int id=gl_VertexID;int i=id%uN.x,j=id/uN.x;float z=T(i,j).x;\n" +
    " float zl=zv(i-1,j,z),zr=zv(i+1,j,z),zu=zv(i,j-1,z),zd=zv(i,j+1,z);\n" +
    " vN=normalize(vec3((zl-zr)*uG.y,2.0*uG.x,(zu-zd)*uG.y));\n" +
    " vW=vec3((float(i)+0.5)*uG.x-uG.z,(z-uZref)*uG.y,(float(j)+0.5)*uG.x-uG.w);vZ=z;gl_Position=uVP*vec4(vW,1.0);}\n";
  var FS_TERRENO = HEAD +
    "in vec3 vW;in vec3 vN;in float vZ;uniform vec3 uSol;uniform vec2 uZ;uniform float uCurva;out vec4 o;\n" +
    "void main(){float k=clamp((vZ-uZ.x)/max(uZ.y-uZ.x,0.01),0.0,1.0);\n" +
    " vec3 baixo=vec3(0.33,0.49,0.25),meio=vec3(0.57,0.48,0.31),alto=vec3(0.78,0.72,0.58);\n" +
    " vec3 c=k<0.5?mix(baixo,meio,k*2.0):mix(meio,alto,(k-0.5)*2.0);\n" +
    " vec3 n=normalize(vN);float d=max(dot(n,uSol),0.0);float hemi=0.5+0.5*n.y;\n" +
    " float l=0.22*hemi+0.95*d;c*=l;\n" +
    " float f=vZ/uCurva;float g=abs(fract(f-0.5)-0.5)/max(fwidth(f),1e-5);float lin=1.0-clamp(g,0.0,1.0);c=mix(c,c*0.62,lin*0.55);\n" +
    " o=vec4(c,1.0);}\n";
  var VS_AGUA = HEAD + VS_COMUM +
    "uniform sampler2D uA;uniform sampler2D uB;uniform float uMix;uniform float uThr;\n" +
    "out vec3 vW;out vec3 vN;out float vH;out vec2 vV;\n" +
    "vec3 S(int i,int j){ivec2 p=ivec2(clamp(i,0,uN.x-1),clamp(j,0,uN.y-1));return mix(texelFetch(uA,p,0).rgb,texelFetch(uB,p,0).rgb,uMix);}\n" +
    "float E(int i,int j,float d){vec4 t=T(i,j);if(t.y<0.5)return d;return t.x+S(i,j).x;}\n" +
    "void main(){int id=gl_VertexID;int i=id%uN.x,j=id/uN.x;vec4 t=T(i,j);vec3 s=S(i,j);float h=s.x;\n" +
    " float e=t.x+h;float el=E(i-1,j,e),er=E(i+1,j,e),eu=E(i,j-1,e),ed=E(i,j+1,e);\n" +
    " vN=normalize(vec3((el-er)*uG.y,2.0*uG.x,(eu-ed)*uG.y));\n" +
    " float wet=step(uThr,h);float y=(wet>0.5)?(e-uZref)*uG.y+0.012*uG.y:(t.x-uZref)*uG.y-0.15;\n" +
    " vH=h;vV=s.yz;vW=vec3((float(i)+0.5)*uG.x-uG.z,y,(float(j)+0.5)*uG.x-uG.w);gl_Position=uVP*vec4(vW,1.0);}\n";
  var FS_AGUA = HEAD +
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
  var VS_PART = HEAD + "layout(location=0) in vec3 aP;layout(location=1) in float aA;uniform mat4 uVP;out float vA;void main(){vA=aA;gl_Position=uVP*vec4(aP,1.0);}\n";
  var FS_PART = HEAD + "in float vA;out vec4 o;void main(){o=vec4(0.80,0.92,1.0,vA*0.30);}\n";

  /* normais tileáveis: soma de ruído de valor periódico em várias oitavas -> altura -> normais (RGB8) */
  function mapaNormais(N) {
    var H = new Float32Array(N * N), seed = 1337, o, i, j;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    for (o = 0; o < 5; o++) {
      var F = 4 << o, amp = 1 / (1 << o), g = new Float32Array(F * F);
      for (i = 0; i < g.length; i++) g[i] = rnd();
      for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
        var fx = i / N * F, fy = j / N * F, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
        tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
        var a = g[(y0 % F) * F + (x0 % F)], b = g[(y0 % F) * F + ((x0 + 1) % F)], c = g[((y0 + 1) % F) * F + (x0 % F)], d = g[((y0 + 1) % F) * F + ((x0 + 1) % F)];
        H[j * N + i] += amp * ((a + (b - a) * tx) * (1 - ty) + (c + (d - c) * tx) * ty);
      }
    }
    var px = new Uint8Array(N * N * 4), k = 6.0;
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      var dx = H[j * N + (i + 1) % N] - H[j * N + (i + N - 1) % N], dy = H[((j + 1) % N) * N + i] - H[((j + N - 1) % N) * N + i];
      var nx = -dx * k, ny = -dy * k, nz = 1, l = Math.sqrt(nx * nx + ny * ny + nz * nz), q = (j * N + i) * 4;
      px[q] = Math.round((nx / l * 0.5 + 0.5) * 255); px[q + 1] = Math.round((ny / l * 0.5 + 0.5) * 255); px[q + 2] = Math.round((nz / l * 0.5 + 0.5) * 255); px[q + 3] = 255;
    }
    return px;
  }

  function criar(container, opts) {
    opts = opts || {};
    var d = global.document, cv = d.createElement("canvas"), gl = null;
    cv.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;cursor:grab";
    container.appendChild(cv);
    try { gl = cv.getContext("webgl2", { antialias: true, alpha: false, preserveDrawingBuffer: true }); } catch (e) { gl = null; }
    if (!gl) { container.removeChild(cv); return { ok: false, motivo: "Este navegador não tem WebGL2 (necessário para a água em 3D)." }; }
    function prog(vs, fs) {
      function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
      var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (var i = 0; i < n; i++) { var a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
      return { p: p, u: u };
    }
    var PT, PA, PP;
    try { PT = prog(VS_TERRENO, FS_TERRENO); PA = prog(VS_AGUA, FS_AGUA); PP = prog(VS_PART, FS_PART); }
    catch (e) { container.removeChild(cv); return { ok: false, motivo: "Falha ao compilar o visualizador: " + (e && e.message ? e.message : e) }; }
    gl.getExtension("EXT_color_buffer_float");
    var anis = gl.getExtension("EXT_texture_filter_anisotropic");

    var V = { ok: true, canvas: cv, gl: gl, opcoes: { exagero: num(opts.exagero, 1), particulas: opts.particulas !== false, brilho: 1.0, fluxoVisual: 6, curva: 1, depurar: !!opts.depurar },
              cam: { az: -0.5, el: 0.58, dist: 100, alvo: [0, 0, 0] }, tempo: 0, G: null, quadros: [], rodando: false, info: { tris: 0 } };
    function num(v, d) { return v == null || !isFinite(Number(v)) ? d : Number(v); }

    /* texturas */
    function tex(w, h, interno, formato, tipo, dados, filtro) {
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, interno, w, h, 0, formato, tipo, dados);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filtro); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST === filtro ? gl.NEAREST : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    }
    var NM = 512, texNm = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texNm);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, NM, NM, 0, gl.RGBA, gl.UNSIGNED_BYTE, mapaNormais(NM));
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    if (anis) gl.texParameterf(gl.TEXTURE_2D, anis.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(anis.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));

    var erroInit = gl.getError();
    var vao = gl.createVertexArray(), idxBuf = gl.createBuffer(), nIdx = 0, texT = null, texA = null, texB = null, bufA = null, bufB = null, idA = -1, idB = -1;
    var partVao = gl.createVertexArray(), partBuf = gl.createBuffer(), partIdx = gl.createBuffer(), P = { n: 0, x: null, z: null, vida: null, idade: null, dados: null }, molhadas = [], tAnim = 0;

    function chk(rot) { if (V.opcoes.depurar && !V.erroGL) { var e = gl.getError(); if (e) V.erroGL = rot + ':' + e; } }
    V.definirGrade = function (g) {
      V.G = g; var nx = g.nx, nz = g.nz, N = nx * nz, i, j, c, zmin = Infinity, zmax = -Infinity;
      var td = new Float32Array(N * 4);
      for (c = 0; c < N; c++) { td[4 * c] = g.zb[c]; td[4 * c + 1] = g.ativo[c] ? 1 : 0; if (g.ativo[c]) { if (g.zb[c] < zmin) zmin = g.zb[c]; if (g.zb[c] > zmax) zmax = g.zb[c]; } }
      V.zmin = zmin; V.zmax = zmax;
      texT = tex(nx, nz, gl.RGBA32F, gl.RGBA, gl.FLOAT, td, gl.NEAREST);
      texA = tex(nx, nz, gl.RGBA32F, gl.RGBA, gl.FLOAT, new Float32Array(N * 4), gl.NEAREST); texB = tex(nx, nz, gl.RGBA32F, gl.RGBA, gl.FLOAT, new Float32Array(N * 4), gl.NEAREST);
      bufA = new Float32Array(N * 4); bufB = new Float32Array(N * 4); idA = idB = -1;
      var idx = []; for (j = 0; j < nz - 1; j++) for (i = 0; i < nx - 1; i++) {
        var a = j * nx + i, b = a + 1, cc = a + nx, dd = cc + 1;
        if (g.ativo[a] && g.ativo[b] && g.ativo[cc] && g.ativo[dd]) idx.push(a, cc, b, b, cc, dd);
      }
      nIdx = idx.length; V.info.tris = nIdx / 3;
      gl.bindVertexArray(vao); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW);
      var ext = Math.max(nx, nz) * g.dx; V.ext = ext;
      V.cam.dist = ext * 1.0; V.cam.alvo = [0, ((zmin + zmax) / 2 - zmin) * V.opcoes.exagero * 0.5, 0];
      V.opcoes.curva = ext > 400 ? 5 : (ext > 120 ? 2 : (ext > 40 ? 1 : 0.5));
      var np = Math.min(7000, Math.max(800, Math.round(V.info.tris * 0.35)));
      P.n = np; P.x = new Float32Array(np); P.z = new Float32Array(np); P.vida = new Float32Array(np); P.idade = new Float32Array(np); P.dados = new Float32Array(np * 4 * 4);
      var pi = new Uint32Array(np * 6); for (i = 0; i < np; i++) { var q = i * 4; pi.set([q, q + 1, q + 2, q + 1, q + 3, q + 2], i * 6); }
      gl.bindVertexArray(partVao); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, partIdx); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, pi, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, partBuf); gl.bufferData(gl.ARRAY_BUFFER, P.dados.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12);
      for (i = 0; i < np; i++) { P.idade[i] = 1e9; }
      gl.bindVertexArray(null);
      V.erroGrade = gl.getError(); V.erroInit = erroInit;
    };
    V.addQuadro = function (q) { V.quadros.push(q); };
    function carregar(buf, tx, q) {
      var N = buf.length / 4, k;
      for (k = 0; k < N; k++) { buf[4 * k] = q.h[k] / 2000; buf[4 * k + 1] = q.u[k] / 200; buf[4 * k + 2] = q.w[k] / 200; buf[4 * k + 3] = 0; }
      gl.bindTexture(gl.TEXTURE_2D, tx); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, V.G.nx, V.G.nz, gl.RGBA, gl.FLOAT, buf); chk('carregar');
    }
    var mixT = 0;
    V.setTempo = function (t) {
      V.tempo = t; var Q = V.quadros; if (!Q.length || !V.G) return;
      var a = 0; while (a < Q.length - 2 && Q[a + 1].t <= t) a++;
      var b = Math.min(a + 1, Q.length - 1);
      if (a !== idA) { carregar(bufA, texA, Q[a]); idA = a; molhadas = null; }
      if (b !== idB) { carregar(bufB, texB, Q[b]); idB = b; }
      mixT = (b === a) ? 0 : clamp((t - Q[a].t) / (Q[b].t - Q[a].t), 0, 1);
    };
    function velEm(x, z) {   /* campo de velocidade interpolado (bilinear) e no tempo, em m/s */
      var g = V.G, fx = (x - g.x0) / g.dx - 0.5, fz = (z - g.z0) / g.dx - 0.5, i = Math.floor(fx), j = Math.floor(fz);
      if (i < 0 || j < 0 || i >= g.nx - 1 || j >= g.nz - 1) return null;
      var tx = fx - i, tz = fz - j, o = (j * g.nx + i) * 4, o2 = o + g.nx * 4, r = [0, 0, 0], w = [(1 - tx) * (1 - tz), tx * (1 - tz), (1 - tx) * tz, tx * tz], of = [o, o + 4, o2, o2 + 4], m, c;
      for (m = 0; m < 4; m++) for (c = 0; c < 3; c++) r[c] += w[m] * (bufA[of[m] + c] * (1 - mixT) + bufB[of[m] + c] * mixT);
      return r;
    }
    function reiniciar(k) {
      var g = V.G, n = molhadas ? molhadas.length : 0;
      if (!molhadas) { molhadas = []; for (var c = 0; c < g.nx * g.nz; c++) if (bufA[4 * c] > 0.03 && bufA[4 * c + 1] * bufA[4 * c + 1] + bufA[4 * c + 2] * bufA[4 * c + 2] > 0.0064) molhadas.push(c); n = molhadas.length; }
      if (!n) { P.idade[k] = 1e9; return false; }
      var c2 = molhadas[Math.floor(Math.random() * n)], i = c2 % g.nx, j = Math.floor(c2 / g.nx);
      P.x[k] = g.x0 + (i + Math.random()) * g.dx; P.z[k] = g.z0 + (j + Math.random()) * g.dx; P.idade[k] = 0; P.vida[k] = 1.2 + Math.random() * 2.2; return true;
    }
    function particulas(dt) {
      var g = V.G, n = P.n, k, ext = V.ext, larg = ext * 0.0004, ex = V.opcoes.exagero, fv = V.opcoes.fluxoVisual, nv = 0;
      for (k = 0; k < n; k++) {
        /* no máximo ~1 traço por célula rápida: com poucas células molhadas o mesmo enxame virava um risco branco */
        if (molhadas && k >= Math.max(40, Math.ceil(molhadas.length * 1.0))) { fill(k, 0, 0, 0, 0, 0, 0, 0); continue; }
        if (P.idade[k] >= P.vida[k]) { if (!reiniciar(k)) { fill(k, 0, 0, 0, 0, 0, 0, 0); continue; } }
        var v = velEm(P.x[k], P.z[k]);
        if (!v || v[0] < 0.02) { P.idade[k] = 1e9; fill(k, 0, 0, 0, 0, 0, 0, 0); continue; }
        var ux = v[1], uz = v[2], sp = Math.sqrt(ux * ux + uz * uz);
        if (sp < 0.05) { P.idade[k] = 1e9; fill(k, 0, 0, 0, 0, 0, 0, 0); continue; }   /* água parada não leva traço */
        P.x[k] += ux * fv * dt; P.z[k] += uz * fv * dt; P.idade[k] += dt;
        var f = Math.min(1, P.idade[k] * 2.5, (P.vida[k] - P.idade[k]) * 2.5);
        var dx_ = sp > 1e-4 ? ux / sp : 1, dz_ = sp > 1e-4 ? uz / sp : 0, len = clamp(sp * fv * 0.25, larg * 2.0, ext * 0.03);
        var cx = P.x[k] - g.x0 - 0.0, cz = P.z[k] - g.z0;
        var ii = clamp(Math.floor(cx / g.dx), 0, g.nx - 1), jj = clamp(Math.floor(cz / g.dx), 0, g.nz - 1), o = (jj * g.nx + ii) * 4;
        var h = bufA[o] * (1 - mixT) + bufB[o] * mixT, y = (g.zb[jj * g.nx + ii] + h - V.zref) * ex + 0.02 * ex + larg * 0.5;
        var X = P.x[k] - g.x0 - g.nx * g.dx / 2, Z = P.z[k] - g.z0 - g.nz * g.dx / 2, sx = -dz_ * larg, sz = dx_ * larg, tx = X - dx_ * len, tz = Z - dz_ * len;
        var a0 = 0.8 * f * clamp((sp - 0.08) / 0.9, 0.0, 1.0), a1 = 0.0;
        fill(k, X - sx, y, Z - sz, a0, X + sx, y, Z + sz, a0, tx - sx, y, tz - sz, a1, tx + sx, y, tz + sz, a1); nv++;
      }
      gl.bindVertexArray(partVao); gl.bindBuffer(gl.ARRAY_BUFFER, partBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, P.dados);
      return nv;
    }
    function fill(k, ax, ay, az, aa, bx, by, bz, ba, cx, cy, cz, ca, dx_, dy, dz, da) {
      var o = k * 16, D = P.dados;
      if (arguments.length < 10) { for (var q = 0; q < 16; q++) D[o + q] = 0; return; }
      D[o] = ax; D[o + 1] = ay; D[o + 2] = az; D[o + 3] = aa; D[o + 4] = bx; D[o + 5] = by; D[o + 6] = bz; D[o + 7] = ba; D[o + 8] = cx; D[o + 9] = cy; D[o + 10] = cz; D[o + 11] = ca; D[o + 12] = dx_; D[o + 13] = dy; D[o + 14] = dz; D[o + 15] = da;
    }

    function redim() {
      var dpr = Math.min(global.devicePixelRatio || 1, 2), w = Math.max(2, Math.round(container.clientWidth * dpr)), h = Math.max(2, Math.round(container.clientHeight * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    }
    V.desenhar = function (dt) {
      if (!V.G || !texT) return; redim(); dt = dt == null ? 0.016 : dt; tAnim += dt;
      var g = V.G, ex = V.opcoes.exagero, C = V.cam; V.zref = V.zmin;
      var cx = C.dist * Math.cos(C.el) * Math.sin(C.az), cy = C.dist * Math.sin(C.el), cz = C.dist * Math.cos(C.el) * Math.cos(C.az);
      var eye = [C.alvo[0] + cx, C.alvo[1] + cy, C.alvo[2] + cz], asp = cv.width / cv.height;
      var VP = mMul(mPersp(0.8, asp, Math.max(0.05, V.ext * 0.002), V.ext * 12), mLook(eye, C.alvo, [0, 1, 0]));
      gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0.78, 0.86, 0.92, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
      var sol = norm([-0.45, 0.62, 0.55]), G4 = [g.dx, ex, g.nx * g.dx / 2, g.nz * g.dx / 2];
      function comuns(Pg) {
        gl.uniform4fv(Pg.u.uG, G4); gl.uniform2i(Pg.u.uN, g.nx, g.nz); gl.uniformMatrix4fv(Pg.u.uVP, false, VP); gl.uniform1f(Pg.u.uZref, V.zref);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texT); gl.uniform1i(Pg.u.uT, 0);
      }
      gl.bindVertexArray(vao);
      chk('antes'); gl.useProgram(PT.p); comuns(PT); gl.uniform3fv(PT.u.uSol, sol); gl.uniform2f(PT.u.uZ, V.zmin, V.zmax); gl.uniform1f(PT.u.uCurva, V.opcoes.curva);
      gl.disable(gl.BLEND); chk('terreno-uniforms'); gl.drawElements(gl.TRIANGLES, nIdx, gl.UNSIGNED_INT, 0); chk('terreno-draw');
      if (idA >= 0) {
        gl.useProgram(PA.p); comuns(PA);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texA); gl.uniform1i(PA.u.uA, 1);
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, texB); gl.uniform1i(PA.u.uB, 2);
        gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, texNm); gl.uniform1i(PA.u.uNm, 3);
        gl.uniform1f(PA.u.uMix, mixT); gl.uniform1f(PA.u.uThr, LIM); gl.uniform3fv(PA.u.uCam, eye); gl.uniform3fv(PA.u.uSol, sol); gl.uniform1f(PA.u.uTime, tAnim);
        gl.uniform1f(PA.u.uBrilho, V.opcoes.brilho); gl.uniform1f(PA.u.uFluxo, 0.9); gl.uniform1f(PA.u.uEsc, 1 / Math.max(2.5, g.dx * 2.2));
        gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
        chk('agua-uniforms'); gl.drawElements(gl.TRIANGLES, nIdx, gl.UNSIGNED_INT, 0); chk('agua-draw');
        if (V.opcoes.particulas) {
          particulas(dt); chk('particulas-buf');
          gl.useProgram(PP.p); gl.uniformMatrix4fv(PP.u.uVP, false, VP); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.bindVertexArray(partVao);
          gl.drawElements(gl.TRIANGLES, P.n * 6, gl.UNSIGNED_INT, 0); chk('particulas-draw');
        }
        gl.depthMask(true); gl.disable(gl.BLEND);
      }
      gl.bindVertexArray(null); chk('fim');
    };
    V.iniciar = function () {
      if (V.rodando) return; V.rodando = true; var ult = 0;
      (function laco(ts) { if (!V.rodando) return; var dt = ult ? Math.min(0.1, (ts - ult) / 1000) : 0.016; ult = ts; if (V.aoQuadro) V.aoQuadro(dt); V.desenhar(dt); global.requestAnimationFrame(laco); })(0);
    };
    V.parar = function () { V.rodando = false; };
    V.destruir = function () { V.rodando = false; try { container.removeChild(cv); } catch (e) {} };
    V.enquadrar = function (az, el) { if (az != null) V.cam.az = az; if (el != null) V.cam.el = el; V.cam.dist = V.ext * 1.0; };

    /* câmera: arrastar gira, Shift/botão direito move, roda aproxima */
    var arr = null;
    cv.addEventListener("pointerdown", function (e) { arr = { x: e.clientX, y: e.clientY, pan: e.button === 2 || e.shiftKey }; try { cv.setPointerCapture(e.pointerId); } catch (e2) {} cv.style.cursor = "grabbing"; });
    cv.addEventListener("pointerup", function () { arr = null; cv.style.cursor = "grab"; });
    cv.addEventListener("pointermove", function (e) {
      if (!arr) return; var dx_ = e.clientX - arr.x, dy = e.clientY - arr.y; arr.x = e.clientX; arr.y = e.clientY;
      if (arr.pan) { var k = V.cam.dist * 0.0012; V.cam.alvo[0] -= (Math.cos(V.cam.az) * dx_ + Math.sin(V.cam.az) * Math.sin(V.cam.el) * dy) * k; V.cam.alvo[2] -= (-Math.sin(V.cam.az) * dx_ + Math.cos(V.cam.az) * Math.sin(V.cam.el) * dy) * k; }
      else { V.cam.az -= dx_ * 0.006; V.cam.el = clamp(V.cam.el + dy * 0.006, 0.08, 1.52); }
      if (!V.rodando) V.desenhar(0);
    });
    cv.addEventListener("wheel", function (e) { e.preventDefault(); V.cam.dist = clamp(V.cam.dist * (e.deltaY > 0 ? 1.1 : 0.9), V.ext * 0.05, V.ext * 6); if (!V.rodando) V.desenhar(0); }, { passive: false });
    cv.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    return V;
  }

  /* ---------------------------------------------------------- planta 2D: mapas de máximos sobre o relevo sombreado */
  var RAMPAS = {
    lamina: [[0, [235, 245, 252]], [0.25, [150, 200, 232]], [0.55, [58, 130, 200]], [1, [8, 48, 107]]],
    velocidade: [[0, [255, 255, 217]], [0.35, [127, 205, 187]], [0.65, [44, 127, 184]], [1, [37, 52, 148]]],
    risco: [[0, [255, 245, 200]], [0.35, [253, 174, 97]], [0.7, [215, 48, 39]], [1, [74, 0, 70]]],
    acumulo: [[0, [253, 230, 138]], [0.5, [245, 158, 11]], [1, [120, 53, 15]]],   /* INF-H3: acúmulo e massa lavada (amarelo a marrom) */
    erosao: [[0, [254, 226, 226]], [0.4, [248, 113, 113]], [0.75, [185, 28, 28]], [1, [69, 10, 10]]]   /* INF-H3: erosão e fator LS (rosa a vinho) */
  };
  /* classes de perigo H1..H6 em faixas (verde claro até roxo escuro); índice = classe - 1 */
  var PALETA_CLASSES = [[186, 228, 179], [255, 237, 120], [253, 174, 97], [244, 109, 67], [215, 48, 39], [90, 0, 90]];
  function corRampa(r, k) {
    k = clamp(k, 0, 1);
    for (var i = 1; i < r.length; i++) if (k <= r[i][0]) { var a = r[i - 1], b = r[i], t = (k - a[0]) / (b[0] - a[0]); return [a[1][0] + (b[1][0] - a[1][0]) * t, a[1][1] + (b[1][1] - a[1][1]) * t, a[1][2] + (b[1][2] - a[1][2]) * t]; }
    return r[r.length - 1][1];
  }
  /* campo: Float32Array nx*nz; opts { rampa:"lamina|velocidade|risco", max, limiar } -> { max, rampa, faixas:[{v, cor}] } */
  function mapa(canvas, g, campo, opts) {
    opts = opts || {}; var nx = g.nx, nz = g.nz, N = nx * nz, c, i, j, mx = opts.max;
    if (!(mx > 0)) { mx = 0; for (c = 0; c < N; c++) if (g.ativo[c] && campo[c] > mx) mx = campo[c]; if (!(mx > 0)) mx = 1; }
    var R = RAMPAS[opts.rampa || "lamina"], lim = opts.limiar == null ? mx * 0.002 : opts.limiar;
    var W = canvas.clientWidth || 800, Hh = canvas.clientHeight || 500, dpr = Math.min(global.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(Hh * dpr);
    var ctx = canvas.getContext("2d"), off = global.document.createElement("canvas"); off.width = nx; off.height = nz;
    var oc = off.getContext("2d"), im = oc.createImageData(nx, nz);
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      c = j * nx + i; var q = c * 4;
      if (!g.ativo[c]) { im.data[q + 3] = 0; continue; }
      var zl = g.ativo[c - (i > 0 ? 1 : 0)] ? g.zb[c - (i > 0 ? 1 : 0)] : g.zb[c], zr = g.ativo[c + (i < nx - 1 ? 1 : 0)] ? g.zb[c + (i < nx - 1 ? 1 : 0)] : g.zb[c];
      var zu = j > 0 && g.ativo[c - nx] ? g.zb[c - nx] : g.zb[c], zd = j < nz - 1 && g.ativo[c + nx] ? g.zb[c + nx] : g.zb[c];
      var sx = (zl - zr) / (2 * g.dx), sz = (zu - zd) / (2 * g.dx), sh = clamp(0.62 + (-0.45 * sx * 1.0 + 0.55 * sz * 1.0) * 1.6, 0.35, 1.0), base = 214 * sh + 20;
      var col = [base, base * 0.99, base * 0.95];
      if (opts.classes) { var kc = opts.classes[c]; if (kc > 0) { var pc = PALETA_CLASSES[Math.min(kc, 6) - 1]; col = [col[0] * 0.15 + pc[0] * 0.85, col[1] * 0.15 + pc[1] * 0.85, col[2] * 0.15 + pc[2] * 0.85]; } }
      else if (campo[c] > lim) { var k = corRampa(R, campo[c] / mx), a = 0.88; col = [col[0] * (1 - a) + k[0] * a, col[1] * (1 - a) + k[1] * a, col[2] * (1 - a) + k[2] * a]; }
      im.data[q] = col[0]; im.data[q + 1] = col[1]; im.data[q + 2] = col[2]; im.data[q + 3] = 255;
    }
    oc.putImageData(im, 0, 0);
    ctx.fillStyle = "#f4f6f3"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    var esc = Math.min(canvas.width / nx, (canvas.height - 44 * dpr) / nz) * 0.97, w = nx * esc, h = nz * esc, ox = (canvas.width - w) / 2, oy = (canvas.height - 40 * dpr - h) / 2;
    ctx.imageSmoothingEnabled = esc < 3; ctx.drawImage(off, ox, oy, w, h);
    ctx.strokeStyle = "#7d8f7c"; ctx.lineWidth = 1; ctx.strokeRect(ox, oy, w, h);
    ctx.fillStyle = "#2b3d2a"; ctx.font = (11 * dpr) + "px sans-serif";
    var lm = nice(nx * g.dx / 5), lpx = lm / g.dx * esc; ctx.beginPath(); ctx.moveTo(ox, oy + h + 14 * dpr); ctx.lineTo(ox + lpx, oy + h + 14 * dpr); ctx.lineWidth = 2 * dpr; ctx.stroke();
    ctx.fillText(lm + " m   (x para a direita, z para baixo)", ox + lpx + 8 * dpr, oy + h + 18 * dpr);
    var faixas = []; for (i = 0; i <= 5; i++) { var v = mx * i / 5; faixas.push({ v: v, cor: corRampa(R, i / 5) }); }
    return { max: mx, faixas: faixas };
  }
  /* legenda das classes: cor, nome, descrição, área; `fonte` aparece embaixo (documento, edição, tabela, página) */
  function legendaClassesHtml(classes, areas, fonte) {
    var h = "<div class='ia-leg'><b>Perigo da lâmina e da velocidade (classes H1 a H6)</b>";
    classes.forEach(function (c, i) { var cor = PALETA_CLASSES[i]; h += "<div title='" + String(c.descricao).replace(/'/g, "") + "' style='display:flex;gap:6px;align-items:center;margin:2px 0;font-size:11px'><i style='flex:none;width:14px;height:14px;border-radius:3px;border:1px solid rgba(0,0,0,.25);background:rgb(" + cor.join(",") + ")'></i><span><b>" + c.classe + "</b> " + (c.curta || c.descricao) + (areas && areas[i] != null ? " · " + (Math.round(areas[i] * 10) / 10).toString().replace(".", ",") + " m²" : "") + "</span></div>"; });
    return h + "<small>Fonte: " + fonte + ". Cada célula leva a pior classe que atingiu na chuva.</small></div>";
  }
  function nice(v) { var e = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), m = v / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; }
  function legendaHtml(L, rot, unid, casas) {
    var h = "<div class='ia-leg'><b>" + rot + "</b><div class='ia-rampa' style='background:linear-gradient(90deg," + L.faixas.map(function (f) { return "rgb(" + f.cor.map(Math.round).join(",") + ")"; }).join(",") + ")'></div><div class='ia-rampa-n'>";
    L.faixas.forEach(function (f) { h += "<span>" + f.v.toFixed(casas).replace(".", ",") + "</span>"; });
    return h + "</div><small>" + unid + "</small></div>";
  }

  var API = { criar: criar, mapa: mapa, legendaHtml: legendaHtml, mapaNormais: mapaNormais, legendaClassesHtml: legendaClassesHtml, PALETA_CLASSES: PALETA_CLASSES, RAMPAS: RAMPAS, LIM: LIM };
  global.InfAguaViz = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
