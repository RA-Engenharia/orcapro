/*RA:9cf33785219f1bb439bac4e06d6e7213:0826b1e9d592ead5d704d3b83e4c246e*/
(function (a) {
"use strict";
var b = a.BimPessoa, c = a.BimPessoaRota, d = a.BimPessoa3D, e = a.BimPessoaAcoes, f = a.BimPessoaFoto, g = Math.PI / 180;
var h = { E: [[3.9, 3.4], [0.2, 2.6]], D: [[2.2, 3.6], [0.1, 2.4]] };
function i(q, r, s) { return q < r ? r : q > s ? s : q; }
function j(q) { while (q > Math.PI) q -= 2 * Math.PI; while (q < -Math.PI) q += 2 * Math.PI; return q; }
function k(q) {
this.amb = q; this.t = 0; this.vel = 1; this.fechar = true; this.pausa = false; this.sexo = "f"; this.look = null; this.cam = "segue"; this.pessoas = {}; this.ps = null; this.p = null; this.mis = 1; this.aviso = function () {};
this.c = { a: 0, d: 2.9, alt: 1.62, ua: 0, ud: 1, up: 0, pronto: false, y: 1.3 };
}
k.prototype.carrega = function (q, r) {
var s = this; function t(u) { if (s.p && s.p !== u) s.p.grupo.visible = false; s.p = u; s.sexo = u.d.sexo; s.look = q; u.grupo.visible = s.cam !== "olhos"; u.B = null; s.mis = 1; if (s.ps) { s.ps.b = u.b; s.ps.fecha(); s.ps.dur = s.ps.t; } else { s._novo(s.amb.inicio); s.ps.espera(0.1).fecha(); } s.p.aplica(s.ps.pose(s.t)); r && r(null); }
if (this.pessoas[q]) return t(this.pessoas[q]); d.carrega(this.amb.THREE, this.amb.base, q, function (u, v) { if (u) return r && r(u); s.pessoas[q] = v; s.amb.cena.add(v.grupo); t(v); });
};
k.prototype.estado = function () { var q = this.ps.ult || this.ps.q(this.t); return { x: q.raiz[0], z: q.raiz[2], g: q.g }; };
k.prototype._novo = function (q) { var r = this.ps ? this.ps.aberturas(this.t) : {}, s = this.amb.casa; Object.keys(r).forEach(function (t) { s.ab[t] = r[t]; }); q.y = this.amb.piso || 0; this.trocas = []; this.eventos = []; this.cels = []; q.velocidade = this.vel; this.ps = new b.Passeio(this.p.b, q); this.t = 0; this.feito = false; };
k.prototype.comeca = function (q) {
if (!this.ps) return false; var r = this.ps.noBanho(this.t), s = r && this.ps.agua && this.t >= this.ps.dur - 0.01, t = this.ps.naEscada(this.t) || (r && !s); if (t) { this.pend = q; this.pausa = false; return true; } if (this.amb.antes) this.amb.antes();
var u = this.ps.sentado && this.t >= this.ps.dur - 0.01, v = this.t < this.ps.dur - 0.05;
if (u) { this.ps.t = Math.max(this.ps.t, this.t); this.ps.levanta(); } else if (s) { this.ps.t = Math.max(this.ps.t, this.t); this.ps.saiAgua(); } else { this.p.guarda(); this._novo(this.estado()); this.mis = v ? 0 : 1; }
this.trocas = []; this.eventos = []; this.cels = []; this.pend = null; this.pausa = false; this.feito = false; var w = q(this.ps, this.amb.casa); this.ps.espera(0.2).fecha(); if (w === false) this.aviso("Não há caminho livre até aí. Escolha outro ponto do piso."); return w !== false;
};
k.prototype.op = function () { return { fechar: this.fechar }; };
k.prototype.vaiPara = function (q, r) { var s = this; return this.comeca(function (t, u) { return u.vai(t, q, r, s.op()); }); };
k.prototype.senta = function (q) { var r = this; return this.comeca(function (s, t) { return t.senta(s, q, r.op()); }); };
k.prototype._piso = function (q, r, s, t) {
var u = this, v = this.amb.pelaEscada && this.amb.pelaEscada(s); if (!v) return false; if (!r.vai(q, v.de[0], v.de[1], u.op())) return false; r._ate(q, v.de[0], v.de[1], u.op()); q.gira(Math.atan2(v.marcas[1].x - q.x, v.marcas[1].z - q.z) / g);
var w = q.t; q.marca("escada", v.nome); q.escada(v.marcas, v.fim, v.cor); u.trocas.push({ t: (w + q.t) / 2, env: v.env }); return t ? t(q, v.env.casa, v.env) !== false : true;
};
k.prototype.vaiPiso = function (q, r) { var s = this; return this.comeca(function (t, u) { return s._piso(t, u, q, r); }); };
k.prototype.nada = function () { var q = this, r = this.amb.piscina; return this.comeca(function (s, t) { return e.banho(t, s, r, q.op()); }); };
k.prototype.fotos = function (q, r, s, t, u) {
var v = this, w = f.angulos({ g: t.casa.g, gc: t.gradeCam, pts: s.pts, al: t.al, temas: t.temas, max: u || 3 }), x = 0, y = q.y; if (!w.length) return this.noLugar(q, r, s);
var z = [q.x, q.z], A = []; while (w.length) { w.sort(function (C, D) { return Math.abs(C.x - z[0]) + Math.abs(C.z - z[1]) - Math.abs(D.x - z[0]) - Math.abs(D.z - z[1]); }); var B = w.shift(); A.push(B); z = [B.x, B.z]; }
A.forEach(function (C) {
if (!r.vai(q, C.x, C.z, v.op())) return; r._ate(q, C.x, C.z, v.op()); q.gira(C.g); if (!x) q.marca("lugar", s.nome); x++; var D = q.t, E = f.camera(q.x, q.z, C.g, y); q.olha(q.x + Math.sin(C.g * g) * 3, q.z + Math.cos(C.g * g) * 3, 3, 1.35); q.gesto("foto", 3.4, { de: 1.6, ent: 0.6, sai: 0.6 }); q.marca("foto", s.nome); v.cels.push({ t0: D, t1: D + 3.4, g: C.g, cam: E }); v.eventos.push({ t: D + 1.9, fn: function () { v.aoClique && v.aoClique(E, s.nome); } }); q.espera(3.5);
}); return x > 0;
};
k.prototype.fotografa = function (q, r) { var s = this, t = this.amb; if (r === undefined || Math.abs(r - (t.piso || 0)) < 0.05) return this.comeca(function (u, v) { return s.fotos(u, v, q, t); }); return this.vaiPiso(r, function (u, v, w) { return s.fotos(u, v, q, w); }); };
k.prototype._celular = function () {
var q = this, r = this.cels.filter(function (w) { return q.t > w.t0 + 0.35 && q.t < w.t1 - 0.2; })[0], s = this.p.b; if (!r || !s.L) { if (this.ap) this.ap.grupo.visible = false; return; } if (!this.ap) { this.ap = f.aparelho(this.amb.THREE); this.amb.cena.add(this.ap.grupo); }
if (this.ap.k !== r) { this.ap.k = r; try { this.ap.tela(this.amb.foto.rapida(r.cam, 320, 240)); } catch (w) { this.ap.tela(null); } }
var t = s.W[s.ix.Bip01_L_Finger1], u = s.W[s.ix.Bip01_R_Finger1], v = r.g * g; this.ap.grupo.visible = true; this.ap.grupo.position.set((t[0] + u[0]) / 2 + Math.sin(v) * 0.012, (t[1] + u[1]) / 2 + 0.028, (t[2] + u[2]) / 2 + Math.cos(v) * 0.012); this.ap.grupo.rotation.set(0.12, v, 0, "YXZ");
};
k.prototype.noLugar = function (q, r, s) { if (!r.vai(q, s.x, s.z, this.op())) return false; if (s.olha) { var t = Math.atan2(s.olha[0] - q.x, s.olha[1] - q.z) / g; if (Math.abs(b.volta180(t - q.g)) > 40) q.gira(t); } q.marca("lugar", s.nome); return true; };
k.prototype.faz = function (q) { var r = this; return this.comeca(function (s, t) { var u = e.faz(t, s, q, r.op()); if (u) (q.par || []).forEach(function (v) { e.faz(t, s, v, r.op()); }); return u; }); };
k.prototype.visita = function () {
var q = this, r = this.amb, s = 0, t = 0, u = r.lugares.filter(function (v) { return !/lavanderia|dep[oó]sito|garagem|lavabo|closet|circula|despensa|t[eé]cnic|shaft|serviço/i.test(v.nome); }); if (u.length < 2) u = r.lugares; return this.comeca(function (v, w) {
u.forEach(function (x) {
if (x.fora) return; if (!w.vai(v, x.x, x.z, q.op())) return; s++; v.marca("lugar", x.nome); var y = x.olha || [x.x + Math.sin(v.g * g) * 3, x.z + Math.cos(v.g * g) * 3], z = Math.atan2(y[0] - v.x, y[1] - v.z) / g; if (Math.abs(b.volta180(z - v.g)) > 40) v.gira(z + (t % 2 ? 22 : -22));
v.olha(y[0], y[1], 2.6); var A = b.volta180(z - v.g) > 0 ? "E" : "D", B = h[A][t % 2]; v.gesto("mostra" + A, B[1], { de: B[0] }); v.espera(B[1] + 0.1); t++;
});
if (r.assentos[0] && w.senta(v, r.assentos[0], q.op())) { v.marca("lugar", r.assentos[0].nome); s++; } return s > 0;
});
};
k.prototype.lugar = function () { var q = ""; for (var r = 0; r < this.ps.marcas.length; r++) { var s = this.ps.marcas[r]; if (s.t > this.t) break; if (s.nome === "lugar") q = this.t - s.t < 3.4 || r === this.ps.marcas.length - 1 ? s.dados : ""; } return q; };
k.prototype.quadro = function (q) {
if (!this.ps || !this.p) return; if (!this.pausa) this.t += q; while (this.trocas && this.trocas.length && this.t >= this.trocas[0].t) this.amb.poeEnv(this.trocas.shift().env); if (this.pend && !this.ps.naEscada(this.t) && (!this.ps.noBanho(this.t) || (this.ps.agua && this.t >= this.ps.dur))) { var r = this.pend; this.pend = null; this.comeca(r); this.aoPend && this.aoPend(); } if (this.mis < 1) this.mis = Math.min(1, this.mis + q / 0.45);
this.p.aplica(this.ps.pose(this.t), b.suave(this.mis), this.pausa ? 0 : q); var s = this.ps.aberturas(this.t), t = this; Object.keys(s).forEach(function (u) { t.amb.abre(u, s[u]); }); this.abAgora = s; if (f) this._celular(); this.camera(q); while (this.eventos.length && this.t >= this.eventos[0].t) this.eventos.shift().fn();
if (!this.feito && this.t >= this.ps.dur) { this.feito = true; this.aoFim && this.aoFim(); }
};
k.prototype.livre = function (q, r, s, t, u) {
var v = this.amb.gradeCam, w = Math.sin(s), x = Math.cos(s), y = this.amb.casa.portas, z = u || this.abAgora || {}, A = this.amb.casa.ab, B = t, C, D;
for (C = 0; C < y.length; C++) { var E = y[C], F = z[E.id] === undefined ? A[E.id] || 0 : z[E.id]; if (E.folha && E.tipo === "giro") {
var G = E.folha(F), H = G[2] - G[0], I = G[3] - G[1], J = w * I - x * H; if (Math.abs(J) < 1e-4) continue; var K = ((G[0] - q) * I - (G[1] - r) * H) / J, L = ((G[0] - q) * x - (G[1] - r) * w) / J; if (K > 0 && K < B && L > -0.06 && L < 1.06) B = Math.max(0, K - 0.14); continue; }
if (F > 0.55) continue; var M = (q - E.c[0]) * E.n[0] + (r - E.c[1]) * E.n[1], N = w * E.n[0] + x * E.n[1]; if (Math.abs(N) < 1e-3) continue; D = -M / N; if (D < 0 || D > B) continue; var O = (q + w * D - E.c[0]) * E.u[0] + (r + x * D - E.c[1]) * E.u[1]; if (Math.abs(O) < E.larg / 2 + 0.05) B = Math.max(0, D - 0.12); }
for (D = 0.15; D < B; D += 0.05) { var P = v.i(q + w * D, r + x * D); if (P < 0) continue; if (v.obs[P]) return Math.max(0.1, D - 0.16); } return B;
};
k.prototype.camera = function (q) {
var r = this.amb, s = this.c, t = this.ps.ult, u = r.camera, v = r.THREE, w = t.base === undefined || this.ps.noBanho(this.t) ? r.piso || 0 : t.base, x = t.raiz[0], y = t.raiz[2], z = t.g * g + (t.st && t.st.s > 0.3 ? Math.PI * 0.8 : 0) , A; if (this.cam === "livre") { s.pronto = false; return; }
if (this.cam === "olhos") {
var B = this.p.b.leva("cabeca", this.p.b.J.cabeca), C = (t.g + t.cabeca.g) * g + s.ua, D = -0.06 - s.up; if (!s.ol) s.ol = { a: C, y: B[1] }; s.ol.a += j(C - s.ol.a) * (1 - Math.exp(-q * 5)); s.ol.y += (B[1] - s.ol.y) * (1 - Math.exp(-q * 8));
u.position.set(B[0] + Math.sin(s.ol.a) * 0.13, s.ol.y + 0.1, B[2] + Math.cos(s.ol.a) * 0.13); u.lookAt(u.position.x + Math.sin(s.ol.a), u.position.y + D, u.position.z + Math.cos(s.ol.a)); if (r.controles) r.controles.target.set(u.position.x + Math.sin(s.ol.a), u.position.y + D, u.position.z + Math.cos(s.ol.a)); this.p.grupo.visible = false; return;
}
this.p.grupo.visible = true; s.ol = null;
if (t.esc || s.w > 0.01) {
var E = t.esc ? 1 : 0; s.w = (s.w || 0) + (E - (s.w || 0)) * (1 - Math.exp(-q * 2.6)); if (t.esc) { var F = this.t, G, H = 0, I = this.ps, J = t.raiz; while (F > 0.05 && H < 2.1 * s.ud && this.t - F < 6) { F -= 0.1; G = I.trilha(Math.max(0, F)); H = Math.sqrt((G[0] - x) * (G[0] - x) + (G[2] - y) * (G[2] - y)); J = G; } s.tr = [J[0], (J[1] === undefined ? w : J[1]) + 1.72, J[2]]; }
} else s.w = 0; var K = this.t, L = this.cels.some(function (oa) { return K > oa.t0 - 0.9 && K < oa.t1 - 0.2; }), M = (L ? 2.1 : 2.9) * s.ud, N = null, O = -1e9, P = 0, Q = -1e9, R = 0, S = s.pronto ? s.a : z + Math.PI - 0.4, T = s.lado || 1;
var U = Math.min(this.ps.dur, this.t + 0.7), V = this.ps.trilha(U), W = this.ps.aberturas(U), X = this; function Y(oa) { return Math.min(X.livre(x, y, oa, M), X.livre(V[0], V[2], oa, M, W)); }
for (A = 0; A < 36; A++) { var Z = S + (A - 18) / 36 * 2 * Math.PI, _ = Math.min(M, this.livre(x, y, Z, M)), $ = z + Math.PI + s.ua, aa = Math.min(Math.abs(j(Z - $ - 0.42)), Math.abs(j(Z - $ + 0.42)) + 0.05); if (L) aa = Math.abs(Math.abs(j(Z - z)) - 1.15) * 1.6; var ba = _ * 1.15 - aa * 0.55 - Math.abs(j(Z - S)) * 0.5 - (_ < 1.1 ? (1.1 - _) * 2.2 : 0); if (ba > O) { O = ba; N = Z; } var ca = Math.min(_, Y(Z)), da = Math.min(ca, 2.2) * 2 - aa * 0.5; if (da > Q) { Q = da; P = Z; R = ca; } } void T;
if (!s.pronto) { s.a = N; s.d = this.livre(x, y, N, M); s.pronto = true; s.x = x; s.z = y; s.v = 0; }
s.tc = (s.tc || 0) + q; var ea = Y(s.a); s.ap = ea < 1.05 ? (s.ap || 0) + q : 0; if (s.ap > 0.12 && s.tc > (ea < 0.6 ? 0.6 : 1.6) && R > ea + 0.55 && !t.esc) { s.a = N = P; s.d = R; s.v = 0; s.x = x; s.z = y; s.tc = 0; s.ap = 0; s.alt = i(1.62 + s.up * 1.1 + i((1.5 - R) / 1.1, 0, 1) * 0.42, 0.5, r.teto || 2.45); }
var fa = j(N - s.a), ga = i(fa * 2.4, -1.9, 1.9); s.v += (ga - s.v) * (1 - Math.exp(-q * 4)); s.a += s.v * q; s.x += (x - s.x) * (1 - Math.exp(-q * 7)); s.z += (y - s.z) * (1 - Math.exp(-q * 7));
var ha = this.livre(s.x, s.z, s.a, M); ha = Math.min(ha, this.livre(s.x, s.z, s.a + 0.09, M) + 0.1, this.livre(s.x, s.z, s.a - 0.09, M) + 0.1); s.d += (ha - s.d) * (1 - Math.exp(-q * (ha < s.d ? 14 : 2.2)));
var ia = i((1.5 - s.d) / 1.1, 0, 1), ja = (t.raiz[1] - w) * 0.72 + 0.56, ka = i(1.62 + s.up * 1.1 + ia * 0.42, 0.5, r.teto || 2.45); s.y += (ja - s.y) * (1 - Math.exp(-q * 4)); s.alt += (ka - s.alt) * (1 - Math.exp(-q * 5));
s.base = s.base === undefined || Math.abs(s.base - w) > 1.2 ? w : s.base + (w - s.base) * (1 - Math.exp(-q * 6)); w = s.base; var la = s.x + Math.sin(s.a) * s.d, ma = w + s.alt, na = s.z + Math.cos(s.a) * s.d, fa = s.w || 0; fa = fa * fa * (3 - 2 * fa); if (fa > 0 && s.tr) { if (!s.rt || s.w < 0.1) s.rt = s.tr.slice(); for (A = 0; A < 3; A++) s.rt[A] += (s.tr[A] - s.rt[A]) * (1 - Math.exp(-q * 5)); la += (s.rt[0] - la) * fa; ma += (s.rt[1] - ma) * fa; na += (s.rt[2] - na) * fa; }
u.position.set(la, ma, na); u.lookAt(s.x, w + s.y - ia * 0.1, s.z); void v; if (r.controles) { r.controles.target.set(s.x, w + s.y, s.z); }
};
var l = ".bpes{position:absolute;left:16px;top:16px;width:272px;max-height:calc(100% - 32px);overflow:auto;box-sizing:border-box;padding:16px;border-radius:14px;background:var(--bpes-fundo,#fffffff0);color:var(--bpes-texto,#1b2026);font:14px/1.4 var(--bpes-fonte,system-ui,sans-serif);box-shadow:0 8px 30px #0003;z-index:30}.bpes *{box-sizing:border-box}.bpes h2{margin:0;font-size:16px;line-height:1.25}.bpes-g{border-top:1px solid var(--bpes-linha,#c9d0d6)}.bpes-g:first-child{margin-top:12px}.bpes-g summary{padding:9px 2px;font-size:13px;font-weight:600;cursor:pointer;border-radius:6px}.bpes-g summary:focus-visible{outline:3px solid var(--bpes-acao,#0b6e5f);outline-offset:1px}.bpes-g .bpes-l{padding:0 0 12px}.bpes-l{display:flex;flex-wrap:wrap;gap:6px}.bpes button{font:inherit;font-size:13px;min-height:34px;padding:6px 11px;border:1px solid var(--bpes-linha,#c9d0d6);border-radius:9px;background:transparent;color:inherit;cursor:pointer}.bpes button:hover{border-color:var(--bpes-acao,#0b6e5f)}.bpes button:focus-visible{outline:3px solid var(--bpes-acao,#0b6e5f);outline-offset:2px}.bpes button[aria-pressed=true]{background:var(--bpes-acao,#0b6e5f);border-color:var(--bpes-acao,#0b6e5f);color:#fff}.bpes .bpes-p{width:100%;min-height:42px;font-size:15px;font-weight:600;background:var(--bpes-acao,#0b6e5f);border-color:transparent;color:#fff}.bpes .bpes-c{width:26px;min-height:26px;height:26px;padding:0;border-radius:50%;border:2px solid #0002}.bpes .bpes-c[aria-pressed=true]{outline:2px solid var(--bpes-acao,#0b6e5f);outline-offset:2px;background-color:var(--c)}.bpes-r{display:flex;align-items:center;gap:8px;margin-top:8px}.bpes-r input[type=range]{flex:1;accent-color:var(--bpes-acao,#0b6e5f)}.bpes-d{margin:6px 0 0;font-size:12.5px;color:var(--bpes-fraco,#5b6570)}.bpes-av{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);padding:10px 18px;border-radius:24px;background:#14181ce0;color:#fff;font:600 15px/1.3 var(--bpes-fonte,system-ui,sans-serif);opacity:0;transition:opacity .25s;pointer-events:none;z-index:31;text-align:center;max-width:80%}.bpes-av.v{opacity:1}.bpes-s{font:inherit;font-size:13px;min-height:34px;flex:1 1 130px;min-width:0;max-width:100%;padding:0 8px;border:1px solid var(--bpes-linha,#c9d0d6);border-radius:9px;background:var(--bpes-fundo,#fff);color:inherit}.bpes-abre{display:none}.bpes-topo{display:flex;align-items:center;justify-content:space-between;gap:8px}@media (max-width:720px){.bpes{left:8px;right:8px;top:auto;bottom:8px;width:auto;max-height:46%;padding:12px}.bpes.f .bpes-corpo{display:none}.bpes-abre{display:inline-block}.bpes-av{bottom:auto;top:16px}}@media (prefers-reduced-motion:reduce){.bpes-av{transition:none}}";
function m(q, r, s) { var t = document.createElement(q); if (r) t.className = r; if (s !== undefined) t.textContent = s; return t; }
function n(q, r, s) { var t = m("button", s, q); t.type = "button"; t.addEventListener("click", r); return t; }
function o(q) {
if (!document.getElementById("bpes-css")) { var r = m("style"); r.id = "bpes-css"; r.textContent = l; document.head.appendChild(r); }
var s = new k(q), t = m("section", "bpes"), u = m("div", "bpes-corpo"), v = m("div", "bpes-av"), w = m("div", "bpes-topo"), x = 0; t.setAttribute("aria-label", "Pessoa no projeto"); v.setAttribute("role", "status"); w.appendChild(m("h2", "", "Pessoa no projeto")); var y = n("Opções", function () { var na = t.classList.toggle("f"); y.setAttribute("aria-expanded", na ? "false" : "true"); }, "bpes-abre"), z = m("div", "bpes-l"); z.appendChild(y); if (q.sai) z.appendChild(n("Sair", function () { q.sai(); })); w.appendChild(z); t.appendChild(w);
function A(na, oa) { v.textContent = na; v.classList.add("v"); x = performance.now() + (oa || 4) * 1000; } s.aviso = A;
function B(na, oa) { var pa = m("details", "bpes-g"), qa = m("div", "bpes-l"); pa.appendChild(m("summary", "", na)); pa.open = !!oa; pa.appendChild(qa); u.appendChild(pa); return qa; }
function C(na, oa) { Array.prototype.forEach.call(na.children, function (pa) { if (pa.dataset.v !== undefined) pa.setAttribute("aria-pressed", pa.dataset.v === oa ? "true" : "false"); }); }
var D = n("Começar a visita", function () { if (!s.ps) return; if (s.visitando && !s.feito) { s.pausa = !s.pausa; } else { s.visitando = s.visita(); } E(); }, "bpes-p"); D.style.marginTop = "12px"; D.disabled = true; t.appendChild(D); function E() { D.textContent = s.visitando && !s.feito ? (s.pausa ? "Continuar a visita" : "Pausar") : "Começar a visita"; } s.aoFim = function () { s.visitando = false; E(); };
var F = m("p", "bpes-d", "Ou clique no piso: a pessoa vai até lá e abre as portas do caminho. Clicar no sofá, na janela ou na torneira também funciona."); t.appendChild(F);
var G = null, H = q.pisos && q.pisos.length > 1; function I(na) { s.visitando = false; E(); return na; }
if (H) { G = B("Pavimento"); q.pisos.forEach(function (na) { var oa = n(na.nome, function () { if (Math.abs(na.y - q.piso) < 0.05) return; if (q.ligado(na.y)) { A("Indo pela escada até " + na.nome, 2.5); if (I(s.vaiPiso(na.y))) return; } q.trocaPiso(na); }); oa.dataset.v = String(na.y); G.appendChild(oa); }); }
var J = B("Levar até", true); function K() {
if (G) C(G, String(q.piso)); J.textContent = ""; q.assentos.forEach(function (na) { J.appendChild(n("Sentar: " + na.nome, function () { I(s.senta(na)); })); });
if (q.piscina) J.appendChild(n("Entrar na piscina", function () { var na = W.filter(function (oa) { return oa.sexo === s.sexo && /piscina/i.test(oa.roupa); })[0]; if (s.ps && s.ps.noBanho(s.t)) { A("Já está na piscina. Escolha outro lugar para sair.", 3); return; } if (na && s.look !== na.id) { A("Trocando para a roupa de piscina…", 3); X(na.id, function () { I(s.nada()); }); } else I(s.nada()); }));
q.lugares.forEach(function (na) { J.appendChild(n(na.nome, function () { I(s.comeca(function (oa, pa) { return s.noLugar(oa, pa, na); })); })); });
if (H) q.pisos.forEach(function (na) { if (Math.abs(na.y - q.piso) < 0.05 || !q.ligado(na.y)) return; var oa = q.outro(na.y); if (oa) oa.assentos.forEach(function (pa) { J.appendChild(n("Sentar: " + pa.nome + " (" + na.nome + ")", function () { I(s.vaiPiso(na.y, function (qa, ra) { return ra.senta(qa, pa, s.op()); })); })); }); if (oa) oa.lugares.forEach(function (pa) { J.appendChild(n(pa.nome + " (" + na.nome + ")", function () { I(s.vaiPiso(na.y, function (qa, ra) { return s.noLugar(qa, ra, pa); })); })); }); });
} K(); s.refazListas = function () { K(); N(); T(); };
var L = null, M = B("Abrir e fechar"); L = M.parentNode; function N() { var na = q.acoes || []; M.textContent = ""; L.hidden = !na.length; na.forEach(function (oa) { var pa = n("", function () { s.visitando = false; s.faz(oa); O(); E(); }); pa._a = oa; M.appendChild(pa); }); O(); }
function O() { var na = q.casa; Array.prototype.forEach.call(M.children, function (oa) { var pa = ((na.ab[oa._a.id] === undefined ? oa._a.ini || 0 : na.ab[oa._a.id]) > 0.1 ? "Fechar " : "Abrir ") + oa._a.nome; if (oa.textContent !== pa) oa.textContent = pa; }); } N(); s.acTx = O;
var P = null, Q = null; if (f && q.foto) {
var R = B("Celular na mão"); Q = m("select", "bpes-s"); Q.setAttribute("aria-label", "Ambiente para fotografar"); R.appendChild(Q); R.appendChild(n("Tirar fotos", function () { var na = S[+Q.value]; if (!na) return; if (P) P.cx.hidden = !P.fotos.length; function oa() { I(s.fotografa(na.l, na.y)); } if (!q.foto.aquece) return oa(); var pa = this; if (pa.disabled) return; pa.disabled = true; A("Preparando a câmera do celular…", 90); function qa() { pa.disabled = false; if (q.foto) oa(); } q.foto.aquece(f.camera(na.l.x, na.l.z, 0, na.y)).then(qa, qa); }));
s.aoClique = function (na, oa) { if (!P) { P = s.cel = new f.Celular(q); } P.tira(na, oa); };
} var S = []; function T() { if (!Q) return; var na = Q.options[Q.selectedIndex], oa = na && na.textContent; S = []; Q.textContent = ""; function pa(qa, ra, sa) { if (!qa.pts) return; var ta = m("option", "", qa.nome + (sa ? " (" + sa + ")" : "")); ta.value = S.length; S.push({ l: qa, y: ra }); Q.appendChild(ta); if (ta.textContent === oa) ta.selected = true; } q.lugares.forEach(function (qa) { pa(qa, q.piso); }); if (H) q.pisos.forEach(function (qa) { if (Math.abs(qa.y - q.piso) < 0.05 || !q.ligado(qa.y)) return; var ra = q.outro(qa.y); if (ra) ra.lugares.forEach(function (sa) { pa(sa, qa.y, qa.nome); }); }); } T();
var U = B("Pessoa"), V = B("Roupa");
var W = []; function X(na, oa) { A("Carregando…", 20); s.carrega(na, function (pa) { if (pa) { A("Não consegui carregar a pessoa. Confira a conexão e toque de novo."); return; } if (v.textContent === "Carregando…") x = 1; D.disabled = false; C(U, s.sexo); Y(); q.pronto && q.pronto(s); oa && oa(); }); }
[["f", "Mulher"], ["m", "Homem"]].forEach(function (na) { var oa = n(na[1], function () { if (s.sexo === na[0] && s.p) return; var pa = W.filter(function (qa) { return qa.sexo === na[0]; })[0]; if (pa) X(pa.id); }); oa.dataset.v = na[0]; U.appendChild(oa); });
function Y() { V.textContent = ""; W.filter(function (na) { return na.sexo === s.sexo; }).forEach(function (na) { var oa = n(na.roupa, function () { X(na.id); }); oa.dataset.v = na.id; V.appendChild(oa); }); C(V, s.look); }
var Z = B("Câmera"); [["segue", "Acompanhar"], ["olhos", "Pelos olhos da pessoa"], ["livre", "Livre"]].forEach(function (na) { var oa = n(na[1], function () { s.cam = na[0]; s.c.ua = s.c.up = 0; if (s.p) s.p.grupo.visible = true; if (q.controles) q.controles.enabled = na[0] === "livre"; if (q.aoCamera) q.aoCamera(na[0]); C(Z, na[0]); }); oa.dataset.v = na[0]; Z.appendChild(oa); }); C(Z, "segue"); if (q.controles) q.controles.enabled = false;
var _ = B("Portas"); [["s", "Fecha ao passar"], ["n", "Deixa aberta"]].forEach(function (na) { var oa = n(na[1], function () { s.fechar = na[0] === "s"; C(_, na[0]); }); oa.dataset.v = na[0]; _.appendChild(oa); }); C(_, "s");
if (q.passeio) {
var $ = B("Twinmotion"), aa = n("Levar a visita", function () {
if (!s.p || aa.disabled) return; s.visitando = s.visita(); E(); if (!s.visitando) return A("Não montei a visita neste pavimento. Escolha outro.", 4); s.pausa = true; aa.disabled = true; A("Gravando a visita; leva alguns segundos…", 30);
function na(pa, qa) { s.pausa = false; aa.disabled = false; E(); A(pa, qa); } function oa(pa, qa) { var ra = m("a"), sa = URL.createObjectURL(new Blob([pa], { type: "model/gltf-binary" })); ra.href = sa; ra.download = qa; document.body.appendChild(ra); ra.click(); ra.remove(); setTimeout(function () { URL.revokeObjectURL(sa); }, 20000); }
setTimeout(function () { q.passeio(s.p, s.ps).then(function (pa) {
var qa = a.BimPessoaTwin, ra = qa.vivo(a.BimTwinmotion); if (ra) return ra.passeio({ pessoa: pa.pessoa, portas: pa.portas, ids: qa.usadas(s.ps) }).then(function (sa) { s.pausa = false; aa.disabled = false; E(); if (sa) ca = true; ea(); });
oa(pa.pessoa, "passeio-pessoa.glb"); if (pa.portas) setTimeout(function () { oa(pa.portas, "passeio-portas.glb"); }, 600); na(pa.portas ? "Dois arquivos salvos: a pessoa e as " + pa.folhas + " folhas de porta que ela abre." + (pa.lisas ? " As portas foram sem a textura: para levar, ligue o estilo Realista e salve de novo." : "") : "Arquivo da pessoa salvo. Não achei porta que se abra para levar junto.", 6); })["catch"](function (pa) { if (a.console) console.error("pessoa: passeio em arquivo", pa); na("Não consegui gravar a visita: " + (pa && pa.message || pa), 7); }); }, 60);
}); var ba = n("Tirar de lá", function () { var na = a.BimPessoaTwin.vivo(a.BimTwinmotion); if (na && na.tirarPasseio) na.tirarPasseio(); ca = false; ba.hidden = true; da = performance.now() + 8000; }), ca = false, da = 0; ba.hidden = true; var ea = function () { ba.hidden = !a.BimPessoaTwin.tem(a.BimTwinmotion, ca); }; s.olhaTwin = function () { var na = performance.now(); if (na < da) return; da = na + 1000; ea(); };
$.appendChild(aa); $.appendChild(ba); $.appendChild(m("p", "bpes-d", "Com o Twinmotion ao vivo ligado, a visita vai direto. Sem ele, salva dois arquivos: importe os dois pela aba Animação, na posição original."));
}
var fa = B("Ritmo"); [["0.8", "Calmo"], ["1", "Normal"], ["1.25", "Rápido"]].forEach(function (na) { var oa = n(na[1], function () { s.vel = +na[0]; C(fa, na[0]); A("O ritmo vale a partir do próximo trajeto.", 2.5); }); oa.dataset.v = na[0]; fa.appendChild(oa); }); C(fa, "1");
t.appendChild(u); t.classList.add("f"); q.caixa.appendChild(t); q.caixa.appendChild(v);
var ga = q.tela, ha = null; function ia(na) { if (na.button) return; ha = { x: na.clientX, y: na.clientY, a: s.c.ua, p: s.c.up, m: 0 }; }
function ja(na) { if (!ha) return; var oa = na.clientX - ha.x, pa = na.clientY - ha.y; ha.m = Math.max(ha.m, Math.abs(oa) + Math.abs(pa)); if (ha.m < 6 || s.cam === "livre") return; var qa = ha.a - oa * 0.006, ra = qa - s.c.ua; s.c.ua = qa; if (s.cam === "segue") s.c.a += ra; s.c.up = i(ha.p + pa * 0.003, -0.9, 0.75); }
function ka(na) { var oa = ha; ha = null; if (!oa || oa.m >= 6 || !s.ps) return; var pa = q.aponta(na); if (!pa) return; s.visitando = false; var qa = (q.acoes || []).filter(function (sa) { var ta = sa.caixa; return ta && pa.x > ta[0] - 0.04 && pa.x < ta[3] + 0.04 && pa.y > ta[1] - 0.04 && pa.y < ta[4] + 0.04 && pa.z > ta[2] - 0.04 && pa.z < ta[5] + 0.04; })[0]; if (qa) { s.faz(qa); O(); E(); return; } var ra = q.assentos.filter(function (sa) { return sa.caixa && pa.x > sa.caixa[0] && pa.x < sa.caixa[2] && pa.z > sa.caixa[1] && pa.z < sa.caixa[3]; })[0]; if (ra) s.senta(ra); else s.vaiPara(pa.x, pa.z); E(); }
function la(na) { if (s.cam === "livre") return; na.preventDefault(); s.c.ud = i(s.c.ud * Math.exp(na.deltaY * 0.0011), 0.45, 1.9); }
ga.addEventListener("pointerdown", ia); a.addEventListener("pointermove", ja); a.addEventListener("pointerup", ka); ga.addEventListener("wheel", la, { passive: false });
var ma = ""; s.passo = function (na) { s.quadro(na); if (s.olhaTwin) s.olhaTwin(); var oa = s.ps ? s.lugar() : ""; if (oa !== ma) { ma = oa; if (oa) A(oa, 3); } if (x && performance.now() > x) { v.classList.remove("v"); x = 0; } };
s.fim = function () { if (P) P.solta(); if (s.ap) s.ap.solta(); ga.removeEventListener("pointerdown", ia); a.removeEventListener("pointermove", ja); a.removeEventListener("pointerup", ka); ga.removeEventListener("wheel", la); Object.keys(s.pessoas).forEach(function (na) { s.pessoas[na].solta(); }); if (t.parentNode) t.parentNode.removeChild(t); if (v.parentNode) v.parentNode.removeChild(v); if (q.controles) q.controles.enabled = true; };
d.lista(q.base).then(function (na) { W = na; X(q.pessoa || na[0].id); }, function () { A("Não consegui carregar a pessoa. Confira a conexão e abra de novo.", 9); }); return s;
}
var p = { Diretor: k, monta: o }; a.BimPessoaUI = p; if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
