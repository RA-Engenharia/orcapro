/*RA:794b2133a20a0d1f935d257ff7fa62a4:b91a836b747cfd7c8cfe8679586da282*/
(function (a) {
"use strict";
function b(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function c(v) { return Array.isArray(v) ? v : []; }
function d(v, w) { return Number(v).toFixed(w == null ? 2 : w).replace(".", ","); }
function e(v) { var w = String(v == null ? "" : v).trim().replace(/\s/g, ""); if (!w) return null; if (w.indexOf(",") >= 0) w = w.replace(/\./g, "").replace(",", "."); var x = Number(w); return isFinite(x) ? x : NaN; }
var f = { sigAdm: [null, 20, 1000, "Tensão admissível (kPa)"], prof: [0, 0, 3, "Topo abaixo do pé da parede (m)"], fck: [25, 20, 50, "fck do concreto (MPa)"], cob: [4, 2.5, 7, "Cobrimento (cm)"], larguraMin: [0.4, 0.3, 3, "Largura mínima (m)"], hBase: [null, 0.1, 2, "Altura, se quiser fixar (m)"], borda: [0.3, 0, 2, "Borda além da parede (m)"], cargaPiso: [2.5, 0, 20, "Carga do piso térreo (kN/m²)"],
estPasso: [null, 5, 30, "Passo do estribo, se quiser fixar (cm)"], estD: [0.25, 0.15, 1.2, "Diâmetro da estaca (m)"], estL: [null, 1, 40, "Comprimento da estaca (m)"], estCarga: [null, 10, 5000, "Carga admissível da estaca (kN)"], vaoMax: [3, 1.2, 8, "Distância máxima entre blocos (m)"], vigaB: [null, 0.12, 1, "Largura da viga, se quiser fixar (m)"], vigaH: [null, 0.2, 2, "Altura da viga, se quiser fixar (m)"], soloProf: [1, 0.3, 20, "Cota de apoio no furo (m)"] };
var g = [["corrida", "Sapata corrida", "Faixa de concreto sob cada parede. Solo firme perto da superfície."], ["radier", "Radier", "Uma laje só, apoiada no chão. Casa pequena ou solo mais fraco e uniforme."], ["baldrame", "Baldrame com blocos e estacas", "Viga sob a parede, blocos e estacas. Solo ruim em cima e firme embaixo."]];
function h() { var v = []; try { c(a.Gestao && Gestao._sdRegs ? Gestao._sdRegs() : []).forEach(function (w) { c(w.furos).forEach(function (x) { v.push({ id: w.id + "|" + x.id, nome: (w.nome || "Sondagem") + ", " + (x.nome || x.id), furo: x }); }); }); } catch (w) {} return v; }
function i(v) { var w = h(); return w.filter(function (x) { return x.id === v.furo; })[0] || w[0] || null; }
function j(v) { var w = {}, x = [], y; v = v || {}; for (y in f) { var z = v[y] === undefined ? f[y][0] : (typeof v[y] === "number" ? v[y] : e(v[y])); if (z == null) { w[y] = f[y][0]; continue; } if (!isFinite(z) || z < f[y][1] || z > f[y][2]) { x.push(f[y][3] + ": use de " + String(f[y][1]).replace(".", ",") + " a " + String(f[y][2]).replace(".", ",") + "."); w[y] = f[y][0]; } else w[y] = z; } return { v: w, erros: x }; }
function k(v, w, x) {
var y = a.SolosProntos, z, A; if (!y) return { ok: false, motivo: "A tabela de solos não carregou." };
if (v.solo === "valor") return w.sigAdm > 0 ? { ok: true, sigAdm: w.sigAdm, kv: y.kvDe(w.sigAdm), avisos: [], origem: "valor informado pelo projetista", nome: "Valor informado" } : { ok: false, motivo: "Informe a tensão admissível do solo." };
if (v.solo === "spt") { A = i(v); if (!A) return { ok: false, motivo: "Esta obra não tem sondagem. Importe a sondagem em Terreno ou escolha o solo pelo nome." }; z = y.doSPT(A.furo, w.soloProf, x); if (z.ok) z.origem = "sondagem, " + A.nome + ", N " + d(z.N, 0); }
else { if (!v.soloTipo || !v.soloEstado) return { ok: false, motivo: "Escolha o solo e o estado dele." }; z = y.porNome(v.soloTipo, v.soloEstado); if (z.ok) z.origem = "pelo nome, " + z.nome.toLowerCase() + " " + z.estado; }
if (z.ok && !(z.sigAdm > 0)) return { ok: false, motivo: z.nome + (z.estado ? " " + z.estado : "") + " não aceita fundação rasa sem ensaio. Use baldrame com blocos e estacas, ou informe a tensão de um ensaio.", avisos: z.avisos };
return z;
}
function l(v, w, x, y) {
var z = a.Sondagem, A, B, C = null; if (!z || !v) return null; if (y === "cravada") { A = z.capacidade(v, x, { dFuste: w, dPonta: w }, { F1: 1.75, F2: 3.5, FS: 2 }); B = A.Qadm; }
else { A = z.capacidade(v, x, { dFuste: w, dPonta: w, ignorarTopo: 1 }, { F1: 3.5, F2: 7, FS: 2 }); C = 0.85 * 25000 / (1.4 * 3.1) * Math.PI * w * w / 4; B = Math.min((A.aoki.Ql + Math.min(A.aoki.Qp, A.aoki.Ql)) / 2, C); }
return { carga: Math.floor(B), max: C, critico: A.criticoPonta, ponta: A.camadaPonta };
}
function m(v, w) {
if (v.estDe !== "spt") return w.estCarga > 0 ? { ok: true, carga: w.estCarga, L: w.estL, origem: "informada pelo projetista", avisos: [] } : { ok: false, motivo: "Informe a carga admissível da estaca ou calcule pela sondagem." };
var x = i(v); if (!x) return { ok: false, motivo: "Esta obra não tem sondagem. Importe a sondagem em Terreno ou informe a carga da estaca." }; if (!(w.estL > 0)) return { ok: false, motivo: "Informe o comprimento da estaca." };
if (w.estL > (Number(x.furo.fim) || 0) - 0.5) return { ok: false, motivo: "O furo vai até " + d(x.furo.fim || 0, 1) + " m: a estaca precisa parar pelo menos 50 cm antes." };
var y = l(x.furo, w.estD, w.estL, v.estTipo); if (!y || !(y.carga >= 10)) return { ok: false, motivo: "Com esse comprimento a sondagem não dá carga para a estaca. Aumente o comprimento." };
return { ok: true, carga: y.carga, max: y.max, L: w.estL, origem: "sondagem, " + x.nome + ", estaca " + (v.estTipo === "cravada" ? "pré-moldada cravada" : "escavada"), avisos: (y.critico ? ["A ponta da estaca para em solo orgânico: mude o comprimento."] : []).concat(["Carga da estaca por método semiempírico: conferir com prova de carga ou com o executor, NBR 6122."]) };
}
function n(v, w, x) {
var y = a.AlvFundacao, z = j(x), A = z.v, B, C, D, E, F; if (!x || !x.tipo || !y) return null; if (z.erros.length) return { ok: false, erros: z.erros, avisos: [], pecas: [], tipo: x.tipo };
var G = y.doCalculo(v, w); B = { tipo: x.tipo, fck: A.fck, cob: A.cob, prof: A.prof, hBase: A.hBase, larguraMin: A.larguraMin, borda: A.borda, cargaPiso: A.cargaPiso, vaoMax: A.vaoMax, vigaB: A.vigaB, vigaH: A.vigaH };
function H(K, L) { return { ok: false, falta: true, tipo: x.tipo, erros: [K], avisos: L || [], pecas: [] }; }
if (x.tipo === "baldrame") { D = m(x, A); if (!D.ok) return H(D.motivo); B.estaca = { d: A.estD, tipo: x.estDe === "spt" && x.estTipo !== "cravada" ? "escavada" : x.estTipo || "escavada", carga: D.carga, L: D.L, cargaMax: D.max || null, gaiola: x.estGaiola || "espiral", armar: x.estArmar || "arranque", passo: A.estPasso || null }; C = y.calcular(G, B); C.origemEstaca = D.origem; }
else {
F = 0.6; if (x.tipo === "radier") { var I = { x: [], z: [] }; G.paredes.forEach(function (K) { I.x.push(K.o[0], K.o[0] + K.dir[0] * K.L); I.z.push(K.o[1], K.o[1] + K.dir[1] * K.L); }); F = Math.min(Math.max.apply(null, I.x) - Math.min.apply(null, I.x), Math.max.apply(null, I.z) - Math.min.apply(null, I.z)); }
for (E = 0; E < (x.solo === "spt" && x.tipo === "corrida" ? 6 : 1); E++) { D = k(x, A, F); if (!D.ok) return H(D.motivo, D.avisos); B.sigAdm = D.sigAdm; B.kv = D.kv; C = y.calcular(G, B); if (x.tipo === "corrida") { var J = Math.max.apply(null, C.pecas.map(function (K) { return K.A; }).concat([F])); if (J <= F + 1e-6) break; F = J; } }
C.origemSolo = D.origem; C.solo = D;
}
C.avisos = c(D.avisos).concat(C.avisos); return C;
}
var o = {
NUM: f, valores: j, solo: k, estacaSPT: l, estaca: m, calcular: n,
resultado: function (v, w, x) { var y = null; try { y = n(v, w, x); } catch (z) { y = null; } return y && y.quant && !y.falta ? y : null; },
montar: function (v, w) {
var x = this, y = w.f || {}, z = a.SolosProntos, A = j(y).v; this._o = w; this._z = v;
function B(F, G) { return '<label class="fu-c"><span>' + b(f[F][3]) + '</span><input class="inp" inputmode="decimal" data-fund="' + F + '" value="' + b(y[F] != null ? String(y[F]).replace(".", ",") : (f[F][0] == null ? "" : String(f[F][0]).replace(".", ","))) + '" placeholder="' + b(G || "") + '"></label>'; }
function C(F, G, H, I) { var J = y[F] == null ? I : y[F]; return '<label class="fu-c"><span>' + b(G) + '</span><select class="inp" data-fund="' + F + '">' + H.map(function (K) { return '<option value="' + b(K[0]) + '"' + (String(K[0]) === String(J) ? " selected" : "") + ">" + b(K[1]) + "</option>"; }).join("") + "</select></label>"; }
var D = h(), E = '<div class="fu-t" role="radiogroup" aria-label="Tipo de fundação">' + g.map(function (F) { return '<button type="button" role="radio" aria-checked="' + (y.tipo === F[0]) + '" data-fund-tipo="' + F[0] + '">' + u(F[0]) + "<b>" + b(F[1]) + "</b><span>" + b(F[2]) + "</span></button>"; }).join("") + "</div>";
if (y.tipo) {
E += '<div class="fu-f">';
if (y.tipo !== "baldrame") {
E += C("solo", "Solo", [["nome", "Escolher pelo nome"], ["spt", "Usar a sondagem (SPT)"], ["valor", "Digitar a tensão"]], "nome");
if ((y.solo || "nome") === "nome") { E += C("soloTipo", "Tipo de solo", [["", "Escolha"]].concat(z ? z.tipos().map(function (F) { return [F.id, F.nome]; }) : []), ""); E += C("soloEstado", "Estado", [["", "Escolha"]].concat(z && y.soloTipo ? z.estados(y.soloTipo).map(function (F) { return [F.id, F.nome]; }) : []), ""); }
if (y.solo === "spt") E += (D.length ? C("furo", "Furo", D.map(function (F) { return [F.id, F.nome]; }), D[0].id) : "") + B("soloProf");
if (y.solo === "valor") E += B("sigAdm");
E += y.tipo === "corrida" ? B("prof") + B("larguraMin") + B("hBase", "o programa escolhe") : B("borda") + B("cargaPiso") + B("hBase", "o programa escolhe");
} else {
E += C("estDe", "Carga da estaca", [["valor", "Digitar"], ["spt", "Calcular pela sondagem (SPT)"]], "valor");
if (y.estDe === "spt") E += (D.length ? C("furo", "Furo", D.map(function (F) { return [F.id, F.nome]; }), D[0].id) : "") + C("estTipo", "Estaca", [["escavada", "Escavada (trado)"], ["cravada", "Pré-moldada cravada"]], "escavada"); else E += B("estCarga") + C("estTipo", "Estaca", [["escavada", "Escavada (trado) ou Strauss"], ["helice", "Hélice contínua"], ["cravada", "Pré-moldada cravada"]], "escavada");
if (y.estTipo !== "cravada" && a.EstacaGaiola) E += C("estGaiola", "Gaiola da estaca", a.EstacaGaiola.TIPOS, "espiral") + C("estArmar", "Ferro da estaca", [["arranque", "Só o necessário"], ["inteira", "Até a ponta"]], "arranque") + (y.estGaiola === "soltas" ? "" : B("estPasso", "automático"));
E += B("estD") + B("estL") + B("vaoMax") + B("prof") + B("vigaB", "o programa escolhe") + B("vigaH", "o programa escolhe");
}
E += B("fck") + B("cob") + "</div>" + '<div data-fund-res="1"></div>';
} else E += '<p class="muted">Escolha o tipo para calcular com a carga que cada parede leva até o chão.</p>';
v.innerHTML = '<div class="fu">' + E + "</div>";
[].forEach.call(v.querySelectorAll("[data-fund-tipo]"), function (F) { F.addEventListener("click", function () { y.tipo = F.getAttribute("data-fund-tipo"); w.gravar(y); x.montar(v, w); var G = v.querySelector('[aria-checked="true"]'); if (G) G.focus({ preventScroll: true }); }); });
[].forEach.call(v.querySelectorAll("[data-fund]"), function (F) { F.addEventListener("change", function () { var G = F.getAttribute("data-fund"); y[G] = F.value; if (G === "soloTipo") y.soloEstado = ""; w.gravar(y); if (F.tagName === "SELECT") { x.montar(v, w); var H = v.querySelector('[data-fund="' + G + '"]'); if (H) H.focus({ preventScroll: true }); } else x.pintar(); }); });
if (y.tipo) this.pintar(); return true;
},
pintar: function () {
var v = this._o, w = this._z && this._z.querySelector("[data-fund-res]"), x = this, y = a.AlvFundacaoDes, z = v.f, A; if (!w) return;
try { A = this._R = n(v.E, v.r, z); } catch (L) { A = this._R = { ok: false, erros: ["O cálculo da fundação parou: " + (L && L.message) + "."], avisos: [], pecas: [] }; }
var B = "", C = A.quant, D = A.op ? A.op.sigAdm : 0; if (A.solo && A.solo.sigAdm) B += '<p class="muted" data-fund-solo="1">Solo: tensão admissível ' + d(A.solo.sigAdm, 0) + " kPa, " + b(A.origemSolo) + ".</p>"; if (A.origemEstaca) B += '<p class="muted">Estaca Ø ' + d(A.op.estaca.d * 100, 0) + " cm: carga admissível " + d(A.op.estaca.carga, 0) + " kN, " + b(A.origemEstaca) + "." + (A.estaca && A.estaca.ferro && A.estaca.ferro.ok ? " Ferro da estaca: " + b(A.estaca.ferro.texto) + "." : "") + "</p>";
B += '<div class="st' + (A.ok ? "" : A.falta ? " av" : " ruim") + '" data-fund-sit="1">' + (A.ok ? "<b>" + b(q(A)) + "</b>" : "<b>" + (A.falta ? "Falta um dado" : "A fundação não passa") + '</b><ul data-fund-erros="1">' + A.erros.slice(0, 8).map(function (L) { return "<li>" + b(L) + "</li>"; }).join("") + "</ul>") + "</div>";
if (C && y) {
var E = y.modos(A), F = E.some(function (L) { return L.id === x._modo; }) ? this._modo : E[0].id, G = y.planta(A, { modo: F, sel: this._sel });
B += '<div class="rs"><button type="button" class="btn sm primary" data-fund-bt="desenhar"' + (A.ok ? "" : " disabled") + '>Desenhar no projeto</button><span class="muted">Sai também no memorial e no caderno de montagem.</span></div>' +
'<div class="fu-g"><div><div class="mp-t"><b>' + b(G.titulo) + "</b>" + '<label class="mp-s"><span>Mostrar</span><select class="inp" data-fund-modo="1">' + E.map(function (L) { return '<option value="' + L.id + '"' + (L.id === F ? " selected" : "") + ">" + b(L.nome) + "</option>"; }).join("") + "</select></label></div>" + '<div class="fu-p">' + G.svg + '</div><div class="fu-e"><span>' + d(G.min, G.casas) + '</span><i style="background:' + p(G) + '"></i><span>' + d(G.max, G.casas) + " " + b(G.un) + (G.limite ? ", o limite" : "") + "</span></div></div>";
var H = Math.max(0, A.pecas.map(function (L) { return L.id; }).indexOf(this._sel)), I = y.dadosCorte(A, H); B += '<div><div class="mp-t"><b>' + b(I.titulo) + '</b></div><div class="fu-p">' + y.corte(A, H) + "</div><ul class=\"mp-n\">" + I.linhas.map(function (L) { return "<li>" + b(L) + "</li>"; }).join("") + "</ul></div></div>";
B += t(A, D);
B += '<p class="muted" data-fund-quant="1">Concreto ' + d(C.concreto, 1) + " m³, lastro " + d(C.lastro, 1) + " m³, fôrma " + d(C.forma, 0) + " m², aço " + d(C.aco, 0) + " kg" + (C.estacas ? ", " + C.estacas + " estacas" : "") + ".</p>";
}
if (c(A.avisos).length) B += '<h4>Conferir</h4><div class="st av"><ul data-fund-avisos="1">' + A.avisos.map(function (L) { return "<li>" + b(L) + "</li>"; }).join("") + "</ul></div>";
B += '<p class="muted">Não faz: recalque por camadas nem recalque diferencial. O solo do fundo da vala é conferido na obra pelo engenheiro.</p>'; w.innerHTML = B;
var J = w.querySelector("[data-fund-modo]"); if (J) J.addEventListener("change", function () { x._modo = J.value; x.pintar(); });
[].forEach.call(w.querySelectorAll("[data-fund-peca]"), function (L) { L.addEventListener("click", function () { x._sel = L.getAttribute("data-fund-peca"); x.pintar(); }); });
var K = w.querySelector('[data-fund-bt="desenhar"]'); if (K) K.addEventListener("click", function () { v.desenhar(x._R); });
},
CSS: ".fu-t{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin:4px 0 14px}.fu-t button{display:grid;grid-template-columns:54px 1fr;column-gap:10px;text-align:left;font:inherit;color:inherit;background:none;border:1px solid var(--borda,#ccd);border-radius:8px;padding:10px;cursor:pointer}.fu-t button svg{grid-row:1/3;width:54px;height:54px}.fu-t button span{font-size:12px;opacity:.78;line-height:1.35}.fu-t button:hover{border-color:currentColor}.fu-t button[aria-checked=true]{border-color:var(--verde,#1f7a3a);box-shadow:inset 0 0 0 1px var(--verde,#1f7a3a)}.fu-f{display:grid;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));gap:8px 14px;align-items:end;margin-bottom:12px}.fu-c{display:grid;gap:3px;font-size:12.5px}.fu-c .inp{width:100%;min-width:0}.fu-g{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:16px;margin-bottom:10px}@media(max-width:1100px){.fu-g{grid-template-columns:1fr}}.fu-p{border:1px solid var(--borda,#ccd);border-radius:8px;overflow:hidden;background:#fff}.fu-p svg{display:block}.fu-p [data-fund-peca]{cursor:pointer}.fu-e{display:flex;gap:8px;align-items:center;font-size:12px;margin-top:6px;font-variant-numeric:tabular-nums}.fu-e i{flex:1;height:10px;border-radius:3px}"
};
function p(v) { var w = a.AlvMapa, x = [], y; if (!w) return "none"; for (y = 0; y <= 10; y++) x.push(w.cor(v.min + (v.max - v.min) * y / 10, v.mapa)); return "linear-gradient(90deg," + x.join(",") + ")"; }
function q(v) {
if (v.tipo === "corrida") { var w = v.pecas.map(function (y) { return y.A; }), x = v.pecas.map(function (y) { return y.h; }); return "Passa: sapatas de " + r(w) + " cm de largura e " + r(x) + " cm de altura."; }
if (v.tipo === "radier") return "Passa: radier de " + d(v.h * 100, 0) + " cm, com até " + d(v.pressao, 0) + " kPa no solo e " + d(v.wmax * 1000, 1) + " mm de afundamento.";
return "Passa: " + v.blocos.length + " blocos, " + v.nEstacas + " estacas, vigas de " + r(v.pecas.map(function (y) { return y.b; })) + " x " + r(v.pecas.map(function (y) { return y.h; })) + " cm.";
}
function r(v) { var w = Math.min.apply(null, v) * 100, x = Math.max.apply(null, v) * 100; return x - w < 0.05 ? d(w, 0) : d(w, 0) + " a " + d(x, 0); }
function s(v, w) { return '<div class="rol"><table class="tbl" data-fund-tab="1"><thead><tr>' + v.map(function (x, y) { return "<th" + (y && !x.t ? ' class="n"' : "") + ">" + b(x.t || x) + "</th>"; }).join("") + "</tr></thead><tbody>" + w.map(function (x) { return "<tr>" + x.map(function (y, z) { return "<td" + (z && !v[z].t ? ' class="n"' : "") + ">" + b(y) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"; }
function t(v) {
if (v.tipo === "corrida") return s(["Parede", "Largura (cm)", "Altura (cm)", "Carga (kN/m)", "Solo (kPa)", "Com vento (kPa)", { t: "Ferro atravessado" }, { t: "Corrido embaixo" }, { t: "Corrido em cima" }], v.pecas.map(function (w) { return [w.nome, d(w.A * 100, 0), d(w.h * 100, 0), d(w.N, 1), d(w.tensao, 0), w.tensaoVento == null ? "-" : d(w.tensaoVento, 0), w.principal.texto || "não cabe", w.longo.inf ? w.longo.inf.texto : "-", w.longo.sup ? w.longo.sup.texto : "-"]; }));
if (v.tipo === "radier") return s([{ t: "Camada" }, "Momento (kN·m/m)", "Aço calculado (cm²/m)", "Aço mínimo (cm²/m)", { t: "Ferro" }], ["ix", "iz", "sx", "sz"].filter(function (w) { return v.ferro[w]; }).map(function (w) { var x = v.ferro[w]; return [x.nome, d(x.M, 1), d(x.AsCalc, 2), d(x.AsMin, 2), x.texto || "não cabe"]; }));
return s(["Viga", "Seção (cm)", "Vão maior (m)", "M embaixo (kN·m)", "M em cima (kN·m)", { t: "Embaixo" }, { t: "Em cima" }, { t: "Estribo" }], v.pecas.map(function (w) { return [w.nome, d(w.b * 100, 0) + " x " + d(w.h * 100, 0), d(w.vao, 2), d(w.Mi, 1), d(w.Ms, 1), w.inf ? w.inf.texto : "não cabe", w.sup ? w.sup.texto : "não cabe", w.estribo ? w.estribo.texto : "não passa"]; })) +
s(["Bloco", { t: "Paredes" }, "Carga (kN)", "Estacas", "Por estaca (kN)", { t: "Medidas (cm)" }, { t: "Ferro" }], v.blocos.map(function (w) { return [w.nome, w.paredes.join(", "), d(w.R, 0), w.estacas, d(w.porEstaca, 0), d(w.A * 100, 0) + " x " + d(w.B * 100, 0) + " x " + d(w.h * 100, 0), w.ferro || "-"]; }));
}
function u(v) {
var w = '<svg viewBox="0 0 54 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">', x = '<path d="M22 4h10v22H22z" fill="#9db7dd" fill-opacity=".55"/><path d="M22 11h10M22 18h10"/>';
if (v === "corrida") return w + x + '<path d="M8 26h38v12H8z" fill="#9aa3af" fill-opacity=".6"/><path d="M3 44h48" stroke-dasharray="4 3"/></svg>';
if (v === "radier") return w + '<path d="M8 6h8v20H8zM38 6h8v20h-8z" fill="#9db7dd" fill-opacity=".55"/><path d="M3 26h48v9H3z" fill="#9aa3af" fill-opacity=".6"/><path d="M3 42h48" stroke-dasharray="4 3"/></svg>';
return w + x.replace("v22", "v14").replace("M22 18h10", "") + '<path d="M4 18h46v7H4z" fill="#9aa3af" fill-opacity=".6"/><path d="M9 25h13v8H9zM32 25h13v8H32z" fill="#9aa3af" fill-opacity=".6"/><path d="M13 33v17h5V33M36 33v17h5V33"/></svg>';
}
a.AlvFundacaoUI = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
