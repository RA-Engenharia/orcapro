/*RA:5833fd69db2d665c2a2f0dce9b058cb3:a5d37272d81553d29f03a1f302a79c6e*/
(function (a) {
"use strict";
var b = a.document;
function c() { return a.MadEngEntrada; }
function d() { return a.MadEngSaidas; }
function e() { return a.MadOrcamento; }
function f() { return a.MadEngWorker; }
function g() { return a.Modulo || null; }
function h(Cb) { return Array.isArray(Cb) ? Cb : []; }
function i(Cb, Db) { return c().num(Cb, Db); }
function j() { var Cb = a.AcoVento, Db = Cb && Cb.avisoS3 && B.est && B.est.obra ? Cb.avisoS3(B.est.obra.grupoS3) : ""; return Db ? '<p class="meg-nota" data-meg-s3="1988">' + l(Db) + "</p>" : ""; }
function k() { var Cb = a.AcoVento, Db = B.est && B.est.obra ? B.est.obra.grupoS3 : null; return Cb && Cb.opcoesS3 ? Cb.opcoesS3(Db) : [[String(Db == null ? 20233 : Db), "3 — moradia, comércio, indústria (1,00)"]]; }
function l(Cb) { return String(Cb == null ? "" : Cb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(Cb, Db) {
if (Cb == null || !isFinite(Cb)) return "—";
Db = Db == null ? 2 : Db; var Eb = Math.abs(Cb).toFixed(Db).split(".");
return (Cb < 0 && Number(Eb.join(".")) !== 0 ? "−" : "") + Eb[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (Db ? "," + Eb[1] : "");
}
function n(Cb) { return Cb == null || !isFinite(Cb) ? "—" : "R$ " + m(Cb, 2); }
function o(Cb, Db, Eb) { try { if (a.UI && UI.toast) UI.toast(Cb, Db || "ok", Eb || 6000); } catch (Fb) {} }
function p(Cb, Db) { try { if (a.Icones && Icones.get) return Icones.get(Cb, Db || 16) || ""; } catch (Eb) {} return ""; }
function q() { return a.Gestao; }
function r() { var Cb = q(); return String((Cb && Cb._bimSel) || "geral"); }
function s() { var Cb = q(), Db = null; try { if (Cb && Cb._bimSel && a.Store && a.Auth) Db = Store.obter(Auth.empresaId(), "obras", Cb._bimSel); } catch (Eb) {} return Db; }
function t() { try { return (a.CONFIG && CONFIG.versao) || ""; } catch (Cb) { return ""; } }
function u(Cb) { var Db = String(Cb || "obra"); return a.OpFormato && OpFormato.nomeSeguro ? OpFormato.nomeSeguro(Db) : Db.replace(/[^\w.-]+/g, "-"); }
function v() { return "orcapro:madeira:eng:v1:" + r(); }
function w(Cb) { var Db = a.LicencaFuncao; return Db && Db.guarda ? Db.guarda("marcenaria", Cb) : true; }
function x(Cb, Db, Eb) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var Fb = TesteModulo.marcarArquivo(Cb, Db, Eb, "modela:marcenaria"); if (!Fb) return false; Cb = Fb.nome; Db = Fb.dados; }
B.baixados.push(Cb);
if (a.BimMetalUI && BimMetalUI.baixar) return BimMetalUI.baixar(Cb, Db, Eb, "modela:marcenaria");
try { var Gb = new Blob([Db], { type: Eb || "application/octet-stream" }), Hb = URL.createObjectURL(Gb), Ib = b.createElement("a"); Ib.href = Hb; Ib.download = Cb; b.body.appendChild(Ib); Ib.click(); Ib.remove(); setTimeout(function () { URL.revokeObjectURL(Hb); }, 60000); return true; } catch (Jb) { return false; }
}
function y(Cb, Db) { var Eb = g(); return Eb ? Eb.pilula(Cb, Db) : l(Cb); }
function z(Cb) { var Db = g(); if (Db) return Db.secao(Cb); return "<section><h2>" + l(Cb.titulo) + "</h2>" + (Cb.corpoHtml || "") + "</section>"; }
function A(Cb, Db, Eb) {
Eb = Eb || {};
return '<button type="button" class="btn' + (Eb.pri ? " primary" : "") + (Eb.sm ? " sm" : "") + '" data-meg-acao="' + Cb + '"' + (Eb.v != null ? ' data-meg-v="' + l(Eb.v) + '"' : "") + (Eb.dis ? " disabled" : "") + (Eb.dica ? ' title="' + l(Eb.dica) + '"' : "") + (Eb.id ? ' id="' + Eb.id + '"' : "") + ">" + (Eb.ico ? p(Eb.ico, 15) + " " : "") + l(Db) + "</button>";
}
var B = { est: null, passo: 1, porTip: {}, tipRes: null, res: {}, resumos: {}, calc: null, worker: null, obra: null, erro: null, baixados: [], saidas: {}, busca: null, buscando: false, desatualizado: {}, orcMostra: "A" };
var C = { T: "Terças", V: "Vigas principais (V)", P: "Pilares", VG: "Vergas do vidro", TR: "Travessas", PD: "Pendurais", ES: "Escoras", BL: "Bloqueadores",
PO: "Pilares de oitão", PC: "Pilares de cumeeira", FR: "Frechais", BS: "Banzos superiores", BI: "Banzos inferiores", DG: "Diagonais", CM: "Cumeeira", CB: "Caibros", TI: "Fita metálica (tirante)", VP: "Vigas principais (pergolado)", VS: "Caibros (vigas secundárias)", MF: "Mãos-francesas", RP: "Ripas" };
var D = { tercaVao: "Terça no vão", tercaBalanco: "Terça em balanço", vigaV: "Viga V", vigaVBalanco: "Viga V, balanço", topoPilarVentoFreq_H300: "Topo do pilar, vento (H/300)", vergaVentoFreq_L300: "Verga, vento (L/300)", vergaVertical_20mm: "Verga, vertical (20 mm)" };
var E = [{ id: 1, nome: "Obra e local" }, { id: 2, nome: "Tipologia" }, { id: 3, nome: "Materiais e ligações" }, { id: 4, nome: "Calcular" }, { id: 5, nome: "Saídas" }];
function F() { return B.est; }
function G() { return c().opcaoDe(B.est, B.est.ativa); }
function H() { return B.res[B.est.ativa] || null; }
function I() { return B.resumos[B.est.ativa] || null; }
function J() {
if (B.obra === r() && B.est) return;
B.obra = r(); B.res = {}; B.resumos = {}; B.saidas = {}; B.desatualizado = {}; B.erro = null; B.porTip = {}; B.tipRes = null; B.ultimoOrc = null;
var Cb = null; try { var Db = a.localStorage.getItem(v()); Cb = Db ? JSON.parse(Db) : null; } catch (Fb) { Cb = null; }
B.est = c().migrar(Cb && Cb.estado);
if (Cb && Cb.porTip && typeof Cb.porTip === "object") Object.keys(Cb.porTip).forEach(function (Fb) { var Gb = Cb.porTip[Fb] || {}; B.porTip[Fb] = { res: {}, resumos: (Gb.resumos && typeof Gb.resumos === "object") ? Gb.resumos : {}, desatualizado: {}, saidas: {}, ativa: Gb.ativa || null }; });
else if (Cb && Cb.resumos && typeof Cb.resumos === "object") B.porTip[B.est.tip] = { res: {}, resumos: Cb.resumos, desatualizado: {}, saidas: {}, ativa: null };
L(B.est.tip);
if (!B.est.obra.nome) { var Eb = s(); if (Eb && Eb.nome) B.est.obra.nome = Eb.nome; }
if (B.worker && !(B.calc && B.calc.rodando)) { try { B.worker.terminate(); } catch (Fb) {} B.worker = null; }
}
function K() { if (!B.est) return; var Cb = B.tipRes || B.est.tip; B.porTip[Cb] = { res: B.res, resumos: B.resumos, desatualizado: B.desatualizado, saidas: B.saidas, ultimoOrc: B.ultimoOrc || null, ativa: B.est.ativa }; }
function L(Cb) {
var Db = B.porTip[Cb] || {}, Eb = B.est;
B.res = Db.res || {}; B.resumos = Db.resumos || {}; B.desatualizado = Db.desatualizado || {}; B.saidas = Db.saidas || {}; B.ultimoOrc = Db.ultimoOrc || null; B.comparar = false; B.erro = null; B.tipRes = Cb;
if (Db.ativa && Eb.opcoes.some(function (Fb) { return Fb.id === Db.ativa; })) Eb.ativa = Db.ativa;
B.porTip[Cb] = { res: B.res, resumos: B.resumos, desatualizado: B.desatualizado, saidas: B.saidas, ultimoOrc: B.ultimoOrc, ativa: Eb.ativa };
}
function M() { B.porTip = {}; B.res = {}; B.resumos = {}; B.desatualizado = {}; B.saidas = {}; B.ultimoOrc = null; B.tipRes = B.est ? B.est.tip : null; }
function N(Cb) { var Db = F(), Eb = !!B.porTip[Cb]; K(); Db.tip = Cb; if (Cb === "T7") Db.t7.ativo = true; L(Cb); if (!Eb) Db.ativa = Db.opcoes[0].id; O(); }
function O() {
try {
K(); var Cb = {}; Object.keys(B.porTip).forEach(function (Db) { Cb[Db] = { resumos: B.porTip[Db].resumos, ativa: B.porTip[Db].ativa }; });
a.localStorage.setItem(v(), JSON.stringify({ v: 2, estado: B.est, resumos: B.resumos, porTip: Cb, em: Date.now() })); return true;
} catch (Db) { return false; }
}
function P(Cb) {
var Db = {}; h(Cb && Cb.itens).forEach(function (Eb) { Db[Eb.codigo] = Eb.qtd; });
return { acoKg: Db["02.01"] || 0, pinos: (Db["02.02"] || 0) + (Db["02.03"] || 0), parafusos: (Db["02.05"] || 0) + (Db["02.06"] || 0) };
}
function Q(Cb) { var Db = 0; Object.keys(Cb.pior || {}).forEach(function (Eb) { var Fb = Cb.pior[Eb]; Db = Math.max(Db, Fb == null ? 99 : Fb); }); return Db; }
function R(Cb) {
var Db = 0; Object.keys((Cb.fonte && Cb.fonte.volume_por_material_m3) || {}).forEach(function (Gb) { Db += Cb.fonte.volume_por_material_m3[Gb]; });
var Eb = Cb.orcamento || {}, Fb = P(Eb);
return { opcao: Cb.opcao, nomeOpcao: Cb.nomeOpcao, ok: Cb.ok, semSolucao: Cb.semSolucao, soDeck: !!Cb.soDeck, deck: Cb.deck ? { etaMax: Cb.deck.etaMax, umidade: Cb.deck.umidade, classe: Cb.deck.classe } : null, secoes: Cb.secoes, pior: Cb.pior, grupos: Cb.grupos, flechas: Cb.flechas, reacoes: Cb.reacoes, iteracoes: Cb.iteracoes,
achados: h(Cb.auditoria && Cb.auditoria.achados), situacao: d().situacao ? d().situacao(Cb) : null, ligOk: Cb.ligacoes ? Cb.ligacoes.ok !== false : null, avisosAnalise: h(Cb.avisosAnalise).slice(0, 8), ms: Cb.ms, em: Date.now(),
cmp: { volume: Math.round(Db * 100) / 100, pecas: h(Cb.fonte && Cb.fonte.pecas).length, acoKg: Fb.acoKg, pinos: Fb.pinos, parafusos: Fb.parafusos, etaMax: Q(Cb), custo: Eb.custo_direto, preco: Eb.preco, adotados: Eb.adotados },
orc: { custo_direto: Eb.custo_direto, preco: Eb.preco, bdi: Eb.bdi, etapas: Eb.etapas, volumes: Eb.volumes, adotados: Eb.adotados } };
}
function S() {
if (!b || b.getElementById("meg-estilo")) return;
var Cb = b.createElement("style"); Cb.id = "meg-estilo";
Cb.textContent = [
".meg-veu{position:fixed;inset:0;z-index:49;background:var(--bg);color:var(--texto);display:flex;flex-direction:column}",
".meg-jan{position:relative;flex:1;overflow:auto;padding:18px 24px 40px;outline:none}",
".meg-in{max-width:1320px;margin:0 auto;display:flex;flex-direction:column;gap:16px}",
".meg-fechar{position:absolute;top:14px;right:16px;z-index:2}",
".meg-in .mod-cab{padding-right:48px}",
".meg-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px 16px}",
".meg-campo{display:flex;flex-direction:column;gap:4px;font-size:var(--t-peq);color:var(--texto-fraco)}",
".meg-campo input,.meg-campo select,.meg-campo textarea{font-size:var(--t-base);color:var(--texto);width:100%;box-sizing:border-box}",
".meg-campo textarea{min-height:92px;font-family:inherit}",
".meg-2col{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,420px);gap:16px;align-items:start}",
".meg-sub{margin:14px 0 6px;font-size:var(--t-base);font-weight:var(--p-forte)} .meg-fraco,.meg-nota{color:var(--texto-fraco);font-size:var(--t-peq)}",
".meg-nota{margin:6px 0 0}",
".meg-desenho{border:1px solid var(--linha);border-radius:var(--raio);background:var(--surface);padding:8px}",
".meg-desenho svg{width:100%;height:auto;display:block} .meg-desenho .t{font-size:11px;fill:var(--texto-fraco)}",
".meg-linha{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}",
".meg-barra{height:8px;border-radius:var(--raio-sm);background:var(--surface-2);overflow:hidden;margin:14px 0}",
".meg-barra i{display:block;height:100%;background:var(--aco);transition:width .4s var(--ease)}",
".meg-prog{max-width:640px;margin:24px auto;text-align:center}",
".meg-etapas{list-style:none;margin:12px auto 0;padding:0;text-align:left;max-width:560px}",
".meg-etapas li{padding:5px 0 5px 22px;position:relative;color:var(--texto-fraco)}",
".meg-etapas li::before{content:'';position:absolute;left:4px;top:11px;width:8px;height:8px;border-radius:50%;background:var(--linha-forte)}",
".meg-etapas li.feito{color:var(--texto)} .meg-etapas li.feito::before{background:var(--verde)}",
".meg-etapas li.agora{color:var(--aco);font-weight:var(--p-forte)} .meg-etapas li.agora::before{background:var(--aco)}",
".meg-eta{display:flex;align-items:center;gap:8px;justify-content:flex-end}",
".meg-eta i{display:block;width:72px;height:6px;border-radius:var(--raio-sm);background:var(--surface-2);overflow:hidden;position:relative}",
".meg-eta i b{position:absolute;left:0;top:0;bottom:0;background:var(--verde)} .meg-eta i b.al{background:var(--amarelo)} .meg-eta i b.er{background:var(--vermelho)}",
".meg-achado{border:1px solid var(--linha);border-radius:var(--raio);padding:12px 14px;margin:8px 0;background:var(--surface)}",
".meg-achado b{font-weight:var(--p-forte)} .meg-achado p{margin:4px 0}",
".meg-docs{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}",
".meg-doc{border:1px solid var(--linha);border-radius:var(--raio);padding:14px;display:flex;flex-direction:column;gap:8px;background:var(--surface)}",
".meg-doc b{font-weight:var(--p-forte)} .meg-doc p{margin:0;color:var(--texto-fraco);font-size:var(--t-peq)} .meg-doc .btn{align-self:flex-start}",
".meg-rola{overflow-x:auto} table.tbl.meg-t th,table.tbl.meg-t td{padding:7px 10px} .meg-t input{width:100%;min-width:90px}",
".meg-deck{border:1px solid var(--linha);border-radius:var(--raio);padding:12px 14px;margin:10px 0}",
".meg-texto{width:100%;min-height:150px;font-family:ui-monospace,Consolas,monospace;font-size:var(--t-peq)}",
"@media (max-width:900px){.meg-2col{grid-template-columns:1fr}.meg-jan{padding:12px 12px 32px}}"
].join("\n");
(b.head || b.documentElement).appendChild(Cb);
}
function T(Cb) {
var Db = Cb.split("."), Eb = Db[0] === "opc" ? G() : B.est, Fb = Db[0] === "opc" ? 1 : 0;
for (; Fb < Db.length; Fb++) { if (Eb == null) return undefined; Eb = Eb[Db[Fb]]; }
return Eb;
}
function U(Cb, Db) {
var Eb = Cb.split("."), Fb = Eb[0] === "opc" ? G() : B.est, Gb = Eb[0] === "opc" ? 1 : 0;
for (; Gb < Eb.length - 1; Gb++) { if (Fb[Eb[Gb]] == null || typeof Fb[Eb[Gb]] !== "object") Fb[Eb[Gb]] = {}; Fb = Fb[Eb[Gb]]; }
Fb[Eb[Eb.length - 1]] = Db;
}
function V(Cb, Db, Eb) {
Eb = Eb || {}; var Fb = T(Db), Gb = Eb.tipo || "num", Hb = ' data-meg-campo="' + Db + '" data-meg-tipo="' + Gb + '"';
var Ib = '<label class="meg-campo"' + (Eb.dica ? ' title="' + l(Eb.dica) + '"' : "") + "><span>" + l(Cb) + (Eb.un ? " (" + l(Eb.un) + ")" : "") + "</span>";
if (Gb === "sel") Ib += "<select" + Hb + ">" + Eb.opcoes.map(function (Jb) { return '<option value="' + l(Jb[0]) + '"' + (String(Fb) === String(Jb[0]) ? " selected" : "") + ">" + l(Jb[1]) + "</option>"; }).join("") + "</select>";
else if (Gb === "area") Ib += "<textarea" + Hb + (Eb.ph ? ' placeholder="' + l(Eb.ph) + '"' : "") + ">" + l(Fb == null ? "" : Fb) + "</textarea>";
else if (Gb === "chk") Ib = '<label class="meg-campo" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox"' + Hb + (Fb ? " checked" : "") + "> <span>" + l(Cb) + "</span>";
else Ib += '<input type="' + (Gb === "txt" ? "text" : "text") + '" inputmode="' + (Gb === "txt" ? "text" : "decimal") + '"' + Hb + ' value="' + l(Fb == null ? "" : (Gb === "num" ? String(Fb).replace(".", ",") : Fb)) + '"' + (Eb.ph ? ' placeholder="' + l(Eb.ph) + '"' : "") + ">";
return Ib + "</label>";
}
function W() {
var Cb = c(), Db, Eb = null;
try { Db = Cb.t1Params(F()); Eb = F().t7.ativo ? Cb.toProj(F(), F().ativa).t7 : null; } catch (dc) { return ""; }
var Fb = Db.teto, Gb = [];
if (Eb) Eb.decks.forEach(function (dc) { if (dc.modo === "retangulo") Gb.push([dc.x0, dc.x1, dc.y0, dc.y1]); else dc.rects.forEach(function (ec) { Gb.push(ec); }); });
var Hb = Fb.x0, Ib = Fb.x1, Jb = Fb.y0, Kb = Fb.y1;
Gb.forEach(function (dc) { Hb = Math.min(Hb, dc[0]); Ib = Math.max(Ib, dc[1]); Jb = Math.min(Jb, dc[2]); Kb = Math.max(Kb, dc[3]); });
var Lb = 380, Mb = 14, Nb = (Lb - 2 * Mb) / Math.max(Ib - Hb, 0.5), Ob = Math.max(60, (Kb - Jb) * Nb + 2 * Mb);
function Pb(dc) { return (Mb + (dc - Hb) * Nb).toFixed(1); } function Qb(dc) { return (Ob - Mb - (dc - Jb) * Nb).toFixed(1); }
var Rb = '<svg viewBox="0 0 ' + Lb + " " + Ob.toFixed(0) + '" role="img" aria-label="Planta da estrutura">';
Gb.forEach(function (dc) { Rb += '<rect x="' + Pb(dc[0]) + '" y="' + Qb(dc[3]) + '" width="' + ((dc[1] - dc[0]) * Nb).toFixed(1) + '" height="' + ((dc[3] - dc[2]) * Nb).toFixed(1) + '" fill="var(--surface-2)" stroke="var(--linha-forte)" stroke-width="0.6"/>'; });
Rb += '<rect x="' + Pb(Fb.x0) + '" y="' + Qb(Fb.y1) + '" width="' + ((Fb.x1 - Fb.x0) * Nb).toFixed(1) + '" height="' + ((Fb.y1 - Fb.y0) * Nb).toFixed(1) + '" fill="none" stroke="var(--aco)" stroke-width="1" stroke-dasharray="4 3"/>';
var Sb = Db.parede; Rb += '<rect x="' + Pb(Sb.x0) + '" y="' + Qb(Sb.y1) + '" width="' + ((Sb.x1 - Sb.x0) * Nb).toFixed(1) + '" height="' + ((Sb.y1 - Sb.y0) * Nb).toFixed(1) + '" fill="none" stroke="var(--texto-fraco)" stroke-width="1"/>';
var Tb = Math.max(1, Math.ceil((Fb.y1 - Fb.y0) / Db.cobertura.sTercaMax));
for (var Ub = 0; Ub <= Tb; Ub++) { var Vb = Fb.y0 + Ub * (Fb.y1 - Fb.y0) / Tb; Rb += '<line x1="' + Pb(Fb.x0) + '" x2="' + Pb(Fb.x1) + '" y1="' + Qb(Vb) + '" y2="' + Qb(Vb) + '" stroke="var(--linha-forte)" stroke-width="0.7"/>'; }
Db.pilares.x.forEach(function (dc) { Rb += '<line x1="' + Pb(dc) + '" x2="' + Pb(dc) + '" y1="' + Qb(Fb.y0) + '" y2="' + Qb(Fb.y1) + '" stroke="var(--aco)" stroke-width="2"/>'; Db.pilares.y.forEach(function (ec) { Rb += '<circle cx="' + Pb(dc) + '" cy="' + Qb(ec) + '" r="4" fill="var(--texto)"/>'; }); });
Rb += '<text class="t" x="' + Mb + '" y="11">Planta: vigas V (azul), terças, pilares, vidro e deck</text></svg>';
var Wb = function (dc) { return Db.zTelhaRef + Db.cobertura.incl * (Db.yRef - dc); }, Xb = Wb(Fb.y0) + 0.2, Yb = Db.baseZ - 0.3, Zb = 380, _b = 150, $b = Math.min((Zb - 2 * Mb) / Math.max(Fb.y1 - Fb.y0, 0.5), (_b - 2 * Mb) / Math.max(Xb - Yb, 0.5));
function ac(dc) { return (Mb + (dc - Fb.y0) * $b).toFixed(1); } function bc(dc) { return (_b - Mb - (dc - Yb) * $b).toFixed(1); }
var cc = '<svg viewBox="0 0 ' + Zb + " " + _b + '" role="img" aria-label="Corte da cobertura">';
cc += '<line x1="' + ac(Fb.y0) + '" x2="' + ac(Fb.y1) + '" y1="' + bc(Db.baseZ) + '" y2="' + bc(Db.baseZ) + '" stroke="var(--texto-fraco)" stroke-width="1"/>';
cc += '<line x1="' + ac(Fb.y0) + '" y1="' + bc(Wb(Fb.y0)) + '" x2="' + ac(Fb.y1) + '" y2="' + bc(Wb(Fb.y1)) + '" stroke="var(--aco)" stroke-width="2.5"/>';
cc += '<line x1="' + ac(Db.parede.y0) + '" x2="' + ac(Db.parede.y1) + '" y1="' + bc(Db.vidroTopo) + '" y2="' + bc(Db.vidroTopo) + '" stroke="var(--texto-fraco)" stroke-dasharray="3 3"/>';
Db.pilares.y.forEach(function (dc) { cc += '<line x1="' + ac(dc) + '" x2="' + ac(dc) + '" y1="' + bc(Db.baseZ) + '" y2="' + bc(Db.vidroTopo) + '" stroke="var(--texto)" stroke-width="3"/>'; });
cc += '<text class="t" x="' + Mb + '" y="11">Corte: telha (inclinação ' + m(i(F().t1.incl, 0), 1) + " %), topo do vidro e pilares</text></svg>";
return '<div class="meg-desenho" data-meg="desenho">' + Rb + cc + "</div>";
}
function X() {
var Cb = g(), Db = F(), Eb = Db.obra.nome || (s() || {}).nome || "";
var Fb = (Eb ? Eb + " · " : "") + "NBR 7190-1:2022 · NBR 6123 · NBR 6120 · NBR 8681 · MLC EN 14080 (fonte secundária)";
var Gb = [A("exemplo", "Carregar exemplo Casa Mar", { ico: "camadas", dica: "Preenche a tela com a obra de regressão do módulo: casa de uma água e dois decks em Balneário Camboriú" }), A("novo", "Começar do zero", { ico: "livro" })];
var Hb = B.calc && B.calc.rodando;
var Ib = '<button type="button" class="btn primary" data-meg-acao="calcular" id="meg-calcular"' + (Hb ? " disabled" : "") + ' title="Calcula a opção ativa em paralelo; a tela continua livre">' + p("raio", 15) + " Calcular</button>";
return Cb.cab({ iconeHtml: p("estrutura", 22), titulo: "Estruturas de madeira", sub: Fb, acoes: Gb, primariaHtml: Ib }).replace("<h1>", '<h1 id="meg-tit">');
}
function Y() {
var Cb = g(), Db = I(); if (!Cb) return "";
if (B.erro) return Cb.aviso({ tom: "erro", titulo: "O cálculo não terminou", texto: B.erro });
if (B.calc && B.calc.modo === "pagina" && B.calc.rodando) return Cb.aviso({ tom: "alerta", titulo: "Calculando na própria página", texto: "O navegador não abriu o processo paralelo: a tela fica parada até terminar." });
if (Db && B.desatualizado[F().ativa]) return Cb.aviso({ tom: "alerta", titulo: "Resultado desatualizado", texto: "Você mudou algum dado depois do último cálculo. Calcule de novo para as saídas refletirem a mudança." });
if (Db && Db.semSolucao) return Cb.aviso({ tom: "erro", titulo: "Sem solução dentro dos limites de altura", texto: "Alguma peça não passa na maior seção permitida. Aumente os limites no passo 3 ou mude a geometria." });
if (Db && h(Db.achados).length) return Cb.aviso({ tom: "alerta", titulo: h(Db.achados).length + " achado(s) do pente-fino", texto: "Cada um vem com o que é, como corrigir e o botão para ver no 3D (passo 4)." });
return "";
}
var Z = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
function _(Cb) {
if (!Cb) return { atende: false, itens: [] };
if (Cb.situacao) return Cb.situacao;
var Db = []; h(Cb.achados).forEach(function (Fb) { Db.push({ tipo: "achado", texto: Fb.mensagem, peca: Fb.peca, correcao: Fb.correcao, regra: Fb.regra }); });
if (Cb.ligOk === false) Db.push({ tipo: "ligacao", texto: "Ligação reprovada no cálculo.", correcao: "Aumentar fixadores, chapa ou seção e recalcular." });
if (Cb.semSolucao) Db.push({ tipo: "recusa", texto: "O dimensionamento não encontrou solução." });
var Eb = [];
h(Cb.avisosAnalise).forEach(function (Fb) { var Gb = typeof Fb === "string" ? Fb : JSON.stringify(Fb), Hb = d().classeAviso ? d().classeAviso(Gb) : { classe: "bloqueante" }; if (Hb.classe === "informativo") Eb.push({ tipo: "premissa", cod: Hb.cod, texto: Gb, porque: Hb.porque }); else Db.push({ tipo: "aviso", texto: Gb }); });
return { atende: !Db.length, itens: Db, premissas: Eb };
}
function $(Cb) { var Db = _(Cb); return Cb.semSolucao ? "Sem solução" : (Db.atende ? "Atende" : "Com pendências (" + Db.itens.length + ")"); }
var aa = { base: "P1", placa: "P1", chumbadores: "P1", solda: "P1", topo: "P1", topoV: "P1", reforcoV: "V1", apoioV: "P1", tercaV: "T01", verga: "VG1", escora: "ES1-03a", bloqueador: "BL01-1", fita: "FX011a" };
function ba(Cb, Db) {
if (Cb.peca) return Cb.peca;
var Eb = String(Cb.texto || ""), Fb = Object.keys(aa).filter(function (Lb) { return new RegExp("\\b" + Lb + "\\b", "i").test(Eb); })[0];
var Gb = Db && Db.fonte && Db.fonte.pecas || [], Hb = Fb ? aa[Fb] : null;
if (/R73|DS\/cx|contraventamentoX|contraventamento em X/.test(Eb)) { var Ib = Gb.filter(function (Lb) { return /-CX\d+$/.test(Lb.id); })[0]; if (Ib) return Ib.id; }
if (Hb && (!Gb.length || Gb.some(function (Lb) { return Lb.id === Hb; }))) return Hb;
var Jb = /Grupo (\w+) reprovado/.exec(Eb); if (Jb) { var Kb = { T: "T01", V: "V1", P: "P1", ES: "ES1-03a", BL: "BL01-1", VG: "VG1", TR: "TR1a", PD: "PD1" }[Jb[1]]; if (Kb) return Kb; }
return Gb.length ? Gb[0].id : null;
}
function ca(Cb) {
var Db = h(Cb && Cb.premissas); if (!Db.length) return "";
return '<details class="meg-prem" data-meg="premissas" data-n="' + Db.length + '" style="border:1px solid #c9ced6;background:#f6f7f9;padding:8px 12px;margin:0 0 12px;border-radius:6px"><summary><b>Premissas adotadas</b> (' + Db.length + ') — informativas, não impedem a emissão</summary>' +
Db.map(function (Eb, Fb) { return '<div data-meg-prem="' + Fb + '" style="margin:6px 0 0"><b>' + l(Eb.cod || "") + "</b> — " + l(Eb.texto) + (Eb.porque ? '<div style="opacity:.75;font-size:.92em">' + l(Eb.porque) + "</div>" : "") + "</div>"; }).join("") + "</details>";
}
function da(Cb) {
var Db = _(Cb), Eb = g(); if (!Cb || !Eb) return "";
if (Db.atende) return '<div class="meg-sit ok" data-meg="situacao" data-atende="1"><b>Situação: atende</b> — todas as verificações atendem; sem achado, ligação reprovada nem pendência bloqueante.</div>' + ca(Db);
var Fb = '<div class="meg-sit" data-meg="situacao" data-atende="0" style="border:2px solid #a3352b;background:#fbf1ef;padding:10px 12px;margin:0 0 12px;border-radius:6px"><b style="color:#a3352b">Situação: NÃO ATENDE — ' + Db.itens.length + " item(ns) bloqueante(s). Resolva antes de emitir qualquer documento.</b>";
Db.itens.forEach(function (Gb, Hb) {
Fb += '<div class="meg-achado" data-meg-sit="' + Hb + '" data-tipo="' + l(Gb.tipo) + '"><div>' + y(Gb.tipo === "ligacao" || Gb.tipo === "recusa" || Gb.tipo === "grupo" ? "Reprovado" : (Gb.tipo === "achado" ? "Achado" : "Aviso bloqueante"), "erro") + (Gb.peca ? " <b>" + l(Gb.peca) + "</b>" : "") + "</div><p><b>O que é:</b> " + l(Gb.texto) + "</p>" +
(Gb.correcao ? "<p><b>Como corrigir:</b> " + l(Gb.correcao) + "</p>" : "") + '<div class="meg-linha">' + A("sit-corrigir", "Corrigir", { sm: 1, v: Hb, pri: 1 }) + A("sit-3d", "Mostrar no 3D", { sm: 1, v: Hb, dis: !B.res[Cb.opcao] }) + "</div></div>";
});
return Fb + "</div>" + ca(Db);
}
function ea() { return '<div class="meg-faixa" data-meg="faixa" style="border:1px solid #a3352b;color:#a3352b;text-align:center;font-weight:600;padding:6px;margin:0 0 10px;border-radius:4px">' + l(Z) + "</div>"; }
function fa() {
var Cb = g(), Db = I(); if (!Cb || !Db) return "";
var Eb = Db.cmp || {}, Fb = c().opcaoDe(F(), Db.opcao);
return Cb.kpis([
{ rotulo: "Situação", valor: $(Db), sub: "opção " + Db.opcao + (Db.soDeck ? " · deck calculado (T7)" : ""), tom: Db.semSolucao ? "neg" : (_(Db).atende ? "pos" : "alerta"), id: "meg-k-sit" },
{ rotulo: "Aproveitamento", valor: Db.soDeck && !Db.deck ? "—" : m(Db.soDeck ? Db.deck.etaMax : Eb.etaMax, 2), sub: Db.soDeck && !Db.deck ? "deck sem verificação estrutural" : (Db.soDeck ? "η máximo do deck (tábua, barrote, viga, pilarete, guarda-corpo)" : "η máximo entre os grupos"), tom: Eb.etaMax > 1 ? "neg" : (Eb.etaMax > 0.9 ? "alerta" : ""), id: "meg-k-eta" },
{ rotulo: "Madeira", valor: m(Eb.volume, 2) + " m³", sub: Eb.pecas + " peças", id: "meg-k-vol" },
{ rotulo: "Ferragens", valor: m(Eb.acoKg, 0) + " kg", sub: m(Eb.pinos, 0) + " pinos/parafusos Ø16", id: "meg-k-fer" },
{ rotulo: "Preço com BDI", valor: n(Eb.preco), sub: "custo direto " + n(Eb.custo) + (Eb.adotados ? " · " + Eb.adotados + " adoções" : ""), id: "meg-k-preco" }
]);
}
function ga() {
var Cb = g();
return Cb.abas(E.map(function (Db) { return { rotulo: Db.id + ". " + Db.nome, ativa: B.passo === Db.id, attrs: 'data-meg-acao="passo" data-meg-v="' + Db.id + '"' }; }), { id: "meg-passos" });
}
function ha() {
var Cb = g(), Db = F();
var Eb = Db.opcoes.map(function (Fb) { return { rotulo: "Opção " + Fb.id + (B.res[Fb.id] || B.resumos[Fb.id] ? "" : "  (sem cálculo)"), ativa: B.passo !== 6 && Db.ativa === Fb.id, attrs: 'data-meg-acao="opcao" data-meg-v="' + Fb.id + '"' }; });
Eb.push({ rotulo: "Comparar A, B e C", ativa: B.comparar === true, attrs: 'data-meg-acao="comparar"' });
return Cb.abas(Eb, { id: "meg-opcoes" });
}
function ia() {
var Cb = F(), Db = a.AcoIsopletas; if (!Db || Cb.obra.lat == null || Cb.obra.lon == null) return null;
try { var Eb = Db.v0(Cb.obra.lat, Cb.obra.lon); return Eb && !Eb.erro ? Eb : null; } catch (Fb) { return null; }
}
function ja() {
var Cb = F(), Db = Cb.obra, Eb = ia(), Fb = "";
Fb += z({ titulo: "Onde é a obra", sub: "A cidade dá o V0 no mapa de isopletas da NBR 6123. Endereço com cidade e estado, link do mapa ou coordenadas (ex.: −26,99 −48,635).", corpoHtml:
'<div class="meg-grade">' + V("Nome da obra", "obra.nome", { tipo: "txt" }) + V("Cidade, endereço ou coordenadas", "obra.local", { tipo: "txt", ph: "Balneário Camboriú/SC" }) + "</div>" +
'<div class="meg-linha">' + A("localizar", B.buscando ? "Procurando…" : "Localizar", { sm: 1, dis: B.buscando }) + "</div>" + ka() +
'<div class="meg-grade">' + V("Latitude", "obra.lat", { un: "graus" }) + V("Longitude", "obra.lon", { un: "graus" }) + "</div>" +
(Eb ? '<p class="meg-nota" data-meg="v0"><b>V0 = ' + m(Eb.v0Adotado, 0) + " m/s</b> — " + l(String(Eb.texto || "").slice(0, 260)) + "</p>" : '<p class="meg-nota" data-meg="v0">Informe a cidade ou as coordenadas para achar o V0.</p>') });
Fb += z({ titulo: "Vento e terreno", sub: "S1 (topografia), categoria de rugosidade e grupo do fator estatístico S3.", corpoHtml: '<div class="meg-grade">' +
V("Terreno (S1)", "obra.s1tipo", { tipo: "sel", opcoes: [["plano", "Plano ou fracamente acidentado"], ["talude", "Talude"], ["morro", "Morro"], ["vale", "Vale profundo"]] }) +
V("Valor de S1", "obra.s1", { dica: "Plano 1,0; talude ou morro: valor do estudo; vale 0,9" }) +
V("Categoria de rugosidade", "obra.categoria", { tipo: "sel", opcoes: [["I", "I — mar aberto, lagos"], ["II", "II — campo aberto, poucos obstáculos"], ["III", "III — subúrbios, casas baixas"], ["IV", "IV — cidade, prédios até 25 m"], ["V", "V — grande cidade"]] }) +
V("Grupo S3 (NBR 6123:2023)", "obra.grupoS3", { tipo: "sel", opcoes: k() }) + "</div>" + j() });
Fb += z({ titulo: "Madeira: umidade e uso", sub: "Entram no kmod, na fluência (φ) e no tratamento.", corpoHtml: '<div class="meg-grade">' +
V("Classe de umidade", "obra.umidade", { tipo: "sel", opcoes: [["1", "1 — interna, seca"], ["2", "2 — coberta, ventilada"], ["3", "3 — exposta ao tempo (litoral)"], ["4", "4 — imersa ou em contato com a água"]] }) +
V("Categoria de uso (NBR 16143)", "obra.usoCat", { tipo: "sel", opcoes: [["1", "1 — interno seco"], ["2", "2 — interno úmido"], ["3", "3 — externo, sem contato com o solo"], ["4", "4 — contato com solo ou água doce"], ["5", "5 — água salgada"]] }) + "</div>" });
Fb += z({ titulo: "Vento avançado", sub: "Deixe em branco para o sistema tirar da geometria da cobertura. Desde a R04 o cálculo SEMPRE usa a geometria da cobertura (telha + testeira); se o valor digitado aqui divergir, vale o da geometria e o bloco de situação traz o aviso M1.", corpoHtml: '<div class="meg-grade">' + V("Altura da parede (h)", "obra.ventoH", { un: "m", dica: "Do piso ao beiral baixo; branco = calculado" }) + V("Altura da cumeeira", "obra.ventoHCumeeira", { un: "m", dica: "Do piso ao ponto mais alto da cobertura; branco = calculado" }) + "</div>" });
var Gb = Db.faces;
Fb += z({ titulo: "Fechamento das quatro fachadas", sub: "Aberta com vão grande vira abertura dominante (combinação excepcional).", corpoHtml: '<div class="meg-grade">' +
[["frente", "Frente"], ["fundo", "Fundos"], ["esquerda", "Lado esquerdo"], ["direita", "Lado direito"]].map(function (Hb) {
return V(Hb[1], "obra.faces." + Hb[0] + ".vedacao", { tipo: "sel", opcoes: [["misto", "Vidro ou misto (permeável)"], ["telha", "Fechada, sem abertura"], ["alvenaria", "Alvenaria"], ["aberta", "Aberta"]] });
}).join("") + "</div>" });
return Fb;
}
function ka() {
var Cb = B.busca; if (!Cb) return "";
if (Cb.erro) return '<p class="meg-nota" role="alert">' + l(Cb.erro) + "</p>";
return '<ul class="meg-lista">' + h(Cb.lista).map(function (Db, Eb) { return "<li>" + l(Db.nome || "") + " " + A("usar-local", "Usar este", { sm: 1, v: Eb }) + "</li>"; }).join("") + "</ul>";
}
function la() {
var Cb = F(), Db = Cb.t1, Eb = "";
Eb += z({ titulo: "Tipologia", corpoHtml: '<div class="meg-linha" role="radiogroup" aria-label="Tipologia">' +
A("tip", "T1 — Cobertura de uma água (casa, pavilhão)", { sm: 1, v: "T1", pri: Cb.tip === "T1" }) + A("tip", "T2 — Casa de duas águas (tesoura ou cumeeira portante)", { sm: 1, v: "T2", pri: Cb.tip === "T2" }) + A("tip", "T3 — Telhado de 4 águas (tesouras, meias-tesouras e espigões)", { sm: 1, v: "T3", pri: Cb.tip === "T3" }) + A("tip", "T4 — Telhado sextavado ou oitavado (quiosque poligonal, espigões e cubo central)", { sm: 1, v: "T4", pri: Cb.tip === "T4" }) + A("tip", "Pergolado (T5)", { sm: 1, v: "T5", pri: Cb.tip === "T5" }) + A("tip", "T7 — Somente deck elevado", { sm: 1, v: "T7", pri: Cb.tip === "T7" }) + "</div>" +
'<p class="meg-nota">T1 calcula pilares, vigas V, terças, vergas e ligações. O deck (T7) pode acompanhar a T1 ou ficar sozinho; as outras tipologias entram na próxima entrega.</p>' });
if (Cb.tip === "T1") {
var Fb = '<div class="meg-grade">' +
V("Pilar 1: X", "t1.p1x", { un: "m" }) + V("Pilar 1: Y", "t1.p1y", { un: "m" }) + V("Vão entre as vigas V", "t1.vao", { un: "m", dica: "Distância entre os eixos dos pilares na direção das terças" }) +
V("Comprimento das vigas V", "t1.comp", { un: "m", dica: "Distância entre os eixos dos pilares na direção da viga" }) + V("Cota do piso (base dos pilares)", "t1.cotaPiso", { un: "m" }) +
V("Pé-direito (piso ao topo do vidro)", "t1.peDireito", { un: "m" }) + V("Altura disponível sob a telha", "t1.altDisp", { un: "m", dica: "Do topo do vidro à face de cima da telha, no lado baixo: é onde cabem verga, viga V e terça" }) +
V("Inclinação da telha", "t1.incl", { un: "%" }) + V("Beiral esquerdo", "t1.beiral.esq", { un: "m" }) + V("Beiral direito", "t1.beiral.dir", { un: "m" }) + V("Beiral frente", "t1.beiral.frente", { un: "m" }) + V("Beiral fundos", "t1.beiral.fundo", { un: "m" }) +
V("Afastamento do vidro: esquerda", "t1.afast.esq", { un: "m" }) + V("Afastamento do vidro: direita", "t1.afast.dir", { un: "m" }) + V("Afastamento do vidro: frente", "t1.afast.frente", { un: "m" }) + V("Afastamento do vidro: fundos", "t1.afast.fundo", { un: "m" }) +
V("Viga V de altura variável", "t1.vAltVar", { tipo: "sel", opcoes: [["true", "Sim (pontas afinadas)"], ["false", "Não (fundo reto)"]] }) + V("Altura da viga V na ponta", "t1.hPonta", { un: "m" }) + V("Altura MÁXIMA da V na ponta (atrás da testeira)", "t1.hPontaMax", { un: "m" }) + "</div>" +
'<p class="meg-nota">A verga do topo do vidro entra nas duas fachadas (frente e fundos), com travessa e pendural. O vento (altura da parede e da cumeeira) se calcula da geometria; ajuste em "Vento avançado" no passo 1 se precisar.</p>';
Eb += '<div class="meg-2col">' + z({ titulo: "Cobertura de uma água (T1)", corpoHtml: Fb }) + W() + "</div>";
}
if (Cb.tip === "T2") {
var Gb = '<div class="meg-grade">' +
V("Vão (largura entre eixos dos pilares)", "t2.vao", { un: "m" }) + V("Comprimento (direção da cumeeira)", "t2.comp", { un: "m", dica: "A cumeeira corre pela maior dimensão: comprimento ≥ vão (gire a planta)" }) + V("Pé-direito", "t2.peDireito", { un: "m" }) +
V("Inclinação das águas", "t2.incl", { un: "%", dica: "Mínimo 5 % para telha" }) + V("Cota do piso (base dos pilares)", "t2.cotaPiso", { un: "m" }) +
V("Beiral esquerdo", "t2.beiral.esq", { un: "m" }) + V("Beiral direito", "t2.beiral.dir", { un: "m" }) + V("Beiral frente", "t2.beiral.frente", { un: "m" }) + V("Beiral fundos", "t2.beiral.fundo", { un: "m" }) +
V("Sistema da cobertura", "t2.sistema", { tipo: "sel", opcoes: [["tesoura", "Tesouras Pratt com terças"], ["tesoura-howe", "Tesouras Howe com terças"], ["tesoura-fink", "Tesouras Fink (W) com terças"], ["cumeeira", "Cumeeira portante com caibros"]] }) +
V("Espaçamento das tesouras", "t2.sTes", { un: "m", dica: "Sistema tesoura: também define os pilares do perímetro (vão máximo = este valor)" }) + V("Espaçamento dos caibros", "t2.sCaibro", { un: "m", dica: "Sistema cumeeira portante" }) +
V("Vão máximo da viga de cumeeira", "t2.vMaxCumeeira", { un: "m", dica: "Entre pilares de cumeeira (e entre pilares do perímetro)" }) + V("Espaçamento máximo das terças", "t2.sTercaMax", { un: "m" }) +
V("Peso da telha com ripas", "t2.telhaPeso", { un: "kN/m²", dica: "Cerâmica ≈ 0,55; a telha da obra manda" }) + V("Assento do caibro no frechal", "t2.assento", { tipo: "sel", opcoes: [["deslizante", "Deslizante (sem empuxo)"], ["fixo", "Fixo (liga tirante de aço)"]] }) +
V("Vergas de vidro", "t2.vergasVidro", { tipo: "sel", opcoes: [["false", "Não"], ["true", "Sim (NÃO modelado: pendência)"]] }) + "</div>" +
'<p class="meg-nota">Opções A, B e C (passo 3): A = pilar de partida de 28 cm no sistema escolhido; B = pilar de 32 cm; C = o outro sistema. Vergas de vidro, caibros secundários e a torção por excentricidade do vento não são modelados (o resultado avisa).</p>';
Eb += '<div class="meg-2col">' + z({ titulo: "Casa de duas águas (T2)", corpoHtml: Gb }) + ra() + "</div>";
}
if (Cb.tip === "T3") {
var Hb = '<div class="meg-grade">' +
V("Planta do telhado", "t3.planta", { tipo: "sel", opcoes: [["retangular", "Retangular ou quadrada (4 águas)"], ["L", "Em L (6 águas, com rincão)"], ["TU", "Em T ou U (barra + 1 ou 2 pernas, rincão em cada canto côncavo)"]] }) + V(F().t3.planta === "TU" ? "Vão da barra, a larga (largura entre eixos dos pilares)" : (F().t3.planta === "L" ? "Vão da asa A, a larga (largura entre eixos dos pilares)" : "Vão (largura entre eixos dos pilares)"), "t3.vao", { un: "m", dica: "Mínimo 3 m" }) + V(F().t3.planta === "TU" ? "Comprimento da barra (direção X)" : (F().t3.planta === "L" ? "Comprimento da asa A (direção X)" : "Comprimento (direção da cumeeira)"), "t3.comp", { un: "m", dica: F().t3.planta === "L" ? "L canônico: asa A ao longo de X (a larga) e asa B ao longo de Z, com o canto externo na origem; comprimento A ≥ comprimento total da asa B." : "Comprimento ≥ vão. Comprimento = vão: planta quadrada (pirâmide, sem cumeeira). Entre 0 e 0,5 m a mais que o vão não é aceito." }) + (F().t3.planta === "L" ? V("Largura da asa B (menor ou igual à da asa A)", "t3.vaoB", { un: "m", dica: "Larguras iguais: as duas cumeeiras se encontram. Diferença entre 0 e 0,5 m não é aceita." }) + V("Comprimento total da asa B (direção Z)", "t3.compB", { un: "m", dica: "Exige comprimento B ≥ vão A + metade da largura B e comprimento A ≥ comprimento B." }) : "") + (F().t3.planta === "TU" ? V("Perna 1: início ao longo da barra (x)", "t3.l1x0", { un: "m", dica: "T: perna solta (x > 0 e perna dentro da barra). U: perna 1 encostada na ponta esquerda (x = 0) e perna 2 na direita." }) + V("Perna 1: largura (menor ou igual ao vão da barra)", "t3.l1w", { un: "m", dica: "Mínimo 3 m. Diferença para o vão da barra entre 0 e 0,5 m não é aceita." }) + V("Perna 1: comprimento total (direção Z, a partir da face da barra)", "t3.l1c", { un: "m", dica: "Exige comprimento >= vão da barra + assento + metade da largura da perna." }) + V("Perna 2 (só no U): início ao longo da barra (x)", "t3.l2x0", { un: "m", dica: "U: a perna 2 termina na ponta direita da barra (x + largura = comprimento da barra). Largura 0 = sem perna 2 (planta em T ou L)." }) + V("Perna 2: largura (0 = sem perna 2)", "t3.l2w", { un: "m" }) + V("Perna 2: comprimento total (direção Z)", "t3.l2c", { un: "m" }) : "") + V("Pé-direito (piso ao respaldo dos pilares)", "t3.peDireito", { un: "m" }) +
V("Inclinação das 4 águas", "t3.incl", { un: "%", dica: "Mínimo 5 % para telha" }) + V("Cota do piso (base dos pilares)", "t3.cotaPiso", { un: "m" }) + V("Beiral (igual nos 4 lados)", "t3.beiral", { un: "m", dica: "O espigão a 45° exige o mesmo beiral nos 4 lados" }) +
V("Tipo da tesoura", "t3.tesoura", { tipo: "sel", opcoes: [["pratt", "Pratt (diagonais tracionadas)"], ["howe", "Howe (diagonais comprimidas, ponta com folga de 10 mm)"]] }) + V("Espaçamento das tesouras principais", "t3.sTes", { un: "m", dica: "Entre as tesouras da cumeeira (a primeira e a última ficam nas pontas da cumeeira)" }) +
V("Espaçamento máximo das terças", "t3.sTercaMax", { un: "m" }) + V("Vão máximo entre pilares", "t3.vMaxPilar", { un: "m" }) + V("Peso da telha com ripas", "t3.telhaPeso", { un: "kN/m²", dica: "Cerâmica ≈ 0,55; a telha da obra manda" }) + "</div>" +
'<p class="meg-nota">A tesoura principal fica nos eixos da cumeeira; as meias-tesouras fazem o papel da cumeeira nas águas de cabeceira; os 4 espigões levam o empuxo ao canto, onde o anel do frechal (cinta de aço) o resolve. O vento em 4 águas usa a Tabela 5 da NBR 6123 (duas águas) como premissa declarada. Torção por excentricidade do vento e caibros secundários não são modelados. Planta em L: o rincão vira viga inclinada com calha; o vento usa o retângulo circunscrito (premissa a confirmar pelo RT).</p>';
Eb += '<div class="meg-2col">' + z({ titulo: "Telhado de 4 águas (T3)", corpoHtml: Hb }) + oa() + "</div>";
}
if (Cb.tip === "T5") {
var Ib = '<div class="meg-grade">' +
V("Vão (entre alinhamentos de pilares; direção dos caibros)", "t5.vao", { un: "m", dica: "De 1,5 a 6,5 m" }) + V("Comprimento (direção das vigas principais)", "t5.comp", { un: "m", dica: "Mínimo 1,5 m" }) + V("Pé-direito (lado alto)", "t5.peDireito", { un: "m", dica: "Mínimo 2,2 m; o lado baixo não pode ficar abaixo de 2,0 m" }) +
V("Balanço dos caibros", "t5.balCaibro", { un: "m", dica: "De 0 a 1,5 m" }) + V("Balanço das vigas principais", "t5.balViga", { un: "m", dica: "De 0 a 1,5 m" }) + V("Espaçamento máximo dos pilares", "t5.sPilarMax", { un: "m" }) +
V("Espaçamento dos caibros", "t5.sCaibro", { un: "m", dica: "De 0,3 a 1,2 m" }) + V("Mão-francesa (projeção horizontal)", "t5.mfD", { un: "m" }) + V("Sobrecarga de plantas/vasos", "t5.plantas", { un: "kN/m²", dica: "0 = sem plantas" }) +
V("Ripado de sombreamento", "t5.ripado.ativo", { tipo: "sel", opcoes: [["false", "Não"], ["true", "Sim"]] }) + V("Espaçamento das ripas", "t5.ripado.s", { un: "m" }) + V("Ripa: largura", "t5.ripado.b", { un: "m" }) + V("Ripa: altura", "t5.ripado.h", { un: "m" }) +
V("Cobertura", "t5.cobertura.tipo", { tipo: "sel", opcoes: [["nenhuma", "Nenhuma (só sombreamento)"], ["policarbonato", "Policarbonato alveolar"], ["vidro", "Vidro laminado"], ["telha-leve", "Telha leve"]] }) + V("Peso da cobertura", "t5.cobertura.peso", { un: "kN/m²", dica: "Vazio = padrão do tipo; o do fabricante manda" }) + V("Inclinação da cobertura", "t5.cobertura.incl", { un: "%", dica: "Mínimo 5 % com cobertura" }) +
V("Encostado em parede", "t5.encostado.ativo", { tipo: "sel", opcoes: [["false", "Não (livre, 2 alinhamentos de pilares)"], ["true", "Sim (1 alinhamento; a parede recebe a outra borda)"]] }) + V("Lado da parede", "t5.encostado.lado", { tipo: "sel", opcoes: [["alto", "Lado alto"], ["baixo", "Lado baixo"]] }) + V("Fechamento/obstrução lateral sob a cobertura", "t5.obstrucao", { tipo: "sel", opcoes: [["", "Não informado (vira pendência)"], ["nao", "Não há (aberto)"], ["sim", "Há (vidro, parede, cortina)"]], dica: "NBR 6123, 7.2.1: obstrução sob/junto à cobertura muda o vento" }) + V("Cobertura presa em", "t5.presaEm", { tipo: "sel", opcoes: [["caibros", "Caibros (padrão)"], ["ripas", "Ripas"]] }) + V("Cobertura/ripado como diafragma", "t5.diafragma", { tipo: "sel", opcoes: [["nao", "Não (padrão: eixo fraco do caibro livre no vão)"], ["sim", "Sim (cobertura rígida fixada trava o caibro)"]], dica: "Só com diafragma o ripado/cobertura trava o caibro; a força de travamento N/50 é verificada na fixação" }) + "</div>" +
'<p class="meg-nota">Pergolado em madeira laminada colada: pilares, 2 vigas principais, caibros e mãos-francesas nas duas direções (base rotulada: a fundação recebe só força). Com cobertura, o vento usa o modelo de cobertura isolada. A base engastada não é modelada.</p>';
Eb += '<div class="meg-2col">' + z({ titulo: "Pergolado (T5)", corpoHtml: Ib }) + ma() + "</div>";
}
if (Cb.tip === "T4") {
var Jb = '<div class="meg-grade">' +
V("Fechamento das faces (obrigatório)", "t4.fechamento", { tipo: "sel", opcoes: [["", "Escolha…"], ["fechado", "Fechado (faces com vedação)"], ["aberto", "Aberto (cobertura isolada, NBR 6123 item 8.2)"]] }) + V("Planta regular", "t4.n", { tipo: "sel", opcoes: [["6", "Hexágono (6 lados)"], ["8", "Octógono (8 lados)"]] }) + V("Raio (centro ao canto, eixos dos pilares)", "t4.R", { un: "m", dica: "Entre 1,8 e 12 m. Hexágono: raio = lado." }) + V("Pé-direito (piso ao respaldo dos pilares)", "t4.peDireito", { un: "m" }) +
V("Inclinação das águas", "t4.incl", { un: "%", dica: "Mínimo 5 % para telha; a mesma nas n águas" }) + V("Cota do piso (base dos pilares)", "t4.cotaPiso", { un: "m" }) + V("Beiral (igual nos n lados)", "t4.beiral", { un: "m" }) +
V("Pilar central", "t4.pilarCentral", { tipo: "sel", opcoes: [["nao", "Não (espigões em arco, anel de frechal como tirante)"], ["sim", "Sim (poste sob o cubo do ápice)"]] }) + V("Caibro de meio de água", "t4.caibroMeio", { tipo: "sel", opcoes: [["auto", "Automático (lado maior que 4,5 m)"], ["sim", "Sim, em todas as águas"], ["nao", "Não"]] }) +
V("Espaçamento máximo das terças", "t4.sTercaMax", { un: "m" }) + V("Vão máximo entre pilares", "t4.vMaxPilar", { un: "m" }) + V("Peso da telha com ripas", "t4.telhaPeso", { un: "kN/m²", dica: "Cerâmica ≈ 0,55; a telha da obra manda" }) + "</div>" +
'<p class="meg-nota">Os espigões radiais concorrem no CUBO do ápice (tubo de aço com chapas radiais, folga de 10 mm entre as peças); as terças formam anéis de espigão a espigão; o anel de frechal com cinta de aço resolve o empuxo no canto. O vento em telhado poligonal é premissa conservadora (Tabela 5 da NBR 6123 do retângulo circunscrito), a confirmar pelo RT. Torção por excentricidade do vento, caibros secundários e ripas não são modelados.</p>';
Eb += '<div class="meg-2col">' + z({ titulo: "Telhado sextavado / oitavado (T4)", corpoHtml: Jb }) + na() + "</div>";
}
Eb += (Cb.tip === "T2" || Cb.tip === "T3" || Cb.tip === "T4" || Cb.tip === "T5") ? "" : ua();
return Eb;
}
function ma() {
var Cb = F().t5 || {}, Db = Math.max(i(Cb.vao, 3.6), 1), Eb = Math.max(i(Cb.comp, 6), 1), Fb = Math.max(i(Cb.balCaibro, 0.5), 0), Gb = Math.max(i(Cb.balViga, 0.5), 0), Hb = Math.max(i(Cb.sPilarMax, 3), 0.5), Ib = Math.max(i(Cb.sCaibro, 0.6), 0.2), Jb = Math.max(i(Cb.mfD, 0.7), 0);
var Kb = (Cb.encostado || {}).ativo === true || (Cb.encostado || {}).ativo === "true", Lb = (Cb.encostado || {}).lado === "baixo" ? "baixo" : "alto", Mb = Cb.ripado || {}, Nb = Mb.ativo === true || Mb.ativo === "true", Ob = Math.max(i(Mb.s, 0.12), 0.04);
var Pb = Kb && Lb === "alto" ? 0 : -Fb, Qb = Kb && Lb === "baixo" ? Db : Db + Fb, Rb = -Gb, Sb = Eb + Gb, Tb = 360, Ub = 22, Vb = Math.min((Tb - 2 * Ub) / (Sb - Rb), 210 / Math.max(Qb - Pb + 0.6, 1)), Wb;
var Xb = function (gc) { return (Ub + (gc - Rb) * Vb).toFixed(1); }, Yb = function (gc) { return (Ub + 8 + (gc - Math.min(Pb, 0)) * Vb).toFixed(1); };
var Zb = Math.round((Math.max(Qb, Db) - Math.min(Pb, 0)) * Vb + 2 * Ub + 22), _b = '<svg viewBox="0 0 ' + Tb + " " + Zb + '" class="meg-svg" role="img" aria-label="Planta do pergolado: pilares, vigas principais, caibros, ripado e mãos-francesas">';
_b += '<text x="' + Ub + '" y="12" font-size="9" fill="currentColor">PLANTA — pergolado' + (Kb ? " encostado (lado " + Lb + ")" : " livre") + "</text>";
if (Kb) { var $b = Lb === "alto" ? 0 : Db, ac = Number(Yb($b)); _b += '<defs><pattern id="meg5h" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" stroke-width="0.8"/></pattern></defs><rect x="' + Xb(Rb - 0.2) + '" y="' + (Lb === "alto" ? ac - 8 : ac) + '" width="' + ((Sb - Rb + 0.4) * Vb).toFixed(1) + '" height="8" fill="url(#meg5h)" stroke="currentColor" stroke-width="0.8"/>'; }
var bc = Math.max(1, Math.ceil((Sb - Rb) / Ib - 1e-9));
for (Wb = 0; Wb <= bc; Wb++) { var cc = Rb + (Sb - Rb) * Wb / bc; _b += '<line x1="' + Xb(cc) + '" y1="' + Yb(Pb) + '" x2="' + Xb(cc) + '" y2="' + Yb(Qb) + '" stroke="currentColor" stroke-width="0.9"/>'; }
if (Nb) for (var dc = Pb + Ob / 2; dc < Qb; dc += Ob) _b += '<line x1="' + Xb(Rb) + '" y1="' + Yb(dc) + '" x2="' + Xb(Sb) + '" y2="' + Yb(dc) + '" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3 2"/>';
var ec = []; if (!(Kb && Lb === "alto")) ec.push(0); if (!(Kb && Lb === "baixo")) ec.push(Db);
var fc = Math.max(1, Math.ceil(Eb / Hb - 1e-9));
ec.forEach(function (gc) {
_b += '<line x1="' + Xb(Rb) + '" y1="' + Yb(gc) + '" x2="' + Xb(Sb) + '" y2="' + Yb(gc) + '" stroke="currentColor" stroke-width="2.6"/>';
for (var hc = 0; hc <= fc; hc++) {
var ic = Eb * hc / fc, jc = gc === 0 ? 1 : -1;
_b += '<line x1="' + Xb(ic) + '" y1="' + Yb(gc) + '" x2="' + Xb(ic + Jb) + '" y2="' + Yb(gc) + '" stroke="currentColor" stroke-width="1.4"/><line x1="' + Xb(ic) + '" y1="' + Yb(gc) + '" x2="' + Xb(ic) + '" y2="' + Yb(gc + jc * Math.min(Jb, Db / 3)) + '" stroke="currentColor" stroke-width="1.4"/>';
_b += '<rect x="' + (Number(Xb(ic)) - 3.5) + '" y="' + (Number(Yb(gc)) - 3.5) + '" width="7" height="7" fill="currentColor"/>';
}
});
return '<div class="meg-desenho">' + _b + '</svg><p class="meg-nota">Desenho esquemático ao vivo (sem escala exata): quadrados = pilares; linha grossa = vigas principais; linhas finas = caibros; tracejado = ripado; traço curto junto ao pilar = mão-francesa nas duas direções' + (Kb ? "; hachurado = parede de apoio" : "") + '.</p></div>';
}
function na() {
var Cb = F().t4, Db = i(Cb.n, 6) === 8 ? 8 : 6, Eb = Math.max(i(Cb.R, 4), 1.8), Fb = Math.max(i(Cb.beiral, 0), 0), Gb = Math.PI / Db, Hb = Eb + Fb / Math.cos(Gb), Ib = 360, Jb = 260, Kb = Math.min((Ib - 40) / (2 * Hb), (Jb - 40) / (2 * Hb)), Lb = Ib / 2, Mb = Jb / 2 + 6, Nb, Ob;
function Pb(Ub, Vb) { return [Lb + Ub * Kb * Math.cos(Vb), Mb + Ub * Kb * Math.sin(Vb)]; }
function Qb(Ub, Vb) { var Wb = [], Xb; for (Xb = 0; Xb < Db; Xb++) { var Yb = Pb(Ub, -Math.PI / 2 - Gb + 2 * Gb * Xb); Wb.push(Yb[0].toFixed(1) + "," + Yb[1].toFixed(1)); } return '<polygon points="' + Wb.join(" ") + '" fill="none" ' + Vb + "/>"; }
var Rb = '<svg viewBox="0 0 ' + Ib + " " + Jb + '" class="meg-svg" role="img" aria-label="Planta do telhado poligonal: beiral, espigões, terças em anel e cubo central"><text x="20" y="12" font-size="9" fill="currentColor">PLANTA DE COBERTURA — ' + Db + ' espigões e cubo central</text>';
Rb += Qb(Hb, 'stroke="currentColor" stroke-dasharray="3 2" stroke-width="0.8"') + Qb(Eb, 'stroke="currentColor" stroke-width="1.6"');
for (Ob = 1; Ob <= 3; Ob++) Rb += Qb(Eb * (1 - Ob / 4), 'stroke="currentColor" stroke-width="0.9"');
for (Nb = 0; Nb < Db; Nb++) { var Sb = -Math.PI / 2 - Gb + 2 * Gb * Nb, Tb = Pb(Hb, Sb); Rb += '<line x1="' + Tb[0].toFixed(1) + '" y1="' + Tb[1].toFixed(1) + '" x2="' + Lb + '" y2="' + Mb + '" stroke="currentColor" stroke-width="2.4"/>'; }
Rb += '<circle cx="' + Lb + '" cy="' + Mb + '" r="4" fill="currentColor"/>';
return '<div class="meg-desenho">' + Rb + '</svg><p class="meg-nota">Desenho esquemático ao vivo (sem escala exata): linha grossa = espigões e frechal; linhas finas = terças em anel; tracejado = beiral; ponto = cubo do ápice.</p></div>';
}
function oa() {
if (F().t3.planta === "L") return qa();
if (F().t3.planta === "TU") return pa();
var Cb = F().t3, Db = Math.max(i(Cb.comp, 12), 1), Eb = Math.max(i(Cb.vao, 8), 1), Fb = Math.max(i(Cb.beiral, 0), 0), Gb = 360, Hb = Math.min((Gb - 40) / (Db + 2 * Fb), 200 / (Eb + 2 * Fb)), Ib = 20, Jb = 20, Kb = function (Wb, Xb) { return [Ib + (Wb + Fb) * Hb, Jb + (Eb + Fb - Xb) * Hb]; };
var Lb = Kb(-Fb, Eb + Fb), Mb = Kb(Db + Fb, -Fb), Nb = Kb(0, 0), Ob = Kb(Db, Eb), Pb = Kb(Math.min(Eb / 2, Db / 2), Eb / 2), Qb = Kb(Math.max(Db - Eb / 2, Db / 2), Eb / 2), Rb, Sb = '<svg viewBox="0 0 ' + Gb + " " + (Math.round((Eb + 2 * Fb) * Hb) + 44) + '" class="meg-svg" role="img" aria-label="Planta do telhado de 4 águas: beiral, cumeeira, espigões e tesouras">';
Sb += '<text x="' + Ib + '" y="12" font-size="9" fill="currentColor">PLANTA DE COBERTURA — espigões a 45°</text><rect x="' + Lb[0] + '" y="' + Lb[1] + '" width="' + (Mb[0] - Lb[0]) + '" height="' + (Mb[1] - Lb[1]) + '" fill="none" stroke="currentColor" stroke-dasharray="3 2" stroke-width="0.8"/><rect x="' + Nb[0] + '" y="' + Ob[1] + '" width="' + (Ob[0] - Nb[0]) + '" height="' + (Nb[1] - Ob[1]) + '" fill="none" stroke="currentColor" stroke-width="1.6"/>';
[[Nb, Pb], [Kb(0, Eb), Pb], [Kb(Db, 0), Qb], [Ob, Qb]].forEach(function (Wb) { Sb += '<line x1="' + Wb[0][0] + '" y1="' + Wb[0][1] + '" x2="' + Wb[1][0] + '" y2="' + Wb[1][1] + '" stroke="currentColor" stroke-width="2.2"/>'; });
Sb += '<line x1="' + Pb[0] + '" y1="' + Pb[1] + '" x2="' + Qb[0] + '" y2="' + Qb[1] + '" stroke="currentColor" stroke-width="2.6"/><line x1="' + Nb[0] + '" y1="' + Pb[1] + '" x2="' + Pb[0] + '" y2="' + Pb[1] + '" stroke="currentColor" stroke-width="1.2"/><line x1="' + Qb[0] + '" y1="' + Qb[1] + '" x2="' + Ob[0] + '" y2="' + Qb[1] + '" stroke="currentColor" stroke-width="1.2"/>';
var Tb = Math.max(0.5, i(Cb.sTes, 4)), Ub = Db - Eb < 0.05 ? 0 : Math.max(1, Math.ceil((Db - Eb) / Tb - 1e-9));
for (Rb = 0; Rb <= Ub; Rb++) { var Vb = Kb(Db - Eb < 0.05 ? Db / 2 : Eb / 2 + (Db - Eb) * Rb / Ub, 0)[0]; Sb += '<line x1="' + Vb + '" y1="' + Ob[1] + '" x2="' + Vb + '" y2="' + Nb[1] + '" stroke="currentColor" stroke-width="1.2"/>'; if (Db - Eb < 0.05) break; }
return '<div class="meg-desenho">' + Sb + '</svg><p class="meg-nota">Desenho esquemático ao vivo (sem escala exata): linha grossa = espigões e cumeeira; linhas finas = tesouras principais (transversais) e meias-tesouras (cabeceiras); tracejado = beiral.</p></div>';
}
function pa() {
var Cb = F().t3, Db = a.MadT3TUMembros, Eb = Math.max(i(Cb.comp, 12), 1), Fb = Math.max(i(Cb.vao, 6), 1), Gb = Math.max(i(Cb.beiral, 0), 0), Hb = [{ x0: i(Cb.l1x0, 0), w: i(Cb.l1w, 0), c: i(Cb.l1c, 0) }];
if (i(Cb.l2w, 0) > 0) Hb.push({ x0: i(Cb.l2x0, 0), w: i(Cb.l2w, 0), c: i(Cb.l2c, 0) });
var Ib = 0, Jb = null; Hb.forEach(function (Rb) { Ib = Math.max(Ib, Rb.c); });
try { Jb = Db ? Db.contornoDe({ a: Eb, b: Fb, legs: Hb.map(function (Rb) { return { x0: Rb.x0, w: Rb.w, c: Rb.c }; }) }) : null; } catch (Rb) { Jb = null; }
if (!Jb || !(Ib > 0)) return '<div class="meg-desenho"><p class="meg-nota">Informe a barra e as pernas para ver a planta em T/U.</p></div>';
var Kb = 360, Lb = Math.min((Kb - 40) / (Eb + 2 * Gb), 220 / (Ib + 2 * Gb)), Mb = 20, Nb = 20, Ob = function (Rb, Sb) { return [Mb + (Rb + Gb) * Lb, Nb + (Ib + Gb - Sb) * Lb]; };
function Pb(Rb, Sb, Tb, Ub) { return '<line x1="' + Rb[0] + '" y1="' + Rb[1] + '" x2="' + Sb[0] + '" y2="' + Sb[1] + '" stroke="currentColor" stroke-width="' + Ub + '"' + (Tb ? ' stroke-dasharray="' + Tb + '"' : "") + "/>"; }
var Qb = '<svg viewBox="0 0 ' + Kb + " " + (Math.round((Ib + 2 * Gb) * Lb) + 44) + '" class="meg-svg" role="img" aria-label="Planta do telhado em T ou U: contorno, cumeeiras e pernas">';
Qb += '<text x="' + Mb + '" y="12" font-size="9" fill="currentColor">PLANTA EM ' + (Hb.length > 1 ? "U" : "T") + " — contorno e cumeeiras</text>" + '<polygon points="' + Jb.map(function (Rb) { return Ob(Rb[0], Rb[1]).join(","); }).join(" ") + '" fill="none" stroke="currentColor" stroke-width="1.6"/>';
Qb += Pb(Ob(Fb / 2, Fb / 2), Ob(Eb - Fb / 2, Fb / 2), null, 2.6);
Hb.forEach(function (Rb) { Qb += Pb(Ob(Rb.x0 + Rb.w / 2, Fb - Rb.w / 2), Ob(Rb.x0 + Rb.w / 2, Rb.c - Rb.w / 2), null, 2.6); });
return '<div class="meg-desenho">' + Qb + '</svg><p class="meg-nota">Desenho esquemático ao vivo (sem escala exata): linha fina = contorno das paredes; linha grossa = cumeeiras da barra e das pernas.</p></div>';
}
function qa() {
var Cb = F().t3, Db = Math.max(i(Cb.comp, 12), 1), Eb = Math.max(i(Cb.vao, 8), 1), Fb = Math.max(i(Cb.compB, 11), 1), Gb = Math.max(i(Cb.vaoB, 5), 1), Hb = Math.max(i(Cb.beiral, 0), 0), Ib = 360, Jb = Math.min((Ib - 40) / (Db + 2 * Hb), 220 / (Fb + 2 * Hb)), Kb = 20, Lb = 20, Mb = function (Tb, Ub) { return [Kb + (Tb + Hb) * Jb, Lb + (Fb + Hb - Ub) * Jb]; };
function Nb(Tb, Ub, Vb, Wb) { return '<line x1="' + Tb[0] + '" y1="' + Tb[1] + '" x2="' + Ub[0] + '" y2="' + Ub[1] + '" stroke="currentColor" stroke-width="' + Wb + '"' + (Vb ? ' stroke-dasharray="' + Vb + '"' : "") + "/>"; }
function Ob(Tb, Ub, Vb) { return '<polygon points="' + Tb.map(function (Wb) { return Mb(Wb[0], Wb[1]).join(","); }).join(" ") + '" fill="none" stroke="currentColor" stroke-width="' + Vb + '"' + (Ub ? ' stroke-dasharray="' + Ub + '"' : "") + "/>"; }
var Pb = '<svg viewBox="0 0 ' + Ib + " " + (Math.round((Fb + 2 * Hb) * Jb) + 44) + '" class="meg-svg" role="img" aria-label="Planta do telhado em L: beiral, espigões, rincão e cumeeiras">';
Pb += '<text x="' + Kb + '" y="12" font-size="9" fill="currentColor">PLANTA EM L — espigões e rincão a 45°</text>' + Ob([[-Hb, -Hb], [Db + Hb, -Hb], [Db + Hb, Eb + Hb], [Gb + Hb, Eb + Hb], [Gb + Hb, Fb + Hb], [-Hb, Fb + Hb]], "3 2", 0.8) + Ob([[0, 0], [Db, 0], [Db, Eb], [Gb, Eb], [Gb, Fb], [0, Fb]], null, 1.6);
var Qb = Eb / 2, Rb = Gb / 2, Sb = [Rb, Eb - Rb];
[[[0, 0], [Qb, Qb]], [[Db, 0], [Db - Qb, Qb]], [[Db, Eb], [Db - Qb, Qb]], [[0, Fb], [Rb, Fb - Rb]], [[Gb, Fb], [Rb, Fb - Rb]]].forEach(function (Tb) { Pb += Nb(Mb(Tb[0][0], Tb[0][1]), Mb(Tb[1][0], Tb[1][1]), null, 2.2); });
if (Eb - Gb > 0.01) Pb += Nb(Mb(Qb, Qb), Mb(Sb[0], Sb[1]), null, 2.2);
Pb += Nb(Mb(Gb, Eb), Mb(Sb[0], Sb[1]), "5 2", 2.6) + Nb(Mb(Qb, Qb), Mb(Db - Qb, Qb), null, 2.6) + Nb(Mb(Rb, Rb), Mb(Rb, Fb - Rb), null, 2.6);
return '<div class="meg-desenho">' + Pb + '</svg><p class="meg-nota">Desenho esquemático ao vivo (sem escala exata): linha grossa = espigões e cumeeiras; tracejado grosso = RINCÃO (com calha); tracejado fino = beiral.</p></div>';
}
function ra() {
var Cb = F().t2, Db = Math.max(i(Cb.comp, 12), 1), Eb = Math.max(i(Cb.vao, 8), 1), Fb = i(Cb.incl, 30) / 100, Gb = i(Cb.peDireito, 3), Hb = Cb.beiral || {}, Ib = i(Hb.esq, 0), Jb = i(Hb.dir, 0), Kb = i(Hb.frente, 0), Lb = i(Hb.fundo, 0), Mb = Cb.sistema === "cumeeira";
var Nb = 360, Ob = Math.min((Nb - 40) / (Db + Ib + Jb), 130 / (Eb + Kb + Lb)), Pb = 20, Qb = 14, Rb = function (qc, rc) { return [Pb + (qc + Ib) * Ob, Qb + (Eb + Lb - rc) * Ob]; };
var Sb = Rb(-Ib, Eb + Lb), Tb = Rb(Db + Jb, -Kb), Ub = Rb(0, 0), Vb = Rb(Db, Eb), Wb = '<svg viewBox="0 0 ' + Nb + ' 330" class="meg-svg" role="img" aria-label="Desenho da casa de duas águas: planta e corte transversal">';
Wb += '<text x="' + Pb + '" y="10" font-size="9" fill="currentColor">PLANTA — ' + (Mb ? "cumeeira e caibros" : "tesouras") + '</text><rect x="' + Sb[0] + '" y="' + Sb[1] + '" width="' + (Tb[0] - Sb[0]) + '" height="' + (Tb[1] - Sb[1]) + '" fill="none" stroke="currentColor" stroke-dasharray="3 2"/><rect x="' + Ub[0] + '" y="' + Vb[1] + '" width="' + (Vb[0] - Ub[0]) + '" height="' + (Ub[1] - Vb[1]) + '" fill="none" stroke="currentColor" stroke-width="1.4"/>';
var Xb = Rb(0, Eb / 2)[1]; Wb += '<line x1="' + Sb[0] + '" y1="' + Xb + '" x2="' + Tb[0] + '" y2="' + Xb + '" stroke="currentColor" stroke-width="2"/>';
var Yb = Math.max(0.5, Mb ? i(Cb.sCaibro, 1) : i(Cb.sTes, 4)), Zb = Math.max(1, Math.ceil(Db / Yb - 1e-9)), _b;
for (_b = 0; _b <= Zb; _b++) { var $b = Rb(Db * _b / Zb, 0)[0]; Wb += '<line x1="' + $b + '" y1="' + Vb[1] + '" x2="' + $b + '" y2="' + Ub[1] + '" stroke="currentColor" stroke-width="' + (Mb ? 0.6 : 1.2) + '"/>'; }
var ac = Qb + (Eb + Lb + Kb) * Ob + 34, bc = Math.min((Nb - 40) / (Eb + Kb + Lb), 110 / Math.max(Gb + Fb * (Eb / 2) + 0.5, 1)), cc = function (qc) { return Pb + (qc + Kb) * bc; }, dc = function (qc) { return ac + 110 - qc * bc; };
var ec = Gb + Fb * Eb / 2, fc = Gb - Fb * Kb, gc = Gb - Fb * Lb;
Wb += '<text x="' + Pb + '" y="' + (ac - 8) + '" font-size="9" fill="currentColor">CORTE TRANSVERSAL — i = ' + i(Cb.incl, 30) + ' %</text><polyline fill="none" stroke="currentColor" stroke-width="1.6" points="' + cc(-Kb) + "," + dc(fc) + " " + cc(Eb / 2) + "," + dc(ec) + " " + cc(Eb + Lb) + "," + dc(gc) + '"/>';
Wb += '<line x1="' + cc(0) + '" y1="' + dc(0) + '" x2="' + cc(0) + '" y2="' + dc(Gb) + '" stroke="currentColor" stroke-width="3"/><line x1="' + cc(Eb) + '" y1="' + dc(0) + '" x2="' + cc(Eb) + '" y2="' + dc(Gb) + '" stroke="currentColor" stroke-width="3"/><line x1="' + (Pb - 6) + '" y1="' + dc(0) + '" x2="' + (Nb - 14) + '" y2="' + dc(0) + '" stroke="currentColor" stroke-width="0.6"/>';
if (Mb) Wb += '<line x1="' + cc(Eb / 2) + '" y1="' + dc(0) + '" x2="' + cc(Eb / 2) + '" y2="' + dc(ec) + '" stroke="currentColor" stroke-width="3"/>'; else Wb += '<line x1="' + cc(0) + '" y1="' + dc(Gb) + '" x2="' + cc(Eb) + '" y2="' + dc(Gb) + '" stroke="currentColor" stroke-width="1.2"/>';
var hc = 0;
if (!Mb && Cb.sistema === "tesoura-fink") {
var ic = (Eb / 2) * Math.sqrt(1 + Fb * Fb); hc = Math.max(2, Math.ceil(ic / 2.5 - 1e-9)); var jc = (Eb / 2) / hc, kc, lc, mc = function (qc) { return Gb + Fb * Math.min(qc, Eb - qc); };
for (kc = 1; kc < hc; kc++) for (lc = 0; lc < 2; lc++) {
var nc = lc ? Eb - kc * jc : kc * jc, oc = lc ? Eb - (kc + 0.5) * jc : (kc + 0.5) * jc, pc = lc ? Eb - (kc + 1) * jc : (kc + 1) * jc;
Wb += '<line x1="' + cc(nc) + '" y1="' + dc(mc(nc)) + '" x2="' + cc(oc) + '" y2="' + dc(Gb) + '" stroke="currentColor" stroke-width="1" stroke-dasharray="5 2"/><line x1="' + cc(oc) + '" y1="' + dc(Gb) + '" x2="' + cc(pc) + '" y2="' + dc(mc(pc)) + '" stroke="currentColor" stroke-width="1"/>';
}
}
return '<div class="meg-desenho">' + Wb + '</svg><p class="meg-nota">Desenho esquemático ao vivo (sem escala exata): cumeeira a ' + (Math.round(ec * 100) / 100) + ' m do piso.' + (hc ? " Fink (W): " + hc + " painéis de alma por água (tracejado = escoras comprimidas; cheio = tirantes tracionados)." : "") + '</p></div>';
}
function sa() {
if (a.MadTipologias) return true;
if (!B._mtCarregando) { B._mtCarregando = true; var Cb = a.document.createElement("script"); Cb.src = "js/madtipologias.js"; Cb.onload = function () { B._mtCarregando = false; try { La(); } catch (Db) { } }; Cb.onerror = function () { B._mtCarregando = "erro"; }; a.document.head.appendChild(Cb); }
return false;
}
function ta() {
var Cb = c(), Db = F(), Eb = null, Fb = null, Gb, Hb = 380, Ib = 14, Jb;
function Kb(qc) { return '<div class="meg-desenho" data-meg="desenho-deck"><p class="meg-nota">' + qc + "</p></div>"; }
try { Eb = Cb.toProj(Db, Db.ativa).t7; } catch (qc) { return Kb("O desenho aparece quando os dados do deck estiverem completos."); }
if (!Eb || !Eb.decks || !Eb.decks.length) return Kb("Acrescente ao menos um deck para ver a planta e o corte.");
if (!sa()) return Kb(B._mtCarregando === "erro" ? "Não foi possível carregar o gerador de peças do deck." : "Carregando o desenho do deck…");
try { var Lb = {}; Object.keys(Eb).forEach(function (qc) { Lb[qc] = Eb[qc]; }); Lb.classe = "mlc:GL24h"; Fb = a.MadTipologias.T7.fonte(Lb); } catch (qc) { return Kb("Não foi possível prever as peças: " + l(qc.message)); }
Gb = (Fb && Fb.pecas) || [];
var Mb = [], Nb = [], Ob = [], Pb = [], Qb = [], Rb = [];
Gb.forEach(function (qc) { if (!qc.p0 || !qc.p1) return; [qc.p0, qc.p1].forEach(function (rc) { Mb.push(rc[0]); Nb.push(rc[1]); Ob.push(rc[2]); }); if (/-V\d+$/.test(qc.id)) Pb.push(qc); else if (/-P\d+$/.test(qc.id)) Qb.push(qc); else if (/^ESC-L/.test(qc.id)) Rb.push(qc); });
Eb.decks.forEach(function (qc) { (qc.modo === "retangulo" ? [[qc.x0, qc.x1, qc.y0, qc.y1]] : qc.rects || []).forEach(function (rc) { Mb.push(rc[0], rc[1]); Nb.push(rc[2], rc[3]); }); });
if (!Mb.length) return Kb("Sem peças para desenhar: confira o contorno do deck.");
var Sb = Math.min.apply(null, Mb), Tb = Math.max.apply(null, Mb), Ub = Math.min.apply(null, Nb), Vb = Math.max.apply(null, Nb), Wb = (Hb - 2 * Ib) / Math.max(Tb - Sb, 0.5), Xb = Math.max(80, (Vb - Ub) * Wb + 2 * Ib + 14);
if (Xb > 330) { Wb = Wb * 330 / Xb; Xb = 330; }
function Yb(qc) { return (Ib + (qc - Sb) * Wb).toFixed(1); } function Zb(qc) { return (Xb - Ib - (qc - Ub) * Wb).toFixed(1); }
var _b = '<svg viewBox="0 0 ' + Hb + " " + Xb.toFixed(0) + '" role="img" aria-label="Planta do deck">';
Eb.decks.forEach(function (qc) {
(qc.modo === "retangulo" ? [[qc.x0, qc.x1, qc.y0, qc.y1]] : qc.rects || []).forEach(function (rc) { _b += '<rect x="' + Yb(rc[0]) + '" y="' + Zb(rc[3]) + '" width="' + ((rc[1] - rc[0]) * Wb).toFixed(1) + '" height="' + ((rc[3] - rc[2]) * Wb).toFixed(1) + '" fill="var(--surface-2)" stroke="var(--linha-forte)" stroke-width="0.8"/>'; });
(qc.recortes || []).forEach(function (rc) { _b += '<rect x="' + Yb(rc[0]) + '" y="' + Zb(rc[3]) + '" width="' + ((rc[1] - rc[0]) * Wb).toFixed(1) + '" height="' + ((rc[3] - rc[2]) * Wb).toFixed(1) + '" fill="var(--surface)" stroke="var(--linha-forte)" stroke-dasharray="3 2" stroke-width="0.6"/>'; });
});
Pb.forEach(function (qc) { _b += '<line x1="' + Yb(qc.p0[0]) + '" y1="' + Zb(qc.p0[1]) + '" x2="' + Yb(qc.p1[0]) + '" y2="' + Zb(qc.p1[1]) + '" stroke="var(--aco)" stroke-width="2.2"/>'; });
Rb.forEach(function (qc) { _b += '<line x1="' + Yb(qc.p0[0]) + '" y1="' + Zb(qc.p0[1]) + '" x2="' + Yb(qc.p1[0]) + '" y2="' + Zb(qc.p1[1]) + '" stroke="#b45309" stroke-width="2.2"/>'; });
Qb.forEach(function (qc) { _b += '<circle cx="' + Yb(qc.p0[0]) + '" cy="' + Zb(qc.p0[1]) + '" r="2.8" fill="var(--texto)"/>'; });
_b += '<text class="t" x="' + Ib + '" y="11">Planta: contorno, vigas (azul), pilaretes (' + Qb.length + ') e escada (laranja) previstos</text></svg>';
var $b = Math.min.apply(null, Ob), ac = Math.max.apply(null, Ob) + 1.3, bc = (Sb + Tb) / 2, cc = 380, dc = 170, ec = Math.min($b - 0.2, ac - 1), fc = Math.min((cc - 2 * Ib) / Math.max(Vb - Ub, 0.5), (dc - 2 * Ib - 14) / Math.max(ac - ec, 0.5));
function gc(qc) { return (Ib + (qc - Ub) * fc).toFixed(1); } function hc(qc) { return (dc - Ib - (qc - ec) * fc).toFixed(1); }
var ic = '<svg viewBox="0 0 ' + cc + " " + dc + '" role="img" aria-label="Corte lateral do deck">', jc = i(Db.deck && Db.deck.guardaCorpo && Db.deck.guardaCorpo.h, 1.1), kc = Eb.decks[0].terreno, lc = [];
if (typeof kc === "function") { for (Jb = 0; Jb <= 24; Jb++) { var mc = Ub + (Vb - Ub) * Jb / 24, nc = kc(bc, mc); if (isFinite(nc)) lc.push(gc(mc) + "," + hc(nc)); } if (lc.length > 1) ic += '<polyline points="' + lc.join(" ") + '" fill="none" stroke="var(--texto-fraco)" stroke-width="1.2" stroke-dasharray="4 2"/>'; }
Qb.forEach(function (qc) { ic += '<line x1="' + gc(qc.p0[1]) + '" y1="' + hc(qc.p0[2]) + '" x2="' + gc(qc.p0[1]) + '" y2="' + hc(qc.p1[2]) + '" stroke="var(--texto)" stroke-width="2"/>'; });
Eb.decks.forEach(function (qc) {
var rc = qc.modo === "retangulo" ? [[qc.x0, qc.x1, qc.y0, qc.y1]] : qc.rects || [], sc = Math.min.apply(null, rc.map(function (uc) { return uc[2]; })), tc = Math.max.apply(null, rc.map(function (uc) { return uc[3]; }));
ic += '<line x1="' + gc(sc) + '" y1="' + hc(qc.cota) + '" x2="' + gc(tc) + '" y2="' + hc(qc.cota) + '" stroke="var(--aco)" stroke-width="3.2"/><line x1="' + gc(sc) + '" y1="' + hc(qc.cota + jc) + '" x2="' + gc(tc) + '" y2="' + hc(qc.cota + jc) + '" stroke="var(--texto-fraco)" stroke-width="0.8" stroke-dasharray="2 2"/><text class="t" x="' + (+gc(sc) + 2) + '" y="' + (+hc(qc.cota) - 4) + '">' + l(qc.nome || qc.id) + " · piso a " + m(qc.cota, 2) + " m</text>";
});
var oc = Eb.escada && Eb.escada.vao; if (oc && Math.abs(oc.y1 - oc.y0) > 0.1) ic += '<line x1="' + gc(oc.y0) + '" y1="' + hc(oc.z0) + '" x2="' + gc(oc.y1) + '" y2="' + hc(oc.z1) + '" stroke="#b45309" stroke-width="2.4"/>';
var pc = Qb.reduce(function (qc, rc) { return Math.max(qc, Math.abs(rc.p1[2] - rc.p0[2])); }, 0);
ic += '<text class="t" x="' + Ib + '" y="11">Corte lateral (ao longo de Y): pisos, pilaretes' + (pc ? " (até " + m(pc, 2) + " m)" : "") + ", terreno tracejado, escada e topo do guarda-corpo</text></svg>";
return '<div class="meg-desenho" data-meg="desenho-deck">' + _b + ic + '<p class="meg-nota">Desenho esquemático ao vivo, das peças que o cálculo vai verificar: a posição final dos pilaretes e as seções saem do cálculo (passo 4).</p></div>';
}
function ua() {
var Cb = F(), Db = Cb.t7, Eb = "";
var Fb = V("Incluir deck elevado", "t7.ativo", { tipo: "chk" });
if (Db.ativo) {
Fb += '<div class="meg-grade">' + V("Cota do terreno (constante)", "t7.terrenoConst", { un: "m" }) + "</div>" +
'<div class="meg-grade">' + V("Pontos do terreno (opcional): x y cota, um por linha", "t7.terrenoPts", { tipo: "area", ph: "118.2 99.5 5.40\n121.0 99.5 5.55" }) + "</div>" +
'<p class="meg-nota">Com pontos, a cota do terreno em cada pilarete é a do ponto mais próximo; sem pontos vale a cota constante.</p>';
h(Db.decks).forEach(function (Jb, Kb) { Fb += va(Jb, Kb); });
Fb += '<div class="meg-linha">' + A("add-deck-m", "Acrescentar deck sobre o terreno (pilaretes)", { sm: 1 }) + A("add-deck-r", "Acrescentar deck retangular (pilares roliços)", { sm: 1 }) + "</div>";
var Gb = Db.escada;
if (Db.escadaMat == null || Db.escadaMat === "") Db.escadaMat = Gb ? (String(Gb.xs || "").trim() ? "madeira" : "outro") : "nenhuma";
var Hb = Db.escadaMat;
Fb += '<h3 class="meg-sub">Escada</h3><div class="meg-grade">' + V("Escada", "t7.escadaMat", { tipo: "sel", opcoes: [["madeira", "De madeira (longarinas de MLC calculadas)"], ["outro", "De outro material (concreto, alvenaria): só os degraus de cumaru"], ["nenhuma", "Não há escada"]], dica: "Escolha explícita: o cálculo não deduz mais pelas longarinas vazias." }) + "</div>";
if (Hb !== "nenhuma" && Gb) Fb += '<div class="meg-grade">' + (Hb === "madeira" ? V("X das longarinas (separe por espaço)", "t7.escada.xs", { tipo: "txt" }) : "") + V("Y inicial", "t7.escada.y0", { un: "m" }) + V("Y final", "t7.escada.y1", { un: "m" }) + V("Cota inicial", "t7.escada.z0", { un: "m" }) + V("Cota final", "t7.escada.z1", { un: "m" }) +
(Hb === "madeira" ? V("Longarina b", "t7.escada.b", { un: "m" }) + V("Longarina h", "t7.escada.h", { un: "m" }) : "") + V("Degraus", "t7.escada.degraus", {}) + "</div>";
Fb += '<h3 class="meg-sub">Guarda-corpo</h3><div class="meg-grade">' + V("Um trecho por linha: onde ; comprimento (m)", "t7.guardaCorpo", { tipo: "area", ph: "deck superior frente; 8,0" }) + "</div>" +
'<h3 class="meg-sub">Cálculo do deck (NBR 7190-1:2022, 6120:2019, 14718:2019)</h3><div class="meg-grade">' +
V("Região do país (NBR 10821-2) para o guarda-corpo", "deck.guardaCorpo.regiao", { tipo: "sel", opcoes: [["", "Não informada (adota V, a mais severa)"], ["I", "I"], ["II", "II"], ["III", "III"], ["IV", "IV"], ["V", "V"]], dica: "Define a carga do guarda-corpo (NBR 14718, Tab. 1). Sem a região, o cálculo usa a V e avisa." }) +
V("Altura do guarda-corpo", "deck.guardaCorpo.h", { un: "m", dica: "Mínimo 1,10 m (NBR 14718, 4.4.1.1)" }) +
V("Estabilidade lateral dos pilaretes", "deck.estab", { tipo: "sel", opcoes: [["", "Como está desenhado (mão-francesa no deck superior, base engastada no inferior)"], ["mf", "Mãos-francesas"], ["base", "Base engastada (topo livre)"], ["amarracao", "Amarração à edificação"]], dica: "Sem nenhuma das três o auditor bloqueia o deck." }) +
V("Sobrecarga de uso", "deck.cargas.sobrecarga", { un: "kN/m²", dica: "NBR 6120:2019, Tab. 10: balcões, sacadas e varandas residenciais = 2,5 kN/m²" }) +
V("Pressão do vento informada à mão (opcional)", "deck.lateral.vento", { un: "kN/m²", dica: "O motor calcula q pela NBR 6123 (V0 do local do passo 1, categoria, S3 da obra, S2 na cota do topo do guarda-corpo, Ca = 1,0). Este campo só vale se a obra não tiver localização." }) +
V("Topo dos pilares travado", "deck.lateral.topoTravado", { tipo: "chk" }) + "</div>" +
'<p class="meg-nota">O cálculo do deck (tábuas, barrotes, vigas, pilaretes, estabilidade, guarda-corpo com chapa de apoio, escada, ligações e amarração) roda no passo 4. Escada de outro material (concreto): deixe a escada sem longarinas; só os degraus entram no orçamento. <b>Adotado, a confirmar pelo RT:</b> carga concentrada de 1,0 kN na tábua (por analogia, a Tab. 10 não traz), região V quando não informada, classe D40 do roliço e D60 do cumaru sem laudo, fu = 500 MPa do parafuso, pressão do vento informada.</p>';
}
var Ib = z({ titulo: "Deck elevado, escada e guarda-corpo (T7)", corpoHtml: Fb });
return Cb.tip === "T7" && Db.ativo ? '<div class="meg-2col">' + Ib + ta() + "</div>" : Ib;
}
function va(Cb, Db) {
var Eb = "t7.decks." + Db + ".", Fb = '<div class="meg-deck" data-meg-deck="' + Db + '"><div class="meg-linha"><b>' + l(Cb.nome) + "</b>" + A("rem-deck", "Tirar este deck", { sm: 1, v: Db }) + "</div>";
Fb += '<div class="meg-grade">' + V("Nome", Eb + "nome", { tipo: "txt" }) + V("Cota da face de cima das tábuas", Eb + "cota", { un: "m" }) + V("Espessura da tábua", Eb + "tabua", { un: "m" });
if (Cb.modo === "retangulo") {
Fb += V("X inicial", Eb + "x0", { un: "m" }) + V("X final", Eb + "x1", { un: "m" }) + V("Y inicial", Eb + "y0", { un: "m" }) + V("Y final", Eb + "y1", { un: "m" }) + V("Y das vigas (espaço)", Eb + "vigasYs", { tipo: "txt" }) +
V("Viga b", Eb + "vigaB", { un: "m" }) + V("Viga h", Eb + "vigaH", { un: "m" }) + V("Barrote b", Eb + "barrote.b", { un: "m" }) + V("Barrote h", Eb + "barrote.h", { un: "m" }) + V("Passo dos barrotes", Eb + "barrote.passo", { un: "m" }) +
V("Diâmetro do pilar roliço", Eb + "pilarD", { un: "m" }) + V("Contraventamento do pilar alto (> 3 m)", Eb + "contrav", { tipo: "sel", opcoes: [["auto", "automático (X de madeira se o pilar passar de 3 m)"], ["madeira", "X de diagonais de MLC (padrão)"], ["tirante", "X de tirantes inox com esticador"], ["nenhum", "nenhum (o auditor bloqueia pilar alto)"]], dica: "Pilar acima de 3 m sem contraventamento em X entre pilares nas duas direções trabalha em balanço de 2·h: o auditor bloqueia a emissão. Mão-francesa só vale para pilaretes baixos." }) + V("Cota da base do pilar", Eb + "zBase", { un: "m" }) + "</div>" +
'<div class="meg-grade">' + V("Pilares: x y, um por linha", Eb + "pilares", { tipo: "area", ph: "117.2 92.3" }) + "</div>";
} else {
Fb += V("Barrote b", Eb + "barrote.b", { un: "m" }) + V("Barrote h", Eb + "barrote.h", { un: "m" }) + V("Passo dos barrotes", Eb + "barrote.passo", { un: "m" }) + V("Viga b", Eb + "viga.b", { un: "m" }) + V("Viga h", Eb + "viga.h", { un: "m" }) + V("Espaçamento das vigas", Eb + "viga.espacamento", { un: "m" }) + "</div>" +
'<div class="meg-grade">' + V("Contorno (polígono com lados a 0° e 90°): x y, um por linha", Eb + "contorno", { tipo: "area", ph: "0 0\n8 0\n8 5\n0 5" }) +
V("ou retângulos: x0 x1 y0 y1, um por linha", Eb + "rects", { tipo: "area" }) + V("Recortes (a casa, por exemplo): x0 x1 y0 y1", Eb + "recortes", { tipo: "area" }) + V("Linhas extras de viga (X, espaço)", Eb + "linhasExtras", { tipo: "txt" }) + V("Não usar mureta (R35): manter as vigas mesmo a menos de 15 cm do terreno", Eb + "semMureta", { tipo: "chk", dica: "Por padrão, com o terreno informado, a viga cuja face inferior fica a menos de 15 cm do terreno vira apoio direto em mureta da fundação (outra empresa) e o cálculo avisa quais trechos. Marque para manter a viga." }) + "</div>";
}
return Fb + "</div>";
}
function wa() {
var Cb = a.MadMateriais, Db = [];
if (Cb && Cb.CLASSES_2022) Object.keys(Cb.CLASSES_2022).forEach(function (Eb) { var Fb = Cb.CLASSES_2022[Eb]; if (/^mlc:/.test(Eb) && !Fb.incompleta) Db.push([Eb, Fb.nome + (Fb.conferir ? " — valores a conferir no PDF" : "")]); });
if (!Db.length) Db.push(["mlc:GL24h", "MLC GL24h (EN 14080)"]);
return Db;
}
function xa() {
var Cb = F(), Db = G(), Eb = ha();
if (B.comparar) return Eb + Fa();
Eb += z({ titulo: "Opção " + Db.id, sub: "Cada opção é uma cópia dos parâmetros com pilar e base diferentes. Calcule as três para comparar.", acoesHtml: A("dup-opcao", "Copiar a opção ativa para as outras", { sm: 1 }),
corpoHtml: '<div class="meg-grade">' + V("Nome da opção", "opc.nome", { tipo: "txt" }) + V("Classe do MLC (casa)", "opc.classe", { tipo: "sel", opcoes: wa(), dica: "O motor calcula a casa com uma classe só. Serrada, roliça e CLT entram na próxima entrega" }) + "</div>" });
Eb += z({ titulo: "Pilar da casa", corpoHtml: '<div class="meg-grade">' + V("Seção do pilar", "opc.pilar.forma", { tipo: "sel", opcoes: [["quadrado", "Quadrado"], ["retangular", "Retangular"], ["duplo", "Duplo (a viga V passa entre as peças)"], ["circular", "Circular (torneado)"]] }) +
(Db.pilar.forma === "circular" ? V("Diâmetro inicial", "opc.pilar.d", { un: "m" }) : V("Largura inicial b", "opc.pilar.b", { un: "m" }) + (Db.pilar.forma === "quadrado" ? "" : V("Altura inicial h", "opc.pilar.h", { un: "m" }))) + "</div>" +
'<p class="meg-nota">O laço de dimensionamento cresce a seção no passo do fabricante (' + m(F().passo.largura * 100, 0) + " cm na largura, " + m(F().passo.altura * 100, 0) + " cm na altura) até passar, dentro dos limites abaixo.</p>" });
Eb += z({ titulo: "Seções iniciais e limites de altura", corpoHtml: '<div class="meg-grade">' + V("Terça b", "opc.T.b", { un: "m" }) + V("Terça h", "opc.T.h", { un: "m" }) + V("Viga V largura b", "opc.V.b", { un: "m" }) + V("Verga b", "opc.VG.b", { un: "m" }) + V("Verga h", "opc.VG.h", { un: "m" }) +
V("Limite: terça h máx.", "opc.limites.T.hMax", { un: "m" }) + V("Limite: terça b máx.", "opc.limites.T.bMax", { un: "m" }) + V("Limite: viga V b máx.", "opc.limites.V.bMax", { un: "m" }) + V("Limite: verga h máx.", "opc.limites.VG.hMax", { un: "m" }) + "</div>" });
Eb += z({ titulo: "Base e ligações", corpoHtml: '<div class="meg-grade">' +
V("Pilaretes e base do deck", "opc.base", { tipo: "sel", opcoes: [["oculta", "Chapa em cruz oculta"], ["garfo", "Garfo aparente"]] }) +
V("Viga b do deck de máscara (vazio = a do deck)", "opc.deckVigaB", { un: "m" }) + V("Forma do pilarete do deck", "opc.deckPilarete.forma", { tipo: "sel", opcoes: [["ret", "Quadrado"], ["circ", "Circular"]] }) +
(Db.deckPilarete.forma === "circ" ? V("Diâmetro do pilarete", "opc.deckPilarete.d", { un: "m" }) : V("Lado do pilarete", "opc.deckPilarete.b", { un: "m" })) +
V("Rigidez da base (opcional)", "opc.krBaseManual", { un: "kN·m/rad", dica: "Deixe em branco: o cálculo obtém a rigidez da base pela ligação dimensionada (pinos, Kser da NBR 7190-1:2022, 7.1.12) e itera com a análise. Preencha só para impor um valor." }) + "</div>" +
'<p class="meg-nota">A ligação da base e do topo da casa segue a forma do pilar: chapa em cruz para quadrado, retangular e circular; garfo para o duplo. O cálculo verifica pinos (Johansen, n_ef), chapa de aço, placa de base e chumbadores, e o reforço da viga V à tração normal.</p>' });
Eb += z({ titulo: "Cobertura", corpoHtml: '<div class="meg-grade">' +
V("Telha", "t1.telhaPeso", { tipo: "sel", opcoes: [["0.12", "Termoacústica PIR 30 mm (0,12 kN/m²)"], ["0.05", "Metálica simples (0,05 kN/m²)"], ["0.20", "Fibrocimento (0,20 kN/m²)"], ["0.50", "Cerâmica (0,50 kN/m²)"]] }) +
V("Peso do lambri", "t1.lambriPeso", { un: "kN/m³", dica: "Forro de pinus ou cumaru sobre as terças" }) + V("Espessura do lambri", "t1.lambri", { un: "m" }) + V("Espaçamento máximo das terças", "t1.sTerca", { un: "m" }) + "</div>" });
Eb += z({ titulo: "Itens do orçamento que a geometria não dá", sub: "Entram com a quantidade que você informar; zero tira o item.", corpoHtml: '<div class="meg-grade">' +
V("Porta maciça 1,38×2,47", "extras.porta138", { un: "un" }) + V("Porta maciça 1,08×2,26", "extras.porta108", { un: "un" }) + V("Portão de 2 folhas", "extras.portao", { un: "un" }) + V("Ripado de fachada", "extras.ripado", { un: "m²" }) +
V("Prazo da carpintaria", "extras.prazoSemanas", { un: "semanas" }) + V("Diárias do caminhão guindauto", "extras.diariasMunck", {}) + V("BDI", "bdi", { dica: "0,2624 = 26,24 % (padrão RA)" }) + "</div>" });
return Eb;
}
function ya(Cb) {
if (Cb == null) return '<div class="meg-eta">sem solução</div>';
var Db = Cb > 1 ? "er" : (Cb > 0.9 ? "al" : "");
return '<div class="meg-eta"><span>' + m(Cb, 2) + '</span><i><b class="' + Db + '" style="width:' + Math.min(100, Cb * 100).toFixed(0) + '%"></b></i></div>';
}
function za() {
var Cb = B.calc; if (!Cb) return "";
var Db = f().ETAPAS, Eb = Db.indexOf(Cb.etapa), Fb = Math.round((Date.now() - Cb.t0) / 1000);
var Gb = Math.min(97, Math.round(((Eb < 0 ? 0 : Eb) + (Cb.etapa === "dimensionar" ? Math.min(0.9, (Cb.it || 0) / 6) : 0)) / Db.length * 100));
return '<div class="meg-prog" data-meg="progresso"><h2>Calculando a opção ' + l(Cb.opcao) + "</h2><p class=\"meg-fraco\">" + (Cb.seq && Cb.seq.length ? "Depois: " + l(Cb.seq.join(", ")) + ". " : "") + Fb + ' s</p><div class="meg-barra"><i style="width:' + Gb + '%"></i></div><ul class="meg-etapas">' +
Db.map(function (Hb, Ib) { return '<li class="' + (Ib < Eb ? "feito" : (Ib === Eb ? "agora" : "")) + '">' + l(f().NOME_ETAPA[Hb]) + (Hb === "dimensionar" && Ib === Eb && Cb.it ? " — rodada " + Cb.it + (Cb.pior ? ", pior η " + m(Math.max.apply(null, Object.keys(Cb.pior).map(function (Jb) { return Cb.pior[Jb] || 0; })), 2) : "") : "") + "</li>"; }).join("") +
"</ul>" + A("cancelar", "Cancelar", { sm: 1 }) + "</div>";
}
function Aa() {
var Cb = F(), Db = ha();
if (B.comparar) return Db + Fa();
if (B.calc && B.calc.rodando) return Db + za();
var Eb = I();
if (!Eb) {
var Fb = c().validar(Cb);
return Db + (g() ? g().vazio({ icone: "raio", titulo: "Opção " + Cb.ativa + " ainda sem cálculo", texto: Fb.ok ? "Calcule: o motor monta o modelo, dimensiona as seções no catálogo e confere as ligações." : "Falta: " + Fb.falta[0].texto,
acaoHtml: Fb.ok ? A("calcular", "Calcular a opção " + Cb.ativa, { pri: 1 }) + " " + A("calcular-todas", "Calcular A, B e C", { sm: 1 }) : A("passo", "Ir ao passo " + Fb.falta[0].passo, { pri: 1, v: Fb.falta[0].passo }) }) : "");
}
Db += da(Eb);
if (Eb.soDeck) Db += z({ titulo: "Deck elevado", corpoHtml: "<p>Deck calculado pela NBR 7190-1:2022, NBR 6120:2019 e NBR 14718:2019: tábuas, barrotes, vigas, pilaretes, estabilidade lateral, guarda-corpo (com a fixação do montante) e escada. " + (Eb.deck ? "η máximo " + m(Eb.deck.etaMax, 2) + "; classe de umidade " + Eb.deck.umidade + ". O memorial do T7 traz cada conta." : "Sem resultado do cálculo do deck neste cálculo.") + "</p>" });
else {
Db += z({ titulo: "Aproveitamento por grupo de peças", sub: "η = esforço de cálculo ÷ resistência. Até 1,00 passa; acima de 0,90 já pede atenção.", corpoHtml: '<div class="meg-rola"><table class="tbl meg-t" data-meg="grupos"><thead><tr><th>Grupo</th><th class="num">Aproveitamento</th><th>Onde governa</th><th>Combinação</th></tr></thead><tbody>' +
Object.keys(Eb.pior || {}).map(function (Gb) { var Hb = (Eb.grupos || {})[Gb] || {}; return "<tr data-meg-grupo=\"" + Gb + "\"><td>" + l((Eb.tipologia === "T4" && a.MadT4Saidas && a.MadT4Saidas.NOME_G[Gb]) || C[Gb] || Gb) + '</td><td class="num">' + ya(Eb.pior[Gb]) + "</td><td>" + l((Hb.governa || "") + (Hb.onde ? " em " + Hb.onde : "")) + "</td><td>" + l(Hb.comb || "") + "</td></tr>"; }).join("") + "</tbody></table></div>" +
'<p class="meg-nota">O aproveitamento do grupo é o maior entre a resistência e a flecha. Seções finais: ' + Ba(Eb.secoes) + ". " + Eb.iteracoes + " rodada(s) de dimensionamento.</p>" });
Db += z({ titulo: "Flechas e deslocamentos", sub: "Valor ÷ limite: até 1,00 passa.", corpoHtml: '<div class="meg-rola"><table class="tbl meg-t"><thead><tr><th>Verificação</th><th class="num">Razão ao limite</th></tr></thead><tbody>' +
Object.keys(Eb.flechas || {}).map(function (Gb) { return "<tr><td>" + l(D[Gb] || Gb) + '</td><td class="num">' + ya(Eb.flechas[Gb]) + "</td></tr>"; }).join("") + "</tbody></table></div>" });
Db += z({ titulo: "Reações para a fundação", sub: "Valores de cálculo na base de cada pilar (N em kN; positivo = compressão).", acoesHtml: A("passo", "Ver nas saídas", { sm: 1, v: 5 }), corpoHtml: Ca(Eb) });
}
Db += Ea(Eb);
return Db;
}
function Ba(Cb) {
if (!Cb) return "—";
if (!(Cb.T && Cb.V && Cb.VG && Cb.P)) {
var Db = ["P", "PO", "PC", "FR", "BS", "BI", "PD", "DG", "MS", "MI", "MP", "MG", "E", "T", "CM", "CB", "TI"];
return Db.filter(function (Eb) { return Cb[Eb]; }).map(function (Eb) { var Fb = Cb[Eb]; return Eb + " " + (Fb.d != null && Fb.b == null ? "Ø" + m(Fb.d * 1000, 0) + " mm" : m(Fb.b * 100, 0) + "×" + m(Fb.h * 100, 0) + " cm"); }).join(" · ");
}
return "terça " + m(Cb.T.b * 100, 0) + "×" + m(Cb.T.h * 100, 0) + " cm · viga V largura " + m(Cb.V.b * 100, 0) + " cm · verga " + m(Cb.VG.b * 100, 0) + "×" + m(Cb.VG.h * 100, 0) + " cm · pilar " +
(Cb.P.forma === "circular" ? "Ø" + m(Cb.P.d * 100, 0) : m(Cb.P.b * 100, 0) + "×" + m(Cb.P.h * 100, 0)) + " cm (" + Cb.P.forma + ")";
}
function Ca(Cb) {
var Db = d().reacoesFundacao(Cb.reacoes);
if (!Db.linhas.length) return '<p class="meg-nota">Sem reações (somente deck).</p>';
return '<div class="meg-rola"><table class="tbl meg-t" data-meg="reacoes"><thead><tr><th>Pilar</th><th class="num">N máx</th><th class="num">N mín</th><th class="num">H máx</th><th class="num">M máx (kN·m)</th></tr></thead><tbody>' +
Db.linhas.map(function (Eb) { return "<tr><td>" + l(Eb.no) + '</td><td class="num">' + m(Eb.Nmax, 1) + '</td><td class="num">' + m(Eb.Nmin, 1) + '</td><td class="num">' + m(Eb.Hmax, 1) + '</td><td class="num">' + m(Eb.Mmax, 1) + "</td></tr>"; }).join("") + "</tbody></table></div>";
}
var Da = { esbeltez: "Aumentar a seção da peça", "peca-abaixo-do-terreno": "Conferir o terreno do deck", "peca-sem-apoio": "Revisar o apoio no deck", "balanco-barrote": "Revisar o contorno ou as vigas do deck", "pilarete-sem-travamento": "Revisar a base do deck",
"topo-vidro-sem-peca": "Ver as ligações e a verga", "pendural-sem-apoio": "Ver as ligações e a verga", "reforco-ft90-ausente": "Ver as ligações", "ligacao-sem-aco": "Ver as ligações", mecanismo: "Revisar o travamento" };
function Ea(Cb) {
var Db = h(Cb.achados);
if (!Db.length) return z({ titulo: "Pente-fino do projeto", corpoHtml: '<p data-meg="sem-achados">Nenhum achado: todas as peças têm apoio, esbeltez dentro do limite, verga, pendural e reforço de tração normal.</p>' });
return z({ titulo: "Pente-fino do projeto: " + Db.length + " achado(s)", sub: "Cada um diz o que é, como corrigir e onde está no 3D.", corpoHtml: Db.map(function (Eb, Fb) {
return '<div class="meg-achado" data-meg-achado="' + Fb + '" data-regra="' + l(Eb.regra) + '"><div>' + y(Eb.gravidade === "alta" ? "Alta" : "Média", Eb.gravidade === "alta" ? "erro" : "alerta") + " <b>" + l(Eb.regra) + " — " + l(Eb.peca) + "</b></div>" +
"<p><b>O que é:</b> " + l(Eb.mensagem) + "</p><p><b>Como corrigir:</b> " + l(Eb.correcao) + '</p><div class="meg-linha">' + A("corrigir", Da[Eb.regra] || "Corrigir", { sm: 1, v: Fb, pri: 1 }) + A("mostrar3d", "Mostrar no 3D", { sm: 1, v: Fb, dis: !B.res[Cb.opcao] }) + "</div></div>";
}).join("") });
}
function Fa() {
var Cb = F(), Db = Cb.opcoes.map(function (Fb) { var Gb = B.res[Fb.id] ? R(B.res[Fb.id]) : B.resumos[Fb.id]; return { o: Fb, r: Gb }; });
if (!Db.some(function (Fb) { return Fb.r; })) return g().vazio({ icone: "grafico", titulo: "Nada para comparar", texto: "Calcule ao menos uma opção.", acaoHtml: A("calcular-todas", "Calcular A, B e C", { pri: 1 }) });
var Eb = null; Db.forEach(function (Fb) { if (Fb.r && Fb.r.cmp && Fb.r.cmp.preco && (Eb == null || Fb.r.cmp.preco < Eb)) Eb = Fb.r.cmp.preco; });
return z({ titulo: "Comparação das opções", sub: "Mesmos dados da obra; muda o pilar e a base. O menor preço aparece em destaque.", acoesHtml: A("calcular-todas", "Calcular as que faltam", { sm: 1 }), corpoHtml: '<div class="meg-rola"><table class="tbl meg-t" data-meg="comparativo"><thead><tr><th>Item</th>' +
Db.map(function (Fb) { return "<th>Opção " + Fb.o.id + "<br><small>" + l(Fb.o.nome) + "</small></th>"; }).join("") + "</tr></thead><tbody>" + [
["Situação", function (Fb, Gb) { return $(Gb); }],
["η máximo", function (Fb) { return m(Fb.etaMax, 2); }], ["Madeira (m³)", function (Fb) { return m(Fb.volume, 2); }], ["Peças", function (Fb) { return m(Fb.pecas, 0); }],
["Aço das ligações (kg)", function (Fb) { return m(Fb.acoKg, 0); }], ["Pinos e parafusos Ø16 (un)", function (Fb) { return m(Fb.pinos, 0); }], ["Parafusos de rosca total (un)", function (Fb) { return m(Fb.parafusos, 0); }],
["Custo direto", function (Fb) { return n(Fb.custo); }], ["Preço com BDI", function (Fb) { return (Fb.preco === Eb ? "<b>" + n(Fb.preco) + "</b>" : n(Fb.preco)); }, true]
].map(function (Fb) { return "<tr><td>" + Fb[0] + "</td>" + Db.map(function (Gb) { return '<td class="num">' + (Gb.r && Gb.r.cmp ? (Fb[2] ? Fb[1](Gb.r.cmp, Gb.r) : l(Fb[1](Gb.r.cmp, Gb.r))) : "—") + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" });
}
function Ga() {
var Cb = ha(); if (B.comparar) return Cb + Fa();
var Db = H(), Eb = I();
if (!Eb) return Cb + g().vazio({ icone: "relatorio", titulo: "As saídas saem do cálculo", texto: "Calcule a opção primeiro: lista de peças, cotação, IFC, modelo no BIM, reações e orçamento saem do resultado.", acaoHtml: A("passo", "Ir ao passo 4", { pri: 1, v: 4 }) });
if (!Db) Cb += g().aviso({ tom: "info", titulo: "Resumo salvo", texto: "Este é o resumo do último cálculo. Para baixar arquivos e lançar o orçamento, calcule de novo (leva cerca de um minuto)." });
var Fb = !!Db, Gb = B.saidas;
Cb += ea() + da(Eb);
function Hb(Ib, Jb, Kb, Lb, Mb) { return '<div class="meg-doc" data-meg-doc="' + Ib + '"><b>' + l(Jb) + "</b><p>" + l(Kb) + "</p>" + (Mb ? "<p data-meg-feito=\"" + Ib + '">' + y(Mb, "ok") + "</p>" : "") + A(Ib, Lb, { dis: !Fb, pri: Ib === "xlsx", ico: Ib === "xlsx" ? "planilha" : (Ib === "orc-lancar" ? "camadas" : "exportar") }) + "</div>"; }
Cb += z({ titulo: "Saídas da opção " + F().ativa, corpoHtml: '<div class="meg-docs">' +
Hb("xlsx", "Cotação de madeira (.xlsx)", "Lista de peças, resumo por material e seção, cobertura e deck, ferragens e ligações: o pacote para pedir preço ao fornecedor.", "Baixar planilha", Gb.xlsx ? "baixada" : "") +
Hb("ifc", "Modelo em IFC4", "Cada peça com corpo vira uma extrusão exata, com id, grupo, material, especificação, comprimento e volume.", "Baixar IFC", Gb.ifc ? "baixado" : "") +
Hb("bim-enviar", "Modelo no BIM do sistema", "Leva as peças ao modelador como volumes. Reenviar substitui as mesmas peças, sem duplicar.", "Enviar ao BIM", Gb.bim ? "enviado" : "") +
Hb("reacoes-copiar", "Reações para a fundação", "Tabela e texto pronto para colar no projeto da fundação.", "Copiar o texto", Gb.reacoes ? "copiado" : "") +
Hb("pranchas-pdf", "Pranchas (PDF)", "Projeto executivo no Padrão RA de detalhamento (madeira engenharada): locação e reações, decks, cobertura, viga V de altura variável, ligações com a1-a4, contraventamento e tabelas.", "Baixar pranchas (PDF)", Gb.pranchas ? "baixadas" : "") +
Hb("memorial-pdf", "Memorial de cálculo (PDF)", "Cargas, vento (oblíquo, beiral, abertura dominante), combinações, análise, verificações, flechas, ligações e reações, passo a passo.", "Abrir memorial (PDF)", Gb.memorial ? "aberto" : "") +
Hb("manual-pdf", "Manual de montagem (PDF)", "Uma etapa por página, mesma câmera, 3 a 5 frases por etapa: bases, pilares, vigas V, vergas, terças, travamentos, fita, cobertura, deck e guarda-corpo.", "Abrir manual (PDF)", Gb.manual ? "aberto" : "") +
Hb("skp", "SketchUp (.dae)", "Modelo em COLLADA, com um grupo por família de peças: o SketchUp importa direto (Arquivo → Importar).", "Baixar para SketchUp", Gb.skp ? "baixado" : "") +
Hb("cype", "CYPE 3D (.zip)", "Geometria por etiqueta (nós e barras, latin-1), séries/materiais e roteiro com as reações para conferência.", "Baixar pacote CYPE", Gb.cype ? "baixado" : "") +
Hb("lista-xlsx", "Lista de peças", "A mesma lista de peças em planilha única, só madeira com seção, comprimento e volume.", "Baixar lista de peças", Gb.lista ? "baixada" : "") +
"</div>" });
if (Fb || Eb.orc) Cb += Ha(Db, Eb);
if (Fb) Cb += z({ titulo: "Reações para a fundação (texto)", corpoHtml: Ca(Eb) + '<textarea class="meg-texto" readonly data-meg="reacoes-texto">' + l(d().reacoesFundacao(Eb.reacoes, F().obra.nome, F().ativa).texto) + "</textarea>" });
return Cb;
}
function Ha(Cb, Db) {
var Eb = Cb ? Cb.orcamento : null;
if (!Eb) return z({ titulo: "Orçamento", corpoHtml: '<p>Custo direto ' + n(Db.orc.custo_direto) + ", preço com BDI " + n(Db.orc.preco) + ". Calcule de novo para editar os preços.</p>" });
var Fb = Eb.itens.filter(function (Ib) { return Ib.qtd > 0; }), Gb = null, Hb = "";
Fb.forEach(function (Ib) {
if (Ib.etapa !== Gb) { Gb = Ib.etapa; Hb += '<tr><td colspan="7"><b>' + l(Gb) + "</b> — " + n(Eb.etapas[Gb]) + "</td></tr>"; }
Hb += '<tr data-meg-item="' + Ib.chave + '"><td>' + l(Ib.codigo) + "</td><td>" + l(Ib.descricao) + "</td><td>" + l(Ib.un) + '</td><td class="num">' + m(Ib.qtd, 3) + '</td><td><input type="text" inputmode="decimal" data-meg-preco="' + Ib.chave + '" value="' + l(String(Ib.pu).replace(".", ",")) + '" aria-label="Preço unitário"></td>' +
'<td class="num">' + n(Ib.total) + "</td><td><input type=\"text\" data-meg-fonte=\"" + Ib.chave + '" value="' + l(Ib.fonte) + '" aria-label="Fonte do preço">' + (Ib.adotado ? " " + y("adoção", "alerta") : "") + "</td></tr>";
});
return z({ titulo: "Orçamento da opção " + Eb.opcao, sub: "Preço editável, sempre com fonte. Sem fonte publicada o item entra como adoção marcada (regra RA: nada fica \"a cotar\"; na dúvida, o maior).",
acoesHtml: A("orc-lancar", "Lançar no módulo Orçamentos", { sm: 1, pri: 1, ico: "camadas" }), corpoHtml:
'<div class="mod-kpis" data-n="3"><div class="mod-kpi"><span class="mod-kpi-r">Custo direto</span><b class="mod-kpi-v" id="meg-orc-cd">' + n(Eb.custo_direto) + '</b></div><div class="mod-kpi"><span class="mod-kpi-r">BDI ' + m(Eb.bdi * 100, 2) + ' %</span><b class="mod-kpi-v">' + n(Eb.preco - Eb.custo_direto) + '</b></div><div class="mod-kpi"><span class="mod-kpi-r">Preço</span><b class="mod-kpi-v" id="meg-orc-preco">' + n(Eb.preco) + "</b></div></div>" +
'<div class="meg-rola"><table class="tbl meg-t" data-meg="orcamento"><thead><tr><th>Item</th><th>Descrição</th><th>Un.</th><th class="num">Qtd.</th><th>Preço unit. (R$)</th><th class="num">Total</th><th>Fonte</th></tr></thead><tbody>' + Hb + "</tbody></table></div>" });
}
function Ia() { return b ? b.getElementById("meg-veu") : null; }
function Ja() {
S(); J();
var Cb = Ia(); if (Cb) return Cb;
Cb = b.createElement("div"); Cb.id = "meg-veu"; Cb.className = "meg-veu";
Cb.innerHTML = '<div class="meg-jan" role="dialog" aria-modal="true" aria-labelledby="meg-tit" tabindex="-1"></div>';
b.body.appendChild(Cb); ub(Cb);
setTimeout(function () { var Db = Cb.querySelector(".meg-jan"); if (Db && Ia() === Cb && !Cb.contains(b.activeElement)) try { Db.focus({ preventScroll: true }); } catch (Eb) {} }, 0);
if (!Ja.escDoc) {
Ja.escDoc = true;
b.addEventListener("keydown", function (Db) { var Eb = Ia(); if (!Eb || Db.key !== "Escape" || Eb.contains(Db.target) || b.querySelector(".modal-bg, .mod-mais-menu:not([hidden])")) return; Ka(); });
}
return Cb;
}
function Ka() {
var Cb = Ia(); if (!Cb) return;
if (B.calc && B.calc.rodando && !a.confirm("O cálculo está rodando. Fechar e cancelar?")) return;
if (B.calc && B.calc.rodando) Ua(true);
O(); Cb.remove();
}
function La() {
var Cb = Ja(), Db = Cb.querySelector(".meg-jan"), Eb = Db.scrollTop, Fb = "";
if (B.passo === 1) Fb = ja(); else if (B.passo === 2) Fb = la(); else if (B.passo === 3) Fb = xa(); else if (B.passo === 4) Fb = Aa(); else Fb = Ga();
var Gb = '<div class="meg-linha">' + (B.passo > 1 ? A("passo", "Voltar", { sm: 1, v: B.passo - 1 }) : "") + (B.passo < 5 ? A("passo", "Próximo passo", { sm: 1, pri: 1, v: B.passo + 1 }) : "") + "</div>";
Db.innerHTML = '<button type="button" class="btn sm icone meg-fechar" data-meg-acao="fechar" aria-label="Fechar" title="Fechar (Esc): os dados ficam salvos na obra">' + (p("fechar", 16) || "×") + "</button>" +
'<div class="meg-in">' + X() + Y() + fa() + ga() + '<div data-meg="corpo" data-meg-passo="' + B.passo + '">' + Fb + "</div>" + Gb + "</div>";
Db.setAttribute("data-meg-passo", B.passo);
if (B.manterRolagem) Db.scrollTop = Eb; B.manterRolagem = false;
if (!Cb.contains(b.activeElement)) { try { Db.focus({ preventScroll: true }); } catch (Hb) { try { Db.focus(); } catch (Ib) {} } }
}
function Ma(Cb) { B.passo = Cb; if (Cb !== 3 && Cb !== 4 && Cb !== 5) B.comparar = false; B.manterRolagem = false; La(); var Db = Ia() && Ia().querySelector(".meg-jan"); if (Db) Db.scrollTop = 0; }
function Na(Cb) {
var Db = Cb && /^t([123])\./.test(Cb) ? "T" + RegExp.$1 : null;
K();
Object.keys(B.porTip).forEach(function (Eb) { if (Db && Eb !== Db && !(Db === "T1" && Eb === "T7")) return; var Fb = B.porTip[Eb]; Object.keys(Fb.res || {}).concat(Object.keys(Fb.resumos || {})).forEach(function (Gb) { Fb.desatualizado[Gb] = true; }); });
}
function Oa(Cb, Db) {
if (!w("calcular a estrutura")) return false;
Ja(); if (!f() || !c()) { o("Os motores da madeira engenharada não carregaram.", "erro"); return false; }
if (B.calc && B.calc.rodando) return false;
Cb = Cb || F().ativa;
var Eb = c().validar(F());
if (!Eb.ok) { Ma(Eb.falta[0].passo); o(Eb.falta[0].texto, "aviso", 7000); return false; }
O(); var Fb;
try { Fb = f().solicitacao(F(), Cb); } catch (Jb) { B.erro = Jb.message; La(); return false; }
var Gb = "e" + Date.now(); B.erro = null; B.passo = 4; F().ativa = Cb; B.comparar = false;
B.calc = { rodando: true, id: Gb, t0: Date.now(), etapa: "preparar", it: 0, opcao: Cb, seq: Db || [], modo: null };
La();
var Hb = setInterval(function () { if (!B.calc || B.calc.id !== Gb) { clearInterval(Hb); return; } var Jb = b.querySelector("[data-meg='progresso']"); if (Jb) { var Kb = b.createElement("div"); Kb.innerHTML = za(); Jb.parentNode.replaceChild(Kb.firstChild, Jb); } }, 700);
var Ib = null;
try { Ib = new a.Worker("js/madengworker.js" + (t() ? "?v=" + encodeURIComponent(t()) : "")); } catch (Jb) { Ib = null; }
if (!Ib) { Ra(Fb, Gb, "o navegador não abriu o processo paralelo"); return true; }
B.worker = Ib; B.calc.modo = "worker";
Ib.onmessage = function (Jb) {
var Kb = Jb.data || {}; if (!B.calc || Kb.id !== B.calc.id) return;
if (Kb.tipo === "progresso") { B.calc.etapa = Kb.etapa; if (Kb.it != null) B.calc.it = Kb.it; if (Kb.pior) B.calc.pior = Kb.pior; }
else if (Kb.tipo === "fim") { var Lb = null; try { Lb = JSON.parse(Kb.texto); } catch (Mb) { Ta("resultado ilegível: " + Mb.message); return; } Sa(Lb); }
else if (Kb.tipo === "erro") { if (/Não carregou/.test(Kb.mensagem || "")) { try { Ib.terminate(); } catch (Mb) {} B.worker = null; Ra(Fb, Gb, Kb.mensagem); } else Ta(Kb.mensagem); }
};
Ib.onerror = function (Jb) { if (!B.calc || B.calc.id !== Gb) return; if (Jb && Jb.preventDefault) Jb.preventDefault(); try { Ib.terminate(); } catch (Kb) {} B.worker = null; Ra(Fb, Gb, "o processo paralelo falhou"); };
Ib.postMessage({ tipo: "calcular", id: Gb, sol: Fb });
return true;
}
var Pa = null;
function Qa() {
if (Pa) return Pa;
var Cb = f().MOTORES.filter(function (Db) { return !a[f().GLOBAL_DE[Db]] || /^mad(dimensionar2|auditor|ligacoes|tipologias)/.test(Db); });
Pa = new Promise(function (Db, Eb) {
var Fb = 0;
(function Gb() {
if (Fb >= Cb.length) { Db(true); return; }
var Hb = Cb[Fb++], Ib = b.createElement("script");
Ib.src = "js/" + Hb + (t() ? "?v=" + encodeURIComponent(t()) : ""); Ib.async = false; Ib.onload = Gb; Ib.onerror = function () { Pa = null; Eb(new Error("não carregou js/" + Hb)); };
(b.head || b.documentElement).appendChild(Ib);
})();
});
return Pa;
}
function Ra(Cb, Db, Eb) {
if (!B.calc || B.calc.id !== Db) return;
B.calc.modo = "pagina"; B.calc.motivo = Eb; La();
Qa().then(function () {
setTimeout(function () {
try { var Fb = JSON.parse(JSON.stringify(f().rodar(Cb, null))); Sa(Fb); } catch (Gb) { Ta(Gb && Gb.message ? Gb.message : String(Gb)); }
}, 60);
}, function (Fb) { Ta(Fb.message); });
}
function Sa(Cb) {
var Db = B.calc, Eb = Cb.opcao; B.res[Eb] = Cb; B.resumos[Eb] = R(Cb); B.desatualizado[Eb] = false; B.saidas = {};
var Fb = (Db && Db.seq) || []; B.calc = null;
if (B.worker) { try { B.worker.terminate(); } catch (Hb) {} B.worker = null; }
O();
if (Fb.length) { var Gb = Fb[0]; La(); setTimeout(function () { Oa(Gb, Fb.slice(1)); }, 50); return; }
if (Ia()) La();
o("Opção " + Eb + " calculada em " + Math.round((Cb.ms || 0) / 1000) + " s.", "ok", 5000);
}
function Ta(Cb) { B.calc = null; B.erro = Cb; if (B.worker) { try { B.worker.terminate(); } catch (Db) {} B.worker = null; } if (Ia()) La(); o("Cálculo: " + Cb, "erro", 9000); }
function Ua(Cb) { if (B.worker) { try { B.worker.terminate(); } catch (Db) {} B.worker = null; } B.calc = null; if (!Cb && Ia()) { La(); o("Cálculo cancelado.", "aviso", 3000); } }
function Va() { return u((F().obra.nome || "obra") + "-" + F().ativa); }
function Wa(Cb) {
if (a.ExcelJS) { Cb(a.ExcelJS); return; }
if (a.ExcelOrc && ExcelOrc.ensureExcelJS) ExcelOrc.ensureExcelJS(function () { Cb(a.ExcelJS); }); else o("O gerador de Excel não carregou.", "erro");
}
function Xa() { if (H()) return false; o("Calcule primeiro: as saídas saem do resultado do cálculo desta sessão.", "aviso", 6000); return true; }
function Ya() { var Cb = H(); return Cb && d().preliminar ? d().preliminar(Cb) : { preliminar: false, motivos: [] }; }
function Za(Cb, Db) {
if (!Cb.preliminar) return true;
return !!a.confirm("Esta estrutura NÃO ATENDE (" + (Cb.motivos[0] || "há reprovações no cálculo") + (Cb.motivos.length > 1 ? " e mais " + (Cb.motivos.length - 1) : "") + ").\n\n" + Db + " sairá marcado \"PRELIMINAR — NÃO ATENDE\" e não serve para compra nem fabricação.\n\nContinuar mesmo assim?");
}
function _a(Cb) { return Cb.preliminar ? "PRELIMINAR — NÃO ATENDE — " : ""; }
function $a(Cb) { return Cb.preliminar ? "-PRELIMINAR" : ""; }
function ab(Cb) {
if (!w("baixar a planilha de cotação") || Xa()) return Promise.resolve(false);
var Db = Ya(); if (!Za(Db, "A planilha de cotação")) return Promise.resolve(false);
var Eb = H(); return new Promise(function (Fb) {
Wa(function (Gb) {
var Hb = d().xlsxCotacao(Gb, { preliminar: Db.preliminar, obra: F().obra.nome, opcao: Eb.opcao, nome: Eb.nomeOpcao, pecas: Cb ? Eb.fonte.pecas.filter(function (Ib) { return Ib.secao && Ib.p0 && !/^Ligações|contraventamento/.test(Ib.grupo); }) : Eb.fonte.pecas });
Hb.xlsx.writeBuffer().then(function (Ib) {
x(Va() + (Cb ? "-lista-de-pecas.xlsx" : "-cotacao-madeira.xlsx"), Ib, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
B.saidas[Cb ? "lista" : "xlsx"] = true; o(Cb ? "Lista de peças baixada." : "Cotação baixada (.xlsx).", "ok", 6000); if (Ia()) { B.manterRolagem = true; La(); } Fb(true);
}, function (Ib) { o("Planilha: " + Ib.message, "erro", 9000); Fb(false); });
});
});
}
function bb() {
if (!w("exportar o IFC") || Xa()) return false;
var Cb = Ya(); if (!Za(Cb, "O IFC")) return false;
var Db = H(), Eb = (Db.tipologia === "T5" && a.MadT5Saidas) ? a.MadT5Saidas.ifc(Db, { projeto: _a(Cb) + (F().obra.nome || "Pergolado") }) : (Db.tipologia === "T4" && a.MadT4Saidas) ? a.MadT4Saidas.ifc(Db, { projeto: _a(Cb) + (F().obra.nome || "Telhado poligonal") }) : (Db.tipologia === "T3TU" && a.MadT3TUSaidas) ? a.MadT3TUSaidas.ifc(Db, { projeto: _a(Cb) + (F().obra.nome || "Telhado de 4 águas em T/U") }) : (Db.tipologia === "T3L" && a.MadT3LSaidas) ? a.MadT3LSaidas.ifc(Db, { projeto: _a(Cb) + (F().obra.nome || "Telhado de 4 águas em L") }) : (Db.tipologia === "T3" && a.MadT3Saidas) ? a.MadT3Saidas.ifc(Db, { projeto: _a(Cb) + (F().obra.nome || "Telhado de 4 águas") }) : (Db.tipologia === "T2" && a.MadEngT2Doc) ? a.MadEngT2Doc.ifc(Db, { projeto: _a(Cb) + (F().obra.nome || "Casa de duas águas") }) : d().gerarIfc(Db.fonte.pecas, { projeto: _a(Cb) + (F().obra.nome || "Estrutura de madeira"), opcao: Db.opcao });
if (!Eb.ok) { o("IFC: " + Eb.erro, "erro", 8000); return false; }
x(Va() + $a(Cb) + ".ifc", Eb.texto, "application/x-step"); B.saidas.ifc = true; B.ifcN = Eb.n; o("IFC4 com " + Eb.n + " peças baixado.", "ok", 6000); if (Ia()) { B.manterRolagem = true; La(); } return true;
}
function cb(Cb) {
if (!w("levar o modelo ao BIM") || Xa()) return false;
var Db = Ya(); if (!Cb && !Za(Db, "O modelo no BIM")) return false;
var Eb = a.BIM; if (!Eb || !Eb.editarLote) { o("Abra o BIM primeiro: o modelo vai para o modelador.", "aviso", 6000); return false; }
var Fb = H(), Gb = (Fb.tipologia === "T3TU" && a.MadT3TUSaidas) ? a.MadT3TUSaidas.pecasModelo(Fb) : (Fb.tipologia === "T3L" && a.MadT3LSaidas) ? a.MadT3LSaidas.pecasModelo(Fb) : (Fb.tipologia === "T3" && a.MadT3Saidas) ? a.MadT3Saidas.pecasModelo(Fb) : Fb.fonte.pecas;
var Hb = d().opsBim(Gb);
var Ib = Eb.editarLote({ op: "lote", id: "madeng-" + F().ativa + $a(Db), ops: Hb });
if (!Ib) { o("O BIM não aceitou o lote de peças.", "erro", 7000); return false; }
B.saidas.bim = true; if (!Cb) { o(Hb.length + " peças enviadas ao BIM." + ((Fb.tipologia === "T3" || Fb.tipologia === "T3L") ? " O 3D omite os rebaixos do espigão e das diagonais (bico raso de 2 a 3 %); o IFC os tem." : ""), "ok", 8000); if (Ia()) { B.manterRolagem = true; La(); } } return true;
}
function db(Cb) { var Db = H(); if (!Db) return; var Eb = h(Db.auditoria.achados)[Cb]; if (!Eb) return; var Fb = (Db.fonte && Db.fonte.pecas) || [], Gb = Eb.peca; if (!Gb || !Fb.some(function (Hb) { return Hb.id === Gb; })) Gb = ba({ texto: Eb.mensagem || Eb.texto || "", peca: null }, Db) || Gb; eb(Gb); }
function eb(Cb) {
var Db = H(); if (!Db || !Cb) return;
if (!cb(true)) return;
var Eb = "edit:mad-" + Cb, Fb = a.BIM, Gb = 0; B.m3d = { peca: Cb, ok: false, tent: 0 }; Ka();
(function Hb() {
var Ib = []; try { if (Fb.selecionar) Ib = Fb.selecionar([Eb], "trocar") || []; if (Ib.length && Fb.enquadrarAgora) Fb.enquadrarAgora(); } catch (Jb) { Ib = []; }
B.m3d.tent = Gb;
if (Ib.indexOf(Eb) >= 0) { B.m3d.ok = true; o("Peça " + Cb + " no 3D.", "ok", 5000); return; }
if (++Gb > 40) { o("A peça " + Cb + " está no BIM, mas a cena ainda não terminou de montar: selecione-a pela lista de elementos.", "aviso", 8000); return; }
setTimeout(Hb, 700);
})();
}
function fb() {
var Cb = I(); if (!Cb) return false;
var Db = d().reacoesFundacao(Cb.reacoes, F().obra.nome, F().ativa).texto, Eb = false;
try { if (a.navigator && navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(Db); Eb = true; } } catch (Gb) {}
if (!Eb) { var Fb = b.querySelector("[data-meg='reacoes-texto']"); if (Fb) { Fb.focus(); Fb.select(); try { Eb = b.execCommand("copy"); } catch (Gb) {} } }
B.saidas.reacoes = true; o(Eb ? "Texto das reações copiado." : "Selecione o texto e copie (Ctrl+C).", Eb ? "ok" : "aviso", 5000); if (Ia()) { B.manterRolagem = true; La(); } return Eb;
}
function gb() {
var Cb = H(); if (!Cb) return;
var Db = c().toProj(F(), Cb.opcao), Eb = Db.proj.params;
Cb.orcamento = e().orcar({ opcao: Cb.opcao, nome: Cb.nomeOpcao, pecas: Cb.fonte.pecas, ligacoes: Cb.ligacoes, secoes: Cb.secoes, teto: Eb.teto, extras: F().extras, precos: F().precos, bdi: F().bdi });
B.resumos[Cb.opcao] = R(Cb); B.desatualizado[Cb.opcao] = false; O();
}
function hb() {
if (!w("lançar no módulo Orçamentos") || Xa()) return false;
var Cb = a.Orcamento, Db = a.Store, Eb = a.Auth;
if (!Cb || !Db || !Eb) { o("O módulo Orçamentos não está disponível nesta tela.", "aviso", 6000); return false; }
var Fb = Ya(); if (!Za(Fb, "O orçamento")) return false;
var Gb = H().orcamento, Hb = e().paraOrcamento(Gb, { preliminar: Fb.preliminar });
try {
var Ib = Cb.novo({ nome: Hb.nome, obra: F().obra.nome });
if (a.Bdi && Cb.aplicarBdi) Cb.aplicarBdi(Ib, "custom", Bdi.paramsParaPercentual(Math.round(Hb.bdi * 10000) / 100, Bdi.paramsDoModelo("padrao")));
Hb.etapas.forEach(function (Jb) {
Cb.addEtapa(Ib, Jb.nome); var Kb = Ib.etapas[Ib.etapas.length - 1].id;
Jb.itens.forEach(function (Lb) { Cb.addItem(Ib, Kb, { codigo: "", descricao: Lb.descricao + " — preço: " + Lb.fonte, unidade: Lb.unidade, custoUnitario: Lb.custoUnitario }, Lb.quantidade); });
});
if (Fb.preliminar) { Ib.preliminar = true; Ib.preliminarObs = "Orçamento PRELIMINAR — NÃO ATENDE: a estrutura não fecha (" + (Fb.motivos[0] || "reprovações no cálculo") + "). Não serve para proposta, compra nem fabricação; recalcule até atender e lance um orçamento novo."; }
Db.salvarOrcamento(Eb.empresaId(), Ib);
B.saidas.orc = Ib.id; B.ultimoOrc = Ib.id;
o("Orçamento criado: " + Hb.etapas.length + " etapas, " + Hb.etapas.reduce(function (Jb, Kb) { return Jb + Kb.itens.length; }, 0) + " itens, " + Gb.adotados + " com preço adotado (marcados).", "ok", 9000);
if (Ia()) { B.manterRolagem = true; La(); } return true;
} catch (Jb) { o("Orçamento: " + Jb.message, "erro", 9000); return false; }
}
function ib() {
var Cb = F(), Db = Cb.obra || {}, Eb = u(Db.nome || "obra").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8) || "OBRA";
return { obra: Db.nome || "", local: Db.cidade || Db.local || "", proprietario: Db.cliente || Db.proprietario || "", codigo: Eb + "-EST", revisao: "R00", empresa: "RA Engenharia", nomeOpcao: H() ? H().nomeOpcao : "", preliminar: Ya().preliminar };
}
function jb() {
if (!w("baixar as pranchas") || Xa()) return false;
var Cb = Ya(); if (!Za(Cb, "As pranchas")) return false;
var Db = H(); if (Db.tipologia === "T5" && !a.MadEngT5) { o("O gerador de pranchas do pergolado não carregou.", "erro"); return false; } var Eb = (Db.tipologia === "T5" && a.MadEngT5) ? a.MadEngT5 : (Db.tipologia === "T4" && a.MadEngT4) ? a.MadEngT4 : (Db.tipologia === "T3TU" && a.MadEngT3TU) ? a.MadEngT3TU : (Db.tipologia === "T3L" && a.MadEngT3L) ? a.MadEngT3L : (Db.tipologia === "T3" && a.MadEngT3) ? a.MadEngT3 : (Db.tipologia === "T2" && a.MadEngT2) ? a.MadEngT2 : (Db.soDeck && a.MadEngDeck ? a.MadEngDeck : a.MadEngPranchas), Fb = a.SvgPdf; if (!Eb || !Fb) { o("O gerador de pranchas ou de PDF não carregou.", "erro"); return false; }
var Gb = Eb.gerar(Db, ib()); if (!Gb.ok) { o("Pranchas: " + (Gb.avisos[0] || "falhou"), "erro", 9000); return false; }
if (!Db.soDeck && Db.deck && a.MadEngDeck) { var Hb = a.MadEngDeck.gerar(Db, ib()); if (Hb.ok) { Gb.folhas = Gb.folhas.concat(Hb.folhas); Gb.avisos = Gb.avisos.concat(Hb.avisos); } else Gb.avisos.push("Caderno do deck: " + (Hb.avisos[0] || "não gerado")); }
x(Va() + $a(Cb) + "-pranchas-madeira-engenharada.pdf", Fb.pdf(Gb.folhas.map(function (Ib) { return Ib.svg; }), { titulo: _a(Cb) + "Pranchas — estrutura de madeira engenharada" }), "application/pdf");
B.saidas.pranchas = Gb.folhas.length; o(Gb.folhas.length + " pranchas em PDF vetorial (A1)." + (Gb.avisos.length ? " " + Gb.avisos.length + " aviso(s)." : ""), "ok", 8000); if (Ia()) { B.manterRolagem = true; La(); } return true;
}
function kb(Cb, Db) {
var Eb = null; try { Eb = a.open("", "_blank"); } catch (Fb) { Eb = null; }
if (Eb && Eb.document) { Eb.document.open(); Eb.document.write(Cb + "<script>setTimeout(function(){try{window.print()}catch(e){}},700)<\/script>"); Eb.document.close(); return "aba"; }
x(Db, Cb, "text/html"); return "arquivo";
}
function lb() {
if (!w("gerar o memorial") || Xa()) return false;
var Cb = (H().tipologia === "T5" && a.MadT5Saidas) ? { gerar: a.MadT5Saidas.memorial } : (H().tipologia === "T4" && a.MadT4Saidas) ? { gerar: a.MadT4Saidas.memorial } : (H().tipologia === "T3TU" && a.MadT3TUSaidas) ? { gerar: a.MadT3TUSaidas.memorial } : (H().tipologia === "T3L" && a.MadT3LSaidas) ? { gerar: a.MadT3LSaidas.memorial } : (H().tipologia === "T3" && a.MadT3Saidas) ? { gerar: a.MadT3Saidas.memorial } : (H().tipologia === "T2" && a.MadEngT2Doc) ? { gerar: a.MadEngT2Doc.memorial } : a.MadEngMemorial; if (!Cb) { o("O gerador do memorial não carregou.", "erro"); return false; }
var Db = ib(), Eb = Cb.gerar(H(), { obra: { nome: Db.obra, cidade: Db.local }, documento: { numero: Db.codigo + "-MEM", revisao: "R00", data: new Date().toISOString().slice(0, 10) }, responsavel: {}, nomeOpcao: Db.nomeOpcao });
if (!Eb.ok) { o("Memorial: " + (Eb.motivo || "falhou"), "erro", 9000); return false; }
var Fb = kb(Eb.html, Va() + "-memorial-madeira-engenharada.html"); B.saidas.memorial = Eb.secoes.length;
o(Fb === "aba" ? "Memorial aberto: salve em PDF na janela de impressão." : "Memorial baixado (.html): abra e imprima em PDF.", "ok", 8000); if (Ia()) { B.manterRolagem = true; La(); } return true;
}
function mb() {
if (!w("gerar o manual de montagem") || Xa()) return false;
var Cb = Ya(); if (!Za(Cb, "O manual de montagem")) return false;
var Db = (H().tipologia === "T5" && a.MadT5Saidas) ? { gerar: a.MadT5Saidas.manual } : (H().tipologia === "T4" && a.MadT4Saidas) ? { gerar: a.MadT4Saidas.manual } : (H().tipologia === "T3TU" && a.MadT3TUSaidas) ? { gerar: a.MadT3TUSaidas.manual } : (H().tipologia === "T3L" && a.MadT3LSaidas) ? { gerar: a.MadT3LSaidas.manual } : (H().tipologia === "T3" && a.MadT3Saidas) ? { gerar: a.MadT3Saidas.manual } : (H().tipologia === "T2" && a.MadEngT2Doc) ? { gerar: a.MadEngT2Doc.manual } : a.MadEngManual; if (!Db) { o("O gerador do manual não carregou.", "erro"); return false; }
var Eb = ib(), Fb = Db.gerar(H(), { obra: { nome: Eb.obra }, documento: { revisao: "R00" }, preliminar: Cb.preliminar });
if (!Fb.ok) { o("Manual: " + (Fb.avisos[0] || "falhou"), "erro", 9000); return false; }
var Gb = kb(Fb.html, Va() + $a(Cb) + "-manual-montagem-madeira.html"); B.saidas.manual = Fb.paginas;
o(Gb === "aba" ? "Manual aberto (A3 paisagem): salve em PDF na janela de impressão." : "Manual baixado (.html).", "ok", 8000); if (Ia()) { B.manterRolagem = true; La(); } return true;
}
function nb() {
if (!w("exportar para o SketchUp") || Xa()) return false;
var Cb = Ya(); if (!Za(Cb, "O modelo SketchUp")) return false;
var Db = a.MadEngExport; if (!Db) { o("O exportador não carregou.", "erro"); return false; }
var Eb = (H().tipologia === "T5" && a.MadT5Saidas) ? a.MadT5Saidas.dae(H(), { projeto: _a(Cb) + (F().obra.nome || "Pergolado") }) : (H().tipologia === "T4" && a.MadT4Saidas) ? a.MadT4Saidas.dae(H(), { projeto: _a(Cb) + (F().obra.nome || "Telhado poligonal") }) : (H().tipologia === "T3TU" && a.MadT3TUSaidas) ? a.MadT3TUSaidas.dae(H(), { projeto: _a(Cb) + (F().obra.nome || "Telhado de 4 águas em T/U") }) : (H().tipologia === "T3L" && a.MadT3LSaidas) ? a.MadT3LSaidas.dae(H(), { projeto: _a(Cb) + (F().obra.nome || "Telhado de 4 águas em L") }) : (H().tipologia === "T3" && a.MadT3Saidas) ? a.MadT3Saidas.dae(H(), { projeto: _a(Cb) + (F().obra.nome || "Telhado de 4 águas") }) : (H().tipologia === "T2" && a.MadEngT2Doc) ? a.MadEngT2Doc.dae(H(), { projeto: _a(Cb) + (F().obra.nome || "Casa de duas águas") }) : Db.gerarDae(H().fonte.pecas, { projeto: _a(Cb) + (F().obra.nome || "Estrutura de madeira") }); if (!Eb.ok) { o("SketchUp: " + Eb.erro, "erro", 8000); return false; }
x(Va() + $a(Cb) + "-sketchup.dae", Eb.texto, "model/vnd.collada+xml"); B.saidas.skp = Eb.grupos; o("Modelo COLLADA com " + Eb.grupos + " grupos baixado: no SketchUp, Arquivo → Importar.", "ok", 8000); if (Ia()) { B.manterRolagem = true; La(); } return true;
}
function ob() {
if (!w("exportar para o CYPE 3D") || Xa()) return false;
var Cb = Ya(); if (!Za(Cb, "O pacote do CYPE 3D")) return false;
var Db = a.MadEngExport; if (!Db || !a.BimBcf || !BimBcf.zipEscrever) { o("O exportador ou o gerador de .zip não carregou.", "erro"); return false; }
if (H().tipologia === "T5") { o("CYPE 3D da T5: não gerado, use o IFC.", "aviso", 8000); return false; }
if (H().tipologia === "T4") { o("O pacote do CYPE 3D ainda não existe para o telhado sextavado/oitavado (pendência declarada); use o IFC.", "aviso", 8000); return false; }
if (H().tipologia === "T3" || H().tipologia === "T3L" || H().tipologia === "T3TU") { o("O pacote do CYPE 3D ainda não existe para o telhado de 4 águas (pendência declarada); use o IFC.", "aviso", 8000); return false; }
var Eb = (H().tipologia === "T2" && a.MadEngT2Doc) ? a.MadEngT2Doc.cype(H(), { obra: { nome: _a(Cb) + F().obra.nome } }) : Db.pacoteCype(H(), { obra: { nome: _a(Cb) + F().obra.nome } }); if (!Eb.ok) { o("CYPE: " + Eb.erro, "erro", 8000); return false; }
var Fb = {}; Object.keys(Eb.arquivos).forEach(function (Gb) { var Hb = Eb.arquivos[Gb]; if (Hb.latin1) { var Ib = new Uint8Array(Hb.texto.length); for (var Jb = 0; Jb < Hb.texto.length; Jb++) Ib[Jb] = Hb.texto.charCodeAt(Jb) & 255; Fb[Gb] = Ib; } else Fb[Gb] = Hb.texto; });
x(Va() + $a(Cb) + "-cype3d-madeira.zip", BimBcf.zipEscrever(Fb), "application/zip"); B.saidas.cype = Object.keys(Fb).length; o("Pacote para o CYPE 3D baixado (" + Object.keys(Fb).length + " arquivos).", "ok", 8000); if (Ia()) { B.manterRolagem = true; La(); } return true;
}
function pb(Cb) {
var Db = I(); if (!Db) return; var Eb = _(Db).itens[Cb]; if (!Eb) return;
if (Eb.tipo === "achado") { var Fb = h(Db.achados).findIndex(function (Gb) { return Gb.peca === Eb.peca && Gb.regra === Eb.regra; }); if (Fb >= 0) { qb(Fb); return; } }
Ma(3); o(Eb.correcao || Eb.texto, "aviso", 9000);
}
function qb(Cb) {
var Db = I(); if (!Db) return; var Eb = h(Db.achados)[Cb]; if (!Eb) return;
var Fb = G(), Gb = F().passo, Hb = String(Eb.peca || "");
if (Eb.regra === "esbeltez") {
if (/^VG/.test(Hb)) Fb.VG.h = c().r(i(Fb.VG.h, 0.36) + Gb.altura, 3);
else if (/^P\d/.test(Hb)) { if (Fb.pilar.forma === "circular") Fb.pilar.d = c().r(i(Fb.pilar.d, 0.3) + Gb.largura, 3); else Fb.pilar.b = c().r(i(Fb.pilar.b, 0.28) + Gb.largura, 3); }
else Fb.T.h = c().r(i(Fb.T.h, 0.36) + Gb.altura, 3);
Na(); O(); o("Seção da peça " + Hb + " aumentada na partida: calcule de novo.", "ok", 7000); Ma(3); return;
}
if (/deck|apoio|barrote|pilarete|terreno/.test(Eb.regra + " " + Hb) || /^D[SI]-/.test(Hb)) { Ma(2); o(Eb.correcao, "aviso", 9000); return; }
Ma(3); o(Eb.correcao, "aviso", 9000);
}
function rb(Cb) {
var Db = Cb.getAttribute("data-meg-tipo");
if (Db === "chk") return !!Cb.checked;
if (Db === "num") { var Eb = i(Cb.value, null); return Eb; }
if (Db === "sel") { var Fb = Cb.value; if (Fb === "true") return true; if (Fb === "false") return false; return /^-?\d+([.,]\d+)?$/.test(Fb) && Cb.getAttribute("data-meg-campo").indexOf("categoria") < 0 && Cb.getAttribute("data-meg-campo").indexOf("s1tipo") < 0 ? Number(Fb.replace(",", ".")) : Fb; }
return Cb.value;
}
function sb() {
var Cb = F(), Db = String(Cb.obra.local || "").replace(/[−–]/g, "-").trim(), Eb = a.IcarGeo, Fb = null;
if (Eb && Eb.lerCoordenada) { try { Fb = Eb.lerCoordenada(Db); } catch (Ib) { Fb = null; } }
if (!Fb) { var Gb = /^\s*(-?\d+(?:[.,]\d+)?)\s*[;,\s]\s*(-?\d+(?:[.,]\d+)?)\s*$/.exec(Db); if (Gb) Fb = { lat: i(Gb[1], 0), lon: i(Gb[2], 0) }; }
if (Fb) { Cb.obra.lat = Math.round(Fb.lat * 1e6) / 1e6; Cb.obra.lon = Math.round(Fb.lon * 1e6) / 1e6; B.busca = null; O(); Na(); La(); return; }
var Hb = q();
if (Db.length < 4) { B.busca = { erro: "Escreva o endereço (cidade e estado), cole o link do mapa ou digite as coordenadas." }; La(); return; }
if (!Hb || !Hb._icarGeoPost) { B.busca = { erro: "A busca de endereço não está disponível: digite as coordenadas." }; La(); return; }
B.buscando = true; B.busca = null; La();
Hb._icarGeoPost("/ia/geo/busca", { q: Db }).then(function (Ib) {
B.buscando = false;
if (!Ib || Ib.s !== 200 || !Ib.j || !Ib.j.ok) B.busca = { erro: "A busca não respondeu. Digite as coordenadas ou cole o link do mapa." };
else { var Jb = h(Ib.j.resultados).slice(0, 5); if (!Jb.length) B.busca = { erro: "Não achei esse endereço. Tente com cidade e estado." }; else if (Jb.length === 1) { tb(Jb[0]); return; } else B.busca = { lista: Jb }; }
if (Ia()) La();
}, function () { B.buscando = false; B.busca = { erro: "Sem conexão com a busca de endereço: digite as coordenadas." }; if (Ia()) La(); });
}
function tb(Cb) { var Db = F().obra; Db.lat = Math.round(+Cb.lat * 1e6) / 1e6; Db.lon = Math.round(+Cb.lon * 1e6) / 1e6; if (Cb.nome) Db.local = String(Cb.nome).slice(0, 120); B.busca = null; O(); Na(); if (Ia()) La(); }
function ub(Cb) {
Cb.addEventListener("click", function (Db) {
var Eb = Db.target && Db.target.closest ? Db.target.closest("[data-meg-acao]") : null;
if (!Eb || !Cb.contains(Eb) || Eb.disabled) return;
var Fb = Eb.getAttribute("data-meg-acao"), Gb = Eb.getAttribute("data-meg-v"), Hb = F();
if (Fb === "fechar") Ka();
else if (Fb === "passo") Ma(+Gb);
else if (Fb === "opcao") { Hb.ativa = Gb; B.comparar = false; O(); La(); }
else if (Fb === "comparar") { B.comparar = true; La(); }
else if (Fb === "calcular") Oa(null);
else if (Fb === "calcular-todas") { var Ib = Hb.opcoes.map(function (Ob) { return Ob.id; }).filter(function (Ob) { return !B.res[Ob]; }); if (!Ib.length) Ib = Hb.opcoes.map(function (Ob) { return Ob.id; }); Oa(Ib[0], Ib.slice(1)); }
else if (Fb === "cancelar") Ua();
else if (Fb === "exemplo") vb();
else if (Fb === "novo") { if (!a.confirm("Começar do zero? Os dados digitados desta obra serão apagados da tela.")) return; B.est = c().estadoPadrao(); M(); var Jb = s(); if (Jb && Jb.nome) B.est.obra.nome = Jb.nome; O(); Ma(1); }
else if (Fb === "tip") { if (Gb !== Hb.tip) { if (B.calc && B.calc.rodando) { o("Aguarde o cálculo terminar para trocar de tipologia.", "aviso", 5000); return; } N(Gb); } La(); }
else if (Fb === "localizar") sb();
else if (Fb === "usar-local") tb(h(B.busca && B.busca.lista)[+Gb]);
else if (Fb === "add-deck-m" || Fb === "add-deck-r") { var Kb = Fb === "add-deck-m" ? c().deckSuperiorPadrao() : c().deckRetanguloPadrao(); Kb.id = "D" + (h(Hb.t7.decks).length + 1) + (Fb === "add-deck-m" ? "S" : "I"); Kb.nome = "Deck " + (h(Hb.t7.decks).length + 1); Hb.t7.decks.push(Kb); Na(); O(); B.manterRolagem = true; La(); }
else if (Fb === "rem-deck") { Hb.t7.decks.splice(+Gb, 1); Na(); O(); B.manterRolagem = true; La(); }
else if (Fb === "escada-add") { Hb.t7.escada = { xs: "", y0: 0, y1: 3, z0: 0, z1: 1.5, b: 0.06, h: 0.28, degraus: 9 }; O(); B.manterRolagem = true; La(); }
else if (Fb === "escada-rem") { Hb.t7.escada = null; O(); B.manterRolagem = true; La(); }
else if (Fb === "dup-opcao") { var Lb = c().copia(G()); Hb.opcoes.forEach(function (Ob, Pb) { if (Ob.id !== Hb.ativa) { var Qb = Ob.id, Rb = Ob.nome; Hb.opcoes[Pb] = c().copia(Lb); Hb.opcoes[Pb].id = Qb; Hb.opcoes[Pb].nome = Rb; } }); Na(); O(); o("Parâmetros copiados para as outras opções; mude o pilar e a base de cada uma.", "ok", 6000); La(); }
else if (Fb === "xlsx") ab(false);
else if (Fb === "lista-xlsx") ab(true);
else if (Fb === "ifc") bb();
else if (Fb === "bim-enviar") cb(false);
else if (Fb === "reacoes-copiar") fb();
else if (Fb === "orc-lancar") hb();
else if (Fb === "corrigir") qb(+Gb);
else if (Fb === "mostrar3d") db(+Gb);
else if (Fb === "sit-corrigir") pb(+Gb);
else if (Fb === "sit-3d") { var Mb = H(), Nb = _(I()).itens[+Gb]; if (Mb && Nb) eb(ba(Nb, Mb)); }
else if (Fb === "pranchas-pdf") jb();
else if (Fb === "memorial-pdf") lb();
else if (Fb === "manual-pdf") mb();
else if (Fb === "skp") nb();
else if (Fb === "cype") ob();
});
Cb.addEventListener("change", function (Db) {
var Eb = Db.target; if (!Eb || !Eb.getAttribute) return;
var Fb = Eb.getAttribute("data-meg-campo");
if (Fb) {
var Gb = rb(Eb); if (Eb.getAttribute("data-meg-tipo") === "num" && Gb == null && String(Eb.value).trim() !== "") { o("Valor inválido: use números (ex.: 7,5).", "aviso", 4000); return; }
U(Fb, Gb); if (Fb === "t7.escadaMat" && Gb !== "nenhuma" && !F().t7.escada) F().t7.escada = { xs: "", y0: 0, y1: 3, z0: 0, z1: 1.5, b: 0.06, h: 0.28, degraus: 9 }; if (/.vedacao$/.test(Fb)) U(Fb.replace(/vedacao$/, "fechada"), Gb !== "aberta"); Na(Fb); O();
B.manterRolagem = true; La(); return;
}
var Hb = Eb.getAttribute("data-meg-preco"), Ib = Eb.getAttribute("data-meg-fonte");
if (Hb || Ib) {
var Jb = Hb || Ib, Kb = F(), Lb = Kb.precos[Jb] || {}, Mb = e().PRECOS[Jb];
if (Hb) { var Nb = i(Eb.value, null); if (Nb == null || Nb < 0) { o("Preço inválido.", "aviso", 4000); return; } Lb.pu = Nb; if (!Lb.fonte) Lb.fonte = ""; }
if (Ib) { Lb.fonte = String(Eb.value).trim(); if (Lb.pu == null) Lb.pu = Mb[0]; }
Kb.precos[Jb] = Lb; gb(); B.manterRolagem = true; La();
}
});
}
function vb() {
Ja(); B.est = c().exemploCasaMar(); M(); B.erro = null; B.comparar = false;
O(); Ma(1); o("Exemplo Casa Mar carregado: casa de uma água e dois decks em Balneário Camboriú. Vá ao passo 4 e calcule.", "ok", 8000);
return true;
}
function wb() { return true; }
function xb() { var Cb = a.BimPrevia; if (!wb() || !Cb || !Cb.modelador || !Cb.modelador()) return false; if (Cb.disciplina) { try { return Cb.disciplina("marcenaria") !== false; } catch (Db) { return true; } } return true; }
var yb = [
{ id: "mad-eng-abrir", rotulo: "Estruturas de\nmadeira", icone: "estrutura", grande: true, dica: "Projeto de estruturas de madeira engenharada em 5 passos: obra e local, tipologia (cobertura de uma água, deck), materiais e ligações, cálculo e saídas (cotação, IFC, BIM, orçamento)." },
{ id: "mad-eng-exemplo", rotulo: "Abrir\nexemplo", icone: "camadas", grande: true, dica: "Abre o exemplo Casa Mar na tela do módulo: casa de uma água e dois decks, com as três opções de pilar. Só este botão carrega o exemplo." },
{ id: "mad-eng-calcular", rotulo: "Calcular", icone: "raio", grande: true, dica: "Calcula a madeira do modelo aberto: o telhado selecionado ou, sem seleção, todos os telhados do modelo (tipologia automática). Sem telhado, avisa — não carrega o exemplo." }
];
function zb() { var Cb = a.MadCoberturaUI; if (Cb && Cb.calcularModelo) return Cb.calcularModelo({ origem: "marcenaria" }); o("Nenhum telhado ou estrutura de madeira no modelo aberto. Desenhe o telhado (Cobertura › Cobertura) ou use 'Abrir exemplo'.", "aviso", 8000); return { ok: false, motivo: "sem-modelo" }; }
function Ab(Cb) {
var Db = a.BimRibbon;
if (!xb() || !Db || !Cb || !f() || !c()) return false;
Db.acrescentar("marcenaria", "Carpintaria & Marcenaria", "Estruturas de madeira", yb);
var Eb = yb.map(function (Gb) { return Gb.id; });
if (a.BimDisciplinas && typeof a.BimDisciplinas.declarar === "function") { try { a.BimDisciplinas.declarar(Eb, "marcenaria"); } catch (Gb) {} }
Eb.forEach(function (Gb) { if (Db._EXCLUSIVOS && Db._EXCLUSIVOS.indexOf(Gb) < 0) Db._EXCLUSIVOS.push(Gb); });
var Fb = { "mad-eng-abrir": function () { Bb.abrir(); }, "mad-eng-exemplo": function () { Bb.exemplo(); }, "mad-eng-calcular": function () { zb(); } };
Object.keys(Fb).forEach(function (Gb) { Cb[Gb] = function () { try { Fb[Gb](); } catch (Hb) { o("Estruturas de madeira: " + (Hb && Hb.message ? Hb.message : Hb), "erro", 8000); } return true; }; });
setTimeout(function () { try { var Gb = a.BimShell; if (Gb && Gb._raiz && typeof Gb._sincAbas === "function") Gb._sincAbas(); } catch (Hb) {} }, 0);
return true;
}
var Bb = {
COMANDOS: yb, registrar: Ab,
abrir: function () { Ja(); La(); return true; },
exemplo: vb,
calcular: function (Cb) { return Oa(Cb || null); },
calcularModelo: zb,
fechar: Ka, passo: function (Cb) { Ja(); Ma(Cb); return true; },
estado: function () {
var Cb = B.est;
return { aberta: !!Ia(), passo: B.passo, ativa: Cb && Cb.ativa, calculando: !!(B.calc && B.calc.rodando), etapa: B.calc ? B.calc.etapa : null, modo: B.calc ? B.calc.modo : null, erro: B.erro,
calculadas: Object.keys(B.res), resumos: Object.keys(B.resumos), baixados: B.baixados.slice(), saidas: JSON.parse(JSON.stringify(B.saidas)), ultimoOrc: B.ultimoOrc || null, m3d: B.m3d || null,
eta: B.res[Cb && Cb.ativa] ? B.res[Cb.ativa].grupos && Object.keys(B.res[Cb.ativa].grupos).reduce(function (Db, Eb) { Db[Eb] = B.res[Cb.ativa].grupos[Eb].eta; return Db; }, {}) : null,
secoes: B.res[Cb && Cb.ativa] ? B.res[Cb.ativa].secoes : null, pecas: B.res[Cb && Cb.ativa] ? B.res[Cb.ativa].fonte.pecas.length : null, achados: B.res[Cb && Cb.ativa] ? B.res[Cb.ativa].auditoria.achados.length : null,
orcamento: B.res[Cb && Cb.ativa] ? { custo: B.res[Cb.ativa].orcamento.custo_direto, preco: B.res[Cb.ativa].orcamento.preco, itens: B.res[Cb.ativa].orcamento.itens.length } : null };
},
estadoProjeto: function () { return B.est; },
resultado: function (Cb) { return B.res[Cb || (B.est && B.est.ativa)] || null; }
};
a.MadEngUI = Bb;
if (typeof module !== "undefined" && module.exports) module.exports = Bb;
})(typeof window !== "undefined" ? window : this);
