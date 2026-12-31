/*RA:541f31b5440cc59e311002cd3a6dfd21:b6d481638d550886038b5ad9aa31413b*/
(function (a) {
"use strict";
function b(pa) { return pa == null ? "" : String(pa); }
function c(pa) { return Array.isArray(pa) ? pa : []; }
function d(pa) { return b(pa).toLowerCase().replace(/[áàâã]/g, "a").replace(/[éê]/g, "e").replace(/[í]/g, "i").replace(/[óôõ]/g, "o").replace(/[úü]/g, "u").replace(/ç/g, "c"); }
var e = {
joelho90: { rotulo: "Joelho / curva 90°", classe: "conexao", pecaGrafo: "conexao" },
joelho45: { rotulo: "Joelho / curva 45°", classe: "conexao", pecaGrafo: "conexao" },
te: { rotulo: "Tê", classe: "conexao", pecaGrafo: "conexao" },
juncao: { rotulo: "Junção simples", classe: "conexao", pecaGrafo: "conexao" },
juncao_dupla: { rotulo: "Junção dupla", classe: "conexao", pecaGrafo: "conexao" },
juncao_reducao: { rotulo: "Junção de redução", classe: "conexao", pecaGrafo: "conexao" },
juncao_invertida:{ rotulo: "Junção invertida (ventilação)", classe: "conexao", pecaGrafo: "conexao" },
luva: { rotulo: "Luva", classe: "conexao", pecaGrafo: "conexao" },
reducao: { rotulo: "Redução / bucha", classe: "conexao", pecaGrafo: "conexao" },
cap: { rotulo: "Cap / tampão", classe: "conexao", pecaGrafo: "conexao" },
cruzeta: { rotulo: "Cruzeta", classe: "conexao", pecaGrafo: "conexao" },
uniao: { rotulo: "União / adaptador / niple / conector", classe: "conexao", pecaGrafo: "conexao" },
terminal_ventilacao: { rotulo: "Terminal de ventilação", classe: "conexao", pecaGrafo: "conexao" },
flexivel: { rotulo: "Ligação flexível", classe: "acessorio", pecaGrafo: "conexao" },
valvula: { rotulo: "Válvula (retenção, esfera, globo, alívio, redutora, admissão de ar)", classe: "acessorio", pecaGrafo: "conexao" },
hidrometro: { rotulo: "Hidrômetro", classe: "acessorio", pecaGrafo: "conexao" },
torneira_boia: { rotulo: "Torneira de boia", classe: "acessorio", pecaGrafo: "conexao" },
tampa_grelha: { rotulo: "Tampa / grelha (só quantitativo)", classe: "acessorio", pecaGrafo: null },
tubo_ligacao: { rotulo: "Tubo de ligação / descida", classe: "conexao", pecaGrafo: "conexao" },
caixa_sifonada: { rotulo: "Caixa sifonada", classe: "peca", pecaGrafo: "caixa_sifonada" },
ralo_sifonado: { rotulo: "Ralo sifonado", classe: "peca", pecaGrafo: "ralo_sifonado" },
ralo_seco: { rotulo: "Ralo seco", classe: "peca", pecaGrafo: "ralo_seco" },
caixa_inspecao: { rotulo: "Caixa de inspeção", classe: "peca", pecaGrafo: "caixa_inspecao" },
caixa_gordura: { rotulo: "Caixa de gordura", classe: "peca", pecaGrafo: "caixa_gordura" },
caixa_areia: { rotulo: "Caixa de areia (pluvial)", classe: "peca", pecaGrafo: "caixa_areia" },
passagem: { rotulo: "Caixa de passagem (sem papel na norma)", classe: "peca", pecaGrafo: "conexao" },
prolongador: { rotulo: "Prolongador / anel de caixa", classe: "acessorio", pecaGrafo: "conexao" },
sifao: { rotulo: "Sifão", classe: "acessorio", pecaGrafo: "conexao" },
registro: { rotulo: "Registro", classe: "acessorio", pecaGrafo: "conexao" },
valvula_descarga:{ rotulo: "Válvula de descarga", classe: "aparelho", aparelho: "bacia_valvula", grupo: null },
sub_ramal_valvula: { rotulo: "Descida da válvula de descarga (ponto de utilização / sub-ramal da válvula)", classe: "aparelho", aparelho: "bacia_valvula", grupo: null },
bacia_valvula: { rotulo: "Bacia (com válvula de descarga)", classe: "aparelho", aparelho: "bacia_valvula", grupo: "bacia" },
bacia_caixa: { rotulo: "Bacia com caixa acoplada", classe: "aparelho", aparelho: "bacia_caixa_acoplada", grupo: "bacia" },
mictorio: { rotulo: "Mictório", classe: "aparelho", aparelho: "mictorio", grupo: "mictorio" },
lavatorio: { rotulo: "Lavatório", classe: "aparelho", aparelho: "lavatorio", grupo: "lavatorio" },
pia: { rotulo: "Pia de cozinha", classe: "aparelho", aparelho: "pia_cozinha", grupo: "pia" },
tanque: { rotulo: "Tanque", classe: "aparelho", aparelho: "tanque", grupo: "tanque" },
chuveiro: { rotulo: "Chuveiro", classe: "aparelho", aparelho: "chuveiro", grupo: "chuveiro" },
bebedouro: { rotulo: "Bebedouro", classe: "aparelho", aparelho: "filtro_bebedouro", grupo: null },
generica: { rotulo: "Peça genérica (não entra no cálculo)", classe: "generica", pecaGrafo: null }
};
var f = { OST_PipeFitting: 1 }, g = { OST_PipeAccessory: 1 }, h = { OST_PlumbingFixtures: 1 };
var i = null;
var j = [
{ motor: "sub_ramal_valvula", re: /\bdescida\b.*\bdescarga\b/, cats: i },
{ motor: "prolongador", re: /^(?!.*com prolongador)(?:.*)(?:prolongador|prolongament)|\banel\b.*caixa|extens(ao|or).*caixa|caixa sif.*exten/, cats: i },
{ motor: "valvula_descarga", re: /^(?!.*(joelho|tubo|descida)).*(valvula.*descarga|flush ?valve|\bhydra\b)/, cats: i },
{ motor: "caixa_sifonada", re: /caixa ?sif|\bcx\.? ?sif|sifonada/, cats: i },
{ motor: "caixa_gordura", re: /gordura/, cats: i },
{ motor: "caixa_areia", re: /caixa.*areia/, cats: i },
{ motor: "tampa_grelha", re: /^(z_.*)?\b(tampa|tapa|grelha|porta grelha)\b/, cats: i },
{ motor: "te", re: /\bte de inspe/, cats: i },
{ motor: "caixa_inspecao", re: /(caixa|\bcx\b).*(inspe(c|ç)ao|inspeccion)|\bci\b/, cats: i },
{ motor: "ralo_sifonado", re: /^(?!.*pisc).*ralo.*sif/, cats: i },
{ motor: "ralo_seco", re: /^(?!.*pisc).*\bralo\b/, cats: i },
{ motor: "juncao_invertida", re: /juncao ?invertida|inverted (y|wye)/, cats: i },
{ motor: "juncao_reducao", re: /juncao.*reducao|reducao.*juncao/, cats: i },
{ motor: "juncao_dupla", re: /juncao ?dupla|juncao[ _]?x\b|double (y|wye|junction)/, cats: i },
{ motor: "juncao", re: /juncao|\bwye\b/, cats: i },
{ motor: "te", re: /(^|[^a-z])tes?([^a-z]|$)|\btee\b/, cats: f },
{ motor: "terminal_ventilacao", re: /terminal de ventila/, cats: i },
{ motor: "cruzeta", re: /cruzeta|\bcross\b/, cats: i },
{ motor: "valvula", re: /valvula (de )?(retencao|esfera|globo|alivio|redutora|admissao|pe\b)|valvula pe\b|admissao de ar/, cats: i },
{ motor: "hidrometro", re: /hidrometro/, cats: i },
{ motor: "torneira_boia", re: /torneira (de )?boia/, cats: i },
{ motor: "flexivel", re: /flexivel|engate/, cats: i },
{ motor: "joelho", re: /joelho|cotovelo|\bcurvar?\b|elbow|\bbend\b/, cats: i },
{ motor: "uniao", re: /\buniao\b|adaptador|\bniple\b|conector|bujao|\bflange\b|contraporca|\bporca\b|tubete/, cats: f },
{ motor: "reducao", re: /luva.*reducao|reducao.*luva/, cats: i },
{ motor: "luva", re: /\bluva\b|coupling/, cats: i },
{ motor: "reducao", re: /reducao|reducer|\bbucha\b/, cats: i },
{ motor: "cap", re: /\bcap\b|tampao|\bplug\b/, cats: f },
{ motor: "tubo_ligacao", re: /tubo.*(descida|ligacao)|tubo de liga/, cats: i },
{ motor: "sifao", re: /sifao/, cats: i },
{ motor: "registro", re: /registro/, cats: i },
{ motor: "mictorio", re: /mictorio|urinal/, cats: i },
{ motor: "bacia", re: /bacia|vaso sanitario|toilet|\bwc\b/, cats: i },
{ motor: "lavatorio", re: /lavatorio|\bcuba\b|lavabo|\bsink\b.*wash|washbasin/, cats: i },
{ motor: "pia", re: /\bpia\b|kitchen sink/, cats: i },
{ motor: "tanque", re: /\btanque\b.*(lavar|roupa)|tanque de lavar/, cats: h },
{ motor: "chuveiro", re: /^(?!.*(misturador|registro|base|derivacao)).*(chuveiro|ducha(?! higien)|shower)/, cats: i },
{ motor: "bebedouro", re: /bebedouro|drinking fountain/, cats: i },
{ motor: "passagem", re: /caixa.*coletora|caixa.*passagem/, cats: i, confianca: "baixa" }
];
var k = [
["sinapi", /sinapi/],
["unifilar", /unifilar|single.?line/],
["codigo", /cod(igo|\.)?\b|codigo|product ?code|item ?code|^ref(erencia)?\b|catalog ?number|numero do produto/],
["descricao", /descricao|description|^nome comercial/],
["fabricante", /fabricante|manufacturer|^marca$/],
["material", /(^|[:_\s])material\b/]
];
var l = /^\s*(tigre|amanco|krona|fortlev|deca|docol|astra|dariva(bim)?|celite|incepa)\s*[:_-]/;
function m(pa) { var qa = d(pa); for (var ra = 0; ra < k.length; ra++) if (k[ra][1].test(qa)) return k[ra][0]; return null; }
function n(pa) {
var qa = l.exec(d(pa)); if (!qa) return null;
return /^dariva/.test(qa[1]) ? "DarivaBIM" : qa[1].charAt(0).toUpperCase() + qa[1].slice(1);
}
var o = /^\d{4,6}$/;
function p(pa) {
var qa = c(pa && pa.parametros), ra = {}, sa = {};
qa.forEach(function (ya) { var za = ya.rotulo || ya.nome, Aa = m(za); if (Aa) ra[ya.nome] = Aa; var Ba = n(za); if (Ba) sa[Ba] = (sa[Ba] || 0) + 1; });
var ta = d(pa && pa.nome), ua = /tigre/.test(ta) ? "Tigre" : (/amanco/.test(ta) ? "Amanco" : null);
var va = Object.keys(sa).filter(function (ya) { return ya !== "DarivaBIM"; })[0] || null;
var wa = { fabricante: null, porTipo: {}, papeis: ra };
c(pa && pa.tipos).forEach(function (ya) {
var za = ya.valores || {}, Aa = { codigo: "", descricao: "", sinapi: "", material: "", fabricante: "" };
Object.keys(ra).forEach(function (Ba) {
var Ca = ra[Ba], Da = b(za[Ba] != null ? za[Ba] : "").trim(); if (!Da || Ca === "unifilar" || /^0$|inexistente/i.test(Da)) return;
var Ea = n((qa.filter(function (Ga) { return Ga.nome === Ba; })[0] || {}).rotulo || Ba);
if (Ca === "sinapi") { var Fa = Da.replace(/\s+/g, ""); if (o.test(Fa) && !Aa.sinapi) Aa.sinapi = Fa; return; }
if (Ca === "codigo") { if (!Aa.codigo || (Ea && Ea !== "DarivaBIM")) Aa.codigo = Da; return; }
if (!Aa[Ca] || (Ea && Ea !== "DarivaBIM")) Aa[Ca] = Da;
});
wa.porTipo[ya.id] = Aa;
});
var xa = Object.keys(wa.porTipo).map(function (ya) { return wa.porTipo[ya].fabricante; }).filter(Boolean)[0];
wa.fabricante = xa || va || ua || null;
return wa;
}
function q(pa, qa) {
var ra = { codigo: "", descricao: "", sinapi: "" };
Object.keys(qa || {}).forEach(function (sa) {
var ta = m(sa), ua = b(qa[sa]).trim(), va = n(sa);
if (!ta || !ua || /^0$|inexistente/i.test(ua)) return;
if (ta === "sinapi") { var wa = ua.replace(/\s+/g, ""); if (o.test(wa) && !ra.sinapi) ra.sinapi = wa; return; }
if (ta === "codigo" || ta === "descricao") { if (!ra[ta] || (va && va !== "DarivaBIM")) ra[ta] = ua; }
});
return ra;
}
function r(pa, qa) {
var ra = c(pa && pa.parametros), sa = (qa && qa.valores) || {}, ta = null;
ra.forEach(function (ua) { if (ta == null && /^(a|â)ngulo\b|^angle\b|:\s*(a|â)ngulo/i.test(b(ua.rotulo || ua.nome)) && isFinite(Number(sa[ua.nome]))) ta = Number(sa[ua.nome]); });
return ta;
}
function s(pa, qa) {
var ra = (pa && pa.importada) || {}, sa = b(ra.categoriaRevit);
if (ra.mapeamento && e[ra.mapeamento.motor]) return { motor: ra.mapeamento.motor, confianca: "usuario", regra: "mapeamento da pessoa", por: "usuario" };
var ta = c(pa && pa.tipos).filter(function (Ea) { return Ea.id === qa; })[0] || c(pa && pa.tipos)[0] || null;
var ua = d(ta && ta.nome), va = d(pa && pa.nome).replace(/_/g, " ");
var wa = ua ? [ua, ua + " " + va, va] : [va];
for (var xa = 0; xa < wa.length; xa++) {
for (var ya = 0; ya < j.length; ya++) {
var za = j[ya];
if (za.cats && !za.cats[sa]) continue;
if (!za.re.test(wa[xa])) continue;
var Aa = za.motor, Ba = za.confianca || (xa === 0 && ua && za.re.test(ua) ? "alta" : "media");
if (Aa === "joelho") {
var Ca = r(pa, ta), Da = function (Ea, Fa) { return new RegExp("(^|[^0-9])" + Fa + "([^0-9]|$)").test(Ea); };
if (Ca != null && Math.abs(Ca - 45) <= 1) Aa = "joelho45";
else if (Ca != null && Math.abs(Ca - 90) <= 1) Aa = "joelho90";
else if (Da(ua, 45) && !Da(ua, 90)) Aa = "joelho45";
else if (Da(ua, 90) && !Da(ua, 45)) Aa = "joelho90";
else if (Da(va, 45) && !Da(va, 90)) Aa = "joelho45";
else { Aa = "joelho90"; Ba = Da(va, 45) ? "baixa" : Ba; }
}
if (Aa === "bacia") {
if (/acoplad|caixa acoplada/.test(wa[xa])) Aa = "bacia_caixa";
else if (/convencional|valvula/.test(wa[xa])) Aa = "bacia_valvula";
else { Aa = "bacia_valvula"; Ba = "baixa"; }
}
return { motor: Aa, confianca: Ba, regra: String(za.re), por: "nome" };
}
}
return { motor: "generica", confianca: "nenhuma", regra: "sem regra para \"" + b(pa && pa.nome) + "\"", por: "nada" };
}
function t(pa, qa) {
if (!pa || !pa.importada) return pa;
var ra = p(pa), sa = s(pa, null), ta = e[sa.motor] || e.generica;
var ua = pa.importada.escritorio || {};
ua.fabricante = ra.fabricante; ua.auto = sa; ua.papeis = ra.papeis;
if (qa && qa.escritorio) { ua.biblioteca = true; ua.aviso = "uso restrito ao licenciado; não redistribuir"; }
pa.importada.escritorio = ua;
c(pa.tipos).forEach(function (va) {
var wa = ra.porTipo[va.id] || {}, xa = s(pa, va.id);
va.motor = xa.motor;
var ya = [wa.descricao || (e[xa.motor] && xa.motor !== "generica" ? e[xa.motor].rotulo : pa.nome) + (wa.descricao ? "" : " — " + va.nome)];
if (ra.fabricante || wa.codigo) ya.push([ra.fabricante, wa.codigo ? "cód. " + wa.codigo : ""].filter(Boolean).join(" "));
va.descricaoQto = ya.join(" — ");
if (wa.codigo) va.codigoFabricante = wa.codigo;
if (wa.sinapi && !b(va.codigo).trim()) { va.codigo = wa.sinapi; va.fonte = "SINAPI (parâmetro da família do escritório)"; }
});
pa.descricao = (pa.importada.categoriaNome || "Família") + " — Biblioteca do escritório" + (ra.fabricante ? " (" + ra.fabricante + ")" : "") + " · " + (ta.rotulo);
x(pa);
return pa;
}
function u(pa, qa) {
if (!pa || !pa.importada || !e[qa]) return false;
pa.importada.mapeamento = { motor: qa, em: new Date().toISOString() };
c(pa.tipos).forEach(function (ra) { ra.motor = qa; });
x(pa);
return true;
}
function v(pa) {
if (!pa || !pa.importada || pa.importada.mapeamento) return false;
var qa = s(pa, null);
return qa.motor === "generica" || qa.confianca === "baixa";
}
var w = {};
function x(pa) { if (pa && pa.id && pa.importada) w[pa.id] = pa; return pa; }
function y(pa) { return w.hasOwnProperty(pa) ? w[pa] : null; }
function z(pa) { var qa = y(pa); return !!(qa && qa.importada); }
function A(pa, qa) {
var ra = y(pa); if (!ra) return null;
return B(ra, qa);
}
function B(pa, qa) {
var ra = s(pa, qa);
var sa = e[ra.motor], ta = c(pa.tipos).filter(function (ua) { return ua.id === qa; })[0] || c(pa.tipos)[0] || {};
if (sa && sa.classe === "conexao" && ra.motor !== "cap" && ra.motor !== "terminal_ventilacao" && Array.isArray(ta.conectores) && ta.conectores.length < 2 && !pa.importada.mapeamento) return "generica";
return ra.confianca === "baixa" && !pa.importada.mapeamento ? (ra.motor === "bacia_valvula" ? "generica" : ra.motor) : ra.motor;
}
function C(pa, qa) { var ra = A(pa, qa); return ra && e[ra] ? (e[ra].pecaGrafo || null) : null; }
function D(pa, qa) { var ra = A(pa, qa); return ra && e[ra] ? (e[ra].aparelho || null) : null; }
function E(pa, qa) { var ra = A(pa, qa); return ra && e[ra] ? (e[ra].grupo || null) : null; }
function F(pa, qa) {
var ra = y(pa); if (!ra) return null;
var sa = c(ra.tipos).filter(function (wa) { return wa.id === qa; })[0] || c(ra.tipos)[0] || {};
var ta = /(\d{2,3})\s*[x×]\s*(\d{2,3})(?:\s*[x×]\s*(\d{2,3}))?/i.exec(b(sa.nome) + " " + b(ra.nome));
var ua = c(sa.conectores).filter(function (wa) { return !(Number(wa.dy) > 0.9); }).map(function (wa) { return Number(wa.dn) || 0; });
var va = ta && ta[3] ? Number(ta[3]) : (ua.length ? Math.max.apply(null, ua) : null);
return { corpo: ta ? Number(ta[1]) : null, saida: va > 0 ? va : null, diametro_m: null, retencao_L: null };
}
function G(pa) {
var qa = { total: 0, porCategoria: {}, reconhecidas: 0, genericas: [], baixa: [], porMotor: {} };
c(pa).forEach(function (ra) {
if (!ra || !ra.importada) return;
qa.total++;
var sa = ra.importada.categoriaNome || ra.importada.categoriaRevit || "?"; qa.porCategoria[sa] = (qa.porCategoria[sa] || 0) + 1;
var ta = s(ra, null);
qa.porMotor[ta.motor] = (qa.porMotor[ta.motor] || 0) + 1;
if (ta.motor === "generica") qa.genericas.push(ra.nome);
else { qa.reconhecidas++; if (ta.confianca === "baixa") qa.baixa.push(ra.nome); }
});
return qa;
}
var H = [{ id: "todas", rotulo: "Todas" }, { id: "orcapro", rotulo: "OrçaPRO" }, { id: "escritorio", rotulo: "Escritório" }, { id: "minha", rotulo: "Minhas" }];
var I = { orcapro: "OrçaPRO", escritorio: "Escritório", minha: "Minha" };
var J = { OST_PlumbingFixtures: "aparelho", OST_PipeFitting: "conexao", OST_PipeAccessory: "acessorio",
OST_MechanicalEquipment: "equipamento", OST_PlumbingEquipment: "equipamento", OST_Sprinklers: "equipamento", OST_FireProtection: "equipamento" };
function K(pa) { return J[b(pa && pa.importada && pa.importada.categoriaRevit)] || null; }
function L(pa, qa) {
if (!pa || pa.importada) return false;
if (qa && qa.nativa != null) return !!qa.nativa;
return pa._origem === "ra" || /^(hid|ra|clim|marc|orc)-/.test(b(pa.id));
}
function M(pa, qa) { if (pa && pa.importada) return "escritorio"; return L(pa, qa) ? "orcapro" : "minha"; }
function N(pa) { return c(pa && pa.conectores).length > 0 || c(pa && pa.tipos).some(function (qa) { return c(qa && qa.conectores).length > 0; }); }
function O(pa) {
if (!pa) return false;
if (pa.importada) return !!K(pa);
return /^(hid|clim|ra-clim)-/.test(b(pa.id)) || N(pa);
}
function P(pa, qa, ra) {
if (!pa) return { entra: false, id: "desenho", rotulo: "Só desenho", motor: null, motivo: "família desconhecida" };
if (!(ra && ra.dominio) && !O(pa)) return { entra: false, fora: true, id: "fora", rotulo: "", motor: null, motivo: "não é peça de instalação: o cálculo das instalações não se aplica" };
if (!pa.importada) {
return L(pa, ra) ? { entra: true, id: "calculo", rotulo: "Cálculo", motor: null, motivo: "família do OrçaPRO: entra no cálculo" }
: { entra: false, id: "desenho", rotulo: "Só desenho", motor: null, motivo: "família criada por você: o cálculo só usa as do OrçaPRO e as do escritório reconhecidas" };
}
var sa = B(pa, qa), ta = e[sa] || e.generica, ua = s(pa, qa), va = !!(pa.importada.mapeamento);
if (sa === "generica") return { entra: false, id: "desenho", rotulo: "Só desenho", motor: "generica", motivo: ua.motor === "generica" ? "sem tipo do motor: mapear para um tipo ou trocar pela peça equivalente do OrçaPRO" : "reconhecida só com dúvida (" + (e[ua.motor] || ta).rotulo + "): confirmar o tipo ou trocar pela peça equivalente do OrçaPRO" };
return { entra: true, id: "calculo", rotulo: "Cálculo", motor: sa, motivo: (va ? "mapeada por você para " : "reconhecida como ") + ta.rotulo };
}
function Q(pa, qa, ra) { var sa = M(pa, ra), ta = P(pa, qa, ra); return { origem: { id: sa, rotulo: I[sa] }, calculo: ta }; }
function R(pa, qa) {
var ra = qa || {}, sa = ra.origem || "todas";
return c(pa).filter(function (ta) {
if (sa !== "todas" && ta.origemFam !== sa) return false;
if (ra.soCalculo && !(ta.calculo && (ta.calculo.entra || ta.calculo.fora))) return false;
return true;
});
}
function S(pa, qa) {
var ra = { todas: 0, orcapro: 0, escritorio: 0, minha: 0 };
c(pa).forEach(function (sa) {
if (qa && qa.soCalculo && !(sa.calculo && (sa.calculo.entra || sa.calculo.fora))) return;
ra.todas++; if (ra[sa.origemFam] != null) ra[sa.origemFam]++;
});
return ra;
}
var T = {};
function U(pa) { try { if (a.localStorage) { var qa = a.localStorage.getItem(pa); return qa == null ? null : qa; } } catch (ra) {} return T.hasOwnProperty(pa) ? T[pa] : null; }
function V(pa, qa) { T[pa] = String(qa); try { if (a.localStorage) a.localStorage.setItem(pa, String(qa)); } catch (ra) {} return true; }
function W() { try { var pa = a.Auth && a.Auth._usuario; if (pa) return b(pa.uid || pa.id || pa.email || "local"); } catch (qa) {} return "local"; }
function X() { try { var pa = a.Gestao; return String((pa && pa._bimSel) || "geral"); } catch (qa) { return "geral"; } }
function Y(pa) { return "orcapro:bim:filtro-familias:" + (pa || W()); }
function Z(pa, qa) {
var ra = null; try { ra = JSON.parse(U(Y(pa)) || "null"); } catch (ua) { ra = null; }
ra = ra && typeof ra === "object" ? ra : {};
var sa = H.some(function (ua) { return ua.id === ra.origem; });
var ta = ra.sc && typeof ra.sc === "object" ? ra.sc[qa ? "sim" : "nao"] : undefined;
return { origem: sa ? ra.origem : "todas", soCalculo: typeof ta === "boolean" ? ta : !!qa };
}
function _(pa, qa, ra) {
var sa = null; try { sa = JSON.parse(U(Y(pa)) || "null"); } catch (ta) { sa = null; }
sa = sa && typeof sa === "object" ? sa : {}; sa.sc = sa.sc && typeof sa.sc === "object" ? sa.sc : {};
if (qa && qa.origem && H.some(function (ta) { return ta.id === qa.origem; })) sa.origem = qa.origem;
if (qa && typeof qa.soCalculo === "boolean") sa.sc[ra ? "sim" : "nao"] = qa.soCalculo;
V(Y(pa), JSON.stringify(sa));
return Z(pa, ra);
}
function $(pa) { return "orcapro:bim:hid-memorial:" + (pa || X()); }
function aa(pa) { return "orcapro:bim:hid-dimensionado:" + (pa || X()); }
function ba(pa) { return U(aa(pa)) === "1"; }
function ca(pa) { if (!ba(pa)) V(aa(pa), "1"); return true; }
function da(pa) { var qa = U($(pa)); if (qa === "1") return true; if (qa === "0") return false; return ba(pa); }
function ea(pa, qa) { V($(pa), qa ? "1" : "0"); return !!qa; }
var fa = { bacia_valvula: "hid-bacia-convencional", bacia_caixa: "hid-bacia-caixa-acoplada", mictorio: "hid-mictorio", lavatorio: "hid-lavatorio-suspenso",
pia: "hid-pia-cozinha", tanque: "hid-tanque-lavar", chuveiro: "hid-chuveiro", caixa_sifonada: "hid-caixa-sifonada", ralo_sifonado: "hid-ralo",
ralo_seco: "hid-ralo", caixa_inspecao: "hid-caixa-inspecao", caixa_gordura: "hid-caixa-gordura", caixa_areia: "hid-caixa-areia", valvula_descarga: "hid-valvula-descarga" };
function ga(pa, qa) {
if (a[pa]) return a[pa];
if (typeof require === "function") { try { return require(qa); } catch (ra) {} }
return null;
}
function ha(pa, qa) {
var ra = s(pa, qa), sa = fa[ra.motor]; if (!sa) return null;
var ta = ga("HidFamilias", "./hidfamilias.js"), ua = null;
try { ua = ta && ta.porId ? ta.porId(sa) : null; } catch (xa) { ua = null; }
if (!ua || !c(ua.tipos).length) return null;
var va = c(ua.tipos).filter(function (xa) { return !xa.oculta; }), wa = va[0];
if (ra.motor === "ralo_sifonado") wa = va.filter(function (xa) { return /sif/i.test(b(xa.nome)); })[0] || wa;
else if (ra.motor === "ralo_seco") wa = va.filter(function (xa) { return !/sif/i.test(b(xa.nome)); })[0] || wa;
else if (ra.motor === "caixa_sifonada") wa = va.filter(function (xa) { return !/seca/i.test(b(xa.nome)); })[0] || wa;
return { famId: ua.id, tipoId: wa.id, nome: ua.nome, motor: ra.motor };
}
function ia(pa) {
var qa = [];
c(pa && pa.familias).forEach(function (ra) {
var sa = y(ra.famId); if (!sa || !sa.importada || !K(sa)) return;
var ta = P(sa, ra.tipoId); if (ta.entra) return;
var ua = c(sa.tipos).filter(function (va) { return va.id === ra.tipoId; })[0];
qa.push({ id: ra.id, famId: ra.famId, tipoId: ra.tipoId, nome: b(sa.nome) + (ua && ua.nome ? " : " + ua.nome : ""), cat: K(sa), motivo: ta.motivo, equivalente: ha(sa, ra.tipoId) });
});
return qa;
}
function ja(pa, qa, ra, sa) {
var ta = ga("BimInst", "./biminst.js");
var ua = c(pa && pa.familias).filter(function (Ia) { return String(Ia.id) === String(ra); })[0];
if (!ta || !ua) return { ok: false, erro: "A peça não está no modelo.", ops: [], ligadas: 0, perdidas: 0, avisos: [] };
if (!sa || !sa.famId) return { ok: false, erro: "Escolha a peça do OrçaPRO.", ops: [], ligadas: 0, perdidas: 0, avisos: [] };
var va = { id: ua.id, famId: sa.famId, tipoId: sa.tipoId || "", x: ua.x, y: ua.y, z: ua.z, rotY: ua.rotY || 0, inst: {} };
var wa = typeof qa === "function" ? qa(ua.famId, ua.tipoId, ua.inst) : null, xa = typeof qa === "function" ? qa(va.famId, va.tipoId, va.inst) : null;
if (!xa) return { ok: false, erro: "Não consegui avaliar a peça do OrçaPRO escolhida.", ops: [], ligadas: 0, perdidas: 0, avisos: [] };
var ya = wa ? ta.conectoresDe(wa, ua) : [], za = ta.conectoresDe(xa, va), Aa = ta.TOL_CONECTOR || 0.03;
var Ba = {}, Ca = {}, Da = 0, Ea = 0, Fa = [];
function Ga(Ia, Ja) { return Math.sqrt(Math.pow(Ia.x - Ja.x, 2) + Math.pow(Ia.y - Ja.y, 2) + Math.pow(Ia.z - Ja.z, 2)); }
ya.forEach(function (Ia) {
var Ja = [];
c(pa.instalacoes && pa.instalacoes.trechos).forEach(function (La) { ["p1", "p2"].forEach(function (Ma) { if (La[Ma] && Ga(La[Ma], Ia) <= Aa) Ja.push({ t: La, p: Ma }); }); });
if (!Ja.length) return;
var Ka = null;
za.forEach(function (La, Ma) { if (Ba[Ma] || La.sistema !== Ia.sistema) return; var Na = Ga(La, Ia); if (!Ka || Na < Ka.d) Ka = { i: Ma, d: Na, k: La }; });
if (!Ka) { Ea += Ja.length; Fa.push("o conector de " + Ia.sistema + " da peça antiga não tem equivalente na nova: " + Ja.length + " ponta(s) de tubo ficaram sem ligação"); return; }
Ba[Ka.i] = 1;
Ja.forEach(function (La) {
var Ma = Ca[La.t.id] || (Ca[La.t.id] = ta.opDoTrecho(La.t));
Ma[La.p] = { x: Math.round(Ka.k.x * 10000) / 10000, y: Math.round(Ka.k.y * 10000) / 10000, z: Math.round(Ka.k.z * 10000) / 10000 };
Da++;
});
});
var Ha = [{ op: "familia", id: ua.id, famId: va.famId, tipoId: va.tipoId, x: ua.x, y: ua.y, z: ua.z, rotY: ua.rotY || 0, inst: {} }];
if (ua.host && ua.host.id != null) Ha[0].host = { id: ua.host.id, t: ua.host.t };
Object.keys(Ca).forEach(function (Ia) { Ha.push(Ca[Ia]); });
if (Da) Fa.unshift(Da + " ponta(s) de tubo foram para o conector equivalente da peça nova (a ligação continua)");
return { ok: true, ops: Ha, ligadas: Da, perdidas: Ea, avisos: Fa };
}
function ka(pa) { return b(pa).replace(/[&<>"']/g, function (qa) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[qa]; }); }
function la(pa, qa, ra) {
pa = pa || { origem: "todas", soCalculo: false }; qa = qa || { todas: 0, orcapro: 0, escritorio: 0, minha: 0 };
var sa = H.filter(function (ta) { return ta.id !== "minha" || qa.minha > 0 || pa.origem === "minha"; }).map(function (ta) {
var ua = pa.origem === ta.id;
return '<button type="button" class="fil-chip' + (ua ? " on" : "") + '" data-fil-origem="' + ta.id + '" aria-pressed="' + (ua ? "true" : "false") + '">' + ka(ta.rotulo) + " <i>" + (qa[ta.id] || 0) + "</i></button>";
}).join("");
return '<div class="fil-barra" data-fil="barra"><div class="fil-chips" role="group" aria-label="Origem da família">' + sa + "</div>" +
'<label class="fil-sw" title="' + (ra ? "Este projeto tem memorial de cálculo: a lista abre só com o que o cálculo usa." : "Mostra só as peças que entram no cálculo (as do OrçaPRO e as do escritório reconhecidas ou mapeadas).") + '">' +
'<input type="checkbox" data-fil-calc' + (pa.soCalculo ? " checked" : "") + "> <span>Só as que entram no cálculo</span></label></div>";
}
function ma(pa) {
if (!pa || !pa.origemFam) return "";
var qa = pa.calculo || { entra: false, rotulo: "Só desenho" };
if (qa.fora) return '<span class="fil-selos"><span class="fil-selo fil-o-' + ka(pa.origemFam) + '">' + ka(I[pa.origemFam] || pa.origemFam) + "</span></span>";
return '<span class="fil-selos"><span class="fil-selo fil-o-' + ka(pa.origemFam) + '">' + ka(I[pa.origemFam] || pa.origemFam) + "</span>" +
'<span class="fil-selo ' + (qa.entra ? "fil-calc" : "fil-desenho") + '"' + (qa.motivo ? ' title="' + ka(qa.motivo) + '"' : "") + ">" + ka(qa.rotulo) + "</span></span>";
}
function na() {
return ".fil-barra{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;margin:6px 0}.fil-chips{display:flex;gap:4px;flex-wrap:wrap}" +
".fil-chip{border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit;border-radius:999px;padding:2px 10px;font-size:12px;cursor:pointer}" +
".fil-chip i{font-style:normal;opacity:.65;margin-left:2px}.fil-chip.on{background:#0f766e;border-color:#0f766e;color:#fff}.fil-chip.on i{opacity:.9}" +
".fil-sw{display:inline-flex;align-items:center;gap:5px;font-size:12px;cursor:pointer}" +
".fil-selos{display:inline-flex;gap:3px;margin-left:6px;vertical-align:middle;white-space:nowrap}.fil-selo{font-size:10px;line-height:1;padding:2px 6px;border-radius:999px;border:1px solid rgba(127,127,127,.4);opacity:.85}" +
".fil-calc{background:rgba(22,163,74,.16);border-color:#16a34a;color:#15803d;opacity:1}.fil-desenho{background:rgba(127,127,127,.16);color:inherit}" +
".fil-o-escritorio{border-style:dashed}";
}
var oa = {
MOTORES: e, REGRAS: j, papel: m, textosTamanho: q, fabricantePrefixo: n, identificar: p, classificar: s,
preparar: t, mapear: u, precisaMapear: v, lembrar: x, familia: y, ehEscritorio: z,
motorDe: A, motorEfetivo: B, pecaGrafo: C, aparelho: D, grupo: E, dim: F, resumo: G,
ORIGENS: H, catSeletor: K, dominioInstalacoes: O, origemDe: M, calculoDe: P, selos: Q, aplicarFiltro: R, contagens: S,
lerFiltro: Z, gravarFiltro: _, memorialDoProjeto: da, definirMemorial: ea, temDimensionamento: ba,
marcarDimensionado: ca, obraChave: X, usuarioAtual: W, equivalenteNativo: ha, pecasSemCalculo: ia,
opsTrocar: ja, htmlControles: la, htmlSelos: ma, cssFiltro: na,
esquecerTudo: function () { w = {}; }
};
a.HidBiblioteca = oa;
if (typeof module !== "undefined" && module.exports) module.exports = oa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
