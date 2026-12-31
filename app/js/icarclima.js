/*RA:7aa10f5c5bd2afbf6ae63ab3caf6d10d:a407694fc0c9b9f7e0c3fbdcb8911850*/
(function (a) {
"use strict";
var b = {
fatorRajada: 1.5,
chuvaMax_mmh: 2,
neblinaMax_pct: 50,
visMin_m: 500,
capeMax: null,
atencao: 0.8
};
function c(r) { var s = {}, t; for (t in b) s[t] = b[t]; if (r) for (t in r) if (r[t] != null && r[t] !== "") s[t] = +r[t]; return s; }
function d() { return a.IcarPlano; }
function e(r, s) { var t = Math.pow(10, s == null ? 1 : s); return Math.round(r * t) / t; }
function f(r, s) { return String(e(r, s == null ? 1 : s)).replace(".", ","); }
function g(r, s, t) { var u = d(); return u && u.S2 ? u.S2(r || "III", s || "B", Math.max(10, t)) : Math.pow(Math.max(10, t) / 10, 0.105); }
function h(r, s, t, u) {
if (!r || r.v10 == null) return null;
s = Math.max(10, +s || 10);
var v = [[10, r.v10], [80, r.v80], [120, r.v120], [180, r.v180]].filter(function (B) { return B[1] != null && isFinite(B[1]); });
if (v.length > 1) {
for (var w = 0; w < v.length - 1; w++) {
var x = v[w], y = v[w + 1];
if (s <= y[0]) { var z = (Math.log(s) - Math.log(x[0])) / (Math.log(y[0]) - Math.log(x[0])); return x[1] + (y[1] - x[1]) * z; }
}
var A = v[v.length - 1];
return A[1] * g(t, u, s) / g(t, u, A[0]);
}
return r.v10 * g(t, u, s) / g(t, u, 10);
}
function i(r, s, t, u, v) {
if (!r || r.v10 == null) return null;
v = v || b;
var w = r.raj10 == null, x = w ? r.v10 * v.fatorRajada : r.raj10;
return { valor: x * g(t, u, s) / g(t, u, 10), estimada: w };
}
function j(r, s, t) {
var u = c(t), v = { t: r.t, estado: "ok", motivos: [], rajadas: [] };
function w(x, y) { if (x === "bloqueado" || (x === "atencao" && v.estado === "ok")) v.estado = x; v.motivos.push(y); }
(s || []).forEach(function (x) {
var y = i(r, x.z, x.cat, x.classe, u); if (!y) return;
v.rajadas.push({ nome: x.nome, valor: e(y.valor, 1), estimada: y.estimada });
if (!(+x.limite > 0)) return;
var z = "rajada " + (y.estimada ? "estimada " : "") + f(y.valor) + " m/s no gancho" + (x.nome ? " (" + x.nome + ")" : "") + " · limite " + f(x.limite);
if (y.valor > +x.limite) w("bloqueado", z); else if (y.valor >= u.atencao * x.limite) w("atencao", z);
});
if (r.trovoada) w("bloqueado", "trovoada prevista");
if (r.chuva != null && r.chuva > u.chuvaMax_mmh) w("bloqueado", "chuva " + f(r.chuva) + " mm/h · máximo " + f(u.chuvaMax_mmh));
else if (r.chuva != null && u.chuvaMax_mmh > 0 && r.chuva >= u.atencao * u.chuvaMax_mmh) w("atencao", "chuva " + f(r.chuva) + " mm/h");
if (r.vis != null && r.vis < u.visMin_m) w("bloqueado", "visibilidade " + Math.round(r.vis) + " m · mínimo " + Math.round(u.visMin_m));
if (r.neblina != null && r.neblina >= u.neblinaMax_pct) w("bloqueado", "neblina em " + Math.round(r.neblina) + " % da área");
if (u.capeMax != null && r.cape != null && r.cape > u.capeMax) w("bloqueado", "risco de raio (CAPE " + Math.round(r.cape) + ")");
return v;
}
function k(r, s, t, u, v) {
var w = Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) - t * 60000, x = [];
for (var y = 0; y < 24; y++) {
var z = w + y * 3600000;
if (u != null && z + 3600000 <= u) continue;
if (v != null && z >= v) continue;
var A = null;
for (var B = 0; B < r.length; B++) { var C = Date.parse(r[B].t), D = (r[B].passoH || 1) * 3600000; if (z >= C && z < C + D) { A = r[B]; break; } }
if (A) { var E = {}; for (var F in A) E[F] = A[F]; E.t = new Date(z).toISOString(); E.horaLocal = y; x.push(E); }
}
return x;
}
function l(r, s, t, u, v) {
v = v || {};
var w = k(r || [], s, +v.fusoMin || 0, v.nascer, v.por), x = 0;
(t || []).forEach(function (F) { x += +F.duracao_min || 0; });
var y = Math.max(1, Math.ceil(x / 60)), z = w.map(function (F) { var G = j(F, t, u); G.horaLocal = F.horaLocal; G.h = F; return G; });
var A = null;
for (var B = 0; B + y <= z.length && !A; B++) {
var C = true, D = false;
for (var E = B; E < B + y; E++) { if (z[E].estado === "bloqueado" || z[E].horaLocal !== z[B].horaLocal + (E - B)) { C = false; break; } if (z[E].estado === "atencao") D = true; }
if (C) A = { inicio: z[B].horaLocal, fim: z[B].horaLocal + y, atencao: D };
}
return { dia: s, horas: z, melhor: A, duracao_min: x, semPrevisao: !w.length,
motivo: !w.length ? "previsão ainda não disponível para esse dia" : !A ? "nenhuma janela de " + y + " h seguidas sem bloqueio entre o nascer e o pôr do sol" : "" };
}
function m(r, s, t, u, v) {
var w = c(u), x = null;
for (var y = 0; y < (r || []).length; y++) { var z = Date.parse(r[y].t), A = (r[y].passoH || 1) * 3600000; if (s >= z && s < z + A) { x = r[y]; break; } }
var B = { status: "SEM DADOS", motivos: [], fonte: "previsao", hora: x ? x.t : null };
if (v && +v.ms >= 0 && v.ms !== "" && v.ms != null) {
B.fonte = "anemometro"; B.status = "LIBERADO";
(t || []).forEach(function (E) {
if (!(+E.limite > 0)) return;
var F = "anemômetro " + f(+v.ms) + " m/s · limite " + f(E.limite) + (E.nome ? " (" + E.nome + ")" : "");
if (+v.ms > +E.limite) { B.status = "SUSPENDER"; B.motivos.push(F); }
else if (+v.ms >= w.atencao * E.limite && B.status !== "SUSPENDER") { B.status = "ATENCAO"; B.motivos.push(F); }
});
if (x) { var C = j(x, [], u); if (C.estado === "bloqueado") { B.status = "SUSPENDER"; B.motivos = B.motivos.concat(C.motivos); } else if (C.estado === "atencao" && B.status === "LIBERADO") { B.status = "ATENCAO"; B.motivos = B.motivos.concat(C.motivos); } }
return B;
}
if (!x) return B;
var D = j(x, t, u);
B.status = D.estado === "bloqueado" ? "SUSPENDER" : D.estado === "atencao" ? "ATENCAO" : "LIBERADO";
B.motivos = D.motivos; B.rajadas = D.rajadas;
return B;
}
function n(r) { return String(Math.round(+r)); }
function o(r, s) {
s = s || {};
if (r === "melhor") return s.melhor ? "Melhor horário para os içamentos de hoje: das " + s.melhor.inicio + " às " + s.melhor.fim + " horas." : "Hoje não há janela segura para os içamentos.";
if (r === "liberado") return "Içamento " + (s.n || "") + " liberado. Vento na altura do gancho " + n(s.vento) + " metros por segundo. Limite " + n(s.limite) + ".";
if (r === "atencao") return "Atenção. Rajada de " + n(s.vento) + " metros por segundo, perto do limite de " + n(s.limite) + ".";
if (r === "suspender") return "Suspender o içamento. " + (s.motivo || ("Rajada de " + n(s.vento) + " metros por segundo agora, acima do limite de " + n(s.limite) + "."));
if (r === "neblina") return "Neblina. Visibilidade baixa no canteiro.";
if (r === "trovoada") return "Trovoada prevista. Suspender os içamentos.";
return "";
}
function p(r, s, t) {
return { fonte: r && r.fonte || null, consultadoEm: r && r.consultadoEm || null, lat: r && r.lat, lon: r && r.lon, hora: s && s.hora || null,
status: s && s.status || null, motivos: s && s.motivos ? s.motivos.slice(0, 4) : [], rajadas: s && s.rajadas ? s.rajadas.slice(0, 6) : [], fonteStatus: s && s.fonte || null, em: t ? new Date(t).toISOString() : null };
}
var q = { PREMISSAS: b, ventoNaAltura: h, rajadaNaAltura: i, avaliarHora: j, horasDoDia: k, janela: l, agora: m, frases: o, retrato: p };
a.IcarClima = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
