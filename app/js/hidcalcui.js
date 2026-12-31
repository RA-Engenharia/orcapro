/*RA:192c26309881d116a7c0eda35a004de4:fbde375d7be851119c9233ae4478ff05*/
(function (a) {
"use strict";
var b = typeof document !== "undefined" ? document : null;
function c() { return a.BIM; }
function d(Ad) { return String(Ad == null ? "" : Ad).replace(/[&<>"']/g, function (Bd) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[Bd]; }); }
function e(Ad) { return Array.isArray(Ad) ? Ad : []; }
function f(Ad, Bd) { var Cd = parseFloat(String(Ad).replace(",", ".")); return Ad !== null && Ad !== "" && isFinite(Cd) ? Cd : Bd; }
function g(Ad, Bd) {
if (Ad == null || !isFinite(Ad)) return "—";
var Cd = a.Util; if (Cd && Cd.fmtNum) return Cd.fmtNum(Ad, Bd == null ? 2 : Bd);
var Dd = Math.pow(10, Bd == null ? 2 : Bd); return String(Math.round(Ad * Dd) / Dd).replace(".", ",");
}
function h(Ad, Bd) { try { if (a.UI && UI.toast) UI.toast(Ad, Bd || "info"); } catch (Cd) {} }
function i(Ad) { Ad = String(Ad == null ? "" : Ad).replace(/_/g, " "); return Ad.charAt(0).toUpperCase() + Ad.slice(1); }
function j(Ad) { return a[Ad] || null; }
var k = { pavimentos: 1, area_m2: 100, dormitorios: 3, unidades: 1, funcionarios: 10, trabalhadores: 10, trabalhadores_turno: 10, alunos: 50, leitos: 10, hospedados: 10, hospedes: 10, refeicoes: 50, lugares: 50, vagas: 10 };
var l = k.unidades;
var m = { area_m2: "Área construída (m²)", dormitorios: "Dormitórios", unidades: "Unidades", funcionarios: "Funcionários", trabalhadores: "Trabalhadores", trabalhadores_turno: "Trabalhadores por turno",
alunos: "Alunos", leitos: "Leitos", hospedados: "Hospedados", hospedes: "Hóspedes", refeicoes: "Refeições por dia", lugares: "Lugares", vagas: "Vagas" };
var n = 3, o = 40;
var p = "orcapro:hid:entrada";
var q = { ok: "#2e9e5b", aviso: "#e0a100", falha: "#d33a2c" };
var r = { bacia: "hid-bacia-caixa-acoplada", lavatorio: "hid-lavatorio-coluna", chuveiro: "hid-chuveiro", pia: "hid-pia-cozinha", tanque: "hid-tanque-lavar", mictorio: "hid-mictorio" };
var s = { "ra-caixa-dagua": 1, "hid-caixa-dagua": 1, "hid-reservatorio-tanque": 1 };
var t = {
uso: null, valores: {}, populacao: "",
alim: { tipo: null, nivelAgua: "", nivelAguaMax: "", pressao_kpa: "", ponto: "", conector: "" },
rec: { ligado: false, nivelSuccao: "", nivelChegada: "", cotaBomba: "", trechosSuccao: "", trechosRecalque: "" },
opcAF: { tempoBacia: "", tempoMictorio: "", maquinaAquecimento: false },
rota: { sel: null, dest: {}, piso: "", params: {}, terreo: false, atravessarViga: false, res: null, opsNaProposta: null, aplicada: null, previaI: null, previa: null, sug: false, idsAplicados: [], avisosInclinacao: null },
aq: { ligado: false, tipo: "passagem", energia: "gas", aquecedor: "", coletor: "", tempoRecuperacao: "", volume: "", perda: "", limitador: true, limitadorConfirmado: false, isolamento: false },
ap: { ligado: false, cidade: "", situacao: "cobertura", intensidade: "", fonteIntensidade: "", areaCobertura: "" },
inc: { ligado: false, ocupacao: "", area: "", altura: "", carga: "", construidaAte2005: false, nivelMax: "", extintorCap: "", ch: { risco: "", metodo: "calculo", k: "", peDireito: "", defletor: "", obstrucoes: "", areaSistema: "" }, d2: {}, confirmacoes: [], cfItem: "", cfJust: "", cfResp: "" },
tr: { ligado: false, tipo: "fossa", padrao: "", tMedia: "", tMesFrio: "", limpezaAnos: "", ensaios: "", percMedia: "", camadas: "", lencol: "", vazao: "", ox: "", oy: "", oz: "" },
ind: { ligado: false, fluido: "ar", estado: "saturado", temperatura: "", pressao: "", material: "aco_carbono", servico: "" },
tpl: { id: "", antes: null, mudancas: [], decisoes: [], nome: "", avisos: [] }, clima: null, hidTemplate: null,
destinosAP: {},
resultado: null, opsNoCalculo: null, modeloNoCalculo: null, msg: null, memorialHtml: null, memorial: null,
lib: { fab: "", fam: "", busca: "" }, _raiz: null, _indice: null,
vivo: null, vivoPontas: {}, auto: true, ui: { det: {} }, _autoChave: null, _autoQuieto: 0, _autoTimer: null, _autoOcupado: false, _autoUltimo: 0, _pintouPressao: false
};
var u = "orcapro:hid:auto";
function v() { try { t.auto = a.localStorage.getItem(u) !== "0"; } catch (Ad) {} }
function w() { try { a.localStorage.setItem(u, t.auto ? "1" : "0"); } catch (Ad) {} }
var x = p + ":desde";
var y = ["alim", "rec", "aq", "ap", "inc", "tr", "ind", "opcAF"];
function z() { var Ad = { uso: t.uso, valores: t.valores, populacao: t.populacao }; y.forEach(function (Bd) { Ad[Bd] = t[Bd]; }); return Ad; }
var A = JSON.stringify(z()), B = JSON.stringify(t.rota), C = JSON.stringify(t.tpl);
var D = null;
function E() { var Ad = a.Gestao; return String((Ad && Ad._bimSel) || "geral"); }
function F(Ad) { return p + ":" + Ad; }
function G() {
var Ad = null;
try { Ad = a.localStorage.getItem(x); if (!Ad) { Ad = new Date().toISOString(); a.localStorage.setItem(x, Ad); } } catch (Bd) {}
return Ad;
}
function H(Ad) {
if (Ad === "geral") return true;
var Bd = null, Cd = G();
try { Bd = a.Store && a.Auth ? Store.obter(Auth.empresaId(), "obras", Ad) : null; } catch (Dd) { Bd = null; }
return !Bd || !Bd.criadoEm || !Cd || String(Bd.criadoEm) < String(Cd);
}
function I() { try { a.localStorage.setItem(F(D || E()), JSON.stringify(z())); } catch (Ad) {} }
function J(Ad) {
try {
var Bd = a.localStorage.getItem(F(Ad)); if (!Bd && H(Ad)) Bd = a.localStorage.getItem(p);
var Cd = JSON.parse(Bd || "null"); if (!Cd) return;
if (Cd.uso) t.uso = Cd.uso; if (Cd.valores) t.valores = Cd.valores; if (Cd.populacao != null) t.populacao = Cd.populacao;
y.forEach(function (Dd) { if (Cd[Dd]) Object.keys(Cd[Dd]).forEach(function (Ed) { t[Dd][Ed] = Cd[Dd][Ed]; }); });
} catch (Dd) {}
}
function K() {
var Ad = JSON.parse(A); Object.keys(Ad).forEach(function (Bd) { t[Bd] = Ad[Bd]; });
t.rota = JSON.parse(B); t.tpl = JSON.parse(C); t.clima = null; t.hidTemplate = null; t.destinosAP = {};
t.resultado = null; t.conf = null; t.opsNoCalculo = null; t.chave = null; t.modeloNoCalculo = null; t.vivo = null; t.vivoPontas = {};
t.memorialHtml = null; t.memorial = null; t.msg = null; t.afConfirmado = null; t.dnAceito = null; t._autoFeito = null;
if (a.BimInstUI && a.BimInstUI._corVerif) a.BimInstUI._corVerif = null;
}
function L() {
var Ad = E(), Bd = D === null;
if (Ad === D) return;
if (!Bd) K();
D = Ad; J(Ad);
if (Bd) v();
}
function M() {
var Ad = c(); if (!Ad || !Ad.editarEstado) return null;
var Bd = Ad.editarEstado(); if (!Bd || !Bd.estado) return null;
return { estado: Bd.estado, ops: Bd.ops, avaliarFam: function (Cd, Dd, Ed) { return Ad.familiaAvaliar(Cd, Dd, Ed); } };
}
function N() {
var Ad = [];
try {
var Bd = a.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : null;
e(Bd).forEach(function (Cd) { if (Cd && isFinite(Cd.elevacao) && !/terreno|funda|sondag|cobertura|telhado/i.test(Cd.nome || "")) Ad.push({ nome: Cd.nome || "Nível", cota: Cd.elevacao }); });
} catch (Cd) {}
return Ad;
}
function O() {
var Ad = j("HidNormas"), Bd = {}, Cd = [];
if (!Ad) return Cd;
["programa.consumo_per_capita", "programa.populacao", "programa.aparelhos_minimos"].forEach(function (Dd) {
try { e(Ad.linhas(Dd)).forEach(function (Ed) { if (Ed.uso && Ed.uso !== "*" && !Bd[Ed.uso]) { Bd[Ed.uso] = 1; Cd.push(Ed.uso); } }); } catch (Ed) {}
});
return Cd;
}
function P(Ad) {
var Bd = j("HidNormas"), Cd = {}, Dd = [];
if (!Bd || !Ad) return Dd;
["programa.populacao", "programa.consumo_per_capita", "programa.aparelhos_minimos"].forEach(function (Ed) {
try { e(Bd.linhas(Ed, { uso: Ad })).forEach(function (Fd) { var Gd = Fd.base; if (Gd && Gd !== "pessoa" && Gd !== "populacao" && !Cd[Gd]) { Cd[Gd] = 1; Dd.push(Gd); } }); } catch (Fd) {}
});
return Dd;
}
function Q(Ad) { return m[Ad] || i(String(Ad).replace(/\./g, " – ")); }
function R(Ad) { if (t.valores[Ad] != null && t.valores[Ad] !== "") return t.valores[Ad]; return k[Ad] != null ? k[Ad] : l; }
function S(Ad) {
var Bd = [];
if (!Ad) return Bd;
e(Ad.estado.familias).forEach(function (Cd) { if (s[Cd.famId]) Bd.push({ id: Cd.id, famId: Cd.famId, conector: Cd.id + ":saida" }); });
return Bd;
}
var T = 0.02;
function U(Ad, Bd) {
if (Bd == null || !Ad || typeof Ad.avaliarFam !== "function") return null;
var Cd = [], Dd = false;
e(Ad.estado && Ad.estado.familias).forEach(function (Ed) {
if (!Ed || !s[Ed.famId]) return;
var Fd = null, Gd, Hd; try { Fd = Ad.avaliarFam(Ed.famId, Ed.tipoId, Ed.inst); } catch (Id) { Fd = null; }
Gd = Fd && Fd.valores ? f(Fd.valores.Altura, null) : null; Hd = f(Ed.inst && Ed.inst.y != null ? Ed.inst.y : Ed.y, null);
if (Gd == null || Hd == null) { Dd = true; return; }
if (Bd >= Hd - T && Bd <= Hd + Gd + T) Dd = true;
Cd.push({ id: Ed.id, y0: Hd, y1: Hd + Gd, dist: Bd < Hd ? Hd - Bd : Bd - Hd - Gd });
});
if (Dd || !Cd.length) return null;
return Cd.sort(function (Ed, Fd) { return Ed.dist - Fd.dist; })[0];
}
function V(Ad, Bd, Cd) { return "nível d'água " + Ad + " informado (" + g(Bd, 2) + " m) fora da caixa d'água do modelo (de " + g(Cd.y0, 2) + " a " + g(Cd.y1, 2) + " m)"; }
function W(Ad) {
var Bd = [], Cd = j("BimInst");
if (!Ad || !Cd) return Bd;
try {
var Dd = Ad.estado, Ed = j("HidKit"); if (Ed) { try { var Fd = c(); Dd = Ed.paraCalculo(Ad.estado, Fd && Fd.editarOps ? Fd.editarOps() : []); } catch (Id) { Dd = Ad.estado; } }
var Gd = Cd.rede(Dd, Ad.avaliarFam), Hd = {};
Gd.trechos.forEach(function (Id) { Hd[Id.id] = Id.sistema; });
Gd.pontasLivres.forEach(function (Id) { if (Hd[Id.trecho] === "agua_fria") Bd.push({ rot: "trecho " + Id.trecho + " (" + g(Id.x, 2) + "; " + g(Id.y, 2) + "; " + g(Id.z, 2) + ")", ponto: { x: Id.x, y: Id.y, z: Id.z } }); });
e(Gd.continuacoes).forEach(function (Id) { if (Hd[Id.trecho] === "agua_fria") Bd.push({ rot: "espera " + Id.trecho + " (" + g(Id.x, 2) + "; " + g(Id.y, 2) + "; " + g(Id.z, 2) + ")", ponto: { x: Id.x, y: Id.y, z: Id.z } }); });
} catch (Id) {}
return Bd;
}
function X() {
L();
var Ad = O();
if (!t.uso || Ad.indexOf(t.uso) < 0) t.uso = Ad.indexOf("residencial_unifamiliar") >= 0 ? "residencial_unifamiliar" : (Ad[0] || null);
if (t.valores.pavimentos == null || t.valores.pavimentos === "") { var Bd = N().length; t.valores.pavimentos = Bd > 0 ? Bd : k.pavimentos; }
}
function Y(Ad) {
X();
if (t.alim.tipoAuto === undefined && t.alim.tipo === "rede_publica" && S(Ad).length) { t.alim.tipoAuto = true; t.alim.avisoMigracao = "Origem da água: estava \"rede pública\" (gravada antes da caixa d'água entrar no modelo); com a caixa no modelo passou a ser o reservatório. Se a água vem mesmo direto da rede, escolha \"Rede pública\" no painel."; }
if (!t.alim.tipo || t.alim.tipoAuto) { t.alim.tipo = S(Ad).length ? "reservatorio" : "rede_publica"; t.alim.tipoAuto = true; }
pc();
}
function Z() {
var Ad = { uso: t.uso, pavimentos: f(t.valores.pavimentos, k.pavimentos) };
P(t.uso).forEach(function (Bd) {
var Cd = Bd.split("."), Dd = Ad, Ed;
for (Ed = 0; Ed < Cd.length - 1; Ed++) { Dd[Cd[Ed]] = Dd[Cd[Ed]] && typeof Dd[Cd[Ed]] === "object" ? Dd[Cd[Ed]] : {}; Dd = Dd[Cd[Ed]]; }
Dd[Cd[Cd.length - 1]] = f(R(Bd), null);
});
if (f(t.populacao, null) != null) Ad.populacao = f(t.populacao, null);
return Ad;
}
function _(Ad) { return String(Ad || "").split(/[\s,;]+/).filter(Boolean); }
var $ = [{ campo: "tempoBacia", aparelho: "bacia_valvula", rot: "Válvula de descarga (bacia) — tempo de fechamento (s)" }, { campo: "tempoMictorio", aparelho: "mictorio_valvula", rot: "Mictório com válvula — tempo de fechamento (s)" }];
function aa(Ad, Bd) {
Bd = Bd || t.opcAF; var Cd = {};
$.forEach(function (Ed) {
var Fd = f(Bd[Ed.campo], null);
if (Fd != null && Fd > 0) { Cd.golpe = Cd.golpe || {}; Cd.golpe[Ed.aparelho] = { tempoFechamento_s: Fd }; }
});
if (Bd.maquinaAquecimento === true) {
var Dd = e(Ad && Ad.instalacoes && Ad.instalacoes.pecas).filter(function (Ed) { return Ed && Ed.peca === "espera_maquina"; }).map(function (Ed) { return Ed.id; });
if (Dd.length) Cd.descargasQuentes = Dd;
}
return Cd;
}
function ba(Ad) {
var Bd = t.opcAF, Cd = '<div data-hid="opc-af" style="margin-top:8px"><b>Golpe de aríete e máquina de lavar</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">';
$.forEach(function (Ed) { Cd += Mb(Ed.rot, "af:" + Ed.campo, Bd[Ed.campo], ' placeholder="vazio = por premissa"'); });
Cd += "</div>" + '<p class="muted" style="font-size:11.5px;margin:2px 0">Tempo do fabricante da válvula. Vazio: o cálculo segue como antes (a bacia atende por premissa da NBR 15857, com o aviso; o mictório fica informativo).</p>';
var Dd = e(Ad && Ad.estado && Ad.estado.instalacoes && Ad.estado.instalacoes.pecas).filter(function (Ed) { return Ed && Ed.peca === "espera_maquina"; }).length;
Cd += rc("af:maquinaAquecimento", "Máquina de lavar roupa com aquecimento (descarga quente)", Bd.maquinaAquecimento) +
'<p class="muted" style="font-size:11.5px;margin:2px 0">' + (Dd ? "Padrão: não (as máquinas comuns descarregam água fria). Marcado, o ramal de esgoto da espera (" + Dd + " no modelo) é conferido para descarga quente (série reforçada, NBR 5688)." : "Nenhuma espera de máquina de lavar no modelo.") + "</p></div>";
return Cd;
}
var ca = 100;
function da(Ad) {
var Bd = { tipo: t.alim.tipo === "rede_publica" ? "rede_publica" : "reservatorio" };
if (Bd.tipo === "rede_publica") {
Bd.pressao_kpa = f(t.alim.pressao_kpa, null);
if (Bd.pressao_kpa == null && !t.alim.tipoAuto) { Bd.pressaoPremissa_kpa = ca; Bd.pressaoPremissaFonte = "pressão dinâmica mínima da rede de distribuição, ABNT NBR 12218:2017 5.3.1"; }
var Cd = W(Ad).filter(function (Vd) { return Vd.rot === t.alim.ponto; })[0] || W(Ad)[0];
if (Cd) Bd.ponto = Cd.ponto;
} else {
var Dd = f(t.alim.nivelAgua, null), Ed = f(t.alim.nivelAguaMax, null), Fd = U(Ad, Dd), Gd = U(Ad, Ed);
if (Dd != null && !Fd) Bd.nivelAgua = Dd;
if (Ed != null && !Gd) Bd.nivelAguaMax = Ed;
if (Fd) Bd.motivoSemNivel = V("mínimo", Dd, Fd) + ": não entrou na conta; considerado na cota da saída do reservatório (o mais desfavorável)";
if (Gd) Bd.motivoSemNivelMax = V("máximo", Ed, Gd) + ": não entrou na conta; considerado o topo da caixa";
var Hd = S(Ad);
if (Hd.length > 1 && t.alim.conector) Bd.conector = t.alim.conector;
}
var Id = { modelo: { estado: Ad.estado, avaliarFam: Ad.avaliarFam }, alimentacao: Bd, programa: Z(), pavimentos: N(), opcoes: aa(Ad.estado) };
if (t.rec.ligado) {
Id.recalque = { nivelSuccao: f(t.rec.nivelSuccao, null), nivelChegada: f(t.rec.nivelChegada, null), cotaBomba: f(t.rec.cotaBomba, null),
trechosSuccao: _(t.rec.trechosSuccao), trechosRecalque: _(t.rec.trechosRecalque) };
}
var Jd = Ic(), Kd = Kc(Ad);
if (Jd) Id.tratamento = Jd;
if (Kd) Id.industrial = Kd;
var Ld = j("HidKit"), Md = j("HidKitUI"), Nd = null;
if (Ld) { try { var Od = c(); Nd = Ad.opsK || (Od && Od.editarOps ? Od.editarOps() : null); } catch (Vd) { Nd = null; } }
if (Ld && Nd) {
Id.modelo.estado = Ld.paraCalculo(Ad.estado, Nd);
Id.modelo.estadoBruto = Ad.estado;
var Pd = Ld.aparelhosForcados(Nd); if (Object.keys(Pd).length) Id.aparelhos = Pd;
var Qd = Ld.travados(Nd); if (Qd.length) Id.opcoes.travados = e(Id.opcoes.travados).concat(Qd);
if (Md && Md.decisoes) Id.decisoesAutomaticas = Md.decisoes(Ad.estado, Ad.avaliarFam, Nd);
}
var Rd = j("HidBiblioteca"); if (Rd && Rd.memorialDoProjeto) Id.memorial = !!Rd.memorialDoProjeto();
var Sd = fc(Ad), Td = gc(Ad), Ud = kc(Ad);
if (Sd) Id.aguaQuente = Sd;
if (Td) Id.pluvial = Td;
if (Ud) Id.incendio = Ud;
return Id;
}
function ea(Ad) {
var Bd = j("HidPrograma"), Cd = j("HidNormas"), Dd = j("HidAF");
if (!Bd || !Cd || !Dd || !Ad || !t.uso) return null;
var Ed = {};
e(Ad.estado.familias).forEach(function (Fd) { var Gd = Dd.grupoDaFamilia(Fd.famId); if (Gd) Ed[Gd] = (Ed[Gd] || 0) + 1; });
try { return Bd.calcular(Z(), Cd.contexto(), Ed); } catch (Fd) { return null; }
}
function fa(Ad) { return Ad === "ok" ? q.ok : (Ad === "reprovado" ? q.falha : q.aviso); }
var ga = { ok: 0, pendente: 1, reprovado: 2 };
function ha(Ad, Bd) {
var Cd = {}, Dd = {}, Ed = j("BimInst");
function Fd(Hd, Id) { if (Hd == null) return; if (Cd[Hd] == null || ga[Id] > ga[Cd[Hd]]) Cd[Hd] = Id; }
if (Bd && Ed) { try { Ed.rede(Bd.estado, Bd.avaliarFam).ligacoes.forEach(function (Hd) { [Hd.famInst, Hd.alvo].forEach(function (Id) { if (Id != null) (Dd[Id] = Dd[Id] || []).push(Hd.trecho); }); }); } catch (Hd) {} }
function Gd(Hd, Id) { Fd(Hd, Id); e(Dd[Hd]).forEach(function (Jd) { Fd(Jd, Id); }); }
["agua_fria", "esgoto"].forEach(function (Hd) { e(Ad && Ad.sistemas && Ad.sistemas[Hd] && Ad.sistemas[Hd].trechos).forEach(function (Id) { Fd(Id.id, Id.status || "pendente"); }); });
e(Ad && Ad.verificacoes).forEach(function (Hd) { if (Hd.status !== "ok") Gd(Hd.alvo, Hd.status === "recomendacao" ? "pendente" : Hd.status); });
e(Ad && Ad.avisos).forEach(function (Hd) { if (Hd.gravidade === "info") return; e(Hd.elementos).forEach(function (Id) { Gd(Id, Hd.gravidade === "erro" ? "reprovado" : "pendente"); }); });
return Cd;
}
function ia(Ad) {
var Bd = {}, Cd = a.BimInstUI;
if (Ad) { var Dd = ha(Ad, M()); Object.keys(Dd).forEach(function (Fd) { Bd[Fd] = fa(Dd[Fd]); }); }
if (Cd) { Cd._corVerif = Ad ? Bd : null; try { var Ed = c(); if (Ed && Ed.editarReconstruir) Ed.editarReconstruir(); } catch (Fd) {} }
return Bd;
}
function ja(Ad) { var Bd = 5381, Cd; for (Cd = 0; Cd < Ad.length; Cd++) Bd = ((Bd << 5) + Bd + Ad.charCodeAt(Cd)) | 0; return String(Bd) + ":" + Ad.length; }
function ka(Ad) {
if (!Ad || !Ad.estado) return "";
var Bd = Ad.estado;
var Cd = { i: Bd.instalacoes, f: e(Bd.familias).map(function (Dd) { return [Dd.id, Dd.famId, Dd.tipoId, Dd.x, Dd.y, Dd.z, Dd.rotY, Dd.inst]; }),
a: e(Bd.ambientes).map(function (Dd) { return [Dd.id, Dd.calc && Dd.calc.area, Dd.calc && Dd.calc.base, Dd.calc && Dd.calc.contorno]; }), t: Bd.telhados, c: Bd.coberturas };
try { return ja(JSON.stringify(Cd)); } catch (Dd) { return String(Ad.ops); }
}
function la(Ad) {
Ad = Ad || M(); if (!Ad) return "";
var Bd = "";
try { var Cd = da(Ad), Dd = {}; Object.keys(Cd).forEach(function (Ed) { if (Ed !== "modelo") Dd[Ed] = Cd[Ed]; }); Bd = ja(JSON.stringify(Dd)); } catch (Ed) { Bd = "?"; }
return ka(Ad) + "|" + String((a.Gestao && a.Gestao._bimSel) || "") + "|" + Bd;
}
function ma() { var Ad = M(); return !!(t.resultado && Ad && t.opsNoCalculo != null && ka(Ad) !== t.opsNoCalculo); }
function na() {
if (!ma()) return false;
t.msg = { k: "aviso", t: "O modelo mudou desde o cálculo — Dimensionar de novo. Memorial, planilhas, pranchas, manual e Aplicar ficam bloqueados até lá." };
vd();
return true;
}
function oa(Ad, Bd) {
var Cd = M(), Dd = j("HidDimensionar"), Ed = j("BimEdit"), Fd = c(); if (!Cd || !Dd || !Ed || !Fd || !Fd.editarOps) return null;
try {
var Gd = Fd.editarOps().concat([{ op: "lote", id: "previa-viva", ops: JSON.parse(JSON.stringify(Ad)) }]), Hd = { estado: Ed.aplicar(Gd), ops: Cd.ops, opsK: Gd, avaliarFam: Cd.avaliarFam };
if (!Bd) return Dd.calcular(da(Hd));
var Id = t.msg, Jd = Sa(Hd); t.msg = Id; return Jd;
} catch (Kd) { return null; }
}
function pa(Ad, Bd) {
var Cd = {}, Dd = a.HidCorrigir;
if (!Dd || !Ad || !e(Ad.soltas).length || !Bd) return Cd;
try {
Dd.achados({ estado: Bd.estado, avaliarFam: Bd.avaliarFam, ops: Bd.ops }).forEach(function (Ed) {
if (Ed.tipo === "ponta" && Ed.correcao) e(Ed.ids).forEach(function (Fd) { if (!Cd[Fd]) Cd[Fd] = Ed; });
});
} catch (Ed) {}
return Cd;
}
function qa(Ad, Bd) {
var Cd = j("HidCalcVivo"); if (!Cd || !Ad) return null;
var Dd = Ad.sistemas && Ad.sistemas.agua_fria, Ed = 0, Fd = S(Bd);
e(Dd && Dd.trechos).forEach(function (Hd) { var Id = f(Hd.vazao_ls, 0); if (Id > Ed) Ed = Id; });
var Gd = null;
try { Gd = Cd.analisar(Ad, Bd.estado, Bd.avaliarFam, { simular: oa, sug: { caixa: { id: Fd.length ? Fd[0].id : null }, vazao_ls: Ed > 0 ? Ed : null } }); } catch (Hd) { Gd = null; }
t.vivoPontas = pa(Gd, Bd);
return Gd;
}
function ra(Ad) {
var Bd = j("HidKitUI"), Cd = t.vivo; if (!Bd || !Bd.mostrarPressao || !Cd || !Cd.mapa) return false;
if (Bd._plano || Bd._pressaoPrevia) return false;
if (j("HidVistaCalcUI") && j("HidVistaCalcUI").ligada) return false;
var Dd = {}; Object.keys(Ad || {}).forEach(function (Fd) { Dd[Fd] = Ad[Fd]; });
var Ed = {}; e(Cd.trechosAF).forEach(function (Fd) { Ed[String(Fd.id)] = 1; });
Object.keys(Cd.mapa.cores || {}).forEach(function (Fd) { if (Dd[Fd] == null || Ed[Fd] || !Ad[Fd]) Dd[Fd] = Cd.mapa.cores[Fd]; });
Bd.mostrarPressao({ cores: Dd, pontos: Cd.mapa.pontos, contagem: Cd.mapa.contagem, sugestoes: [] });
t._pintouPressao = true; return true;
}
function sa() { return !!(t._raiz && b && b.body && b.body.contains(t._raiz)); }
function ta(Ad) {
var Bd = Ad === "leitura";
Ad = Ad === true || Bd;
var Cd = M(), Dd = j("HidDimensionar");
if (!Dd) { if (!Ad) { t.msg = { k: "erro", t: "Dimensionamento: módulo não carregado (js/hiddimensionar.js)." }; vd(); } return null; }
if (!Cd) { if (!Ad) { t.msg = { k: "erro", t: "Abra o BIM para dimensionar." }; vd(); } return null; }
var Ed = null;
X();
if (!Ad) { try { var Fd = j("HidBiblioteca"); if (Fd && Fd.marcarDimensionado) Fd.marcarDimensionado(); } catch (Gd) {} }
try { Ed = Dd.calcular(da(Cd)); } catch (Gd) { t.msg = { k: "erro", t: "O cálculo falhou: " + (Gd && Gd.message ? Gd.message : Gd) }; vd(); return null; }
t.resultado = Ed; t.conf = null; t.opsNoCalculo = ka(Cd); t.chave = la(Cd); if (!Ad) t.msg = null; t.memorialHtml = null;
t.vivo = t.semPintura && !sa() ? null : qa(Ed, Cd);
if (!t.semPintura) ra(ia(Ed));
if (!Bd) I();
vd();
return Ed;
}
function ua(Ad) {
var Bd = a.HidCorrigir, Cd = M(), Dd = c(), Ed = t.vivoPontas[String(Ad)];
if (Ed && Ed.correcao && Ed.correcao.tipo === "caixaReligar" && j("HidKitUI") && j("HidKitUI").religarCaixa) { j("HidKitUI").religarCaixa(Ed.correcao.caixa); return true; }
if (!Bd || !Cd || !Dd || !Dd.editarLote || !Ed) { t.msg = { k: "aviso", t: "Esta ponta não tem correção automática: ligue-a no 3D." }; vd(); return false; }
var Fd = Bd.propor({ estado: Cd.estado, avaliarFam: Cd.avaliarFam, ops: Cd.ops }, Ed);
if (!Fd || !Fd.ok || !e(Fd.ops).length) { t.msg = { k: "aviso", t: "Ponta do trecho " + Ad + ": " + (Fd && Fd.motivo ? Fd.motivo : "sem correção automática") + "." }; vd(); return false; }
var Gd = Dd.editarLote({ op: "lote", id: "hid-solta-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(Fd.ops)) });
t.msg = Gd ? { k: "ok", t: "Ponta ligada: " + (Fd.texto || Ad) + ". Ctrl+Z desfaz." } : { k: "erro", t: "O editor recusou a correção da ponta." };
if (Gd) { ta(); return true; }
vd(); return false;
}
var va = 750, wa = 2;
function xa() {
var Ad = c(); try { var Bd = Ad && Ad.editarOps ? Ad.editarOps() : null; if (!Bd) return null; var Cd = Bd[Bd.length - 1]; return Bd.length + ":" + (Cd && (Cd.id != null ? Cd.id : "")) + ":" + (Cd && Cd.op); } catch (Dd) { return null; }
}
function ya(Ad) { return !!Ad && e(Ad.estado && Ad.estado.instalacoes && Ad.estado.instalacoes.trechos).some(function (Bd) { return Bd && Bd.sistema === "agua_fria"; }); }
function za() {
var Ad = t._raiz;
if (!Ad || !b || !b.body || !b.body.contains(Ad)) { Ba(); return false; }
if (!t.auto || t._autoOcupado) return false;
var Bd = j("HidKitUI"); if (Bd && (Bd._plano || Bd._pressaoPrevia)) return false;
var Cd = xa(); if (Cd == null) return false;
if (Cd !== t._autoChave) { t._autoChave = Cd; t._autoQuieto = 0; return false; }
if (t._autoQuieto < wa) { t._autoQuieto++; if (t._autoQuieto < wa) return false; }
if (Cd === t._autoFeito) return false;
var Dd = M();
if (!ya(Dd) || (t.resultado && t.vivo && !ma())) { t._autoFeito = Cd; return false; }
t._autoOcupado = true;
try { ta(true); } catch (Ed) {} finally { t._autoOcupado = false; t._autoFeito = xa(); }
return true;
}
function Aa() { if (t._autoTimer || typeof a.setInterval !== "function") return; t._autoTimer = a.setInterval(za, va); }
function Ba() { if (t._autoTimer && typeof a.clearInterval === "function") a.clearInterval(t._autoTimer); t._autoTimer = null; }
var Ca = false;
function Da(Ad) {
var Bd = M(), Cd = {}, Dd = [];
["pecas", "acessorios", "trechos"].forEach(function (Ed) { e(Bd && Bd.estado && Bd.estado.instalacoes && Bd.estado.instalacoes[Ed]).forEach(function (Fd) { if (Fd && Fd.id != null) Cd[String(Fd.id)] = Fd; }); });
e(Ad).forEach(function (Ed) { var Fd = Ed && Ed.op === "instAlterar" && Ed.dn != null ? Cd[String(Ed.id)] : null; if (Fd && Number(Fd.dn) !== Number(Ed.dn)) Dd.push({ id: String(Ed.id), de: Number(Fd.dn), para: Number(Ed.dn) }); });
return Dd;
}
function Ea(Ad, Bd) {
if (!Ad.length) return true;
var Cd = Ad.slice(0, 15).map(function (Dd) { return Dd.id + ": DN " + Dd.de + " para DN " + Dd.para; }).join("\n");
return !!zd.perguntar(Bd + " vai trocar o DN de " + Ad.length + " trecho(s) já desenhado(s):\n\n" + Cd + (Ad.length > 15 ? "\n… (+" + (Ad.length - 15) + ")" : "") + "\n\nContinuar? (Ctrl+Z desfaz)");
}
function Fa(Ad, Bd, Cd, Dd) {
var Ed = c();
if (!Ed || !Ed.editarLote) { t.msg = { k: "erro", t: "O editor do BIM não está disponível para aplicar." }; vd(); return false; }
if (na()) return false;
Ad = e(Ad).filter(function (Gd) { return Gd && Gd.id != null && (Cd ? (Gd.op === "instAlterar" && Gd.dn != null) : (Gd.op === "instAlterar" || Gd.op === "peca")); });
if (!Ad.length) { t.msg = { k: "info", t: "Nada a aplicar: os diâmetros do modelo já são os calculados." }; vd(); return false; }
if (!Dd && !Ea(Da(Ad), Bd || "Aplicar diâmetros")) { t.msg = { k: "info", t: "Nada foi alterado no desenho." }; vd(); return false; }
var Fd = Ed.editarLote({ op: "lote", id: "hid-dn-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(Ad)) });
if (!Fd) { t.msg = { k: "erro", t: "O editor recusou as alterações." }; vd(); return false; }
t.msg = { k: "ok", t: (Bd || "Diâmetros aplicados") + ": " + Ad.length + " operação(ões). Ctrl+Z desfaz tudo de uma vez." };
ta();
return true;
}
function Ga() { return Fa(t.resultado ? t.resultado.ops : [], "Diâmetros aplicados no modelo"); }
function Ha() {
var Ad = j("HidPluvial"), Bd = c(), Cd = M();
if (!Ad || !Bd || !Bd.editarLote || !Cd) { t.msg = { k: "erro", t: "O pluvial até a rua não está disponível (motor ou editor do BIM não carregou)." }; vd(); return null; }
var Dd;
try { Dd = Ad.planejar(Cd.estado, { avaliarFam: Cd.avaliarFam, parametros: {} }); } catch (Fd) { t.msg = { k: "erro", t: "O pluvial falhou: " + (Fd && Fd.message ? Fd.message : Fd) }; vd(); return null; }
if (!Dd.ops.length) { t.msg = { k: "aviso", t: "Pluvial: nada a traçar. " + Dd.pendencias.slice(0, 2).map(function (Fd) { return Fd.motivo; }).join(" · ") }; vd(); return Dd; }
var Ed = Bd.editarLote({ op: "lote", id: "hid-pluvial-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(Dd.ops)) });
t.pluvial = Dd;
t.msg = Ed ? { k: Dd.pendencias.length ? "aviso" : "ok", t: "Pluvial até a rua: " + Dd.descidas.length + " descida(s) (" + Dd.descidas.filter(function (Fd) { return Fd.via === "embutido"; }).length + " embutida(s), " + Dd.descidas.filter(function (Fd) { return Fd.via === "shaft"; }).length + " em shaft), " + Dd.caixas.length + " caixa(s) CP, " + Dd.ralos.length + " ralo(s). Pendências: " + Dd.pendencias.length + ". Ctrl+Z desfaz tudo." } : { k: "erro", t: "O editor recusou o pluvial." };
vd();
return Dd;
}
function Ia() {
var Ad = j("HidCaixas"), Bd = c(), Cd = M();
if (!Ad || !Bd || !Bd.editarLote || !Cd) { t.msg = { k: "erro", t: "Os nomes das caixas não estão disponíveis (motor ou editor do BIM não carregou)." }; vd(); return null; }
var Dd = Ad.nomear(Cd.estado, {});
if (!Dd.ops.length) { t.msg = { k: "info", t: "As caixas já estão nomeadas na ordem de montante para jusante (" + Dd.lista.length + ")." }; vd(); return Dd; }
var Ed = Bd.editarLote({ op: "lote", id: "hid-nomes-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(Dd.ops)) });
t.msg = Ed ? { k: "ok", t: "Caixas nomeadas de montante para jusante: " + Dd.lista.map(function (Fd) { return Fd.nome; }).join(", ") + ". Para renomear, edite o nome na caixa (Propriedades)." } : { k: "erro", t: "O editor recusou os nomes." };
vd();
return Dd;
}
function Ja() {
var Ad = j("HidCaixas"), Bd = j("HidPluvial"), Cd = c(), Dd = M();
if (!Ad || !Bd || !Cd || !Cd.editarLote || !Dd) { t.msg = { k: "erro", t: "Ligar as caixas não está disponível (motor ou editor do BIM não carregou)." }; vd(); return null; }
var Ed = null;
try { var Fd = Bd._int.contexto(Dd.estado, { avaliarFam: Dd.avaliarFam, parametros: {} }); var Gd = Ad.listar(Dd.estado); Ed = Bd._int.ruaDe(Fd, Gd.length ? Gd : [{ x: 0, z: 0 }]); } catch (Jd) { Ed = null; }
var Hd = Ad.cadeia(Dd.estado, { rua: Ed, parametros: {} });
if (!Hd.ops.length) { t.msg = { k: "info", t: "Nada a ligar: as caixas de inspeção já estão ligadas em ordem (ou há menos de duas). " + Hd.pendencias.map(function (Jd) { return Jd.motivo; }).join(" · ") }; vd(); return Hd; }
var Id = Cd.editarLote({ op: "lote", id: "hid-cadeia-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(Hd.ops)) });
t.msg = Id ? { k: "aviso", t: "Caixas ligadas em ordem (CI-n → CI-n+1): " + Hd.ligacoes.filter(function (Jd) { return !Jd.existente; }).length + " trecho(s) novo(s). " + Hd.pendencias.map(function (Jd) { return Jd.motivo; }).join(" · ") } : { k: "erro", t: "O editor recusou a ligação das caixas." };
vd();
return Hd;
}
function Ka() {
var Ad = j("HidAutoCorrigir"), Bd = c();
if (!Ad || !Bd || !Bd.editarLote) { t.msg = { k: "erro", t: "A autocorreção não está disponível (motor ou editor do BIM não carregou)." }; vd(); return null; }
var Cd = 0, Dd = {};
function Ed() { var Hd = M(); return Hd ? { estado: Hd.estado, avaliarFam: Hd.avaliarFam, ops: Hd.ops } : null; }
var Fd = {
calcular: function () { return ta(); },
aplicarOps: function (Hd, Id) {
if (!e(Hd).length) return false;
var Jd = Da(Hd).filter(function (Ld) { return !Dd[Ld.id + ":" + Ld.para]; });
if (!Ea(Jd, "Corrigir sozinho")) return false;
Jd.forEach(function (Ld) { Dd[Ld.id + ":" + Ld.para] = 1; });
var Kd = Bd.editarLote({ op: "lote", id: "hid-auto-" + String(new Date().getTime()) + "-" + (++Cd), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(Hd)) });
return !!Kd;
},
achados: function () { var Hd = Ed(), Id = a.HidCorrigir; return Hd && Id ? Id.achados(Hd) : []; },
propor: function (Hd) { var Id = Ed(), Jd = a.HidCorrigir; return Id && Jd ? Jd.propor(Id, Hd) : { ok: false, motivo: "sem o corretor" }; },
trecho: function (Hd) { var Id = M(); return Id ? e(Id.estado.instalacoes && Id.estado.instalacoes.trechos).filter(function (Jd) { return String(Jd.id) === String(Hd); })[0] || null : null; },
livre: function () { return true; }
};
var Gd;
try { Gd = Ad.rodar(Fd, {}); } catch (Hd) { t.msg = { k: "erro", t: "A autocorreção falhou: " + (Hd && Hd.message ? Hd.message : Hd) }; vd(); return null; }
t.autoCorrecao = Gd;
t.msg = { k: Gd.ok ? "ok" : "aviso", t: "Corrigir sozinho: " + Gd.relatorio.join(" ") + (Gd.pendencias.length ? " Pendências: " + Gd.pendencias.slice(0, 3).map(function (Hd) { return Hd.motivo; }).join(" · ") + (Gd.pendencias.length > 3 ? " (+" + (Gd.pendencias.length - 3) + ")" : "") : "") };
vd();
return Gd;
}
function La(Ad, Bd, Cd) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var Dd = TesteModulo.marcarArquivo(Ad, Bd, Cd, "modela:hidraulica"); if (!Dd) return false; Ad = Dd.nome; Bd = Dd.dados; }
if (!b) return false;
try { var Ed = new Blob([Bd], { type: Cd }), Fd = URL.createObjectURL(Ed), Gd = b.createElement("a"); Gd.href = Fd; Gd.download = Ad; b.body.appendChild(Gd); Gd.click(); Gd.remove(); setTimeout(function () { URL.revokeObjectURL(Fd); }, 5000); return true; } catch (Hd) { return false; }
}
function Ma() {
var Ad = {}, Bd = null, Cd = null;
try { if (a.Empresa && Empresa.dados) Ad = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) Bd = Empresa.logo(); } catch (Ed) {}
try { var Dd = a.Gestao; if (Dd && Dd._bimSel && a.Store && a.Auth) Cd = Store.obter(Auth.empresaId(), "obras", Dd._bimSel); } catch (Ed) {}
return { d: Ad, logo: Bd, obra: Cd || {} };
}
function Na(Ad) { return e(Ad && Ad.instalacoes && Ad.instalacoes.trechos).some(function (Bd) { return Bd && (Bd.sistema === "agua_fria" || Bd.sistema === "agua_quente" || Bd.sistema === "esgoto" || Bd.sistema === "ventilacao" || Bd.sistema === "pluvial" || Bd.sistema === "industrial" || Bd.sistema === "incendio"); }); }
function Oa() {
var Ad = j("HidDnCoerente"), Bd = M(), Cd = { bloqueia: false, pendentes: [], texto: "", motivo: null };
if (!Bd || !Na(Bd.estado)) return Cd;
if (!Ad || !j("HidDimensionar")) return { bloqueia: true, pendentes: [], motivo: "semCalculo", texto: "A conferência dos diâmetros não está carregada: nada foi emitido. Recarregue a página e tente de novo." };
var Dd = Pa();
if (!Dd) return { bloqueia: true, pendentes: [], motivo: "semCalculo", texto: (t.msg && t.msg.t) || "O cálculo do hidrossanitário não rodou: abra Instalações › Hidro e use Dimensionar." };
var Ed = e(Dd.dnAdotado);
if (Ed.length && !(t.dnAceito != null && t.dnAceito === Ua(Ed))) return { bloqueia: true, pendentes: Ed, motivo: "abaixoDoExigido", texto: Ad.textoAbaixo(Ed) };
var Fd = Ad.afSemCalculo(Dd, Bd.estado, Za());
if (Fd.length) {
if (t.afConfirmado != null && t.afConfirmado === t.chave) return { bloqueia: false, pendentes: Ed, motivo: null, texto: "", ressalva: Ya, afSemCalculo: Fd.length };
return { bloqueia: true, pendentes: Ed, motivo: "aguaFriaSemCalculo", afSemCalculo: Fd.length, confirmavel: true, texto: "A água fria não foi dimensionada (" + Fd.length + " trecho(s) sem cálculo): " + _a(Bd) + ". Os documentos e o orçamento sairiam com o DN do desenho, sem cálculo. Informe a alimentação na tela do hidrossanitário e dimensione, ou confirme a emissão por conta do RT." };
}
return { bloqueia: false, pendentes: Ed, texto: "", motivo: null };
}
function Pa() {
var Ad = M(); if (!Ad || !j("HidDimensionar")) return t.resultado || null;
L();
if (!t.resultado || ma() || (t.chave != null && t.chave !== la(Ad))) { var Bd = t.msg; if (!ta("leitura")) return null; t.msg = Bd; }
if (!Na(Ad.estado)) return t.resultado;
if (!t.conf) t.conf = Sa(Ad);
return t.conf;
}
function Qa() {
var Ad = M(); if (!Ad || !j("HidDimensionar") || !Na(Ad.estado)) return null;
var Bd = t.msg;
Y(Ad);
if (!t.resultado || ma() || t.chave !== la(Ad)) { t.semPintura = true; try { ta("leitura"); } finally { t.semPintura = false; } }
if (t.resultado && !t.conf) t.conf = Sa(Ad);
var Cd = t.msg && t.msg !== Bd && t.msg.k === "erro" ? t.msg.t : null; t.msg = Bd;
return { resultado: t.resultado && t.conf ? t.conf : null, livre: t.resultado, estado: Ad.estado, avaliarFam: Ad.avaliarFam, chave: t.chave, erro: Cd };
}
function Ra(Ad) {
var Bd = j("HidCalcVivo"); if (!Bd || !Ad || !Ad.resultado) return null;
var Cd = {}, Dd = S({ estado: Ad.estado }), Ed = 0;
Object.keys(Ad.resultado).forEach(function (Gd) { Cd[Gd] = Ad.resultado[Gd]; });
Cd.ops = e(Ad.livre && Ad.livre.ops);
e(Cd.sistemas && Cd.sistemas.agua_fria && Cd.sistemas.agua_fria.trechos).forEach(function (Gd) { Ed = Math.max(Ed, f(Gd.vazao_ls, 0)); });
var Fd = null; try { Fd = Bd.analisar(Cd, Ad.estado, Ad.avaliarFam, { simular: function (Gd) { return oa(Gd, true); }, sug: { caixa: { id: Dd.length ? Dd[0].id : null }, vazao_ls: Ed > 0 ? Ed : null } }); } catch (Gd) { Fd = null; }
e(Fd && Fd.solucoes).forEach(function (Gd) {
if (Gd.tipo !== "dn" || Gd.trecho || Gd.ganho_kpa != null || !Fd.pontoCritico) return;
var Hd = oa(Gd.ops, true), Id = Hd && Hd.sistemas && Hd.sistemas.agua_fria && Hd.sistemas.agua_fria.pontoCritico;
if (Id && f(Id.folga_kpa, null) != null && f(Fd.pontoCritico.folga_kpa, null) != null) Gd.ganho_kpa = f(Id.folga_kpa, 0) - f(Fd.pontoCritico.folga_kpa, 0);
});
return Fd ? { lista: Fd.solucoes, critico: Fd.pontoCritico, caixa: Dd.length ? Dd[0] : null } : null;
}
function Sa(Ad) {
var Bd = j("HidDimensionar"), Cd = j("HidDnCoerente"), Dd = {}, Ed = {}, Fd;
Za().forEach(function (Jd) { Ed[String(Jd)] = 1; });
["trechos", "acessorios", "pecas"].forEach(function (Jd) { e(Ad.estado.instalacoes && Ad.estado.instalacoes[Jd]).forEach(function (Kd) { if (Kd && Kd.id != null) Dd[String(Kd.id)] = 1; }); });
function Gd(Jd) { if (Jd && Jd.rede && e(Jd.rede.trechos).length) Jd.rede.trechos = Jd.rede.trechos.map(function (Kd) { var Ld = {}; Object.keys(Kd).forEach(function (Md) { Ld[Md] = Kd[Md]; }); Ld.travado = true; return Ld; }); }
try {
var Hd = da(Ad);
Hd.opcoes = Hd.opcoes || {};
Hd.opcoes.travados = e(Hd.opcoes.travados).concat(Object.keys(Dd));
Hd.opcoes.conferencia = true;
Gd(Hd.industrial); Gd(Hd.incendio);
Fd = Bd.calcular(Hd);
} catch (Jd) { t.msg = { k: "erro", t: "O cálculo falhou: " + (Jd && Jd.message ? Jd.message : Jd) }; return null; }
Fd.conferencia = true;
Fd.dnAdotado = Cd && Cd.abaixo ? Cd.abaixo(t.resultado, Fd, Ad.estado) : [];
Fd.dnAdotadoTexto = Fd.dnAdotado.map(Ta);
Object.keys(Fd.sistemas || {}).forEach(function (Jd) {
var Kd = Fd.sistemas[Jd]; if (!Kd) return;
e(Kd.trechos).concat(e(Kd.ventilacao)).forEach(function (Ld) { if (Ld && Ld.travado && !Ed[String(Ld.id)]) Ld.travado = false; });
});
var Id = {}; Fd.dnAdotado.forEach(function (Jd) { Id[Jd.id] = 1; });
Fd.avisos = e(Fd.avisos).filter(function (Jd) { return !(/travado/.test(String(Jd.texto)) && e(Jd.elementos).some(function (Kd) { return Id[String(Kd)]; })); })
.concat(Fd.dnAdotado.map(function (Jd, Kd) { return { id: "dn-adotado-" + Kd, sistema: Jd.sistema, gravidade: "erro", texto: Ta(Jd), elementos: [Jd.id], corrigir: null }; }));
return Fd;
}
function Ta(Ad) { return "DN adotado pelo projetista: trecho " + Ad.id + " (" + Ad.sistemaNome + ") com DN " + Ad.desenhado + ", menor que o DN " + Ad.exigido + " exigido pelo cálculo (" + Ad.motivo + ")."; }
function Ua(Ad) { return la() + "|" + JSON.stringify(e(Ad).map(function (Bd) { return [Bd.id, Bd.desenhado, Bd.exigido]; })); }
function Va() { var Ad = Pa(); return e(Ad && Ad.dnAdotado); }
function Wa(Ad) { if (!Pa()) return false; var Bd = Ua(Va()); if (Ad != null && Ad !== Bd) return false; t.dnAceito = Bd; return true; }
function Xa() { return e(t.conf && t.conf.dnAdotado).map(Ta); }
var Ya = "Água fria: diâmetros adotados pelo RT, sem dimensionamento.";
function Za() { var Ad = j("HidKit"); try { var Bd = c(); return Ad && Bd && Bd.editarOps ? Ad.travados(Bd.editarOps()) : []; } catch (Cd) { return []; } }
function _a(Ad) {
var Bd = S(Ad).length;
if (!Bd && !t.alim.tipo) return "sem caixa d'água nem rede pública informada";
var Cd = t.resultado && t.resultado.sistemas && t.resultado.sistemas.agua_fria, Dd = e(Cd && Cd.pendencias)[0];
return Dd ? String(Dd.motivo || Dd.texto || Dd.chave || "").slice(0, 160) : "o cálculo da água fria não rodou (confira a alimentação)";
}
function $a() { if (!t.resultado) return false; t.afConfirmado = t.chave; return true; }
function ab(Ad) {
var Bd = Oa(), Cd = Xa(); if ((!Bd.ressalva && !Cd.length) || typeof Ad !== "string") return Ad;
var Dd = "";
if (Bd.ressalva) Dd += '<div data-hid="ressalva-af" style="border:2px solid #b45309;background:#fff7ed;color:#7c2d12;padding:8px 12px;margin:10px 0;font:600 13px sans-serif">RESSALVA: ' + Bd.ressalva + " Emissão confirmada pelo responsável técnico; " + Bd.afSemCalculo + " trecho(s) de água fria sem dimensionamento.</div>";
if (Cd.length) Dd += '<div data-hid="ressalva-dn" style="border:2px solid #b45309;background:#fff7ed;color:#7c2d12;padding:8px 12px;margin:10px 0;font:600 13px sans-serif">DN ADOTADO PELO PROJETISTA (menor que o exigido pelo cálculo):<ul>' + Cd.map(function (Ed) { return "<li>" + d(Ed) + "</li>"; }).join("") + "</ul></div>";
return /<body[^>]*>/i.test(Ad) ? Ad.replace(/<body[^>]*>/i, function (Ed) { return Ed + Dd; }) : Dd + Ad;
}
function bb() {
var Ad = Oa(), Bd = Xa(), Cd = [];
if (Ad.ressalva) Cd.push(Ad.ressalva + " Emissão confirmada pelo RT (" + Ad.afSemCalculo + " trecho(s) sem dimensionamento).");
if (Bd.length) Cd.push(Bd.join(" "));
return Cd.length ? Cd.join(" ") : null;
}
function cb(Ad) {
var Bd = j("HidDnCoerente"), Cd = j("HidKit"), Dd = [];
try { var Ed = c(); if (Cd && Ed && Ed.editarOps) Dd = Cd.travados(Ed.editarOps()); } catch (Fd) { Dd = []; }
try { return Bd && t.resultado && Ad ? Bd.conferenciaPorGrupo(t.resultado, Ad.estado, Dd) : null; } catch (Fd) { return null; }
}
function db() {
var Ad = Oa();
if (Ad.bloqueia) { t.msg = { k: "aviso", t: Ad.texto, aceitarDn: Ad.motivo === "abaixoDoExigido", confirmarAf: Ad.motivo === "aguaFriaSemCalculo", chave: Ad.motivo === "abaixoDoExigido" ? Ua(Ad.pendentes) : la() }; vd(); return false; }
if (!Pa()) { t.msg = { k: "aviso", t: "Dimensione primeiro: sem resultado não há o que apresentar." }; vd(); return false; }
return true;
}
function eb(Ad) {
var Bd = j("HidPecas"), Cd = j("BimInst"); if (!Bd || !Cd || !Ad) return null;
try { var Dd = j("InstMontagem"), Ed = Bd.listaMaterial(Cd.qto(Ad.estado, Ad.avaliarFam), e(Ad.estado.familias)); return Dd ? Dd.comMontagemHidro(Ed) : Ed; } catch (Fd) { return null; }
}
var fb = 256, gb = 512;
function hb(Ad) { return typeof Ad === "number" && isFinite(Ad) ? "R$ " + g(Ad, 2) : "—"; }
function ib(Ad) {
var Bd = j("HidPecas"), Cd = eb(Ad);
if (!Bd || !Cd || !Cd.length) return "";
var Dd = Cd.reduce(function (Gd, Hd) { return Gd + (typeof Hd.total === "number" ? Hd.total : 0); }, 0), Ed = Cd.filter(function (Gd) { return !(Gd.preco && Gd.preco.incluso) && (!Gd.preco || typeof Gd.preco.valor !== "number"); }).length;
var Fd = '<details open data-hid="lista-material" style="margin:10px 0 6px"><summary style="cursor:pointer;font-weight:600;font-size:13px">Lista de material — ' + Cd.length + " peça(s) · " + hb(Dd) + (Ed ? " · " + Ed + " sem preço" : "") + "</summary>";
Fd += '<table class="tbl hid-lista" data-hid="tab-lista"><thead><tr><th>Peça</th><th>Descrição · fabricante · SINAPI</th><th class="n">Qtd · total</th></tr></thead><tbody>';
Cd.forEach(function (Gd) {
var Hd = Gd.icone ? Bd.icone({ icone: Gd.icone }, Bd.TAMANHOS[0]) : null, Id = Gd.preco || {};
var Jd = Id.codigo ? '<span title="' + d(Id.descricao || "") + '">SINAPI ' + d(Id.codigo) + "</span>" + (Id.data ? " (" + d(Bd.dataTxt(Id.data)) + ")" : "") + " · " + hb(Id.valor) + "/" + d(Gd.unidade || "un")
: (Id.estimativa ? '<span title="' + d(Id.criterio || "") + '">sem composição · estimativa ' + hb(Id.valor) + "</span>" : Id.incluso ? "<span>" + d(Id.criterio || "já incluso") + "</span>" : '<span class="hid-pend" title="' + d(Id.criterio || Id.fonteNecessaria || "") + '">SINAPI pendente</span>');
Fd += "<tr><td class=\"hid-ico\">" + (Hd ? '<img data-hid-ico="' + d(Gd.icone) + '" src="' + d(Hd) + '" alt="' + d(Gd.descricao) + '">' : '<span class="muted">—</span>') + "</td>" +
"<td><div class=\"hid-nome\">" + d(Gd.descricao) + "</div>" + (Gd.produto ? '<div class="hid-sub">' + d(Gd.produto) + "</div>" : "") +
'<div class="hid-sub">' + (e(Gd.fabricante).length ? d(e(Gd.fabricante).slice(0, 2).join(" · ")) + " — " : "") + Jd + (Gd.norma ? " — " + d(Gd.norma) : "") + "</div></td>" +
'<td class="n"><b>' + (typeof Gd.quantidade === "number" ? g(Gd.quantidade, Gd.unidade === "m" ? 2 : 0) + " " + d(Gd.unidade) : "—") + '</b><div class="hid-sub">' + hb(Gd.total) + "</div></td></tr>";
});
Fd += "</tbody></table><p class=\"muted\" style=\"font-size:11.5px;margin:2px 0\">Ícone = a geometria da própria peça. Preço: composição SINAPI da aplicação (data-base entre parênteses); estimativa = sem composição própria, pelo mais alto. A mesma lista vai ao memorial, à planilha e ao manual.</p></details>";
return Fd;
}
function jb(Ad, Bd) {
var Cd = j("HidPecas"), Dd = eb(M()) || [];
if (!Cd || !Cd.carregarIcones) { Bd(); return; }
var Ed = Dd.map(function (Fd) { return Fd.icone; }).concat(Cd.doResultado(t.resultado || {}).map(function (Fd) { return Fd.icone; }));
Cd.carregarIcones(Ed, Ad).then(function () { Bd(); }, function () { Bd(); });
}
function kb() {
var Ad = j("HidCriterios"), Bd = M(); if (!Ad || !Bd) return null;
try { var Cd = Ad.auditar(Ad.doEstado(Bd.estado, Bd.avaliarFam)); return Cd.trechos ? Cd : null; } catch (Dd) { return null; }
}
function lb(Ad) {
var Bd = [];
e(Ad && Ad.apontamentos).forEach(function (Cd, Dd) {
if (!Cd || Cd.gravidade !== "alerta") return;
var Ed = Cd.corrigir && Cd.corrigir.texto ? String(Cd.corrigir.texto) : "";
Bd.push({ tipo: "criterio-" + (Cd.regra || Dd), titulo: (Cd.titulo ? Cd.titulo + ": " : "") + (Cd.texto || ""), gravidade: "aviso", pecas: e(Cd.ids),
solucoes: Ed ? [{ id: "cr" + Dd, texto: "Ação recomendada: " + Ed, pecas: [], temOps: false, ops: [] }] : [] });
});
return Bd;
}
function mb() {
t.portaTrava = false;
if (!db()) { t.portaTrava = ob(function () { jb(gb, mb); }, "gerar o memorial"); return null; }
var Ad = j("HidMemorial");
if (!Ad || !Ad.gerar) { t.msg = { k: "erro", t: "Memorial: módulo não carregado (js/hidmemorial.js)." }; vd(); return null; }
var Bd = Ma(), Cd;
try { Cd = Ad.gerar(Pa(), { obra: { nome: Bd.obra.nome || "", endereco: Bd.obra.local || "", cliente: Bd.obra.clienteNome || "" }, responsavel: { nome: Bd.d.responsavel || "", titulo: Bd.d.titulo || "", crea: Bd.d.crea || "" }, nomesAmbientes: $c(),
empresa: { nome: Bd.d.nome || "", cnpj: Bd.d.cnpj || "", logoDataUrl: Bd.logo || "" }, documento: { revisao: "R00", data: new Date() },
materiais: eb(M()) || [], icones: j("HidPecas") ? HidPecas.iconesEmCache(gb) : {}, criterios: kb() }); }
catch (Gd) { t.msg = { k: "erro", t: "O memorial falhou: " + (Gd && Gd.message ? Gd.message : Gd) }; vd(); return null; }
if (!Cd || !Cd.ok) { t.msg = { k: "erro", t: "Memorial: " + ((Cd && Cd.motivo) || "não foi possível gerar") }; vd(); return null; }
Cd.html = ab(Cd.html);
t.memorialHtml = Cd.html; t.memorial = { titulo: Cd.titulo, secoes: Cd.secoes.length, tabelas: Cd.tabelas, divergencias: e(Cd.avisos).length };
if (a.TesteModulo && TesteModulo.marcarHtml) { var Dd = TesteModulo.marcarHtml(Cd.html, "modela:hidraulica"); if (Dd == null) { vd(); return null; } Cd.html = Dd; }
var Ed = null;
try { var Fd = new Blob([Cd.html], { type: "text/html;charset=utf-8" }); Ed = a.open ? a.open(URL.createObjectURL(Fd), "_blank") : null; } catch (Gd) { Ed = null; }
if (!Ed) La("memorial-hidrossanitario.html", Cd.html, "text/html;charset=utf-8");
t.msg = { k: e(Cd.avisos).length ? "aviso" : "ok", t: "Memorial gerado (" + Cd.secoes.length + " seções, " + Cd.tabelas + " tabelas)" + (e(Cd.avisos).length ? " com " + e(Cd.avisos).length + " divergência(s) interna(s): conferir" : "") + (Ed ? ". Aberto em outra janela: imprima ou salve em PDF." : ". Baixado como HTML: abra e imprima.") };
vd();
return Cd;
}
function nb() {
t.portaTrava = false;
if (!db()) { t.portaTrava = ob(function () { jb(fb, nb); }, "gerar as planilhas"); return false; }
var Ad = j("HidPlanilhas"), Bd = typeof ExcelOrc !== "undefined" ? ExcelOrc : j("ExcelOrc"), Cd = M(), Dd = j("BimInst");
if (!Ad || !Ad.escrever) { t.msg = { k: "erro", t: "Planilhas: módulo não carregado (js/hidplanilhas.js)." }; vd(); return false; }
if (!Bd || !Bd.ensureExcelJS) { t.msg = { k: "erro", t: "O gerador de planilha (ExcelJS) não está disponível." }; vd(); return false; }
Bd.ensureExcelJS(function () {
if (!db()) { ob(nb, "gerar as planilhas"); return; }
var Ed = j("HidPecas"), Fd = null; Cd = M();
try { Fd = Cd && Dd ? Dd.qto(Cd.estado, Cd.avaliarFam) : null; } catch (Nd) { Fd = null; }
var Gd = Ma(), Hd = j("OrcModeloUI"), Id = Hd && Hd.precosSinapi ? Hd.precosSinapi().then(function (Nd) { return Nd; }, function () { return null; }) : Promise.resolve(null);
var Jd = Pa(), Kd = cb(Cd), Ld = bb(), Md = eb(Cd) || [];
Id.then(function (Nd) { return Ad.escrever(Jd, Fd, { conferenciaDn: Kd, ressalva: Ld, nomesAmbientes: $c(), ExcelJS: a.ExcelJS, materiais: Ed && Ed.comPrecos ? Ed.comPrecos(Md, Nd) : Md,
obra: { nome: Gd.obra.nome || "", endereco: Gd.obra.local || "", cidade: Gd.obra.cidade || "" }, responsavel: { nome: Gd.d.responsavel || "", crea: Gd.d.crea || "" }, documento: { revisao: "R00" }, familias: Cd ? e(Cd.estado.familias) : [], icones: Ed ? Ed.iconesEmCache(Ed.TAMANHOS[0]) : {} }); }).then(function (Nd) {
La("dimensionamento-hidrossanitario.xlsx", Nd, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
t.msg = { k: "ok", t: "Planilhas geradas (dimensionamento-hidrossanitario.xlsx)." }; vd();
}, function (Nd) { t.msg = { k: "erro", t: "As planilhas falharam: " + (Nd && Nd.message ? Nd.message : Nd) }; vd(); });
});
return true;
}
function ob(Ad, Bd) {
var Cd = a.UI, Dd = Oa();
if (!Dd.bloqueia || !Cd || !Cd.modal) return false;
var Ed = [{ texto: "Cancelar", classe: "ghost", onClick: function () { Cd.fecharModal(); } }], Fd;
function Gd() { if (!ob(Ad, Bd)) Ad(); }
var Hd = Dd.motivo === "abaixoDoExigido" ? Ua(Dd.pendentes) : la();
function Id() { h("O cálculo mudou com a janela aberta: confira a lista de novo.", "aviso"); Gd(); }
if (Dd.motivo === "abaixoDoExigido") {
Ed.push({ texto: "Trocar para os calculados", classe: "ghost", onClick: function () { Cd.fecharModal(); rb(Dd.pendentes, Ad, Bd, Hd); } });
Ed.push({ texto: "Gerar com os diâmetros do desenho", classe: "primary", onClick: function () { Cd.fecharModal(); if (Wa(Hd)) Gd(); else Id(); } });
Fd = '<p style="font-size:13px" data-hid="trava-dn">' + d(Dd.texto) + "</p>" + pb(Dd.pendentes, false) +
'<p style="font-size:12.5px;color:var(--text-dim,#666)">Gerando com o desenho, o documento registra "DN adotado pelo projetista" e a diferença.</p>';
} else {
if (Dd.confirmavel) Ed.push({ texto: "Emitir com diâmetros de água fria NÃO calculados — responsabilidade do RT", classe: "ghost", onClick: function () {
Cd.fecharModal();
if (Hd !== la()) { Id(); return; }
if ($a()) { h("Emissão confirmada pelo RT: a água fria sai com o DN do desenho, sem dimensionamento. A ressalva vai no memorial, no manual e nas planilhas.", "aviso"); Gd(); }
} });
Fd = '<p style="font-size:13px" data-hid="trava-dn">' + d(Dd.texto) + "</p>" +
'<p style="font-size:12.5px;color:var(--text-dim,#666)">' + d(Dd.confirmavel ? "Informe a alimentação (caixa d'água ou rede pública com a pressão) no painel do hidrossanitário e dimensione, ou confirme a emissão por conta do RT." : "Para " + Bd + " é preciso o cálculo.") + "</p>";
}
Cd.modal("Diâmetros do hidrossanitário", Fd, Ed);
return true;
}
function pb(Ad, Bd) {
return '<div style="max-height:320px;overflow:auto"><table class="tbl" data-hid="dn-lista" style="font-size:12px"><thead><tr>' + (Bd ? "<th></th>" : "") + "<th>Trecho</th><th>Sistema</th><th>DN do desenho</th><th>DN exigido</th><th>Motivo do cálculo</th></tr></thead><tbody>" +
Ad.map(function (Cd) { return "<tr>" + (Bd ? '<td><input type="checkbox" data-hid-troca="' + d(Cd.id) + '"></td>' : "") + "<td>" + d(Cd.id) + "</td><td>" + d(Cd.sistemaNome) + "</td><td>" + Cd.desenhado + "</td><td><b>" + Cd.exigido + "</b></td><td>" + d(Cd.motivo) + "</td></tr>"; }).join("") + "</tbody></table></div>";
}
function qb(Ad) {
var Bd = Pa(), Cd = {}; e(Ad).forEach(function (Ed) { Cd[String(Ed)] = 1; });
var Dd = e(Bd && Bd.dnAdotado).filter(function (Ed) { return Cd[Ed.id]; }).map(function (Ed) { return { op: "instAlterar", id: Ed.id, dn: Ed.exigido }; });
return Dd.length ? Fa(Dd, "Diâmetros trocados", true, true) : false;
}
function rb(Ad, Bd, Cd, Dd) {
var Ed = a.UI;
if (Dd == null || Dd !== Ua(Va())) { h("O cálculo mudou com a janela aberta: confira a lista de novo.", "aviso"); if (!ob(Bd, Cd)) Bd(); return; }
Ed.modal("Trocar para os calculados", '<p style="font-size:13px">Marque os trechos que você quer trocar. Os não marcados ficam como foram desenhados.</p>' + pb(Ad, true), [
{ texto: "Voltar", classe: "ghost", onClick: function () { Ed.fecharModal(); ob(Bd, Cd); } },
{ texto: "Trocar os marcados", classe: "primary", onClick: function () {
var Fd = [], Gd = b && b.querySelectorAll ? b.querySelectorAll("[data-hid-troca]") : [], Hd;
for (Hd = 0; Hd < Gd.length; Hd++) if (Gd[Hd].checked) Fd.push(Gd[Hd].getAttribute("data-hid-troca"));
Ed.fecharModal();
if (Dd !== Ua(Va())) { h("O cálculo mudou com a janela aberta: nada foi trocado. Confira a lista de novo.", "aviso"); if (!ob(Bd, Cd)) Bd(); return; }
if (!qb(Fd)) { h(Fd.length ? ((t.msg && t.msg.t) || "Não consegui trocar os diâmetros.") : "Nenhum trecho marcado: nada mudou.", "aviso"); ob(Bd, Cd); return; }
h("Diâmetros trocados em " + Fd.length + " trecho(s). Ctrl+Z desfaz.", "ok");
if (!ob(Bd, Cd)) Bd();
} }
]);
}
function sb() {
t.portaTrava = false;
if (!db()) { t.portaTrava = ob(sb, "gerar as pranchas"); return false; }
var Ad = j("HidPranchasUI");
if (Ad && Ad.abrir && a.UI && a.UI.modal) {
var Bd = Ma(), Cd = M();
return Ad.abrir({ resultado: Pa(), modelo: { estado: Cd.estado, avaliarFam: Cd.avaliarFam }, pavimentos: N(), empresa: Bd.d || {}, obra: Bd.obra || {}, logo: Bd.logo || null,
obraKey: String((a.Gestao && a.Gestao._bimSel) || "geral"), obraId: String((a.Gestao && a.Gestao._bimSel) || "") });
}
var Dd = j("HidPranchas"), Ed = M();
if (!Dd || !Dd.gerar) { t.msg = { k: "erro", t: "Pranchas: módulo não carregado (js/hidpranchas.js)." }; vd(); return false; }
var Fd = Ma(), Gd, Hd;
try {
Gd = Dd.gerar(Pa(), { estado: Ed.estado, avaliarFam: Ed.avaliarFam }, { pavimentos: N(), empresa: Fd.d && Fd.d.nome ? Fd.d : "", responsavel: Fd.d.responsavel || "", registro: Fd.d.crea || "", tituloProfissional: Fd.d.titulo || "",
obra: Fd.obra.nome || "", proprietario: Fd.obra.clienteNome || "", contratante: Fd.obra.clienteNome || "", local: Fd.obra.local || "", logo: Fd.logo || null });
Hd = Gd && Gd.ok ? Dd.exportar(Gd, "pdf") : null;
} catch (Id) { t.msg = { k: "erro", t: "As pranchas falharam: " + (Id && Id.message ? Id.message : Id) }; vd(); return false; }
if (!Gd || !Gd.ok) { t.msg = { k: "erro", t: "Pranchas: " + e(Gd && Gd.avisos).join(" ") }; vd(); return false; }
if (!Hd) { t.msg = { k: "erro", t: "Pranchas geradas, mas o conversor para PDF (js/svgpdf.js) não está disponível." }; vd(); return false; }
La("projeto-hidrossanitario.pdf", Hd, "application/pdf");
t.msg = { k: e(Gd.avisos).length ? "aviso" : "ok", t: "Pranchas geradas: " + Gd.folhas.length + " folha(s) em PDF" + (e(Gd.avisos).length ? " — " + e(Gd.avisos).length + " aviso(s) da emissão: conferir" : "") + "." };
vd();
return true;
}
var tb = ["alturaEnchimento", "alturaRamalAF", "peDireito"];
var ub = { alturaEnchimento: "Enchimento do piso (m)", alturaRamalAF: "Ramal de água na parede (m)", peDireito: "Pé-direito (m)" };
var vb = { esgoto: "Esgoto (tubo de queda)", ventilacao: "Ventilação (coluna)", agua_fria: "Água fria (coluna)" };
function wb(Ad, Bd) {
var Cd = [], Dd = j("BimInst");
if (!Ad || !Dd) return Cd;
try {
Dd.rede(Ad.estado, Ad.avaliarFam).trechos.forEach(function (Ed) {
if (Ed.sistema !== Bd || Math.abs(Ed.p1.x - Ed.p2.x) > Dd.TOL || Math.abs(Ed.p1.z - Ed.p2.z) > Dd.TOL || Math.abs(Ed.p1.y - Ed.p2.y) <= Dd.TOL) return;
Cd.push({ id: Ed.id, x: Ed.p1.x, z: Ed.p1.z, yBase: Math.min(Ed.p1.y, Ed.p2.y), yTopo: Math.max(Ed.p1.y, Ed.p2.y) });
});
} catch (Ed) {}
return Cd;
}
function xb(Ad) {
var Bd = j("HidRota"), Cd = { aparelhos: [], pecas: [] };
if (!Bd || !Ad) return Cd;
try { var Dd = Bd.entradaDoModelo(Ad.estado, Ad.avaliarFam, {}); Cd.aparelhos = Dd.aparelhos; Cd.pecas = Dd.pecas; } catch (Ed) {}
return Cd;
}
function yb(Ad) { return Ad.filter(function (Bd) { return !t.rota.sel || t.rota.sel[Bd.id] !== false; }); }
function zb(Ad, Bd) {
var Cd = wb(Ad, Bd), Dd = Cd.filter(function (Ed) { return Ed.id === t.rota.dest[Bd]; })[0] || Cd[0];
if (!Dd) return null;
return { tipo: Bd === "esgoto" ? "tubo_queda" : "coluna", id: Dd.id, x: Dd.x, z: Dd.z, yBase: Dd.yBase, yTopo: Dd.yTopo, existente: true };
}
function Ab(Ad, Bd) {
var Cd = [], Dd = {};
Bd.forEach(function (Ed) { Dd[Ed.id] = 1; });
e(Ad && Ad.estado.familias).forEach(function (Ed) { if (Dd[Ed.id] && isFinite(Ed.y)) Cd.push(Ed.y); });
return Cd.length ? Math.min.apply(null, Cd) : 0;
}
function Bb() {
var Ad = j("BimInst"), Bd = c(), Cd = [];
try { Cd = Bd && Bd.editarOps ? Bd.editarOps() : []; if (a.BimEdit && BimEdit.achatar) Cd = BimEdit.achatar(Cd); } catch (Dd) {}
return e(Cd).filter(function (Dd) { return Dd && Ad && Ad.ehOp && Ad.ehOp(Dd.op); });
}
function Cb(Ad) {
var Bd = j("HidRota"), Cd = xb(Ad), Dd = yb(Cd.aparelhos.concat(Cd.pecas)), Ed = Dd.map(function (Kd) { return Kd.id; }), Fd = {};
Ed.forEach(function (Kd) { Fd[Kd] = "1"; });
var Gd = f(t.rota.piso, null); if (Gd == null) Gd = Ab(Ad, Cd.aparelhos);
var Hd = { terreo: !!t.rota.terreo, atravessarViga: !!t.rota.atravessarViga };
Object.keys(t.rota.params).forEach(function (Kd) { var Ld = f(t.rota.params[Kd], null); if (Ld != null) Hd[Kd] = Ld; });
var Id = {}; ["esgoto", "ventilacao", "agua_fria"].forEach(function (Kd) { var Ld = zb(Ad, Kd); if (Ld) Id[Kd] = Ld; });
var Jd = Bd.entradaDoModelo(Ad.estado, Ad.avaliarFam, { so: Ed, grupoDe: Fd, grupos: [{ id: "1", piso: Gd }], destinos: Id, piso: Gd, parametros: Hd, opsModelo: Bb() });
Jd.pecas = Jd.pecas.filter(function (Kd) { return Ed.indexOf(Kd.id) >= 0; });
return Jd;
}
function Db() {
var Ad = M(), Bd = j("HidRota");
if (!Bd) { t.msg = { k: "erro", t: "Traçado automático: módulo não carregado (js/hidrota.js)." }; vd(); return null; }
if (!Ad) { t.msg = { k: "erro", t: "Abra o BIM para traçar." }; vd(); return null; }
var Cd = null;
try { Cd = Bd.propor(Cb(Ad)); } catch (Dd) { t.msg = { k: "erro", t: "O traçado falhou: " + (Dd && Dd.message ? Dd.message : Dd) }; vd(); return null; }
Eb(null);
t.rota.res = Cd; t.rota.opsNaProposta = Ad.ops; t.rota.aplicada = null; t.rota.sug = false; t.msg = null;
vd();
return Cd;
}
function Eb(Ad) {
var Bd = c(), Cd = Ad == null || !t.rota.res ? null : t.rota.res.opcoes[Ad], Dd = Cd ? Ad : null;
if (t.rota.previaI === Dd) return;
t.rota.previaI = Dd;
try { t.rota.previa = Bd && Bd.editarPreviaInst ? Bd.editarPreviaInst(Cd ? Cd.ops : null) : null; } catch (Ed) { t.rota.previa = null; }
}
function Fb(Ad) {
var Bd = c(), Cd = M(), Dd = t.rota.res && t.rota.res.opcoes[Ad];
if (!Dd || !Bd || !Bd.editarLote || !Cd) return false;
if (Cd.ops !== t.rota.opsNaProposta) { t.msg = { k: "aviso", t: "O modelo mudou depois da proposta: proponha de novo antes de aplicar." }; vd(); return false; }
Eb(null);
var Ed = Bd.editarLote({ op: "lote", id: "hid-rota-" + String(new Date().getTime()), origem: "hidrota", ops: JSON.parse(JSON.stringify(Dd.ops)) });
if (!Ed) { t.msg = { k: "erro", t: "O editor recusou o traçado." }; vd(); return false; }
var Fd = M(), Gd = 0, Hd = j("BimInst");
try { Gd = Hd.verificar(Fd.estado, Fd.avaliarFam).itens.filter(function (Id) { return Id.tipo === "inclinacao"; }).length; } catch (Id) {}
t.rota.aplicada = Ad; t.rota.opsNaProposta = Fd.ops; t.rota.sug = true; t.rota.avisosInclinacao = Gd;
t.rota.idsAplicados = Dd.ops.map(function (Id) { return Id.id; }).filter(function (Id) { return Id != null; });
t.resultado = null; t.opsNoCalculo = null; ia(null);
t.msg = { k: Gd ? "aviso" : "ok", t: "Traçado aplicado: " + Dd.nome + " (" + Dd.ops.length + " operações, uma entrada de desfazer). O modelador acusa " + Gd + " aviso(s) de inclinação. Próximo passo: Dimensionar." };
vd();
return true;
}
function Gb(Ad) {
var Bd = c(), Cd = M(); if (!Bd || !Bd.selecao || !Cd) return false;
var Dd = e(Bd.selecao().uids).map(function (Id) { return String(Id).replace(/^edit:/, ""); });
if (Ad === "aparelhos") {
var Ed = xb(Cd), Fd = Ed.aparelhos.concat(Ed.pecas);
var Gd = Fd.filter(function (Id) { return Dd.indexOf(Id.id) >= 0; });
if (!Gd.length) { t.msg = { k: "aviso", t: "Nenhum aparelho do modelo está selecionado no 3D." }; vd(); return false; }
t.rota.sel = {}; Fd.forEach(function (Id) { t.rota.sel[Id.id] = Dd.indexOf(Id.id) >= 0; });
t.msg = { k: "info", t: Gd.length + " aparelho(s) escolhido(s) pela seleção do 3D." };
} else {
var Hd = false;
["esgoto", "ventilacao", "agua_fria"].forEach(function (Id) { wb(Cd, Id).forEach(function (Jd) { if (Dd.indexOf(Jd.id) >= 0) { t.rota.dest[Id] = Jd.id; Hd = true; } }); });
t.msg = Hd ? { k: "info", t: "Destino escolhido pela seleção do 3D." } : { k: "aviso", t: "Selecione no 3D um tubo vertical (tubo de queda ou coluna)." };
}
vd();
return true;
}
function Hb(Ad) {
var Bd = j("HidRota"), Cd = '<div data-hid="rota" style="margin-top:12px;border-top:1px solid rgba(127,127,127,.25);padding-top:8px"><b>Traçado por opções (avançado)</b>';
if (!Bd) return Cd + '<p class="muted" style="font-size:12px">Traçado automático: módulo não carregado (js/hidrota.js).</p></div>';
var Dd = xb(Ad), Ed = Dd.aparelhos.concat(Dd.pecas);
Cd += '<p class="muted" style="font-size:11.5px;margin:2px 0 6px">Escolha os aparelhos do ambiente e para onde o esgoto, a ventilação e a água vão. O sistema propõe até três traçados (parede, piso, forro) e mostra por que cada um.</p>';
if (!Ed.length) return Cd + '<p class="muted" style="font-size:12px">Nenhum aparelho com ponto de ligação no modelo: coloque bacia, lavatório, chuveiro etc. (biblioteca abaixo).</p></div>';
Cd += '<div data-hid="rota-aparelhos" style="display:flex;gap:10px;flex-wrap:wrap;font-size:12px;margin:4px 0">' + Ed.map(function (Id) {
var Jd = !t.rota.sel || t.rota.sel[Id.id] !== false;
return '<label style="display:flex;align-items:center;gap:4px"><input type="checkbox" data-hid-campo="rota:sel:' + d(Id.id) + '"' + (Jd ? " checked" : "") + "> " + d(i(Id.aparelho || Id.peca || Id.id)) + ' <span class="muted">(' + d(Id.id) + ")</span></label>";
}).join("") + '<button class="btn sm ghost" data-hid="rota-sel-3d" title="Usa os aparelhos que estão selecionados no 3D">Usar seleção do 3D</button></div>';
Cd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">';
["esgoto", "ventilacao", "agua_fria"].forEach(function (Id) {
var Jd = wb(Ad, Id), Kd = zb(Ad, Id);
Cd += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:150px;flex:1"><span>' + d(vb[Id]) + '</span><select class="inp" data-hid-campo="rota:dest:' + Id + '">' +
(Jd.length ? Jd.map(function (Ld) { return '<option value="' + d(Ld.id) + '"' + (Kd && Kd.id === Ld.id ? " selected" : "") + ">" + d(Ld.id + " (" + g(Ld.x, 2) + "; " + g(Ld.z, 2) + ")") + "</option>"; }).join("") : '<option value="">nenhum no modelo</option>') + "</select></label>";
});
Cd += '<button class="btn sm ghost" data-hid="rota-dest-3d" style="align-self:flex-end" title="Usa o tubo vertical selecionado no 3D">Usar seleção do 3D</button></div>';
Cd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' + Mb("Piso acabado (cota, m)", "rota:piso", t.rota.piso !== "" ? t.rota.piso : g(Ab(Ad, Dd.aparelhos), 2));
tb.forEach(function (Id) { Cd += Mb(ub[Id], "rota:geo:" + Id, t.rota.params[Id] != null && t.rota.params[Id] !== "" ? t.rota.params[Id] : g(Bd.GEO[Id], 2)); });
Cd += '<label style="font-size:12px;display:flex;align-items:center;gap:4px"><input type="checkbox" data-hid-campo="rota:terreo"' + (t.rota.terreo ? " checked" : "") + "> Térreo (sobre o solo)</label>" +
'<label style="font-size:12px;display:flex;align-items:center;gap:4px"><input type="checkbox" data-hid-campo="rota:viga"' + (t.rota.atravessarViga ? " checked" : "") + "> Permitir furo em viga</label></div>";
Cd += '<button class="btn sm primary" data-hid="rota-propor">Propor traçados</button>';
var Fd = t.rota.res; if (!Fd) return Cd + "</div>";
var Gd = Ad && t.rota.opsNaProposta != null && Ad.ops !== t.rota.opsNaProposta;
if (Gd) Cd += '<div data-hid="rota-obsoleta" style="border:1px solid ' + q.aviso + ';border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px"><b>O modelo mudou depois da proposta.</b> Proponha de novo antes de aplicar.</div>';
if (Fd.fixture) Cd += '<div style="border:1px solid ' + q.falha + ';border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px"><b>TABELAS DE TESTE — NÃO É NORMA.</b></div>';
if (!Fd.opcoes.length) Cd += '<p data-hid="rota-sem" style="font-size:12px;margin:6px 0"><b>Nenhum traçado fechou.</b> Veja abaixo o motivo de cada estratégia.</p>';
Fd.opcoes.forEach(function (Id, Jd) {
var Kd = t.rota.aplicada === Jd;
Cd += '<div data-rota-op="' + Jd + '" data-hid="rota-opcao" style="border:1px solid rgba(127,127,127,.4);border-radius:10px;padding:8px 10px;margin:8px 0"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>Opção ' + Id.ordem + " — " + d(Id.nome) + "</b><span>" +
'<button class="btn sm" data-hid="rota-previa" data-i="' + Jd + '" title="Mostra esta opção no 3D (também aparece ao passar o mouse sobre o cartão)">Ver no 3D</button> ' +
'<button class="btn sm primary" data-hid="rota-aplicar" data-i="' + Jd + '"' + (Gd || t.rota.aplicada != null ? " disabled" : "") + ">" + (Kd ? "Aplicada" : "Aplicar esta opção") + "</button></span></div>" +
'<p style="font-size:12px;margin:4px 0">' + g(Id.comprimento, 2) + " m de tubo · " + Id.conexoes + " conexões · custo relativo " + g(Id.custoRelativo, 2) + (Id.ordem === 1 ? " (a mais barata)" : "") + " · travessias: " + Id.travessias.parede + " parede, " + Id.travessias.laje + " laje, " + Id.travessias.viga + " viga</p>" +
'<details style="font-size:12px"><summary style="cursor:pointer">Por que esta opção</summary><ul style="margin:4px 0;padding-left:18px">' + e(Id.justificativa).map(function (Nd) { return "<li>" + d(Nd) + "</li>"; }).join("") + "</ul></details>";
var Ld = e(Id.problemas).length ? Id.problemas : e(Id.avisos).map(function (Nd) { return { texto: Nd, elementos: [] }; });
var Md = Ld.map(function (Nd, Od) {
var Pd = Nd.acao && Nd.acao.tipo ? Nd.acao : null, Qd = e(Nd.elementos).length ? e(Nd.elementos) : (Kd ? e(t.rota.idsAplicados) : []);
return { tipo: "rota" + Jd + "-" + Od, titulo: Nd.texto || String(Nd), gravidade: "aviso", pecas: Qd,
solucoes: Pd ? [{ id: "r" + Jd + "_" + Od, texto: Ec(Pd) }] : [{ id: "n" + Od, texto: "confira o ponto indicado e ajuste à mão, ou escolha outra opção" }] };
});
if (Md.length && j("ProblemaCard")) Cd += ProblemaCard.lista(Md, { titulo: "Avisos desta opção (" + Md.length + ")", prefixoIndice: "r" + Jd + "_", acoes: function (Nd) { return /^r\d+_\d+$/.test(String(Nd.id)) ? Nd.texto : false; }, gravidade: "aviso" });
if (e(Id.pendencias).length) Cd += '<ul style="font-size:12px;margin:4px 0;padding-left:18px">' + Id.pendencias.map(function (Nd) { return "<li><b>não verificado: falta " + d(Nd.chave) + "</b> — " + d(Nd.motivo) + "</li>"; }).join("") + "</ul>";
Cd += "</div>";
});
if (e(Fd.descartadas).length) Cd += '<div data-hid="rota-descartadas" style="font-size:12px;margin:6px 0"><b>Estratégias descartadas</b><ul style="margin:4px 0;padding-left:18px">' + Fd.descartadas.map(function (Id) { return "<li><b>" + d(Id.nome) + ":</b> " + d(Id.motivo) + "</li>"; }).join("") + "</ul>" +
(j("ProblemaCard") ? ProblemaCard.lista(Fd.descartadas.map(function (Id, Jd) { return { tipo: "descartada" + Jd, titulo: Id.nome + ": " + Id.motivo, gravidade: "aviso", pecas: e(Id.elementos), solucoes: Id.acao && Id.acao.tipo ? [{ id: "d" + Jd, texto: Ec(Id.acao) }] : [] }; }).filter(function (Id) { return Id.pecas.length || Id.solucoes.length; }),
{ titulo: "Estratégias descartadas: o que fazer", prefixoIndice: "d", acoes: function (Id) { return /^d\d+$/.test(String(Id.id)) ? Id.texto : false; }, gravidade: "aviso" }) : "") + "</div>";
var Hd = e(Fd.pendencias).filter(function (Id) { return !/^rota\.estrategia\./.test(Id.chave); });
if (Hd.length) Cd += '<div data-hid="rota-pend" style="font-size:12px;margin:6px 0"><b>Não verificado (' + Hd.length + ')</b><ul style="margin:4px 0;padding-left:18px">' + Hd.slice(0, o).map(function (Id) { return "<li>falta " + d(Id.chave) + " — " + d(Id.motivo) + "</li>"; }).join("") + "</ul></div>";
if (t.rota.sug) Cd += '<p style="font-size:12px;margin:6px 0">Traçado aplicado. <button class="btn sm primary" data-hid="dimensionar">Dimensionar agora</button></p>';
return Cd + "</div>";
}
function Ib() {
if (t._indice) return t._indice;
var Ad = j("HidFamilias"), Bd = { itens: [], fabricantes: [], familias: [] }, Cd = {};
if (!Ad) return Bd;
try {
Ad.todas().forEach(function (Dd) {
Bd.familias.push({ id: Dd.id, nome: Dd.nome });
e(Dd.tipos).forEach(function (Ed) {
if (Ed.oculta || Ed.legado) return;
var Fd = String((Ed.valores && Ed.valores.Fabricante) || "");
Bd.itens.push({ fam: Dd.id, famNome: Dd.nome, tipo: Ed.id, nome: Ed.nome, fab: Fd, conferir: !!(Ed.valores && Ed.valores.A_conferir) });
if (Fd && !Cd[Fd]) { Cd[Fd] = 1; Bd.fabricantes.push(Fd); }
});
});
Bd.fabricantes.sort();
} catch (Dd) {}
t._indice = Bd;
return Bd;
}
function Jb(Ad, Bd) {
var Cd = a.FamiliaUI, Dd = Cd && Cd.obter ? Cd.obter(Ad) : null;
if (!Dd) { t.msg = { k: "erro", t: "A biblioteca de famílias não tem " + Ad + " (js/familiaui.js)." }; vd(); return false; }
if (Bd && e(Dd.tipos).length && !e(Dd.tipos).some(function (Ed) { return Ed.id === Bd; })) { t.msg = { k: "erro", t: "O tipo escolhido não existe mais na família " + Dd.nome + ": nada foi colocado (o motor não troca o modelo por outro em silêncio)." }; vd(); return false; }
Cd.colocar(Dd, Bd);
t.msg = { k: "info", t: "Clique no modelo para colocar: " + Dd.nome + "." };
vd();
return true;
}
var Kb = { ok: "atende", reprovado: "não atende", pendente: "não verificado", nao_aplicavel: "não se aplica", recomendacao: "acima do recomendado" };
function Lb(Ad) {
var Bd = Ad === "ok" ? "ok" : (Ad === "reprovado" ? "erro" : "alerta");
return a.Modulo && Modulo.pilula ? Modulo.pilula(Kb[Ad] || Ad, Bd) : '<span style="font-weight:600;color:' + fa(Ad) + '">' + d(Kb[Ad] || Ad) + "</span>";
}
function Mb(Ad, Bd, Cd, Dd) {
return '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:120px;flex:1"><span>' + d(Ad) + '</span><input class="inp" data-hid-campo="' + d(Bd) + '" value="' + d(Cd) + '" inputmode="decimal"' + (Dd || "") + "></label>";
}
function Nb(Ad) {
var Bd = O(), Cd = '<div data-hid="programa"><b>Programa de necessidades</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">';
Cd += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:200px;flex:2"><span>Uso da edificação</span><select class="inp" data-hid-campo="uso">' +
Bd.map(function (Ed) { return '<option value="' + d(Ed) + '"' + (Ed === t.uso ? " selected" : "") + ">" + d(i(Ed)) + "</option>"; }).join("") + "</select></label>";
Cd += Mb("Pavimentos", "v:pavimentos", t.valores.pavimentos);
P(t.uso).forEach(function (Ed) { Cd += Mb(Q(Ed), "v:" + Ed, R(Ed)); });
Cd += Mb("População (se já definida)", "populacao", t.populacao, ' placeholder="calculada pela norma"');
Cd += "</div>";
Cd += '<p class="muted" style="font-size:11.5px;margin:2px 0 6px">Valores iniciais de porte: confirme os da sua obra. A população e as quantidades vêm das tabelas de norma; o que não está nelas aparece como pendência.</p>';
var Dd = ea(Ad);
if (!Dd) return Cd + '<p class="muted" style="font-size:12px">Quadro de aparelhos indisponível (motores do programa não carregados).</p></div>';
if (Dd.populacao && Dd.populacao.valor != null) Cd += '<p style="font-size:12px;margin:4px 0">População: <b>' + g(Dd.populacao.valor, 0) + "</b>" + (Dd.consumoDiario && Dd.consumoDiario.L != null ? " · consumo diário: <b>" + g(Dd.consumoDiario.L, 0) + " L</b>" : "") +
(Dd.reservacao && Dd.reservacao.minimo_L != null ? " · reservação mínima: <b>" + g(Dd.reservacao.minimo_L, 0) + " L</b>" : "") + "</p>";
else Cd += '<p style="font-size:12px;margin:4px 0">População: <b>não verificado</b> — ' + d(e(Dd.populacao && Dd.populacao.passos).join(" ") || "informe a população ou complete o porte") + "</p>";
Cd += '<table class="tbl" data-hid="quadro" style="font-size:12px;margin:4px 0 8px"><thead><tr><th>Aparelho</th><th>Exigido</th><th>No modelo</th><th>Situação</th><th>Fonte</th><th></th></tr></thead><tbody>';
if (!e(Dd.aparelhosMinimos).length) Cd += '<tr><td colspan="6" class="muted">Sem aparelhos mínimos tabelados para este uso: não verificado.</td></tr>';
e(Dd.aparelhosMinimos).forEach(function (Ed, Fd) {
var Gd = j("HidPrograma") ? HidPrograma.grupo(Ed.aparelho) : Ed.aparelho, Hd = Ed.fonte && (Ed.fonte.doc || Ed.fonte.norma) ? (Ed.fonte.doc || Ed.fonte.norma) + (Ed.fonte.pagina ? ", p. " + Ed.fonte.pagina : "") : "sem fonte";
var Id = Ed.falta > 0 && r[Gd] ? '<button class="btn sm" data-hid="colocar-grupo" data-grupo="' + d(Gd) + '" title="' + d("Arma a colocação de " + Ed.falta + " " + i(Ed.aparelho).toLowerCase()) + '">Corrigir: colocar</button>' : "";
Cd += "<tr><td>" + d(i(Ed.aparelho)) + '</td><td title="' + d(Ed.regra) + '">' + (Ed.exigido == null ? "—" : Ed.exigido) + "</td><td>" + Ed.noModelo + "</td><td>" +
(Ed.exigido == null ? Lb("pendente") : (Ed.falta > 0 ? '<span style="color:' + q.falha + ';font-weight:600">faltam ' + Ed.falta + "</span>" : Lb("ok"))) + '</td><td style="font-size:11px">' + d(Hd) + "</td><td>" + Id + "</td></tr>";
});
return Cd + "</tbody></table></div>";
}
function Ob(Ad) {
var Bd = S(Ad), Cd = W(Ad), Dd = '<div data-hid="alimentacao"><b>Alimentação</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">';
Dd += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:200px;flex:2"><span>Origem da água</span><select class="inp" data-hid-campo="alim:tipo">' +
'<option value="reservatorio"' + (t.alim.tipo === "reservatorio" ? " selected" : "") + ">Reservatório (superior, por gravidade)</option>" +
'<option value="rede_publica"' + (t.alim.tipo === "rede_publica" ? " selected" : "") + ">Rede pública (com pressão)</option></select></label>";
if (t.alim.tipo === "rede_publica") {
Dd += Mb("Pressão disponível (kPa)", "alim:pressao_kpa", t.alim.pressao_kpa, ' placeholder="informe"');
Dd += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:200px;flex:2"><span>Ponto de entrada (ponta de tubo de água fria)</span><select class="inp" data-hid-campo="alim:ponto">' +
(Cd.length ? Cd.map(function (Ed) { return '<option value="' + d(Ed.rot) + '"' + (Ed.rot === t.alim.ponto ? " selected" : "") + ">" + d(Ed.rot) + "</option>"; }).join("") : '<option value="">nenhuma ponta livre no modelo</option>') + "</select></label>";
} else {
Dd += Mb("Nível d'água mínimo (m)", "alim:nivelAgua", t.alim.nivelAgua, ' placeholder="cota da saída (conservador)"') + Mb("Nível d'água máximo (m)", "alim:nivelAguaMax", t.alim.nivelAguaMax, ' placeholder="caixa cheia (opcional)"');
[["mínimo", f(t.alim.nivelAgua, null)], ["máximo", f(t.alim.nivelAguaMax, null)]].forEach(function (Ed) {
var Fd = U(Ad, Ed[1]); if (!Fd) return;
Dd += '<span data-hid="nivel-fora" style="flex-basis:100%;font-size:12px;color:' + q.falha + '">O nível ' + Ed[0] + " (" + g(Ed[1], 2) + " m) não entra na conta: a caixa vai de " + g(Fd.y0, 2) + " a " + g(Fd.y1, 2) + " m.</span>";
});
if (Bd.length > 1) Dd += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:200px;flex:2"><span>Reservatório que alimenta</span><select class="inp" data-hid-campo="alim:conector">' +
Bd.map(function (Ed) { return '<option value="' + d(Ed.conector) + '"' + (Ed.conector === t.alim.conector ? " selected" : "") + ">" + d(Ed.id + " (" + Ed.famId + ")") + "</option>"; }).join("") + "</select></label>";
else if (!Bd.length) Dd += '<span class="muted" style="font-size:12px;align-self:center">Nenhum reservatório no modelo: coloque uma caixa-d\'água (biblioteca abaixo) ou use a rede pública.</span>';
}
Dd += "</div>";
Dd += '<label style="font-size:12px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-hid-campo="rec:ligado"' + (t.rec.ligado ? " checked" : "") + "> Reservatório inferior + recalque (bomba)</label>";
if (t.rec.ligado) {
Dd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' + Mb("Nível mínimo da sucção (m)", "rec:nivelSuccao", t.rec.nivelSuccao) + Mb("Nível de chegada (m)", "rec:nivelChegada", t.rec.nivelChegada) + Mb("Cota da bomba (m)", "rec:cotaBomba", t.rec.cotaBomba) +
Mb("Trechos da sucção (ids)", "rec:trechosSuccao", t.rec.trechosSuccao) + Mb("Trechos do recalque (ids)", "rec:trechosRecalque", t.rec.trechosRecalque) + "</div>" +
'<p class="muted" style="font-size:11.5px;margin:2px 0">Sem curva de bomba cadastrada, a escolha da bomba fica como "não verificado: falta a curva".</p>';
}
return Dd + "</div>" + ba(Ad);
}
var Pb = {};
function Qb() {
var Ad = j("HidNormas"), Bd = {}, Cd = [];
try { e(Ad.linhas("ap.intensidade.localidade")).forEach(function (Dd) { if (Dd.localidade && !Bd[Dd.localidade]) { Bd[Dd.localidade] = 1; Cd.push(Dd.localidade); } }); } catch (Dd) {}
try { e(Ad.linhas("ap.idf")).forEach(function (Dd) { if (Dd.localidade && !Bd[Dd.localidade]) { Bd[Dd.localidade] = 1; Cd.push(Dd.localidade); Pb[Dd.localidade] = 1; } }); } catch (Dd) {}
return Cd;
}
function Rb() {
var Ad = j("HidNormas"), Bd = [];
try { e(Ad.linhas("in.it01.classificacao_ocupacao")).forEach(function (Cd) { if (Cd.divisao) Bd.push({ divisao: Cd.divisao, rot: Cd.divisao + " — " + Cd.descricao + " (grupo " + Cd.grupo + ")" }); }); } catch (Cd) {}
return Bd;
}
function Sb(Ad) { return Ad && Ad.dados && Ad.dados.fichaTecnicaComoImpressa ? Ad.dados.fichaTecnicaComoImpressa : (Ad && Ad.dados) || {}; }
function Tb(Ad) { var Bd = String(Ad == null ? "" : Ad).replace(",", ".").match(/-?\d+(\.\d+)?/); return Bd ? Number(Bd[0]) : null; }
function Ub(Ad, Bd) { var Cd = Sb(Ad), Dd = Object.keys(Cd).filter(function (Ed) { return Bd.test(Ed); })[0]; return Dd ? Tb(Cd[Dd]) : null; }
function Vb(Ad) {
var Bd = j("HidCatalogo"), Cd = [];
try { e(Bd.itens({ tipo: Ad })).forEach(function (Dd) { Cd.push(Dd); }); } catch (Dd) {}
return Cd;
}
function Wb(Ad) { var Bd = Ad && Ad.fonte || {}; return (Bd.arquivo || Bd.json || "catálogo") + (Bd.pagina ? ", p. " + Bd.pagina : ""); }
function Xb(Ad) {
var Bd = [], Cd = Ad && Ad.estado || {};
function Dd(Ed) { var Fd = 0, Gd, Hd = Ed.length; for (Gd = 0; Gd < Hd; Gd++) { var Id = Ed[Gd], Jd = Ed[(Gd + 1) % Hd]; Fd += Id[0] * Jd[1] - Jd[0] * Id[1]; } return Math.abs(Fd) / 2; }
e(Cd.telhados).forEach(function (Ed) {
var Fd = e(Ed && Ed.contorno).map(function (Gd) { return Array.isArray(Gd) ? [Number(Gd[0]), Number(Gd[1])] : [Number(Gd && Gd.x), Number(Gd && Gd.z)]; });
if (Fd.length >= 3 && Fd.every(function (Gd) { return isFinite(Gd[0]) && isFinite(Gd[1]); })) Bd.push({ id: String(Ed.id), area_m2: Dd(Fd), origem: "telhado" });
});
e(Cd.coberturas).forEach(function (Ed) {
if (!Ed) return;
var Fd = Math.abs((Number(Ed.x1) - Number(Ed.x0)) * (Number(Ed.z1) - Number(Ed.z0)));
if (isFinite(Fd) && Fd > 0) Bd.push({ id: String(Ed.id), area_m2: Fd, origem: "cobertura" });
});
return Bd;
}
function Yb() { var Ad = N(); if (Ad.length < 2) return null; var Bd = Ad.map(function (Cd) { return Cd.cota; }); return Math.max.apply(null, Bd) - Math.min.apply(null, Bd); }
function Zb(Ad) {
var Bd = j("HidAQTraco"); if (!Bd || !Bd.aquecedores || !Ad || !Ad.estado) return [];
var Cd; try { Cd = e(Bd.aquecedores(Ad.estado, Ad.avaliarFam)); } catch (Fd) { return []; }
if (Cd.length < 2) return Cd;
var Dd = {}, Ed = j("BimInst");
try { e(Ed.rede(Ad.estado, Ad.avaliarFam).conectoresLivres).forEach(function (Fd) { if (Fd.sistema === "agua_quente") Dd[String(Fd.famInst)] = 1; }); } catch (Fd) {}
return Cd.filter(function (Fd) { return !Dd[String(Fd.f.id)]; }).concat(Cd.filter(function (Fd) { return Dd[String(Fd.f.id)]; }));
}
function _b() { return t.aq.auto === undefined ? !t.aq.ligado : !!t.aq.auto; }
function $b(Ad) {
var Bd = {}, Cd = Zb(Ad); Object.keys(t.aq).forEach(function (Id) { Bd[Id] = t.aq[Id]; });
Bd.modelo = Cd; Bd.auto = _b(); if (!Bd.auto) return Bd;
Bd.ligado = Cd.length > 0; if (!Cd.length) return Bd;
var Dd = Cd[0], Ed = Cd.filter(function (Id) { return !!Id.acumulacao === !!Dd.acumulacao; }), Fd = 0, Gd = 0, Hd = false;
Bd.tipo = Dd.acumulacao ? "acumulacao" : "passagem"; Bd.energia = Dd.gas ? "gas" : "eletrico"; Bd.tempoRecuperacao = "";
Bd.aquecedor = Dd.acumulacao ? "" : String(Dd.f.tipoId || "").replace(/^t-/, "");
Ed.forEach(function (Id) { var Jd = Id.valores || {}, Kd = f(Jd.Potencia_kW, null) != null ? f(Jd.Potencia_kW, 0) : f(Jd.Potencia_W, 0) / 1000; Fd += f(Jd.Volume_L, 0); if (Kd > 0) Gd += Kd; else Hd = true; });
Bd.volume = Dd.acumulacao && Fd > 0 ? Fd : ""; Bd.potencia_kW = Dd.acumulacao && !Hd ? Gd : null;
return Bd;
}
function ac(Ad) {
if (!_b()) { t.aq.auto = false; return; }
var Bd = $b(Ad); ["ligado", "tipo", "energia", "aquecedor", "coletor", "tempoRecuperacao", "volume"].forEach(function (Cd) { t.aq[Cd] = Bd[Cd]; }); t.aq.auto = false;
}
function bc(Ad) {
var Bd = Ad.valores || {}, Cd = f(Bd.Potencia_kW, null) != null ? f(Bd.Potencia_kW, 0) : f(Bd.Potencia_W, 0) / 1000;
return Ad.nome + (Bd.Fabricante ? " " + Bd.Fabricante : "") + (Bd.Codigo ? " " + Bd.Codigo : "") + (f(Bd.Volume_L, 0) > 0 ? ", " + g(Bd.Volume_L, 0) + " L" : "") + (Cd > 0 ? ", " + g(Cd, 1) + " kW" : "");
}
function cc(Ad) {
function Bd(Fd) { var Gd, Hd; for (Gd = 0; Gd < Fd.length; Gd++) { Hd = Ub(Ad, Fd[Gd]); if (Hd != null) return Hd; } return null; }
var Cd = Bd([/Vazão de água/i, /^vazaoDeltaT20_Lmin$/]), Dd = Bd([/Pressão de água.*mínima/i, /^pressaoMinimaAcionamento_mca$/, /^pressaoMin_mca$/]), Ed = { nome: Ad.codigo, vazao_l_min: Cd, fonte: Wb(Ad) };
if (Dd != null) Ed.pressaoMin_kpa = Dd * 9.80665;
return Ed;
}
function dc(Ad) { return Vb(Ad === "eletrico" ? "aquecedor_eletrico_passagem" : "aquecedor_gas_passagem"); }
function ec(Ad) {
var Bd = e(Ad && Ad.estado && Ad.estado.instalacoes && Ad.estado.instalacoes.trechos).filter(function (Cd) { return Cd && Cd.sistema === "agua_quente"; });
return { total: Bd.length, falta: Bd.filter(function (Cd) { return Cd.isolamento !== true; }).map(function (Cd) { return String(Cd.id); }) };
}
function fc(Ad) {
var Bd = $b(Ad || M()); if (!Bd.ligado) return null;
var Cd = { uso: t.uso, aquecimento: { tipo: Bd.tipo, energia: Bd.tipo === "solar" ? "solar" : Bd.energia } }, Dd;
if (f(Bd.tempoRecuperacao, null) != null) Cd.aquecimento.tempoRecuperacao_h = f(Bd.tempoRecuperacao, null);
else if (Bd.tipo === "acumulacao" && f(Bd.potencia_kW, 0) > 0) Cd.aquecimento.potencia_kW = f(Bd.potencia_kW, 0);
if (f(Bd.volume, null) != null) Cd.aquecimento.volumeAdotado_L = f(Bd.volume, null);
if (Bd.auto && Bd.volume) Cd.aquecimento.fonteVolume = "o aquecedor do modelo: " + bc(Bd.modelo[0]) + (Bd.modelo.length > 1 ? " e mais " + (Bd.modelo.length - 1) : "");
if (Bd.tipo === "passagem" && Bd.aquecedor) {
Dd = dc(Bd.energia).filter(function (Hd) { return Hd.id === Bd.aquecedor; })[0];
if (Dd) Cd.aquecedor = cc(Dd);
}
if (Bd.tipo === "passagem" && f(Bd.perda, null) != null) { Cd.aquecedor = Cd.aquecedor || {}; Cd.aquecedor.perda_kpa = f(Bd.perda, null); }
if (Bd.modelo.length) {
var Ed = Bd.modelo.map(function (Hd) { return { conector: String(Hd.aq.id), entradaAF: String(Hd.f.id) }; });
Cd.alimentacao = Ed[0]; if (Ed.length > 1) Cd.alimentacao.outros = Ed.slice(1);
}
if (Bd.tipo === "solar" && Bd.coletor) {
Dd = Vb("coletor_solar").filter(function (Hd) { return Hd.id === Bd.coletor; })[0];
if (Dd) { var Fd = Ub(Dd, /Área externa/i); if (Fd != null) Cd.aquecimento.coletorArea_m2 = Fd; }
}
if (Bd.limitador !== false) {
if (Bd.limitadorConfirmado === true) { Cd.limitador45 = true; Cd.fonteLimitador45 = "confirmado no projeto (misturador termostático ou válvula limitadora)"; }
else Cd.limitador45AConfirmar = true;
}
var Gd = ec(Ad || M());
if (Bd.isolamento === true) { Cd.isolamento = true; Cd.fonteIsolamento = "declarado no painel"; }
else if (Gd.total && !Gd.falta.length) { Cd.isolamento = true; Cd.fonteIsolamento = "lido do modelo (" + Gd.total + " trechos)"; }
else if (Gd.falta.length) Cd.isolamentoFalta = Gd.falta;
return Cd;
}
function gc(Ad) {
var Bd = t.ap; if (!Bd.ligado) return null;
var Cd = { situacao: Bd.situacao }, Dd = Xb(Ad);
if (Bd.cidade && Bd.cidade !== "__outra") { Cd.cidade = Bd.cidade; var Ed = oc(); if (Ed) Cd.avisoCidade = Ed; }
if (f(Bd.intensidade, null) != null) { Cd.intensidade_mm_h = f(Bd.intensidade, null); if (Bd.fonteIntensidade) Cd.fonteIntensidade = Bd.fonteIntensidade; }
if (Dd.length) Cd.areas = Dd.map(function (Fd) { return { id: Fd.id, area_m2: Fd.area_m2 }; });
else if (f(Bd.areaCobertura, null) != null) Cd.areas = [{ id: "cobertura", area_m2: f(Bd.areaCobertura, null) }];
e(Cd.areas).forEach(function (Fd) { if (t.destinosAP[Fd.id]) Fd.destino = { calha: t.destinosAP[Fd.id] }; });
return Cd;
}
function hc() { var Ad = N(); return Ad.length ? Ad : [{ nome: "Pavimento único" }]; }
function ic(Ad, Bd) {
var Cd = Ad && Ad.estado || {}, Dd = [], Ed = {};
e(Cd.instalacoes && Cd.instalacoes.pecas).forEach(function (Gd) { if (Gd && (Gd.peca === "hidrante_abrigo" || Gd.peca === "extintor" || Gd.peca === "chuveiro_automatico")) Dd.push({ id: String(Gd.id), tipo: Gd.peca === "extintor" ? "ext" : (Gd.peca === "chuveiro_automatico" ? "chu" : "hid"), x: Number(Gd.x), y: Number(Gd.y), z: Number(Gd.z) }); });
e(Cd.familias).forEach(function (Gd) { if (Gd && (Gd.famId === "hid-hidrante-abrigo" || Gd.famId === "hid-extintor" || Gd.famId === "hid-sprinkler")) Dd.push({ id: String(Gd.id), tipo: Gd.famId === "hid-extintor" ? "ext" : (Gd.famId === "hid-sprinkler" ? "chu" : "hid"), x: Number(Gd.x), y: Number(Gd.y), z: Number(Gd.z) }); });
var Fd = e(Bd).slice().sort(function (Gd, Hd) { return (Gd.cota == null ? 0 : Gd.cota) - (Hd.cota == null ? 0 : Hd.cota); });
Dd.forEach(function (Gd) {
if (!isFinite(Gd.x) || !isFinite(Gd.z)) return;
var Hd = null;
if (Fd.length === 1 || !isFinite(Gd.y)) Hd = Fd[0] && Fd[0].nome;
else Fd.forEach(function (Jd, Kd) { var Ld = Kd + 1 < Fd.length ? Fd[Kd + 1].cota : Infinity; if (Gd.y >= Jd.cota - 0.05 && Gd.y < Ld - 0.05) Hd = Jd.nome; });
if (Hd == null) return;
var Id = Ed[Hd] = Ed[Hd] || { hidrantes: [], extintores: [], chuveiros: [] };
(Gd.tipo === "ext" ? Id.extintores : (Gd.tipo === "chu" ? Id.chuveiros : Id.hidrantes)).push({ id: Gd.id, x: Gd.x, z: Gd.z });
});
return Ed;
}
function jc(Ad) {
var Bd = Ad.ch || {}, Cd = {};
if (Bd.risco) Cd.risco = Bd.risco;
if (Bd.metodo) Cd.metodo = Bd.metodo;
if (f(Bd.k, null) != null) Cd.k = f(Bd.k, null);
if (f(Bd.peDireito, null) != null) Cd.peDireito_m = f(Bd.peDireito, null);
if (f(Bd.defletor, null) != null) Cd.defletorTeto_mm = f(Bd.defletor, null);
if (f(Bd.areaSistema, null) != null) Cd.areaSistema_m2 = f(Bd.areaSistema, null);
var Dd = String(Bd.obstrucoes || "").split(/\n+/).map(function (Fd, Gd) { var Hd = Fd.split(";"); return { id: "o" + (Gd + 1), tipo: String(Hd[0] || "").trim(), a_mm: f(Hd[1], null), b_mm: f(Hd[2], null) }; }).filter(function (Fd) { return Fd.tipo && Fd.a_mm != null; });
if (Dd.length) Cd.obstrucoes = Dd;
var Ed = Object.keys(Cd).filter(function (Fd) { return Fd !== "metodo" || Cd.metodo !== "calculo"; });
return Ed.length ? Cd : null;
}
function kc(Ad) {
var Bd = t.inc; if (!Bd.ligado) return null;
var Cd = { ocupacao: Bd.ocupacao, area_m2: f(Bd.area, null), altura_m: f(Bd.altura, null), construidaAte2005: !!Bd.construidaAte2005 };
if (f(Bd.carga, null) != null) Cd.cargaIncendio_MJm2 = f(Bd.carga, null);
var Dd = N(); if (Dd.length) Cd.nPavimentos = Dd.length;
var Ed = f(Bd.nivelMax, null); if (Ed == null) Ed = f(t.alim.nivelAguaMax, null);
if (Ed != null) Cd.rede = { origem: { nivelMax_m: Ed } };
if (Bd.extintorCap) Cd.extintor = { capacidade: Bd.extintorCap };
var Fd = fd(Ad), Gd = ic(Ad, hc());
var Hd = hc().map(function (Jd, Kd) {
var Ld = { nome: Jd.nome, isencaoD2: !!Bd.d2[Kd] }; if (Jd.cota != null) Ld.cota = Jd.cota;
if (Gd[Jd.nome]) { if (Gd[Jd.nome].hidrantes.length) Ld.hidrantes = Gd[Jd.nome].hidrantes; if (Gd[Jd.nome].extintores.length) Ld.extintores = Gd[Jd.nome].extintores; if (Gd[Jd.nome].chuveiros.length) Ld.chuveiros = Gd[Jd.nome].chuveiros; }
if (f(Bd.ch.peDireito, null) != null) Ld.peDireito_m = f(Bd.ch.peDireito, null);
if (Fd[Jd.nome]) { Ld.poligono = Fd[Jd.nome].poligono; if (e(Fd[Jd.nome].acessos).length) Ld.acessos = Fd[Jd.nome].acessos; }
return Ld;
});
if (Hd.some(function (Jd) { return Jd.isencaoD2 || Jd.poligono || Jd.hidrantes || Jd.extintores || Jd.chuveiros || Jd.peDireito_m != null; })) Cd.pavimentos = Hd;
var Id = jc(Bd); if (Id) Cd.chuveiros = Id;
if (e(Bd.confirmacoes).length) Cd.confirmacoesRT = JSON.parse(JSON.stringify(Bd.confirmacoes));
return Cd;
}
function lc(Ad) { Ad = String(Ad == null ? "" : Ad).trim().toLowerCase(); return Ad.normalize ? Ad.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : Ad; }
function mc() {
var Ad = Ma().obra || {}, Bd = String(Ad.cidade || "").trim(), Cd = String(Ad.uf || "").trim().toUpperCase(), Dd;
if (!Bd) { Dd = /^\s*([^\/,]+?)\s*(?:\/|,| - )\s*([A-Za-z]{2})\s*$/.exec(String(Ad.local || "")); if (Dd) { Bd = Dd[1]; Cd = Dd[2].toUpperCase(); } }
return Bd ? Bd + (Cd ? "/" + Cd : "") : "";
}
function nc(Ad) {
var Bd = mc(), Cd = lc(Bd), Dd = (/\/([A-Z]{2})$/.exec(Bd) || [])[1];
var Ed = Bd ? Ad.filter(function (Gd) { return lc(Gd) === Cd; })[0] : null;
if (Ed) return Ed;
var Fd = Ad.indexOf("Barbacena/MG") >= 0 ? "Barbacena/MG" : (Ad[0] || "__outra");
return Dd && Dd !== "MG" ? (Ad.filter(function (Gd) { return Gd.slice(-3) === "/" + Dd; })[0] || Fd) : Fd;
}
function oc() {
if (t.ap.cidadeAuto !== true || !t.ap.cidade || t.ap.cidade === "__outra") return "";
var Ad = mc();
if (Ad && lc(Ad) === lc(t.ap.cidade)) return "";
return (Ad ? Ad + " não está nas tabelas de chuva" : "a obra não tem cidade no cadastro") + ": a conta usou a chuva de " + t.ap.cidade + ". Escolha a cidade de referência no campo Cidade ou informe a intensidade com a fonte";
}
function pc() {
var Ad = Qb(), Bd = Rb();
if (!t.ap.cidade || (t.ap.cidadeAuto === undefined && !t.ap.ligado && t.ap.cidade === "Barbacena/MG")) { t.ap.cidade = nc(Ad); t.ap.cidadeAuto = true; }
if (!t.inc.ocupacao) t.inc.ocupacao = (Bd.filter(function (Dd) { return Dd.divisao === "A-2"; })[0] || Bd[0] || {}).divisao || "";
if (t.inc.area === "") t.inc.area = t.valores.area_m2 != null ? t.valores.area_m2 : k.area_m2;
if (t.inc.altura === "") { var Cd = Yb(); if (Cd != null && Cd > 0) t.inc.altura = Math.round(Cd * 100) / 100; }
}
function qc(Ad, Bd, Cd, Dd) {
return '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:150px;flex:1"><span>' + d(Bd) + '</span><select class="inp" data-hid-campo="' + d(Ad) + '">' +
Dd.map(function (Ed) { return '<option value="' + d(Ed.v) + '"' + (String(Ed.v) === String(Cd) ? " selected" : "") + ">" + d(Ed.t) + "</option>"; }).join("") + "</select></label>";
}
function rc(Ad, Bd, Cd) { return '<label style="font-size:12px;display:flex;align-items:center;gap:6px;margin:4px 0"><input type="checkbox" data-hid-campo="' + Ad + '"' + (Cd ? " checked" : "") + "> <b>" + d(Bd) + "</b></label>"; }
function sc(Ad) {
var Bd = $b(Ad || M()), Cd = '<div data-hid="aq">' + rc("aq:ligado", "Água quente", Bd.ligado), Dd = Bd.modelo.length;
if (Dd) {
Cd += Bd.auto ? '<p class="muted" data-hid="aq-modelo" style="font-size:11.5px;margin:2px 0">Lido do modelo: ' + d(bc(Bd.modelo[0])) + (Dd > 1 ? " (e mais " + (Dd - 1) + ")" : "") + ". Mude qualquer campo para usar os seus valores.</p>"
: rc("aq:auto", "Seguir o aquecedor do modelo", false) + '<p class="muted" data-hid="aq-modelo" style="font-size:11.5px;margin:2px 0">No modelo: ' + d(bc(Bd.modelo[0])) + (Dd > 1 ? " (e mais " + (Dd - 1) + ")" : "") +
(Bd.ligado ? ". O cálculo usa os valores que você informou." : ". Com a água quente desligada a entrada do aquecedor fica sem consumo, e as pressões da água fria saem pendentes.") + "</p>";
}
if (!Bd.ligado) return Cd + "</div>";
Cd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
qc("aq:tipo", "Tipo de aquecimento", Bd.tipo, [{ v: "passagem", t: "Passagem (aquecedor instantâneo)" }, { v: "acumulacao", t: "Acumulação (reservatório térmico)" }, { v: "solar", t: "Solar (coletores)" }]);
if (Bd.tipo !== "solar") Cd += qc("aq:energia", "Energia", Bd.energia, [{ v: "gas", t: "Gás" }, { v: "eletrico", t: "Elétrico" }]);
if (Bd.tipo === "passagem") {
var Ed = dc(Bd.energia);
Cd += qc("aq:aquecedor", "Aquecedor do catálogo", Bd.aquecedor, [{ v: "", t: Ed.length ? "— escolha (sem escolha: não verificado) —" : "catálogo sem aquecedores" }].concat(Ed.map(function (Hd) { return { v: Hd.id, t: Hd.codigo + (Hd.fabricante ? " (" + Hd.fabricante + ")" : "") }; }))) +
Mb("Perda de carga no aquecedor (kPa)", "aq:perda", Bd.perda, ' placeholder="do catálogo do fabricante"');
} else if (Bd.tipo === "solar") {
var Fd = Vb("coletor_solar");
Cd += qc("aq:coletor", "Coletor solar do catálogo", Bd.coletor, [{ v: "", t: Fd.length ? "— escolha (sem escolha: não verificado) —" : "catálogo sem coletores" }].concat(Fd.map(function (Hd) { return { v: Hd.id, t: Hd.codigo + (Hd.fabricante ? " (" + Hd.fabricante + ")" : "") }; })));
} else Cd += Mb("Tempo de recuperação (h)", "aq:tempoRecuperacao", Bd.tempoRecuperacao, f(Bd.potencia_kW, 0) > 0 ? ' placeholder="calculado pela potência do aquecedor"' : ' placeholder="informe"') + Mb("Volume adotado (L)", "aq:volume", Bd.volume, ' placeholder="opcional: o menor comercial que atende"');
Cd += "</div>" + rc("aq:limitador", "Misturador termostático nos pontos de banho e lavatório (limita a 45 °C)", Bd.limitador !== false && Bd.limitadorConfirmado === true);
if (Bd.limitador !== false && Bd.limitadorConfirmado !== true) Cd += '<p class="muted" data-hid="aq-lim45-nota" style="font-size:11.5px;margin:2px 0">Sem marcar, o limitador sai como item a confirmar. Marque quando a peça estiver prevista.</p>';
var Gd = ec(Ad || M());
Cd += Gd.total && !Gd.falta.length ? '<p class="muted" data-hid="aq-isol" style="font-size:11.5px;margin:2px 0">Isolamento térmico: marcado em todos os ' + Gd.total + " trechos de água quente do modelo.</p>"
: rc("aq:isolamento", "Isolamento térmico em toda a rede de água quente", Bd.isolamento === true) + (Gd.falta.length ? '<p class="muted" data-hid="aq-isol" style="font-size:11.5px;margin:2px 0">No modelo, ' + Gd.falta.length + " de " + Gd.total + " trechos estão sem isolamento.</p>" : "");
return Cd + "</div>";
}
function tc(Ad) {
var Bd = t.ap, Cd = '<div data-hid="ap">' + rc("ap:ligado", "Águas pluviais", Bd.ligado);
if (!Bd.ligado) return Cd + "</div>";
var Dd = Qb(), Ed = Xb(Ad), Fd = Ed.reduce(function (Hd, Id) { return Hd + Id.area_m2; }, 0);
Cd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
qc("ap:cidade", "Cidade (tabela de intensidades)", Bd.cidade, Dd.map(function (Hd) { return { v: Hd, t: Pb[Hd] ? Hd + " (equação IDF)" : Hd }; }).concat([{ v: "__outra", t: "Outra cidade (informar a intensidade)" }])) +
qc("ap:situacao", "Situação (período de retorno)", Bd.situacao, [{ v: "cobertura", t: "Cobertura / terraço" }, { v: "pavimentada", t: "Área pavimentada" }, { v: "sem_extravasamento", t: "Sem extravasamento" }]);
var Gd = oc(); if (Gd) Cd += '<span data-hid="ap-cidade-aviso" style="flex-basis:100%;font-size:12px;color:' + q.falha + '">' + d(Gd.charAt(0).toUpperCase() + Gd.slice(1)) + ".</span>";
if (Bd.cidade === "__outra") Cd += Mb("Intensidade informada pelo projetista (mm/h)", "ap:intensidade", Bd.intensidade, ' placeholder="informe"') + Mb("Fonte da intensidade", "ap:fonteIntensidade", Bd.fonteIntensidade, ' placeholder="ex.: estudo, posto, ano"');
Cd += (Ed.length ? '<span class="muted" data-hid="ap-areas" style="font-size:12px;align-self:center;flex:2">Áreas lidas do modelo: ' + Ed.length + " (" + g(Fd, 1) + " m² em projeção horizontal)</span>" : Mb("Área de cobertura (m²)", "ap:areaCobertura", Bd.areaCobertura, ' placeholder="sem telhado no modelo: informe"')) + "</div>";
return Cd + "</div>";
}
function uc(Ad, Bd) {
var Cd = "cf-sug-" + String(Bd.pre).replace(/\W/g, "");
return '<div ' + Bd.raiz + ' style="font-size:12px;margin:6px 0"><b>Confirmações do RT</b> (item, justificativa, responsável — vão ao memorial)' +
e(Ad.confirmacoes).map(function (Dd, Ed) { return '<div ' + Bd.item + ' style="margin:2px 0">• ' + d(Dd.item) + " — " + d(Dd.justificativa) + " (" + d(Dd.responsavel) + ') <button class="btn sm ghost" ' + Bd.del + ' data-i="' + Ed + '">remover</button></div>'; }).join("") +
'<div style="display:flex;gap:8px;flex-wrap:wrap;margin:4px 0"><label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:120px;flex:1"><span>Item confirmado</span><input class="inp" ' + Bd.campo + '="' + Bd.pre + 'cfItem" value="' + d(Ad.cfItem) + '" list="' + Cd + '"></label>' +
'<datalist id="' + Cd + '">' + e(Bd.sugestoes).map(function (Dd) { return '<option value="' + d(Dd) + '">'; }).join("") + "</datalist>" +
vc("Justificativa", Bd.campo, Bd.pre + "cfJust", Ad.cfJust) + vc("Responsável", Bd.campo, Bd.pre + "cfResp", Ad.cfResp) +
'<button class="btn sm" ' + Bd.add + ' style="align-self:flex-end">Adicionar confirmação</button></div></div>';
}
function vc(Ad, Bd, Cd, Dd) { return '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:120px;flex:1"><span>' + d(Ad) + '</span><input class="inp" ' + Bd + '="' + d(Cd) + '" value="' + d(Dd) + '"></label>'; }
function wc(Ad) {
if (!String(Ad.cfItem).trim() || !String(Ad.cfJust).trim() || !String(Ad.cfResp).trim()) return "Confirmação do RT: informe o item, a justificativa e o responsável.";
Ad.confirmacoes.push({ item: String(Ad.cfItem).trim(), justificativa: String(Ad.cfJust).trim(), responsavel: String(Ad.cfResp).trim() }); Ad.cfItem = Ad.cfJust = Ad.cfResp = "";
return null;
}
function xc(Ad) {
var Bd = Ad.ch, Cd = t.resultado && t.resultado.sistemas && t.resultado.sistemas.incendio, Dd = Cd && Cd.chuveiros, Ed = Dd && Dd.risco && !Bd.risco;
var Fd = 0;
var Gd = ic(M(), hc()); Object.keys(Gd).forEach(function (Id) { Fd += e(Gd[Id].chuveiros).length; });
var Hd = '<details data-hid="inc-chuv"' + (Ed || Dd ? " open" : "") + ' style="margin:6px 0"><summary style="cursor:pointer;font-size:12.5px"><b>Chuveiros automáticos (NBR 10897:2020)</b></summary><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
qc("inc:ch:risco", "Classe de risco (vazio: sugestão do motor pela Tabela A.1)", Bd.risco, [{ v: "", t: "— sugestão do motor (Tabela A.1) —" }, { v: "leve", t: "leve" }, { v: "ordinario_1", t: "ordinário 1" }, { v: "ordinario_2", t: "ordinário 2" }, { v: "extra_1", t: "extra 1" }, { v: "extra_2", t: "extra 2" }]) +
qc("inc:ch:metodo", "Método", Bd.metodo, [{ v: "calculo", t: "por cálculo hidráulico" }, { v: "tabela", t: "por tabela (9.5)" }]) +
Mb("Fator K do chuveiro", "inc:ch:k", Bd.k, ' placeholder="catálogo do chuveiro"') + Mb("Pé-direito (m)", "inc:ch:peDireito", Bd.peDireito, ' placeholder="informe"') +
Mb("Distância do defletor ao teto (mm)", "inc:ch:defletor", Bd.defletor, ' placeholder="informe"') + Mb("Área do sistema (m²)", "inc:ch:areaSistema", Bd.areaSistema, ' placeholder="informe"') + "</div>" +
Lc("Obstruções (tipo ; a em mm ; b em mm, uma por linha — ex.: lateral ; 300 ; 200)", "inc:ch:obstrucoes", Bd.obstrucoes, "lateral ; 300 ; 200") +
'<p class="muted" style="font-size:12px;margin:4px 0">Chuveiros modelados lidos do modelo: ' + Fd + ' (peça chuveiro_automatico e família hid-sprinkler). A rede e os ramais do cálculo hidráulico saem "não verificado: falta a rede" até serem informados.</p>';
if (Ed) Hd += '<p data-hid="inc-risco-sug" style="font-size:12px;margin:4px 0">O motor sugeriu o risco <b>' + d(i(Dd.risco)) + '</b> (Tabela A.1). <button class="btn sm" data-hid="inc-risco-conf">Confirmar este risco</button></p>';
return Hd + "</details>";
}
function yc() {
var Ad = t.inc, Bd = '<div data-hid="inc">' + rc("inc:ligado", "Incêndio (ITs do CBMMG)", Ad.ligado);
if (!Ad.ligado) return Bd + "</div>";
Bd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
qc("inc:ocupacao", "Ocupação (Decreto 47.998/2020)", Ad.ocupacao, Rb().map(function (Fd) { return { v: Fd.divisao, t: Fd.rot }; })) +
Mb("Área total (m²)", "inc:area", Ad.area) + Mb("Altura (m)", "inc:altura", Ad.altura, ' placeholder="informe"') + Mb("Carga de incêndio (MJ/m²)", "inc:carga", Ad.carga, ' placeholder="só se a tabela pedir"') + "</div>" +
'<label style="font-size:12px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-hid-campo="inc:construidaAte2005"' + (Ad.construidaAte2005 ? " checked" : "") + "> Construída até 01/07/2005</label>";
Bd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' + Mb("Nível máximo da reserva (m)", "inc:nivelMax", Ad.nivelMax, ' placeholder="vazio: o nível máximo da água fria (mesma caixa)"') +
Mb("Capacidade do extintor especificado", "inc:extintorCap", Ad.extintorCap, ' placeholder="ex.: 2-A:20-B:C (do catálogo)"') + "</div>";
var Cd = hc();
if (Cd.length) Bd += '<div data-hid="inc-d2" style="font-size:12px;margin:4px 0"><b>Isenção D.2 da IT 17</b> (pavimento duplex, triplex, mezanino, sobreloja): ' + Cd.map(function (Fd, Gd) {
return '<label style="margin-right:10px"><input type="checkbox" data-hid-campo="inc:d2:' + Gd + '"' + (Ad.d2[Gd] ? " checked" : "") + "> " + d(Fd.nome) + "</label>"; }).join("") + "</div>";
Bd += xc(Ad);
var Dd = fd(M()), Ed = N().length ? N().filter(function (Fd) { return !Dd[Fd.nome]; }) : [{ nome: "o pavimento (o modelo não tem níveis)" }];
Bd += Ed.length ? '<p data-hid="inc-sempiso" style="font-size:12px;margin:4px 0;color:' + q.aviso + '"><b>não verificado: falta o piso de ' + Ed.map(function (Fd) { return d(Fd.nome); }).join(", ") + '</b> — a cobertura dos hidrantes precisa do contorno: desenhar o piso (ou os ambientes) do pavimento no modelo.</p>'
: (N().length ? '<p class="muted" data-hid="inc-comPiso" style="font-size:12px;margin:4px 0">Contorno e acessos dos pavimentos lidos do modelo.</p>' : "");
Bd += uc(Ad, { raiz: 'data-hid="inc-conf"', item: 'data-hid="inc-conf-item"', add: 'data-hid="inc-conf-add"', del: 'data-hid="inc-conf-del"', campo: "data-hid-campo", pre: "inc:", sugestoes: [] });
return Bd + "</div>";
}
function zc(Ad) { return '<div data-hid="sistemas"><b>Água quente, pluvial e incêndio</b>' + sc(Ad) + tc(Ad) + yc() + "</div>"; }
function Ac(Ad) {
Ad = e(Ad); if (!Ad.length) return "";
return '<ul style="font-size:12px;margin:2px 0 8px;padding-left:18px">' + Ad.slice(0, o).map(function (Bd) { return "<li><b>não verificado: falta " + d(Bd.chave) + "</b> — " + d(Bd.motivo) + "</li>"; }).join("") + "</ul>";
}
function Bc(Ad, Bd) {
function Cd(Dd) { return Bd.some(function (Ed) { return String(Dd).indexOf(Ed) === 0; }); }
return e(Ad.pendencias).filter(function (Dd) { return Cd(Dd.chave) || e(Dd.usadoEm).some(Cd); });
}
function Cc(Ad) {
var Bd = Ad && Ad.chuveiros; if (!Bd || Bd.exigido !== true) return Bd && Bd.exigido === false ? '<p data-hid="res-chuv" style="font-size:12px;margin:2px 0 6px">Chuveiros automáticos: não exigidos.</p>' : "";
var Cd = Bd.demanda || {};
return '<p data-hid="res-chuv" style="font-size:12px;margin:2px 0 6px"><b>Chuveiros (NBR 10897:2020)</b> ' + Lb(Bd.status === "calculado" ? "ok" : (Bd.status || "pendente")) + " risco " + d(i(Bd.risco || "não verificado")) + " · densidade " + (Bd.densidade != null ? g(Bd.densidade, 1) + " mm/min" : "não verificado") +
" × área " + (Bd.areaOperacao_m2 != null ? g(Bd.areaOperacao_m2, 0) + " m²" : "não verificado") + " · " + (Bd.nChuveirosArea != null ? Bd.nChuveirosArea + " chuveiro(s) na área" : "") + " · K " + (Bd.k != null ? Bd.k : "não verificado") +
" · reserva dos chuveiros " + (Ad.reserva && Ad.reserva.chuveiros_m3 != null ? g(Ad.reserva.chuveiros_m3, 2) + " m³" : "não verificado") + (Cd.duracao_min != null ? " (" + Cd.duracao_min + " min)" : "") + (Bd.hidraulico ? "" : " · cálculo hidráulico: não verificado: falta a rede") + "</p>";
}
function Dc(Ad) {
var Bd = "", Cd = Ad.sistemas && Ad.sistemas.agua_quente, Dd = Ad.sistemas && Ad.sistemas.pluvial, Ed = Ad.sistemas && Ad.sistemas.incendio, Fd;
if (Cd) {
Fd = Cd.aquecimento || {};
Bd += '<div data-hid="res-aq"><b>Água quente</b> ' + Lb(Cd.status === "vazio" ? "pendente" : Cd.status) + '<p style="font-size:12px;margin:2px 0 6px">' +
(Cd.consumo && Cd.consumo.volumeNecessario_L != null ? "volume necessário " + g(Cd.consumo.volumeNecessario_L, 0) + " L · " : "") + "aquecimento " + d(Fd.tipo || t.aq.tipo) +
(Fd.potencia_kW != null ? " · " + g(Fd.potencia_kW, 1) + " kW" : "") + (Fd.nAquecedores != null ? " · " + Fd.nAquecedores + " aquecedor(es)" : "") + (Fd.nColetores != null ? " · " + Fd.nColetores + " coletor(es)" : "") + " · " + e(Cd.trechos).length + " trecho(s) de rede</p>" +
e(Cd.avisos).filter(function (Md) { return /limitador de 45 °C a confirmar/.test(Md.texto || ""); }).map(function (Md) { return '<p data-hid="aq-lim45" style="font-size:12px;margin:2px 0 6px"><b>A confirmar:</b> ' + d(Md.texto) + ". " + d((Md.corrigir && Md.corrigir.texto) || "") + ".</p>"; }).join("") +
Ac(Bc(Ad, ["aq.", "entrada.aguaQuente", "água quente", "catalogo."])) + "</div>";
}
if (Dd) {
var Gd = Dd.intensidade || {};
Bd += '<div data-hid="res-ap"><b>Pluvial</b> ' + Lb(Dd.status === "vazio" ? "pendente" : Dd.status) + '<p style="font-size:12px;margin:2px 0 6px">' +
(Gd.valor_mm_h != null ? "intensidade " + g(Gd.valor_mm_h, 0) + " mm/h (" + d(Gd.origem || "") + (Gd.periodo_anos ? ", T = " + Gd.periodo_anos + " anos" : "") + ")" : "não verificado: falta a intensidade pluviométrica") +
" · " + e(Dd.areas).length + " área(s) · " + e(Dd.trechos).length + " condutor(es)</p>" + Ac(Bc(Ad, ["ap.", "ch.", "entrada.pluvial", "pluvial"])) + "</div>";
}
if (Ed) {
var Hd = Ed.enquadramento || {}, Id = Ed.resumo || {}, Jd = Ed.hidrantes || {}, Kd = Ed.reserva || {};
var Ld = ["extintores", "hidrantes_mangotinhos", "chuveiros_automaticos"].map(function (Md) { var Nd = (Hd.medidas || {})[Md]; return i(Md) + ": " + (!Nd ? "—" : Nd.exigido === true ? "exigido" : Nd.exigido === false ? "não exigido" : "não verificado"); });
Bd += '<div data-hid="res-inc"><b>Incêndio</b> ' + Lb(Ed.status === "vazio" ? "pendente" : Ed.status) + '<p style="font-size:12px;margin:2px 0 4px">' + d(Hd.divisao || "") + (Hd.descricao ? " — " + d(Hd.descricao) : "") + " · " + Ld.map(d).join(" · ") + "</p>" +
'<p style="font-size:12px;margin:2px 0 6px">hidrantes: ' + (Id.hidrantes != null ? Id.hidrantes : "—") + " · extintores: " + (Id.extintores != null ? Id.extintores : "—") + " · chuveiros: " + (Id.chuveiros != null ? Id.chuveiros : "—") +
" · reserva técnica de incêndio: " + (Kd.total_L != null ? g(Kd.total_L, 0) + " L" : "não verificado: falta a reserva") + (Jd.bomba && Jd.bomba.AMT_m != null ? " · AMT da bomba " + g(Jd.bomba.AMT_m, 1) + " m" : "") + "</p>" +
Cc(Ed) + Ac(e(Ed.pendencias)) + "</div>";
}
return Bd;
}
function Ec(Ad) {
if (Ad.tipo === "parametro") return "usar " + (Ad.campo || "o valor") + " = " + (Ad.sugerido != null ? Ad.sugerido : "o sugerido") + " e propor de novo";
if (Ad.tipo === "permitirFuroViga") return "permitir furo em viga e propor de novo";
return "selecionar a peça para ajustar";
}
function Fc(Ad, Bd) {
if (!Ad || !Ad.tipo) return false;
if (Ad.tipo === "parametro" && Ad.campo) {
if (Ad.sugerido == null) { t.msg = { k: "aviso", t: "Sem valor sugerido para " + Ad.campo + ": preencha o campo à mão." }; vd(); return false; }
t.rota.params[Ad.campo] = Ad.sugerido;
Db();
return true;
}
if (Ad.tipo === "permitirFuroViga") { t.rota.atravessarViga = true; Db(); return true; }
var Cd = e(Ad.ids).length ? Ad.ids : e(Bd);
if (j("ProblemaCard") && Cd.length) ProblemaCard.mostrarNo3D(Cd);
return true;
}
function Gc() {
var Ad = j("HidNormas"), Bd = {}, Cd = [];
try { e(Ad.linhas("ind.velocidade.recomendada")).forEach(function (Dd) { if (Dd.servico && !Bd[Dd.servico]) { Bd[Dd.servico] = 1; Cd.push(Dd.servico); } }); } catch (Dd) {}
return Cd;
}
function Hc(Ad) {
return String(Ad == null ? "" : Ad).split(/\n+/).map(function (Bd) { return Bd.split(/[;\t]/).map(function (Cd) { return f(Cd, null); }); }).filter(function (Bd) { return Bd.length >= 2 && Bd[0] != null && Bd[1] != null; });
}
function Ic() {
var Ad = t.tr; if (!Ad.ligado) return null;
var Bd = { tipo: Ad.tipo };
if (Ad.tipo === "eta") { if (f(Ad.vazao, null) != null) Bd.vazao_Ls = f(Ad.vazao, null); return Bd; }
if (Ad.padrao) Bd.padrao = Ad.padrao;
if (Ad.tipo === "ete") { if (f(Ad.tMedia, null) != null) Bd.temperatura_C = f(Ad.tMedia, null); return Bd; }
if (f(Ad.limpezaAnos, null) != null) Bd.limpeza_anos = f(Ad.limpezaAnos, null);
if (f(Ad.tMedia, null) != null || f(Ad.tMesFrio, null) != null) Bd.clima = { tMedia_C: f(Ad.tMedia, null), tMesFrio_C: f(Ad.tMesFrio, null) };
var Cd = {}, Dd = Hc(Ad.ensaios).map(function (Fd) { return { intervalo_min: Fd[0], rebaixamento_m: Fd[1] }; }), Ed = Hc(Ad.camadas).map(function (Fd) { return { K_min_m: Fd[0], H_m: Fd[1] }; });
if (Dd.length) Cd.ensaios = Dd;
if (f(Ad.percMedia, null) != null) Cd.percolacao_min_m = f(Ad.percMedia, null);
if (Ed.length) Cd.camadas = Ed;
if (Object.keys(Cd).length) Bd.infiltracao = Cd;
if (f(Ad.lencol, null) != null) Bd.lencol = { profundidade_m: f(Ad.lencol, null) };
return Bd;
}
function Jc(Ad) {
var Bd = j("BimInst"), Cd = null, Dd = {}, Ed = {}, Fd = 0, Gd = [], Hd = {}, Id = {};
try { Cd = Bd.rede(Ad.estado, Ad.avaliarFam); } catch (Md) { return null; }
function Jd(Md) {
var Nd = [Math.round(Md.x * 50), Math.round(Md.y * 50), Math.round(Md.z * 50)].join("/");
if (!Ed[Nd]) { Ed[Nd] = "N" + (Fd++); Dd[Ed[Nd]] = { cota: Md.y, x: Md.x, y: Md.y, z: Md.z }; }
return Ed[Nd];
}
e(Cd.trechos).forEach(function (Md) {
if (Md.sistema !== "industrial") return;
var Nd = Jd(Md.p1), Od = Jd(Md.p2); Hd[Nd] = (Hd[Nd] || 0) + 1; Id[Od] = (Id[Od] || 0) + 1;
Gd.push({ id: Md.id, de: Nd, para: Od, comprimento_m: Md.comprimento, dn: Md.dn });
});
if (!Gd.length) return null;
var Kd = Object.keys(Dd).filter(function (Md) { return Hd[Md] && !Id[Md]; })[0] || Gd[0].de;
var Ld = Object.keys(Dd).filter(function (Md) { return Md !== Kd && !Hd[Md]; }).map(function (Md) { return { id: "C-" + Md, no: Md }; });
return { origem: Kd, nos: Dd, trechos: Gd, consumidores: Ld };
}
function Kc(Ad) {
var Bd = t.ind; if (!Bd.ligado) return null;
var Cd = { fluido: { tipo: Bd.fluido }, material: Bd.material };
if (Bd.fluido === "vapor") Cd.fluido.estado = Bd.estado;
if (f(Bd.temperatura, null) != null) Cd.fluido.temperatura_C = f(Bd.temperatura, null);
if (f(Bd.pressao, null) != null) Cd.fluido.pressao_kPa = f(Bd.pressao, null);
if (Bd.servico) Cd.servico = Bd.servico;
var Dd = Jc(Ad); if (Dd) Cd.rede = Dd;
return Cd;
}
function Lc(Ad, Bd, Cd, Dd) { return '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:220px;flex:2"><span>' + d(Ad) + '</span><textarea class="inp" rows="3" data-hid-campo="' + d(Bd) + '" placeholder="' + d(Dd) + '">' + d(Cd) + "</textarea></label>"; }
function Mc() {
var Ad = t.tr, Bd = '<div data-hid="tr">' + rc("tr:ligado", "Tratamento (fossa, ETE ou ETA)", Ad.ligado);
if (!Ad.ligado) return Bd + "</div>";
Bd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
qc("tr:tipo", "Tipo", Ad.tipo, [{ v: "fossa", t: "Fossa séptica + filtro anaeróbio + sumidouro/vala" }, { v: "ete", t: "ETE (UASB)" }, { v: "eta", t: "ETA (floculador, decantador, filtros)" }]);
if (Ad.tipo === "eta") Bd += Mb("Vazão de projeto (L/s)", "tr:vazao", Ad.vazao, ' placeholder="informe"');
else {
Bd += qc("tr:padrao", "Padrão da residência", Ad.padrao, [{ v: "", t: "não informado (lado seguro)" }, { v: "alto", t: "alto" }, { v: "medio", t: "médio" }, { v: "baixo", t: "baixo" }]);
Bd += Mb("Temperatura média (°C)", "tr:tMedia", Ad.tMedia, ' placeholder="informe"');
if (Ad.tipo === "fossa") Bd += Mb("Temperatura do mês mais frio (°C) — K do tanque e T do filtro (Tabela D.1)", "tr:tMesFrio", Ad.tMesFrio, ' placeholder="informe"') + Mb("Intervalo de limpeza (anos)", "tr:limpezaAnos", Ad.limpezaAnos) +
Lc("Ensaio de percolação — leituras por cava (intervalo em min ; rebaixamento em m, uma por linha; mínimo 3) — NBR 17076, Anexo N", "tr:ensaios", Ad.ensaios, "ex.: 30 ; 0,05") +
Mb("ou taxa média de percolação da área (min/m)", "tr:percMedia", Ad.percMedia, ' placeholder="média das cavas"') + Lc("ou K médio por camadas (K em min/m ; espessura H em m, uma por linha)", "tr:camadas", Ad.camadas, "ex.: 40 ; 1,5") + Mb("Lençol freático (m)", "tr:lencol", Ad.lencol, ' placeholder="profundidade"');
}
Bd += "</div>";
if (Ad.tipo !== "eta") Bd += '<p class="muted" style="font-size:12px;margin:2px 0">A população vem do programa de necessidades (acima).</p>';
if (Ad.tipo === "fossa") Bd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' + Mb("Origem x (m)", "tr:ox", Ad.ox) + Mb("Origem y — geratriz da chegada (m)", "tr:oy", Ad.oy) + Mb("Origem z (m)", "tr:oz", Ad.oz) + "</div>";
return Bd + "</div>";
}
function Nc() {
var Ad = t.ind, Bd = '<div data-hid="ind">' + rc("ind:ligado", "Fluido industrial (ar comprimido, vapor, óleo, gás, água)", Ad.ligado);
if (!Ad.ligado) return Bd + "</div>";
Bd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
qc("ind:fluido", "Fluido", Ad.fluido, [{ v: "ar", t: "Ar comprimido" }, { v: "vapor", t: "Vapor" }, { v: "agua", t: "Água" }, { v: "oleo", t: "Óleo térmico" }, { v: "gn", t: "Gás natural" }, { v: "glp", t: "GLP" }, { v: "gas_ideal", t: "Outro gás (ideal)" }]);
if (Ad.fluido === "vapor") Bd += qc("ind:estado", "Estado", Ad.estado, [{ v: "saturado", t: "saturado" }, { v: "superaquecido", t: "superaquecido" }]);
Bd += Mb("Temperatura (°C)", "ind:temperatura", Ad.temperatura, ' placeholder="informe"') + Mb("Pressão manométrica na origem (kPa)", "ind:pressao", Ad.pressao, ' placeholder="informe"') +
qc("ind:material", "Material", Ad.material, [{ v: "aco_carbono", t: "Aço carbono" }, { v: "inox", t: "Aço inox" }, { v: "cobre", t: "Cobre" }, { v: "pead", t: "PEAD" }]) +
qc("ind:servico", "Serviço (velocidade recomendada)", Ad.servico, [{ v: "", t: "— escolha (sem escolha: não verificado) —" }].concat(Gc().map(function (Cd) { return { v: Cd, t: i(Cd) }; }))) + "</div>";
return Bd + '<p class="muted" style="font-size:12px;margin:2px 0">A rede é lida dos trechos do sistema "Fluidos industriais" do modelo; consumidores = pontas livres (informe vazão e pressão para fechar).</p></div>';
}
function Oc() { return '<div data-hid="sistemas2">' + Mc() + Nc() + "</div>"; }
function Pc(Ad) {
var Bd = null;
e(Ad && Ad.avisos).concat(e(Ad && Ad.problemas)).forEach(function (Cd) { var Dd = Cd && (Cd.corrigir && Cd.corrigir.acao || Cd.acao); if (!Bd && Dd && Dd.tipo === "trocarTipo") Bd = Dd; });
if (!Bd && Ad && Ad.status === "nao_aplicavel" && Ad.sistema === "tratamento") Bd = { tipo: "trocarTipo", para: "ete" };
return Bd;
}
function Qc(Ad) {
var Bd = Pc(Ad); if (!Bd) return "";
return '<p style="margin:2px 0 6px"><button class="btn sm primary" data-hid="tr-trocar" data-para="' + d(Bd.para || "ete") + '">Corrigir: trocar o tipo para ' + d(String(Bd.para || "ete").toUpperCase()) + " e dimensionar de novo</button></p>";
}
function Rc(Ad) { t.tr.tipo = Ad === "eta" || Ad === "fossa" ? Ad : "ete"; I(); return ta(); }
function Sc(Ad) {
var Bd = Ad.sistemas && Ad.sistemas.tratamento, Cd = Ad.sistemas && Ad.sistemas.industrial, Dd = "";
if (Bd) {
var Ed = e(Bd.unidades), Fd = Bd.contribuicao || {};
Dd += '<div data-hid="res-tr"><b>Tratamento</b> ' + Lb(Bd.status) + '<p style="font-size:12px;margin:2px 0 6px">' + (Fd.Qd_L != null ? "contribuição " + g(Fd.Qd_L, 0) + " L/dia" : "não verificado: falta a contribuição") + " · " + Ed.length + " unidade(s)" +
(Bd.linhasParalelas > 1 ? " · " + Bd.linhasParalelas + " linhas em paralelo" : "") + (Ed.length ? ": " + Ed.map(function (Gd) { return d(Gd.id); }).join(", ") : "") + "</p>" + (Bd.status === "nao_aplicavel" ? '<p data-hid="tr-fora" style="font-size:12px;margin:2px 0 6px;color:' + q.aviso + '"><b>Fora do escopo da NBR 17076</b> (vazão ou carga orgânica acima do limite do sistema): a fossa não se aplica.</p>' : "") +
e(Bd.avisos).filter(function (Gd) { return /regi[ãa]o arenosa/i.test(Gd.texto || ""); }).map(function (Gd) { return '<p data-hid="tr-arenosa" style="font-size:12px;margin:2px 0 6px">' + d(Gd.texto) + "</p>"; }).join("") +
Qc(Bd) + Ac(e(Bd.pendencias)) +
(Bd.sistema === "tratamento" ? '<button class="btn sm" data-hid="tr-aplicar" title="Põe tanques, filtro e disposição no modelo com as ligações; Ctrl+Z desfaz tudo de uma vez">Aplicar tanques no modelo</button>' : "") + "</div>";
}
if (Cd) {
Dd += '<div data-hid="res-ind"><b>Fluido industrial</b> ' + Lb(Cd.status) + '<p style="font-size:12px;margin:2px 0 6px">' + d(Cd.metodo || "método não verificado") + " · " + e(Cd.trechos).length + " trecho(s) · " + e(Cd.consumidores).length + " consumidor(es)" +
(Cd.aplicavel ? "" : " · o modelo desta instalação não aceita o sistema industrial") + "</p>" + Ac(e(Cd.pendencias)) + "</div>";
}
return Dd;
}
function Tc() {
var Ad = c(), Bd = j("HidTanques"), Cd = t.resultado && t.resultado.sistemas.tratamento;
if (!Cd || Cd.sistema !== "tratamento") { t.msg = { k: "aviso", t: "Dimensione o tratamento primeiro." }; vd(); return false; }
if (na()) return false;
if (!Bd || !Ad || !Ad.editarLote) { t.msg = { k: "erro", t: "O editor do BIM ou o módulo de tanques (js/hidtanques.js) não está disponível." }; vd(); return false; }
var Dd = e(Cd.unidades), Ed = Dd[0] && Dd[0].param || {}, Fd = Cd.disposicao || {};
var Gd = { x: f(t.tr.ox, 0), y: f(t.tr.oy, 0), z: f(t.tr.oz, 0) };
var Hd = Bd.opsConjunto(Dd, { origem: Gd, dn: Ed.DN_entrada, espacamento_m: Fd.espacamento_m, prefixo: "trat" });
if (!e(Hd.ops).length) { t.msg = { k: "aviso", t: "Nenhuma unidade com dimensões para pôr no modelo (não verificado)." + (e(Hd.avisos)[0] ? " " + Hd.avisos[0].texto : "") }; vd(); return false; }
var Id = Ad.editarLote({ op: "lote", id: "hid-trat-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(Hd.ops)) });
if (!Id) { t.msg = { k: "erro", t: "O editor recusou as unidades do tratamento." }; vd(); return false; }
t.msg = { k: e(Hd.pendencias).length ? "aviso" : "ok", t: "Tratamento aplicado: " + Hd.ops.length + " operação(ões) (unidades e ligações). Ctrl+Z desfaz tudo de uma vez." + (e(Hd.pendencias).length ? " Atenção: " + Hd.pendencias[0].motivo : "") };
vd();
return true;
}
var Uc = ["uso", "aq", "ap", "inc", "tr", "ind", "clima", "hidTemplate"];
function Vc() { var Ad = {}; Uc.forEach(function (Bd) { Ad[Bd] = JSON.parse(JSON.stringify(t[Bd] === undefined ? null : t[Bd])); }); return Ad; }
function Wc(Ad) {
Uc.forEach(function (Bd) {
if (Ad[Bd] === null || Ad[Bd] === undefined) { if (Bd === "clima" || Bd === "hidTemplate") t[Bd] = null; return; }
if (typeof Ad[Bd] === "object" && !Array.isArray(Ad[Bd]) && t[Bd] && typeof t[Bd] === "object") { Object.keys(Ad[Bd]).forEach(function (Cd) { t[Bd][Cd] = Ad[Bd][Cd]; }); } else t[Bd] = Ad[Bd];
});
}
function Xc() {
var Ad = j("HidTemplates");
if (!Ad || !Ad.aplicar) { t.msg = { k: "erro", t: "Templates: módulo não carregado (js/hidtemplates.js)." }; vd(); return null; }
if (!t.tpl.id) { t.msg = { k: "aviso", t: "Escolha o template por uso." }; vd(); return null; }
var Bd = Vc(), Cd = null;
try { Cd = Ad.aplicar(JSON.parse(JSON.stringify(Bd)), t.tpl.id); } catch (Dd) { t.msg = { k: "erro", t: "O template falhou: " + (Dd && Dd.message ? Dd.message : Dd) }; vd(); return null; }
if (!Cd || !Cd.ok) { t.msg = { k: "erro", t: "Template: " + e(Cd && Cd.erros).join("; ") }; vd(); return null; }
Wc(Cd.estado);
t.tpl.antes = Bd; t.tpl.mudancas = e(Cd.mudancas); t.tpl.decisoes = e(Cd.decisoes); t.tpl.nome = Cd.nome; t.tpl.avisos = e(Cd.avisos);
t.resultado = null; t.opsNoCalculo = null; ia(null); I();
t.msg = { k: "ok", t: "Template \"" + Cd.nome + "\" aplicado: " + t.tpl.mudancas.length + " campo(s) mudaram; as decisões abaixo são do RT. Dimensione de novo." };
vd();
return Cd;
}
function Yc() {
if (!t.tpl.antes) return false;
Wc(t.tpl.antes); t.tpl.antes = null; t.tpl.mudancas = []; t.tpl.decisoes = []; t.resultado = null; t.opsNoCalculo = null; ia(null); I();
t.msg = { k: "ok", t: "Template desfeito: a tela voltou ao estado de antes." }; vd();
return true;
}
function Zc() {
var Ad = j("HidTemplates");
if (!Ad || !Ad.paraOptpl) { t.msg = { k: "erro", t: "Templates: módulo não carregado (js/hidtemplates.js)." }; vd(); return false; }
if (!t.tpl.id) { t.msg = { k: "aviso", t: "Escolha o template por uso." }; vd(); return false; }
var Bd = null;
try { Bd = Ad.paraOptpl(t.tpl.id); } catch (Cd) { Bd = null; }
if (!Bd) { t.msg = { k: "erro", t: "Não consegui gerar o .optpl deste template." }; vd(); return false; }
La("template-" + t.tpl.id + ".optpl", Bd, "application/json;charset=utf-8");
t.msg = { k: "ok", t: "Template baixado: template-" + t.tpl.id + ".optpl (famílias, sistemas, opções e padrão de prancha do uso)." }; vd();
return true;
}
function _c() {
var Ad = j("HidTemplates"), Bd = [], Cd = '<div data-hid="templates"><b>Template por uso</b>';
try { Bd = Ad && Ad.lista ? e(Ad.lista()) : []; } catch (Ed) { Bd = []; }
if (!Bd.length) return Cd + '<p class="muted" style="font-size:12px;margin:4px 0">Templates indisponíveis (js/hidtemplates.js).</p></div>';
Cd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0;align-items:flex-end">' +
qc("tpl:id", "Uso da edificação", t.tpl.id, [{ v: "", t: "— escolha o uso —" }].concat(Bd.map(function (Ed) { return { v: Ed.id, t: Ed.nome }; }))) +
'<button class="btn sm primary" data-hid="tpl-aplicar">Aplicar template</button><button class="btn sm" data-hid="tpl-baixar" title="Baixa o template do uso como arquivo .optpl">Baixar template (.optpl)</button>' +
(t.tpl.antes ? '<button class="btn sm ghost" data-hid="tpl-desfazer">Desfazer template</button>' : "") + "</div>";
var Dd = Bd.filter(function (Ed) { return Ed.id === t.tpl.id; })[0];
if (Dd && Dd.descricao) Cd += '<p class="muted" style="font-size:12px;margin:2px 0">' + d(Dd.descricao) + "</p>";
if (e(t.tpl.mudancas).length) Cd += '<details data-hid="tpl-mudancas" style="font-size:12px;margin:4px 0"><summary>O que o template mudou (' + t.tpl.mudancas.length + ')</summary><ul style="margin:4px 0;padding-left:18px">' +
t.tpl.mudancas.map(function (Ed) { return "<li>" + d(Ed.campo) + ": " + d(JSON.stringify(Ed.de)) + " → <b>" + d(JSON.stringify(Ed.para)) + "</b></li>"; }).join("") + "</ul></details>";
if (e(t.tpl.decisoes).length) Cd += '<div data-hid="tpl-decisoes" style="font-size:12px;margin:4px 0;border:1px solid ' + q.aviso + ';border-radius:8px;padding:6px 10px"><b>Decisões que o RT confirma</b><ul style="margin:4px 0;padding-left:18px">' +
t.tpl.decisoes.map(function (Ed) { return "<li>" + d(typeof Ed === "string" ? Ed : (Ed.texto || Ed.item || JSON.stringify(Ed))) + "</li>"; }).join("") + "</ul></div>";
return Cd + "</div>";
}
function $c() { var Ad = M(), Bd = {}; e(Ad && Ad.estado && Ad.estado.ambientes).forEach(function (Cd) { if (Cd && Cd.id && Cd.nome) Bd[Cd.id] = Cd.nome; }); return Bd; }
function ad() {
var Ad = M(), Bd = {}, Cd = {};
e(Ad && Ad.estado && Ad.estado.instalacoes && Ad.estado.instalacoes.trechos).forEach(function (Dd) { var Ed = Dd.sistema + "|" + Dd.material; Bd[Ed] = (Bd[Ed] || 0) + 1; });
Object.keys(Bd).forEach(function (Dd) { var Ed = Dd.split("|")[0], Fd = Dd.split("|")[1]; if (!Cd[Ed] || Bd[Dd] > Bd[Ed + "|" + Cd[Ed]]) Cd[Ed] = Fd; });
return Cd;
}
function bd(Ad) {
var Bd = j("Carregar");
if (j("HidManualPecas") || !Bd || !Bd.grupo || !Bd.temGrupo || !Bd.temGrupo("hidficha")) { Ad(); return; }
Bd.grupo("hidficha").then(Ad, Ad);
}
function cd() {
t.portaTrava = false;
if (!db()) { t.portaTrava = ob(function () { bd(function () { jb(gb, cd); }); }, "gerar o manual"); return null; }
var Ad = j("HidManual");
if (!Ad || !Ad.gerar) { t.msg = { k: "erro", t: "Manual: módulo não carregado (js/hidmanual.js)." }; vd(); return null; }
var Bd = Ma(), Cd, Dd = !!(a.ClimCalcUI && ClimCalcUI.estado && ClimCalcUI.estado.resultado);
try { Cd = Ad.gerar(Pa(), { obra: { nome: Bd.obra.nome || "", endereco: Bd.obra.local || "", cidade: Bd.obra.cidade || "" }, documento: { revisao: "R00", data: new Date() },
responsavel: { nome: Bd.d.responsavel || "", crea: Bd.d.crea || "" }, materiais: ad(), clima: Dd,
pecas: eb(M()) || [], icones: j("HidPecas") ? HidPecas.iconesEmCache(gb) : {} }); }
catch (Hd) { t.msg = { k: "erro", t: "O manual falhou: " + (Hd && Hd.message ? Hd.message : Hd) }; vd(); return null; }
if (!Cd || !Cd.ok || !Cd.html) { t.msg = { k: "erro", t: "Manual: " + e(Cd && Cd.avisos).join(" ") }; vd(); return null; }
t.manualHtml = Cd.html; t.manual = { pendencias: e(Cd.pendencias).length, avisos: e(Cd.avisos).length };
if (a.TesteModulo && TesteModulo.marcarHtml) { var Ed = TesteModulo.marcarHtml(Cd.html, "modela:hidraulica"); if (Ed == null) { vd(); return null; } Cd.html = Ed; }
var Fd = null;
try { var Gd = new Blob([Cd.html], { type: "text/html;charset=utf-8" }); Fd = a.open ? a.open(URL.createObjectURL(Gd), "_blank") : null; } catch (Hd) { Fd = null; }
if (!Fd) La("manual-execucao-e-uso.html", Cd.html, "text/html;charset=utf-8");
t.msg = { k: t.manual.pendencias || t.manual.avisos ? "aviso" : "ok", t: "Manual de execução e uso gerado: " + t.manual.pendencias + " pendência(s) (fonte ou página não localizada) e " + t.manual.avisos + " aviso(s)" + (Fd ? ". Aberto em outra janela." : ". Baixado como HTML.") };
vd();
return Cd;
}
function dd(Ad) { return Array.isArray(Ad) ? { x: Number(Ad[0]), z: Number(Ad[1]) } : { x: Number(Ad && Ad.x), z: Number(Ad && Ad.z) }; }
function ed(Ad) {
var Bd = e(Ad).map(function (le) { return e(le).map(dd); }).filter(function (le) { return le.length >= 3 && le.every(function (me) { return isFinite(me.x) && isFinite(me.z); }); });
if (!Bd.length) return null;
var Cd = 1e-6, Dd = [], Ed = [];
function Fd(le, me) { for (var ne = 0; ne < me.length; ne++) if (Math.abs(me[ne] - le) < Cd) return; me.push(le); }
for (var Gd = 0; Gd < Bd.length; Gd++) {
var Hd = Bd[Gd];
for (var Id = 0; Id < Hd.length; Id++) {
var Jd = Hd[Id], Kd = Hd[(Id + 1) % Hd.length];
if (Math.abs(Jd.x - Kd.x) > Cd && Math.abs(Jd.z - Kd.z) > Cd) return null;
Fd(Jd.x, Dd); Fd(Jd.z, Ed);
}
}
Dd.sort(function (le, me) { return le - me; }); Ed.sort(function (le, me) { return le - me; });
function Ld(le, me, ne) { var oe = false; for (var pe = 0, qe = le.length - 1; pe < le.length; qe = pe++) { if ((le[pe].z > ne) !== (le[qe].z > ne) && me < (le[qe].x - le[pe].x) * (ne - le[pe].z) / (le[qe].z - le[pe].z) + le[pe].x) oe = !oe; } return oe; }
var Md = Dd.length - 1, Nd = Ed.length - 1, Od = [], Pd, Qd;
for (Pd = 0; Pd < Md; Pd++) { Od[Pd] = []; for (Qd = 0; Qd < Nd; Qd++) { var Rd = (Dd[Pd] + Dd[Pd + 1]) / 2, Sd = (Ed[Qd] + Ed[Qd + 1]) / 2; Od[Pd][Qd] = Bd.some(function (le) { return Ld(le, Rd, Sd); }); } }
function Td(le, me) { return le >= 0 && me >= 0 && le < Md && me < Nd && Od[le][me]; }
var Ud = [], Vd = [];
for (Pd = 0; Pd < Md; Pd++) { Ud[Pd] = []; for (Qd = 0; Qd < Nd; Qd++) Ud[Pd][Qd] = false; }
function Wd(le, me) { if (le >= 0 && me >= 0 && le < Md && me < Nd && !Od[le][me] && !Ud[le][me]) { Ud[le][me] = true; Vd.push([le, me]); } }
for (Pd = 0; Pd < Md; Pd++) { Wd(Pd, 0); Wd(Pd, Nd - 1); }
for (Qd = 0; Qd < Nd; Qd++) { Wd(0, Qd); Wd(Md - 1, Qd); }
while (Vd.length) { var Xd = Vd.pop(); Wd(Xd[0] + 1, Xd[1]); Wd(Xd[0] - 1, Xd[1]); Wd(Xd[0], Xd[1] + 1); Wd(Xd[0], Xd[1] - 1); }
var Yd = 0;
for (Pd = 0; Pd < Md; Pd++) for (Qd = 0; Qd < Nd; Qd++) if (!Od[Pd][Qd] && !Ud[Pd][Qd]) { Yd++; Od[Pd][Qd] = true; }
var Zd = {}, _d = [];
function $d(le, me) { return le + "," + me; }
function ae(le, me, ne, oe) { var pe = $d(le, me); (Zd[pe] = Zd[pe] || []).push([ne, oe]); _d.push(pe); }
for (Pd = 0; Pd < Md; Pd++) for (Qd = 0; Qd < Nd; Qd++) {
if (!Od[Pd][Qd]) continue;
if (!Td(Pd, Qd - 1)) ae(Pd, Qd, Pd + 1, Qd);
if (!Td(Pd + 1, Qd)) ae(Pd + 1, Qd, Pd + 1, Qd + 1);
if (!Td(Pd, Qd + 1)) ae(Pd + 1, Qd + 1, Pd, Qd + 1);
if (!Td(Pd - 1, Qd)) ae(Pd, Qd + 1, Pd, Qd);
}
if (!_d.length) return null;
var be = [], ce = _d[0].split(",").map(Number), de = ce.slice(), ee = 0;
do {
be.push(ce);
var fe = (Zd[$d(ce[0], ce[1])] || []).shift();
if (!fe) return null;
ce = fe; ee++;
} while ((ce[0] !== de[0] || ce[1] !== de[1]) && ee < 100000);
if (Object.keys(Zd).some(function (le) { return Zd[le].length; })) return { poligono: null, partes: 2, furos: Yd };
var ge = be.map(function (le) { return { x: Dd[le[0]], z: Ed[le[1]] }; }), he = [];
for (Pd = 0; Pd < ge.length; Pd++) {
var ie = ge[(Pd + ge.length - 1) % ge.length], je = ge[(Pd + 1) % ge.length], ke = ge[Pd];
if (Math.abs((ke.x - ie.x) * (je.z - ke.z) - (ke.z - ie.z) * (je.x - ke.x)) > Cd) he.push(ke);
}
return { poligono: he, partes: 1, furos: Yd };
}
function fd(Ad) {
var Bd = {}, Cd = Ad && Ad.estado || {}, Dd = N().slice().sort(function (Fd, Gd) { return Fd.cota - Gd.cota; }), Ed = e(Cd.ambientes).filter(function (Fd) { return Fd && Fd.calc && e(Fd.calc.contorno).length >= 3 && isFinite(Fd.calc.area); });
Dd.forEach(function (Fd, Gd) {
var Hd = Gd + 1 < Dd.length ? Dd[Gd + 1].cota : Infinity;
var Id = Ed.filter(function (Ld) { var Md = isFinite(Ld.calc.base) ? Number(Ld.calc.base) : 0; return Md >= Fd.cota - 0.05 && Md < Hd - 0.05; });
if (!Id.length) return;
var Jd = {};
Id.forEach(function (Ld) {
e(Ld.calc.lados).forEach(function (Md) { if (Md.fonte && Md.fonte.tipo === "parede") { (Jd[Md.fonte.id] = Jd[Md.fonte.id] || {})[Ld.id] = 1; } });
});
var Kd = ed(Id.map(function (Ld) { return Ld.calc.contorno; }));
if (Kd && Kd.poligono) Bd[Fd.nome] = { poligono: Kd.poligono, cota: Fd.cota, nivelIdx: Gd, usoParede: Jd, lim: Hd, furos: Kd.furos };
});
e(Cd.familias).forEach(function (Fd) {
if (!Fd || !/porta/i.test(Fd.famId || "") || !Fd.host || Fd.host.id == null) return;
Object.keys(Bd).forEach(function (Gd) {
var Hd = Bd[Gd], Id = Object.keys(Hd.usoParede[Fd.host.id] || {}).length === 1;
if (Id && isFinite(Fd.y) && Fd.y >= Hd.cota - 0.05 && Fd.y < Hd.lim - 0.05 && isFinite(Fd.x) && isFinite(Fd.z)) (Hd.acessos = Hd.acessos || []).push({ x: Number(Fd.x), z: Number(Fd.z) });
});
});
return Bd;
}
function gd(Ad) {
var Bd = [];
e(Ad && Ad.avisos).forEach(function (Cd, Dd) {
if (Cd.gravidade === "info") return;
if (/^peca-sem-calculo-/.test(String(Cd.id || ""))) return;
var Ed = Cd.corrigir, Fd = !!(Ed && e(Ed.ops).length);
var Gd = Ed && Ed.acao, Hd = Ed && Ed.texto ? [{ id: "c" + Dd, texto: Ed.texto, pecas: [], temOps: Fd, ops: Ed.ops }] : [];
if (Gd && Gd.tipo === "destino" && e(Gd.calhas).length) Hd = e(Gd.calhas).map(function (Kd, Ld) { return { id: "dc" + Dd + "_" + Ld, texto: "ligar a área " + Gd.area + " à calha " + Kd, pecas: [], temOps: true, ops: [] }; });
var Id = j("HidPressaoUI"), Jd = "";
if (Ed && e(Ed.opcoes).length && Id) { Hd = Id.solucoes(Ed, Dd); Jd = Id.texto(Ed); }
Bd.push({ tipo: Cd.id || ("hd" + Dd), titulo: Cd.texto, texto: Jd || undefined, gravidade: Cd.gravidade === "erro" ? "erro" : "aviso", pecas: e(Cd.elementos), solucoes: Hd });
});
return Bd;
}
function hd(Ad) {
var Bd = j("HidBiblioteca"); if (!Bd || !Ad || !Bd.memorialDoProjeto || !Bd.memorialDoProjeto()) return [];
try { return Bd.pecasSemCalculo(Ad.estado); } catch (Cd) { return []; }
}
function id(Ad) {
var Bd = j("HidBiblioteca"); if (!Bd || !Bd.memorialDoProjeto || !Ad) return "";
var Cd = Bd.memorialDoProjeto();
var Dd = '<label data-hid="memorial-sw" style="display:flex;gap:6px;align-items:center;font-size:12px;margin:6px 0" title="Ligado: a lista de peças abre só com o que entra no cálculo e peça sem cálculo vira aviso. Fica gravado neste projeto.">' +
'<input type="checkbox" data-hid-campo="memorial"' + (Cd ? " checked" : "") + "> <b>Projeto com memorial de cálculo</b></label>";
var Ed = hd(Ad);
if (Ed.length && j("ProblemaCard")) {
var Fd = Ed.map(function (Gd) {
return { tipo: "peca-sem-calculo", titulo: "Peça sem cálculo: mapear ou trocar pela equivalente OrçaPRO — " + Gd.nome + " (" + Gd.id + ")", texto: Gd.motivo, gravidade: "aviso", pecas: [Gd.id],
solucoes: [{ id: "sc:" + Gd.id + ":m", texto: "mapear a peça para um tipo do motor", temOps: true },
{ id: "sc:" + Gd.id + ":t", texto: Gd.equivalente ? "trocar pela peça equivalente do OrçaPRO (" + Gd.equivalente.nome + ")" : "trocar por uma peça equivalente do OrçaPRO", temOps: true }] };
});
Dd += '<div data-hid="sem-calculo">' + ProblemaCard.lista(Fd, { titulo: "Peças sem cálculo (" + Ed.length + ")", prefixoIndice: "sc", acoes: function (Gd) { return Gd.temOps ? Gd.texto : false; }, gravidade: "aviso" }) + "</div>";
}
return Dd;
}
function jd(Ad, Bd, Cd, Dd) {
if (!(a.UI && UI.modal)) return false;
var Ed = '<p style="font-size:12px;margin:0 0 6px">Escolha uma opção e confirme.</p><select class="inp" data-hid-escolha style="width:100%">' +
Bd.map(function (Fd) { return '<option value="' + d(Fd.v) + '"' + (Fd.v === Cd ? " selected" : "") + ">" + d(Fd.t) + "</option>"; }).join("") + "</select>";
UI.modal(Ad, Ed, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Confirmar", classe: "primary", onClick: function () { var Fd = b && b.querySelector("select[data-hid-escolha]"), Gd = Fd ? Fd.value : ""; UI.fecharModal(); if (Gd) Dd(Gd); } }
]);
return true;
}
function kd(Ad, Bd) {
var Cd = M(), Dd = j("HidBiblioteca"), Ed = c(); if (!Cd || !Dd) return false;
var Fd = e(hd(Cd)).filter(function (Ld) { return String(Ld.id) === String(Ad); })[0]; if (!Fd) { vd(); return false; }
if (Bd === "m") {
var Gd = Object.keys(Dd.MOTORES).filter(function (Ld) { return Ld !== "generica"; }).map(function (Ld) { return { v: Ld, t: Dd.MOTORES[Ld].rotulo }; });
return jd('Mapear "' + Fd.nome + '" para…', Gd, Fd.equivalente ? Fd.equivalente.motor : "", function (Ld) {
var Md = a.FamiliaUI && FamiliaUI.obter ? FamiliaUI.obter(Fd.famId) : null;
if (Md && FamiliaUI.mapearEscritorio(Md, Ld)) { t.msg = { k: "ok", t: '"' + Fd.nome + '" agora é ' + Dd.MOTORES[Ld].rotulo + " e entra no cálculo. Dimensione de novo." }; }
else t.msg = { k: "erro", t: "Não consegui gravar o mapeamento da família." };
vd();
});
}
function Hd(Ld) {
var Md = Dd.opsTrocar(Cd.estado, Cd.avaliarFam, Fd.id, Ld);
if (!Md.ok) { t.msg = { k: "erro", t: Md.erro }; vd(); return; }
var Nd = Ed && Ed.editarLote ? Ed.editarLote({ op: "lote", id: "hid-troca-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(Md.ops)) }) : false;
t.msg = Nd ? { k: Md.perdidas ? "aviso" : "ok", t: "Peça trocada pela equivalente do OrçaPRO, na mesma posição. " + Md.avisos.join("; ") + ". Ctrl+Z desfaz." } : { k: "erro", t: "O editor recusou a troca." };
vd();
}
if (Fd.equivalente) { Hd({ famId: Fd.equivalente.famId, tipoId: Fd.equivalente.tipoId }); return true; }
var Id = a.BimInstTipos, Jd = Id && Id.catalogo ? Id.catalogo(Fd.cat).filter(function (Ld) { return Ld.origemFam === "orcapro" && Ld.famId && Ld.origem === "familia" && Ld.calculo && Ld.calculo.entra; }) : [];
var Kd = {}; Jd = Jd.filter(function (Ld) { if (Kd[Ld.famId]) return false; Kd[Ld.famId] = 1; return true; });
if (!Jd.length) { t.msg = { k: "aviso", t: "Não há peça do OrçaPRO equivalente a esta na lista. Use Mapear." }; vd(); return false; }
return jd('Trocar "' + Fd.nome + '" por…', Jd.map(function (Ld) { return { v: Ld.id, t: Ld.familia }; }), Jd[0].id, function (Ld) {
var Md = Jd.filter(function (Nd) { return Nd.id === Ld; })[0]; if (Md) Hd({ famId: Md.famId, tipoId: Md.tipoId });
});
}
function ld(Ad) {
var Bd = t.resultado; if (!Bd) return '<p class="muted" style="font-size:12px">Clique em <b>Dimensionar</b> para calcular a água fria, o esgoto e (se ligado) o recalque com o modelo atual.</p>';
var Cd = "", Dd = !!(Ad && t.opsNoCalculo != null && ka(Ad) !== t.opsNoCalculo), Ed = Bd.resumo || {};
if (Dd) Cd += '<div data-hid="obsoleto" style="border:1px solid ' + q.aviso + ';border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px"><b>O modelo mudou depois do cálculo.</b> Os números abaixo não valem mais: dimensione de novo. As cores no 3D foram retiradas.</div>';
if (Bd.fixture) Cd += '<div style="border:1px solid ' + q.falha + ';border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px"><b>TABELAS DE TESTE — NÃO É NORMA.</b> Este resultado não pode ir a memorial.</div>';
var Fd = Bd.ok ? "ok" : (Ed.reprovadas || Ed.erros ? "reprovado" : "pendente");
Cd += '<p data-hid="situacao" style="font-size:13px;margin:6px 0">Situação: ' + Lb(Fd) + " · " + (Ed.trechosAF || 0) + " trecho(s) de água fria, " + (Ed.trechosES || 0) + " de esgoto · " + (Ed.alterados || 0) + " diâmetro(s) a alterar · " +
(Ed.reprovadas || 0) + " reprovada(s) · " + (Ed.pendentes || 0) + " não verificada(s)</p>";
var Gd = Bd.sistemas && Bd.sistemas.agua_fria, Hd = Bd.sistemas && Bd.sistemas.esgoto;
if (Gd && e(Gd.trechos).length) {
Cd += "<b>Água fria</b> " + Lb(Gd.status === "vazio" ? "pendente" : Gd.status);
Cd += '<table class="tbl" data-hid="tab-af" style="font-size:12px;margin:4px 0 8px"><thead><tr><th>Trecho</th><th>DN modelo</th><th>DN calc.</th><th>Q (L/s)</th><th>V (m/s)</th><th>Perda (m)</th><th>P montante (kPa)</th><th>P jusante (kPa)</th><th>Situação</th></tr></thead><tbody>';
var Id = {}; e(t.vivo && t.vivo.trechosAF).forEach(function (Ld) { if (Ld.cor) Id[Ld.id] = Ld.cor; });
Gd.trechos.forEach(function (Ld) { Cd += "<tr><td>" + d(Ld.id) + "</td><td>" + (Ld.dnModelo == null ? "—" : Ld.dnModelo) + "</td><td><b>" + (Ld.dn == null ? "—" : Ld.dn) + "</b></td><td>" + g(Ld.vazao_ls, n) + "</td><td>" + g(Ld.velocidade_ms, 2) + "</td><td>" + g(Ld.perda_m, n) + "</td><td>" + g(Ld.pressaoMontante_kpa, 1) + "</td><td>" + g(Ld.pressaoJusante_kpa, 1) + "</td><td>" + od(Id[String(Ld.id)]) + Lb(Ld.status) + "</td></tr>"; });
Cd += "</tbody></table>";
if (Gd.pontoCritico) Cd += '<p data-hid="critico" style="font-size:12px;margin:2px 0 8px">Ponto mais desfavorável: <b>' + d(i(Gd.pontoCritico.aparelho || Gd.pontoCritico.famInst || Gd.pontoCritico.no)) + "</b> (" + d(Gd.pontoCritico.famInst || "") + "), folga de pressão " + g(Gd.pontoCritico.folga_kpa, 1) + " kPa.</p>";
}
if (Hd && e(Hd.trechos).length) {
Cd += "<b>Esgoto</b> " + Lb(Hd.status === "vazio" ? "pendente" : Hd.status);
Cd += '<table class="tbl" data-hid="tab-es" style="font-size:12px;margin:4px 0 8px"><thead><tr><th>Trecho</th><th>Classe</th><th>DN modelo</th><th>DN calc.</th><th>UHC</th><th>Declividade (%)</th><th>Situação</th></tr></thead><tbody>';
Hd.trechos.forEach(function (Ld) { Cd += "<tr><td>" + d(Ld.id) + "</td><td>" + d(i(Ld.classe)) + "</td><td>" + (Ld.dnModelo == null ? "—" : Ld.dnModelo) + "</td><td><b>" + (Ld.dn == null ? "—" : Ld.dn) + "</b></td><td>" + (Ld.uhc == null ? "não verificado" : g(Ld.uhc, 0)) + "</td><td>" + g(Ld.declividade_pct, 2) + "</td><td>" + Lb(Ld.status) + "</td></tr>"; });
Cd += "</tbody></table>";
}
if (Bd.recalque) {
var Jd = Bd.recalque;
Cd += "<b>Recalque</b> " + Lb(Jd.status === "vazio" ? "pendente" : Jd.status) + '<p style="font-size:12px;margin:2px 0 8px">' + (Jd.AMT_m != null ? "AMT " + g(Jd.AMT_m, 2) + " m · vazão " + g(Jd.vazao_m3h, 2) + " m³/h" : "não verificado: faltam dados do recalque") +
(Jd.NPSHd_m != null ? " · NPSH disponível " + g(Jd.NPSHd_m, 2) + " m" : "") + "</p>";
}
Cd += Dc(Bd) + Sc(Bd);
var Kd = gd(Bd).concat(lb(kb()));
if (Kd.length && j("ProblemaCard")) {
Cd += '<div data-hid="problemas">' + ProblemaCard.lista(Kd, { titulo: "Avisos e correções (" + Kd.length + ")", prefixoIndice: "", acoes: function (Ld) { return Ld.temOps ? Ld.texto : false; }, gravidade: "aviso" }) + "</div>";
}
if (e(Bd.pendencias).length) {
Cd += '<div data-hid="pendencias" style="font-size:12px;margin:8px 0"><b>Não verificado: falta informação (' + Bd.pendencias.length + ")</b><ul style=\"margin:4px 0;padding-left:18px\">" +
Bd.pendencias.slice(0, o).map(function (Ld) { return "<li><b>não verificado: falta " + d(Ld.chave) + "</b> — " + d(Ld.motivo) + (e(Ld.usadoEm).length ? " <span class=\"muted\">(" + d(e(Ld.usadoEm).join("; ")) + ")</span>" : "") + "</li>"; }).join("") + "</ul></div>";
}
return Cd;
}
var md = { verde: "#2e9e5b", amarelo: "#e0a100", vermelho: "#d33a2c", "sem-calculo": "#8a8f98" };
var nd = { verde: "Passou", amarelo: "Atenção", vermelho: "Não passou", "sem-calculo": "Sem cálculo" };
function od(Ad) { return Ad && md[Ad] ? '<span aria-hidden="true" title="pressão: ' + d(Ad) + '" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:' + md[Ad] + ';margin-right:5px;vertical-align:middle"></span>' : ""; }
function pd(Ad, Bd, Cd, Dd, Ed) {
var Fd = t.ui.det[Ad] != null ? !!t.ui.det[Ad] : !!Dd;
return '<details data-det="' + Ad + '"' + (Fd ? " open" : "") + ' style="margin:8px 0;' + (Ed || "") + '"><summary style="cursor:pointer;font-weight:600;font-size:12.5px">' + d(Bd) + "</summary>" + Cd + "</details>";
}
function qd(Ad) { return Ad && Ad.length ? '<button type="button" class="btn ghost sm" data-pc-acao="mostrar" data-pc-pecas="' + d(Ad.join(",")) + '" title="Seleciona e enquadra no 3D">Mostrar</button>' : ""; }
function rd(Ad) {
var Bd = t.resultado, Cd = t.vivo, Dd = !!(Bd && Ad && t.opsNoCalculo != null && ka(Ad) !== t.opsNoCalculo);
var Ed = Cd ? Cd.situacao : "sem-calculo", Fd = md[Ed] || md["sem-calculo"];
var Gd = '<div data-hid="vivo" data-sit="' + Ed + '" style="border:1px solid ' + Fd + ';border-left:6px solid ' + Fd + ';border-radius:10px;padding:8px 10px;margin:8px 0">';
Gd += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:13.5px">Resultado do cálculo</b>' +
'<label data-hid="vivo-auto" style="display:flex;align-items:center;gap:5px;font-size:11.5px" title="Ligado: a água fria é dimensionada sozinha quando o modelo muda (1,5 s depois de você parar de mexer) e as cores de pressão vão ao 3D. Fica gravado neste navegador."><input type="checkbox" data-hid-campo="vivo:auto"' + (t.auto ? " checked" : "") + "> Calcular sozinho</label></div>";
if (!Bd || !Cd) {
Gd += '<p class="muted" data-hid="vivo-vazio" style="font-size:12px;margin:6px 0">' + (t.auto ? "O cálculo roda sozinho assim que houver água fria no modelo. Para calcular agora, clique em <b>Dimensionar</b>." : "Clique em <b>Dimensionar</b> para calcular (o cálculo automático está desligado).") + "</p></div>";
return Gd;
}
var Hd = Cd.mapa && Cd.mapa.contagem || {};
Gd += '<p data-hid="vivo-situacao" style="font-size:13px;margin:6px 0"><span aria-hidden="true" style="display:inline-block;width:11px;height:11px;border-radius:50%;background:' + Fd + ';margin-right:6px;vertical-align:middle"></span><b>' + nd[Ed] + "</b>" +
(Cd.motivos.length ? " — " + d(Cd.motivos.join(" · ")) : (Ed === "verde" ? " — todos os pontos de água fria têm a pressão exigida" : "")) + "</p>";
if (Dd) Gd += '<p data-hid="vivo-obsoleto" style="font-size:12px;margin:4px 0;color:' + q.aviso + '"><b>O modelo mudou depois do cálculo.</b> ' + (t.auto ? "Recalculando sozinho…" : "Clique em Dimensionar.") + "</p>";
Gd += '<p style="font-size:12px;margin:4px 0">Pontos: ' + ["verde", "amarelo", "vermelho"].map(function (Od) { return od(Od) + (Hd[Od] || 0) + " " + Od; }).join(" · ") + (Hd.pendente ? " · " + Hd.pendente + " pendente(s)" : "") + "</p>";
var Id = Cd.pontoCritico;
if (Id) Gd += '<p data-hid="vivo-critico" style="font-size:12px;margin:4px 0">Ponto crítico: <b>' + d(i(Id.aparelho || Id.famInst)) + "</b> (" + d(Id.famInst || "") + ") — " + od(Id.cor) + "pressão " + g(Id.pdin, 1) + " kPa, mínima " + g(Id.pmin, 1) + " kPa, folga " + g(Id.folga_kpa, 1) + " kPa " + qd([Id.famInst]) + "</p>";
var Jd = j("ProblemaCard");
if (Cd.soltas.length && Jd) {
var Kd = Cd.soltas.slice(0, o).map(function (Od) {
var Pd = t.vivoPontas[String(Od.trecho)];
return { tipo: "vivo-solta", titulo: "Peça solta: " + (Od.motivo || "ponta solta") + " — trecho " + Od.trecho + (Od.sistema ? " (" + i(Od.sistema) + ")" : ""), gravidade: "aviso", pecas: [String(Od.trecho)],
solucoes: Pd ? [{ id: "sl:" + Od.trecho, texto: Pd.correcao && Pd.correcao.texto || "levar a ponta até o ponto/tubo mais perto", temOps: true }] : [{ id: "sl-x:" + Od.trecho, texto: "ligue a ponta ao tubo ou à peça mais perto (ou marque a espera, se for permitida)", temOps: false }] };
});
Gd += '<div data-hid="vivo-soltas">' + Jd.lista(Kd, { titulo: "Peças e pontas soltas (" + Cd.soltas.length + ")", prefixoIndice: "vs", acoes: function (Od) { return Od.temOps ? Od.texto : false; }, gravidade: "aviso" }) + "</div>";
}
if (Cd.ondePerde.length) {
var Ld = Cd.ondePerde.map(function (Od) {
return "<li>" + od(Od.dominante === "localizada" ? "amarelo" : null) + d(Od.texto) + " " + qd([Od.trecho]) + "</li>";
}).join("");
var Md = Cd.perdaPorConexao.length ? '<p class="muted" style="font-size:11.5px;margin:2px 0">No projeto todo, por conexão: ' + Cd.perdaPorConexao.slice(0, 5).map(function (Od) { return Od.n + "× " + d(i(Od.tipo)) + " " + g(Od.perda_kpa, 1) + " kPa"; }).join(" · ") + ".</p>" : "";
Gd += pd("vivo-perde", "Onde perde pressão (" + Cd.ondePerde.length + " trecho(s) que mais perdem)", '<ol data-hid="vivo-perde" style="font-size:12px;margin:4px 0;padding-left:20px">' + Ld + "</ol>" + Md, Ed !== "verde");
}
if (Cd.solucoes.length && Jd) {
var Nd = Cd.solucoes.map(function (Od) {
var Pd = { dn: "Aumentar o diâmetro", curva: "Trocar joelho por curva", vrp: "Pressão alta", subir: "Subir a caixa", pressurizador: "Pressurizador" }[Od.tipo] || "Solução";
var Qd = Od.ganho_kpa != null ? " — ganho de cerca de " + g(Od.ganho_kpa, 1) + " kPa no ponto crítico (recalculado)" : (Od.tipo === "dn" ? " — o ganho exato aparece ao aplicar" : "");
return { tipo: "vivo-sol-" + Od.tipo, titulo: Pd + Qd, texto: Od.texto, gravidade: "aviso", pecas: Od.trecho ? [String(Od.trecho)] : e(Od.elementos).map(String), _so: Od,
solucoes: Od.ops && Od.ops.length ? [{ id: "vv", texto: Od.tipo === "dn" ? (Od.trecho ? "aumentar o DN do trecho " + Od.trecho : "aplicar todos os diâmetros calculados") : (Od.tipo === "curva" ? "trocar " + Od.n + " joelho(s) por curva longa" : "aplicar"), temOps: true }] : [] };
});
Gd += '<div data-hid="vivo-solucoes">' + Jd.lista(Nd, { titulo: "Soluções (" + Cd.solucoes.length + ")", prefixoIndice: "vv", acoes: function (Od) { return Od.temOps ? Od.texto : false; }, gravidade: "aviso" }) + "</div>";
}
return Gd + "</div>";
}
function sd() {
var Ad = Ib(), Bd = '<div data-hid="biblioteca"><b>Famílias hidrossanitárias</b>';
if (!Ad.itens.length) return Bd + '<p class="muted" style="font-size:12px">Famílias hidrossanitárias: módulo não carregado (js/hidfamilias.js).</p></div>';
var Cd = Ad.itens.filter(function (Ed) {
return (!t.lib.fab || Ed.fab === t.lib.fab) && (!t.lib.fam || Ed.fam === t.lib.fam) && (!t.lib.busca || (Ed.nome + " " + Ed.fab).toLowerCase().indexOf(t.lib.busca.toLowerCase()) >= 0);
});
Bd += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0"><label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:150px;flex:1"><span>Tipo</span><select class="inp" data-hid-campo="lib:fam"><option value="">todos (' + Ad.familias.length + ")</option>" +
Ad.familias.map(function (Ed) { return '<option value="' + d(Ed.id) + '"' + (Ed.id === t.lib.fam ? " selected" : "") + ">" + d(Ed.nome) + "</option>"; }).join("") + "</select></label>" +
'<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:150px;flex:1"><span>Fabricante</span><select class="inp" data-hid-campo="lib:fab"><option value="">todos</option>' +
Ad.fabricantes.map(function (Ed) { return '<option value="' + d(Ed) + '"' + (Ed === t.lib.fab ? " selected" : "") + ">" + d(Ed) + "</option>"; }).join("") + "</select></label>" +
Mb("Buscar", "lib:busca", t.lib.busca) + "</div>";
var Dd = (t.lib.fam || t.lib.fab || t.lib.busca) ? 80 : 30;
Bd += '<p class="muted" style="font-size:11.5px;margin:2px 0">' + Cd.length + " tipo(s)" + (Cd.length > Dd ? " (mostrando os " + Dd + " primeiros: refine pelo filtro)" : "") + '. Cotas marcadas "a conferir" vêm do catálogo do fabricante; confira antes de emitir.</p>';
Bd += '<p class="muted" data-hid-oficial style="font-size:11.5px;margin:2px 0">Forma 3D desenhada pelo OrçaPRO com as medidas do catálogo. Para usar o objeto oficial do fabricante: baixe-o no site dele e importe em <b>Biblioteca de famílias › Importar família</b> (arquivo .opfam convertido pelo plugin do OrçaPRO a partir do .rfa; o .rfa direto entra com os tipos e uma caixa até ser convertido) ou arraste o arquivo no 3D. A peça importada liga os tubos pelos conectores, mas ainda não conta como aparelho no cálculo (pesos e UHC): para dimensionar, use a família do OrçaPRO.</p>';
Bd += '<table class="tbl" data-hid="lib-tab" style="font-size:12px"><tbody>' + Cd.slice(0, Dd).map(function (Ed) {
return "<tr><td>" + d(Ed.famNome) + "</td><td>" + d(Ed.nome) + "</td><td>" + d(Ed.fab) + (Ed.conferir ? ' <span class="muted">(a conferir)</span>' : "") + '</td><td><button class="btn sm" data-hid="colocar" data-fam="' + d(Ed.fam) + '" data-tipo="' + d(Ed.tipo) + '">Colocar</button></td></tr>';
}).join("") + "</tbody></table></div>";
return Bd;
}
function td(Ad) {
var Bd = '<details open data-hid="raiz" style="margin-top:14px;border-top:1px solid rgba(127,127,127,.35);padding-top:8px"><summary style="cursor:pointer;font-weight:600;font-size:13.5px">Dimensionar hidrossanitário</summary>';
if (!Ad) return Bd + '<p class="muted">Abra o BIM para dimensionar.</p></details>';
if (j("HidKitUI") && j("HidKitUI").htmlTopo) Bd += j("HidKitUI").htmlTopo();
Bd += id(Ad);
Bd += rd(Ad);
if (t.msg) Bd += '<div data-hid="msg" data-k="' + d(t.msg.k) + '" style="border:1px solid ' + (t.msg.k === "erro" ? q.falha : (t.msg.k === "aviso" ? q.aviso : q.ok)) + ';border-radius:8px;padding:6px 10px;margin:8px 0;font-size:12px">' + d(t.msg.t) + (t.msg.aceitarDn ? ' <button type="button" class="btn sm primary" data-hid="aceitar-dn">Gerar com os diâmetros do desenho</button> <button type="button" class="btn sm" data-hid="ver-dn">Ver os trechos</button>' : "") + (t.msg.confirmarAf ? ' <button type="button" class="btn sm" data-hid="confirmar-af">Emitir com diâmetros de água fria NÃO calculados — responsabilidade do RT</button>' : "") + "</div>";
var Cd = !!t.resultado, Dd = Cd ? e(t.resultado.ops).length : 0;
Bd += '<div data-hid="acoes-principais" style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0"><button class="btn sm primary" data-hid="dimensionar" title="Calcula agora (o cálculo também roda sozinho quando o modelo muda)">Dimensionar</button>' +
'<button class="btn sm primary" data-hid="autocorrigir" title="Corrigir tudo: dimensiona, põe no modelo os diâmetros que o cálculo pede, refaz o cálculo (até 3 voltas), aplica o Corrigir automático de inclinação e bitola e, se o maior DN não bastar, acrescenta uma 2ª linha. O que sobra fica como pendência com o motivo.">Corrigir tudo</button>' +
'<button class="btn sm primary" data-hid="documentos"' + (Cd ? "" : " disabled") + ' title="Memorial de cálculo único, memorial descritivo, manual de execução e uso, planilhas e pranchas — PDF, Word e HTML, num clique">Gerar documentos</button></div>';
Bd += pd("mais-acoes", "Mais ações", '<div data-hid="acoes-mais" style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0">' +
'<button class="btn sm" data-hid="aplicar"' + (Dd ? "" : " disabled") + ' title="Troca os diâmetros do modelo pelos calculados e põe as peças de incêndio propostas; Ctrl+Z desfaz tudo de uma vez">Aplicar diâmetros no modelo' + (Dd ? " (" + Dd + ")" : "") + "</button>" +
'<button class="btn sm" data-hid="pluvial-rua" title="Leva a água da chuva até a rua: descida embutida na parede (ou shaft de drywall por fora), caixas CP, ralos nas áreas externas e na piscina, saída na divisa. Parte dos condutores deixados pelo Rufos, calhas e descidas. Ctrl+Z desfaz tudo.">Pluvial até a rua</button>' +
'<button class="btn sm" data-hid="ligar-caixas" title="Liga as caixas de inspeção em ordem de montante para jusante (CI-01 → CI-02 → …) pelo lado de fora, com a declividade mínima, e leva a última à saída para a rua.">Ligar caixas</button>' +
'<button class="btn sm" data-hid="nomear-caixas" title="Dá nome às caixas de inspeção, gordura e pluvial (CI-01, CG-01, CP-01…) de montante para jusante; o nome que você escreveu fica.">Nomear caixas</button>' +
'<button class="btn sm" data-hid="memorial"' + (Cd ? "" : " disabled") + '>Memorial</button><button class="btn sm" data-hid="manual"' + (Cd ? "" : " disabled") + ' title="Manual de execução e uso, com fonte e página; o que não tem fonte sai PENDENTE">Manual</button><button class="btn sm" data-hid="planilhas"' + (Cd ? "" : " disabled") + '>Planilhas (.xlsx)</button><button class="btn sm" data-hid="pranchas"' + (Cd ? "" : " disabled") + ' title="Gerar pranchas: plantas, cortes, isométricos, perspectivas 3D, esquema, detalhes e quadro (PDF, DXF e abas de folha)">Gerar pranchas</button>' +
(Cd ? '<button class="btn sm ghost" data-hid="limpar" title="Tira as cores do 3D e o resultado">Limpar</button>' : "") + "</div>", false);
Bd += ld(Ad) + ib(Ad);
Bd += pd("dados-projeto", "Dados do projeto", _c() + Nb(Ad) + Ob(Ad) + zc(Ad) + Oc() + (j("HidKitUI") ? j("HidKitUI").html(Ad) : "") + (j("HidPiscinaUI") ? j("HidPiscinaUI").html(Ad) : "") + Hb(Ad) + sd(), false,
"border-top:1px solid rgba(127,127,127,.25);padding-top:6px");
return Bd + "</details>";
}
function ud() {
if (!b || !b.head || b.getElementById("hid-css")) return;
var Ad = b.createElement("style"); Ad.id = "hid-css";
Ad.textContent = "#hid-calc table.tbl{width:100%;border-collapse:collapse} #hid-calc table.tbl th{position:static;padding:6px 8px;background:var(--surface-2);border-radius:0}" +
"#hid-calc table.tbl td{padding:5px 8px;vertical-align:top} #hid-calc .hid-rola{overflow-x:auto;margin:4px 0 8px}" +
"#hid-calc table.hid-lista{font-size:12px} #hid-calc table.hid-lista td{vertical-align:middle;padding:4px 6px} #hid-calc table.hid-lista th.n,#hid-calc table.hid-lista td.n{text-align:right;white-space:nowrap}" +
"#hid-calc td.hid-ico{width:58px;padding:3px;background:#fff;border:1px solid rgba(127,127,127,.18);border-radius:8px} #hid-calc td.hid-ico img{width:52px;height:52px;object-fit:contain;display:block}" +
"#hid-calc .pc-acoes button{white-space:normal;text-align:left;height:auto;line-height:1.3;max-width:100%} #hid-calc .pc-tit{margin:4px 0} " +
"#hid-calc .hid-nome{font-weight:600;line-height:1.25} #hid-calc .hid-sub{font-size:11px;opacity:.75;line-height:1.3;margin-top:1px} #hid-calc .hid-pend{color:var(--amarelo,#b45309)}";
b.head.appendChild(Ad);
}
function vd() { if (t._raiz && t._raiz.parentNode) wd(t._raiz); }
function wd(Ad) {
var Bd = M();
ud();
Y(Bd);
if (t.resultado && Bd && t.opsNoCalculo != null && ka(Bd) !== t.opsNoCalculo && !t.obsoletoAvisado) { t.obsoletoAvisado = true; ia(null); if (t._pintouPressao && j("HidKitUI") && j("HidKitUI").mostrarPressao && !j("HidKitUI")._pressaoPrevia && !(j("HidVistaCalcUI") && j("HidVistaCalcUI").ligada)) { j("HidKitUI").mostrarPressao(null); t._pintouPressao = false; } }
if (t.resultado && Bd && ka(Bd) === t.opsNoCalculo) t.obsoletoAvisado = false;
Ad.innerHTML = td(Bd).replace(/(<table class="tbl")/g, '<div class="hid-rola">$1').replace(/<\/table>/g, "</table></div>");
if (j("ProblemaCard")) {
ProblemaCard.ligar(Ad, {
corrigir: function (Cd, Dd) {
var Ed = /^sc:(.+):([mt])$/.exec(String(Cd));
if (Ed) { kd(Ed[1], Ed[2]); return; }
var Fd = /^r(\d+)_(\d+)$/.exec(String(Cd)), Gd = /^d(\d+)$/.exec(String(Cd));
if (Fd) { var Hd = t.rota.res && t.rota.res.opcoes[Number(Fd[1])], Id = Hd && e(Hd.problemas)[Number(Fd[2])]; if (Id) Fc(Id.acao, Id.elementos); return; }
if (Gd) { var Jd = t.rota.res && t.rota.res.descartadas[Number(Gd[1])]; if (Jd) Fc(Jd.acao, Jd.elementos); return; }
if (/^vv$/.test(String(Cd))) { var Kd = t.vivo && t.vivo.solucoes[Number(String(Dd).replace(/^vv/, ""))]; if (Kd && e(Kd.ops).length) Fa(Kd.ops, "Solução aplicada"); return; }
var Ld = /^sl:(.+)$/.exec(String(Cd));
if (Ld) { ua(Ld[1]); return; }
var Md = /^pz(\d+)_(\d+)$/.exec(String(Cd));
if (Md && j("HidPressaoUI")) { j("HidPressaoUI").aplicar(Number(Md[1]), Number(Md[2])); return; }
var Nd = /^dc(\d+)_(\d+)$/.exec(String(Cd));
if (Nd) { var Od = t.resultado && t.resultado.avisos[Number(Nd[1])], Pd = Od && Od.corrigir && Od.corrigir.acao; if (Pd && Pd.tipo === "destino") { t.destinosAP[Pd.area] = Pd.calhas[Number(Nd[2])]; ta(); } return; }
var Qd = Number(String(Cd).replace(/^c/, "")), Rd = t.resultado && t.resultado.avisos[Qd];
if (Rd && Rd.corrigir && e(Rd.corrigir.ops).length) Fa(Rd.corrigir.ops, "Correção aplicada");
}
});
}
}
function xd() { h("O cálculo mudou desde que a lista apareceu: confira de novo.", "aviso"); if (db()) { t.msg = null; vd(); } }
function yd(Ad) {
Ad.onclick = function (Bd) {
var Cd = Bd.target && Bd.target.closest ? Bd.target.closest("[data-hid]") : null; if (!Cd || Cd.disabled) return;
L();
var Dd = Cd.getAttribute("data-hid");
if (/^kit-/.test(Dd) && j("HidKitUI")) { j("HidKitUI").clique(Dd, Cd); return; }
if (/^pisc-/.test(Dd) && j("HidPiscinaUI")) { j("HidPiscinaUI").clique(Dd, Cd); return; }
if (Dd === "dimensionar") ta();
else if (Dd === "autocorrigir") Ka();
else if (Dd === "pluvial-rua") Ha();
else if (Dd === "nomear-caixas") Ia();
else if (Dd === "ligar-caixas") Ja();
else if (Dd === "aplicar") Ga();
else if (Dd === "aceitar-dn") { if (!t.msg || t.msg.chave == null || !Wa(t.msg.chave)) xd(); else { t.msg = { k: "aviso", t: "Aceito: os documentos saem com o DN do desenho e registram \"DN adotado pelo projetista\". Gere de novo." }; vd(); } }
else if (Dd === "ver-dn") ob(function () {}, "gerar o documento");
else if (Dd === "confirmar-af") { if (!t.msg || t.msg.chave !== la()) xd(); else if ($a()) { t.msg = { k: "aviso", t: "Emissão com água fria sem dimensionamento confirmada pelo RT: os documentos levam a ressalva. Gere de novo." }; vd(); } }
else if (Dd === "tr-aplicar") Tc();
else if (Dd === "tr-trocar") Rc(Cd.getAttribute("data-para"));
else if (Dd === "inc-risco-conf") { var Ed = t.resultado && t.resultado.sistemas.incendio && t.resultado.sistemas.incendio.chuveiros; if (Ed && Ed.risco) { t.inc.ch.risco = Ed.risco; I(); t.msg = { k: "ok", t: "Risco confirmado: " + i(Ed.risco) + ". Dimensione de novo." }; vd(); } }
else if (Dd === "tpl-aplicar") Xc();
else if (Dd === "tpl-baixar") Zc();
else if (Dd === "tpl-desfazer") Yc();
else if (Dd === "manual") bd(function () { jb(gb, cd); });
else if (Dd === "inc-conf-add") {
var Fd = wc(t.inc);
if (Fd) { t.msg = { k: "aviso", t: Fd }; vd(); return; }
t.msg = null; I(); vd();
}
else if (Dd === "inc-conf-del") { t.inc.confirmacoes.splice(Number(Cd.getAttribute("data-i")), 1); I(); vd(); }
else if (Dd === "documentos") { if (!db()) { ob(function () { if (j("HidDocumentosUI")) j("HidDocumentosUI").abrir(); }, "gerar os documentos"); return; } if (j("HidDocumentosUI")) j("HidDocumentosUI").abrir(); else { t.msg = { k: "erro", t: "Gerar documentos: módulo não carregado (js/hiddocumentosui.js)." }; vd(); } }
else if (Dd === "memorial") jb(gb, mb);
else if (Dd === "planilhas") jb(fb, nb);
else if (Dd === "pranchas") sb();
else if (Dd === "limpar") { t.resultado = null; t.opsNoCalculo = null; t.msg = null; ia(null); vd(); }
else if (Dd === "rota-propor") Db();
else if (Dd === "rota-aplicar") Fb(Number(Cd.getAttribute("data-i")));
else if (Dd === "rota-previa") { t.rota.previaI = null; Eb(Number(Cd.getAttribute("data-i"))); }
else if (Dd === "rota-sel-3d") Gb("aparelhos");
else if (Dd === "rota-dest-3d") Gb("destino");
else if (Dd === "colocar") Jb(Cd.getAttribute("data-fam"), Cd.getAttribute("data-tipo"));
else if (Dd === "colocar-grupo") {
var Gd = r[Cd.getAttribute("data-grupo")], Hd = j("HidFamilias"), Id = Hd && Gd ? Hd.porId(Gd) : null;
if (Id && Id.tipos.length) Jb(Gd, Id.tipos[0].id); else { t.msg = { k: "erro", t: "Família para colocar não encontrada (js/hidfamilias.js)." }; vd(); }
}
};
if (Ad.addEventListener) Ad.addEventListener("toggle", function (Bd) { var Cd = Bd.target; if (Cd && Cd.getAttribute && Cd.getAttribute("data-det")) t.ui.det[Cd.getAttribute("data-det")] = !!Cd.open; }, true);
Ad.onmouseover = function (Bd) { var Cd = Bd.target && Bd.target.closest ? Bd.target.closest("[data-rota-op]") : null; if (Cd) Eb(Number(Cd.getAttribute("data-rota-op"))); };
Ad.onmouseout = function (Bd) { var Cd = Bd.relatedTarget; if (!Cd || !Cd.closest || !Cd.closest("[data-rota-op]")) Eb(null); };
Ad.onchange = function (Bd) {
var Cd = Bd.target, Dd = Cd && Cd.getAttribute ? Cd.getAttribute("data-hid-campo") : null; if (!Dd) return;
var Ed = Cd.type === "checkbox" ? Cd.checked : Cd.value;
L();
if (Dd.indexOf("kit:") === 0 && j("HidKitUI")) { j("HidKitUI").campo(Dd, Ed); return; }
if (Dd.indexOf("pisc:") === 0 && j("HidPiscinaUI")) { j("HidPiscinaUI").campo(Dd, Ed); vd(); return; }
if (Dd === "vivo:auto") { t.auto = !!Ed; w(); t._autoFeito = null; vd(); return; }
if (Dd === "memorial") { var Fd = j("HidBiblioteca"); if (Fd && Fd.definirMemorial) Fd.definirMemorial(null, !!Ed); vd(); return; }
if (Dd === "uso") t.uso = Ed;
else if (Dd === "populacao") t.populacao = Ed;
else if (Dd.indexOf("v:") === 0) t.valores[Dd.slice(2)] = Ed;
else if (Dd.indexOf("alim:") === 0) { t.alim[Dd.split(":")[1]] = Ed; if (Dd === "alim:tipo") t.alim.tipoAuto = false; }
else if (Dd.indexOf("rec:") === 0) t.rec[Dd.split(":")[1]] = Ed;
else if (Dd.indexOf("af:") === 0) t.opcAF[Dd.split(":")[1]] = Ed;
else if (Dd === "tpl:id") { t.tpl.id = Ed; I(); vd(); return; }
else if (Dd === "aq:auto") t.aq.auto = !!Ed;
else if (Dd === "aq:limitador" || Dd === "aq:isolamento") { t.aq[Dd.split(":")[1]] = !!Ed; if (Dd === "aq:limitador") t.aq.limitadorConfirmado = !!Ed; }
else if (Dd.indexOf("aq:") === 0) { ac(M()); t.aq[Dd.split(":")[1]] = Ed; }
else if (Dd.indexOf("ap:") === 0) { t.ap[Dd.split(":")[1]] = Ed; if (Dd === "ap:cidade") t.ap.cidadeAuto = false; }
else if (Dd.indexOf("inc:ch:") === 0) t.inc.ch[Dd.split(":")[2]] = Ed;
else if (Dd.indexOf("inc:d2:") === 0) t.inc.d2[Dd.split(":")[2]] = !!Ed;
else if (Dd.indexOf("inc:") === 0) t.inc[Dd.split(":")[1]] = Ed;
else if (Dd.indexOf("tr:") === 0) t.tr[Dd.split(":")[1]] = Ed;
else if (Dd.indexOf("ind:") === 0) t.ind[Dd.split(":")[1]] = Ed;
else if (Dd.indexOf("lib:") === 0) t.lib[Dd.split(":")[1]] = Ed;
else if (Dd.indexOf("rota:sel:") === 0) { if (!t.rota.sel) { var Gd = M(), Hd = xb(Gd); t.rota.sel = {}; Hd.aparelhos.concat(Hd.pecas).forEach(function (Jd) { t.rota.sel[Jd.id] = true; }); } t.rota.sel[Dd.split(":").slice(2).join(":")] = !!Ed; return; }
else if (Dd.indexOf("rota:dest:") === 0) { t.rota.dest[Dd.split(":")[2]] = Ed; return; }
else if (Dd.indexOf("rota:geo:") === 0) { t.rota.params[Dd.split(":")[2]] = Ed; return; }
else if (Dd === "rota:piso") { t.rota.piso = Ed; return; }
else if (Dd === "rota:terreo") { t.rota.terreo = !!Ed; return; }
else if (Dd === "rota:viga") { t.rota.atravessarViga = !!Ed; return; }
I();
if (Dd === "uso" || Dd === "alim:tipo" || Dd === "rec:ligado" || /^(aq|ap|inc|tr|ind):(ligado|tipo|cidade|fluido|auto|energia)$/.test(Dd) || (Dd.indexOf("aq:") === 0 && Zb(M()).length) || Dd.indexOf("lib:") === 0) vd();
else if (/^alim:nivelAgua/.test(Dd) && (U(M(), f(Ed, null)) || Ad.querySelector('[data-hid="nivel-fora"]'))) vd();
else { var Id = Ad.querySelector('[data-hid="quadro"]'); if (Id) vd(); }
};
}
var zd = {
VERSAO: 1, opcoesAF: aa, problemasCriterio: lb, GOLPE_CAMPOS: $, autoCorrigir: Ka, pluvialAteARua: Ha, nomearCaixas: Ia, ligarCaixas: Ja,
montar: function (Ad) {
if (!Ad || !b) return false;
var Bd = b.createElement("div"); Bd.id = "hid-calc"; Ad.appendChild(Bd);
t._raiz = Bd; yd(Bd); wd(Bd);
t._autoChave = null; t._autoQuieto = 0; t._autoFeito = null; Aa();
return true;
},
travaDn: Oa, resultadoDocumentos: Pa, chaveCalculo: la, aceitarDn: Wa, trocarMarcados: qb, porta: ob, notasDn: Xa,
perguntar: function (Ad) { return typeof a.confirm === "function" ? a.confirm(Ad) : true; }, confirmarAguaFriaSemCalculo: $a, comRessalva: ab, ressalvaAF: bb, semAlimentacaoUltima: function () { return Ca; }, avisoAlimentacao: function () { return t.alim.avisoMigracao || null; }, conferenciaDn: cb, modeloMudou: ma,
aquecedoresDoModelo: Zb, aqVigente: $b, aqDaPessoa: ac, entradaAQ: fc, fichaAquecedor: cc,
calculoDoDesenho: Qa, solucoesDoDesenho: Ra, simularOps: oa,
dimensionar: ta, vivo: function () { return t.vivo; }, autoTick: function () { return za(); }, aplicar: Ga, memorial: mb, planilhas: nb, pranchas: sb, redesenhar: vd,
dadosEmpresa: Ma, pavimentos: N, materiaisProjeto: ad, modeloAtual: function () { return M(); },
listaMaterial: function () { return eb(M()); }, comIcones: jb,
programa: function () { L(); return t.uso ? Z() : null; },
entrada: function () { var Ad = M(); if (Ad) Y(Ad); return Ad ? da(Ad) : null; },
entradaDoEstado: function (Ad, Bd) {
var Cd = M(); if (!Cd) return null;
L();
Ca = !t.alim.tipo && !S({ estado: Ad, opsK: Bd }).length;
var Dd = { uso: t.uso, pav: t.valores.pavimentos, alim: t.alim.tipo, cid: t.ap.cidade, cida: t.ap.cidadeAuto, oc: t.inc.ocupacao, ar: t.inc.area, al: t.inc.altura };
try {
var Ed = { estado: Ad, ops: Cd.ops, opsK: Bd, avaliarFam: Cd.avaliarFam };
Y(Ed);
return da(Ed);
} finally { t.uso = Dd.uso; t.valores.pavimentos = Dd.pav; t.alim.tipo = Dd.alim; t.ap.cidade = Dd.cid; t.ap.cidadeAuto = Dd.cida; t.inc.ocupacao = Dd.oc; t.inc.area = Dd.ar; t.inc.altura = Dd.al; }
},
definirEntradas: function (Ad, Bd) {
var Cd = String(Ad || "geral"), Dd = JSON.parse(A);
Object.keys(Bd || {}).forEach(function (Ed) {
if (!(Ed in Dd) || Bd[Ed] == null) return;
if (Dd[Ed] && typeof Dd[Ed] === "object") Object.keys(Bd[Ed]).forEach(function (Fd) { Dd[Ed][Fd] = Bd[Ed][Fd]; }); else Dd[Ed] = Bd[Ed];
});
try { a.localStorage.setItem(F(Cd), JSON.stringify(Dd)); } catch (Ed) {}
if (E() === Cd) { if (D === null) v(); K(); Object.keys(Dd).forEach(function (Ed) { t[Ed] = Dd[Ed]; }); D = Cd; }
return Dd;
},
carregarPrefs: L, avisoCidade: oc, foraDaCaixa: function (Ad) { return U(M(), Ad); }, obraDasEntradas: function () { return D; },
cidadesPluvial: Qb, propor: Db, aplicarRota: Fb, corrigirRota: Fc, areasCobertura: Xb, htmlConfirmacoes: uc, confAdicionar: wc, uniaoPoligonos: ed, aplicarTratamento: Tc, redeInd: Jc, aplicarTemplate: Xc, trocarTipo: Rc, acaoTrocarTipo: Pc, desfazerTemplate: Yc, baixarTemplate: Zc, manual: cd, poligonosPorNivel: fd, assinatura: ka, modeloMudou: ma, pecasExistentes: ic, problemas: gd, aplicarCores: ia, indiceBiblioteca: Ib
};
Object.defineProperty(zd, "estado", { enumerable: true, get: function () { L(); return t; } });
G();
a.HidCalcUI = zd;
if (typeof module !== "undefined" && module.exports) module.exports = zd;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
