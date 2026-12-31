/*RA:03dcee216e0207a24f7b60274c154529:a371a3b2b8a1382fbe19397214b160cc*/
(function (a) {
"use strict";
function b(B) { return Array.isArray(B) ? B : []; }
function c(B) { return B == null ? "" : String(B); }
function d(B) { return c(B).replace(/[&<>"]/g, function (C) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[C]; }); }
function e(B) { var C = c(B).trim().replace(/\s/g, ""); if (!C) return null; if (C.indexOf(",") >= 0) C = C.replace(/\./g, "").replace(",", "."); var D = Number(C); return isFinite(D) ? D : NaN; }
function f(B, C) { var D = Number(B); return isFinite(D) ? D.toFixed(C == null ? 2 : C).replace(".", ",") : "-"; }
function g(B) { return B == null ? "" : String(B).replace(".", ","); }
function h(B, C, D) { try { if (a.UI && UI.toast) UI.toast(B, C || "info", D); } catch (E) {} }
function i() { var B = a.BIM, C = B && B.editarEstado ? B.editarEstado() : null; return C ? C.estado : { caixas: [] }; }
function j(B) { var C = a.BIM; try { return a.BimEdit && C && C.familiaAvaliar ? BimEdit.vaosDasParedes(B, function (D, E, F) { return C.familiaAvaliar(D, E, F); }) : {}; } catch (D) { return {}; } }
function k(B) { var C = a.LicencaFuncao; return C && C.guarda ? C.guarda("estrutura", B) : true; }
function l() { try { var B = a.Gestao; if (B && B._bimSel && a.Store && a.Auth) return Store.obter(Auth.empresaId(), "obras", B._bimSel) || {}; } catch (C) {} return {}; }
function m() { var B = {}, C = null; try { if (a.Empresa && Empresa.dados) B = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) C = Empresa.logo(); } catch (D) {} return { d: B, logo: C }; }
var n = { material: "concreto", familia: "bc-M15-39", uso: "residencial", argamassa: "total", laje: "macica", lajeContinua: "sim", espLaje: 0.10, revPiso: null, q: null, qCob: null, telhado: null, revParede: null, vedacao: null, platibanda: 0, ventoAtivo: true, v0: null, categoria: "II", vizinhanca: "nao", s1: 1, s3: 1, fbk: "" };
var o = { espLaje: [0.05, 0.40, "Espessura da laje suposta (m)"], revPiso: [0, 10, "Revestimento de piso (kN/m²)"], q: [0.5, 20, "Carga de uso (kN/m²)"], qCob: [0, 20, "Carga na cobertura (kN/m²)"], telhado: [0, 5, "Telhado (kN/m²)"], revParede: [0, 3, "Revestimento da parede (kN/m²)"], vedacao: [0, 25, "Peso das paredes de vedação (kN/m³)"], platibanda: [0, 3, "Platibanda (m)"], v0: [30, 50, "Velocidade básica V0 (m/s)"], s1: [0.8, 2, "Fator S1"], s3: [0.6, 1.3, "Fator S3"] };
var p = { material: ["concreto", "ceramico"], uso: ["residencial", "escritorio", "loja", "deposito"], argamassa: ["total", "parcial"], laje: ["macica", "unidirecional"], lajeContinua: ["sim", "nao"], vizinhanca: ["nao", "sim"], categoria: ["I", "II", "III", "IV", "V"] };
function q(B) {
var C = {}, D = [], E; for (E in n) C[E] = n[E]; B = B || {};
Object.keys(p).forEach(function (G) { if (p[G].indexOf(B[G]) >= 0) C[G] = B[G]; });
if (B.familia) C.familia = String(B.familia);
if (B.ventoAtivo != null) C.ventoAtivo = !!B.ventoAtivo;
Object.keys(o).forEach(function (G) {
if (B[G] === undefined) return; var H = typeof B[G] === "number" ? B[G] : e(B[G]), I = o[G]; if (H == null) { C[G] = n[G]; return; }
if (!isFinite(H) || H < I[0] || H > I[1]) D.push(I[2] + ": use de " + f(I[0], I[0] % 1 ? 2 : 0) + " a " + f(I[1], I[1] % 1 ? 2 : 0) + "."); else C[G] = H;
});
C.fbk = c(B.fbk).trim(); if (C.fbk) { var F = C.fbk.split(/[;\/ ]+/).filter(Boolean).map(e); if (F.some(function (G) { return G == null || !isFinite(G) || G < 3 || G > 30; })) D.push("Bloco por pavimento: escreva o fbk de baixo para cima, separado por ponto e vírgula (exemplo: 8; 6; 4)."); else C.fbkLista = F; }
if (C.ventoAtivo && C.v0 == null) D.push("Informe a velocidade básica do vento V0 da região (mapa da NBR 6123) ou desligue o vento.");
return { ok: !D.length, f: C, erros: D };
}
function r(B, C, D, E) {
var F = null; try { F = B.alvFamilia || (E ? E(B) : null); } catch (H) {} var G = F && D ? D.familia(F) : null;
return G && s(G, C.material) ? F : C.familia;
}
function s(B, C) { return !!(B && B.funcao === "estrutural" && B.grupo === (C === "ceramico" ? "ceramico_estrutural" : "concreto")); }
function t(B, C) { return B && B.listarFamilias ? B.listarFamilias().filter(function (D) { return s(D, C); }) : []; }
function u(B) {
var C = a.AlvTipos && AlvTipos.PESO, D = 0; if (!C) return 0; b(B && B.tipoParede && B.tipoParede.camadas).forEach(function (E) { if (E.face !== "dentro" && E.face !== "fora") return; var F = Number(E.pesoM2); D += isFinite(F) && F > 0 ? F / 100 : (Number(E.e) || 0) * (C[E.material] || 0) / 100; }); return Math.round(D * 100) / 100;
}
var v = { "ra-caixa-dagua": "Caixa d'água", "hid-caixa-dagua": "Caixa d'água", "hid-reservatorio-tanque": "Reservatório tipo tanque", "hid-cisterna": "Cisterna", "hid-reservatorio-retangular": "Reservatório retangular",
"hid-boiler-eletrico": "Boiler elétrico", "hid-boiler-gas": "Boiler a gás", "hid-conjunto-reservatorios-motobomba": "Conjunto de reservatórios com motobomba", "hid-central-agua-boiler": "Central de água com boiler" };
function w(B) { return !!(B.faseDemolida && String(B.faseDemolida) !== "Nenhum"); }
function x(B) {
var C = a.BIM; return b(B && B.familias).filter(function (D) { return D && Object.prototype.hasOwnProperty.call(v, String(D.famId)) && !w(D); }).map(function (D) {
var E = {}, F = D.inst || {}; try { E = (C && C.familiaAvaliar ? C.familiaAvaliar(D.famId, D.tipoId, F) : {}).valores || {}; } catch (K) { E = {}; }
var G = Number(E.Volume_L != null ? E.Volume_L : E.Capacidade_L), H = Number(E.Diametro || E.Largura || E.Comprimento), I = Number(E.N_caixas || E.Quantidade_reservatorios), J = null;
if (I > 0) { J = I * (Number(E.Volume_caixa_L || E.Volume_L) || 0) + (Number(E.Volume_boiler_L) || 0); G = NaN; }
return { id: D.id, nome: v[String(D.famId)], junto_L: J, x: Number(D.x) || 0, y: Number(F.y != null ? F.y : D.y) || 0, z: Number(D.z) || 0, volume_L: isFinite(G) ? G : null, lado: isFinite(H) && H > 0.2 ? H : null };
});
}
function y(B, C, D, E) {
E = E || {}; var F = {}, G = a.AlvEstrutural, H = a.AlvUnidades, I = a.AlvAssentamento3D && AlvAssentamento3D.familiaDe;
var J = G.doModelo(B, C, { material: D.material, uso: D.uso, fbk: D.fbkLista || null, platibanda: D.platibanda, lajeTipo: D.laje, espLaje: D.espLaje, reservatorios: E.reservatorios || x(B), obra: E.obra || "", niveis: E.niveis || [],
cargas: { revPiso: D.revPiso, q: D.q, qCob: D.qCob, telhado: D.telhado, revParede: D.revParede, vedacao: D.vedacao }, vento: D.ventoAtivo ? { ativo: true, v0: D.v0, categoria: D.categoria, s1: D.s1, s3: D.s3, vizinhanca: D.vizinhanca === "sim" } : { ativo: false }, opcoes: { argamassa: D.argamassa, lajeContinua: D.lajeContinua !== "nao" },
revestDe: u, familiaDe: function (P) { var Q = r(P, D, H, I), R = null; try { R = P.alvFamilia || (I ? I(P) : null); } catch (S) {} if (R && R !== Q && s(H.familia(R), D.material === "ceramico" ? "concreto" : "ceramico")) F[P.id] = 1; return Q; }, larguraDe: function (P) { var Q = H.familia(P), R = Q && H.unidade(Q.pecas.inteiro); return R ? R.l : 0; }, moduloDe: function (P) { var Q = H.familia(P), R = Q && H.unidade(Q.pecas.inteiro); return R ? Math.round((R.c + 0.01) * 500) / 1000 : null; } });
var K = b(J.entrada && J.entrada.paredes).filter(function (P) { return F[P.id]; }).map(function (P) { return P.nome; }); if (K.length) J.avisos.unshift((K.length > 1 ? "Paredes " : "Parede ") + K.slice(0, 8).join(", ") + (K.length > 8 ? " e mais " + (K.length - 8) : "") + ": o desenho é de bloco " + (D.material === "ceramico" ? "de concreto" : "cerâmico") + " e o cálculo está em bloco " + (D.material === "ceramico" ? "cerâmico" : "de concreto") + ". Acerte o campo Bloco em Material ou o tipo da parede.");
if (!J.entrada) return { ok: false, m: J, r: null, erros: J.avisos.slice() };
var L = G.calcular(J.entrada), M = a.AlvMapa, N = M && L.vento && L.vento.ativo && b(L.trechos).length, O = N ? M.piorDesloc(J.entrada, L) : null;
if (N && (!O || O.incompleto)) L.avisos.push("Deslocamento com o vento não conferido em todas as direções" + (O ? ": " + O.incompleto : ". Faltam paredes de contraventamento."));
if (O && (O.max > O.limite + 1e-12 || O.usoEntre > 1 + 1e-9)) L.avisos.push("Deslocamento com o vento frequente acima do limite: topo com " + f(O.max * 1000, 1) + " mm (limite " + f(O.limite * 1000, 1) + ") e " + f(O.entre * 1000, 1) + " mm entre pavimentos (limite " + f(O.hEntre / 850 * 1000, 1) + "). Aumente ou distribua as paredes na direção do vento.");
return { ok: !!L.ok, m: J, r: L, erros: b(L.erros) };
}
function z() {
if (!a.document || document.getElementById("alvest-css")) return; var B = document.createElement("style"); B.id = "alvest-css";
B.textContent = ".alvest{font-size:13.5px;display:grid;grid-template-columns:minmax(270px,340px) minmax(0,1fr);gap:18px;align-items:start}@media(max-width:860px){.alvest{grid-template-columns:1fr}}.alvest fieldset{border:1px solid var(--borda,#ccd);border-radius:8px;padding:8px 12px 10px;margin:0 0 10px}.alvest legend{font-weight:600;padding:0 4px}.alvest .cp{display:grid;grid-template-columns:minmax(0,1fr) 118px;gap:8px;align-items:center;margin:5px 0;font-size:13px}.alvest .cp .inp{width:100%;min-width:0}.alvest .cp.lg{grid-template-columns:1fr}.alvest .rs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.alvest .st{padding:9px 12px;border-radius:8px;border-left:4px solid var(--verde,#1f7a3a);background:var(--fundo-2,rgba(0,0,0,.04));margin:0 0 12px;line-height:1.45}.alvest .st.ruim{border-left-color:var(--vermelho,#c0392b)}.alvest .st.av{border-left-color:var(--amarelo,#d99a1e)}.alvest ul{margin:4px 0 0;padding-left:18px}.alvest li{margin:2px 0}.alvest .rol{overflow:auto;max-height:46vh;margin:0 0 12px}.alvest table{width:100%;font-size:12.5px}.alvest td.n,.alvest th.n{text-align:right;font-variant-numeric:tabular-nums}.alvest tr.x td{color:var(--vermelho,#c0392b);font-weight:600}.alvest h4{margin:12px 0 6px}.alvest li .ac{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 9px}.alvest li .ac .btn{padding:3px 9px;font-size:12px;line-height:1.35}";
if (a.AlvMapaUI) B.textContent += AlvMapaUI.CSS; if (a.AlvFundacaoUI) B.textContent += AlvFundacaoUI.CSS; if (a.AlvFogoUI) B.textContent += AlvFogoUI.CSS; if (a.AlvLajeUI) B.textContent += AlvLajeUI.CSS;
document.head.appendChild(B);
}
var A = {
css: z, empresaApp: m, obraApp: l, PADRAO: n, ler: q, rodar: y, familiasDe: t, familiaPara: r,
_b: null, _x: null, _G: null,
registrar: function (B, C) { var D = this; this._G = C || null; B["alv-estrutural"] = function () { D.abrir(); return true; }; },
_chave: function () { var B = a.Gestao; return "raerp:alvestrutural:" + ((B && B._bimSel) || "avulso"); },
_carregar: function () { try { var B = JSON.parse(a.localStorage.getItem(this._chave()) || "null"); return B && typeof B === "object" ? B : {}; } catch (C) { return {}; } },
_gravar: function () { try { a.localStorage.setItem(this._chave(), JSON.stringify(this._b)); } catch (B) {} },
_niveis: function () { try { if (a.BimArqUI && BimArqUI.niveis) return b(BimArqUI.niveis()).map(function (B) { return { nome: B.nome, cota: B.elevacao }; }); } catch (B) {} return []; },
abrir: function () {
if (!a.UI || !a.AlvEstrutural || !a.AlvUnidades) { h("O cálculo da alvenaria não carregou. Recarregue a página.", "erro"); return false; }
z(); var B = this, C = a.JanelasFlut, D = document.querySelector('.modal-bg-min [data-alvest="raiz"]');
if (D && C && C.restaurar) { UI.fecharModal(); if (C.restaurar(D.closest(".modal-bg-min"))) { this._conferir(); this.resultado(); return true; } }
this._b = this._carregar(); this._x = null;
UI.modal("Alvenaria estrutural", '<div class="alvest" data-alvest="raiz" data-modal-largo="1"><div data-alvest="form"></div><div data-alvest="res"></div></div>', [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
var E = document.querySelector('[data-alvest="raiz"]'); if (!E) return false;
E.addEventListener("click", function (F) { var G = F.target && F.target.closest ? F.target.closest("[data-alvest-ac]") : null; if (G) B.acao(G.getAttribute("data-alvest-ac")); });
E.addEventListener("change", function (F) { if (F.target && F.target.getAttribute && F.target.getAttribute("data-alvest-folha")) { B._b.folha = F.target.value; B._gravar(); return; }
if (F.target && F.target.getAttribute && F.target.getAttribute("data-alvest-c")) { var G = F.target.getAttribute("data-alvest-c"); B.colher(); if (G === "material") { B._b.familia = (t(AlvUnidades, B._b.material)[0] || {}).id; } if (G === "material" || G === "ventoAtivo") B.form(); B._velho(); } });
E.addEventListener("pointerenter", function () { B._conferir(); });
this.form(); this.resultado(); return true;
},
_assina: function () { var B = i(); return JSON.stringify([b(B.caixas).filter(function (C) { return C && (C.tipo === "parede" || C.tipo === "laje"); }), B.familias || null, B.niveis || null]); },
_conferir: function () { var B = this._x; if (B && B.r && !B.velho && B.assin != null && B.assin !== this._assina()) { B.velho = true; this.resultado(); return true; } return false; },
_velho: function () { if (this._x) { this._x.velho = true; this.resultado(); } },
colher: function () { var B = this._b || {}; document.querySelectorAll("[data-alvest-c]").forEach(function (C) { B[C.getAttribute("data-alvest-c")] = C.type === "checkbox" ? !!C.checked : C.value; }); this._b = B; this._gravar(); return B; },
form: function () {
var B = document.querySelector('[data-alvest="form"]'), C = this._b, D = AlvUnidades, E = AlvEstrutural.CARGAS || {}; if (!B) return;
function F(K) { return C[K] === undefined ? n[K] : C[K]; }
function G(K, L, M, N) { return '<label class="cp' + (N ? " lg" : "") + '"><span>' + d(L) + '</span><select class="inp" data-alvest-c="' + K + '">' + M.map(function (O) { return '<option value="' + d(O[0]) + '"' + (String(F(K)) === String(O[0]) ? " selected" : "") + ">" + d(O[1]) + "</option>"; }).join("") + "</select></label>"; }
function H(K, L, M) { return '<label class="cp"><span>' + d(L) + '</span><input class="inp" inputmode="decimal" data-alvest-c="' + K + '" value="' + d(g(F(K))) + '" placeholder="' + d(M || "") + '"></label>'; }
var I = t(D, F("material")), J = F("uso");
B.innerHTML = '<fieldset><legend>Material</legend>' + G("material", "Bloco", [["concreto", "Concreto"], ["ceramico", "Cerâmico"]]) + G("familia", "Família, para a parede sem bloco estrutural", I.map(function (K) { return [K.id, K.rotulo]; }), true) + G("argamassa", "Argamassa", [["total", "Na face toda"], ["parcial", "Só nas laterais"]]) +
'<label class="cp lg"><span>fbk por pavimento, de baixo para cima (vazio: o programa escolhe)</span><input class="inp" data-alvest-c="fbk" value="' + d(F("fbk")) + '" placeholder="8; 6; 4"></label></fieldset>' +
"<fieldset><legend>Cargas</legend>" + G("uso", "Uso", [["residencial", "Residencial"], ["escritorio", "Escritório"], ["loja", "Loja"], ["deposito", "Depósito"]]) + H("q", "Carga de uso (kN/m²)", f(E[J] || 1.5, 1)) + H("revPiso", "Revestimento de piso (kN/m²)", f(E.revPiso, 1)) + H("qCob", "Uso na cobertura (kN/m²)", f(E.cobertura, 1)) + H("telhado", "Telhado (kN/m²)", f(E.telhado, 1)) + '<p class="muted" style="margin:-2px 0 6px">Telha cerâmica 0,7; colonial 0,85; fibrocimento até 5 mm 0,4; sem telhado 0.</p>' + H("revParede", "Revestimento da parede (kN/m²)", f(E.revParede, 2)) + '<p class="muted" style="margin:-2px 0 6px">Vazio: o peso das camadas de cada parede, com mínimo de ' + f(E.revParede, 2) + ".</p>" + H("vedacao", "Paredes de vedação (kN/m³)", f(E.vedacao, 0)) + H("platibanda", "Platibanda (m)", "0") +
G("laje", "Laje", [["macica", "Maciça"], ["unidirecional", "Vigota (menor vão)"]]) + G("lajeContinua", "Nas paredes internas", [["sim", "Laje contínua"], ["nao", "Só apoiada"]]) + H("espLaje", "Espessura, se não houver laje no modelo (m)", "0,10") + "</fieldset>" +
'<fieldset><legend>Vento (NBR 6123)</legend><label style="display:flex;gap:6px;align-items:center;margin:4px 0"><input type="checkbox" data-alvest-c="ventoAtivo"' + (F("ventoAtivo") ? " checked" : "") + "> Calcular o vento</label>" + (F("ventoAtivo") ? H("v0", "Velocidade básica V0 (m/s)", "ver mapa") + G("categoria", "Categoria do terreno", p.categoria.map(function (K) { return [K, K]; })) + G("vizinhanca", "Prédio alto vizinho", [["nao", "Não"], ["sim", "Sim"]]) + H("s1", "Fator S1 (relevo)", "1") + H("s3", "Fator S3 (uso)", "1") : "") + "</fieldset>" +
'<button type="button" class="btn primary" style="width:100%" data-alvest-ac="calcular">Calcular</button>';
},
resultado: function () {
var B = document.querySelector('[data-alvest="res"]'), C = this._x, D = this; if (!B) return;
var E = b(i().caixas).filter(function (N) { return N.tipo === "parede"; }), F = E.filter(function (N) { return N.graute && N.graute.ativo; }).length;
var G = '<div class="st' + (F ? "" : " av") + '"><b>' + (F ? F + " de " + E.length + " parede(s) marcada(s) como estrutural." : (E.length ? "Nenhuma parede marcada como estrutural." : "Não há parede desenhada aqui.")) + "</b> " + (E.length ? "Só elas recebem laje e entram no cálculo." : "Desenhe as paredes em Arquitetura e volte.") + (E.length ? '<div style="margin-top:8px"><button type="button" class="btn sm" data-alvest-ac="paredes">Escolher paredes</button> <button type="button" class="btn sm primary" data-alvest-ac="calcular">Calcular</button></div>' : "") + "</div>";
if (!C) { B.innerHTML = G + '<p class="muted">Confira os dados ao lado e clique em Calcular. O desenho não muda: o cálculo só lê as paredes, os vãos e as lajes.</p>'; return; }
if (C.falta) { B.innerHTML = G + '<div class="st ruim" data-alvest="erros"><b>Falta corrigir antes de calcular</b><ul>' + C.falta.map(function (N) { return "<li>" + d(N) + "</li>"; }).join("") + "</ul></div>"; return; }
var H = C.r;
if (C.velho) G += '<div class="st av"><b>Os dados mudaram.</b> Clique em Calcular para atualizar o resultado.</div>';
if (!H) { B.innerHTML = G + '<div class="st ruim"><ul>' + C.erros.map(function (N) { return "<li>" + d(N) + "</li>"; }).join("") + "</ul></div>"; return; }
var I = C.velho ? " disabled" : "";
G += '<div class="st' + (H.ok ? "" : " ruim") + '" data-alvest="situacao"><b>' + (H.ok ? "Todas as paredes e vergas passam." : H.erros.length + (H.erros.length > 1 ? " pontos não passam." : " ponto não passa.")) + "</b>" + (H.ok ? "" : '<ul data-alvest="erros">' + H.erros.slice(0, 12).map(function (N, O) { return D._item(O, N); }).join("") + (H.erros.length > 12 ? "<li>e mais " + (H.erros.length - 12) + ", no memorial</li>" : "") + "</ul>") + "</div>" +
'<div class="rs"><button type="button" class="btn sm primary" data-alvest-ac="memorial"' + I + '>Memorial de cálculo</button><button type="button" class="btn sm primary" data-alvest-ac="caderno"' + I + '>Caderno de montagem</button><button type="button" class="btn sm" data-alvest-ac="dxf"' + I + '>Caderno em DXF</button><label style="display:inline-flex;gap:6px;align-items:center;font-size:12px" title="Tamanho das folhas do caderno e do DXF. A folha que não couber em A2 sai em A1.">Folha<select class="inp" style="width:auto" data-alvest-folha="1">' + [["A1", "A1"], ["A0", "A0"], ["A2", "A2"], ["auto", "Automático"]].map(function (N) { return '<option value="' + N[0] + '"' + (N[0] === (D._b.folha || "A1") ? " selected" : "") + ">" + N[1] + "</option>"; }).join("") + "</select></label></div>";
var J = a.AlvMapa, K = a.AlvMapaUI, L = J && K && !C.velho ? this._aba || "res" : "res";
if (J && K) G += '<div class="mp-abas" role="tablist" data-alvest="abas">' + [{ id: "res", nome: "Tabelas" }].concat(J.MODOS, a.AlvFundacaoUI ? [{ id: "fundacao", nome: "Fundação", titulo: "Sapata corrida, radier ou baldrame com blocos e estacas" }] : [], a.AlvLajeUI && a.AlvLaje ? [{ id: "laje", nome: "Laje", titulo: "A armação da laje sobre as paredes, como sai no caderno" }] : [], a.AlvFogoUI && a.AlvFogo ? [{ id: "fogo", nome: "Fogo", titulo: "Quanto tempo cada parede precisa aguentar no incêndio e quanto ela aguenta" }] : []).map(function (N) { return '<button type="button" role="tab" data-alvest-ac="aba:' + N.id + '" aria-selected="' + (N.id === L) + '"' + (N.id === "res" ? "" : I) + (N.titulo ? ' title="' + d(N.titulo) + '"' : "") + ">" + d(N.nome) + "</button>"; }).join("") + "</div>";
if (L === "fundacao") { B.innerHTML = G + '<div data-alvest="fundacao" role="tabpanel"></div>'; a.AlvFundacaoUI.montar(B.querySelector('[data-alvest="fundacao"]'), { E: C.m.entrada, r: H, f: this._b.fund || {}, gravar: function (N) { D._b.fund = N; D._gravar(); }, desenhar: function (N) { D.desenharFundacao(N); } }); return; }
if (L === "laje" && a.AlvLajeUI) { B.innerHTML = G + '<div data-alvest="laje" role="tabpanel"></div>'; a.AlvLajeUI.montar(B.querySelector('[data-alvest="laje"]'), { E: C.m.entrada, f: this._b.laje || {}, folha: this._b.folha, gravar: function (N) { D._b.laje = N; D._gravar(); } }); return; }
if (L === "fogo" && a.AlvFogoUI) {
B.innerHTML = G + '<div data-alvest="fogo" role="tabpanel"></div>'; a.AlvFogoUI.montar(B.querySelector('[data-alvest="fogo"]'), { E: C.m.entrada, r: H, uso: this._b.uso, f: this._b.fogo || {}, caixas: function () { return i().caixas; }, gravar: function (N) { D._b.fogo = N; D._gravar(); },
aviso: function (N) { h(N, "aviso", 7000); }, sel: function () { var N; try { N = b(a.BIM && BIM.selecao ? BIM.selecao().uids : []); } catch (P) { N = []; } var O = {}; b(i().caixas).forEach(function (P) { if (P && P.tipo === "parede" && !P.arco) O["edit:" + P.id] = P.id; }); return N.map(function (P) { return O[String(P)]; }).filter(Boolean); },
ver: function (N) { D.verPecas([N], null, "3d", "Parede no 3D"); }, trocar: function (N, O, P, Q) { D.trocarTipo(N, O, P, Q); } }); return;
}
if (L !== "res") { B.innerHTML = G + '<div data-alvest="mapa" role="tabpanel"></div>'; K.montar(B.querySelector('[data-alvest="mapa"]'), { E: C.m.entrada, r: H, modo: L, verParede: function (N, O) { D.verPecas([N], null, "3d", O); } }); return; }
G += "<h4>Bloco de cada pavimento</h4>" + '<div class="rol"><table class="tbl" data-alvest="pavs"><thead><tr><th>Pavimento</th><th class="n">Bloco fbk</th><th class="n">Prisma fpk</th><th class="n">fpk pedido</th><th class="n">Argamassa</th><th class="n">Graute</th><th class="n">Uso</th></tr></thead><tbody>' + H.pavimentos.slice().reverse().map(function (N) { return "<tr" + (N.usoMax > 1.0001 ? ' class="x"' : "") + "><td>" + d(N.nome) + '</td><td class="n">' + f(N.bloco.fbk, 0) + '</td><td class="n">' + f(N.bloco.fpk, 1) + '</td><td class="n">' + f(N.fpkReq, 2) + '</td><td class="n">' + f(N.bloco.fa, 0) + '</td><td class="n">' + f(N.bloco.fgk, 0) + '</td><td class="n">' + f(N.usoMax * 100, 0) + "%</td></tr>"; }).join("") + '</tbody></table></div><p class="muted" style="margin:-6px 0 10px">Resistências em MPa.</p>';
G += "<h4>Paredes</h4>" + '<div class="rol"><table class="tbl" data-alvest="paredes"><thead><tr><th>Parede</th><th>Pavimento</th><th class="n">Trecho (m)</th><th class="n">Carga (kN/m)</th><th class="n">Uso</th><th>Graute</th><th>Ferro na ponta</th><th>Resultado</th><th></th></tr></thead><tbody>' + H.trechos.slice().sort(function (N, O) { return O.pav === N.pav ? 0 : N.pav - O.pav; }).map(function (N) { return "<tr" + (N.ok ? "" : ' class="x"') + "><td>" + d(N.nome) + "</td><td>" + d(H.pavimentos[N.pav].nome) + '</td><td class="n">' + f(N.s0) + " a " + f(N.s1) + '</td><td class="n">' + f(N.g + N.q, 1) + '</td><td class="n">' + f((N.graute ? N.usoG : N.uso) * 100, 0) + "%</td><td>" + (N.graute ? "em todos os furos" : "nos pontos") + "</td><td>" + (N.tracao && N.tracao.As > 0 && N.tracao.barras ? d(N.tracao.barras.texto.replace("φ", "Ø")) : "não precisa") + "</td><td>" + (N.ok ? "passa" : "não passa") + '</td><td><button type="button" class="btn sm" data-alvest-ac="elev:' + d(N.parede) + '" title="Abre a elevação desta parede com blocos, graute e ferros, como no caderno"' + I + ">Elevação</button></td></tr>"; }).join("") + "</tbody></table></div>";
G += this._vergasHtml(H, I);
G += this._telasHtml(I);
var M = C.m.avisos.concat(b(H.avisos)); if (M.length) G += '<h4>Conferir</h4><div class="st av"><ul data-alvest="conferir">' + M.slice(0, 30).map(function (N, O) { return D._item(b(H.erros).length + O, N); }).join("") + (M.length > 30 ? "<li>e mais " + (M.length - 30) + ", no memorial</li>" : "") + "</ul></div>";
G += '<p class="muted">Valores de resistência tirados de material de ensino sobre a NBR 16868-1:2020. O responsável técnico confere na norma antes de assinar. Este cálculo não faz: ' + d(b(H.naoVerificado).join("; ")) + ".</p>";
B.innerHTML = G;
},
_vergasHtml: function (B, C) {
var D = b(B.vergas); if (!D.length) return "";
return "<h4>Vergas</h4>" + '<div class="rol"><table class="tbl" data-alvest="vergas"><thead><tr><th>Parede</th><th>Pavimento</th><th class="n">Vão (m)</th><th>Peça</th><th>Ferro embaixo</th><th>Estribo</th><th class="n">Apoio (cm)</th><th>Resultado</th><th></th></tr></thead><tbody>' + D.slice(0, 60).map(function (E, F) {
var G = E.tipo === "concreto", H = E.viga || {}, I = E.proposta, J = G ? '<button type="button" class="btn sm" data-alvest-ac="verga:' + F + ':canaleta"' + C + ' title="Tira a viga de concreto deste vão e calcula de novo">Voltar para canaleta</button>' : I && I.ok && E.vaoId != null ? '<button type="button" class="btn sm primary" data-alvest-ac="verga:' + F + ':vigaconcreto"' + C + ' title="Viga de ' + f(I.h * 100, 0) + " cm de altura, " + d(I.barras.texto.replace("φ", "Ø")) + " embaixo, " + f(I.ap * 100, 0) + ' cm de apoio de cada lado">Trocar por viga de concreto</button>' : "";
return "<tr" + (E.ok ? "" : ' class="x"') + "><td>" + d(E.nome) + "</td><td>" + d((B.pavimentos[E.pav] || {}).nome || "") + '</td><td class="n">' + f(E.vao) + "</td><td>" + (G ? "Viga de concreto " + (H.t ? f(H.t * 100, 1).replace(/,0$/, "") + " x " : "") + f(E.h * 100, 0) : "Canaleta, " + E.fiadas + (E.fiadas > 1 ? " fiadas" : " fiada")) + "</td><td>" + (E.barras ? d(E.barras.texto.replace("φ", "Ø")) : "-") + "</td><td>" + (E.estribo ? d(E.estribo.texto.replace("φ", "Ø")) : "não precisa") + '</td><td class="n">' + f(E.apoio * 100, 0) + "</td><td>" + (E.ok ? "passa" : d(E.motivo || "não passa")) + '</td><td><div class="ac" style="margin:0;flex-wrap:nowrap">' + J + "</div></td></tr>";
}).join("") + "</tbody></table></div>" + (D.length > 60 ? '<p class="muted">E mais ' + (D.length - 60) + ", no memorial.</p>" : "");
},
_telas: function () { var B = null, C = []; try { B = this._x && this._x.r && !this._x.velho ? this.montagem() : null; } catch (D) { B = null; } b(B && B.pavs).forEach(function (D) { b(D.telas).forEach(function (E) { C.push({ p: D, t: E }); }); }); return C; },
_telasHtml: function (B) {
var C = a.AlvTela, D = C ? this._telas() : []; if (!D.length) return "";
return '<h4>Tela de amarração</h4><p class="muted" style="margin:-4px 0 6px">Encontros em que o bloco não amarra. Vão na planta da 2ª fiada, nas elevações e numa folha própria do caderno.</p><div class="rol"><table class="tbl" data-alvest="telas"><thead><tr><th>Tela</th><th>Pavimento</th><th>Encontro</th><th>Por que</th><th>Medida</th><th class="n">Peças</th><th></th></tr></thead><tbody>' +
D.slice(0, 40).map(function (E, F) { var G = E.t; return "<tr><td>" + d(G.n) + "</td><td>" + d(E.p.nome) + "</td><td>" + d(G.nome + (G.nomeCom ? " com " + G.nomeCom : "")) + "</td><td>" + d(C.MOTIVO[G.motivo]) + "</td><td>" + (G.rolo ? "80" : "50") + " × " + f(G.larg * 100, 1).replace(/,0$/, "") + ' cm</td><td class="n">' + G.ys.length + '</td><td><div class="ac" style="margin:0;flex-wrap:nowrap"><button type="button" class="btn sm" data-alvest-ac="tela3d:' + F + '"' + B + '>Ver no 3D</button><button type="button" class="btn sm" data-alvest-ac="telapl:' + F + '"' + B + ">Ver na planta</button></div></td></tr>"; }).join("") + "</tbody></table></div>" + (D.length > 40 ? '<p class="muted">E mais ' + (D.length - 40) + ", no caderno.</p>" : "");
},
_ctx: function () { var B = this._x || {}; var C = []; try { C = a.BimArqUI && BimArqUI.niveis ? b(BimArqUI.niveis()) : []; } catch (D) {} return { estado: B.st, m: B.m, r: B.r, f: B.f, niveis: C }; },
_itens: function () { var B = this._x, C = a.AlvConferir; if (!B || !B.r || !C) return []; if (!B.itens) B.itens = C.itens(this._ctx()); return B.itens; },
_item: function (B, C) {
var D = this._itens()[B], E = "", F = this._x.velho ? " disabled" : ""; if (!D || D.texto !== C) return "<li>" + d(C) + "</li>";
function G(H, I, J, K) { return '<button type="button" class="btn sm' + (K || "") + '" data-alvest-ac="' + H + '"' + (J ? ' title="' + d(J) + '"' : "") + F + ">" + d(I) + "</button>"; }
if (D.pecas.length) E += G("ver3d:" + B, "Ver no 3D", "Minimiza esta janela e mostra a peça no 3D") + G("planta:" + B, "Ver na planta", "Minimiza esta janela e mostra a peça na planta do pavimento");
D.corr.forEach(function (H) { E += G("corrigir:" + B + ":" + H.id, H.rotulo, H.dica, H.id === "desmarcar" ? "" : " primary"); });
return "<li>" + d(C) + (E ? '<div class="ac">' + E + "</div>" : "") + "</li>";
},
_minimizar: function () { var B = document.querySelector('#modal-bg [data-alvest="raiz"]'), C = B && B.closest("#modal-bg"), D = C && C.querySelector('[data-jn-acao="minimizar"]'); if (D) D.click(); return !!D; },
_planta: function (B) { var C = a.Bim2D, D = null; if (!C || !C.niveis) return null; b(C.niveis()).forEach(function (E) { if (!D || Math.abs(E.y - B) < Math.abs(D.y - B)) D = E; }); return D ? C.idPlanta(D.id) : null; },
ver: function (B, C) {
var D = this._itens()[B]; return D ? this.verPecas(D.pecas, D.y0, C, D.texto, D.erro) : false;
},
verPecas: function (B, C, D, E, F, G) {
var H = a.BIM, I = a.Gestao, J = a.AlvConferir; if (!H) return false;
var K = {}, L = i(); b(L.caixas).concat(b(L.familias)).forEach(function (R) { if (R) K[String(R.id)] = 1; });
var M = B.map(String).filter(function (R) { return K[R]; }), N = M.map(function (R) { return "edit:" + R; });
if (!M.length) { h("Essa peça não está mais no desenho. Clique em Calcular.", "aviso"); return false; }
var O = D === "planta" ? this._planta(C == null ? 0 : C) : null; if (D === "planta" && !O) { h("Não há planta para este pavimento.", "aviso"); return false; }
if (!this._minimizar()) UI.fecharModal();
try { if (D === "planta") a.Bim2D.abrir(O); else if (I && I._bimVxAtivar) I._bimVxAtivar("3d"); } catch (R) {}
function P() {
try { H.selecionar(N, "trocar"); } catch (V) {}
if (D !== "planta") { try { H.enquadrarUids(N); } catch (V) {} if (G && a.AlvAssentamento3D) { try { AlvAssentamento3D.realcarTelas(L, M); } catch (V) {} } return true; }
var R = a.Bim2D, S = R._cache && R._cache[O], T = J.caixaPlanta(L, M); if (!S || !S.svg || !T) return false;
var U = 1.5; R._aplicarVb(O, { x: T.x0 - U, y: T.z0 - U, w: T.x1 - T.x0 + 2 * U, h: T.z1 - T.z0 + 2 * U }); return true;
}
var Q = 0; (function R() { setTimeout(function () { if (!P() && Q++ < 20) R(); }, Q ? 250 : 150); })();
h(E + (/[.!]$/.test(E) ? "" : ".") + " A janela do cálculo está minimizada embaixo.", F ? "erro" : "info", 9000); return true;
},
_fund: function () { var B = this._x, C = a.AlvFundacaoUI, D = this._b || {}; return B && B.r && C && D.fund ? C.resultado(B.m.entrada, B.r, D.fund) : null; },
_laje: function () { var B = this._x, C = this._b || {}; try { return B && B.r && a.AlvLajeUI ? AlvLajeUI.resultado(B.m.entrada, C.laje) : null; } catch (D) { return null; } },
_fogo: function () { var B = this._x, C = this._b || {}; return B && B.r && a.AlvFogoUI && C.fogo ? AlvFogoUI.resultado(B.m.entrada, B.r, i().caixas, C.fogo, C.uso) : null; },
trocarTipo: function (B, C, D, E) {
var F = a.BIM, G = a.AlvTipos, H = G && G.tipo(C), I = H && H.ok !== false && a.BimArq ? BimArq.tipoParede(H) : null; if (!I || !F || !F.editarLote) { h("O tipo de parede não carregou. Recarregue a página.", "erro"); return false; }
if (this._conferir()) { h("O desenho mudou: clique em Calcular antes de trocar as paredes.", "aviso"); return false; }
if (!F.editarLote({ op: "lote", id: "afg-" + Date.now().toString(36), origem: "alvfogo", pedido: "Alvenaria estrutural: " + D, ops: b(B).map(function (P) { return { op: "ajustar", id: P, campos: { tipoParede: I } }; }) })) { h("O editor não aceitou a troca.", "erro"); return false; }
var J = Object.keys(E || {}).map(Number), K = b(this._x.r.pavimentos), L = String(this._b.fbk || "").split(/[;\/ ]+/).filter(Boolean), M = J.length ? Math.max.apply(null, J) : -1, N; for (N = 0; N <= M; N++) { var O = K[N] && K[N].bloco ? K[N].bloco.fbk : 0; L[N] = String(Math.max(O, E[N] || 0)).replace(".", ","); } if (J.length) { this._b.fbk = L.join("; "); this._gravar(); this.form(); }
this.acao("calcular"); h(B.length + (B.length > 1 ? " paredes trocadas" : " parede trocada") + (J.length ? ". Ctrl+Z desfaz a troca; o fbk fica no campo de Material." : ". Ctrl+Z desfaz."), "ok", 8000); return true;
},
desenharFundacao: function (B) {
var C = a.AlvFundacao, D = a.BIM, E = this._x, F = i(), G = {}, H = 1e9, I = null; if (!C || !D || !D.editarLote || !B || !B.ok) return false; if (this._conferir()) { h("O desenho mudou: clique em Calcular antes de desenhar a fundação.", "aviso"); return false; }
b(E.m.entrada.paredes).forEach(function (K) { if (!K.pav) G[K.id] = 1; }); b(F.caixas).forEach(function (K) { if (G[K.id]) H = Math.min(H, Number(K.cy) - Number(K.altura) / 2); }); if (H > 1e8) H = 0;
try { b(a.BimArqUI && BimArqUI.niveis ? BimArqUI.niveis() : []).forEach(function (K) { if (K.id != null && Math.abs(Number(K.elevacao) - H) < 0.02) I = I || K; }); } catch (K) {}
var J = C.ops(B, { y0: H, nivelId: I ? I.id : null, elev: I ? Number(I.elevacao) : null, antigas: b(F.fundacoes).map(function (K) { return K.id; }), det: a.AlvCaderno && AlvCaderno.detalheFund ? AlvCaderno.detalheFund(this.montagem() || { pavs: [] }, B, []) : null }); if (!J.ok) { h(J.motivo, "aviso", 8000); return false; }
if (!D.editarLote({ op: "lote", id: "afu-" + Date.now().toString(36), origem: "alvfundacao", pedido: "Alvenaria estrutural: fundação, " + B.nome.toLowerCase(), ops: J.ops })) { h("O editor não aceitou o desenho da fundação.", "erro"); return false; }
h("Fundação desenhada: " + J.novas + (J.novas > 1 ? " peças" : " peça") + (J.apagadas ? ", no lugar da anterior" : "") + ". Ctrl+Z desfaz.", "ok", 8000); return true;
},
corrigir: function (B, C) {
var D = B && typeof B === "object" ? B : this._itens()[B], E = a.AlvConferir, F = a.BIM, G = this, H; if (!D) return false;
if (this._conferir()) { h("O desenho mudou: clique em Calcular antes de corrigir.", "aviso"); return false; }
H = E.ops(this._ctx(), D, C); if (!H.ok) { h(H.motivo, "aviso", 9000); return false; }
if (H.acao) { this.acao(H.acao); return true; }
if (H.form) {
Object.keys(H.form).forEach(function (J) { G._b[J] = H.form[J]; }); this._gravar(); this.form();
if (H.foco) { this._velho(); var I = document.querySelector('[data-alvest-c="' + H.foco + '"]'); if (I) { try { I.scrollIntoView({ block: "center" }); } catch (J) {} I.focus(); } h("Informe a velocidade básica V0 e clique em Calcular.", "info"); return true; }
} else if (!F || !F.editarLote || !F.editarLote({ op: "lote", id: "acf-" + Date.now().toString(36), origem: "alvconferir", pedido: "Alvenaria estrutural: " + H.texto, ops: H.ops })) { h("O editor não aceitou a correção.", "erro"); return false; }
this.acao("calcular"); h(H.texto + (H.ops ? " Ctrl+Z desfaz." : ""), "ok", 8000); return true;
},
acao: function (B) {
var C = this, D = String(B).split(":");
if (D[0] === "ver3d" || D[0] === "planta") { this.ver(+D[1], D[0]); return; }
if (D[0] === "tela3d" || D[0] === "telapl") { var E = this._telas()[+D[1]]; if (E) this.verPecas([E.t.parede].concat(E.t.com ? [E.t.com] : []), E.p.paredes[0] && E.p.paredes[0].f ? E.p.paredes[0].f.y0 : 0, D[0] === "tela3d" ? "3d" : "planta", "Tela " + E.t.n + ": " + E.t.ys.length + (E.t.ys.length > 1 ? " peças" : " peça") + " de " + (E.t.rolo ? "80" : "50") + " cm, " + a.AlvTela.MOTIVO[E.t.motivo] + ".", false, true); return; }
if (D[0] === "aba") { this._aba = D[1]; this.resultado(); var F = document.querySelector('#modal-bg [data-alvest-ac="' + B + '"]'); if (F) F.focus({ preventScroll: true }); return; }
if (D[0] === "elev") { this.elevacao(String(B).slice(5)); return; }
if (D[0] === "corrigir") { this.corrigir(+D[1], D[2]); return; }
if (D[0] === "verga") { var G = this._x && this._x.r && b(this._x.r.vergas)[+D[1]]; if (G) this.corrigir({ texto: "", pecas: [G.parede], pav: G.pav, verga: G }, D[2]); return; }
if (B === "paredes") { UI.fecharModal(); setTimeout(function () { try { a.BimEmBreveUI.abrirGraute(); } catch (T) { h("Não consegui abrir a escolha das paredes.", "erro"); } }, 60); return; }
if (B === "calcular") {
var H = q(this.colher()); if (!H.ok) { this._x = { falta: H.erros }; this.resultado(); return; }
var I = i(), J = j(I), K = l();
try { this._x = y(I, J, H.f, { obra: K.nome || "", niveis: this._niveis() }); this._x.st = I; this._x.va = J; this._x.f = H.f; this._x.assin = this._assina(); } catch (T) { this._x = { falta: ["O cálculo parou: " + (T && T.message) + "."] }; }
this.resultado(); return;
}
this._conferir(); var L = this._x; if (!L || !L.r || L.velho) { h(L && L.velho ? "O desenho ou os dados mudaram: clique em Calcular de novo." : "Calcule primeiro.", "aviso"); return; }
if (B === "memorial") { if (!k("gerar o memorial")) return; var M = m(), N = l(), O = a.AlvEstruturalMem.gerar(L.m.entrada, L.r, { obra: { nome: N.nome || "", local: N.endereco || N.local || "", proprietario: N.clienteNome || N.cliente || "" }, responsavel: { nome: M.d.responsavel || "", registro: M.d.crea || "", titulo: M.d.titulo || "" }, avisosModelo: L.m.avisos, fundacao: this._fund(), laje: this._laje(), fogo: this._fogo(), montagem: a.AlvCaderno ? AlvCaderno.montar(L.st, L.va, { modelo: L.m, resultado: L.r, familia: L.f.familia }) : null }); if (!O || !O.ok) { h("O memorial não saiu: " + ((O && b(O.pendencias)[0]) || "sem resultado") + ".", "erro", 9000); return; } this._abrir(O.html, "memorial-alvenaria-estrutural"); return; }
if (B === "caderno" || B === "dxf") {
if (!k(B === "dxf" ? "exportar o caderno em DXF" : "gerar o caderno de montagem")) return;
var P = this.caderno(); if (!P || !P.ok) { h("O caderno não saiu: " + ((P && b(P.avisos)[0]) || "sem folhas") + ".", "erro", 9000); return; }
if (B === "caderno") this._abrir(a.AlvCaderno.html(P.folhas, "Alvenaria estrutural: caderno de montagem"), "caderno-alvenaria-estrutural");
else { var Q = a.PranchasDxf, R = a.BimBcf, S = Q && R && R.zipEscrever ? Q.arquivos(P) : null; if (!S || !S.nomes.length) { h("O DXF não saiu: " + ((S && S.avisos[0]) || "o gerador não carregou") + ".", "erro", 9000); return; } if (this._baixar("caderno-alvenaria-estrutural-dxf.zip", R.zipEscrever(S.arquivos), "application/zip")) h(S.nomes.length + " folhas em DXF, num arquivo .zip.", "ok", 7000); }
}
},
_mont: null,
montagem: function () {
var B = a.AlvCaderno, C = a.AlvEstrutural; if (!B || !C || !a.AlvUnidades) return null;
var D = this._x, E = this._assina(), F = this._b || this._carregar(), G = D && D.r && !D.velho && D.assin === E, H = E + "|" + JSON.stringify(F) + "|" + this._chave(), I = this._mont; if (I && I.ch === H && (!G || I.r === D.r)) return I.d;
var J = G ? D.st : i(), K = G ? D.va : j(J), L = null, M = G ? D.f : null, N = G ? D : null;
if (!N) { var O = q(F); M = O.f; if (!O.ok) { M.ventoAtivo = false; if (O.erros.length > 1) { M = {}; Object.keys(n).forEach(function (P) { M[P] = n[P]; }); M.ventoAtivo = false; M.fbkLista = null; } } try { N = y(J, K, M, { niveis: this._niveis() }); } catch (P) { N = null; } }
if (!N || !N.m || !N.m.entrada) return { ok: false, avisos: N ? b(N.erros) : ["o cálculo parou."], pavs: [] };
L = B.montar(J, K, { modelo: N.m, resultado: N.r, familia: M.familia }); this._mont = { ch: H, d: L, r: N.r }; return L;
},
itensMenu: function (B) {
var C = String((B && B.uid) || ""), D = /^edit:/.test(C) ? b(i().caixas).filter(function (F) { return F && "edit:" + F.id === C; })[0] : null, E = this; if (!D || D.tipo !== "parede" || D.arco || !(D.graute && D.graute.ativo) || !a.Bim2D || !Bim2D.elevacaoParede) return [];
return [{ id: "alv-elevacao", rotulo: "Ver a parede como no caderno de montagem", fn: function () { E.elevacao(D.id); } }];
},
elevacao: function (B) { var C = this.montagem(), D = ""; b(C && C.pavs).forEach(function (E) { E.paredes.forEach(function (F) { if (String(F.id) === String(B)) D = F.nome; }); }); this._minimizar(); return a.Bim2D.elevacaoParede(B, D); },
caderno: function () {
var B = this._x, C = m(), D = l(), E = D.clienteNome || D.cliente || "", F = a.AlvCaderno; if (!B || !B.r || !F) return null;
return F.gerar(F.montar(B.st, B.va, { modelo: B.m, resultado: B.r, familia: B.f.familia }), { obra: D.nome || "", local: D.endereco || D.local || "", contratante: E, proprietario: E, empresa: C.d && C.d.nome ? C.d : "", logo: C.logo || null, responsavel: C.d.responsavel || "", registro: C.d.crea || "", tituloProfissional: C.d.titulo || "", codigo: "EST-ALV", revisao: "R00", formato: (this._b && this._b.folha) || "A1", fundacao: this._fund(), laje: this._laje(), fogo: this._fogo() });
},
_abrir: function (B, C) {
if (a.TesteModulo && TesteModulo.marcarHtml) { B = TesteModulo.marcarHtml(B, "modela:estrutura"); if (B == null) return; }
this.ultimo = { nome: C, bytes: B.length }; var D = null; try { D = a.open("", "_blank"); } catch (E) { D = null; }
if (D && D.document) { D.document.open(); D.document.write(B); D.document.close(); h("Aberto em outra aba: imprima ou salve em PDF (Ctrl+P).", "ok", 7000); } else { this._baixar(C + ".html", B, "text/html", true); h("Arquivo baixado: abra e imprima em PDF.", "ok", 7000); }
},
_baixar: function (B, C, D, E) {
if (!E && a.TesteModulo && TesteModulo.marcarArquivo) { var F = TesteModulo.marcarArquivo(B, C, D, "modela:estrutura"); if (!F) return false; B = F.nome; C = F.dados; }
try { var G = URL.createObjectURL(new Blob([C], { type: D })), H = document.createElement("a"); H.href = G; H.download = B; document.body.appendChild(H); H.click(); H.remove(); setTimeout(function () { URL.revokeObjectURL(G); }, 5000); return true; } catch (I) { return false; }
}
};
a.AlvEstruturalUI = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
