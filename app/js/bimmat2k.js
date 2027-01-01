/*RA:86619369afc7c5aa7e54e1b195378953:0acdea5733f4cb3b3e61441137708a9f*/
export const TETO_MB = { leve: 0, alta: 320, ultra: 640 };
export const PASSOS_POM = { leve: 0, alta: 8, ultra: 12 };
export const POM_DIST = { d0: 3.5, d1: 9 };
export const AREA_MIN_M2 = 0.25;
const a = {
parede: { lum: 0.060, esc: 2.6, croma: 0.020, mist: 1, ao: 0.7 },
alvenaria: { lum: 0.090, esc: 1.8, croma: 0.030, mist: 0, ao: 1.0 },
pedra: { lum: 0.080, esc: 2.0, croma: 0.025, mist: 0, ao: 1.0 },
madeira: { lum: 0.035, esc: 1.4, croma: 0.012, mist: 0, ao: 0.8 },
cobertura: { lum: 0.070, esc: 2.2, croma: 0.025, mist: 0, ao: 1.0 },
piso: { lum: 0.020, esc: 3.0, croma: 0.008, mist: 0, ao: 0.7, aniso: 1 },
concreto: { lum: 0.070, esc: 3.0, croma: 0.015, mist: 1, ao: 0.8 },
externo: { lum: 0.090, esc: 3.5, croma: 0.030, mist: 0, ao: 0.9, aniso: 1 },
metal: { lum: 0.015, esc: 2.0, croma: 0.000, mist: 0, ao: 0.6 },
tecido: { lum: 0.030, esc: 1.5, croma: 0.010, mist: 0, ao: 0.6 },
plastico: { lum: 0.015, esc: 2.0, croma: 0.000, mist: 0, ao: 0.5 },
casca: { lum: 0.060, esc: 1.2, croma: 0.030, mist: 0, ao: 1.0 }
};
export const REJ_FACE = {
porcelanato_polido: { slug: 'porcelanato_acetinado_claro', forca: 0.45 },
porcelanato_acetinado: { slug: 'porcelanato_acetinado_claro', forca: 0.55 },
ceramica_piso: null,
azulejo: null
};
const b = {
reboco_rustico_offwhite: ['parede'], pintura_lisa: ['parede'],
tijolo_macico_colonial_palha: ['alvenaria', 0.010], tijolinho_laranja: ['alvenaria', 0.009],
bloco_ceramico_furado: ['alvenaria', 0.008], bloco_concreto: ['alvenaria', 0.007],
pedra_moledo_clara: ['pedra', 0.018], pedra_rachao: ['pedra', 0.030],
pedra_sao_tome: ['pedra', 0, { aniso: 1 }], granito_cinza: ['pedra', 0, { aniso: 1 }], marmore_branco: ['pedra', 0, { aniso: 1 }],
madeira_tabua_vertical_avela: ['madeira'], madeira_angelim_pedra: ['madeira'], pvc_amadeirado_caramelo: ['madeira'],
forro_madeira_lambri: ['madeira'], madeira_escura_imbuia: ['madeira'], madeira_clara_freijo: ['madeira'],
madeira_deck: ['madeira', 0, { aniso: 1 }], piso_laminado_claro: ['madeira', 0, { aniso: 1 }], taco_espinha: ['madeira', 0, { aniso: 1 }],
telha_shingle_marrom: ['cobertura', 0.012], telha_ceramica: ['cobertura', 0.030], telha_colonial: ['cobertura', 0.035],
telha_fibrocimento: ['cobertura'], telha_metalica: ['cobertura'],
porcelanato_acetinado_claro: ['piso'], porcelanato_antiderrapante_externo: ['piso'], azulejo_porcelanato_bwc: ['piso'],
porcelanato_branco_60: ['piso'], porcelanato_grafite: ['piso'], pastilha_vidro: ['piso'], ladrilho_hidraulico: ['piso'],
concreto_natural_greige: ['concreto'], concreto_aparente_formas: ['concreto', 0, { mist: 0 }], concreto_liso_claro: ['concreto', 0, { mist: 0 }],
cimento_queimado: ['concreto', 0, { aniso: 1 }],
piso_tijolo_macico: ['externo', 0.009], piso_permeavel: ['externo', 0.010], cascalho: ['externo', 0.025],
grama: ['externo'], terra: ['externo', 0, { mist: 0 }], areia: ['externo', 0, { mist: 1 }], asfalto: ['externo', 0, { mist: 1 }],
asfalto_cbuq: ['externo', 0, { mist: 1 }],
metal_preto_fosco: ['metal'], aluminio_escovado: ['metal', 0, { aniEsp: 0.6 }],
tecido_estofado: ['tecido'], couro_claro: ['tecido'], aco_pintado_liso: ['metal'], aco_galvanizado: ['metal', 0, { aniEsp: 0.3 }], inox_escovado: ['metal', 0, { aniEsp: 0.6 }],
plastico_liso_branco: ['plastico'], borracha_preta: ['plastico'], louca_porcelana: ['plastico'], casca_arvore: ['casca', 0.020]
};
export function perfilDe(f) {
const g = b[f]; if (!g) return null;
const h = a[g[0]];
return Object.assign({ slug:f, cat: g[0], prof: g[1] || 0 }, h, g[2] || {}, { aniso: (g[2] && g[2].aniso != null ? g[2].aniso : h.aniso) ? 1 : 0 });
}
export function slugsDoPerfil() { return Object.keys(b); }
export function bytesTextura(f, g) { return Math.round(f * g * 4 * 4 / 3); }
export const DEGRAUS = ['2k', 'med', 'peq'];
export function bytesDegrau(f, g, h) {
const i = bytesTextura(2048, 2048), j = bytesTextura(1024, 1024);
if (h) return f === 'peq' ? 0 : i;
if (f === 'peq') return (g ? j : 0) + j;
return i + (g ? (f === '2k' ? i : j) : 0) + j;
}
export function estimativaBytes(f, g, h) { return bytesDegrau(g || '2k', f, h); }
export function areasPorMaterial(f) {
const g = {};
(f || []).forEach((h) => {
if (!h || !h.pos || !h.pos.length) return;
const i = h.pos, j = h.idx, k = j ? j.length : i.length / 3;
let l = 0;
for (let m = 0; m + 2 < k; m += 3) {
const n = (j ? j[m] : m) * 3, o = (j ? j[m + 1] : m + 1) * 3, p = (j ? j[m + 2] : m + 2) * 3;
const q = i[o] - i[n], r = i[o + 1] - i[n + 1], s = i[o + 2] - i[n + 2], t = i[p] - i[n], u = i[p + 1] - i[n + 1], v = i[p + 2] - i[n + 2];
const w = r * v - s * u, x = s * t - q * v, y = q * u - r * t;
l += 0.5 * Math.sqrt(w * w + x * x + y * y);
}
g[h.mat] = (g[h.mat] || 0) + l;
});
return g;
}
export function planejar(f, g, h) {
const i = (TETO_MB[h] != null ? TETO_MB[h] : 0) * 1048576;
const j = (g && g.slugs) || {};
const k = (f || []).filter((t) => t && t.slug && j[t.slug] && perfilDe(t.slug)).sort((t, u) => (u.area || 0) - (t.area || 0));
const l = [], m = [];
k.forEach((t) => {
if (i <= 0) l.push({ slug: t.slug, motivo: 'qualidade sem 2K' });
else if ((t.area || 0) < AREA_MIN_M2) l.push({ slug: t.slug, motivo: 'área < ' + AREA_MIN_M2 + ' m²' });
else m.push(t);
});
const n = (t, u) => bytesDegrau(u, !!t.normal, !!t.soCor);
const o = {};
let p = 0;
m.forEach((t) => { o[t.slug] = 'peq'; p += n(t, 'peq'); });
for (let t = m.length - 1; t >= 0 && p > i; t--) { p -= n(m[t], 'peq'); o[m[t].slug] = 'fora'; }
const q = [];
m.forEach((t) => {
if (o[t.slug] === 'fora') return;
const u = Math.log2(1 + (t.area || 0));
q.push({ e:t, de: 'peq', para: 'med', d: n(t, 'med') - n(t, 'peq'), v: u });
q.push({ e:t, de: 'med', para: '2k', d: n(t, '2k') - n(t, 'med'), v: u * 0.3 });
});
q.forEach((t) => { t.r = t.d > 0 ? t.v / t.d : Infinity; });
q.sort((t, u) => u.r - t.r || (u.e.area || 0) - (t.e.area || 0));
for (let t = 0; t < q.length; t++) {
const u = q[t];
if (o[u.e.slug] !== u.de) continue;
if (p + u.d > i) continue;
p += u.d; o[u.e.slug] = u.para;
}
for (let t = 0; t < q.length; t++) {
const u = q[t];
if (o[u.e.slug] !== u.de || p + u.d > i) continue;
p += u.d; o[u.e.slug] = u.para;
}
const r = [], s = {};
m.forEach((t) => {
const u = o[t.slug];
if (u === 'fora') { l.push({ slug: t.slug, motivo: 'teto de memória (fica na reserva 1K)' }); return; }
if (t.soCor && u === 'peq') return;
r.push(t.slug); s[t.slug] = u;
});
return { carregar:r, degraus:s, pulados:l, previstoMB: Math.round(p / 1048576), tetoMB: Math.round(i / 1048576) };
}
const c = (f) => { f = Math.min(1, Math.max(0, +f || 0)); return f <= 0.04045 ? f / 12.92 : Math.pow((f + 0.055) / 1.055, 2.4); };
export function modoTinta(f) {
const g = (f && f.tinta) || [1, 1, 1];
if (!f || !f.alvoSrgb || !f.mediaSrgb) return { modo: 'razao' };
if (g[0] === 1 && g[1] === 1 && g[2] === 1) return { modo: 'razao' };
const h = f.alvoSrgb.map(c), i = f.mediaSrgb.map(c);
const j = [0, 1, 2].map((s) => h[s] / Math.max(i[s], 0.002));
const k = Math.max(j[0], j[1], j[2]), l = Math.max(Math.min(j[0], j[1], j[2]), 1e-4);
const m = j.some((s) => s < 0.2 || s > 5);
if (!m && k / l <= 2.5) return { modo: 'razao' };
const n = Math.max(0.2126 * i[0] + 0.7152 * i[1] + 0.0722 * i[2], 0.002);
const o = 0.2126 * h[0] + 0.7152 * h[1] + 0.0722 * h[2];
const p = Math.max(h[0], h[1], h[2]), q = Math.min(h[0], h[1], h[2]);
const r = p > 1e-4 ? (p - q) / p : 0;
return { modo: 'luma', k: h.map((s) => s / n), lumM:n, lumA:o, sat:r, raw:j, neutra: r < 0.18 };
}
export function urlsDe(f, g, h) {
const i = g && g.slugs && g.slugs[f]; if (!i) return null;
const j = h + (i.pasta || f) + '/', k = i.arquivos || {}, l = {};
['cor', 'normal', 'rugosidade', 'ao', 'altura'].forEach((m) => { if (k[m]) l[m] = j + k[m]; });
return l.cor ? l : null;
}
export function arquivosDoSlug(f, g, h, i) {
if (!f) return [];
const j = h === 'peq' && !i, k = [];
if (!j && f.cor) k.push(f.cor);
if (!i && g && f.normal) k.push(f.normal);
if (!i) ['rugosidade', 'ao', 'altura'].forEach((l) => { if (f[l]) k.push(f[l]); });
return k;
}
export const REL_2K = 'img/texturas2k/';
export function empacotarORM(f, g, h, i, j, k, l, m, n) {
const o = new Uint8Array(i * j * 4), p = i * j;
let q = 0;
const r = f && (k || i) === i && (l || j) === j, s = h && (m || i) === i && (n || j) === j;
const t = (u, v, w, x, y) => u[Math.min(w - 1, Math.floor(y * w / j)) * v + Math.min(v - 1, Math.floor(x * v / i))];
for (let u = 0; u < j; u++) {
for (let v = 0; v < i; v++) {
const w = u * i + v, x = w * 4;
const y = !f ? 255 : (r ? f[w] : t(f, k, l, v, u));
o[x] = y; o[x + 1] = g ? g[w] : 255;
o[x + 2] = !h ? 128 : (s ? h[w] : t(h, m, n, v, u));
o[x + 3] = 255; q += y;
}
}
return { px:o, mediaAO: q / (p * 255) };
}
export function fatorAO(f) { return 1 / Math.min(1, Math.max(0.35, f || 1)); }
let d = null, e = null;
export function configurar(f, g) { d = f; e = g; }
export const ANISO_ESPECULAR = true;
export class Mat2K {
constructor(f) {
f = f || {};
if (f.THREE && f.TSL) configurar(f.THREE, f.TSL);
this.qualidade = TETO_MB[f.qualidade] != null ? f.qualidade : 'alta';
this.aniso = f.aniso || 8; this.anisoMax = Math.min(16, f.anisoMax || 16);
this.rejunte = f.rejunte !== false;
this.anisoEsp = f.anisoEsp !== false && ANISO_ESPECULAR;
const g = (typeof import.meta !== 'undefined' && import.meta.url) ? import.meta.url : 'http://localhost/js/bimmat2k.js';
this.base = f.base || new URL('../img/texturas2k/', g).href;
this.fonte = f.fonte === false || f.base ? null : (f.fonte || 'auto');
this._urls = null; this.pesado = null;
this.manifestoUrl = f.manifestoUrl || new URL('../data/texturas2k.json', g).href;
this.manifesto = null; this.erroManifesto = null;
this._zerar();
}
_zerar() {
this.entradas = [];
this.texturas = [];
this.pacotes = {};
this.bytes = 0; this.falhas = []; this.plano = null; this.aplicados = []; this.pom = 0; this.nRejunte = 0; this.nLuma = 0; this.nAniso = 0;
this._tok = (this._tok || 0) + 1;
this.fase = 'vazio'; this.ms = null;
}
get ativo() { return this.qualidade !== 'leve' && !!this.manifesto && !!d && !!e; }
get passos() { return PASSOS_POM[this.qualidade] || 0; }
async carregarManifesto() {
if (this.manifesto || this.erroManifesto) return this.manifesto;
try {
const f = await fetch(this.manifestoUrl);
if (!f.ok) throw new Error('HTTP ' + f.status);
this.manifesto = await f.json();
} catch (f) { this.erroManifesto = String(f && f.message || f); }
return this.manifesto;
}
nova() { this.descartar(); this._zerar(); }
querRejunte(f) { return !!(this.ativo && this.rejunte && f && f.textura && f.textura.tipo === 'rejunte' && f.textura.peca && f.textura.peca.length === 2); }
registrar(f, g, h) {
if (!this.ativo || (g && g.vertice)) return false;
const i = g && g.textura;
if (this.querRejunte(g)) return this._registrarRejunte(f, g, i, h);
if (!i || i.tipo !== 'cc0' || !i.arquivos || !i.slug) return false;
const j = perfilDe(i.slug); if (!j || !this.manifesto.slugs[i.slug]) return false;
const k = i.arquivos, l = g.relevo > 0 && !!k.normal;
const m = h(k.cor, true), n = l ? h(k.normal, false) : null, o = k.rugosidade ? h(k.rugosidade, false) : null;
if (!m || !o) return false;
if (j.aniso) [m, n, o].forEach((s) => { if (s) s.anisotropy = this.anisoMax; });
const p = g.id === 'grama' || g.id === 'terra';
const q = modoTinta(i);
const r = {
m:f, p:g, slug: i.slug, perfil:j, comNormal:l, veg:p, lt:q, nos: { cor: [], normal: [], orm: [] }, res: { cor:m, normal: n, orm: o },
uAo: e.uniform(0), uPom: e.uniform(0), uAoK: e.uniform(1),
pom: this.passos > 0 && j.prof > 0 && !p
};
try { this._grafo(r, i); } catch (s) { this.falhas.push({ slug: i.slug, erro: 'grafo: ' + String(s && s.message || s) }); return false; }
f.mapaAlbedo = m;
f.map = null; f.normalMap = null; f.roughnessMap = null;
f.userData.mat2k = true;
{ const s = (i.mediaSrgb || [0.5, 0.5, 0.5]).map(c), t = i.tinta || [1, 1, 1];
const u = q.modo === 'luma' ? q.k.map((w) => w * q.lumM) : s.map((w, x) => w * t[x]), v = f.metalness || 0;
f.userData.albedo = u.map((w) => Math.min(0.9, w * (1 - 0.8 * v))); }
this.entradas.push(r);
if (r.pom) this.pom++;
if (q.modo === 'luma') this.nLuma++;
return true;
}
_grafo(f, g) {
const { Fn:h, If:i, Loop:j, Break:k, uv:l, vec2:m, vec3:n, float:o, mix:p, clamp:q, floor:r, fract:s, sin:t, smoothstep:u, normalize:v, max:w, dFdx:x, dFdy:y, length:z, positionView:A, positionWorld:B, normalWorld:C, parallaxDirection:D, texture:E, normalMap:F, mx_fractal_noise_float:G, dot:H, select:I } = e;
const { m:J, p:K, perfil:L, res:M, lt:N } = f;
const O = g.escala > 0 ? g.escala : 1, P = g.asp > 0 ? g.asp : 1;
const Q = f.veg ? m(1, 1) : m(1 / O, 1 / (O * P));
const R = (ja, ka, la) => {
let ma = E(M[ja]).sample(ka);
if (la) ma = ma.grad(la[0], la[1]);
f.nos[ja].push(ma);
return ma;
};
const S = this.passos, T = L.prof, U = POM_DIST.d0, V = POM_DIST.d1;
const W = f.uPom, X = f.uAo, Y = f.uAoK;
const Z = N.modo === 'luma', _ = Z && L.cat === 'madeira' && N.neutra;
const $ = l().mul(Q);
const aa = h(() => {
const ja = $.toVar('m2kUV');
const ka = x(ja).toVar('m2kDx'), la = y(ja).toVar('m2kDy');
const ma = v(D).toVar('m2kVd');
const na = z(A).toVar('m2kDist');
const oa = o(1).sub(u(U, V, na)).mul(W).toVar('m2kFade');
const pa = ja.toVar('m2kOut');
i(oa.greaterThan(0.02).and(ma.z.greaterThan(0.05)), () => {
const qa = (Ba) => R('orm', Ba, [ka, la]).b;
const ra = ma.xy.div(w(ma.z, 0.22)).mul(T).mul(oa).mul(Q);
const sa = ra.div(S), ta = 1 / S;
const ua = ja.toVar('m2kCur'), va = o(0).toVar('m2kCurD');
const wa = o(1).sub(qa(ua)).toVar('m2kH');
j(S, () => {
i(va.greaterThanEqual(wa), () => { k(); });
ua.subAssign(sa);
wa.assign(o(1).sub(qa(ua)));
va.addAssign(ta);
});
const xa = ua.add(sa);
const ya = wa.sub(va);
const za = o(1).sub(qa(xa)).sub(va.sub(ta));
const Aa = q(ya.div(ya.sub(za).sub(1e-5)), 0, 1);
pa.assign(p(ua, xa, Aa));
});
return pa;
});
const ba = f.pom ? aa().toVar('m2kUVP') : $;
const ca = x($), da = y($);
const ea = Z ? n(N.k[0], N.k[1], N.k[2]) : n(J.color.r, J.color.g, J.color.b);
const fa = (ja) => {
if (!Z) return ja;
const ka = H(ja, n(0.2126, 0.7152, 0.0722));
const la = _ ? p(o(N.lumM), ka, 0.25) : ka;
return n(la, la, la);
};
let ga;
if (f.veg) {
const ja = G(B.xz.mul(0.045), 3, 2.0, 0.5).mul(0.5).add(0.5);
const ka = G(B.xz.mul(0.35), 2, 2.0, 0.5).mul(0.5).add(0.5);
ga = fa(R('cor', ba, [ca, da]).rgb).mul(ea).mul(p(0.72, 1.2, ja)).mul(p(0.9, 1.08, ka));
} else {
let ja;
const ka = G(B.mul(1 / L.esc), 3, 2.0, 0.5).mul(0.5).add(0.5).clamp(0, 1);
if (L.mist) {
const pa = ka.mul(16.0), qa = r(pa), ra = s(pa);
const sa = t(m(3.0, 7.0).mul(qa)), ta = t(m(3.0, 7.0).mul(qa.add(1.0)));
const ua = R('cor', ba.add(sa), [ca, da]).rgb, va = R('cor', ba.add(ta), [ca, da]).rgb;
const wa = u(0.2, 0.8, ra.sub(H(ua.sub(va), n(0.1, 0.1, 0.1))));
ja = p(ua, va, wa);
} else ja = R('cor', ba, [ca, da]).rgb;
ja = fa(ja);
const la = G(B.mul(1 / (L.esc * 0.37)).add(n(17.3, 5.1, 9.7)), 2, 2.0, 0.5).mul(0.5).add(0.5).clamp(0, 1);
const ma = _ ? 0.3 : 1;
const na = p(1 - L.lum * ma, 1 + L.lum * ma, ka);
const oa = la.sub(0.5).mul(2 * L.croma * ma);
ga = ja.mul(ea).mul(na).mul(n(o(1).add(oa), 1, o(1).sub(oa)));
}
J.colorNode = ga;
if (f.comNormal) {
const ja = R('normal', ba, [ca, da]).rgb;
const ka = K.relevo * (_ ? 0.3 : 1);
J.normalNode = F(ja, m(ka, ka));
}
const ha = R('orm', ba, [ca, da]);
J.roughnessNode = o(K.rugosidade * (_ ? 0.75 : 1)).mul(ha.g);
const ia = q(ha.r.mul(Y), 0, 1);
J.aoNode = p(o(1), ia, X.mul(L.ao));
if (this.anisoEsp && L.aniEsp > 0 && K.metalicidade > 0.5) {
J.anisotropy = L.aniEsp; J.anisotropyRotation = 0;
J.userData.mat2kAniso = true; this.nAniso++;
}
}
tangentes(f) {
try {
if (!d || !f || f.getAttribute('tangent')) return;
const g = f.getAttribute('normal'); if (!g) return;
const h = g.count, i = new Float32Array(h * 4), j = f.getAttribute('position'), k = f.getAttribute('uv'), l = f.index, m = new Uint8Array(h);
for (let n = 0, o = k ? (l ? l.count : h) / 3 : 0; n < o; n++) {
const p = [0, 1, 2].map((y) => (l ? l.getX(n * 3 + y) : n * 3 + y)), [q, r, s] = p;
const t = k.getY(r) - k.getY(q), u = k.getY(s) - k.getY(q), v = (k.getX(r) - k.getX(q)) * u - (k.getX(s) - k.getX(q)) * t;
if (Math.abs(v) < 1e-12) continue;
const w = ['getX', 'getY', 'getZ'].map((y) => ((j[y](r) - j[y](q)) * u - (j[y](s) - j[y](q)) * t) / v), x = Math.hypot(w[0], w[1], w[2]);
if (x > 1e-9) p.forEach((y) => { if (m[y]) return; m[y] = 1; i[y * 4] = w[0] / x; i[y * 4 + 1] = w[1] / x; i[y * 4 + 2] = w[2] / x; i[y * 4 + 3] = 1; });
}
for (let n = 0; n < h; n++) {
if (m[n]) continue;
const o = g.getX(n), p = g.getZ(n), q = Math.sqrt(o * o + p * p);
if (q < 0.05) { i[n * 4] = 1; i[n * 4 + 1] = 0; i[n * 4 + 2] = 0; }
else { i[n * 4] = p / q; i[n * 4 + 1] = 0; i[n * 4 + 2] = -o / q; }
i[n * 4 + 3] = 1;
}
f.setAttribute('tangent', new d.BufferAttribute(i, 4));
} catch (g) { }
}
_registrarRejunte(f, g, h, i) {
const j = REJ_FACE[g.id] || null, k = j && this.manifesto.slugs[j.slug];
const l = {
m:f, p:g, slug: null, perfil: null, comNormal: false, rej: true, soCor: true, veg: false, lt: { modo: 'razao' }, nos: { cor: [], normal: [], orm: [] }, res: {},
uAo: null, uPom: null, uAoK: null, pom: false
};
if (k) {
const m = (typeof globalThis !== 'undefined' && globalThis.BimTextura) || null;
const n = m && m.arquivos ? m.arquivos(j.slug, true) : null;
const o = n && i(n.cor, true);
if (o) {
o.anisotropy = this.anisoMax;
l.slug = j.slug; l.res.cor = o; l.faceM = k.m > 0 ? k.m : 1.2; l.forca = j.forca;
const p = m && m.BIB && m.BIB[j.slug] && m.BIB[j.slug].media;
l.faceLum = p ? Math.max(0.2126 * c(p[0]) + 0.7152 * c(p[1]) + 0.0722 * c(p[2]), 0.05) : 0.6;
}
}
try { this._grafoRejunte(l, h, g); } catch (m) { this.falhas.push({ slug: 'rejunte:' + g.id, erro: 'grafo: ' + String(m && m.message || m) }); return false; }
f.map = null; f.normalMap = null; f.roughnessMap = null; f.clearcoatMap = null;
f.userData.mat2k = true; f.userData.rejunteAnalitico = true;
this.entradas.push(l); this.nRejunte++;
return true;
}
_grafoRejunte(f, g, h) {
const { uv:i, vec2:j, vec3:k, float:l, mix:m, clamp:n, floor:o, fract:p, sin:q, smoothstep:r, min:s, max:t, dFdx:u, dFdy:v, length:w, texture:x, normalMap:y, mx_fractal_noise_float:z, dot:A, select:B, positionWorld:C } = e;
const D = f.m, E = g.peca[0], F = g.peca[1], G = Math.max(0.0005, g.junta || 0.002) / 2;
const H = (g.corJunta || [0.7, 0.68, 0.64]).map(c), I = g.rugJunta != null ? g.rugJunta : 0.9, J = g.variacao != null ? g.variacao : 0.02;
const K = i();
const L = K.div(j(E, F)), M = o(L), N = p(L);
const O = s(N.x, l(1).sub(N.x)).mul(E), P = s(N.y, l(1).sub(N.y)).mul(F);
const Q = s(O, P);
const R = u(K), S = v(K);
const T = t(w(R), w(S)).add(1e-5);
const U = s(l(G), Q.add(T.mul(0.5))), V = t(l(-G), Q.sub(T.mul(0.5)));
const W = n(U.sub(V), 0, T).div(T);
const X = p(q(A(M, j(127.1, 311.7))).mul(43758.5453)), Y = p(X.mul(97.13).add(0.31));
let Z = l(1);
if (f.slug) {
const ma = f.faceM, na = Y.greaterThan(0.5);
const oa = N.mul(j(E, F)).div(ma).add(j(X.mul(9.7), Y.mul(7.3)));
const pa = B(na, oa.yx, oa);
const qa = B(na, R.yx, R).div(ma), ra = B(na, S.yx, S).div(ma);
const sa = x(f.res.cor).sample(pa).grad(qa, ra); f.nos.cor.push(sa);
Z = m(l(1), A(sa.rgb, k(0.2126, 0.7152, 0.0722)).div(f.faceLum), f.forca);
}
const _ = m(l(0.985), l(1.015), z(C.mul(1.1), 3, 2.0, 0.5).mul(0.5).add(0.5).clamp(0, 1));
const $ = k(D.color.r, D.color.g, D.color.b);
const aa = $.mul(m(l(1 - J), l(1 + J), X)).mul(Z).mul(_);
D.colorNode = m(aa, k(H[0], H[1], H[2]), W);
D.roughnessNode = m(l(h.rugosidade).mul(m(l(0.9), l(1.1), Y)), l(I), W);
if (h.clearcoat > 0) D.clearcoatNode = l(h.clearcoat).mul(l(1).sub(W));
D.aoNode = l(1).sub(W.mul(0.45));
const ba = 0.0009, ca = 0.0007;
const da = n(Q.sub(G).div(ba), 0, 1);
const ea = da.mul(l(1).sub(da)).mul(6 * ca / ba);
const fa = l(1).sub(r(ba * 0.8, ba * 3.0, T));
const ga = B(N.x.lessThan(0.5), l(1), l(-1)), ha = B(N.y.lessThan(0.5), l(1), l(-1));
const ia = O.lessThan(P);
const ja = B(ia, ea.mul(ga).negate(), l(0)), ka = B(ia, l(0), ea.mul(ha).negate());
const la = fa.mul(Math.max(0.3, (h.relevo || 0.25) * 2));
D.normalNode = y(k(ja.mul(la), ka.mul(la), l(1)).normalize().mul(0.5).add(0.5));
}
_tex(f, g, h, i) {
const j = new d.Texture(f);
j.wrapS = j.wrapT = d.RepeatWrapping; j.colorSpace = g ? d.SRGBColorSpace : d.NoColorSpace;
j.magFilter = d.LinearFilter; j.minFilter = d.LinearMipmapLinearFilter; j.generateMipmaps = true;
j.flipY = false;
this.texturas.push(j);
this.bytes += bytesTextura(h, i);
return j;
}
async _bitmap(f, g) {
const h = await fetch(f);
if (!h.ok) throw new Error('HTTP ' + h.status + ' ' + f);
const i = await h.blob();
const j = { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
if (g) { j.resizeWidth = g; j.resizeQuality = 'high'; }
return createImageBitmap(i, j);
}
async _cinza(f) {
const g = await this._bitmap(f), h = g.width, i = g.height;
const j = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(h, i) : Object.assign(document.createElement('canvas'), { width: h, height: i });
const k = j.getContext('2d', { willReadFrequently: true });
k.drawImage(g, 0, 0); g.close();
const l = k.getImageData(0, 0, h, i).data, m = new Uint8Array(h * i);
for (let n = 0; n < m.length; n++) m[n] = l[n * 4];
return { g:m, w:h, h:i };
}
_urlsDe(f) {
if (!this.fonte) return urlsDe(f, this.manifesto, this.base);
const g = urlsDe(f, this.manifesto, REL_2K); if (!g || !this._urls) return null;
const h = {};
for (const i of Object.keys(g)) { if (this._urls[g[i]]) h[i] = this._urls[g[i]]; }
return h.cor || h.normal ? h : null;
}
async _fonte() {
if (this.fonte && this.fonte !== 'auto') return this.fonte;
try { this.fonte = await import('./bimpesado.js'); } catch (f) { this.fonte = null; this.pesado = { erro: 'bimpesado: ' + String(f && f.message || f) }; }
return this.fonte;
}
async _carregarSlug(f, g, h, i) {
const j = this._urlsDe(f); if (!j) throw new Error('sem URLs');
const k = this._tok, l = h === 'peq' && !i;
const [m, n, o, p, q] = await Promise.all([
l ? null : this._bitmap(j.cor), !i && g && j.normal ? this._bitmap(j.normal, h === '2k' ? 0 : 1024) : null,
!i && j.rugosidade ? this._cinza(j.rugosidade) : null, !i && j.ao ? this._cinza(j.ao) : null, !i && j.altura ? this._cinza(j.altura) : null
]);
if (k !== this._tok) { if (m) m.close(); if (n) n.close(); throw new Error('cena trocada'); }
const r = o || p || q;
const s = { cor: null, normal: null, orm: null, mediaAO: 1, degrau:h };
if (m) {
s.cor = this._tex(m, true, m.width, m.height);
s.cor.onUpdate = () => { try { m.close(); } catch (t) { } s.cor.image = null; s.cor.onUpdate = null; };
}
if (n) { s.normal = this._tex(n, false, n.width, n.height); s.normal.onUpdate = () => { try { n.close(); } catch (t) { } s.normal.image = null; s.normal.onUpdate = null; }; }
if (r) {
const t = (o || r).w, u = (o || r).h;
const v = empacotarORM(p && p.g, o && o.g, q && q.g, t, u, p && p.w, p && p.h, q && q.w, q && q.h);
const w = new d.DataTexture(v.px, t, u, d.RGBAFormat, d.UnsignedByteType);
w.wrapS = w.wrapT = d.RepeatWrapping; w.colorSpace = d.NoColorSpace; w.magFilter = d.LinearFilter; w.minFilter = d.LinearMipmapLinearFilter;
w.generateMipmaps = true; w.needsUpdate = false;
this.texturas.push(w); this.bytes += bytesTextura(t, u);
s.orm = w; s.mediaAO = v.mediaAO; s.temAO = !!p; s.temAltura = !!q;
}
return s;
}
conferir() {
const f = (h, i, j) => { const k = new d.DataTexture(new Uint8Array([h, i, j, 255]), 1, 1, d.RGBAFormat, d.UnsignedByteType); k.wrapS = k.wrapT = d.RepeatWrapping; k.needsUpdate = true; this.texturas.push(k); return k; };
const g = {};
this.entradas.forEach((h) => {
[['cor', 255, 255, 255], ['normal', 128, 128, 255], ['orm', 255, 255, 255]].forEach(([i, j, k, l]) => {
const m = h.res[i];
if (m && (m.userData.erro || !m.image)) {
const n = g[i] || (g[i] = f(j, k, l));
h.res[i] = n; h.nos[i].forEach((o) => { o.value = n; });
this.falhas.push({ slug: h.slug || ('rejunte:' + h.p.id), erro: 'reserva 1K de ' + i + ' não carregou' });
}
});
});
}
async iniciar(f, g) {
if (!this.ativo || !this.entradas.length) { this.fase = 'sem 2K'; return this.info(); }
const h = this._tok, i = performance.now();
const j = areasPorMaterial(f), k = {};
this.entradas.forEach((u) => {
if (!u.slug) return;
const v = (g || []).indexOf(u.m), w = k[u.slug] || (k[u.slug] = { slug: u.slug, area: 0, normal: false, soCor: true });
w.area += j[v] || 0; w.normal = w.normal || u.comNormal; w.soCor = w.soCor && !!u.soCor;
});
this.plano = planejar(Object.keys(k).map((u) => k[u]), this.manifesto, this.qualidade);
let l = this.plano.carregar.slice();
if (this.fonte) {
const u = await this._fonte();
if (h !== this._tok) return null;
if (!u) { this.fase = 'sem 2K (módulo de download não carregou)'; return this.info(); }
const v = {}, w = [];
l.forEach((z) => { v[z] = arquivosDoSlug(urlsDe(z, this.manifesto, REL_2K), k[z].normal, this.plano.degraus[z] || '2k', k[z].soCor); v[z].forEach((A) => { if (w.indexOf(A) < 0) w.push(A); }); });
let x = await u.disponiveis(w);
if (h !== this._tok) return null;
this.pesado = { pedidas: w.length, guardadas: w.length - x.faltam.length, mbFaltando: Math.round(x.bytesFaltam / 1048576), baixou: 0 };
if (x.faltam.length) {
this.fase = 'baixando 2K';
const z = await u.baixar(x.faltam, { rotulo: 'texturas de alta qualidade' });
if (h !== this._tok) return null;
this.pesado.baixou = z.baixados || 0; this.pesado.offline = !!z.offline; this.pesado.motivo = z.motivo || null; this.pesado.falhas = (z.falhas || []).length;
x = await u.disponiveis(w);
if (h !== this._tok) return null;
}
this._urls = x.urls;
const y = {}; x.faltam.concat(x.desconhecidos).forEach((z) => { y[z] = 1; });
l = l.filter((z) => !v[z].some((A) => y[A]));
if (!l.length) { this.fase = this.pesado.offline ? 'sem 2K (sem rede: fica o 1K)' : 'sem 2K (fica o 1K)'; return this.info(); }
}
this.fase = 'carregando';
const m = l, n = m.length, o = (u) => new Promise((v) => setTimeout(v, u));
const p = [];
let q = 0;
const r = (u, v) => {
const w = Math.min(this.anisoMax, Math.max(this.aniso, this.entradas.some((x) => x.slug === u && (x.rej || x.perfil.aniso)) ? 16 : 0));
[v.cor, v.normal, v.orm].forEach((x) => { if (x) { x.anisotropy = w; x.needsUpdate = true; } });
this.entradas.filter((x) => x.slug === u).forEach((x) => {
if (v.cor) { x.res.cor = v.cor; x.nos.cor.forEach((y) => { y.value = v.cor; }); }
if (v.normal && x.comNormal) { x.res.normal = v.normal; x.nos.normal.forEach((y) => { y.value = v.normal; }); }
if (v.orm && x.uAoK) {
x.res.orm = v.orm; x.nos.orm.forEach((y) => { y.value = v.orm; });
x.uAoK.value = fatorAO(v.mediaAO);
if (v.temAO) x.uAo.value = 1;
if (v.temAltura && x.pom) x.uPom.value = 1;
}
});
this.aplicados.push(u);
};
const s = async () => {
while (m.length && h === this._tok) {
const u = m.shift();
try { const v = await this._carregarSlug(u, k[u].normal, this.plano.degraus[u] || '2k', k[u].soCor); if (h !== this._tok) return; this.pacotes[u] = v; p.push(u); }
catch (v) { if (h === this._tok) { this.falhas.push({ slug:u, erro: String(v && v.message || v) }); q++; } }
}
};
const t = async () => {
while (h === this._tok && q < n) {
if (p.length) { const u = p.shift(); r(u, this.pacotes[u]); q++; await o(140); }
else await o(60);
}
};
await Promise.all([s(), s(), t()]);
if (h !== this._tok) return null;
this.fase = 'pronto'; this.ms = Math.round(performance.now() - i);
return this.info();
}
info() {
return {
ativo: this.ativo, qualidade: this.qualidade, fase: this.fase, materiais: this.entradas.length, paralaxe: this.pom, passos: this.passos,
rejunte: this.nRejunte, luma: this.nLuma, aniso: this.nAniso,
aplicados: this.aplicados.slice(), plano: this.plano, texturasMB: Math.round(this.bytes / 1048576), tetoMB: TETO_MB[this.qualidade],
falhas: this.falhas.slice(), ms: this.ms, erroManifesto: this.erroManifesto, pesado: this.pesado
};
}
descartar() {
this._tok = (this._tok || 0) + 1;
this.texturas.forEach((f) => {
try { if (f.image && f.image.close) f.image.close(); } catch (g) { }
try { f.onUpdate = null; f.dispose(); } catch (g) { }
f.image = null;
});
this.texturas = []; this.pacotes = {}; this.entradas = []; this.bytes = 0; this.aplicados = []; this.fase = 'descartado';
}
}
