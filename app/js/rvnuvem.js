/*RA:72c95af993ae69771f818fbecad289b7:65fc4012eccf62ae8fca6ba00eb94f59*/
(function (a) {
"use strict";
var b = "::";
var c = [
{ dias: 1, rotulo: "1 dia" },
{ dias: 3, rotulo: "3 dias" },
{ dias: 7, rotulo: "7 dias" },
{ dias: 30, rotulo: "30 dias" }
];
var d = 3;
var e = 60;
var f = 30000;
var g = [
{ id: "obs", rotulo: "Observação" },
{ id: "problema", rotulo: "Problema" },
{ id: "duvida", rotulo: "Dúvida" }
];
var h = [
{ id: "mudar", rotulo: "Mudar de posição" },
{ id: "trocar", rotulo: "Trocar" },
{ id: "remover", rotulo: "Remover" },
{ id: "outra", rotulo: "Outra observação" }
];
var i = [
{ id: "pendente", rotulo: "Pendente" }, { id: "aceita", rotulo: "Aceita" }, { id: "recusada", rotulo: "Recusada" }, { id: "feita", rotulo: "Feita" }
];
function j(Aa, Ba, Ca) { for (var Da = 0; Da < Aa.length; Da++) if (Aa[Da].id === Ba) return Aa[Da].rotulo; return Ca; }
function k(Aa) { return j(h, Aa, "Outra observação"); }
function l(Aa) { return j(i, Aa, "Pendente"); }
function m(Aa) { return Math.abs(Aa).toFixed(2).replace(".", ",") + " m"; }
function n(Aa) {
if (!s(Aa, 3)) return "";
var Ba = Math.sqrt(Aa[0] * Aa[0] + Aa[2] * Aa[2]), Ca = [];
if (Ba >= 0.005) Ca.push(m(Ba) + " no chão");
if (Math.abs(Aa[1]) >= 0.005) Ca.push((Aa[1] > 0 ? "sobe " : "desce ") + m(Aa[1]));
return Ca.join(" e ");
}
function o(Aa) {
if (!Aa) return "";
var Ba = Aa.acao === "mudar" ? n(Aa.desloc) : "";
return k(Aa.acao) + (Ba ? ": " + Ba : "");
}
function p(Aa, Ba) { var Ca = String(Aa == null ? "" : Aa).replace(/\s+/g, " ").trim(); return Ba ? Ca.slice(0, Ba) : Ca; }
function q(Aa) { return typeof Aa === "number" && isFinite(Aa); }
function r(Aa) { return Aa == null ? Aa : JSON.parse(JSON.stringify(Aa)); }
function s(Aa, Ba) {
if (!Aa || Aa.length !== Ba) return null;
for (var Ca = 0; Ca < Ba; Ca++) if (!q(Aa[Ca])) return null;
return Aa.slice(0, Ba);
}
function t(Aa, Ba) {
var Ca = {};
if (!Aa) return Ca;
for (var Da = 0; Da < Ba.length; Da++) if (Aa[Ba[Da]] !== undefined) Ca[Ba[Da]] = r(Aa[Ba[Da]]);
return Ca;
}
function u(Aa, Ba, Ca) {
var Da = String(Ca || "");
return {
empresa: p(Aa, 80),
obra: p(Ba, 120),
logo: /^data:image\/(png|jpeg|webp);base64,/.test(Da) && Da.length <= f ? Da : ""
};
}
var v = ["id", "nome", "completa", "camera", "cortes", "visibilidade", "aparencias", "modelos", "estilo", "medidas"];
function w(Aa) {
return (Aa || []).filter(function (Ba) {
return Ba && Ba.camera && Ba.origem !== "bcf" && Ba.origem !== "campo";
}).slice(0, e).map(function (Ba) {
var Ca = t(Ba, v);
Ca.nome = p(Ba.nome, 80) || "Vista";
return Ca;
});
}
var x = ["id", "codigo", "n", "nome", "pai", "sub", "categoria", "corEtapa", "inicio", "termino", "marco", "critico", "estimado", "demolicao"];
function y(Aa, Ba) {
if (!Aa || !Aa.atividades || !Aa.eixo) return null;
var Ca = 0;
var Da = Aa.atividades.map(function (Ga) {
var Ha = t(Ga, x);
Ha.base = Ga.base ? t(Ga.base, ["inicio", "termino", "marco"]) : { inicio: Ga.inicio, termino: Ga.termino, marco: !!Ga.marco };
Ha.real = Ga.real ? t(Ga.real, ["ini", "fim", "pct"]) : null;
Ha.peso = 0;
return Ha;
});
var Ea = [];
(Aa.elementos || []).forEach(function (Ga) {
var Ha = Ba ? Ba(Ga.id) : "";
if (!Ha) { Ca++; return; }
Ea.push({ chave: Ha, atv: Ga.atv == null ? null : Ga.atv, fase: Ga.fase || "" });
});
var Fa = Aa.eixo;
return {
versao: 1,
inicio: Aa.inicio, fim: Aa.fim, hoje: Aa.hoje || "",
temReal: !!Aa.temReal, corte: Aa.corte || null,
dataInicioObra: Aa.dataInicioObra || Aa.inicio, dataFimObra: Aa.dataFimObra || "",
eixo: {
dias: (Fa.dias || []).map(function (Ga) { return { data: Ga.data, util: !!Ga.util, feriado: Ga.feriado || null, c: Ga.c, dow: Ga.dow }; }),
idx: r(Fa.idx || {}), totalUteis: Fa.totalUteis || 0
},
atividades: Da,
porId: r(Aa.porId || {}),
elementos: Ea,
semChave: Ca
};
}
function z(Aa, Ba) {
if (!Aa) return null;
var Ca = r(Aa), Da = [], Ea = 0;
(Aa.elementos || []).forEach(function (Fa) {
var Ga = Ba ? Ba(Fa.chave) : "";
if (!Ga) { Ea++; return; }
Da.push({ id: Ga, atv: Fa.atv, fase: Fa.fase });
});
Ca.elementos = Da;
Ca.pesoTotal = 0; Ca.custoTotal = 0; Ca.peso = "sem";
Ca.naoLocalizadas = Ea;
return Ca;
}
function A(Aa) {
var Ba = String(Aa || ""), Ca = Ba.indexOf(b);
if (Ca <= 0) return null;
return { modeloId: Ba.slice(0, Ca), resto: Ba.slice(Ca + b.length) };
}
function B(Aa) { var Ba = String(Aa || ""), Ca = Ba.indexOf("/"); return Ca > -1 ? Ba.slice(Ca + 1) : ""; }
function C(Aa, Ba) {
var Ca = {}, Da = {}, Ea = {}, Fa = {}, Ga = {};
(Ba || []).forEach(function (Ha) { if (Ha && Ha.arquivoId) Ca[Ha.arquivoId] = Ha.modeloId; });
(Aa || []).forEach(function (Ha) {
if (Ha && Ha.arquivoId && Ha.modeloId && Ca[Ha.arquivoId]) { Da[Ha.modeloId] = Ca[Ha.arquivoId]; Ea[Ca[Ha.arquivoId]] = 1; }
});
(Ba || []).forEach(function (Ha) { var Ia = Ha && !Ea[Ha.modeloId] ? B(Ha.modeloId) : ""; if (Ia) Fa[Ia] = Fa[Ia] ? "*" : Ha.modeloId; });
(Aa || []).forEach(function (Ha) { var Ia = Ha && Ha.modeloId && !Da[Ha.modeloId] ? B(Ha.modeloId) : ""; if (Ia) Ga[Ia] = (Ga[Ia] || 0) + 1; });
(Aa || []).forEach(function (Ha) {
if (!Ha || !Ha.modeloId || Da[Ha.modeloId]) return;
var Ia = B(Ha.modeloId), Ja = Ia ? Fa[Ia] : "";
if (Ja && Ja !== "*" && Ga[Ia] === 1) Da[Ha.modeloId] = Ja;
});
return Da;
}
function D(Aa) { var Ba = {}; Object.keys(Aa || {}).forEach(function (Ca) { Ba[Aa[Ca]] = Ca; }); return Ba; }
function E(Aa, Ba) {
var Ca = A(Aa);
if (!Ca || !Ba || !Object.prototype.hasOwnProperty.call(Ba, Ca.modeloId)) return Aa;
return Ba[Ca.modeloId] + b + Ca.resto;
}
function F(Aa, Ba) { return (Aa || []).map(function (Ca) { return E(Ca, Ba); }); }
function G(Aa, Ba) {
var Ca = r(Aa) || {}, Da = C(Ca.modelos, Ba);
(Ca.vistas || []).forEach(function (Fa) {
var Ga = Fa.visibilidade;
if (Ga) {
if (Ga.ocultos) Ga.ocultos = F(Ga.ocultos, Da);
if (Ga.isolados) Ga.isolados = F(Ga.isolados, Da);
if (Ga.raioXAlvo) Ga.raioXAlvo = F(Ga.raioXAlvo, Da);
}
(Fa.aparencias || []).forEach(function (Ha) { Ha.chave = E(Ha.chave, Da); });
(Fa.modelos || []).forEach(function (Ha) { if (Da[Ha.modeloId]) Ha.modeloId = Da[Ha.modeloId]; });
});
if (Ca.crono) (Ca.crono.elementos || []).forEach(function (Fa) { Fa.chave = E(Fa.chave, Da); });
var Ea = (Ca.modelos || []).filter(function (Fa) { return !Da[Fa.modeloId]; }).map(function (Fa) { return Fa.modeloId; });
return { dados: Ca, mapa: Da, semPar: Ea };
}
var H = 700 * 1024;
function I(Aa) {
Aa = Aa || {};
if (p(Aa.texto).length < 2) return "Escreva o apontamento (pelo menos 2 letras).";
if (p(Aa.texto).length > 1000) return "O texto passa de 1000 letras.";
if (p(Aa.autor).length < 2) return "Diga seu nome.";
if (!s(Aa.ponto, 3)) return "Toque num ponto do modelo.";
if (Aa.tipo === "revisao") {
var Ba = Aa.revisao;
if (!Ba || !j(h, Ba.acao, "")) return "Escolha o que fazer com a peça.";
if (Ba.acao === "mudar" && !(s(Ba.desloc, 3) && Math.abs(Ba.desloc[0]) + Math.abs(Ba.desloc[1]) + Math.abs(Ba.desloc[2]) >= 0.005)) return "Toque no lugar novo da peça.";
}
if (Aa.foto) {
var Ca = /^data:image\/(jpeg|png);base64,([A-Za-z0-9+/=]+)$/.exec(String(Aa.foto));
if (!Ca) return "Foto em formato inválido (use JPEG ou PNG).";
if (Math.floor(Ca[2].length * 3 / 4) > H) return "Foto grande demais (máx " + Math.round(H / 1024) + " KB).";
}
return null;
}
function J(Aa) {
if (Aa === "revisao") return "Pedido de revisão";
for (var Ba = 0; Ba < g.length; Ba++) if (g[Ba].id === Aa) return g[Ba].rotulo;
return "Observação";
}
function K(Aa) {
return { pos: [Aa[0] + 3.5, Aa[1] + 2.5, Aa[2] + 3.5], alvo: [Aa[0], Aa[1], Aa[2]], up: [0, 1, 0], fov: 50, orto: false };
}
function L(Aa, Ba) {
Ba = Ba || {};
var Ca = s(Aa.ponto, 3) || [0, 0, 0];
var Da = q(Aa.criado) ? new Date(Aa.criado).toISOString() : "";
var Ea = Aa.tipo === "revisao" && Aa.revisao ? { acao: p(Aa.revisao.acao, 10), desloc: s(Aa.revisao.desloc, 3), situacao: Aa.situacao || "pendente" } : null;
var Fa = {
obraId: Ba.obraId || "",
nome: J(Aa.tipo) + ": " + p(Aa.texto, 60),
origem: "campo",
origemId: String(Ba.token || "") + ":" + String(Aa.id || ""),
completa: false,
camera: K(Ca),
comentarios: [{ autor: p(Aa.autor, 60), em: Da, texto: p(Aa.texto, 1000), status: "aberto" }],
campo: {
tipo: Aa.tipo || "obs", autor: p(Aa.autor, 60), criado: Aa.criado || 0,
elemento: p(Aa.elemento, 200), chave: p(Aa.chave, 200), ponto: Ca,
token: String(Ba.token || ""), notaId: String(Aa.id || ""), temFoto: !!Aa.foto, link: p(Ba.nomeLink, 120)
}
};
if (Ea) {
Fa.campo.revisao = Ea;
Fa.nome = "Revisão: " + k(Ea.acao) + (Aa.elemento ? " · " + p(Aa.elemento, 50) : "");
}
return Fa;
}
function M(Aa, Ba, Ca) {
var Da = {};
(Ba || []).forEach(function (Ea) { if (Ea && Ea.origemId) Da[Ea.origemId] = 1; });
return (Aa || []).filter(function (Ea) { return Ea && Ea.id && !Da[String(Ca) + ":" + Ea.id]; });
}
function N(Aa) { return (Aa < 10 ? "0" : "") + Aa; }
function O(Aa) { var Ba = new Date(Aa); return N(Ba.getDate()) + "/" + N(Ba.getMonth() + 1) + " às " + N(Ba.getHours()) + ":" + N(Ba.getMinutes()); }
function P(Aa, Ba) {
var Ca = Math.max(0, Math.round(((Ba || Date.now()) - Aa) / 1000));
if (Ca < 60) return "agora há pouco";
if (Ca < 3600) return "há " + Math.round(Ca / 60) + " min";
if (Ca < 86400) return "há " + Math.round(Ca / 3600) + " h";
var Da = Math.round(Ca / 86400);
return "há " + Da + (Da === 1 ? " dia" : " dias");
}
function Q(Aa, Ba) {
Ba = Ba || Date.now();
var Ca = (Aa.expira || 0) - Ba, Da;
if (Ca <= 0) Da = "vencido";
else if (Ca < 86400000) Da = "vence hoje às " + O(Aa.expira).split(" às ")[1];
else { var Ea = Math.ceil(Ca / 86400000); Da = "vence em " + Ea + (Ea === 1 ? " dia" : " dias") + " (" + O(Aa.expira) + ")"; }
var Fa = Aa.aberturas || 0;
return {
titulo: p(Aa.nome, 120) || "Projeto",
validade: Da,
aberturas: Fa ? "aberto " + Fa + (Fa === 1 ? " vez" : " vezes") + " · última " + P(Aa.ultimaAbertura, Ba) : "ainda não foi aberto",
notas: Aa.notas ? Aa.notas + (Aa.notas === 1 ? " apontamento" : " apontamentos") : "",
semApontar: Aa.aceitaNotas === false ? "Não recebe apontamentos (link criado antes da versão que os traz para a obra). Gere um link novo para receber." : "",
vencendo: Ca > 0 && Ca < 86400000
};
}
function R(Aa) {
var Ba = /(custo|\bcost|pre[cç]o|price|venda|valor|r\$|bdi|desembolso|_5d_|^5d_)/i;
var Ca = /^(\s*#\d+\s*=\s*)(IFCPROPERTY(?:SINGLE|BOUNDED|ENUMERATED|LIST|TABLE)VALUE|IFCCOSTVALUE|IFCAPPLIEDVALUE)(\s*\()([\s\S]*)\)\s*$/i;
var Da = Aa ? Aa.length : 0;
function Ea(Xa, Ya) { var Za = "", _a = 8192; for (var $a = Xa; $a < Ya; $a += _a) Za += String.fromCharCode.apply(null, Aa.subarray($a, Math.min(Ya, $a + _a))); return Za; }
function Fa(Xa) {
return String(Xa).replace(/\\X2\\([0-9A-F]+)\\X0\\/gi, function (Ya, Za) { var _a = ""; for (var $a = 0; $a + 4 <= Za.length; $a += 4) _a += String.fromCharCode(parseInt(Za.substr($a, 4), 16)); return _a; })
.replace(/\\X\\([0-9A-F]{2})/gi, function (Ya, Za) { return String.fromCharCode(parseInt(Za, 16)); })
.replace(/\\S\\(.)/g, function (Ya, Za) { return String.fromCharCode(Za.charCodeAt(0) + 128); })
.replace(/''/g, "'");
}
function Ga(Xa) {
var Ya = [], Za = 0, _a = false, $a = 0;
for (var ab = 0; ab < Xa.length; ab++) {
var bb = Xa.charCodeAt(ab);
if (bb === 39) { if (_a && Xa.charCodeAt(ab + 1) === 39) { ab++; continue; } _a = !_a; continue; }
if (_a) continue;
if (bb === 40) Za++; else if (bb === 41) Za--;
else if (bb === 44 && Za === 0) { Ya.push(Xa.slice($a, ab)); $a = ab + 1; }
}
Ya.push(Xa.slice($a));
return Ya;
}
function Ha(Xa, Ya) {
var Za = Xa, _a = Math.min(Ya, Xa + 48);
while (Za < _a && (Aa[Za] === 32 || Aa[Za] === 10 || Aa[Za] === 13 || Aa[Za] === 9)) Za++;
if (Aa[Za] !== 35) return false;
Za++;
while (Za < _a && Aa[Za] >= 48 && Aa[Za] <= 57) Za++;
while (Za < _a && (Aa[Za] === 32 || Aa[Za] === 9)) Za++;
if (Aa[Za] !== 61) return false;
Za++;
while (Za < _a && (Aa[Za] === 32 || Aa[Za] === 9 || Aa[Za] === 10 || Aa[Za] === 13)) Za++;
if (Za + 4 > Ya) return false;
var $a = Aa[Za + 3] & 0xDF;
return (Aa[Za] & 0xDF) === 73 && (Aa[Za + 1] & 0xDF) === 70 && (Aa[Za + 2] & 0xDF) === 67 && ($a === 80 || $a === 67 || $a === 65);
}
function Ia(Xa, Ya) {
var Za = Ca.exec(Xa);
if (!Za) return null;
var _a = Za[2].toUpperCase(), $a = Ga(Za[4]), ab = false, bb;
var cb = String($a[0] || "").replace(/^\s+|\s+$/g, ""), db = /^'[\s\S]*'$/.test(cb) ? Fa(cb.slice(1, -1)) : "";
var eb = "(IFCLABEL(''))";
if (_a === "IFCCOSTVALUE" || _a === "IFCAPPLIEDVALUE") {
if ($a.length > 2 && $a[2].replace(/\s/g, "") !== "$") { $a[2] = "$"; ab = true; }
} else {
var fb = Ba.test(db) || (_a === "IFCPROPERTYSINGLEVALUE" && /^\s*IFCMONETARYMEASURE\s*\(/i.test($a[2] || ""));
if (!fb) return null;
var gb = { IFCPROPERTYSINGLEVALUE: { 2: "$" }, IFCPROPERTYENUMERATEDVALUE: { 2: eb }, IFCPROPERTYLISTVALUE: { 2: eb }, IFCPROPERTYTABLEVALUE: { 2: eb, 3: eb } }[_a];
for (bb = 2; bb < $a.length; bb++) {
var hb = gb ? (gb[bb] || null) : "$";
if (hb === null) continue;
if ($a[bb].replace(/^\s+|\s+$/g, "") !== hb) { $a[bb] = hb; ab = true; }
}
}
if (!ab) return null;
if (Ya) Ya[db || _a] = (Ya[db || _a] || 0) + 1;
return Za[1] + Za[2] + Za[3] + $a.join(",") + ")";
}
if (!/ISO-10303-21\s*;/.test(Ea(0, Math.min(Da, 1024)))) return { erro: "nao-step" };
var Ja = [], Ka = 0, La = 0, Ma = false, Na = 0, Oa = {}, Pa = Da;
for (var Qa = 0; Qa < Da; Qa++) {
var Ra = Aa[Qa];
if (Ra === 39) { if (Ma && Aa[Qa + 1] === 39) { Qa++; continue; } Ma = !Ma; continue; }
if (Ra !== 59 || Ma) continue;
if (Qa - La > 20 && Ha(La, Qa)) {
var Sa = Ia(Ea(La, Qa), Oa);
if (Sa !== null) { Ja.push({ de: Ka, ate: La, novo: Sa }); Ka = Qa; Na++; Pa += Sa.length - (Qa - La); }
}
La = Qa + 1;
}
if (!Na) return { bytes: Aa, limpos: 0, nomes: {} };
var Ta = new Uint8Array(Pa), Ua = 0;
for (var Va = 0; Va < Ja.length; Va++) {
Ta.set(Aa.subarray(Ja[Va].de, Ja[Va].ate), Ua); Ua += Ja[Va].ate - Ja[Va].de;
for (var Wa = 0; Wa < Ja[Va].novo.length; Wa++) Ta[Ua++] = Ja[Va].novo.charCodeAt(Wa) & 255;
}
Ta.set(Aa.subarray(Ka, Da), Ua);
return { bytes: Ta, limpos: Na, nomes: Oa };
}
var S = [30, 60, 90, 180, 365];
var T = 90, U = 365, V = 6, W = 64;
var X = [
{ id: "equipe", rotulo: "Equipe da obra", dica: "construtora, empreiteira, projetista" },
{ id: "cliente", rotulo: "Cliente / proprietário", dica: "dono da obra ou empresa contratante" },
{ id: "fornecedor", rotulo: "Fornecedor / prestador", dica: "material, equipamento ou serviço" },
{ id: "visitante", rotulo: "Outro / visitante", dica: "" }
];
var Y = ["Engenharia / Projetos", "Obra / Canteiro", "Planejamento / Orçamento", "Compras / Suprimentos", "Financeiro / Administrativo",
"Segurança do Trabalho / Qualidade", "Diretoria / Gestão", "Arquitetura / Design", "Outro"];
function Z(Aa) {
var Ba = String(Aa || "").toUpperCase().replace(/[.\/\-\s]/g, "");
if (!/^[0-9A-Z]{12}[0-9]{2}$/.test(Ba) || /^(.)\1{13}$/.test(Ba)) return "";
function Ca(Fa) {
var Ga = Fa.length === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], Ha = 0;
for (var Ia = 0; Ia < Fa.length; Ia++) Ha += (Fa.charCodeAt(Ia) - 48) * Ga[Ia];
var Ja = Ha % 11; return Ja < 2 ? 0 : 11 - Ja;
}
var Da = Ca(Ba.slice(0, 12)), Ea = Ca(Ba.slice(0, 12) + Da);
return (String(Da) + String(Ea)) === Ba.slice(12) ? Ba : "";
}
function _(Aa) {
var Ba = String(Aa || "").trim(), Ca = Ba.replace(/\D/g, "");
if (/^\+/.test(Ba) && !/^\+?55/.test(Ba.replace(/\s/g, ""))) return Ca.length >= 8 && Ca.length <= 15 ? "+" + Ca : "";
if ((Ca.length === 12 || Ca.length === 13) && Ca.slice(0, 2) === "55") Ca = Ca.slice(2);
if (Ca.length !== 10 && Ca.length !== 11) return "";
if (!/^[1-9][1-9]/.test(Ca)) return "";
if (Ca.length === 11 && Ca.charAt(2) !== "9") return "";
return "+55" + Ca;
}
function $(Aa) {
Aa = Aa || {};
var Ba = String(Aa.nome == null ? "" : Aa.nome).replace(/\s+/g, " ").trim().slice(0, 80);
if (Ba.split(" ").filter(function (Fa) { return Fa.replace(/[^A-Za-zÀ-ÿ]/g, "").length >= 2; }).length < 2) return { erro: "Escreva o nome completo (nome e sobrenome).", campo: "nome" };
var Ca = _(Aa.telefone);
if (!Ca) return { erro: "Telefone inválido — use DDD + número (ex.: 48 99999-9999).", campo: "telefone" };
var Da = X.map(function (Fa) { return Fa.id; });
if (Da.indexOf(Aa.tipo) < 0) return { erro: "Diga quem você é nesta obra.", campo: "tipo" };
var Ea = { nome: Ba, telefone: Ca, tipo: Aa.tipo, departamento: "", empresa: String(Aa.empresa == null ? "" : Aa.empresa).trim().slice(0, 80), cnpj: "", aceitaContato: Aa.aceitaContato === true };
if (Aa.tipo === "equipe") { if (Y.indexOf(Aa.departamento) < 0) return { erro: "Escolha o seu departamento.", campo: "departamento" }; Ea.departamento = Aa.departamento; }
if (Aa.tipo === "cliente" && Ea.empresa.length < 2) return { erro: "Diga o nome da empresa (ou o seu, se for pessoa física).", campo: "empresa" };
if (Aa.tipo === "fornecedor") { Ea.cnpj = Z(Aa.cnpj); if (!Ea.cnpj) return { erro: "CNPJ inválido — confira os 14 caracteres.", campo: "cnpj" }; }
return { visitante: Ea };
}
function aa(Aa) {
Aa = String(Aa == null ? "" : Aa);
return Aa.length < V || Aa.length > W ? "A senha precisa ter de " + V + " a " + W + " caracteres." : null;
}
function ba(Aa, Ba) {
Ba = Ba || Date.now();
var Ca = (Aa.expira || 0) - Ba, Da = Math.ceil(Ca / 86400000);
var Ea = !Aa.temModelo ? "sem modelo" : !Aa.publicado ? "despublicada" : Ca <= 0 ? "vencida" : "no ar";
return {
titulo: p(Aa.nome, 120) || "Obra",
estado: Ea,
validade: Ca <= 0 ? "venceu em " + O(Aa.expira) : "fica publicada até " + O(Aa.expira) + " (" + Da + (Da === 1 ? " dia" : " dias") + ")",
visitantes: Aa.visitantes ? Aa.visitantes + (Aa.visitantes === 1 ? " pessoa cadastrada" : " pessoas cadastradas") + (Aa.ultimoAcesso ? " · último acesso " + P(Aa.ultimoAcesso, Ba) : "") : "ninguém entrou ainda",
vencendo: Ca > 0 && Ca < 7 * 86400000
};
}
function ca(Aa) {
Aa = String(Aa);
var Ba = 0x811c9dc5, Ca = 0x01000193 ^ Aa.length;
for (var Da = 0; Da < Aa.length; Da++) {
var Ea = Aa.charCodeAt(Da);
Ba ^= Ea; Ba = (Ba + ((Ba << 1) + (Ba << 4) + (Ba << 7) + (Ba << 8) + (Ba << 24))) >>> 0;
Ca ^= Ea; Ca = (Ca + ((Ca << 1) + (Ca << 4) + (Ca << 7) + (Ca << 8) + (Ca << 24))) >>> 0;
}
function Fa(Ga) { var Ha = Ga.toString(16); while (Ha.length < 8) Ha = "0" + Ha; return Ha; }
return Fa(Ba) + Fa(Ca);
}
var da = /^[A-Za-z0-9_.:-]{1,64}$/, ea = 200, fa = 20, ga = [0.62, 0.48, 0.62];
function ha(Aa, Ba) {
var Ca = String(Aa || "") + "&" + String(Ba || ""), Da = /[#&?]amb=([^&#]*)/.exec(Ca), Ea = [], Fa = {};
if (!Da) return Ea;
var Ga = Da[1]; try { Ga = decodeURIComponent(Ga); } catch (Ha) { }
Ga.split(",").forEach(function (Ha) { Ha = Ha.trim(); if (Ha && da.test(Ha) && !Fa[Ha] && Ea.length < fa) { Fa[Ha] = 1; Ea.push(Ha); } });
return Ea;
}
function ia(Aa, Ba) { return s(Aa, 3) && s(Ba, 3) && Ba[0] > Aa[0] && Ba[1] > Aa[1] && Ba[2] > Aa[2]; }
function ja(Aa) {
var Ba = [], Ca = {};
(Aa || []).forEach(function (Da) {
if (!Da || Ba.length >= ea) return;
var Ea = p(Da.id, 64), Fa = Da.min, Ga = Da.max;
if (!Fa && q(Da.x0) && q(Da.x1) && q(Da.z0) && q(Da.z1) && q(Da.y0) && q(Da.y1)) { Fa = [Da.x0, Da.y0, Da.z0]; Ga = [Da.x1, Da.y1, Da.z1]; }
if (!da.test(Ea) || Ca[Ea] || !ia(Fa, Ga)) return;
Ca[Ea] = 1; Ba.push({ id: Ea, nome: p(Da.nome, 80) || Ea, min: Fa.slice(0, 3), max: Ga.slice(0, 3) });
});
return Ba;
}
function ka(Aa) {
return ja((Aa || []).filter(function (Ba) { return Ba && Ba.hid3d && Ba.hid3d.ambiente != null; }).map(function (Ba) { return { id: Ba.hid3d.ambiente, nome: Ba.hid3d.nome || Ba.nome, min: Ba.hid3d.min, max: Ba.hid3d.max }; }));
}
function la(Aa, Ba) {
var Ca = (Ba && Ba.ambientes) || [], Da = {}, Ea = [], Fa = [], Ga = null, Ha = null;
Ca.forEach(function (Ia) { if (Ia && Ia.id != null && ia(Ia.min, Ia.max)) Da[String(Ia.id)] = Ia; });
(Aa || []).forEach(function (Ia) {
var Ja = Da[Ia]; if (!Ja) { Fa.push(Ia); return; }
Ea.push(Ja);
Ga = Ga ? [Math.min(Ga[0], Ja.min[0]), Math.min(Ga[1], Ja.min[1]), Math.min(Ga[2], Ja.min[2])] : Ja.min.slice();
Ha = Ha ? [Math.max(Ha[0], Ja.max[0]), Math.max(Ha[1], Ja.max[1]), Math.max(Ha[2], Ja.max[2])] : Ja.max.slice();
});
return { achados: Ea, faltam: Fa, min: Ga, max: Ha, nomes: Ea.map(function (Ia) { return p(Ia.nome, 80) || String(Ia.id); }) };
}
function ma(Aa, Ba, Ca, Da) {
if (!ia(Aa, Ba)) return null;
var Ea = s(Ca, 3) || ga, Fa = [(Aa[0] + Ba[0]) / 2, (Aa[1] + Ba[1]) / 2, (Aa[2] + Ba[2]) / 2], Ga = Math.sqrt(Math.pow(Ba[0] - Aa[0], 2) + Math.pow(Ba[1] - Aa[1], 2) + Math.pow(Ba[2] - Aa[2], 2));
return { pos: [Fa[0] + Ga * Ea[0], Fa[1] + Ga * Ea[1], Fa[2] + Ga * Ea[2]], alvo: Fa, up: [0, 1, 0], fov: q(Da) ? Da : 50 };
}
var na = 6, oa = 500;
function pa(Aa) {
var Ba = /[#&]ativo=([^&#]*)/.exec(String(Aa || "")), Ca = Ba ? Ba[1] : "";
try { Ca = decodeURIComponent(Ca); } catch (Da) { }
return da.test(Ca) ? Ca : "";
}
function qa(Aa, Ba) { return da.test(String(Ba || "")) && Aa ? String(Aa) + "?ativo=" + Ba : ""; }
function ra(Aa) { return String(Aa || "").replace(/[^A-Za-z0-9]/g, "").slice(-6).toUpperCase(); }
function sa(Aa) { var Ba = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(Aa || "")); return Ba ? Ba[3] + "/" + Ba[2] + "/" + Ba[1] : ""; }
function ta(Aa, Ba) {
if (!Aa) return { achou: false, titulo: "Equipamento", local: "", aviso: "Esta ficha não está publicada. Fale com a construtora.", linhas: [] };
var Ca = { achou: true, titulo: p(Aa.nome, 160) || "Equipamento", local: "", aviso: "", linhas: [] };
if (Aa.situacao === "substituido") { Ca.aviso = "Este equipamento foi substituído. Peça a etiqueta nova à construtora."; return Ca; }
if (Aa.situacao === "retirado") { Ca.aviso = "Este equipamento foi retirado."; return Ca; }
Ca.local = [Aa.pavimento, Aa.ambiente].map(function (Fa) { return p(Fa, 120); }).filter(Boolean).join(", ");
function Da(Fa, Ga) { if (Ga) Ca.linhas.push([Fa, Ga]); }
Da("Marca e modelo", [p(Aa.marca, 120), p(Aa.modelo, 120)].filter(Boolean).join(" "));
var Ea = sa(Aa.garantiaAte);
Da("Garantia", !Ea ? "Não informada" : String(Aa.garantiaAte) < String(Ba || "") ? "Encerrada em " + Ea : "Até " + Ea);
Da("Instalado em", sa(Aa.instaladoEm));
if (Number(Aa.qtd) > 1) Da("Peças iguais", String(Aa.qtd));
Da("Número de série", p(Aa.serie, 120));
return Ca;
}
function ua(Aa, Ba, Ca) {
if (!Aa || Aa.situacao !== "ativo") return null;
var Da = {}, Ea = [], Fa = 0.005, Ga = null, Ha = null;
(Aa.chaves || []).forEach(function (Ka) { Da[E(Ka, Ba)] = 1; });
(Ca || []).forEach(function (Ka) { if (Ka && Ka.chave && Ka.aabb && Object.prototype.hasOwnProperty.call(Da, Ka.chave)) Ea.push(Ka); });
var Ia = Ea.length ? "peca" : "", Ja = (Aa.chaves || []).length <= 1;
if (!Ia && ia(Aa.min, Aa.max)) {
Ia = "caixa"; Ga = Aa.min.slice(); Ha = Aa.max.slice();
(Ca || []).forEach(function (Ka) {
if (!Ja || !Ka || !Ka.chave || !Ka.aabb || !Ka.aabb.min) return;
for (var La = 0; La < 3; La++) if (Ka.aabb.min[La] < Aa.min[La] - Fa || Ka.aabb.max[La] > Aa.max[La] + Fa) return;
Ea.push(Ka);
});
} else Ea.forEach(function (Ka) {
Ga = Ga ? Ga.map(function (La, Ma) { return Math.min(La, Ka.aabb.min[Ma]); }) : Ka.aabb.min.slice(0, 3);
Ha = Ha ? Ha.map(function (La, Ma) { return Math.max(La, Ka.aabb.max[Ma]); }) : Ka.aabb.max.slice(0, 3);
});
return Ia && Ga ? { como: Ia, chaves: Ea.map(function (Ka) { return Ka.chave; }), min: Ga, max: Ha } : null;
}
function va(Aa, Ba, Ca, Da) {
if (!s(Aa, 3) || !s(Ba, 3)) return null;
var Ea = ga, Fa = Math.sqrt(Ea[0] * Ea[0] + Ea[1] * Ea[1] + Ea[2] * Ea[2]), Ga = [Ea[0] / Fa, Ea[1] / Fa, Ea[2] / Fa], Ha = 50, Ia = Math.tan(Ha * Math.PI / 360);
var Ja = [(Aa[0] + Ba[0]) / 2, (Aa[1] + Ba[1]) / 2, (Aa[2] + Ba[2]) / 2], Ka = Da > 0.2 && Da <= 1 ? Da : 1;
var La = Math.sqrt(Math.pow(Ba[0] - Aa[0], 2) + Math.pow(Ba[1] - Aa[1], 2) + Math.pow(Ba[2] - Aa[2], 2)) / 2 + 1;
var Ma = La / (Ia * Math.min(Ka, q(Ca) && Ca > 0 ? Ca : 1));
var Na = [-Ga[1] * Ga[0], 1 - Ga[1] * Ga[1], -Ga[1] * Ga[2]], Oa = Math.sqrt(Na[0] * Na[0] + Na[1] * Na[1] + Na[2] * Na[2]), Pa = Ma * Ia * (1 - Ka);
var Qa = Ja.map(function (Ra, Sa) { return Ra - Na[Sa] / Oa * Pa; });
return { pos: Qa.map(function (Ra, Sa) { return Ra + Ga[Sa] * Ma; }), alvo: Qa, up: [0, 1, 0], fov: Ha };
}
function wa(Aa, Ba) {
var Ca = {}, Da = { novas: 0, mudadas: 0, sairam: 0, total: 0 };
function Ea(Fa) { return JSON.stringify(["nome", "situacao", "categoria", "qtd", "pavimento", "ambiente", "marca", "modelo", "instaladoEm", "garantiaAte", "serie"].map(function (Ga) { return Fa.situacao !== "ativo" && Ga !== "nome" && Ga !== "situacao" ? "" : String(Fa[Ga] == null ? "" : Fa[Ga]); }).concat(Fa.situacao === "ativo" ? (Fa.chaves || []) : [])); }
(Aa || []).forEach(function (Fa) { Ca[Fa.id] = Ea(Fa); });
(Ba || []).forEach(function (Fa) { if (!Object.prototype.hasOwnProperty.call(Ca, Fa.id)) Da.novas++; else if (Ca[Fa.id] !== Ea(Fa)) Da.mudadas++; delete Ca[Fa.id]; });
Da.sairam = Object.keys(Ca).length; Da.total = Da.novas + Da.mudadas + Da.sairam;
return Da;
}
function xa(Aa, Ba) {
Ba = Ba || {}; Aa = Aa || [];
function Ca(Ea) { return String(Ea == null ? "" : Ea).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var Da = "@page{size:A4;margin:8mm}*{box-sizing:border-box}body{font:12px Arial,sans-serif;color:#111;margin:0}.bar{padding:10px 14px;background:#eef2f7;font-size:14px}.bar button{padding:8px 14px;margin-right:10px;font-size:14px}" +
".folha{display:grid;grid-template-columns:repeat(2,1fr);gap:4mm;padding:4mm;max-width:210mm}.et{display:flex;gap:3mm;align-items:center;border:1px dashed #667;border-radius:2mm;padding:2mm;height:37mm;break-inside:avoid;overflow:hidden}" +
".qr{flex:0 0 31mm;height:31mm}.qr svg{width:31mm;height:31mm;display:block}.tx{flex:1;min-width:0;align-self:stretch;display:flex;flex-direction:column;justify-content:center}.nm{font-size:14px;font-weight:700;line-height:1.15;max-height:3.45em;overflow:hidden;overflow-wrap:anywhere}" +
".lo,.ob{font-size:10.5px;line-height:1.25;margin-top:1mm;max-height:2.5em;overflow:hidden}.ob{color:#444}.cd{font-size:10.5px;margin-top:1mm}.cd b{font-size:12px;letter-spacing:.6px}@media print{.bar{display:none}}";
return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Etiquetas de equipamento: ' + Ca(Ba.obraNome) + "</title><style>" + Da + "</style></head><body>" +
'<div class="bar"><button onclick="window.print()">Imprimir ou salvar em PDF</button>' + Aa.length + (Aa.length === 1 ? " etiqueta" : " etiquetas") + ". Imprima em tamanho real (100%), em papel adesivo. Teste a leitura antes de colar.</div>" +
'<div class="folha">' + Aa.map(function (Ea) {
return '<div class="et"><div class="qr">' + Ba.svg(Ea.url) + '</div><div class="tx"><div class="nm">' + Ca(Ea.nome) + "</div>" + (Ea.local ? '<div class="lo">' + Ca(Ea.local) + "</div>" : "") + '<div class="ob">' + Ca(Ba.obraNome) + '</div><div class="cd">Código <b>' + Ca(ra(Ea.id)) + "</b></div><div class=\"ob\">Aponte a câmera do celular</div></div></div>";
}).join("") + "</div></body></html>";
}
function ya(Aa, Ba) {
var Ca = {}; (Ba || []).forEach(function (Da) { Ca[Da.id] = Da; });
return (Aa || []).map(function (Da) {
var Ea = Ca[Da.id]; if (Da.min || !Ea || !Ea.min || JSON.stringify(Ea.chaves || []) !== JSON.stringify(Da.chaves || [])) return Da;
var Fa = r(Da); Fa.min = Ea.min; Fa.max = Ea.max; return Fa;
});
}
var za = {
PLACA_VERSAO_ETIQUETA: na, MAX_FICHAS: oa, ativoDoLink: pa, enderecoEtiqueta: qa, codigoCurto: ra,
fichaParaTela: ta, lugarDaFicha: ua, cameraFicha: va, mudancasFichas: wa, juntarCaixas: ya, folhaEtiquetas: xa,
VALIDADES: c, DIAS_PADRAO: d, TIPOS_NOTA: g, MAX_FOTO: H,
marca: u, vistasParaLink: w, cronoParaLink: y, cronoNoCelular: z,
mapaModelos: C, inverter: D, traduzir: E, traduzirDados: G,
ACOES_REVISAO: h, SITUACOES_REVISAO: i, rotuloAcao: k, rotuloSituacao: l, textoDeslocamento: n, textoRevisao: o,
validarNota: I, rotuloTipo: J, cameraPara: K, notaParaVista: L, notasNovas: M,
resumoLink: Q, tempoRelativo: P, hashCurto: ca,
PLACA_DIAS: S, PLACA_DIAS_PADRAO: T, PLACA_DIAS_MAX: U, SENHA_MIN: V, SENHA_MAX: W,
TIPOS_VISITANTE: X, DEPARTAMENTOS: Y,
cnpjOk: Z, foneE164: _, validarVisitante: $, validarSenhaPlaca: aa, resumoPlaca: ba,
limparDinheiroIfc: R,
ambienteDoLink: ha, ambientesParaLink: ja, ambientesDasVistas: ka, resolverAmbientes: la, cameraAmbiente: ma, ISO_AMB: ga
};
a.RvNuvem = za;
if (typeof module !== "undefined" && module.exports) module.exports = za;
})(typeof window !== "undefined" ? window : this);
