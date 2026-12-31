/*RA:86f0f3d8b5a0e20884abd3a0051771a0:8cd5eca6b6eef5de6fec4feaea5b6ea8*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d(sa, ta) { if (a.InfJanela) a.InfJanela.ouvir("inf-agua", sa, ta); else a.addEventListener(sa, ta); }
function e() { return a.InfAgua || null; }
function f() { return a.InfSuperficie || null; }
function g() { return a.BimTerreno || null; }
function h() { return a.BIM || null; }
function i() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (sa) { return false; } }
function j(sa) { return Array.isArray(sa) ? sa : []; }
function k(sa) { return sa == null ? "" : String(sa); }
function l(sa, ta) { var ua = Number(sa); return isFinite(ua) ? ua.toFixed(ta == null ? 2 : ta).replace(".", ",") : "—"; }
function m(sa) { return k(sa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function n(sa) { var ta = Number(String(sa == null ? "" : sa).replace(",", ".")); return isFinite(ta) && String(sa).trim() !== "" ? ta : NaN; }
function o() { var sa = h(), ta = sa && sa.editarEstado ? sa.editarEstado() : null; return ta ? ta.estado : null; }
function p(sa, ta) { try { if (a.UI && a.UI.toast) a.UI.toast(sa, ta || "ok"); } catch (ua) {} }
var q = {
aberto: false, supId: null, final: false, grupoSolo: "B", chuvaModo: "idf", idf: { K: "", a: "", b: "", c: "", fonte: "" }, Tr: "", durMin: "60", passoMin: "5", mmh: "", posPico: "0,5",
tFimMin: "120", res: "2", maxCel: 120000, bordas: { "x-": "parede", "x+": "parede", "z-": "parede", "z+": "parede" }, mat: {}, sumi: [], ligarDren: false, aba: "3d", tempoS: 0, tocando: false, velX: 300,
rodando: false, prog: 0, msg: [], resultado: null, quadros: [], grade: null, cfgUsada: null, viz: null, job: null, pend: []
};
function r() { var sa = o(); return sa && sa.terreno && f() ? f().listar(sa.terreno) : []; }
function s() { var sa = r(); if (!sa.length) return null; var ta = sa.filter(function (ua) { return String(ua.id) === String(q.supId); })[0]; if (!ta) { ta = sa[0]; q.supId = ta.id; } return ta; }
function t(sa, ta, ua) {
var va = [], wa = g(); if (!sa || !sa.terreno || !wa) return va;
j(sa.terreno.plataformas).forEach(function (xa) {
if (!xa.ok || String(xa.topoHost) !== String(ua)) return;
var ya = null; try { ya = xa.talude && xa.talude.ativo === true ? wa.taludeDe(sa, xa.id) : null; } catch (Ba) { ya = null; }
var za = null;
if (ya && ya._m && ya.simples && a.InfTerraplenagem) { if (!ya._sf) { try { var Aa = a.InfTerraplenagem.superficieFinal(ta, ya); if (Aa) Object.defineProperty(ya, "_sf", { value: Aa, enumerable: false, configurable: true }); } catch (Ba) {} } za = ya._sf || null; }
va.push({ id: xa.id, cota: xa.cota, contorno: j(xa.contorno).map(function (Ba) { return [Ba.x, Ba.z]; }), talude: za ? j(za.talude).map(function (Ba) { return Ba.tri; }) : [] });
});
return va;
}
function u(sa, ta, ua) { var va = false; for (var wa = 0, xa = sa.length - 1; wa < sa.length; xa = wa++) if (((sa[wa][1] > ua) !== (sa[xa][1] > ua)) && (ta < (sa[xa][0] - sa[wa][0]) * (ua - sa[wa][1]) / (sa[xa][1] - sa[wa][1]) + sa[wa][0])) va = !va; return va; }
function v(sa, ta, ua) {
var va = sa[0], wa = sa[2], xa = sa[3], ya = sa[5], za = sa[6], Aa = sa[8], Ba = (ya - Aa) * (va - za) + (za - xa) * (wa - Aa); if (Math.abs(Ba) < 1e-14) return null;
var Ca = ((ya - Aa) * (ta - za) + (za - xa) * (ua - Aa)) / Ba, Da = ((Aa - wa) * (ta - za) + (va - za) * (ua - Aa)) / Ba, Ea = 1 - Ca - Da;
if (Ca < -1e-9 || Da < -1e-9 || Ea < -1e-9) return null;
return Ca * sa[1] + Da * sa[4] + Ea * sa[7];
}
var w = "Terreno natural", x = "Plataforma", y = "Talude";
function z() {
var sa = o(), ta = s(), ua = [w];
j(sa && sa.terreno && sa.terreno.subregioes).forEach(function (wa) { if (wa.ok && k(wa.material) && ua.indexOf(k(wa.material)) < 0 && (!ta || String(wa.topoHost) === String(ta.id))) ua.push(k(wa.material)); });
if (q.final && ta) { var va = t(sa, ta.S, ta.id); if (va.length) ua.push(x); if (va.some(function (wa) { return wa.talude.length; })) ua.push(y); }
return ua;
}
function A(sa) {
var ta = q.mat[sa];
if (!ta) ta = q.mat[sa] = { n: "", metodo: "scs", cn: "", lambda: "0,2", f0: "", fc: "", k: "", fonte: "", auto: true };
if (ta.auto === undefined && ta.n === "" && ta.cn === "" && ta.fonte === "") ta.auto = true;
if (ta.auto) {
var ua = a.InfAguaTabelas, va = ua ? ua.padraoMaterial(sa, q.grupoSolo) : null;
if (va) { ta.n = String(va.n).replace(".", ","); ta.cn = String(va.cn); ta.fonte = va.fonte; ta.metodo = ta.metodo === "horton" ? "horton" : "scs"; }
}
return ta;
}
function B() {
var sa = s(), ta = o(), ua = g(); if (!sa || !ua) return null;
var va = sa.S, wa = q.final ? t(ta, va, sa.id) : [], xa = j(ta && ta.terreno && ta.terreno.subregioes).filter(function (Ha) { return Ha.ok && String(Ha.topoHost) === String(sa.id); });
var ya = z(), za = {}; ya.forEach(function (Ha, Ia) { za[Ha] = Ia; });
var Aa = []; wa.forEach(function (Ha) { Ha.talude.forEach(function (Ia) { Aa.push(Ia); }); });
function Ba(Ha, Ia) {
for (var Ja = 0; Ja < wa.length; Ja++) if (u(wa[Ja].contorno, Ha, Ia)) return wa[Ja].cota;
for (var Ka = 0; Ka < Aa.length; Ka++) { var La = Aa[Ka]; if (Ha < Math.min(La[0], La[3], La[6]) || Ha > Math.max(La[0], La[3], La[6]) || Ia < Math.min(La[2], La[5], La[8]) || Ia > Math.max(La[2], La[5], La[8])) continue; var Ma = v(La, Ha, Ia); if (Ma != null) return Ma; }
return ua.cota(va, Ha, Ia);
}
function Ca(Ha, Ia) {
var Ja, Ka;
for (Ja = 0; Ja < wa.length; Ja++) if (u(wa[Ja].contorno, Ha, Ia)) return za[x];
for (Ka = 0; Ka < Aa.length; Ka++) { var La = Aa[Ka]; if (Ha < Math.min(La[0], La[3], La[6]) || Ha > Math.max(La[0], La[3], La[6]) || Ia < Math.min(La[2], La[5], La[8]) || Ia > Math.max(La[2], La[5], La[8])) continue; if (v(La, Ha, Ia) != null) return za[y]; }
var Ma = 0; xa.forEach(function (Na) { if (za[k(Na.material)] != null && u(j(Na.contorno).map(function (Oa) { return [Oa.x, Oa.z]; }), Ha, Ia)) Ma = za[k(Na.material)]; });
return Ma;
}
var Da = Infinity, Ea = Infinity, Fa = -Infinity, Ga = -Infinity;
va.P.forEach(function (Ha) { if (Ha[0] < Da) Da = Ha[0]; if (Ha[0] > Fa) Fa = Ha[0]; if (Ha[1] < Ea) Ea = Ha[1]; if (Ha[1] > Ga) Ga = Ha[1]; });
return { S: va, nome: sa.nome, cota: Ba, mat: Ca, nomes: ya, caixa: [Da, Ea, Fa, Ga], final: q.final && wa.length > 0, plataformas: wa.length };
}
function C() { var sa = B(); if (!sa) return 0; var ta = n(q.res); if (!(ta > 0)) return 0; return Math.ceil((sa.caixa[2] - sa.caixa[0]) / ta) * Math.ceil((sa.caixa[3] - sa.caixa[1]) / ta); }
function D() {
var sa = e(); if (!sa) return { ok: false, motivo: "Motor da água não carregou." };
var ta = n(q.durMin), ua = n(q.passoMin);
if (q.chuvaModo === "constante") { var va = n(q.mmh); if (!(va > 0) || !(ta > 0)) return { ok: false, motivo: "Informe a intensidade (mm/h) e a duração (min)." }; return sa.chuvaConstante(va, ta); }
var wa = { K: n(q.idf.K), a: n(q.idf.a), b: n(q.idf.b), c: n(q.idf.c) }, xa = n(q.Tr);
if (!isFinite(wa.K) || !isFinite(wa.a) || !isFinite(wa.b) || !isFinite(wa.c)) return { ok: false, motivo: "pendente: informe a IDF da cidade com a fonte (K, a, b e c)." };
if (!(xa > 0)) return { ok: false, motivo: "pendente: informe o tempo de retorno (Tr) do projeto, com a fonte." };
return sa.hietogramaBlocos(wa, xa, ta, ua, n(q.posPico) > 0 ? n(q.posPico) : 0.5);
}
function E() {
var sa = [], ta = D(), ua = B();
if (!ua) sa.push("Não há superfície de terreno na obra (crie em Massa e terreno ou importe um LandXML).");
if (!ta.ok) sa.push(ta.motivo);
else if (q.chuvaModo === "idf" && !k(q.idf.fonte).trim()) sa.push("Falta a FONTE da equação IDF (cidade, autor, ano) — o memorial sai com pendência.");
z().forEach(function (va) {
var wa = A(va);
if (!(n(wa.n) > 0)) sa.push("'" + va + "': informar o n de Manning com fonte.");
if (wa.metodo === "scs" && !(n(wa.cn) > 0 && n(wa.cn) <= 100)) sa.push("'" + va + "': informar o CN com fonte.");
if (wa.metodo === "horton" && !(n(wa.f0) >= 0 && n(wa.fc) >= 0 && n(wa.k) > 0 && wa.f0 !== "" && wa.fc !== "")) sa.push("'" + va + "': informar f0, fc e k (Horton) com fonte.");
if (!k(wa.fonte).trim()) sa.push("'" + va + "': falta a FONTE dos valores (o memorial sai com pendência).");
});
if (!(n(q.res) > 0)) sa.push("Informe a resolução da grade (m).");
if (!(n(q.tFimMin) > 0)) sa.push("Informe o tempo total simulado (min).");
return sa;
}
function F(sa) { return sa.filter(function (ta) { return !/FONTE|fonte dos valores/.test(ta); }); }
function G() { var sa = a.InfDrenUI; return sa && sa.acoplamento ? sa.acoplamento() : null; }
function H() {
var sa = a.InfDrenAcopla, ta = G();
if (!sa || !sa.daDrenagem) return { ok: false, motivo: "O acoplamento com a drenagem não carregou." };
if (!ta) return { ok: false, motivo: "A janela Drenagem pluvial não está disponível." };
var ua = sa.daDrenagem(ta, {}); return ua.ok ? { ok: true, nBocas: ua.sumidouros.length, ac: ua } : { ok: false, motivo: ua.motivo };
}
function I() {
var sa = B(), ta = D(), ua = e(); if (!sa || !ta.ok) return null;
var va = ua.montarGrade(sa.cota, sa.mat, sa.caixa, n(q.res), { maxCelulas: q.maxCel });
if (!va.ok) return { erro: va.motivo };
var wa = sa.nomes.map(function (Ba) {
var Ca = A(Ba), Da = { nome: Ba, n: n(Ca.n), metodo: Ca.metodo === "horton" ? "horton" : (Ca.metodo === "nenhum" ? "nenhum" : "scs") };
if (Da.metodo === "scs") { Da.cn = n(Ca.cn); Da.lambda = isFinite(n(Ca.lambda)) ? n(Ca.lambda) : 0.2; } else if (Da.metodo === "horton") { Da.f0 = n(Ca.f0); Da.fc = n(Ca.fc); Da.k = n(Ca.k); }
return Da;
});
var xa = Math.max(n(q.tFimMin), (ta.passoS * ta.mmh.length) / 60) * 60;
var ya = { classesRisco: a.InfAguaTabelas ? a.InfAguaTabelas.limitesRisco() : [], x0: va.x0, z0: va.z0, dx: va.dx, nx: va.nx, nz: va.nz, zb: va.zb, ativo: va.ativo, mat: va.mat, materiais: wa, chuva: { mmh: ta.mmh, passoS: ta.passoS }, bordas: q.bordas,
sumidouros: q.sumi.map(function (Ba) { return { x: Ba.x, z: Ba.z, qmax: Ba.qmax }; }), tFim: xa, passoSaidaS: Math.max(10, Math.round(xa / 200)), avisos: va.avisos };
var za = null;
if (q.ligarDren) {
var Aa = H();
if (!Aa.ok) return { erro: "Ligar à drenagem: " + Aa.motivo };
za = Aa.ac; ya.sumidouros = ya.sumidouros.concat(za.sumidouros.map(function (Ba) { return { id: Ba.id, x: Ba.x, z: Ba.z, qmax: Ba.qmax, qfn: Ba.qfn }; }));
ya.avisos = (ya.avisos || []).concat(j(za.avisos));
}
return { cfg: ya, grade: va, entrada: sa, chuva: ta, dren: za };
}
function J() {
if (c().getElementById("inf-agua-css")) return;
var sa = c().createElement("style"); sa.id = "inf-agua-css";
sa.textContent =
"#inf-agua{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1320px,calc(100vw - 20px));height:min(800px,calc(100vh - 56px));background:#fff;color:#1b2a1b;border:1px solid #8fb0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
"#inf-agua .ia-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#0f4c75,#1b6ca8);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-agua .ia-topo span{flex:1}" +
"#inf-agua .ia-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
"#inf-agua .ia-corpo{flex:1;display:flex;min-height:0}#inf-agua .ia-esq{width:340px;border-right:1px solid #cfdde6;overflow:auto;padding:8px 12px 14px;background:#f5f9fc}#inf-agua .ia-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
"#inf-agua h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#3a6a8a}" +
"#inf-agua select,#inf-agua input[type=text]{font:inherit;padding:2px 4px;border:1px solid #aac2d0;border-radius:4px;background:#fff;color:#1b2a1b;box-sizing:border-box}" +
"#inf-agua .ia-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-agua .ia-l label{width:92px;color:#3b556a;flex:none}#inf-agua .ia-l input[type=text]{width:70px}#inf-agua .ia-l input.ia-w{flex:1;width:auto}" +
"#inf-agua .ia-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #7fa6bd;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#12324a}#inf-agua .ia-bt:hover{background:#e6f1f8}#inf-agua .ia-bt.on{background:#1b6ca8;color:#fff;border-color:#1b6ca8}#inf-agua .ia-bt.pri{background:#1b6ca8;color:#fff;border-color:#14537f;font-weight:600}#inf-agua .ia-bt[disabled]{opacity:.5;cursor:default}" +
"#inf-agua .ia-mt{border-collapse:collapse;width:100%;font-size:12px}#inf-agua .ia-mt td,#inf-agua .ia-mt th{border-bottom:1px solid #dbe6ed;padding:2px 3px;text-align:left}#inf-agua .ia-mt input[type=text]{width:46px}#inf-agua .ia-mt input.ia-f{width:100%}" +
"#inf-agua .ia-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #cfdde6;flex-wrap:wrap;background:#fbfdfe}" +
"#inf-agua .ia-vista{flex:1;min-height:0;position:relative;background:#cfe0ea}#inf-agua .ia-vista canvas.ia-cv2{position:absolute;left:0;top:0;width:100%;height:100%}" +
"#inf-agua .ia-vleg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.92);border:1px solid #b6cad6;border-radius:8px;padding:6px 10px;min-width:210px;font-size:11px}" +
"#inf-agua .ia-leg b{display:block;margin-bottom:3px;font-size:11px}#inf-agua .ia-rampa{height:10px;border:1px solid rgba(0,0,0,.25);border-radius:3px}#inf-agua .ia-rampa-n{display:flex;justify-content:space-between;font-size:10px;margin-top:2px}#inf-agua .ia-leg small{color:#52707f}" +
"#inf-agua .ia-tempo{display:flex;align-items:center;gap:8px;padding:7px 12px;border-top:1px solid #cfdde6;background:#fbfdfe}#inf-agua .ia-tempo input[type=range]{flex:1}#inf-agua .ia-rel{font-variant-numeric:tabular-nums;min-width:150px;text-align:right;font-weight:600;color:#12324a}" +
"#inf-agua .ia-res{display:flex;gap:14px;padding:8px 12px;border-top:1px solid #cfdde6;min-height:96px;max-height:150px;overflow:auto;background:#fff}#inf-agua .ia-res canvas{width:340px;height:90px;flex:none;border:1px solid #cfdde6;border-radius:4px}" +
"#inf-agua .ia-res table{border-collapse:collapse}#inf-agua .ia-res td{padding:1px 8px 1px 0}#inf-agua .ia-res td:nth-child(odd){color:#52707f}" +
"#inf-agua .ia-barra{height:8px;background:#dbe6ed;border-radius:4px;overflow:hidden;margin:6px 0}#inf-agua .ia-barra i{display:block;height:100%;width:0;background:#1b6ca8}" +
"#inf-agua .ia-msg{margin-top:6px;font-size:12px;color:#12324a;white-space:pre-wrap}#inf-agua .ia-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-agua .ia-ok{color:#1d6b32}" +
"#inf-agua-cena{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99985;display:none;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.96);color:#12324a;border:1px solid #8fb0c4;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:13px/1.3 'Segoe UI',Arial,sans-serif;max-width:calc(100vw - 20px)}#inf-agua-cena input[type=range]{width:min(360px,30vw)}#inf-agua-cena select,#inf-agua-cena button{font:inherit;padding:4px 9px;border:1px solid #7fa6bd;border-radius:6px;background:#fff;color:#12324a;cursor:pointer}#inf-agua-cena button.pri{background:#1b6ca8;color:#fff;border-color:#14537f}#inf-agua-cena .ia-rel{font-variant-numeric:tabular-nums;min-width:140px;font-weight:600}#inf-agua-cena .ia-tit{font-weight:700;color:#0f4c75}" +
"#inf-agua .ia-rot{position:absolute;left:10px;bottom:8px;background:rgba(255,255,255,.88);border:1px solid #b6cad6;border-radius:6px;padding:3px 8px;font-size:11px;color:#2b4a5e}";
c().head.appendChild(sa);
}
function K() {
var sa = c(); J();
var ta = sa.getElementById("inf-agua"); if (ta) return ta;
ta = sa.createElement("div"); ta.id = "inf-agua"; b = ta;
ta.innerHTML = "<div class='ia-topo'><span>Simular chuva — água correndo na superfície</span><button class='ia-x' data-ia='fechar' title='Fechar'>&times;</button></div>" +
"<div class='ia-corpo'><div class='ia-esq' id='ia-esq'></div><div class='ia-dir'><div class='ia-abas' id='ia-abas'></div>" +
"<div class='ia-vista' id='ia-vista'><div id='ia-v3d' style='position:absolute;left:0;top:0;right:0;bottom:0'></div><canvas class='ia-cv2' id='ia-cv2' style='display:none'></canvas><div class='ia-vleg' id='ia-vleg'></div><div class='ia-rot' id='ia-rot'></div></div>" +
"<div class='ia-tempo' id='ia-tempo'></div><div class='ia-res' id='ia-res'></div></div></div>";
sa.body.appendChild(ta);
ta.addEventListener("click", function (ua) {
var va = ua.target; if (va && (va.tagName === "SELECT" || va.tagName === "INPUT" || va.tagName === "OPTION")) return;
while (va && va !== ta && !(va.getAttribute && va.getAttribute("data-ia"))) va = va.parentNode;
if (va && va !== ta && va.getAttribute) ha(va.getAttribute("data-ia"), va);
});
ta.addEventListener("change", function (ua) { var va = ua.target; if (va && va.getAttribute && va.getAttribute("data-iac")) P(va.getAttribute("data-iac"), va); });
ta.addEventListener("input", function (ua) { var va = ua.target; if (va && va.getAttribute && va.getAttribute("data-iat") === "t") { q.tempoS = Number(va.value); q.tocando = false; X(); } });
d("resize", function () { if (q.aberto) { _(); } });
return ta;
}
function L(sa, ta, ua, va, wa) {
return "<div class='ia-l'><label>" + sa + "</label><input type='text' data-iac='" + ta + "' value='" + m(ua) + "'" + (va ? " placeholder='" + m(va) + "'" : "") + (wa ? " class='ia-w'" : "") + "></div>";
}
function M() {
var sa = [], ta = r(), ua = s(), va = N("ia-esq"); if (!va) return;
var wa = va.scrollTop;
sa.push("<h4>Superfície</h4>");
if (!ta.length) sa.push("<div class='ia-msg'>Nenhuma superfície ainda. Crie o terreno em Massa e terreno ou importe um LandXML (botão Superfícies).</div>");
else {
sa.push("<select data-iac='sup' style='width:100%'>" + ta.map(function (za) { return "<option value='" + m(za.id) + "'" + (ua && String(ua.id) === String(za.id) ? " selected" : "") + ">" + m(za.nome) + "</option>"; }).join("") + "</select>");
sa.push("<div class='ia-l'><input type='checkbox' id='ia-final' data-iac='final'" + (q.final ? " checked" : "") + "> <label for='ia-final' style='width:auto'>Com plataformas e taludes (superfície final)</label></div>");
}
sa.push("<h4>Chuva</h4>");
sa.push("<div class='ia-l'><label>Tipo</label><select data-iac='chuvaModo'><option value='idf'" + (q.chuvaModo === "idf" ? " selected" : "") + ">Chuva de projeto (IDF)</option><option value='constante'" + (q.chuvaModo === "constante" ? " selected" : "") + ">Intensidade constante</option></select></div>");
if (q.chuvaModo === "idf") {
sa.push("<div class='ia-msg' style='margin:0 0 3px'>i (mm/h) = K · Tr<sup>a</sup> / (t + b)<sup>c</sup>, t em min</div>");
sa.push("<div class='ia-l'><label>K · a · b · c</label><input type='text' size='5' data-iac='idf.K' value='" + m(q.idf.K) + "' style='width:54px'><input type='text' data-iac='idf.a' value='" + m(q.idf.a) + "' style='width:44px'><input type='text' data-iac='idf.b' value='" + m(q.idf.b) + "' style='width:44px'><input type='text' data-iac='idf.c' value='" + m(q.idf.c) + "' style='width:44px'></div>");
sa.push(L("Fonte da IDF", "idf.fonte", q.idf.fonte, "cidade, autor, ano", true));
sa.push(L("Tr (anos)", "Tr", q.Tr));
sa.push(L("Passo (min)", "passoMin", q.passoMin));
sa.push(L("Pico em (0–1)", "posPico", q.posPico));
} else sa.push(L("Intensidade (mm/h)", "mmh", q.mmh));
sa.push(L("Duração (min)", "durMin", q.durMin));
var xa = D();
if (xa.ok) sa.push("<div class='ia-msg ia-ok'>Chuva total " + l(xa.totalMm, 1) + " mm · pico " + l(xa.picoMmh, 0) + " mm/h</div>");
sa.push("<h4>Simulação</h4>");
sa.push(L("Tempo total (min)", "tFimMin", q.tFimMin));
sa.push(L("Resolução (m)", "res", q.res));
sa.push("<div class='ia-msg' style='margin:0'>≈ " + C() + " células (limite " + q.maxCel + "; passa disso a resolução sobe sozinha)</div>");
sa.push("<h4>Bordas</h4>");
[["x-", "Oeste (x−)"], ["x+", "Leste (x+)"], ["z-", "Norte (z−)"], ["z+", "Sul (z+)"]].forEach(function (za) {
sa.push("<div class='ia-l'><label>" + za[1] + "</label><select data-iac='borda' data-lado='" + za[0] + "'><option value='parede'" + (q.bordas[za[0]] === "parede" ? " selected" : "") + ">Parede</option><option value='livre'" + (q.bordas[za[0]] === "livre" ? " selected" : "") + ">Saída livre</option></select></div>");
});
sa.push("<h4>Materiais (valores com fonte)</h4>");
sa.push("<div class='ia-l'><label>Grupo hidrológico do solo</label><select data-iac='grupoSolo'>" + ["A", "B", "C", "D"].map(function (za) { return "<option value='" + za + "'" + (q.grupoSolo === za ? " selected" : "") + ">" + za + "</option>"; }).join("") + "</select></div>");
sa.push("<table class='ia-mt'><tr><th>Material</th><th>n</th><th>Perda</th><th>CN</th><th>Fonte</th></tr>");
z().forEach(function (za) {
var Aa = A(za), Ba = m(za);
sa.push("<tr><td>" + Ba + "</td><td><input type='text' data-iac='mat' data-nm='" + Ba + "' data-k='n' value='" + m(Aa.n) + "' placeholder='?'></td>" +
"<td><select data-iac='mat' data-nm='" + Ba + "' data-k='metodo'><option value='scs'" + (Aa.metodo === "scs" ? " selected" : "") + ">SCS-CN</option><option value='horton'" + (Aa.metodo === "horton" ? " selected" : "") + ">Horton</option><option value='nenhum'" + (Aa.metodo === "nenhum" ? " selected" : "") + ">Nenhuma</option></select></td>" +
"<td>" + (Aa.metodo === "scs" ? "<input type='text' data-iac='mat' data-nm='" + Ba + "' data-k='cn' value='" + m(Aa.cn) + "' placeholder='?'>" : (Aa.metodo === "horton" ? "<input type='text' data-iac='mat' data-nm='" + Ba + "' data-k='f0' value='" + m(Aa.f0) + "' placeholder='f0' title='f0, mm/h'><input type='text' data-iac='mat' data-nm='" + Ba + "' data-k='fc' value='" + m(Aa.fc) + "' placeholder='fc' title='fc, mm/h'><input type='text' data-iac='mat' data-nm='" + Ba + "' data-k='k' value='" + m(Aa.k) + "' placeholder='k' title='k, 1/h'>" : "—")) + "</td>" +
"<td><input class='ia-f' type='text' data-iac='mat' data-nm='" + Ba + "' data-k='fonte' value='" + m(Aa.fonte) + "' placeholder='livro, tabela, página'></td></tr>");
});
sa.push("</table><div class='ia-msg' style='margin-top:2px'>Padrão editável: n da tabela 3-1 (p. 3-3) e CN das tabelas 2-2a (p. 2-5) e 2-2c (p. 2-7) do TR-55, USDA-NRCS, 2ª ed., 1986, para o grupo de solo escolhido (confirme o grupo do SEU solo; o padrão assume B) e para a cobertura que o nome do material sugere. Mude o que não servir e anote a fonte. A perda SCS usa Ia = λ·S com λ = 0,2.</div>");
sa.push("<h4>Sumidouros (boca de lobo)</h4>");
q.sumi.forEach(function (za, Aa) { sa.push("<div class='ia-l'>x " + l(za.x, 1) + " · z " + l(za.z, 1) + " · " + l(za.qmax * 1000, 0) + " L/s <button class='ia-bt' data-ia='sumi-del' data-i='" + Aa + "'>remover</button></div>"); });
sa.push("<div class='ia-l'><input type='text' id='ia-sx' placeholder='x' style='width:52px'><input type='text' id='ia-sz' placeholder='z' style='width:52px'><input type='text' id='ia-sq' placeholder='L/s' style='width:52px'><button class='ia-bt' data-ia='sumi-add'>Adicionar</button></div>");
sa.push("<h4>Ligação com a drenagem</h4>");
var ya = H();
sa.push("<div class='ia-l'><input type='checkbox' id='ia-dren' data-iac='ligarDren'" + (q.ligarDren ? " checked" : "") + (ya.ok ? "" : " disabled") + "> <label for='ia-dren' style='width:auto'>Ligar à drenagem</label></div>");
sa.push("<div class='ia-msg' style='margin-top:2px'>" + (ya.ok ? ya.nBocas + " boca(s) de lobo da janela Drenagem pluvial: cada uma engole pela lâmina que chega e pela capacidade da galeria; a sobra segue na rua. Roda na página (não no processo paralelo)." : m(ya.motivo)) + "</div>");
sa.push("<h4>Executar</h4>");
sa.push(q.rodando ? "<button class='ia-bt' data-ia='cancelar'>Cancelar</button>" : "<button class='ia-bt pri' data-ia='simular'>Simular</button>");
sa.push("<button class='ia-bt' data-ia='csv'" + (q.resultado && q.resultado.ok ? "" : " disabled") + ">Baixar CSV</button><button class='ia-bt' data-ia='memorial'" + (q.resultado && q.resultado.ok ? "" : " disabled") + ">Memorial</button>");
sa.push("<div class='ia-barra'><i id='ia-prog' style='width:" + Math.round(q.prog * 100) + "%'></i></div>");
q.pend = E();
q.pend.forEach(function (za) { sa.push("<div class='ia-pend'>• " + m(za) + "</div>"); });
if (q.msg.length) sa.push("<div class='ia-msg' id='ia-msg'>" + m(q.msg.join("\n")) + "</div>");
va.innerHTML = sa.join(""); va.scrollTop = wa;
}
function N(sa) { return c().getElementById(sa); }
function O(sa) { q.msg = sa ? (Array.isArray(sa) ? sa : [sa]) : []; var ta = N("ia-msg"); if (ta) ta.textContent = q.msg.join("\n"); else M(); }
function P(sa, ta) {
var ua = ta.value;
if (sa === "sup") { q.supId = ua; q.resultado = null; q.quadros = []; T(); }
else if (sa === "final") { q.final = !!ta.checked; }
else if (sa === "ligarDren") { q.ligarDren = !!ta.checked; q.resultado = null; }
else if (sa === "chuvaModo") q.chuvaModo = ua;
else if (sa.indexOf("idf.") === 0) q.idf[sa.slice(4)] = ua;
else if (sa === "borda") q.bordas[ta.getAttribute("data-lado")] = ua;
else if (sa === "mat") { var va = ta.getAttribute("data-nm"), wa = ta.getAttribute("data-k"), xa = A(va.replace(/&amp;/g, "&")); xa[wa] = ua; if (wa === "n" || wa === "cn" || wa === "fonte") xa.auto = false; }
else if (sa === "grupoSolo") q.grupoSolo = ua;
else q[sa] = ua;
try { a.localStorage.setItem("orcapro:infagua:v1", JSON.stringify({ idf: q.idf, Tr: q.Tr, durMin: q.durMin, passoMin: q.passoMin, tFimMin: q.tFimMin, res: q.res, mat: q.mat, grupoSolo: q.grupoSolo, chuvaModo: q.chuvaModo, mmh: q.mmh, bordas: q.bordas })); } catch (ya) {}
M();
}
function Q() {
try { var sa = JSON.parse(a.localStorage.getItem("orcapro:infagua:v1") || "null"); if (sa) Object.keys(sa).forEach(function (ta) { q[ta] = sa[ta]; }); } catch (ta) {}
}
var R = [["3d", "Água em 3D"], ["agora", "Lâmina agora"], ["lamina", "Lâmina máxima"], ["vel", "Velocidade máxima"], ["risco", "Risco h·v"], ["hidro", "Hidrograma"]];
function S() {
var sa = N("ia-abas"); if (!sa) return;
sa.innerHTML = R.map(function (ta) { return "<button class='ia-bt" + (q.aba === ta[0] ? " on" : "") + "' data-ia='aba' data-a='" + ta[0] + "'>" + ta[1] + "</button>"; }).join("") +
"<span style='flex:1'></span><button class='ia-bt' data-ia='cena3d' title='Põe a água animada dentro da vista 3D do projeto, sobre o terreno, as plataformas e os taludes' " + (q.resultado && q.resultado.ok ? "" : "disabled") + ">Mostrar na cena 3D</button><button class='ia-bt' data-ia='fluxo'>Traços: " + (q.particulas === false ? "desligados" : "ligados") + "</button><button class='ia-bt' data-ia='exag'>Exagero: " + (q.exag || 1) + "×</button>";
}
function T() { if (q.viz && q.viz.destruir) q.viz.destruir(); q.viz = null; }
function U() {
if (q.viz || !q.grade) return q.viz;
var sa = a.InfAguaViz; if (!sa) return null;
var ta = N("ia-v3d"); if (!ta) return null;
var ua = sa.criar(ta, { exagero: q.exag || 1, particulas: q.particulas !== false, depurar: !!q.depurar });
if (!ua.ok) { ta.innerHTML = "<div class='ia-msg' style='padding:20px'>" + m(ua.motivo) + " As vistas em planta e o hidrograma continuam disponíveis.</div>"; return null; }
ua.definirGrade(q.grade); q.quadros.forEach(function (va) { ua.addQuadro(va); });
ua.aoQuadro = function (va) { if (q.tocando) W(va); };
q.viz = ua; ua.setTempo(q.tempoS); ua.iniciar(); return ua;
}
function V() { var sa = q.quadros; return sa.length ? sa[sa.length - 1].t : 0; }
function W(sa) {
var ta = V(); q.tempoS += sa * q.velX; if (q.tempoS >= ta) { q.tempoS = ta; if (!q.rodando) q.tocando = false; } X();
}
function X() {
if (q.viz) q.viz.setTempo(q.tempoS);
if (q.cena) q.cena.setTempo(q.tempoS);
var sa = V(), ta = N("ia-slider"), ua = N("ia-rel"), va = N("iac-slider"), wa = N("iac-rel");
if (va) { va.max = sa; va.value = q.tempoS; }
if (wa) wa.textContent = "t = " + l(q.tempoS / 60, 1) + " min de " + l(sa / 60, 0); if (ta) { ta.max = sa; ta.value = q.tempoS; }
if (ua) ua.textContent = "t = " + l(q.tempoS / 60, 1) + " min de " + l(sa / 60, 0);
if (q.aba === "agora" || q.aba === "hidro") { if (q._ultDesenho !== Math.round(q.tempoS / 10)) { q._ultDesenho = Math.round(q.tempoS / 10); _(); } }
}
function Y() {
var sa = N("ia-tempo"); if (!sa) return;
sa.innerHTML = "<button class='ia-bt' data-ia='play'>" + (q.tocando ? "Pausar" : "Reproduzir") + "</button><button class='ia-bt' data-ia='inicio'>|&lt;</button>" +
"<select data-iac='velX'>" + [[60, "1 min/s"], [300, "5 min/s"], [600, "10 min/s"], [1800, "30 min/s"]].map(function (ta) { return "<option value='" + ta[0] + "'" + (Number(q.velX) === ta[0] ? " selected" : "") + ">" + ta[1] + "</option>"; }).join("") + "</select>" +
"<input type='range' id='ia-slider' data-iat='t' min='0' max='" + V() + "' step='1' value='" + q.tempoS + "'><span class='ia-rel' id='ia-rel'></span>";
X();
}
function Z() {
var sa = q.quadros, ta = q.tempoS, ua = 0; while (ua < sa.length - 1 && sa[ua + 1].t <= ta) ua++;
var va = sa[ua]; if (!va) return null; var wa = new Float32Array(va.h.length); for (var xa = 0; xa < wa.length; xa++) wa[xa] = va.h[xa] / 2000; return wa;
}
function _() {
var sa = N("ia-cv2"), ta = N("ia-v3d"), ua = N("ia-vleg"), va = N("ia-rot"), wa = a.InfAguaViz; if (!sa) return;
var xa = q.resultado, ya = q.grade;
ta.style.display = q.aba === "3d" ? "block" : "none"; sa.style.display = q.aba === "3d" ? "none" : "block";
var za = [];
if (q.aba === "3d") {
if (ya && !q.viz) U();
if (q.viz) { q.viz.opcoes.particulas = q.particulas !== false; q.viz.opcoes.exagero = q.exag || 1; }
za.push("<div class='ia-leg'><b>Profundidade da água</b><div class='ia-rampa' style='background:linear-gradient(90deg,rgb(115,189,219),rgb(8,51,102))'></div><div class='ia-rampa-n'><span>raso</span><span>fundo</span></div><small>Traços e ondulação seguem a velocidade. Velocidade dos traços ampliada " + (q.viz ? q.viz.opcoes.fluxoVisual : 6) + "× (efeito visual).</small></div>");
va.textContent = ya ? "Arraste: girar · Shift ou botão direito: mover · roda: aproximar" : "Rode a simulação para ver a água";
} else if (q.aba === "hidro") {
va.textContent = ""; $(sa);
za.push("<div class='ia-leg'><b>Hidrograma na(s) saída(s)</b><small>Azul: chuva (mm/h). Linha: vazão que sai pelas bordas livres (m³/s)." + (xa && xa.ok ? " Pico " + l(xa.resumo.picoQ, 3) + " m³/s aos " + l(xa.resumo.tPicoS / 60, 1) + " min." : "") + "</small></div>");
} else if (ya && wa) {
var Aa = null, Ba = null, Ca = "lamina", Da = "m", Ea = "", Fa = 2, Ga = null;
if (q.aba === "agora") { Ba = Z(); Ea = "Lâmina de água agora"; Ga = xa && xa.ok ? Math.max(xa.resumo.hMax, 0.05) : null; }
else if (xa && xa.ok) {
if (q.aba === "lamina") { Ba = xa.hmax; Ea = "Lâmina máxima"; }
else if (q.aba === "vel") { Ba = xa.vmax; Ca = "velocidade"; Da = "m/s"; Ea = "Velocidade máxima"; }
else { Ba = xa.rmax; Ca = "risco"; Da = "m²/s"; Ea = "Risco h·v (lâmina × velocidade) máximo"; if (xa.cmax && a.InfAguaTabelas) Aa = xa.cmax; }
}
if (Ba) {
var Ha = wa.mapa(sa, ya, Ba, { rampa: Ca, max: Ga, classes: Aa, limiar: Ca === "lamina" ? 0.005 : (Ca === "velocidade" ? 0.01 : 0.002) });
if (Aa) { var Ia = a.InfAguaTabelas; za.push(wa.legendaClassesHtml(Ia.risco, xa.resumo.areaClasse, Ia.riscoFonte)); }
else za.push(wa.legendaHtml(Ha, Ea, Da + (q.aba === "agora" ? " · em t = " + l(q.tempoS / 60, 1) + " min" : "") + (Ca === "velocidade" ? " — onde a lâmina passou de 1 cm" : ""), Fa));
va.textContent = "";
} else { var Ja = sa.getContext("2d"); sa.width = sa.clientWidth; sa.height = sa.clientHeight; Ja.fillStyle = "#e8f0f5"; Ja.fillRect(0, 0, sa.width, sa.height); Ja.fillStyle = "#3b556a"; Ja.font = "14px sans-serif"; Ja.fillText(xa ? "Sem dados." : "Rode a simulação para ver este mapa.", 20, 30); va.textContent = ""; }
}
ua.innerHTML = za.join(""); ua.style.display = za.length ? "block" : "none";
va.style.display = va.textContent ? "block" : "none";
}
function $(sa) {
var ta = q.resultado, ua = sa.getContext("2d"), va = sa.clientWidth, wa = sa.clientHeight, xa = Math.min(a.devicePixelRatio || 1, 2);
sa.width = Math.round(va * xa); sa.height = Math.round(wa * xa); ua.scale(xa, xa); ua.fillStyle = "#fbfdfe"; ua.fillRect(0, 0, va, wa);
ua.font = "12px sans-serif"; ua.fillStyle = "#3b556a";
if (!ta || !ta.ok) { ua.fillText("Rode a simulação para ver o hidrograma.", 20, 30); return; }
aa(ua, 50, 20, va - 80, wa - 60, ta.hidrograma, ta.resumo.tS, true, q.tempoS);
}
function aa(sa, ta, ua, va, wa, xa, ya, za, Aa) {
var Ba = 0, Ca = 0; xa.forEach(function (Ja) { if (Ja[1] > Ba) Ba = Ja[1]; if (Ja[2] > Ca) Ca = Ja[2]; }); if (!(Ba > 0)) Ba = 1; if (!(Ca > 0)) Ca = 1;
sa.strokeStyle = "#9fb7c6"; sa.lineWidth = 1; sa.strokeRect(ta, ua, va, wa);
function Da(Ja) { return ta + Ja / ya * va; }
sa.fillStyle = "rgba(60,130,200,.45)";
for (var Ea = 1; Ea < xa.length; Ea++) { var Fa = xa[Ea - 1][0], Ga = xa[Ea][0], Ha = xa[Ea][2] / Ca * wa * 0.4; sa.fillRect(Da(Fa), ua, Math.max(1, Da(Ga) - Da(Fa)), Ha); }
sa.strokeStyle = "#0b3a66"; sa.lineWidth = 2; sa.beginPath();
xa.forEach(function (Ja, Ka) { var La = Da(Ja[0]), Ma = ua + wa - Ja[1] / (Ba * 1.1) * wa; if (Ka) sa.lineTo(La, Ma); else sa.moveTo(La, Ma); }); sa.stroke();
if (Aa != null) { sa.strokeStyle = "#d9534f"; sa.lineWidth = 1; sa.beginPath(); sa.moveTo(Da(Aa), ua); sa.lineTo(Da(Aa), ua + wa); sa.stroke(); }
if (za) {
sa.fillStyle = "#3b556a"; sa.font = "11px sans-serif";
for (var Ia = 0; Ia <= 4; Ia++) { sa.fillText(l(Ba * 1.1 * Ia / 4, 3), 4, ua + wa - Ia / 4 * wa + 4); sa.fillText(l(ya / 60 * Ia / 4, 0), ta + Ia / 4 * va - 6, ua + wa + 14); }
sa.fillText("m³/s", 4, ua - 6); sa.fillText("min", ta + va - 22, ua + wa + 28);
}
}
function ba() {
var sa = N("ia-res"); if (!sa) return; var ta = q.resultado;
if (!ta) { sa.innerHTML = "<div class='ia-msg'>Preencha os dados e clique em Simular.</div>"; return; }
if (!ta.ok) { sa.innerHTML = "<div class='ia-msg'>" + m(ta.erro || "Falhou.") + "</div>"; return; }
var ua = ta.resumo, va = ua.balanco;
sa.innerHTML = "<table><tr><td>Chuva</td><td>" + l(va.chuva, 0) + " m³ (" + l(ua.chuvaMm, 1) + " mm)</td><td>Pico na saída</td><td>" + l(ua.picoQ, 3) + " m³/s aos " + l(ua.tPicoS / 60, 1) + " min</td></tr>" +
"<tr><td>Infiltrado</td><td>" + l(va.infiltrado, 0) + " m³ (" + l(va.chuva > 0 ? va.infiltrado / va.chuva * 100 : 0, 0) + " %)</td><td>Lâmina máxima</td><td>" + l(ua.hMax, 2) + " m</td></tr>" +
"<tr><td>Saiu pelas bordas</td><td>" + l(va.saida, 0) + " m³</td><td>Velocidade máxima</td><td>" + l(ua.vMax, 2) + " m/s</td></tr>" +
"<tr><td>Nos sumidouros</td><td>" + l(va.sumidouros, 0) + " m³</td><td>Risco h·v máximo</td><td>" + l(ua.hvMax, 2) + " m²/s</td></tr>" +
"<tr><td>Ainda na superfície</td><td>" + l(va.armazenado, 0) + " m³</td><td>Erro do balanço de massa</td><td>" + l(va.erroRel * 100, 4) + " %</td></tr>" +
(q.drenResumo ? "<tr><td>Rede: captado</td><td>" + l(q.drenResumo.capturado, 0) + " m³</td><td title='indicador, não é volume: por passo, o menor entre a demanda da boca e a água na célula dela, menos o captado; a água empocada é contada de novo a cada passo'>Excedente estimado na rua (indicador)</td><td>" + l(q.drenResumo.devolvidoARua, 0) + " m³ · " + q.drenResumo.trechosSobrecarregados.length + " trecho(s) sobrecarregado(s)</td></tr>" : "") + "</table><canvas id='ia-hg'></canvas>";
var wa = N("ia-hg"); if (wa) { var xa = 1; wa.width = 340; wa.height = 90; var ya = wa.getContext("2d"); ya.fillStyle = "#fff"; ya.fillRect(0, 0, 340, 90); aa(ya, 6, 6, 328, 78, ta.hidrograma, ua.tS, false, null); }
}
function ca() {
if (q.rodando) return false;
var sa = E(), ta = F(sa);
if (ta.length) { O(["Não dá para simular ainda:"].concat(ta.slice(0, 6))); return false; }
var ua = I(); if (!ua || ua.erro) { O(ua && ua.erro ? ua.erro : "Não foi possível montar a grade."); return false; }
T(); q.quadros = []; q.resultado = null; q.tempoS = 0; q.tocando = false; q.prog = 0; q.rodando = true; q.grade = { x0: ua.grade.x0, z0: ua.grade.z0, dx: ua.grade.dx, nx: ua.grade.nx, nz: ua.grade.nz, zb: ua.grade.zb, ativo: ua.grade.ativo };
q.cfgUsada = ua; q.t0 = Date.now(); q.msg = [ua.grade.nAtivas + " células ativas de " + ua.grade.dx.toFixed(2).replace(".", ",") + " m; simulando " + l(ua.cfg.tFim / 60, 0) + " min…"].concat(ua.grade.avisos || []);
M(); Y(); _();
var va = a.InfAguaWorker;
q.job = va.rodar(ua.cfg, { quadros: 90, naPagina: ua.dren ? "a captação da drenagem roda na página" : "" }, {
onQuadro: function (wa, xa, ya) { q.quadros.push(ya); if (q.viz) q.viz.addQuadro(ya); else if (q.aba === "3d" && q.grade) U(); if (q.seguir !== false) { q.tempoS = xa; } X(); },
onProgresso: function (wa, xa) { q.prog = wa / xa; var ya = N("ia-prog"); if (ya) ya.style.width = Math.round(q.prog * 100) + "%"; },
onFim: function (wa) {
q.rodando = false; q.job = null; q.prog = 1; q.resultado = wa; q.drenResumo = (ua.dren && wa.ok) ? a.InfDrenAcopla.resumo(ua.dren) : null;
if (wa.ok) { q.msg = ["Pronto em " + l(wa.ms / 1000, 1) + " s (" + (wa.modo === "worker" ? "processo paralelo" : "na página") + ")."].concat(wa.avisos || []); if (q.quadros.length) { q.tempoS = 0; } }
else q.msg = [wa.erro || "Falhou."].concat(wa.pendencias || []);
M(); Y(); ba(); _();
}
});
return true;
}
function da() { if (q.job && q.job.cancelar) q.job.cancelar(); q.job = null; q.rodando = false; O("Simulação cancelada."); M(); }
function ea(sa, ta, ua) {
try { var va = new a.Blob([ta], { type: ua || "text/csv;charset=utf-8" }), wa = c().createElement("a"); wa.href = a.URL.createObjectURL(va); wa.download = sa; c().body.appendChild(wa); wa.click(); a.setTimeout(function () { try { c().body.removeChild(wa); a.URL.revokeObjectURL(wa.href); } catch (xa) {} }, 500); return true; } catch (xa) { return false; }
}
function fa() {
var sa = q.resultado; if (!sa || !sa.ok) return null;
var ta = ["tempo_min;vazao_saida_m3_s;intensidade_mm_h"];
sa.hidrograma.forEach(function (ua) { ta.push([ua[0] / 60, ua[1], ua[2]].map(function (va) { return (Math.round(va * 1e5) / 1e5).toString().replace(".", ","); }).join(";")); });
return ta.join("\r\n");
}
function ga() {
var sa = q.cfgUsada, ta = q.resultado, ua = o(); if (!sa || !ta || !ta.ok) return null;
return { superficie: sa.entrada.nome, final: sa.entrada.final, grade: { dx: sa.grade.dx, nx: sa.grade.nx, nz: sa.grade.nz, ativas: sa.grade.nAtivas }, chuva: { modo: q.chuvaModo, idf: q.idf, Tr: q.Tr, durMin: q.durMin, passoMin: q.passoMin, mmh: q.mmh, totalMm: sa.chuva.totalMm, picoMmh: sa.chuva.picoMmh },
materiais: sa.cfg.materiais.map(function (va) { var wa = A(va.nome); return { nome: va.nome, n: va.n, metodo: va.metodo, cn: va.cn, lambda: va.lambda, f0: va.f0, fc: va.fc, k: va.k, fonte: wa.fonte }; }),
bordas: q.bordas, sumidouros: q.sumi, drenagem: q.drenResumo || null, tFimMin: sa.cfg.tFim / 60, resumo: ta.resumo, avisos: (sa.grade.avisos || []).concat(ta.avisos || []), obra: ua && ua.obra ? ua.obra : null };
}
function ha(sa, ta) {
if (sa === "fechar") qa();
else if (sa === "simular") ca();
else if (sa === "cancelar") da();
else if (sa === "aba") { q.aba = ta.getAttribute("data-a"); S(); _(); }
else if (sa === "play") { if (!q.quadros.length) return; if (q.tempoS >= V() - 1e-6 && !q.rodando) q.tempoS = 0; q.tocando = !q.tocando; q.seguir = false; Y(); if (q.aba !== "3d" && q.tocando) ia(); }
else if (sa === "inicio") { q.tempoS = 0; X(); }
else if (sa === "fluxo") { q.particulas = q.particulas === false; S(); _(); }
else if (sa === "exag") { var ua = [1, 2, 3, 5]; q.exag = ua[(ua.indexOf(q.exag || 1) + 1) % ua.length]; S(); _(); }
else if (sa === "cena3d") { if (q.cena) pa(); else oa(); }
else if (sa === "csv") { var va = fa(); if (va) { ea("hidrograma-chuva.csv", va); p("Hidrograma baixado."); } }
else if (sa === "memorial") { var wa = a.InfAguaMemorial, xa = ga(); if (wa && xa) { var ya = wa.gerar(xa, {}); if (ya.ok) { try { var za = a.open("", "_blank"); if (za) { za.document.write(ya.html); za.document.close(); } else ea("memorial-chuva.html", ya.html, "text/html;charset=utf-8"); } catch (Da) { ea("memorial-chuva.html", ya.html, "text/html;charset=utf-8"); } } } }
else if (sa === "sumi-add") {
var Aa = n(N("ia-sx").value), Ba = n(N("ia-sz").value), Ca = n(N("ia-sq").value) / 1000;
if (isFinite(Aa) && isFinite(Ba) && Ca > 0) { q.sumi.push({ x: Aa, z: Ba, qmax: Ca }); M(); } else O("Informe x, z e a vazão máxima em L/s.");
}
else if (sa === "sumi-del") { q.sumi.splice(Number(ta.getAttribute("data-i")), 1); M(); }
}
function ia() {
var sa = Date.now();
(function ta() { if (!q.tocando || q.aba === "3d") return; var ua = Date.now(); W((ua - sa) / 1000); sa = ua; Y(); if (q.tocando) a.setTimeout(ta, 120); })();
}
function ja() { if (!q.aberto) return; K(); M(); S(); Y(); ba(); _(); }
function ka() {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch (sa) {} return true; }
if (!c() || !e()) return false;
Q(); q.aberto = true; K(); N("inf-agua").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(N("inf-agua"), { tipo: "inf-agua", aoFechar: qa, aoRedimensionar: _ }); } catch (sa) {}
ja(); a.setTimeout(ja, 60); return true;
}
function la() {
var sa = c(), ta = sa.getElementById("inf-agua-cena");
if (!ta) {
ta = sa.createElement("div"); ta.id = "inf-agua-cena"; sa.body.appendChild(ta);
ta.addEventListener("click", function (ua) { var va = ua.target; while (va && va !== ta && !(va.getAttribute && va.getAttribute("data-iac3"))) va = va.parentNode; if (va && va !== ta) na(va.getAttribute("data-iac3")); });
ta.addEventListener("input", function (ua) { var va = ua.target; if (va && va.getAttribute && va.getAttribute("data-iac3") === "t") { q.tempoS = Number(va.value); q.tocando = false; X(); ma(); } });
ta.addEventListener("change", function (ua) { var va = ua.target; if (va && va.getAttribute && va.getAttribute("data-iac3") === "vel") { q.velX = Number(va.value); } });
}
return ta;
}
function ma() {
var sa = la(), ta = c().activeElement, ua = ta && ta.getAttribute && ta.getAttribute("data-iac3") === "t";
sa.innerHTML = "<span class='ia-tit'>Água na cena 3D</span><button class='pri' data-iac3='play'>" + (q.tocando ? "Pausar" : "Reproduzir") + "</button><button data-iac3='inicio' title='Voltar ao começo'>|&lt;</button>" +
"<select data-iac3='vel'>" + [[60, "1 min/s"], [300, "5 min/s"], [600, "10 min/s"], [1800, "30 min/s"]].map(function (wa) { return "<option value='" + wa[0] + "'" + (Number(q.velX) === wa[0] ? " selected" : "") + ">" + wa[1] + "</option>"; }).join("") + "</select>" +
"<input type='range' id='iac-slider' data-iac3='t' min='0' max='" + V() + "' step='1' value='" + q.tempoS + "'><span class='ia-rel' id='iac-rel'></span>" +
"<button data-iac3='tracos'>Traços: " + (q.particulas === false ? "desligados" : "ligados") + "</button><button data-iac3='janela'>Voltar à janela</button><button data-iac3='desligar'>Desligar</button>";
X(); if (ua) { var va = N("iac-slider"); if (va) va.focus(); }
}
function na(sa) {
if (sa === "play") { if (q.tempoS >= V() - 1e-6) q.tempoS = 0; q.tocando = !q.tocando; q.seguir = false; ma(); }
else if (sa === "inicio") { q.tempoS = 0; X(); }
else if (sa === "tracos") { q.particulas = q.particulas === false; if (q.cena) q.cena.setParticulas(q.particulas !== false); ma(); }
else if (sa === "janela") { var ta = q.cena; pa(true); if (ta) { var ua = N("inf-agua"); if (ua) ua.style.display = "flex"; q.aberto = true; ja(); if (q.viz) q.viz.iniciar(); } }
else if (sa === "desligar") pa();
}
function oa() { if (a.InfJanela) a.InfJanela.voltar(b);
var sa = a.InfAguaCena, ta = h(), ua = ta && ta.cenaApresentacao ? ta.cenaApresentacao() : null;
if (!sa) { O("O módulo da água na cena não carregou."); return false; }
if (!ua) { O("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
if (!q.resultado || !q.resultado.ok || !q.grade || !q.quadros.length) { O("Rode a simulação antes de mostrar a água na cena."); return false; }
var va = sa.ligar(ua, q.grade, q.quadros, { tempo: q.tempoS, particulas: q.particulas !== false });
if (!va.ok) { O(va.motivo); return false; }
q.cena = va; va.aoQuadro = function (xa) { if (q.tocando) W(xa); };
try { if (ta.desenharSempre) ta.desenharSempre(true); } catch (xa) {}
if (q.viz) q.viz.parar();
var wa = N("inf-agua"); if (wa) wa.style.display = "none";
ma(); la().style.display = "flex"; return true;
}
function pa(sa) {
var ta = c().getElementById("inf-agua-cena"); if (ta) ta.style.display = "none";
if (q.cena) { try { q.cena.destruir(); } catch (va) {} q.cena = null; try { var ua = h(); if (ua && ua.desenharSempre) ua.desenharSempre(false); } catch (va) {} }
q.tocando = false; if (!sa) q.aberto = false;
}
function qa() { if (a.InfJanela) a.InfJanela.voltar(b); pa(); q.aberto = false; q.tocando = false; if (q.viz) q.viz.parar(); var sa = N("inf-agua"); if (sa) sa.style.display = "none"; }
var ra = {
ativo: i, abrir: ka, fechar: qa, cena3d: function (sa) { return sa === false ? (pa(), true) : oa(); }, atualizar: ja, simular: ca, _U: q, _linha: A, _montarCfg: I, _nomesMateriais: z, _drenStatus: H, _pendencias: E, _csv: fa, _dadosMemorial: ga,
aba: function (sa) { q.aba = sa; S(); _(); }, tempo: function (sa) { q.tempoS = sa; q.tocando = false; q.seguir = false; X(); _(); },
configurar: function (sa) { Object.keys(sa || {}).forEach(function (ta) { if (ta === "idf") Object.keys(sa.idf).forEach(function (ua) { q.idf[ua] = sa.idf[ua]; }); else if (ta === "mat") Object.keys(sa.mat).forEach(function (ua) { A(ua); Object.keys(sa.mat[ua]).forEach(function (va) { q.mat[ua][va] = sa.mat[ua][va]; }); }); else if (ta === "bordas") Object.keys(sa.bordas).forEach(function (ua) { q.bordas[ua] = sa.bordas[ua]; }); else q[ta] = sa[ta]; }); ja(); },
registrar: function (sa) {
var ta = a.BimRibbon;
if (!i() || !ta || !e() || !sa) return false;
ta.acrescentar("massa-terreno", "Massa e terreno", "Água", [
{ id: "inf-agua-abrir", rotulo: "Simular\nchuva", icone: "planta", grande: true, dica: "Chuva de projeto (equação IDF informada com a fonte) sobre a superfície do terreno: a água escoa pela física de águas rasas (esquema inercial local, Manning por material, infiltração SCS-CN ou Horton), com lâmina, velocidade, risco h·v, hidrograma e a água correndo no 3D. Os valores de n e CN são informados por você, com a fonte." }
], "anotar");
sa["inf-agua-abrir"] = function () { ka(); return true; };
return true;
}
};
a.InfAguaUI = ra;
if (typeof module !== "undefined" && module.exports) module.exports = ra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
