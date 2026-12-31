/*RA:ceea2a2222906bb6635d855f26905739:25df23b6031c23b79f04c533e7fbbf6a*/
export const TIPO = { retangulo: 0, disco: 1, spot: 2, pontual: 3 };
export function luzesParaPlaca(a) {
const b = (a || []).filter((e) => e && e.ligada !== false && +e.intensidade > 0 && Array.isArray(e.posicao));
const c = b.length, d = new Float32Array(Math.max(1, c) * 16);
b.forEach((e, f) => {
const g = f * 16, h = e.cor || [1, 1, 1], i = +e.intensidade, j = e.posicao;
d[g + 4] = h[0] * i; d[g + 5] = h[1] * i; d[g + 6] = h[2] * i;
if (e.tipo === 'painel') {
const k = +e.largura || 0.2, l = +e.profundidade || k, m = +e.rotY || 0, n = Math.cos(m), o = Math.sin(m);
d[g] = j[0]; d[g + 1] = j[1]; d[g + 2] = j[2]; d[g + 3] = e.circular ? TIPO.disco : TIPO.retangulo;
d[g + 7] = k * l * (e.circular ? Math.PI / 4 : 1);
const p = e.rotX == null ? -Math.PI / 2 : +e.rotX, q = Math.cos(p), r = Math.sin(p);
d[g + 8] = k * n; d[g + 9] = 0; d[g + 10] = -k * o;
d[g + 12] = l * r * o; d[g + 13] = l * q; d[g + 14] = l * r * n;
} else if (e.tipo === 'spot') {
const k = Math.max(1e-3, (+e.angulo || 36) / 2 * Math.PI / 180), l = 0.03, m = l / Math.max(Math.tan(k), 1e-6);
const n = Array.isArray(e.dir) ? e.dir : [0, -1, 0], o = Math.hypot(n[0], n[1], n[2]) || 1, p = -n[0] / o, q = -n[1] / o, r = -n[2] / o;
let s = 1, t = 0, u = 0; if (Math.abs(p) > 0.9) { s = 0; u = 1; }
const v = s * p + t * q + u * r; s -= v * p; t -= v * q; u -= v * r; const w = Math.hypot(s, t, u) || 1;
d[g] = j[0] - p * m; d[g + 1] = j[1] - q * m; d[g + 2] = j[2] - r * m; d[g + 3] = TIPO.spot;
d[g + 7] = l;
d[g + 8] = p; d[g + 9] = q; d[g + 10] = r; d[g + 11] = Math.cos(k);
d[g + 12] = s / w; d[g + 13] = t / w; d[g + 14] = u / w; d[g + 15] = Math.cos(k * (1 - 0.3));
} else {
d[g] = j[0]; d[g + 1] = j[1] - 0.05; d[g + 2] = j[2]; d[g + 3] = TIPO.pontual;
}
});
return { dados: d, n:c, largura: Math.max(1, c) * 4 };
}
export function luzNoPonto(a, b, c, d, e, f) {
const g = a.dados, h = b * 16, i = g[h + 3];
const j = g[h] - c, k = g[h + 1] - d, l = g[h + 2] - e, m = j * j + k * k + l * l, n = Math.sqrt(m) || 1e-6;
const o = j / n, p = k / n, q = l / n;
let r = 0;
if (i <= 1) {
const s = g[h + 8], t = g[h + 9], u = g[h + 10], v = g[h + 12], w = g[h + 13], x = g[h + 14];
let y = t * x - u * w, z = u * v - s * x, A = s * w - t * v; const B = Math.hypot(y, z, A) || 1; y /= B; z /= B; A /= B;
const C = o * y + p * z + q * A;
r = C > 0 ? g[h + 7] * C / Math.max(m, 1e-8) : 0;
} else if (i === 2) {
const s = o * g[h + 8] + p * g[h + 9] + q * g[h + 10], t = g[h + 11], u = g[h + 15];
const v = Math.max(0, Math.min(1, (s - t) / Math.max(1e-6, u - t))), w = v * v * (3 - 2 * v);
r = w / Math.max(m, 1e-6);
} else r = 1 / Math.max(m, 0.01);
f[0] = g[h + 4] * r; f[1] = g[h + 5] * r; f[2] = g[h + 6] * r; f[3] = o; f[4] = p; f[5] = q; f[6] = n;
return f;
}
export const GLSL_LUMINARIAS = `
uniform highp sampler2D uLuz;
uniform int uNLuz;
vec4 luzT(int i, int k) { return texelFetch(uLuz, ivec2(i * 4 + k, 0), 0); }
vec3 luzE(int i, vec3 P, vec3 N, vec2 r, bool centro, out vec3 ref) {
  vec4 a = luzT(i, 0), b = luzT(i, 1), c = luzT(i, 2), d = luzT(i, 3);
  int tipo = int(a.w + 0.5);
  ref = a.xyz;
  if (tipo <= 1) {
    vec2 q = vec2(0.0);
    if (!centro) q = tipo == 0 ? r - 0.5 : 0.5 * sqrt(r.x) * vec2(cos(2.0 * PI * r.y), sin(2.0 * PI * r.y));
    ref = a.xyz + c.xyz * q.x + d.xyz * q.y;
    vec3 nl = normalize(cross(c.xyz, d.xyz)), t = ref - P;
    float d2 = max(dot(t, t), 1e-8); vec3 l = t * inversesqrt(d2);
    float cl = dot(l, nl), cs = dot(N, l);
    return (cl > 0.0 && cs > 0.0) ? b.rgb * (b.w * cl * cs / d2) : vec3(0.0);
  }
  if (tipo == 2) {
    vec2 q = centro ? vec2(0.0) : b.w * sqrt(r.x) * vec2(cos(2.0 * PI * r.y), sin(2.0 * PI * r.y));
    vec3 ax = c.xyz, e1 = d.xyz, e2 = cross(ax, e1);
    ref = a.xyz + e1 * q.x + e2 * q.y;
    vec3 t = ref - P; float d2 = dot(t, t), dd = sqrt(d2); vec3 l = t / max(dd, 1e-6);
    float cs = dot(N, l), at = smoothstep(c.w, d.w, dot(l, ax));
    return cs > 0.0 ? b.rgb * (at * cs / max(d2, 1e-6)) : vec3(0.0);
  }
  vec3 t = ref - P; float d2 = dot(t, t); vec3 l = t * inversesqrt(max(d2, 1e-8));
  float cs = dot(N, l);
  return cs > 0.0 ? b.rgb * (cs / max(d2, 0.01)) : vec3(0.0);
}
float luzPeso(vec3 e) { return dot(e, vec3(0.2126, 0.7152, 0.0722)); }
`;
