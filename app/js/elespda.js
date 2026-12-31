/*RA:7faa353353d0a89ad49fa32bfedaa65c:cd81c049954d00f7a47ab6319ab497b9*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(w, x) {
var y = typeof w === "string" ? w.trim() : w;
if (typeof y === "string" && /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(y)) y = y.replace(/\./g, "");
var z = typeof y === "string" ? Number(y.replace(",", ".")) : Number(y); return w != null && w !== "" && isFinite(z) ? z : x;
}
function e(w) { return Math.round(w * 100) / 100; }
function f(w) { return (Math.round(w * 100) / 100).toFixed(2).replace(".", ","); }
function g(w) { return (Math.round(w * 10) / 10).toFixed(1).replace(".", ","); }
function h(w) { if (!(w > 0)) return "0"; var x = Math.floor(Math.log(w) / Math.LN10), y = w / Math.pow(10, x); if (y >= 9.995) { y /= 10; x++; } return f(y) + " × 10" + String(x).split("").map(function (z) { return z === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(Number(z)); }).join(""); }
var i = {
I: { esfera: 20, malha: 5, descida: 10, ki: 0.08, imax: 200, imin: 3, wr: 10, pmin: 99, pmax: 99, i82: 10, isinal: 2.5 },
II: { esfera: 30, malha: 10, descida: 10, ki: 0.06, imax: 150, imin: 5, wr: 5.6, pmin: 97, pmax: 98, i82: 7.5, isinal: 1.875 },
III: { esfera: 45, malha: 15, descida: 15, ki: 0.04, imax: 100, imin: 10, wr: 2.5, pmin: 91, pmax: 95, i82: 5, isinal: 1.25 },
IV: { esfera: 60, malha: 20, descida: 20, ki: 0.04, imax: 100, imin: 16, wr: 2.5, pmin: 84, pmax: 95, i82: 5, isinal: 1.25 }
};
var j = { cobre: { r: 17.8e-9, a: 3.92e-3, g: 8920, c: 385 }, aluminio: { r: 29e-9, a: 4.0e-3, g: 2700, c: 908 } };
function k(w, x, y) {
var z = j[w] || j.cobre, A = x * 1e-6;
return (Math.exp(y * 1e6 * z.a * z.r / (A * A * z.g * z.c)) - 1) / z.a;
}
var l = ["IV", "III", "II", "I"];
function m(w) { return "ABNT NBR 5419-3:2026, " + w; }
function n(w, x) {
if (w === "I") return x > 500 ? Math.max(5, 0.03 * x - 10) : 5;
if (w === "II") return x > 800 ? Math.max(5, 0.02 * x - 11) : 5;
return 5;
}
function o(w, x) { return x / 2 >= w ? Infinity : w - Math.sqrt(w * w - x * x / 4); }
var p = { "127": { IV: 4, III: 2.5, II: 1.5, I: 0.8 }, "220": { IV: 6, III: 4, II: 2.5, I: 1.5 } };
var q = { L: 0, W: 0, H: 0, classe: "III", captacao: "malha", hHaste: 0.6, nx: 0, ny: 0, hObj: 0, material: "cobre", rho: 0, meio: "solido", condutores: 4, uso: "comum",
rede: "127", equip: "II", up: 0, tipoDps: "limitador", lc: 0.5, lcom: 0, dist: -1, up2: 0, critico: "nao", sinal: "sim",
uwFab: 0, dpsJunto: "nao", quadroJunto: "nao", coord: "nao" };
var r = ["L", "W", "H", "hHaste", "nx", "ny", "hObj", "rho", "condutores", "up", "lc", "lcom", "dist", "up2", "uwFab"];
function s(w) {
var x = {}; Object.keys(q).forEach(function (y) { x[y] = q[y]; });
Object.keys(w || {}).forEach(function (y) { if (w[y] !== "" && w[y] != null) x[y] = w[y]; });
r.forEach(function (y) { x[y] = d(x[y], q[y]); });
return x;
}
function t(w, x, y, z, A) {
var B = function (U) { return "ABNT NBR 5419-4:2026, " + U; };
var C = p[x.rede] || p["127"], D = x.uwFab > 0 ? x.uwFab : (C[x.equip] || C.II), E = x.critico === "sim";
var F = E ? 0.5 : 0.8, G = E ? "0,5" : "0,8", H = x.dist > 10, I = H || x.up2 > 0;
var J = x.dpsJunto === "sim", K = J ? 1 : F, L = e(K * D), M = J ? "Uw" : G + " × Uw";
var N = e(0.1 * y * x.lc + 0.1 * y * A * x.lcom);
var O = "encurtar os condutores, usar DPS com UP menor, ligar o DPS direto nos terminais do equipamento, usar o Uw do fabricante ou um DPS de duas portas (C.2.1.9)";
var P = { uw: D, lim: L, du: N, upf: null, upf2: null, longe: H, segundo: I };
w.premissa("Condutores de ligação dos DPS", "cobre 16 mm² no DPS classe I da entrada" + (I ? ", 6 mm² no classe II junto ao equipamento" : "") + "; " +
(x.lcom > 0 ? "até " + f(x.lc) + " m por polo mais " + f(x.lcom) + " m em condutor comum até a barra" : "cada polo ligado direto à barra, sem condutor comum, com até " + f(x.lc) + " m no total") +
"; fusível de preferência a disjuntor no ramal", B("Tabela 1, C.2.1.3 e C.3.3"));
if (x.sinal === "sim") w.premissa("DPS classe I nas linhas de sinal", "em cada linha metálica de sinal ou telecomunicação que entra, Iimp ≥ " + String(z.isinal).replace(".", ",") + " kA por condutor, ligado à mesma barra do DPS de energia", "ABNT NBR 5419-3:2026, 6.2.4.2; NBR 5419-1:2026, Tabela E.2; NBR 5419-4:2026, C.2.2");
if (x.tipoDps === "comutador") w.aviso("DPS comutador (centelhador): se o fabricante indicar tensão de arco, somar ao ΔU (NBR 5419-4:2026, C.2.1.3, nota 1).");
if (!(x.up > 0)) {
w.pendencia("Proteção dos equipamentos contra surtos NÃO verificada: informe o nível de proteção UP do DPS da entrada (catálogo do fabricante).");
if (H && !(x.up2 > 0)) w.ver("Equipamento a até 10 m do DPS (ou DPS adicional junto a ele)", x.dist, 10, "m", { norma: B("C.2.1.9, d"), soAviso: true, obs: "prever DPS adicional junto ao equipamento" });
return P;
}
P.upf = e(x.tipoDps === "comutador" ? Math.max(x.up, N) : x.up + N);
var Q = "UP " + f(x.up) + " kV e ΔU " + f(N) + " kV (0,1 kV por kA e por metro: " + f(y) + " kA × " + f(x.lc) + " m" + (x.lcom > 0 ? " + " + f(y * A) + " kA × " + f(x.lcom) + " m no trecho comum" : "") + ")" + (x.tipoDps === "comutador" ? "; comutador: vale o maior dos dois" : "");
if (I) {
var R = x.quadroJunto === "sim", S = e((R ? 1 : F) * C.III);
w.ver("UP/F do DPS de entrada ≤ " + (R ? "" : G + " × ") + "Uw dos quadros", P.upf, S, "kV", { norma: B("C.2.1.3, C.2.1.9 e Tabela A.1"), obs: Q + (P.upf > S ? ". Para atender: encurtar os condutores, usar DPS com UP menor ou, se o quadro protegido for o do próprio DPS, marcar essa opção" : "") });
if (x.up2 > 0) {
var T = e(0.1 * z.i82 * x.lc);
P.upf2 = e(x.up2 + T);
w.ver("UP/F do DPS junto ao equipamento ≤ " + M, P.upf2, L, "kV", { norma: B("C.2.1.9") + "; NBR 5419-1:2026, Tabela E.1", obs: "UP " + f(x.up2) + " kV e ΔU " + f(T) + " kV (" + String(z.i82).replace(".", ",") + " kA × " + f(x.lc) + " m); equipamento com Uw " + f(D) + " kV" + (J ? ", DPS nos terminais" : ", a até 10 m deste DPS") + (P.upf2 > L ? ". Para atender: " + O : "") });
if (x.coord !== "sim") w.pendencia("Coordenação de energia entre o DPS da entrada e o do equipamento não confirmada: pedir os dados ao fabricante (NBR 5419-4:2026, C.2.1.9 e C.3.4).");
} else w.ver("Equipamento a até 10 m do DPS (ou DPS adicional junto a ele)", x.dist, 10, "m", { norma: B("C.2.1.9, d"), soAviso: true, obs: "prever DPS classe II junto ao equipamento e informar o UP dele" });
} else {
w.ver("UP/F do DPS de entrada ≤ " + M + " do equipamento", P.upf, L, "kV", { norma: B("C.2.1.3 e C.2.1.9"), obs: Q + "; Uw " + f(D) + " kV (" + (x.uwFab > 0 ? "do fabricante" : "Tabela A.1") + ")" + (P.upf > L ? ". Para atender: " + O + ", ou pôr um segundo DPS junto ao equipamento" : "") });
if (x.dist < 0 && !J) w.pendencia("Informe a distância do DPS ao equipamento: a conta vale só para até 10 m (NBR 5419-4:2026, C.2.1.9).");
}
return P;
}
function u(w) {
var x = c(), y = s(w);
if (!(y.L > 0 && y.W > 0 && y.H > 0)) return x.invalido("ele-spda", "Informe o comprimento, a largura e a altura da edificação.");
if (y.L > 500 || y.W > 500 || y.H > 300) return x.invalido("ele-spda", "Medidas fora do esperado para uma edificação (confira se estão em metros).");
var z = i[y.classe]; if (!z) return x.invalido("ele-spda", "Escolha a classe do SPDA (I a IV).");
if (!(y.lc > 0) || y.lc > 10) return x.invalido("ele-spda", "Comprimento dos condutores do DPS: informe em metros, maior que zero (recomendado até 0,5 m).");
if (y.lcom < 0 || y.lcom > 10) return x.invalido("ele-spda", "Condutor comum do DPS até a barra: informe em metros (0 se cada polo vai direto).");
if (y.uwFab < 0 || y.uwFab > 20) return x.invalido("ele-spda", "O Uw do equipamento é em kV (exemplo: 1,5).");
if (y.up < 0 || y.up > 10 || y.up2 < 0 || y.up2 > 10) return x.invalido("ele-spda", "O nível de proteção UP do DPS é em kV (exemplo: 1,5).");
if (y.dist !== -1 && !(y.dist >= 0)) return x.invalido("ele-spda", "A distância do DPS ao equipamento não pode ser negativa.");
if (y.rho < 0 || y.hObj < 0) return x.invalido("ele-spda", "Resistividade do solo e altura dos equipamentos não podem ser negativas.");
var A = x.novo("ele-spda"), B, C;
var D = y.captacao !== "hastes", E = y.captacao !== "malha";
var F = Math.max(1, Math.ceil(y.L / z.malha - 1e-9)), G = Math.max(1, Math.ceil(y.W / z.malha - 1e-9)), H = y.L / F, I = y.W / G;
if (D) A.ver("Módulo da malha de captação ≤ máximo da classe", e(Math.max(H, I)), z.malha, "m", { norma: m("Tabela 2"), obs: F + " × " + G + " módulos de " + f(H) + " × " + f(I) + " m" });
var J = [], K = 0, L = 0, M = 0, N = null, O = y.hHaste - y.hObj;
if (E) {
if (!(y.hHaste > 0)) return x.invalido("ele-spda", "Informe a altura dos captores acima da cobertura.");
if (y.hHaste > 20) return x.invalido("ele-spda", "Captor com mais de 20 m sobre a cobertura: confira se a altura está em metros.");
var P = y.nx >= 1 ? Math.max(2, Math.round(y.nx)) : 0, Q = y.ny >= 1 ? Math.max(2, Math.round(y.ny)) : 0;
if ((y.nx >= 1 && Math.round(y.nx) < 2) || (y.ny >= 1 && Math.round(y.ny) < 2)) A.aviso("São no mínimo 2 captores em cada direção (um em cada borda): calculado com 2.");
if (P && Q) { K = P; L = Q; } else {
var R = null;
for (var S = P || 2; S <= (P || 200); S++) for (var T = Q || 2; T <= (Q || 200); T++) {
if (o(z.esfera, Math.sqrt(Math.pow(y.L / (S - 1), 2) + Math.pow(y.W / (T - 1), 2))) >= O - 1e-9) continue;
var U = Math.abs(y.L / (S - 1) - y.W / (T - 1));
if (!R || S * T < R.n || (S * T === R.n && U < R.d)) R = { x: S, y: T, n: S * T, d: U };
break;
}
K = R ? R.x : (P || 2); L = R ? R.y : (Q || 2);
}
N = { a: y.L / (K - 1), b: y.W / (L - 1) };
M = o(z.esfera, Math.sqrt(N.a * N.a + N.b * N.b));
for (B = 0; B < K; B++) for (C = 0; C < L; C++) J.push([-y.L / 2 + y.L * B / (K - 1), -y.W / 2 + y.W * C / (L - 1)]);
A.ver("Esfera rolante entre captores não toca " + (y.hObj > 0 ? "os equipamentos" : "a cobertura"), e(M), e(Math.max(0, O)), "m", { norma: m("Tabela 2 e A.2"), obs: "esfera R = " + z.esfera + " m; captores a cada " + f(N.a) + " × " + f(N.b) + " m, altura " + f(y.hHaste) + " m" + (y.hObj > 0 ? "; equipamentos com " + f(y.hObj) + " m" : "") });
} else if (y.hObj > 0) A.ver("Equipamentos acima da cobertura protegidos pela captação", e(y.hObj), 0, "m", { norma: "ABNT NBR 5419-1:2026, 8.3.3 e 8.4.1.1 (zona protegida ZPR 0B)", soAviso: true, obs: "a malha não protege o que fica acima dela: acrescentar captores junto aos equipamentos (opção \"Malha e captores\")" });
var V = Math.max(1, Math.ceil(y.L / z.descida - 1e-9)), W = Math.max(1, Math.ceil(y.W / z.descida - 1e-9)), X = 2 * (V + W), Y = Math.max(y.L / V, y.W / W);
var Z = [];
for (B = 0; B < V; B++) { Z.push([-y.L / 2 + y.L * B / V, -y.W / 2]); Z.push([y.L / 2 - y.L * B / V, y.W / 2]); }
for (C = 0; C < W; C++) { Z.push([y.L / 2, -y.W / 2 + y.W * C / W]); Z.push([-y.L / 2, y.W / 2 - y.W * C / W]); }
var _ = Math.max(2, Math.ceil(2 * (y.L + y.W) / z.descida - 1e-9));
A.ver("Distância entre condutores de descida ≤ máximo da classe", e(Y), z.descida, "m", { norma: m("5.4.3 e Tabela 5"), obs: X + " descidas, nos cantos e distribuídas nas fachadas" });
A.ver("Número de descidas ≥ mínimo pelo perímetro", _, X, "", { norma: m("5.4.3.1") });
var $ = y.H > z.descida + 1e-9 ? Math.ceil(y.H / z.descida - 1e-9) - 1 : 0;
var aa = X >= 3 ? 0.44 : 0.66, ba = y.meio === "ar" ? 1 : 0.5, ca = z.ki / ba * aa * y.H;
var da = Math.min.apply(null, Z.map(function (ya) { return Math.abs(ya[0]) + Math.abs(ya[1]); }));
if (!D && E) for (C = 1; C < L - 1; C++) {
var ea = -y.W / 2 + y.W * C / (L - 1);
var fa = Math.min.apply(null, Z.filter(function (ya) { return Math.abs(Math.abs(ya[0]) - y.L / 2) < 1e-6; }).map(function (ya) { return Math.abs(ya[1] - ea); }));
da = Math.max(da, y.L / 2 + fa);
}
var ga = z.ki / ba * aa * (y.H + da);
var ha = (y.meio === "ar" ? "ar" : "alvenaria/concreto") + " (ki " + f(z.ki) + ", kc " + f(aa) + ", km " + f(ba);
var ia = m("6.3.2, Equação 5 e Tabelas 11 a 13");
A.premissa("Distância de segurança no topo, junto às descidas", f(ca) + " m em " + ha + ", l " + f(y.H) + " m)", ia);
A.premissa("Distância de segurança no meio da cobertura", f(ga) + " m em " + ha + ", l " + f(y.H + da) + " m: altura mais o percurso até a descida)", ia);
A.aviso("Manter instalações metálicas, cabos e equipamentos afastados dos condutores do SPDA pelo menos " + f(ca) + " m junto às descidas e " + f(ga) + " m no meio da cobertura, ou fazer a equipotencialização. Descidas com essa mesma distância de portas e janelas (5.4.4.4).");
var ja = (y.L + 2) * (y.W + 2), ka = Math.sqrt(ja / Math.PI), la = n(y.classe, y.rho), ma = ka < la ? (la - ka) / 2 : 0;
A.ver("Eletrodo: raio médio do anel (+ hastes) ≥ comprimento mínimo l1", e(la), e(ka + 2 * ma), "m", { norma: m("5.5.2.3, 5.5.2.4 e Figura 3"), obs: "raio médio do anel " + f(ka) + " m" + (ma > 0 ? "; completar com haste vertical de " + f(ma) + " m em cada descida" : "") });
if (!(y.rho > 0) && (y.classe === "I" || y.classe === "II")) A.pendencia("Resistividade do solo não informada: nas classes I e II o comprimento mínimo do eletrodo depende dela (medir por Wenner).");
if (y.rho > 3000 && (y.classe === "I" || y.classe === "II")) A.aviso("Acima de 3.000 Ω·m o comprimento mínimo do eletrodo vem das Equações 1a e 1b (NBR 5419-3:2026, Figura 3, Nota 2).");
var na = y.material === "aluminio" ? 70 : 35;
A.premissa("Captação e descidas", (y.material === "aluminio" ? "alumínio " : "cobre ") + na + " mm²", m("5.7.2.1 e Tabela 7"));
A.premissa("Eletrodo de aterramento", "anel de cobre nu 50 mm², a 1 m das paredes e a 0,5 m ou mais de profundidade; a norma prefere a armadura da fundação, se puder ser usada", m("5.5.2.1, 5.5.3 e Tabela 8"));
A.premissa("Equipotencialização no nível do solo", "barra principal (BEP) de cobre 50 mm², ligada ao aterramento com cobre 50 mm²; instalações metálicas à barra com cobre 6 mm²" + (Math.max(y.L, y.W) > 20 ? "; lado com mais de 20 m: mais de uma barra interligada ou barra em anel" : ""), m("6.2.2 e Tabelas 9 e 10") + "; NBR 5419-4:2026, Tabela 1 (com DPS vale a seção maior)");
if (y.material === "aluminio") A.aviso("Alumínio não pode ser enterrado: a passagem para o cobre é feita no conector de ensaio, com conexão bimetálica.");
var oa = Math.max(2, Math.round(y.condutores)), pa = Math.max(12.5, 0.5 * z.imax / oa);
A.premissa("DPS classe I na entrada de energia", "Iimp ≥ " + String(e(pa)).replace(".", ",") + " kA por condutor (" + oa + " condutores; metade dos " + z.imax + " kA vai para o aterramento; só a linha de energia; mínimo de 12,5 kA)", "ABNT NBR 5419-1:2026, E.2.1.4, E.2.3.1 e Tabela E.1 (informativo); classe I obrigatória quando há SPDA (NBR 5419-4:2026, C.1.7)");
var qa = t(A, y, pa, z, oa);
A.premissa("Nível de proteção " + y.classe, "descargas de " + z.imin + " a " + z.imax + " kA; " + z.pmin + " % acima do mínimo (captação) e " + z.pmax + " % abaixo do máximo (componentes)", "ABNT NBR 5419-1:2026, 8.2 e Tabelas 3, 4 e 5");
var ra = k(y.material, na, z.wr);
A.premissa("Aquecimento do condutor com toda a descarga num só caminho", "+" + Math.round(ra) + " K em " + na + " mm² (" + String(z.wr).replace(".", ",") + " MJ/Ω)", "ABNT NBR 5419-1:2026, Anexo D, Equação D.7 e Tabela D.2 (informativo)");
A.premissa("Inspeção", y.uso === "especial" ? "anual (área classificada, explosivos, material tóxico, corrosão severa ou serviço essencial)" : "a cada 3 anos (demais estruturas)", m("7.3.2"));
A.premissa("Fixação dos condutores", "a cada 1 m nos trechos horizontais e 1,5 m nos verticais; conexão de ensaio a cerca de 1,5 m do solo em cada descida", m("5.4.6.1 e 5.6.2.2"));
if (y.H > 60) A.pendencia("Edificação com mais de 60 m: proteger contra descargas laterais os 20 % superiores da altura, na parte acima de 60 m, pela esfera rolante do nível IV (NBR 5419-3:2026, 5.3.2.14.2). Não está dimensionada nem nos quantitativos.");
A.aviso("Tensões de toque e passo: onde pessoas puderem ficar a até 3 m das descidas, contra o toque, isolar a descida (3 mm de polietileno reticulado); a isolação não protege contra o passo, que pede barreira com sinalização ou eletrodo reticulado com raio mínimo de 3 m. Dispensa: piso isolante ou 10 ou mais descidas naturais (NBR 5419-3:2026, Seção 8).");
A.aviso("Projeto para cobertura plana e SPDA não isolado. Cobertura ou parede combustível pede afastadores ou SPDA isolado (5.1.2 e 5.3.2.15); área classificada ou com explosivos pede o Anexo D, que não está coberto.");
var sa = [];
if (E) for (C = 1; C < L - 1; C++) {
var ta = -y.W / 2 + y.W * C / (L - 1), ua = false;
if (D) for (B = 1; B < G; B++) if (Math.abs(-y.W / 2 + B * I - ta) < 0.05) ua = true;
if (!ua) sa.push(ta);
}
var va = 2 * (y.L + y.W) + (D ? (F - 1) * y.W + (G - 1) * y.L : 0) + sa.length * y.L;
var wa = 2 * (y.L + 2 + y.W + 2) + X * 1.5;
var xa = { captacao: va, hastes: J.length, hHaste: E ? y.hHaste : 0, descidas: X * (y.H + 0.5), aneisInt: $ * 2 * (y.L + y.W), anel: wa, hastesTerra: ma > 0 ? X : 0, lv: ma, ensaios: X, fixacoes: Math.ceil((va + $ * 2 * (y.L + y.W)) / 1) + Math.ceil(X * y.H / 1.5) };
return A.fechar({ assinatura: x.assinatura(y), e: y, classe: y.classe, K: z, malha: D ? { mx: F, my: G, dx: H, dy: I } : null,
hastes: J, nx: K, ny: L, hHaste: E ? y.hHaste : 0, flecha: E ? M : null, descidas: Z, nd: X, sx: V, sy: W, aneis: $,
ligacoes: sa, s: ca, sMeio: ga, re: ka, l1: la, lv: ma, cabo: na, iimp: pa, dps: qa, dT: ra, quant: xa });
}
var v = { calcular: u, aquecimento: k, l1: n, flecha: o, cien: h, CLASSES: i, PADRAO: q };
a.EleSpda = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
