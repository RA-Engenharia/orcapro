/*RA:6c688fb932b1d8ce5a0e05434c39e19d:3457865a1d16be6c73993f79186e605e*/
(function (a) {
"use strict";
function b(Ba, Ca) { if (a[Ba]) return a[Ba]; if (typeof require === "function") { try { return require(Ca); } catch (Da) {} } return null; }
var c = String.fromCharCode(160), d = "−";
var e = { invalidos: 0, indefinidos: [] };
var f = /\b(undefined|nan|null|infinity)\b/i, g = /\b(undefined|nan|null|infinity)\b/gi;
var h = { azul: "#00406A", marrom: "#6F5F48", verde: "#3F7818", areia: "#A89868", cinza: "#9aa5b1", falha: "#a3352b", alerta: "#c27c2c" };
function i(Ba) { return typeof Ba === "number" && isFinite(Ba); }
function j(Ba, Ca) { if (Ba == null || Ba === "") return Ca; var Da = Number(Ba); return isFinite(Da) ? Da : Ca; }
function k(Ba) { return Array.isArray(Ba) ? Ba : []; }
function l(Ba) { return k(Ba).filter(function (Ca) { return Ca && typeof Ca === "object" && !Array.isArray(Ca); }); }
function m(Ba) { return Ba && typeof Ba === "object" && !Array.isArray(Ba) ? Ba : {}; }
function n(Ba, Ca) {
if (!i(Ba)) return "—";
Ca = Ca == null ? 2 : Ca;
var Da = Math.abs(Ba).toFixed(Ca), Ea = Da.split("."), Fa = Ea[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Ba < 0 && Number(Da) !== 0 ? d : "") + Fa + (Ea.length > 1 ? "," + Ea[1] : "");
}
function o(Ba, Ca, Da) { return i(Ba) ? n(Ba, Ca) + c + Da : "—"; }
function p(Ba) { return String(Ba == null ? "" : Ba).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
var q = /(\d)\.(\d{1,2}|\d{4,})(?=\s?(?:m|cm|mm|kN|kN\/m|kN\/m²|kN·m|MPa|m²|m³|kg|kgf)(?![\wÀ-ú]))/g;
function r(Ba, Ca) {
var Da = String(Ba == null ? "" : Ba).replace(q, "$1,$2");
if (f.test(Da)) { Da = Da.replace(g, "[valor indefinido]"); e.indefinidos.push((Ca ? Ca + ": " : "") + Da.slice(0, 90)); }
return p(Da);
}
function s(Ba, Ca) { var Da = Ba == null ? "" : String(Ba).trim(); return Da ? p(Da) : '<span class="ph">[' + p(Ca) + "]</span>"; }
function t(Ba) { if (!i(Ba)) { e.invalidos++; return "0"; } return String(Math.round(Ba * 10) / 10); }
function u(Ba) {
function Ca(Da) { return (Da < 10 ? "0" : "") + Da; }
if (Ba instanceof Date && !isNaN(Ba.getTime())) return Ca(Ba.getDate()) + "/" + Ca(Ba.getMonth() + 1) + "/" + Ba.getFullYear();
if (typeof Ba === "string" && Ba.trim()) return Ba.trim();
return u(new Date());
}
function v(Ba) { var Ca = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(Ba || "")); return Ca ? Ca[3] + "/" + Ca[2] + "/" + Ca[1] : String(Ba || ""); }
function w(Ba) { var Ca = []; Ba.forEach(function (Da) { if (Da != null && Da !== "" && Ca.indexOf(Da) < 0) Ca.push(Da); }); return Ca; }
function x(Ba) { return '"' + String(Ba == null ? "" : Ba).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ").replace(/</g, "\\3c ") + '"'; }
function y(Ba) { return typeof Ba === "string" && (/^data:image\/(png|jpe?g|webp|gif|svg\+xml)[;,]/i.test(Ba) || /^https?:\/\/\S+$/i.test(Ba)); }
function z(Ba) { var Ca = /(https?:\/\/[^\s),;]+)/.exec(String(Ba || "")); if (Ca) return Ca[1]; Ca = /\b((?:www\.)[a-z0-9.-]+\.[a-z]{2,}[^\s),;]*)/i.exec(String(Ba || "")); return Ca ? "https://" + Ca[1] : null; }
function A(Ba, Ca) { return Ba ? '<a href="' + p(Ba) + '">' + (Ca || p(Ba)) + "</a>" : (Ca || ""); }
function B(Ba, Ca, Da) { return n(Ba, 0) + " " + (Ba === 1 ? Ca : Da); }
function C(Ba) { Ba = String(Ba == null ? "" : Ba); return Ba.charAt(0).toUpperCase() + Ba.slice(1); }
function D(Ba) { var Ca = 0; Ba.forEach(function (Da) { Ca += j(Da, 0); }); return Ca; }
var E = "12/10/2026";
var F = [
{ id: "ABNT NBR 7190-1:2022", titulo: "Projeto de estruturas de madeira — Parte 1: Critérios de dimensionamento", situacao: "Em vigor (partes 1 a 7 publicadas em 29/06/2022; substitui a 7190:1997)",
url: "https://cbic.org.br/inovacao/2022/07/21/normas-de-madeira-e-destaque-no-boletim-de-normas-tecnicas-da-cbic/",
uso: "Critérios de dimensionamento das barras acima do piso: classes nativas e de peças estruturais (partes 1, 3 e 4), kmod = kmod1·kmod2, γw, flexocompressão e flexotração, cisalhamento, estabilidade lateral e ligações." },
{ id: "ABNT NBR 7190:1997", titulo: "Projeto de estruturas de madeira", situacao: "Cancelada (substituída pela 7190:2022)",
alerta: "Usada só nos coeficientes do piso seco: critério conservador do RT (kmod com kmod3 = 0,80 e flexão limitada a fc0,d), mais rigoroso que a edição de 2022.",
uso: "Classes C (Tabelas 8 e 9), kmod (Tabelas 10–12), γw (6.4.5) e fluência (Tabela 15) do piso seco — perfil PROJ-EST R03." },
{ id: "ABNT NBR 8681:2003", titulo: "Ações e segurança nas estruturas — Procedimento", situacao: "Cancelada em 24/09/2025; vigente a NBR 8681:2025",
alerta: "Edição à qual a NBR 7190-1:2022 remete: coeficientes γ e ψ desta emissão.",
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/5835/abnt-nbr8681-acoes-e-seguranca-nas-estruturas",
uso: "Combinações últimas e de serviço (γ = 1,4; ψ0; ψ2 = 0,4), às quais a 7190-1:2022 remete." },
{ id: "ABNT NBR 6120:2019", titulo: "Ações para o cálculo de estruturas de edificações", situacao: "Em vigor (versão corrigida 2019, confirmada em 27/03/2024)",
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/5215/abnt-nbr6120-acoes-para-o-calculo-de-estruturas-de-edificacoes",
uso: "Peso específico das madeiras (Tabela 1), sobrecargas de uso do piso." },
{ id: "ABNT NBR 6123:2023", titulo: "Forças devidas ao vento em edificações", situacao: "Em vigor (versão corrigida 2025)",
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/5616/nbr6123-forcas-devidas-ao-vento-em-edificacoes",
uso: "Pressão de vento nas paredes e na cobertura (valores recebidos da entrada do modelo; a determinação não é reproduzida aqui)." },
{ id: "ABNT NBR 7199:2025", titulo: "Vidros na construção civil — Projeto, execução e aplicações", situacao: "Em vigor (06/2025; a 2016 vale só para projeto protocolado até 180 dias depois)",
uso: "Vidro laminado da cobertura: dimensionado e fornecido pelo vidraceiro com as ações deste memorial (seção de premissas)." },
{ id: "ABNT NBR 16936:2023", titulo: "Edificações em light wood frame", situacao: "Em vigor",
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/13644/abnt-nbr16936-edificacoes-em-light-wood-frame",
uso: "Referência do sistema de paredes de wood frame (montantes, chapas, pregação)." },
{ id: "ABNT NBR 6122:2022", titulo: "Projeto e execução de fundações", situacao: "Em vigor",
url: "https://normas.com.br/visualizar/abnt-nbr-nm/5248/abnt-nbr6122-projeto-e-execucao-de-fundacoes",
uso: "Responsabilidade do projetista da fundação, que recebe as reações da seção de reações." },
{ id: "EN 1995-1-1:2004+A2:2014", titulo: "Eurocode 5 — Design of timber structures — Part 1-1: General — Common rules and rules for buildings", situacao: "Norma europeia (referência técnica)",
uso: "Ligações (modelo de Johansen, 8.2–8.5; nef, 8.34) e paredes de contraventamento (9.2.4.2, método A)." },
{ id: "ETA-18/0817 e ETA-11/0024", titulo: "Avaliações técnicas europeias dos parafusos Klimas (Wkręt-Met) e Eurotec", situacao: "Documentos dos fabricantes (catálogo)",
uso: "Regras de cálculo dos parafusos de catálogo (MadLigCalc.parafusoETA); nenhum fixador de catálogo especificado nas ligações desta emissão." }
];
var G = [
{ id: "objeto", titulo: "Objeto e documentos de referência" },
{ id: "normas", titulo: "Normas técnicas" },
{ id: "materiais", titulo: "Materiais e espécies" },
{ id: "acoes", titulo: "Ações e combinações" },
{ id: "modelo", titulo: "Modelo estrutural" },
{ id: "piso", titulo: "Piso seco" },
{ id: "superestrutura", titulo: "Estrutura acima do piso" },
{ id: "paredes", titulo: "Paredes de contraventamento" },
{ id: "ligacoes", titulo: "Ligações" },
{ id: "reacoes", titulo: "Reações para a fundação" },
{ id: "nivel", titulo: "Nível do piso" },
{ id: "compra", titulo: "Lista de materiais e compra" },
{ id: "premissas", titulo: "Premissas, pendências e itens não abrangidos" },
{ id: "referencias", titulo: "Referências" },
{ id: "termo", titulo: "Responsabilidade técnica" }
];
function H(Ba) { for (var Ca = 0; Ca < G.length; Ca++) if (G[Ca].id === Ba) return Ca + 1; return "—"; }
function I(Ba) { return "seção " + H(Ba); }
var J = { tatajuba: "Tatajuba", itauba: "Itaúba", pinus_cca: "Pinus autoclavado" };
function K() { this.nFig = 0; this.nTab = 0; this.avisos = []; this.conf = []; this.naoAbr = []; }
K.prototype.fig = function (Ba, Ca, Da) {
if (!Ba) return "";
this.nFig++;
return '<figure class="fig' + (Da ? " " + Da : "") + '" id="fig' + this.nFig + '">' + Ba + "<figcaption><b>Figura " + this.nFig + "</b> — " + Ca + "</figcaption></figure>";
};
K.prototype.tab = function (Ba, Ca, Da, Ea) {
Ea = Ea || {};
if (!Da || !Da.length) return Ea.vazio ? '<p class="nota">' + Ea.vazio + "</p>" : "";
this.nTab++;
var Fa = '<table class="t' + (Ea.classe ? " " + Ea.classe : "") + (Da.length <= 10 ? " curta" : "") + '"><caption><b>Tabela ' + this.nTab + "</b> — " + Ba + "</caption>";
if (Ca) Fa += "<thead><tr>" + Ca.map(function (Ga) { return typeof Ga === "string" ? "<th>" + Ga + "</th>" : '<th class="' + Ga.c + '">' + Ga.t + "</th>"; }).join("") + "</tr></thead>";
Fa += "<tbody>" + Da.join("") + "</tbody></table>";
if (Ea.nota) Fa += '<p class="nota">' + Ea.nota + "</p>";
return Fa;
};
K.prototype.aviso = function (Ba) { if (this.avisos.indexOf(Ba) < 0) this.avisos.push(Ba); };
K.prototype.conferir = function (Ba, Ca, Da) { this.conf.push({ id: Ba, ok: !!Ca, texto: Da }); if (!Ca) this.aviso("Conferência falhou — " + Da); };
K.prototype.naoAbrangido = function (Ba) { if (this.naoAbr.indexOf(Ba) < 0) this.naoAbr.push(Ba); };
function L(Ba, Ca, Da) { return "<td" + (Ca ? ' class="' + Ca + '"' : "") + (Da || "") + ">" + (Ba == null ? "" : Ba) + "</td>"; }
function M(Ba) { var Ca = String(Ba == null ? "" : Ba).replace(/<[^>]*>/g, ""); return L(Ba, Ca.length > 26 ? "r" : "n"); }
function N(Ba, Ca, Da) { return "<tr" + (Ca ? ' class="' + Ca + '"' : "") + (Da || "") + ">" + Ba.join("") + "</tr>"; }
function O(Ba) { return { t: Ba, c: "n" }; }
function P(Ba, Ca, Da) { return "<h3" + (Da ? ' class="' + Da + '"' : "") + ">" + Ba + " " + Ca + "</h3>"; }
function Q(Ba, Ca) { return '<div class="caixa' + (Ca ? " " + Ca : "") + '">' + Ba + "</div>"; }
function R(Ba) { return Ba ? '<span class="ok">OK</span>' : '<span class="falha">NÃO</span>'; }
function S(Ba, Ca, Da) { Ba.naoAbrangido(Da || Ca); return Q("<b>Não abrangido nesta emissão.</b> " + Ca, "neutra"); }
function T(Ba, Ca, Da, Ea, Fa, Ga) {
Ga = Ga || {};
var Ha = k(Da).filter(function (Ja) { return Ja != null && Ja !== ""; }).map(function (Ja, Ka) {
if (typeof Ja === "object") return N([L(String(Ka + 1), "n"), L(r(Ja.rotulo, Fa) + (Ja.expressao ? ' — <span class="eq">' + r(Ja.expressao, Fa) + "</span>" : "") + (Ja.valor != null ? " = " + r(Ja.valor, Fa) : ""))]);
return N([L(String(Ka + 1), "n"), L(r(Ja, Fa))]);
});
var Ia = i(Ea) && Ea <= 1 + 1e-9;
Ha.push(N([L("<b>η</b>", "n"), L("<b>η = " + n(Ea, 3) + "</b> — " + R(Ia) + (Ga.fim ? " " + Ga.fim : ""))], Ia ? "tot" : "tot linha-falha"));
return Ba.tab(Ca, [{ t: "Passo", c: "n" }, "Cálculo"], Ha, { classe: "verif", nota: Ga.nota });
}
function U(Ba, Ca) {
var Da = { r: Ba, op: Ca, d: m(Ca.documento), ob: m(Ca.obra), rp: m(Ca.responsavel) };
Da.rev = Da.d.revisao || (l(Ca.revisoes)[0] || {}).rev || "R00";
Da.data = u(Da.d.data);
Da.num = Da.d.numero || "";
Da.obraNome = Da.ob.nome || "[OBRA]";
Da.mm = b("MadMateriais", "./madmateriais.js");
Da.md = b("MadDim", "./maddim7190.js");
Da.mc = Ca.catalogo || b("MadCatalogo", "./madcatalogo.js");
Da.mp = b("MadPiso", "./madpiso.js");
Da.piso = Ba.piso && typeof Ba.piso === "object" ? Ba.piso : null;
Da.modelo = Ba.modelo && k(m(m(Ba.modelo).modelo).nos).length ? Ba.modelo : null;
Da.placas = Da.modelo ? l(Da.modelo.placasLista || Da.modelo.placas) : [];
Da.an = Ba.analise && typeof Ba.analise === "object" ? Ba.analise : null;
Da.esp = Ba.especies && typeof Ba.especies === "object" ? Ba.especies : null;
Da.paredes = Ba.paredes && m(Ba.paredes).paineis ? Ba.paredes : null;
Da.acoes = m(Ba.acoes);
Da.ligs = l(Ba.ligacoes);
Da.verifs = l(Ba.verificacoes);
Da.reac = l(Ba.reacoesFundacao);
Da.compra = Ba.compra && typeof Ba.compra === "object" ? Ba.compra : null;
return Da;
}
function V(Ba, Ca) {
var Da = Ba.mm && Ba.mm.ESPECIES ? Ba.mm.ESPECIES[Ca] : null;
return Da ? Da.nome : (J[Ca] || Ca || "—");
}
function W(Ba) {
Ba = String(Ba || "");
if (/^PILAR/.test(Ba)) return h.marrom;
if (/^COB|^FORRO/.test(Ba)) return h.verde;
if (/^BAR|^VP|^TEST|^DORM/.test(Ba)) return h.azul;
if (/^GUIA|^VERGA/.test(Ba)) return h.areia;
return null;
}
function X(Ba) {
if (Ba === "planta") return function (Ia, Ja) { return [Ia, -Ja]; };
var Ca = -32 * Math.PI / 180, Da = 28 * Math.PI / 180, Ea = Math.cos(Ca), Fa = Math.sin(Ca), Ga = Math.cos(Da), Ha = Math.sin(Da);
return function (Ia, Ja, Ka) { var La = Ia * Ea - Ja * Fa, Ma = Ia * Fa + Ja * Ea; return [La, -(Ka * Ga + Ma * Ha)]; };
}
function Y(Ba) {
var Ca = [Infinity, Infinity, -Infinity, -Infinity];
Ba.forEach(function (Da) { if (!i(Da[0]) || !i(Da[1])) return; Ca[0] = Math.min(Ca[0], Da[0]); Ca[1] = Math.min(Ca[1], Da[1]); Ca[2] = Math.max(Ca[2], Da[0]); Ca[3] = Math.max(Ca[3], Da[1]); });
return Ca;
}
function Z(Ba, Ca) {
var Da = m(m(Ba.modelo).modelo), Ea = {}, Fa = X(Ca.modo), Ga = Ca.largura || 680;
l(Da.nos).forEach(function (Ua) { Ea[Ua.id] = Ua; });
var Ha = l(Da.barras).filter(function (Ua) { return Ea[Ua.i] && Ea[Ua.j] && (!Ca.filtro || Ca.filtro(Ua)); });
if (!Ha.length) return "";
var Ia = [];
Ha.forEach(function (Ua) { var Va = Ea[Ua.i], Wa = Ea[Ua.j]; Ia.push(Fa(Va.x, Va.y, Va.z)); Ia.push(Fa(Wa.x, Wa.y, Wa.z)); });
var Ja = Y(Ia), Ka = 14, La = (Ga - 2 * Ka) / Math.max(Ja[2] - Ja[0], 1e-6);
var Ma = (Ja[3] - Ja[1]) * La + 2 * Ka + (Ca.legenda ? 26 : 0);
function Na(Ua) { return t((Ua[0] - Ja[0]) * La + Ka); }
function Oa(Ua) { return t((Ua[1] - Ja[1]) * La + Ka); }
var Pa = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + t(Ga) + " " + t(Ma) + '" class="svgm" role="img" aria-label="' + p(Ca.titulo || "modelo") + '">';
if (Ca.placas !== false) Ba.placas.forEach(function (Ua) {
var Va = k(Ua.vertices).map(function (Wa) { var Xa = Ea[Wa]; return Xa ? Fa(Xa.x, Xa.y, Xa.z) : null; }).filter(Boolean);
if (Va.length > 2) Pa += '<polygon points="' + Va.map(function (Wa) { return Na(Wa) + "," + Oa(Wa); }).join(" ") + '" fill="' + h.areia + '" fill-opacity="0.22" stroke="' + h.areia + '" stroke-width="0.6"/>';
});
var Qa = { fundo: "", frente: "" };
Ha.forEach(function (Ua) {
var Va = Fa(Ea[Ua.i].x, Ea[Ua.i].y, Ea[Ua.i].z), Wa = Fa(Ea[Ua.j].x, Ea[Ua.j].y, Ea[Ua.j].z);
var Xa = Ca.corDe ? Ca.corDe(Ua) : W(Ua.grupo), Ya = !Xa;
var Za = '<line x1="' + Na(Va) + '" y1="' + Oa(Va) + '" x2="' + Na(Wa) + '" y2="' + Oa(Wa) + '" stroke="' + (Xa || h.cinza) + '" stroke-width="' + (Ya ? 0.5 : (Ca.espessura || 1.1)) + '"/>';
if (Ya) Qa.fundo += Za; else Qa.frente += Za;
});
Pa += Qa.fundo + Qa.frente;
if (Ca.rotulos) Ca.rotulos.forEach(function (Ua) { var Va = Fa(Ua.x, Ua.y, Ua.z || 0); Pa += '<text x="' + Na(Va) + '" y="' + Oa(Va) + '" font-size="8" fill="' + h.azul + '" text-anchor="middle">' + p(Ua.texto) + "</text>"; });
if (Ca.legenda) {
var Ra = Ca.itensLegenda || [["Piso seco", h.azul], ["Pilares compostos", h.marrom], ["Coberturas e forro", h.verde], ["Viga de topo e vergas", h.areia], ["Ligações e apoios", h.cinza]];
var Sa = Ka, Ta = Ma - 12;
Ra.forEach(function (Ua) { Pa += '<rect x="' + t(Sa) + '" y="' + t(Ta - 6) + '" width="14" height="5" fill="' + Ua[1] + '"/><text x="' + t(Sa + 18) + '" y="' + t(Ta) + '" font-size="9" fill="#1d2733">' + p(Ua[0]) + "</text>"; Sa += 26 + Ua[0].length * 5.2; });
}
return Pa + "</svg>";
}
function _(Ba) {
var Ca = m(Ba.acoes.camadasPiso), Da = m(Ca.pacotes), Ea = Object.keys(Da);
if (!Ea.length) return "";
var Fa = m(Ba.r.niveisFonte), Ga = i(Fa.topo_painel) && i(Fa.topo_barrote) ? (Fa.topo_painel - Fa.topo_barrote) * 100 : null;
var Ha = 15, Ia = 120, Ja = 50, Ka = 20, La = 26;
var Ma = 0; Ea.forEach(function (Ra) { Ma = Math.max(Ma, D(k(Da[Ra]).map(function (Sa) { return Sa[2]; }))); });
var Na = La + (Ma + (Ga || 0) + 1.5) * Ha + 30, Oa = Ka + Ea.length * (Ia + Ja) + 10;
var Pa = { revest: "#d9cfb8", cola: "#b9b2a5", imperm2: "#5f7d95", contrapiso: "#c8ccd0", manta: "#3b3b3b" };
var Qa = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + t(Oa) + " " + t(Na) + '" class="svgm" role="img" aria-label="Camadas do piso">';
Ea.forEach(function (Ra, Sa) {
var Ta = Ka + Sa * (Ia + Ja), Ua = La;
Qa += '<text x="' + t(Ta + Ia / 2) + '" y="14" font-size="10" font-weight="600" fill="' + h.azul + '" text-anchor="middle">' + p(C(Ra)) + "</text>";
k(Da[Ra]).forEach(function (Wa) {
var Xa = j(Wa[2], 0), Ya = Math.max(Xa * Ha, 2.5);
Qa += '<rect x="' + t(Ta) + '" y="' + t(Ua) + '" width="' + Ia + '" height="' + t(Ya) + '" fill="' + (Pa[Wa[0]] || "#ddd") + '" stroke="#555" stroke-width="0.4"/>';
if (Ya >= 9) Qa += '<text x="' + t(Ta + 4) + '" y="' + t(Ua + Ya / 2 + 3) + '" font-size="7.5" fill="' + (Wa[0] === "manta" || Wa[0] === "imperm2" ? "#fff" : "#1d2733") + '">' + p(Wa[0]) + " " + p(n(Xa, 1)) + " cm</text>";
else Qa += '<text x="' + t(Ta + Ia + 3) + '" y="' + t(Ua + Ya / 2 + 3) + '" font-size="7" fill="#1d2733">' + p(Wa[0]) + " " + p(n(Xa, 1)) + "</text>";
Ua += Ya;
});
if (Ga) {
var Va = Ga * Ha;
Qa += '<rect x="' + t(Ta) + '" y="' + t(Ua) + '" width="' + Ia + '" height="' + t(Va) + '" fill="' + h.areia + '" fill-opacity="0.55" stroke="#555" stroke-width="0.4"/><text x="' + t(Ta + 4) + '" y="' + t(Ua + Va / 2 + 3) + '" font-size="7.5" fill="#1d2733">Painel Wall ' + p(n(Ga, 0)) + " cm</text>";
Ua += Va;
}
Qa += '<rect x="' + t(Ta + Ia / 2 - 12) + '" y="' + t(Ua) + '" width="24" height="' + t(1.2 * Ha) + '" fill="' + h.marrom + '" fill-opacity="0.55" stroke="#555" stroke-width="0.4"/><text x="' + t(Ta + Ia / 2) + '" y="' + t(Ua + 1.2 * Ha + 10) + '" font-size="7" fill="#1d2733" text-anchor="middle">barrote</text>';
});
return Qa + "</svg>";
}
function $(Ba) {
var Ca = m(m(Ba.paredes).paineis), Da = Object.keys(Ca);
if (!Da.length) return "";
var Ea = Da.map(function (Ra) { var Sa = Ca[Ra]; return Sa.eixo === "y" ? { k: Ra, a: [Sa.posicao, Sa.de], b: [Sa.posicao, Sa.ate], p: Sa } : { k: Ra, a: [Sa.de, Sa.posicao], b: [Sa.ate, Sa.posicao], p: Sa }; })
.filter(function (Ra) { return i(Ra.a[0]) && i(Ra.a[1]) && i(Ra.b[0]) && i(Ra.b[1]); });
if (!Ea.length) return "";
var Fa = []; Ea.forEach(function (Ra) { Fa.push([Ra.a[1], -Ra.a[0]]); Fa.push([Ra.b[1], -Ra.b[0]]); });
var Ga = Y(Fa), Ha = 680, Ia = 30, Ja = (Ha - 2 * Ia) / Math.max(Ga[2] - Ga[0], 1e-6), Ka = (Ga[3] - Ga[1]) * Ja + 2 * Ia + 22;
function La(Ra) { return t((Ra - Ga[0]) * Ja + Ia); }
function Ma(Ra) { return t((Ra - Ga[1]) * Ja + Ia); }
var Na = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Ha + " " + t(Ka) + '" class="svgm" role="img" aria-label="Paredes de contraventamento">';
Ea.forEach(function (Ra) {
var Sa = Ra.p, Ta = j(Sa.FvRd_kN, 0) > 0, Ua = !!Sa.reforco, Va = !Ta ? h.cinza : (Ua ? h.verde : h.azul);
Na += '<line x1="' + La(Ra.a[1]) + '" y1="' + Ma(-Ra.a[0]) + '" x2="' + La(Ra.b[1]) + '" y2="' + Ma(-Ra.b[0]) + '" stroke="' + Va + '" stroke-width="' + (Ta ? 4 : 2) + '" stroke-linecap="butt"/>';
k(Sa.aberturas).forEach(function ($a) {
var ab = Sa.eixo === "y" ? [Sa.posicao, $a[0]] : [$a[0], Sa.posicao], bb = Sa.eixo === "y" ? [Sa.posicao, $a[1]] : [$a[1], Sa.posicao];
Na += '<line x1="' + La(ab[1]) + '" y1="' + Ma(-ab[0]) + '" x2="' + La(bb[1]) + '" y2="' + Ma(-bb[0]) + '" stroke="#ffffff" stroke-width="3" stroke-dasharray="3 2"/>';
});
var Wa = (Ra.a[1] + Ra.b[1]) / 2, Xa = -(Ra.a[0] + Ra.b[0]) / 2, Ya = Sa.eixo !== "y";
var Za = Number(La(Wa)) + (Ya ? -8 : 0), _a = Number(Ma(Xa)) + (Ya ? 0 : -6);
Na += '<text x="' + t(Za) + '" y="' + t(_a) + '" font-size="8.5" fill="#1d2733" text-anchor="middle"' + (Ya ? ' transform="rotate(-90 ' + t(Za) + " " + t(_a) + ')"' : "") + ">P" + p(Ra.k) + (Ta ? " · " + p(n(Ua ? Sa.reforco.FvRd_kN : Sa.FvRd_kN, 1)) + " kN" : "") + "</text>";
});
var Oa = Ka - 8, Pa = [["Trecho que conta, 1 face", h.azul], ["Reforçado (2 faces, pregação densa)", h.verde], ["Não conta (abertura ou b < h/4)", h.cinza]], Qa = Ia;
Pa.forEach(function (Ra) { Na += '<rect x="' + t(Qa) + '" y="' + t(Oa - 6) + '" width="16" height="4" fill="' + Ra[1] + '"/><text x="' + t(Qa + 20) + '" y="' + t(Oa) + '" font-size="9">' + p(Ra[0]) + "</text>"; Qa += 34 + Ra[0].length * 5; });
return Na + "</svg>";
}
function aa(Ba) { return i(Ba) ? Ba : j(m(Ba).N, NaN); }
function ba(Ba) {
var Ca = Ba.reac.filter(function (La) { return i(La.x) && i(La.y); });
if (!Ca.length) return "";
var Da = Ca.map(function (La) { return [La.x, -La.y]; }), Ea = Y(Da), Fa = 680, Ga = 34, Ha = (Fa - 2 * Ga) / Math.max(Ea[2] - Ea[0], 1e-6), Ia = (Ea[3] - Ea[1]) * Ha + 2 * Ga + 14;
var Ja = 0; Ca.forEach(function (La) { Ja = Math.max(Ja, j(aa(La.G), 0) + j(aa(La.Q), 0)); });
var Ka = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + Fa + " " + t(Ia) + '" class="svgm" role="img" aria-label="Locação dos pilaretes">';
Ca.forEach(function (La) {
var Ma = (La.x - Ea[0]) * Ha + Ga, Na = (-La.y - Ea[1]) * Ha + Ga, Oa = j(aa(La.G), 0) + j(aa(La.Q), 0), Pa = 3 + 9 * Math.sqrt(Math.max(Oa, 0) / Math.max(Ja, 1e-6));
var Qa = j(aa(La.G), 0) < 0 || j(aa(La.Q), 0) < 0 ? h.falha : h.azul;
Ka += '<circle cx="' + t(Ma) + '" cy="' + t(Na) + '" r="' + t(Pa) + '" fill="' + Qa + '" fill-opacity="0.18" stroke="' + Qa + '" stroke-width="0.8"/>';
Ka += '<text x="' + t(Ma) + '" y="' + t(Na - Pa - 2) + '" font-size="7.5" text-anchor="middle" fill="#1d2733">' + p(La.pilarete) + "</text>";
Ka += '<text x="' + t(Ma) + '" y="' + t(Na + Pa + 8) + '" font-size="7" text-anchor="middle" fill="' + h.marrom + '">' + p(n(Oa, 1)) + "</text>";
});
return Ka + '<text x="' + Ga + '" y="' + t(Ia - 4) + '" font-size="8.5" fill="#4a5664">Círculo proporcional a G + Q característicos (kN, abaixo do pilarete). Eixos do modelo: x para a direita, y para cima.</text></svg>';
}
function ca(Ba, Ca, Da) {
var Ea = Ba.r, Fa = "", Ga = Ba.esp, Ha = Ga ? k(Ga.pecas).length : null, Ia = Ga ? D(Object.keys(m(Ga.porEspecie)).map(function (La) { return Ga.porEspecie[La].volume_m3; })) : null;
Fa += "<p>Este memorial apresenta o cálculo da estrutura de madeira da obra <b>" + p(Ba.obraNome) + "</b>" + (Ba.ob.endereco || Ba.ob.cidade ? " (" + [Ba.ob.endereco, Ba.ob.cidade].filter(Boolean).map(p).join(" — ") + ")" : "") +
", gerado pelo OrçaPRO a partir dos motores de cálculo de madeira: espécies por função, piso seco, modelo analítico, paredes de contraventamento, ligações, reações para a fundação e lista de compra. Cada número vem do resultado do cálculo; o que não foi calculado nesta emissão está identificado como <b>não abrangido</b> e listado na " + I("premissas") + ".</p>";
if (Ha != null) Fa += "<p>A estrutura tem " + B(Ha, "peça", "peças") + " de madeira (" + o(Ia, 2, "m³") + ")" + (Ba.piso ? ", piso seco sobre " + B(k(m(Ba.piso.reacoesPilaretes).pilaretes).length, "pilarete", "pilaretes") + " de concreto" : "") +
(Ba.paredes ? ", " + B(Object.keys(Ba.paredes.paineis).length, "parede", "paredes") + " de wood frame" : "") + (Ba.modelo ? " e duas coberturas sobre pilares compostos (modelo com " + n(k(Ba.modelo.modelo.nos).length, 0) + " nós e " + n(k(Ba.modelo.modelo.barras).length, 0) + " barras)" : "") + ".</p>";
var Ja = [
["Espécies e materiais", Ga ? "calculado" : null, H("materiais")],
["Ações e combinações", Ba.piso || l(Ea.combinacoes).length ? "calculado" : null, H("acoes")],
["Modelo analítico", Ba.modelo ? "gerado" : null, H("modelo")],
["Piso seco (barrotes e vigas principais)", Ba.piso ? "verificado" : null, H("piso")],
["Análise global e estabilidade", Ba.an ? "calculado" + (i(j(m(Ba.an).alphaCr, NaN)) ? " (α_cr = " + n(Ba.an.alphaCr, 1) + ")" : "") : null, H("modelo")],
["Pilares, coberturas, viga de topo e vergas", Ba.verifs.length ? B(Ba.verifs.length, "membro verificado", "membros verificados") + (Ba.verifs.filter(function (La) { return !(j(La.eta, 9) <= 1 + 1e-9); }).length ? " — " + B(Ba.verifs.filter(function (La) { return !(j(La.eta, 9) <= 1 + 1e-9); }).length, "não atende", "não atendem") : "") : null, H("superestrutura")],
["Paredes de contraventamento", Ba.paredes ? "resistência calculada; solicitação não abrangida" : null, H("paredes")],
["Ligações", Ba.ligs.filter(function (La) { return i(La.eta); }).length ? B(Ba.ligs.filter(function (La) { return i(La.eta); }).length, "verificação", "verificações") + "; " + B(Ba.ligs.filter(function (La) { return !i(La.eta); }).length, "tipo não verificado", "tipos não verificados") : null, H("ligacoes")],
["Reações para a fundação", Ba.reac.length ? (Ba.an ? "calculado (análise global)" : "calculado") : null, H("reacoes")],
["Nível do piso", Ea.nivel ? "calculado" : null, H("nivel")],
["Vidro da cobertura (NBR 7199:2025)", null, H("premissas")],
["Lista de compra", Ba.compra ? "calculado" : null, H("compra")]
];
Fa += Ca.tab("Escopo desta emissão", ["Parte", "Situação", O("Seção")], Ja.map(function (La) {
return N([L(p(La[0])), L(La[1] ? p(La[1]) : '<span class="na">não abrangido nesta emissão</span>'), M(String(La[2]))]);
}));
Fa += P(Da + ".1", "Documentos de referência");
var Ka = k(Ba.op.documentosReferencia);
Fa += Ka.length ? "<ul>" + Ka.map(function (La) { return "<li>" + r(La, "documentos") + "</li>"; }).join("") + "</ul>" : "<p>" + s("", "DOCUMENTOS DE REFERÊNCIA") + "</p>";
Fa += P(Da + ".2", "Convenções");
Fa += "<p>Unidades: m, cm, mm, kN, kN/m, kN/m², MPa. Coordenadas do modelo de madeira: x ao longo do quiosque, y transversal, z = 0 no piso acabado. Reações: N &gt; 0 = compressão no pilarete (convenção completa na " + I("reacoes") + "). η = solicitação de cálculo / resistência de cálculo (aproveitamento); η ≤ 1,00 atende (<span class=\"ok\">OK</span>), η &gt; 1,00 não atende (<span class=\"falha\">NÃO</span>).</p>";
return Fa;
}
function da(Ba, Ca) {
var Da = "<p>Normas aplicadas e situação na data deste memorial (vigência conferida no catálogo da ABNT e na biblioteca técnica da RA em " + E + "). Em cada verificação o memorial cita a edição e o item usados.</p>";
Da += Ca.tab("Normas e documentos normativos", ["Norma", "Título", "Situação", "Uso neste memorial"], F.map(function (Ea) {
return N([L("<b>" + p(Ea.id) + "</b>"), L(p(Ea.titulo) + (Ea.url ? '<span class="url">' + p(Ea.url) + "</span>" : "")), L(p(Ea.situacao) + (Ea.alerta ? '<br><span class="alerta-tx">' + p(Ea.alerta) + "</span>" : "")), L(p(Ea.uso))]);
}), { classe: "normas" });
Da += "<p>As barras acima do piso são verificadas pela NBR 7190-1:2022. O piso seco usa o critério conservador do RT (coeficientes da NBR 7190:1997, que dão resistências de cálculo menores que os da edição de 2022).</p>";
return Da;
}
function ea(Ba) {
var Ca = String(Ba && Ba.source ? Ba.source : Ba);
var Da = { "^WF_GUIA_SUP$": "Viga de topo (guia superior 10×20)", "^WF_VERGA$": "Vergas 5×20", "^WF_|^FORRO_": "Wood frame (montantes, guias, travessas) e forro", "^PISO_": "Piso seco (barrotes, vigas principais, requadros, testeiras)",
"^PILAR_|^COB_": "Pilares compostos e coberturas (pergolado)", "^BRISE|^RIPADO|^PERGOLADO": "Brises e ripados" };
return Da[Ca] || Ca.replace(/[\^$|\\]/g, " ").trim();
}
function fa(Ba, Ca, Da) {
var Ea = "", Fa = Ba.esp, Ga = Ba.r, Ha = Ba.mm;
if (!Fa) return S(Ca, "O resultado não traz a especificação de espécies.", "Especificação de espécies por função");
Ea += "<p>A espécie de cada peça segue a especificação por função decidida pelo cliente (quem compra a madeira); o cálculo pode recusar uma espécie que não passa, nunca trocá-la sem aviso. A classe de resistência é atribuição de projeto (premissa do RT), não ensaio.</p>";
var Ia = [], Ja = {};
k(Fa.pecas).forEach(function (Xa) {
var Ya = m(Xa.regra), Za = String(Ya.grupo) + "|" + (k(Ya.secoes).join(",")) + "|" + Ya.especie;
if (!Ja[Za]) { Ja[Za] = { regra: Ya, n: 0, vol: 0, de: {} }; Ia.push(Za); }
Ja[Za].n++;
if (Xa.de && Xa.de !== Xa.para) Ja[Za].de[Xa.de] = (Ja[Za].de[Xa.de] || 0) + 1;
});
var Ka = {}; l(Ga.pecas).forEach(function (Xa) { Ka[Xa.id] = j(Xa.volume_m3, 0); });
k(Fa.pecas).forEach(function (Xa) { var Ya = m(Xa.regra), Za = String(Ya.grupo) + "|" + (k(Ya.secoes).join(",")) + "|" + Ya.especie; Ja[Za].vol += j(Ka[Xa.id], 0); });
var La = l(Ga.pecas).length > 0;
Ea += Ca.tab("Espécie por função (especificação)", ["Função", "Espécie", O("Peças"), O("Volume"), "Classe adotada (premissa do RT)", "Origem da decisão"], Ia.map(function (Xa) {
var Ya = Ja[Xa], Za = Ya.regra, _a = Ha && Ha.ESPECIES ? Ha.ESPECIES[Za.especie] : null, $a = m(Ga.classes)[Za.especie];
var ab = _a ? (Ha.CLASSES_1997[$a || _a.classe1997] ? p(Ha.CLASSES_1997[$a || _a.classe1997].nome) + " (7190:1997)" : p($a || _a.classe1997)) + (_a.classe2022 ? "; " + p(_a.classe2022) + " (NBR 7190-1:2022)" : "") : s($a, "CLASSE");
var bb = Object.keys(Ya.de).map(function (cb) { return Ya.de[cb] + " peças trocadas de " + p(J[cb] || cb); }).join("; ");
return N([L(p(ea(Za.grupo)) + (Za.secoes ? " — seção " + p(k(Za.secoes).join(", ").replace(/x/g, "×")) + " cm" : "")), L(p(V(Ba, Za.especie)) + (Za.conferir ? ' <span class="alerta-tx">(a confirmar)</span>' : "")),
M(n(Ya.n, 0)), M(La ? o(Ya.vol, 3, "m³") : "—"), L(ab), L(r(Za.origem, "origem") + (Za.data ? ", " + p(v(Za.data)) : "") + (bb ? '<br><span class="nota">' + bb + "</span>" : ""))]);
}), { classe: "compacta" });
if (Ha && Ha.ESPECIES) {
var Ma = Object.keys(m(Fa.porEspecie));
Ea += Ca.tab("Propriedades das espécies usadas", ["Espécie", O("Peças"), O("Volume"), "Peso para cargas (NBR 6120:2019)", "ρk das ligações", "Uso"], Ma.map(function (Xa) {
var Ya = Ha.ESPECIES[Xa] || {}, Za = Fa.porEspecie[Xa];
return N([L("<b>" + p(Ya.nome || Xa) + "</b>"), M(n(Za.n, 0)), M(o(Za.volume_m3, 3, "m³")), L(i(Ya.gamaCarga) ? o(Ya.gamaCarga, 1, "kN/m³") + ' <span class="nota">' + r(Ya.fonteGama) + "</span>" : '<span class="alerta-tx">a confirmar</span>' + (Ya.duvida ? ' <span class="nota">' + r(Ya.duvida) + "</span>" : "")),
L(i(Ya.rhoKLig) ? o(Ya.rhoKLig, 0, "kg/m³") + ' <span class="nota">' + r(Ya.fonteRhoK) + "</span>" : "—"), L(r(Ya.uso))]);
}), { classe: "compacta", nota: "Densidade de resistência (ρk, ligações) e peso específico de carga (NBR 6120) são grandezas distintas e não se trocam uma pela outra." });
}
if (Ha && Ba.piso && Ba.piso.classe && Ba.piso.perfil) {
try {
var Na = Ha.classe(Ba.piso.classe), Oa = Ha.perfil(Ba.piso.perfil), Pa = Ha.resistencias(Ba.piso.classe, Ba.piso.perfil);
Ea += P(Da + ".1", "Classe e valores de cálculo do piso seco");
Ea += Ca.tab("Classe " + p(Na.nome) + " — " + p(Na.fonte), ["Propriedade", O("Característico"), O("De cálculo"), "Expressão"], [
N([L("Compressão paralela"), M(o(Na.fc0k, 1, "MPa")), M(o(Pa.fc0d, 2, "MPa")), L('<span class="eq">fc0,d = kmod·fc0,k/γwc = ' + n(Oa.kmod, 3) + "·" + n(Na.fc0k, 0) + "/" + n(Oa.gw.c, 1) + "</span>")]),
N([L("Cisalhamento paralelo"), M(o(Na.fvk, 1, "MPa")), M(o(Pa.fvd, 3, "MPa")), L('<span class="eq">fv,d = kmod·fv,k/γwv = ' + n(Oa.kmod, 3) + "·" + n(Na.fvk, 0) + "/" + n(Oa.gw.v, 1) + "</span>")]),
N([L("Módulo de elasticidade"), M(o(Na.Ec0m, 0, "MPa")), M(o(Pa.Eef, 0, "MPa")), L('<span class="eq">Ec0,ef = kmod·Ec0,m</span> (flecha do perfil R03)')]),
N([L("Densidade aparente"), M(o(Na.rhoAp, 0, "kg/m³")), M("—"), L("NBR 7190:1997, Tabela 9")])
], { nota: "Perfil: " + r(Oa.nome) + " — kmod = " + r(Oa.kmodPartes) + " = " + n(Oa.kmod, 3) + "; fonte: " + r(Oa.fonte) + "." });
} catch (Xa) { Ca.aviso("Materiais: " + Xa.message); }
}
Ea += P(Da + ".2", "Painéis, chapas e aço das ferragens");
var Qa = [], Ra = Ba.mc, Sa = m(Ba.r.paredesPremissas).catalogo;
if (Sa && Sa.produto) Qa.push(N([L("<b>" + r(Sa.produto) + "</b>"), L("Contraventamento das paredes de wood frame: " + n(Sa.largura_m, 2) + " × " + n(Sa.altura_m, 2) + " m, " + n(Sa.espessura_mm, 0) + " mm, " + n(Sa.massa_kg, 0) + " kg; montantes a no máximo " + n(Sa.montantesMaxCm, 0) + " cm. G e ρk da chapa: " + r(Sa.gChapa) + "; " + r(Sa.rhoKChapa) + "."), L(r(Sa.fonte))]));
var Ta = Ra && Ra.produto ? Ra.produto("eternit-painel-wall-40") : null;
if (Ta) {
var Ua = m(Ta.dados_tecnicos), Va = l(Ta.variantes)[0] || {};
Qa.push(N([L("<b>" + r(Ta.fabricante + " " + Ta.linha) + "</b>"), L(r(Ta.nome_pt) + ". " + n(Va.L_mm / 1000, 2) + " × " + n(Va.largura_mm / 1000, 2) + " m, " + n(Va.massa_kg_m2, 0) + " kg/m²; densidade aproximada " + o(Ua.densidade_aprox_kg_m3_40mm, 0, "kg/m³") + '. <span class="alerta-tx">' + r(m(Ta.item_orcamento_nibra).obs) + "</span>"), L(r(m(Ra.fonte(Ta)).titulo || "ficha técnica") + ", p. " + r(Ua.pagina))]));
}
Qa.push(N([L("<b>Aço inoxidável A4-70</b>"), L("Barras roscadas, chumbadores químicos e tirefonds das ligações: fub = 700 MPa (classe de propriedade 70)."), L("ISO 3506-1; EN 1993-1-8, Tabela 3.4")]));
Ea += Ca.tab("Painéis e aço", ["Material", "Especificação", "Fonte"], Qa, { classe: "compacta" });
var Wa = k(Fa.conferir);
if (Wa.length || (Ha && Ha.ESPECIES && Ha.ESPECIES.pinus_cca && Ha.ESPECIES.pinus_cca.duvida))
Ea += P(Da + ".3", "Itens a confirmar") + "<ul>" + Wa.map(function (Xa) { return "<li>" + r(Xa.nota, "conferir") + " (" + B(j(Xa.n, 0), "peça", "peças") + ")</li>"; }).join("") +
(Ha && Ha.ESPECIES.pinus_cca && Ha.ESPECIES.pinus_cca.duvida ? "<li>" + r(Ha.ESPECIES.pinus_cca.duvida) + ".</li>" : "") + "</ul>";
return Ea;
}
function ga(Ba, Ca, Da) {
var Ea = "", Fa = Ba.piso, Ga = m(Ba.acoes.camadasPiso), Ha = m(Ba.acoes.cargasCype), Ia = m(Ba.acoes.ventoParedes), Ja = 0;
function Ka(Ya) { Ja++; return P(Da + "." + Ja, Ya); }
var La = m(Ga.pacotes), Ma = Object.keys(La);
if (Ma.length) {
Ea += Ka("Piso: camadas por zona (permanentes sobre o Painel Wall)");
Ea += "<p>O piso executado é o <b>contrapiso</b> armado sobre manta asfáltica, apoiado no Painel Wall 40 mm. Peso de cada camada = espessura × peso específico (NBR 6120:2019); os pacotes, espessuras e pesos específicos são os do arquivo de camadas do piso" + (Ga.revisao ? " (" + r(Ga.revisao) + ")" : "") + ".</p>";
var Na = [];
Ma.forEach(function (Ya) {
var Za = 0, _a = k(La[Ya]);
_a.forEach(function (ab, bb) {
var cb = j(ab[2], NaN), db = j(ab[3], NaN), eb = cb / 100 * db; Za += i(eb) ? eb : 0;
Na.push(N([bb === 0 ? L("<b>" + p(C(Ya)) + "</b>", "", ' rowspan="' + (_a.length + 1) + '"') : "", L(p(ab[0])), L(r(ab[1], "camada")), M(o(cb, 1, "cm")), M(o(db, 1, "kN/m³")), M(o(eb, 3, "kN/m²"))].filter(Boolean)));
});
var $a = m(m(Ga.zonas)[Ya]);
Na.push(N([L("Soma das camadas " + o(Za, 3, "kN/m²") + "; com o Painel Wall: " + o($a.peso_camadas_kN_m2, 2, "kN/m²") + "; G adotado no cálculo R03: " + o($a.G_do_calculo_kN_m2, 2, "kN/m²") + (i($a.area_m2) ? "; área " + o($a.area_m2, 2, "m²") : ""), "", ' colspan="5"')], "tot"));
});
Ea += Ca.tab("Camadas do piso por zona", ["Zona", "Camada", "Descrição", O("e"), O("γ"), O("Peso")], Na, { classe: "compacta camadas" });
Ea += Ca.fig(_(Ba), "Camadas do piso por zona (espessuras em escala), sobre o Painel Wall e o barrote. Fonte: arquivo de camadas do piso e níveis da fonte de peças.");
} else Ca.naoAbrangido("Detalhamento das camadas do piso por zona (contrapiso, manta, revestimento): não veio no resultado.");
if (Fa && Fa.cargasZona) {
var Oa = Fa.cargasZona, Pa = m(Oa.G_Z_kN_m2), Qa = m(Oa.Q_Z_kN_m2), Ra = Ba.mp && Ba.mp.QUIOSQUE ? m(Ba.mp.QUIOSQUE.G) : {};
Ea += Ka("Piso: cargas por zona de cálculo");
Ea += Ca.tab("Cargas características do piso por zona de cálculo", ["Zona", O("G (permanente)"), O("Q (sobrecarga de uso)"), "Observação"], Object.keys(Pa).map(function (Ya) {
var Za = i(j(Fa.gTijolo, NaN)) && i(Ra[Ya]) && Math.abs(Pa[Ya] - Ra[Ya] - Fa.gTijolo) < 1e-6 ? "inclui os tijolos espalhados da ducha: " + o(Fa.gTijolo, 3, "kN/m²") + " sobre " + o(Ra[Ya], 2, "kN/m²") : "";
return N([L(p(C(Ya))), M(o(Pa[Ya], 2, "kN/m²")), M(o(Qa[Ya], 1, "kN/m²")), L(Za)]);
}), { nota: "Q: NBR 6120:2019 (valores adotados no cálculo emitido R03). Revestimento de parede sobre o peso do modelo: " + o(Oa.G_revest_parede_kN_m, 2, "kN/m") + "." });
var Sa = l(Fa.paredes);
if (Sa.length) Ea += Ca.tab("Paredes apoiadas no piso (carga linear permanente)", ["Painel", "Início (x; y)", "Fim (x; y)", O("g")], Sa.map(function (Ya) {
return N([L((/^PN/.test(String(Ya.painel)) ? "" : "PN-") + p(Ya.painel)), L(n(k(Ya.a)[0], 3) + "; " + n(k(Ya.a)[1], 3) + " m"), L(n(k(Ya.b)[0], 3) + "; " + n(k(Ya.b)[1], 3) + " m"), M(o(Ya.g_kN_m, 3, "kN/m"))]);
}), { classe: "compacta" });
} else Ca.naoAbrangido("Cargas do piso por zona: o resultado não traz o piso.");
if (Object.keys(Ha).length) {
Ea += Ka("Coberturas e paredes (ações do modelo global)");
var Ta = Object.keys(m(Ha.parede_kN_por_parcela)).map(function (Ya) { return N([L(r(Ya)), M(o(Ha.parede_kN_por_parcela[Ya], 2, "kN"))]); });
Ta.push(N([L("<b>Total das paredes</b> (comprimento " + o(Ha.parede_comprimento_m, 2, "m") + " → " + o(Ha.q_parede_kN_m, 3, "kN/m") + ")"), M("<b>" + o(Ha.parede_total_kN, 2, "kN") + "</b>")], "tot"));
Ea += Ca.tab("Peso das paredes por parcela", ["Parcela", O("Peso")], Ta, { classe: "compacta" });
var Ua = [];
if (i(Ha.cobertura_g_kN_m2)) Ua.push(N([L("Permanente da cobertura (vidro, ripado, vedação)"), M(o(Ha.cobertura_g_kN_m2, 3, "kN/m²"))]));
Object.keys(m(Ha.longarina_CP_kN_m)).forEach(function (Ya) { Ua.push(N([L("Longarina — permanente — " + r(Ya)), M(o(Ha.longarina_CP_kN_m[Ya], 3, "kN/m"))])); });
Object.keys(m(Ha.longarina_SCcob_kN_m)).forEach(function (Ya) { Ua.push(N([L("Longarina — sobrecarga de cobertura — " + r(Ya)), M(o(Ha.longarina_SCcob_kN_m[Ya], 3, "kN/m"))])); });
Ea += Ca.tab("Cargas da cobertura aplicadas ao modelo", ["Ação", O("Valor")], Ua, { classe: "compacta" });
}
if (i(j(Ia.q_kPa, NaN)) || i(j(Ha.vento_q_kPa, NaN))) {
Ea += Ka("Vento");
Ea += "<p>Pressão dinâmica q = " + o(j(Ia.q_kPa, Ha.vento_q_kPa), 3, "kPa") + (i(Ha.S2) ? " (S2 = " + n(Ha.S2, 3) + ")" : "") + (i(Ia.Ca) ? "; coeficiente de arrasto das paredes Ca = " + n(Ia.Ca, 2) : "") + (i(Ia.h_parede_m) ? "; altura das paredes " + o(Ia.h_parede_m, 2, "m") : "") +
". Os valores vieram prontos da entrada do modelo (NBR 6123:2023); a determinação de V0, S1, S2 e S3 não é reproduzida neste memorial.</p>";
Ca.naoAbrangido("Determinação da pressão de vento pela NBR 6123:2023 (V0, S1, S2, S3): a pressão veio pronta da entrada do modelo.");
var Va = ["X", "Y"].filter(function (Ya) { return Ia[Ya]; }).map(function (Ya) {
var Za = Ia[Ya]; return N([L("Vento em " + Ya), M(o(Za.fachada_fechada_m, 2, "m")), M(o(Za.F_total_kN, 2, "kN")), M(o(Za.topo_kN, 2, "kN")), M(o(Za.piso_kN, 2, "kN")), M(o(Za.topo_por_face_kN_m, 3, "kN/m"))]);
});
if (Va.length) Ea += Ca.tab("Forças de vento nas paredes", ["Direção", O("Fachada fechada"), O("F total"), O("Topo"), O("Piso"), O("Topo por face")], Va);
var Wa = [];
Object.keys(m(Ha.longarina_succao_kN_m)).forEach(function (Ya) { Wa.push(N([L("Sucção na longarina — " + r(Ya)), M(o(Ha.longarina_succao_kN_m[Ya], 3, "kN/m"))])); });
if (i(Ha.vento_lateral_cobertura_kN_m_por_borda)) Wa.push(N([L("Vento lateral na borda da cobertura"), M(o(Ha.vento_lateral_cobertura_kN_m_por_borda, 3, "kN/m"))]));
if (i(Ha.vento_pilar_kN_m)) Wa.push(N([L("Vento nos pilares"), M(o(Ha.vento_pilar_kN_m, 3, "kN/m"))]));
if (Wa.length) Ea += Ca.tab("Vento na cobertura e nos pilares", ["Ação", O("Valor")], Wa, { classe: "compacta" });
} else Ca.naoAbrangido("Vento: o resultado não traz a pressão de vento.");
var Xa = l(Ba.r.combinacoes);
Ea += Ka("Combinações e coeficientes de modificação");
if (Xa.length) {
Ea += "<p>Combinações da NBR 8681:2003 (edificação tipo 2, γ = 1,4), às quais a NBR 7190-1:2022 remete; ψ0 = 0,7 para a sobrecarga e 0,6 para o vento. kmod1 de longa duração quando a variável principal é a sobrecarga e de curta duração quando é o vento; kmod2 da classe de umidade 3. A NBR 8681:2025 está em vigor e não foi conferida.</p>";
Ea += Ca.tab("Combinações usadas", ["Tipo", "Combinação", O("kmod"), "kmod (partes)", "Uso"], Xa.map(function (Ya) {
return N([L(p(Ya.tipo)), L('<span class="eq">' + r(Ya.expressao, "combinação") + "</span>"), M(i(Ya.kmod) ? n(Ya.kmod, 3) : "—"), L(r(Ya.kmodTxt || "")), L(r(Ya.uso || ""))]);
}), { classe: "compacta" });
} else Ea += S(Ca, "O resultado não traz a lista de combinações.", "Lista de combinações de ações");
return Ea;
}
function ha(Ba, Ca, Da) {
var Ea = "", Fa = Ba.modelo;
if (!Fa) return S(Ca, "O resultado não traz o modelo analítico.", "Modelo analítico");
var Ga = Fa.modelo, Ha = m(Fa.resumo);
Ea += "<p>O modelo analítico é gerado da mesma fonte de peças que gera o modelo BIM e o IFC (nada é modelado à mão no programa de análise): " + n(k(Ga.nos).length, 0) + " nós, " + n(k(Ga.barras).length, 0) + " barras, " + n(k(Ga.apoios).length, 0) + " apoios, " + n(k(Fa.placas).length, 0) + " placas (paredes que travam)" +
(i(Ha.areaCoberturaM2) ? " e " + o(Ha.areaCoberturaM2, 2, "m²") + " de cobertura" : "") + ". Sistema: " + r(Ga.sistema) + "; apoios na cota única " + o(Ga.z_apoios, 2, "m") + ".</p>";
Ea += P(Da + ".1", "Regras de modelagem");
var Ia = String(Ga.regras || "").split("\n").filter(function ($a) { return $a.trim() && !/^\(cada uma/.test($a.trim()); });
var Ja = [], Ka = null;
Ia.forEach(function ($a) { var ab = /^\s*(\d+)\.\s+(.*)$/.exec($a); if (ab) { Ka = { n: ab[1], tx: ab[2] }; Ja.push(Ka); } else if (Ka) Ka.tx += " " + $a.trim(); });
Ea += Ja.length ? '<ol class="regras">' + Ja.map(function ($a) { return "<li>" + r($a.tx, "regra") + "</li>"; }).join("") + "</ol>" : "<p>—</p>";
Ea += Ca.fig(Z(Ba, { modo: "iso", titulo: "Modelo analítico em perspectiva", legenda: true }), "Modelo analítico em perspectiva: barras no eixo das peças, placas das paredes de contraventamento (sombreadas) e ligações curtas (cinza).");
Ea += Ca.fig(Z(Ba, { modo: "planta", titulo: "Modelo analítico em planta", legenda: true, espessura: 0.9 }), "Modelo analítico em planta (x para a direita, y para cima).");
var La = m(Ga.secoes), Ma = {};
l(Ga.barras).forEach(function ($a) { Ma[$a.grupo] = (Ma[$a.grupo] || 0) + 1; });
var Na = [];
var Oa = k(Ga.etiquetas).map(function ($a) {
var ab = m(La[$a]);
return N([L(p($a)), M(n(Ma[$a] || 0, 0)), L(ab.perfil ? p(String(ab.perfil).replace(/x/g, "×")) + " cm" : "—"), L(r(ab.material || "—")), L(r(ab.especie || "—"))]);
});
Ea += P(Da + ".2", "Barras por etiqueta");
Ea += Ca.tab("Etiquetas, seções e materiais do modelo", ["Etiqueta", O("Barras"), "Seção", "Material no modelo", "Espécie no modelo"], Oa, { classe: "compacta" });
var Pa = Object.keys(La).filter(function ($a) { return m(La[$a]).especieId; });
if (Pa.length) Ea += Q("As seções do modelo usam a espécie da especificação do cliente (" + I("materiais") + ") e, na análise global, o módulo de elasticidade médio E0,med da classe adotada (fluência só na flecha).");
var Qa = Ba.placas;
if (Qa.length) {
Ea += P(Da + ".3", "Paredes como casca (placas)");
Ea += "<p>Cada trecho cheio de parede que trava a estrutura (sem vão de porta, largura b ≥ h/4) é uma placa entre o eixo do dormente e o da guia superior, com o módulo de elasticidade equivalente à rigidez da chapa pregada (" + I("paredes") + "). O peso da parede vai como carga permanente no dormente.</p>";
Ea += Ca.tab("Placas do modelo", ["Painel", "Trecho", O("b"), O("H"), O("Faces"), O("Pregos a"), O("K do trecho"), O("E equivalente")], Qa.map(function ($a) {
return N([L("PN-" + p($a.painel) + ($a.reforco ? " (reforçado)" : "")), L(n(k($a.trecho)[0], 3) + " a " + n(k($a.trecho)[1], 3) + " m"), M(o($a.b_m, 3, "m")), M(o($a.H_m, 3, "m")), M(n($a.faces, 0)), M(o($a.s_m * 100, 1, "cm")), M(o($a.K_trecho_kN_m, 1, "kN/m")), M(o($a.E_MPa, 1, "MPa"))]);
}), { classe: "compacta" });
}
var Ra = m(Fa.hipoteses), Sa = m(Fa.balanco);
if (Object.keys(Sa).length) {
Ea += P(Da + ".4", "Hipóteses de carga do modelo");
var Ta = { CP: "Permanente (além do peso próprio)", SCpiso: "Sobrecarga do piso", SCcob: "Sobrecarga da cobertura", V1: "Vento 1", V2: "Vento 2", V3: "Vento 3", V4: "Vento 4" };
Ea += Ca.tab("Soma das cargas aplicadas por hipótese (balanço do gerador)", ["Nº", "Hipótese", O("Σ cargas")], Object.keys(Ra).map(function ($a) {
return N([L(p($a)), L(p(Ra[$a]) + " — " + p(Ta[Ra[$a]] || "")), M(o(Sa[Ra[$a]], 2, "kN"))]);
}), { nota: "O peso próprio das barras é gerado pelo programa de análise e não entra nesta soma." });
}
var Ua = w(k(Ga.avisos).map(function ($a) { return String($a).replace(/inclinada \d+° em planta/, "inclinada em planta"); }));
if (Ua.length) Ea += P(Da + ".5", "Avisos do gerador") + "<ul>" + Ua.map(function ($a) { var ab = k(Ga.avisos).filter(function (bb) { return String(bb).replace(/inclinada \d+° em planta/, "inclinada em planta") === $a; }).length; return "<li>" + r($a, "aviso do modelo") + (ab > 1 ? " (" + ab + " ocorrências)" : "") + "</li>"; }).join("") + "</ul>";
var Va = Ba.an;
if (!Va) { Ca.naoAbrangido("Análise global da estrutura (esforços por barra, estabilidade global α_cr e β dos pilares): o resultado não traz a análise."); return Ea; }
Ea += P(Da + ".6", "Análise global e estabilidade");
var Wa = m(Va.opcoes);
Ea += "<p>Análise linear de 1ª ordem do pórtico espacial com as paredes como casca (membrana e flexão)" + (Wa.cortante !== false ? ", deformação por cortante nas barras" : "") + " e carga distribuída aplicada de forma consistente; módulo E0,med da classe de cada seção. Esforços em cada barra nas pontas e em estações intermediárias, por hipótese, combinados nas combinações da " + I("acoes") + ".</p>";
var Xa = l(Va.somas);
if (Xa.length) Ea += Ca.tab("Equilíbrio por hipótese — Σ cargas aplicadas × Σ reações", ["Hipótese", O("Σ cargas"), O("Σ Rz"), O("Σ Rx"), O("Σ Ry"), O("Desloc. máx.")], Xa.map(function ($a) {
return N([L(p($a.hip)), M(o($a.cargas, 2, "kN")), M(o($a.Rz, 2, "kN")), M(o($a.Rx, 2, "kN")), M(o($a.Ry, 2, "kN")), M(o($a.deslocMaxMm, 1, "mm"))]);
}), { nota: "Nas hipóteses gravitacionais Σ Rz = Σ cargas (equilíbrio vertical). No vento, a carga é a soma dos módulos das forças aplicadas (pressão e sucção em direções diferentes), por isso não se compara com Σ Rz." });
var Ya = m(Va.estabilidade);
if (i(j(Va.alphaCr, NaN))) {
Ea += Q("<b>Estabilidade global:</b> autovalor (K + α·Kg)·φ = 0 com a matriz geométrica dos pilares, nas combinações ELU com vento → <b>α<sub>cr</sub> = " + n(Va.alphaCr, 1) + "</b>" + (Ya.combinacaoCritica ? " (combinação " + r(Ya.combinacaoCritica) + ")" : "") +
(Va.alphaCr >= 10 ? ": α<sub>cr</sub> ≥ 10 — estrutura indeslocável; os efeitos globais de 2ª ordem são desprezíveis." : ": α<sub>cr</sub> &lt; 10 — os efeitos globais de 2ª ordem precisam ser considerados.") +
(Va.criterioBeta ? "<br><b>Comprimento de flambagem dos pilares:</b> " + r(Va.criterioBeta) + "." : ""));
var Za = m(Va.betaDetalhe), _a = Object.keys(Za).sort(function ($a, ab) { return Number($a.slice(1)) - Number(ab.slice(1)); });
if (_a.length) Ea += Ca.tab("β dos pilares pelo autovalor e β de projeto", ["Pilar", O("N (combinação crítica)"), O("L"), O("L0 pelo autovalor"), O("β autovalor"), O("β de projeto")], _a.map(function ($a) {
var ab = Za[$a]; return N([L(p($a)), M(o(ab.N, 2, "kN")), M(o(ab.L, 3, "m")), M(o(ab.L0, 2, "m")), M(n(ab.betaAutovalor, 2)), M("<b>" + n(ab.betaProjeto, 2) + "</b>")]);
}), { classe: "compacta", nota: "β de projeto = máx(1,0; β do autovalor): o β do autovalor abaixo de 1,0 é um equivalente global, não o comprimento de flambagem do pilar isolado." });
} else Ca.naoAbrangido("Estabilidade global (α_cr e β dos pilares): não veio no resultado.");
return Ea;
}
function ia(Ba) {
var Ca = {};
if (!Ba.modelo || !Ba.piso) return Ca;
var Da = {}; l(Ba.piso.pecas).forEach(function (Ea) { Da[Ea.id] = Ea; });
l(Ba.modelo.modelo.barras).forEach(function (Ea) {
var Fa = /(\S+)\s*$/.exec(String(Ea.desc || "")); if (!Fa) return;
var Ga = Fa[1].split("/")[0]; if (Da[Ga]) Ca[Ea.id] = Da[Ga];
});
return Ca;
}
function ja(Ba) { return !i(Ba) ? null : Ba > 1 ? h.falha : Ba > 0.8 ? h.alerta : Ba > 0.5 ? h.areia : h.verde; }
function ka(Ba) { var Ca = m(Ba.verif); return Math.max(j(Ca.eta_flexao, 0), j(Ca.eta_cisalh, 0), j(Ca.eta_flecha, 0)); }
function la(Ba, Ca, Da) {
var Ea = "", Fa = Ba.piso, Ga = Ba.md, Ha = Ba.mm;
if (!Fa) return S(Ca, "O resultado não traz o cálculo do piso seco.", "Piso seco");
var Ia = l(Fa.pecas), Ja = null;
try { Ja = Ha ? Ha.perfil(Fa.perfil) : null; } catch (Xa) { Ja = null; }
Ea += "<p>O piso seco é uma grelha de barrotes apoiados em vigas principais (VP) que descarregam nos pilaretes de concreto. A descida de cargas calcula a faixa de área de cada barrote, as paredes sobre o piso, os barrotes apoiados nas VP como cargas concentradas e as reações nos pilaretes; cada peça é verificada como viga contínua sobre os apoios encontrados na geometria (" + B(Ia.length, "peça verificada", "peças verificadas") + ").</p>";
Ea += P(Da + ".1", "Critérios de verificação");
if (Ja) Ea += Ca.tab("Perfil de cálculo do piso", ["Item", "Valor"], [
N([L("Perfil"), L(r(Ja.nome))]), N([L("Classe"), L(p(Ha.classe(Fa.classe).nome) + " — " + p(Ha.classe(Fa.classe).fonte))]),
N([L("kmod"), L(n(Ja.kmod, 3) + " = " + r(Ja.kmodPartes))]), N([L("Ponderação"), L("γG = γQ = " + n(Ja.gamaG, 1) + " (ELU 1,4G + 1,4Q); γwc = " + n(Ja.gw.c, 1) + "; γwv = " + n(Ja.gw.v, 1))]),
N([L("Flexão"), L(Ja.flexaoPor === "fc0d" ? "σMd ≤ fc0,d (borda comprimida, critério do emitido)" : "σMd ≤ fm,d")]), N([L("Cisalhamento"), L('<span class="eq">τd = 1,5·Vd/(b·h) ≤ fv,d</span>')]),
N([L("Flecha final"), L('<span class="eq">(wG + ψ2·wQ)·(1 + φ)</span>, ψ2 = ' + n(Ja.psi2, 1) + ", φ = " + n(Ja.phi, 1) + ", E = kmod·Ec0,m; limites L/" + Ja.limVao + " (vão) e L/" + Ja.limBalanco + " (balanço)")]),
N([L("Fonte"), L(r(Ja.fonte))])
], { classe: "ficha" });
Ea += Q("Critério conservador do RT para o piso: kmod com kmod3 = 0,80 e flexão limitada a fc0,d (coeficientes da NBR 7190:1997, com resistências de cálculo menores que as da NBR 7190-1:2022). Reações por nó (sem perda de carga nos pilaretes).", "neutra");
var Ka = Ba.r.painelWall;
if (Ka && Ka.criterio === "desempenho") {
Ea += P(Da + ".2", "Painel do piso 40 mm — especificação de desempenho");
if (Ka.impedeUso) Ea += Q("<b>Nem o produto de referência atende em alguma zona: aproximar os barrotes antes de executar.</b> " + r(Ka.conclusao, "painel"), "erro");
Ea += "<p>O piso seco recebe painéis de 40 mm (Painel Wall) apoiados nos barrotes. O cálculo fixa a <b>carga distribuída admissível (de serviço)</b> que o painel tem de garantir em cada zona, no afastamento de apoios do projeto: é a soma das cargas características G + Q da zona (NBR 6120:2019), já com o peso do próprio painel. O painel pode ser de qualquer fabricante (Eternit, Decorlit ou equivalente) desde que o fabricante declare essa capacidade para o vão indicado.</p>";
Ea += Ca.tab("Capacidade exigida do painel de 40 mm por zona", ["Zona", "Apoios a", O("G"), O("Q"), O("Carga admissível mínima"), O("Referência no vão"), "Situação"], l(Ka.requisitos).map(function (Xa) {
var Ya = l(Ka.zonas).filter(function (Za) { return Za.zona === Xa.zona; })[0] || {};
return N([L(p(C(Xa.zona))), L(o(Xa.vao_m, 2, "m") + (i(j(Xa.vaoLivre_m, NaN)) ? ' <span class="nota">(livre ' + o(Xa.vaoLivre_m, 2, "m") + ")</span>" : "")), M(o(Ya.G, 2, "kN/m²")), M(o(Ya.Q, 1, "kN/m²")),
M("<b>" + o(Xa.cargaServicoMin_kN_m2, 2, "kN/m²") + "</b><br>" + n(Xa.cargaServicoMin_kgf_m2, 0) + c + "kgf/m²"), M(o(Xa.referencia_kN_m2, 2, "kN/m²")), L(Xa.referenciaAtende ? '<span class="ok">atende</span>' : '<span class="falha">não atende</span>')], Xa.referenciaAtende ? "" : "linha-falha");
}), { nota: "G inclui o peso do próprio painel" + (l(Ka.zonas).some(function (Xa) { return Xa.gParedeFora; }) ? "; na ducha as paredes de tijolo descem pelos barrotes (16 cm a 20 cm de eixo) e não entram na flexão do painel" : "") + ". Referência: maior valor publicado aplicado a vão menor que o tabelado, sem extrapolar." });
var La = Ka.referencia;
if (La && k(La.pontos).length) Ea += Ca.tab("Produto de referência que atende — " + r(La.produto) + " (p. " + r(La.pagina) + ")", ["Afastamento dos apoios", O("Carga"), O("Carga")], k(La.pontos).map(function (Xa) {
return N([L(o(Xa[0], 3, "m")), M(o(Xa[1], 0, "kgf/m²")), M(o(Xa[2], 2, "kN/m²"))]);
}), { nota: r(La.hipoteses) + (La.url ? " Fonte: " + p(La.url) + "." : "") });
Ea += Q("<b>Condição de fornecimento:</b> na compra, o fornecedor entrega a ficha técnica ou declaração do fabricante com a carga admissível (de serviço) do painel de 40 mm para os vãos acima, igual ou maior que a da tabela, e a fixação recomendada sobre barrote de madeira. Painel que não declare essa capacidade não pode ser usado.", "neutra");
} else {
Ea += P(Da + ".2", "Painel Wall 40 mm (ficha do fabricante)");
if (Ka && Ka.ficha) {
var Ma = Ka.ficha;
if (Ka.impedeUso) Ea += Q("<b>IMPEDE O USO DO PISO ATÉ A CONFIRMAÇÃO DO FABRICANTE.</b> " + r(Ka.conclusao, "painel"), "erro");
Ea += "<p>Ficha técnica " + r(Ka.produto) + " (p. " + r(Ka.pagina) + "): carga distribuída de " + o(Ma.carga_kgf_m2, 0, "kgf/m²") + " (" + o(Ma.carga_kN_m2, 3, "kN/m²") + ") para o painel de 40 mm com <b>" + n(Ma.apoios, 0) + " apoios afastados no máximo " + o(Ma.vaoMax_m, 2, "m") + "</b>; carga concentrada vertical " + o(Ma.concentrada_kgf, 0, "kgf") + ". " + r(Ma.hipoteses) + "</p>";
if (!Ka.fabricanteConfirmado && Ka.obsFabricante) Ea += '<p class="nota">' + r(Ka.obsFabricante) + "</p>";
Ea += Ca.tab("Carga característica total por zona × valor publicado na ficha", ["Zona", O("G"), O("Q"), O("G + Q"), O("Ficha (40 mm)"), "Situação"], l(Ka.zonas).map(function (Xa) {
return N([L(p(C(Xa.zona))), M(o(Xa.G, 2, "kN/m²")), M(o(Xa.Q, 1, "kN/m²")), M("<b>" + o(Xa.total, 2, "kN/m²") + "</b>"), M(o(Ma.carga_kN_m2, 2, "kN/m²")),
L(Xa.acimaFicha ? '<span class="falha">acima do valor da ficha</span>' : '<span class="na">abaixo do valor da ficha</span>')], Xa.acimaFicha ? "linha-falha" : "");
}), { nota: "Sem η: a ficha não informa se o valor é admissível, característico ou de ruptura nem o critério de flecha. G inclui o peso do próprio painel." });
if (i(j(Ka.vaoApoios_m, NaN))) {
Ea += "<p>Afastamento dos apoios do painel no projeto: <b>" + o(Ka.vaoApoios_m, 3, "m") + "</b>" + (Ka.fonteVao ? " (" + r(Ka.fonteVao) + ")" : "") + ". " + (Ka.premissaR03 ? r(Ka.premissaR03) + " " : "") + "</p>";
var Na = Ka.referencia;
if (Na && l(Na.pontos).length || (Na && k(Na.pontos).length)) {
Ea += Ca.tab("Única tabela vão × carga publicada para Painel Wall 40 mm — " + r(Na.produto) + " (p. " + r(Na.pagina) + "), outro fabricante", ["Afastamento dos apoios", O("Carga"), O("Carga")], k(Na.pontos).map(function (Xa) {
return N([L(o(Xa[0], 3, "m")), M(o(Xa[1], 0, "kgf/m²")), M(o(Xa[2], 2, "kN/m²"))]);
}).concat(Na.noVao ? [N([L("<b>" + o(Ka.vaoApoios_m, 3, "m") + " (interpolado)</b>"), M("<b>" + o(Na.noVao.kgf, 0, "kgf/m²") + "</b>"), M("<b>" + o(Na.noVao.kN, 2, "kN/m²") + "</b>")], "tot")] : []),
{ nota: r(Na.hipoteses) + (Na.url ? " Fonte: " + p(Na.url) + "." : "") });
}
}
Ca.naoAbrangido("Verificação do Painel Wall 40 mm: a ficha publicada não define a natureza do valor de carga nem traz tabela vão × carga do fabricante (Eternit).");
} else Ea += S(Ca, "O resultado não traz a comparação do Painel Wall com a ficha do fabricante.", "Verificação do Painel Wall 40 mm");
}
var Oa = ia(Ba), Pa = 2;
if (Object.keys(Oa).length) {
Pa = 3;
Ea += P(Da + ".3", "Aproveitamento das peças em planta");
Ea += Ca.fig(Z(Ba, { modo: "planta", titulo: "Aproveitamento do piso", placas: false, espessura: 2.2,
filtro: function (Xa) { return /^BAR|^VP|^TEST|^DORM/.test(Xa.grupo); }, corDe: function (Xa) { return Oa[Xa.id] ? ja(ka(Oa[Xa.id])) : null; },
legenda: true, itensLegenda: [["η ≤ 0,50", h.verde], ["0,50 < η ≤ 0,80", h.areia], ["0,80 < η ≤ 1,00", h.alerta], ["η > 1,00", h.falha], ["Sem verificação (testeira, dormente)", h.cinza]] }),
"Aproveitamento das peças do piso (maior η entre flexão, cisalhamento e flecha), em planta.");
}
var Qa = w(Ia.map(function (Xa) { return Xa.grupo; }));
var Ra = { PISO_BARROTE: "Barrotes", PISO_VIGA: "Vigas principais (VP)", PISO_REQUADRO: "Requadros" };
var Sa = Pa, Ta = [], Ua = 0;
Qa.forEach(function (Xa) {
var Ya = Ia.filter(function ($a) { return $a.grupo === Xa; });
Sa++;
Ea += P(Da + "." + Sa, (Ra[Xa] || Xa) + " — peças governantes");
var Za = [], _a = [];
[["eta_flexao", "flexão"], ["eta_cisalh", "cisalhamento"], ["eta_flecha", "flecha"]].forEach(function ($a) {
var ab = null; Ya.forEach(function (cb) { if (!ab || j(m(cb.verif)[$a[0]], 0) > j(m(ab.verif)[$a[0]], 0)) ab = cb; });
if (!ab) return;
var bb = Za.indexOf(ab);
if (bb < 0) { Za.push(ab); _a.push([$a[1]]); } else _a[bb].push($a[1]);
});
Za.forEach(function ($a, ab) {
var bb = _a[ab];
var cb = k($a.passos), db = ka($a), eb = m($a.verif);
if (!cb.length && Ga && $a.casoViga) {
try {
var fb = $a.casoViga, gb = Ga.vigaFletida({ L: fb.L, apoios: fb.ap, G: { d: fb.gd, p: fb.gp }, Q: { d: fb.qd, p: fb.qp }, b: fb.b, h: fb.h, classe: Fa.classe, perfil: Fa.perfil });
cb = gb.passos; Ua++;
if (Math.abs(gb.eta_flexao - j(eb.eta_flexao, 0)) > 6e-4 || Math.abs(gb.eta_cisalh - j(eb.eta_cisalh, 0)) > 6e-4 || Math.abs(gb.eta_flecha - j(eb.eta_flecha, 0)) > 6e-4) Ta.push($a.marca);
} catch (hb) { Ca.aviso("Piso " + $a.marca + ": passos não refeitos — " + hb.message); }
}
if (!cb.length) cb = ["Md = " + o(eb.Md_kNm, 2, "kN·m") + "; Vd = " + o(eb.Vd_kN, 2, "kN") + "; η flexão " + n(eb.eta_flexao, 3) + ", cisalhamento " + n(eb.eta_cisalh, 3) + ", flecha " + n(eb.eta_flecha, 3) + " (passos não disponíveis no resultado)."];
Ea += T(Ca, p($a.marca) + " — " + r($a.nome, "peça") + " — seção " + p(k($a.secao_cm).join(" × ")) + " cm, L = " + o($a.L, 3, "m") + ", zona " + p($a.zona) + " (governa " + bb.join(", ") + ")", cb, db, "piso " + $a.marca,
{ nota: "η flexão " + n(eb.eta_flexao, 3) + " · η cisalhamento " + n(eb.eta_cisalh, 3) + " · η flecha " + n(eb.eta_flecha, 3) + ". Fonte: " + r(Ja ? Ja.fonte : "perfil do piso") + "." });
});
});
if (Ua) Ca.conferir("etaPiso", Ta.length === 0, "η das " + Ua + " peças governantes do piso refeito pelo MadDim.vigaFletida sobre o caso de viga = η do cálculo do piso" + (Ta.length ? " (diferem: " + Ta.join(", ") + ")" : ""));
Sa++;
Ea += P(Da + "." + Sa, "Resumo de todas as peças do piso");
var Va = Ia.slice().sort(function (Xa, Ya) { return Xa.grupo < Ya.grupo ? -1 : Xa.grupo > Ya.grupo ? 1 : String(Xa.marca).localeCompare(String(Ya.marca), "pt", { numeric: true }); });
Ea += Ca.tab("Verificação das peças do piso seco", ["Marca", "Seção", O("L"), "Zona", O("Md"), O("Vd"), O("η flexão"), O("η cisalh."), O("η flecha"), O("η"), "Situação"], Va.map(function (Xa) {
var Ya = m(Xa.verif), Za = ka(Xa);
return N([L(p(Xa.marca)), L(p(k(Xa.secao_cm).join("×"))), M(n(Xa.L, 2)), L(p(Xa.zona)), M(n(Ya.Md_kNm, 2)), M(n(Ya.Vd_kN, 2)), M(n(Ya.eta_flexao, 3)), M(n(Ya.eta_cisalh, 3)), M(n(Ya.eta_flecha, 3)), M("<b>" + n(Za, 3) + "</b>"), L(R(Za <= 1 + 1e-9))], Za > 1 ? "linha-falha" : "", ' data-peca-piso="' + p(Xa.id) + '"');
}), { classe: "resumo compacta", nota: "Seção em cm; L em m; Md em kN·m; Vd em kN (valores de cálculo). " + B(Ia.filter(function (Xa) { return ka(Xa) > 1; }).length, "peça não atende", "peças não atendem") + "; maior η = " + n(Math.max.apply(null, Ia.map(ka).concat([0])), 3) + "." });
var Wa = k(Fa.avisos);
if (Wa.length) Ea += Q("<b>Avisos da descida de cargas:</b><ul>" + Wa.map(function (Xa) { return "<li>" + r(Xa, "aviso do piso") + " — só a faixa de carga foi calculada; a peça não é verificada.</li>"; }).join("") + "</ul>", "alerta");
return Ea;
}
function ma(Ba, Ca, Da) {
var Ea = "", Fa = Ba.verifs, Ga = Ba.an;
if (!Fa.length) {
var Ha = [];
if (Ba.modelo) { var Ia = {}; l(Ba.modelo.modelo.barras).forEach(function (Pa) { if (/^PILAR$|^COB|^GUIA_10x20|^VERGA|^FORRO/.test(Pa.grupo)) Ia[Pa.grupo] = (Ia[Pa.grupo] || 0) + 1; }); Ha = Object.keys(Ia).map(function (Pa) { return p(Pa) + " (" + Ia[Pa] + " barras)"; }); }
return S(Ca, "A verificação dos pilares compostos, das vigas e bloqueadores das coberturas, da viga de topo e das vergas não faz parte desta emissão: o resultado não traz verificações dessas peças." + (Ha.length ? " Barras do modelo nessas funções: " + Ha.join("; ") + "." : ""), "Estrutura acima do piso (pilares compostos, coberturas, viga de topo e vergas)");
}
Ea += "<p>Cada membro (sequência de barras do modelo entre ligações) foi verificado em todas as combinações últimas da " + I("acoes") + " e nas estações ao longo de cada barra, com os esforços da análise global (N, My, Mz, Vy, Vz, T). Verificações pela NBR 7190-1:2022: flexocompressão com kc nos dois eixos e kM, ou flexotração; cisalhamento somado à torção; estabilidade lateral (βM) entre travamentos. Pilares com L0 = β·L (critério e α<sub>cr</sub> na " + I("modelo") + ").</p>";
if (Ga && i(j(Ga.alphaCr, NaN))) Ea += '<p class="nota">α<sub>cr</sub> = ' + n(Ga.alphaCr, 1) + (Ga.alphaCr >= 10 ? " ≥ 10: estrutura indeslocável." : " &lt; 10: considerar 2ª ordem global.") + "</p>";
var Ja = {}, Ka = [];
Fa.forEach(function (Pa) { var Qa = Pa.grupo || "outros"; if (!Ja[Qa]) { Ja[Qa] = []; Ka.push(Qa); } Ja[Qa].push(Pa); });
Ka.sort(function (Pa, Qa) { return Math.max.apply(null, Ja[Qa].map(function (Ra) { return j(Ra.eta, 0); })) - Math.max.apply(null, Ja[Pa].map(function (Ra) { return j(Ra.eta, 0); })); });
function La(Pa) { return Ja[Pa].slice().sort(function (Qa, Ra) { return j(Ra.eta, 0) - j(Qa.eta, 0); })[0]; }
Ea += P(Da + ".1", "Resumo por função");
Ea += Ca.tab("Verificação por função — membro governante", ["Função", O("Membros"), "Espécie — classe", "Seção", O("Pior η"), "Combinação", "Governa", "Situação"], Ka.map(function (Pa) {
var Qa = Ja[Pa], Ra = La(Pa), Sa = Qa.filter(function (Ta) { return !(j(Ta.eta, 9) <= 1 + 1e-9); }).length;
return N([L("<b>" + r(Ra.funcao || Pa) + "</b><br><span class=\"nota\">" + p(Pa) + "</span>"), M(n(Qa.length, 0)), L(r(String(Ra.especie || "").split(" (")[0]) + " — " + r(Ra.classe || "")), L(p(Ra.secao) + " cm"),
M("<b>" + n(Ra.eta, 3) + "</b>"), L(r(Ra.combinacao)), L(r(Ra.governa)), L(R(Sa === 0) + (Sa ? " — " + B(Sa, "membro", "membros") : ""))], Sa ? "linha-falha" : "");
}), { classe: "resumo compacta", nota: "Pior η = maior aproveitamento entre as verificações do membro, em todas as combinações e estações." });
var Ma = l(Ba.r.reprovacoes);
if (Ma.length) {
Ea += P(Da + ".2", "Reprovações — pendência de decisão do RT");
Ma.forEach(function (Pa) {
var Qa = Fa.filter(function (Sa) { return k(Pa.membros).indexOf(Sa.membro) >= 0; });
var Ra = "<b>" + r(Pa.funcao) + ": " + B(Qa.length, "membro não atende", "membros não atendem") + " (η até " + n(Pa.etaMax, 2) + ").</b>";
if (Pa.mecanismo) Ra += "<p><b>Mecanismo:</b> " + r(Pa.mecanismo, "mecanismo") + "</p>";
if (k(Pa.alternativas).length) Ra += "<p><b>Alternativas (decisão do RT; nenhuma adotada neste memorial):</b></p><ol>" + k(Pa.alternativas).map(function (Sa) { return "<li>" + r(Sa, "alternativa") + "</li>"; }).join("") + "</ol>";
Ea += Q(Ra, "erro");
Ea += Ca.tab("Membros reprovados — " + r(Pa.funcao), ["Membro", "Peça", O("L"), O("η"), "Situação", "Governa", "Combinação", "Esforços (N; My; Mz; Vy; Vz; T)"], Qa.map(function (Sa) {
var Ta = m(Sa.esforcos);
return N([L(p(Sa.membro)), L(r(String(Sa.desc || "").replace(/\s+\S{20,}$/, ""))), M(o(Sa.L, 2, "m")), M("<b>" + n(Sa.eta, 3) + "</b>"), L(R(j(Sa.eta, 9) <= 1 + 1e-9)), L(r(Sa.governa)), L(r(Sa.combinacao)),
L(n(Ta.N, 2) + " kN; " + n(Ta.My, 2) + "; " + n(Ta.Mz, 2) + " kN·m; " + n(Ta.Vy, 2) + "; " + n(Ta.Vz, 2) + " kN; " + n(Ta.T, 3) + " kN·m")], "linha-falha");
}), { classe: "resumo compacta", nota: "N > 0 tração (convenção da análise). My em torno do eixo forte (plano de h), Mz do eixo fraco (plano de b)." });
});
}
var Na = Ma.length ? 2 : 1;
Ka.forEach(function (Pa) {
var Qa = La(Pa), Ra = m(Qa.esforcos);
Na++;
Ea += P(Da + "." + Na, r(Qa.funcao || Pa) + " — membro governante " + p(Qa.membro));
Ea += Ca.tab("Dados do membro " + p(Qa.membro), ["Item", "Valor"], [
N([L("Peça"), L(r(String(Qa.desc || "").replace(/\s+\S{20,}$/, "")))]),
N([L("Espécie e classe"), L(r(Qa.especie) + " — " + r(Qa.classe))]),
N([L("Seção e comprimento"), L(p(Qa.secao) + " cm; L = " + o(Qa.L, 3, "m") + (i(j(Qa.beta, NaN)) ? "; β = " + n(Qa.beta, 2) + " → L0 = " + o(Qa.L0 != null ? Qa.L0 : Qa.beta * Qa.L, 3, "m") : ""))]),
N([L("Combinação governante"), L(r(Qa.combinacao))]),
N([L("Esforços de cálculo no ponto governante"), L("N = " + o(Ra.N, 2, "kN") + "; My = " + o(Ra.My, 3, "kN·m") + "; Mz = " + o(Ra.Mz, 3, "kN·m") + "; Vy = " + o(Ra.Vy, 2, "kN") + "; Vz = " + o(Ra.Vz, 2, "kN") + "; T = " + o(Ra.T, 3, "kN·m"))])
], { classe: "ficha" });
var Sa = [];
l(Qa.verif).forEach(function (Ta) { k(Ta.passos).forEach(function (Ua, Va) { Sa.push(Va === 0 ? "[" + Ta.nome + " — η = " + n(Ta.eta, 3) + "] " + Ua : Ua); }); });
Ea += T(Ca, p(Qa.membro) + " — " + r(Qa.funcao || Pa) + " — governa " + r(Qa.governa), Sa, j(Qa.eta, NaN), "membro " + Qa.membro, { nota: Qa.norma ? "Norma: " + r(Qa.norma) + "." : "" });
});
Na++;
Ea += P(Da + "." + Na, "Todos os membros verificados");
var Oa = Fa.slice().sort(function (Pa, Qa) { return Pa.grupo < Qa.grupo ? -1 : Pa.grupo > Qa.grupo ? 1 : j(Qa.eta, 0) - j(Pa.eta, 0); });
Ea += Ca.tab("Membros acima do piso — aproveitamento", ["Membro", "Função", "Seção", O("L"), O("η"), "Governa", "Combinação", "Situação"], Oa.map(function (Pa) {
var Qa = j(Pa.eta, 9) <= 1 + 1e-9;
return N([L(p(Pa.membro) + (Pa.pilar ? " (" + p(Pa.pilar) + ")" : "")), L(p(Pa.grupo)), L(p(Pa.secao)), M(n(Pa.L, 2)), M(n(Pa.eta, 3)), L(r(Pa.governa)), L(r(Pa.combinacao)), L(R(Qa))], Qa ? "" : "linha-falha");
}), { classe: "resumo compacta", nota: "L em m. " + B(Fa.filter(function (Pa) { return !(j(Pa.eta, 9) <= 1 + 1e-9); }).length, "membro não atende", "membros não atendem") + " de " + Fa.length + "." });
return Ea;
}
function na(Ba, Ca, Da) {
var Ea = "", Fa = Ba.paredes;
if (!Fa) return S(Ca, "O resultado não traz o cálculo das paredes de contraventamento.", "Paredes de contraventamento");
var Ga = m(Fa.premissas), Ha = m(Fa.prego), Ia = m(Fa.prego_reforco), Ja = m(m(Ba.r.paredesPremissas).catalogo);
Ea += "<p>As paredes de wood frame travam a estrutura no plano. Pelo EN 1995-1-1:2004 (9.2.4.2, método A), só contam os trechos de altura inteira, sem abertura, com largura b ≥ h/4; fator de largura c = 1 se b ≥ h/2, senão b/(h/2). Resistência ao cisalhamento do trecho: <span class=\"eq\">Fv,Rd = Σ Ff,Rd·bi·ci/s</span>; duas faces do mesmo tipo somam. Chapa adotada: <b>" + r(Ja.produto || ("chapa de " + n(Ga.chapa_mm, 0) + " mm")) + "</b> (premissa pelo orçamento recebido — confirmar).</p>";
Ea += P(Da + ".1", "Premissas");
Ea += Ca.tab("Premissas das paredes", ["Item", "Valor", "Origem"], [
N([L("Altura da parede"), L(o(Ga.h_parede_m, 2, "m")), L("geometria")]), N([L("Chapa"), L(o(Ga.chapa_mm, 0, "mm") + (Ja.produto ? " — " + r(Ja.produto) : "")), L(r(Ja.fonte || "premissa"))]),
N([L("Módulo de cisalhamento da chapa G"), L(o(Ga.G_chapa_MPa, 0, "MPa")), L("premissa do RT (catálogo não informa)")]), N([L("ρk da chapa"), L(o(Ga.rho_k_chapa, 0, "kg/m³")), L("premissa do RT (catálogo não informa)")]),
N([L("ρk / ρm da madeira (Pinus)"), L(o(Ga.rho_k_madeira, 0, "kg/m³") + " / " + o(Ga.rho_m_madeira, 0, "kg/m³")), L("premissa do RT (Pinus como C24, EN 338)")]),
N([L("Prego"), L(n(k(Ga.prego_mm)[0], 1) + " × " + n(k(Ga.prego_mm)[1], 1) + " mm, a cada " + o(Ga.s_pregos_m * 100, 0, "cm")), L("projeto original, folha 17 (20 pregos/m²)")]),
N([L("kmod / γM"), L(n(Ga.kmod, 2) + " (vento, curta duração, classe de serviço 2) / " + n(Ga.gama_M, 2)), L("EN 1995-1-1 Tab. 3.1 e 2.3")]),
N([L("Redução de rigidez"), L(n(Ga.reducao_rigidez * 100, 0) + " % (folga das ancoragens e ligações)"), L("premissa do RT")])
], { classe: "ficha" });
Ea += P(Da + ".2", "Resistência de um prego (Johansen, corte simples chapa × madeira)");
var Ka = k(Ha.modos_N);
Ea += Ca.tab("Prego " + n(k(Ga.prego_mm)[0], 1) + " × " + n(k(Ga.prego_mm)[1], 1) + " mm — EN 1995-1-1 8.2.2 (sem efeito de corda, a favor da segurança)", ["Grandeza", "Expressão", O("Valor")], [
N([L("Embutimento na chapa"), L('<span class="eq">fh,1 = mín(0,11·ρk·d^−0,3; 65·d^−0,7·t^0,1)</span>'), M(o(Ha.fh1_MPa, 2, "MPa"))]),
N([L("Embutimento na madeira"), L('<span class="eq">fh,2 = 0,082·ρk·d^−0,3</span>'), M(o(Ha.fh2_MPa, 2, "MPa"))]),
N([L("Momento de escoamento"), L('<span class="eq">My,Rk = 0,3·fu·d^2,6</span>, fu = 600 MPa'), M(o(Ha.My_Nmm, 1, "N·mm"))]),
N([L("Modos a, b, c, d, e, f"), L("eq. 8.6"), M(Ka.map(function (Oa) { return n(Oa, 1); }).join(" · ") + " N")]),
N([L("Resistência característica"), L("menor modo"), M(o(Ha.FvRk_N, 1, "N"))]),
N([L("Resistência de cálculo"), L('<span class="eq">Ff,Rd = kmod·Fv,Rk/γM</span>'), M(o(Ha.FfRd_N, 1, "N"))]),
N([L("Rigidez de serviço"), L('<span class="eq">Kser = ρm^1,5·d^0,8/30</span>'), M(o(Ha.Kser_N_mm, 1, "N/mm"))])
], { nota: Ia.d_mm ? "Prego dos painéis reforçados " + n(Ia.d_mm, 1) + " × " + n(Ia.l_mm, 1) + " mm: Fv,Rk = " + o(Ia.FvRk_N, 1, "N") + "; Ff,Rd = " + o(Ia.FfRd_N, 1, "N") + "." : "" });
Ea += P(Da + ".3", "Resistência e rigidez dos painéis");
var La = m(Fa.paineis), Ma = Object.keys(La).sort();
Ea += Ca.tab("Painéis de wood frame — trechos que contam, resistência e rigidez", ["Painel", "Descrição", "Trechos que contam (b; c)", O("Fv,Rd"), O("K"), "Reforço (faces; pregos a; Fv,Rd; K)"], Ma.map(function (Oa) {
var Pa = La[Oa], Qa = l(Pa.trechos_que_contam);
return N([L("PN-" + p(Oa)), L(r(Pa.descricao || "")), L(Qa.length ? Qa.map(function (Ra) { return o(Ra.b, 3, "m") + "; " + n(Ra.c, 3); }).join("<br>") : '<span class="na">nenhum (abertura ou b &lt; h/4)</span>'),
M(o(Pa.FvRd_kN, 2, "kN")), M(o(Pa.K_kN_m, 1, "kN/m")), L(Pa.reforco ? n(Pa.reforco.faces, 0) + " faces; " + o(Pa.reforco.s_m * 100, 1, "cm") + "; " + o(Pa.reforco.FvRd_kN, 2, "kN") + "; " + o(Pa.reforco.K_kN_m, 1, "kN/m") : "—")]);
}), { classe: "compacta" });
Ea += Ca.fig($(Ba), "Paredes de wood frame em planta, com a resistência de cálculo ao cisalhamento de cada painel (a do reforço, quando houver). Eixos das paredes: y longitudinal (para a direita), x transversal (para cima).");
var Na = l(Fa.planos);
if (Na.length) Ea += Ca.tab("Planos de contraventamento — diagonal equivalente do modelo de barras", ["Plano", "Painel", O("Vão"), O("K do vão"), O("EA da diagonal"), O("E equivalente"), O("Fv,Rd")], Na.map(function (Oa) {
return N([L(r(Oa.plano)), L("PN-" + p(Oa.painel) + (Oa.reforco ? " (reforçado)" : "")), M(o(Oa.vao_m, 3, "m")), M(o(Oa.reforco ? Oa.K_vao_reforco_kN_m : Oa.K_vao_kN_m, 1, "kN/m")), M(o(Oa.reforco ? Oa.EA_diag_reforco_kN : Oa.EA_diag_kN, 0, "kN")), M(o(Oa.E_equiv_MPa, 0, "MPa")), M(o(Oa.FvRd_reforco_kN, 2, "kN"))]);
}), { classe: "compacta" });
Ea += S(Ca, "A força de cisalhamento de cálculo em cada painel e a tração nos hold-downs vêm da análise global com as placas (" + I("modelo") + "), que não faz parte desta emissão; por isso esta seção apresenta a resistência e a rigidez dos painéis, sem η.", "Solicitação das paredes de contraventamento e dos hold-downs (η dos painéis)");
return Ea;
}
function oa(Ba, Ca, Da) {
var Ea = "", Fa = Ba.ligs;
if (!Fa.length) return S(Ca, "O resultado não traz as ligações.", "Ligações");
var Ga = Fa.filter(function (Ja) { return i(Ja.eta); }), Ha = Fa.filter(function (Ja) { return !i(Ja.eta); });
Ea += "<p>Ligações por pinos metálicos (barras roscadas, chumbadores, tirefonds) pelo modelo de Johansen do EN 1995-1-1:2004+A2:2014 (8.2), adotado pela NBR 7190-1:2022; Rd = kmod·Rk/γlig, γlig = 1,40. Aço inoxidável A4-70. Efeito de corda desprezado (a favor da segurança). Os esforços são os do cálculo emitido R03; os passos abaixo foram refeitos pelo motor de ligações e conferem com ele.</p>";
var Ia = 0;
Ga.forEach(function (Ja) {
Ia++;
Ea += P(Da + "." + Ia, p(Ja.codigo) + (Ja.sub ? " (" + p(Ja.sub) + ")" : "") + " — " + r(Ja.tipo));
Ea += "<p>" + r(Ja.descricao, "ligação " + Ja.codigo) + (Ja.quantidade ? " — " + B(j(Ja.quantidade, 0), "ligação na obra", "ligações na obra") : "") + (Ja.governante ? ". Caso governante: " + r(Ja.governante) : "") + ".</p>";
var Ka = l(Ja.produtos);
if (Ka.length) Ea += "<p>Produto de catálogo: " + Ka.map(function (Ma) { return r(Ma.nome || Ma.id) + (Ma.pagina ? ", p. " + r(Ma.pagina) : "") + (Ma.link ? " — " + A(z(Ma.link) || Ma.link, "link") : ""); }).join("; ") + ".</p>";
else Ea += '<p class="nota">Ferragem comercial especificada pela descrição (sem produto de catálogo associado nesta emissão).</p>';
Ea += T(Ca, p(Ja.codigo) + (Ja.sub ? " " + p(Ja.sub) : "") + " — verificação", Ja.passos, Ja.eta, "ligação " + Ja.codigo, {
fim: Ja.substituidaPor ? '— <span class="alerta-tx">substituída pela ' + p(Ja.substituidaPor) + " (" + I("ligacoes") + ")</span>" : "", nota: Ja.norma ? "Norma: " + r(Ja.norma) + "." : "" });
var La = l(Ja.lista);
if (La.length > 1) Ea += Ca.tab(p(Ja.codigo) + " — todas as ocorrências calculadas", ["Ocorrência", "Combinação", O("Solicitação"), O("Resistência"), O("η"), "Situação"], La.map(function (Ma) {
return N([L(r(Ma.id)), L(r(Ma.combo)), M(r(Ma.Sd)), M(r(Ma.Rd)), M(n(Ma.eta, 3)), L(R(j(Ma.eta, 9) <= 1 + 1e-9))]);
}), { classe: "resumo compacta" });
});
Ia++;
Ea += P(Da + "." + Ia, "Resumo das ligações");
Ea += Ca.tab("Ligações — resumo", ["Código", "Tipo", O("Na obra"), O("η"), "Situação"], Fa.map(function (Ja) {
var Ka = i(Ja.eta) && Ja.eta <= 1 + 1e-9;
return N([L(p(Ja.codigo) + (Ja.sub ? " " + p(Ja.sub) : "")), L(r(Ja.tipo) + (Ja.nota ? '<br><span class="nota">' + r(Ja.nota) + "</span>" : "")), M(Ja.quantidade != null ? n(Ja.quantidade, 0) : "—"), M(i(Ja.eta) ? n(Ja.eta, 3) : "—"),
L(i(Ja.eta) ? R(Ka) + (Ja.substituidaPor ? ' <span class="alerta-tx">substituída pela ' + p(Ja.substituidaPor) + "</span>" : "") : '<span class="na">não verificada nesta emissão</span>')], i(Ja.eta) && !Ka && !Ja.substituidaPor ? "linha-falha" : "");
}), { classe: "resumo compacta" });
if (Ha.length) {
Ca.naoAbrangido("Ligações sem verificação nesta emissão: " + Ha.map(function (Ja) { return Ja.codigo + " (" + Ja.tipo + ")"; }).join("; ") + ".");
Ea += Q("<b>Não abrangido nesta emissão:</b> " + Ha.map(function (Ja) { return p(Ja.codigo) + " — " + r(Ja.tipo) + (Ja.status ? " (" + r(Ja.status) + ")" : ""); }).join("; ") + ". Essas ligações estão especificadas (descrição e quantidade acima), mas sem verificação de resistência no resultado.", "neutra");
}
return Ea;
}
function pa(Ba, Ca, Da) {
var Ea = "", Fa = Ba.reac, Ga = Ba.an;
if (!Fa.length) return S(Ca, "O resultado não traz as reações para a fundação.", "Reações para a fundação");
Ea += "<p>Reações características (sem coeficientes de ponderação) em cada pilarete de concreto, por hipótese, para o projetista da fundação" + (Ga ? ", obtidas da análise global da estrutura inteira (piso, paredes, pilares e coberturas)" : "") + ". As combinações da fundação ficam a cargo dele (NBR 6122:2022 e NBR 8681).</p>";
var Ha = Ba.r.reacoesConvencao || m(Ba.piso ? Ba.piso.reacoesPilaretes : null).convencao;
if (Ha) Ea += Q("<b>Convenção de sinais e eixos:</b> " + r(Ha, "convenção"));
var Ia = Fa.some(function (Xa) { return Xa.V1 && i(j(m(Xa.V1).Vx, NaN)); }), Ja = Fa.some(function (Xa) { return i(Xa.Gpiso); });
var Ka = { G: 0, Q: 0, V1: 0, V2: 0, V3: 0, V4: 0, Gp: 0, Qp: 0 };
var La = Fa.map(function (Xa) {
Ka.G += j(aa(Xa.G), 0); Ka.Q += j(aa(Xa.Q), 0); Ka.Gp += j(Xa.Gpiso, 0); Ka.Qp += j(Xa.Qpiso, 0);
["V1", "V2", "V3", "V4"].forEach(function (Ya) { Ka[Ya] += j(aa(Xa[Ya]), 0); });
return N([L(p(Xa.pilarete)), M("<b>" + n(aa(Xa.G), 2) + "</b>"), M("<b>" + n(aa(Xa.Q), 2) + "</b>")].concat(["V1", "V2", "V3", "V4"].map(function (Ya) { return M(n(aa(Xa[Ya]), 2)); }))
.concat(Ja ? [M(n(Xa.Gpiso, 2)), M(n(Xa.Qpiso, 2))] : []), aa(Xa.G) < 0 || aa(Xa.Q) < 0 ? "linha-falha" : "");
});
La.push(N([L("<b>Σ</b>"), M("<b>" + n(Ka.G, 2) + "</b>"), M("<b>" + n(Ka.Q, 2) + "</b>")].concat(["V1", "V2", "V3", "V4"].map(function (Xa) { return M("<b>" + n(Ka[Xa], 2) + "</b>"); })).concat(Ja ? [M(n(Ka.Gp, 2)), M(n(Ka.Qp, 2))] : []), "tot"));
Ea += Ca.tab("Reações características por pilarete — força vertical N (kN; N > 0 = compressão)", ["Pilarete", O("G"), O("Q"), O("V1"), O("V2"), O("V3"), O("V4")].concat(Ja ? [O("G piso (local)"), O("Q piso (local)")] : []), La,
{ classe: "compacta reac", nota: "G = peso próprio + permanentes; Q = sobrecargas do piso e da cobertura; V1 a V4 = vento." + (Ja ? " G piso e Q piso (local) = parcela do piso pela descida de cargas local da " + I("piso") + ", só para comparação (a análise global redistribui pela rigidez da estrutura)." : "") });
if (Ia) Ea += Ca.tab("Forças horizontais por pilarete — Vx / Vy (kN, eixos do modelo)", ["Pilarete", O("V1"), O("V2"), O("V3"), O("V4")], Fa.map(function (Xa) {
return N([L(p(Xa.pilarete))].concat(["V1", "V2", "V3", "V4"].map(function (Ya) { var Za = m(Xa[Ya]); return M(n(Za.Vx, 2) + " / " + n(Za.Vy, 2)); })));
}), { classe: "compacta" });
var Ma = Fa.filter(function (Xa) { return j(aa(Xa.G), 0) < 0 || j(aa(Xa.Q), 0) < 0; });
if (Ma.length) Ea += Q("<b>Pilaretes com reação de tração (N &lt; 0) sob carga permanente ou sobrecarga:</b> " + Ma.map(function (Xa) { return p(Xa.pilarete) + " (G = " + o(aa(Xa.G), 2, "kN") + "; Q = " + o(aa(Xa.Q), 2, "kN") + ")"; }).join("; ") +
". A estrutura levanta nesse apoio: a ligação da madeira no pilarete e a fundação precisam resistir à tração.", "alerta");
var Na = Fa.filter(function (Xa) { return ["V1", "V2", "V3", "V4"].some(function (Ya) { return j(aa(Xa.G), 0) + j(aa(Xa[Ya]), 0) < 0; }); });
if (Na.length) Ea += Q("<b>Pilaretes com G + V &lt; 0 (arrancamento pelo vento):</b> " + Na.map(function (Xa) { var Ya = Math.min.apply(null, ["V1", "V2", "V3", "V4"].map(function (Za) { return j(aa(Xa.G), 0) + j(aa(Xa[Za]), 0); })); return p(Xa.pilarete) + " (" + o(Ya, 2, "kN") + ")"; }).join("; ") + " — valores característicos; a ancoragem é dimensionada pelo projetista da fundação com as combinações dele.", "alerta");
Ea += Ca.fig(ba(Ba), "Locação dos pilaretes (eixos do modelo) com a carga vertical característica G + Q; em vermelho, pilaretes com tração sob G ou Q.");
var Oa = Ga ? l(Ga.somas) : [], Pa = {}; Oa.forEach(function (Xa) { Pa[Xa.hip] = Xa; });
if (Pa.PP || Pa.CP) {
var Qa = j((Pa.PP || {}).cargas, 0) + j((Pa.CP || {}).cargas, 0), Ra = j((Pa.SCpiso || {}).cargas, 0) + j((Pa.SCcob || {}).cargas, 0), Sa = 1e-3 * Math.max(1, Qa);
Ca.conferir("somaG", Math.abs(Ka.G - Qa) <= Sa, "ΣG das reações = " + o(Ka.G, 2, "kN") + " × Σ cargas permanentes aplicadas ao modelo (peso próprio + permanentes) = " + o(Qa, 2, "kN"));
Ca.conferir("somaQ", Math.abs(Ka.Q - Ra) <= 1e-3 * Math.max(1, Ra), "ΣQ das reações = " + o(Ka.Q, 2, "kN") + " × Σ sobrecargas aplicadas ao modelo = " + o(Ra, 2, "kN"));
}
if (Ba.piso && k(Ba.piso.reacaoSomaPiso).length === 2) {
var Ta = k(m(Ba.piso.reacoesPilaretes).pilaretes), Ua = Ba.piso.reacaoSomaPiso[0], Va = D(Ta.map(function (Xa) { return m(m(Xa.casos_kN).G).piso; })), Wa = Ta.length * 0.005 + 1e-6;
Ca.conferir("somaGpiso", Math.abs(Va - Ua) <= Wa, "descida local do piso: Σ das reações de G por pilarete = " + o(Va, 2, "kN") + " × ΣG do piso = " + o(Ua, 2, "kN") + " (tolerância de arredondamento " + o(Wa, 3, "kN") + ")");
}
return Ea;
}
function qa(Ba, Ca) {
var Da = "", Ea = Ba.r.nivel, Fa = m(Ba.r.niveisFonte);
if (Ea && (i(j(Ea.deltaPisoCm, NaN)) || Ea.mensagem)) {
var Ga = j(Ea.deltaPisoCm, NaN);
Da += Q("<b>" + (i(Ga) ? (Ga === 0 ? "O piso ficou no mesmo nível da fonte." : "O piso ficou " + n(Math.abs(Ga), 1) + " cm mais " + (Ga > 0 ? "alto" : "baixo") + " — ajustar na fundação.") : "") + "</b> " + r(Ea.mensagem || "", "nível"), i(Ga) && Ga !== 0 ? "alerta" : "");
} else Da += S(Ca, "O resultado não traz o relatório de nível (comparação do piso acabado e do fundo da estrutura com a fonte). Se uma seção do piso mudar, a diferença vai para a fundação e é informada aqui (\"ficou X cm mais alto/baixo\").", "Relatório de nível do piso (ajuste na fundação)");
var Ha = ["piso_acabado", "topo_painel", "topo_barrote", "topo_VP", "topo_pilarete", "topo_concreto"], Ia = { piso_acabado: "Piso acabado", topo_painel: "Topo do Painel Wall", topo_barrote: "Topo dos barrotes", topo_VP: "Topo das vigas principais", topo_pilarete: "Topo do pilarete (madeira)", topo_concreto: "Topo do concreto" };
var Ja = Ha.filter(function (Ka) { return i(Fa[Ka]); }).map(function (Ka) { return N([L(Ia[Ka]), M(o(Fa[Ka], 3, "m"))]); });
if (Ja.length) Da += Ca.tab("Níveis da fonte de peças (z = 0 no piso acabado)", ["Nível", O("z")], Ja, { nota: (Fa.nota ? r(Fa.nota) + ". " : "") + (Fa.fixacao ? r(Fa.fixacao) + "." : "") });
return Da;
}
function ra(Ba, Ca, Da) {
var Ea = "", Fa = Ba.compra, Ga = Ba.mc;
if (Fa) {
var Ha = l(Fa.grupos);
Ea += P(Da + ".1", "Madeira serrada por espécie e seção");
Ea += "<p>Plano de corte por seção (corte de cada peça em barras comerciais, perda de serra e refilo das pontas). Catálogo de madeira serrada: " + r(Fa.catalogoFonte || "catálogo do fornecedor") + ". Seção fora do catálogo que sai de uma bitola existente aparece como &quot;refilar&quot; (mesma espessura, largura comercial maior) ou &quot;compor&quot; (só bloqueador: duas peças pregadas). Espécie sem bitola em catálogo (folhosa nativa) é comprada em madeireira, serrada sob medida, e cotada por m³ com a lista de corte. O que sobra sem fornecedor vira pendência — nunca preço zero nem seção trocada sem decisão do RT.</p>";
Ea += Ca.tab("Lista de compra da madeira", ["Espécie", "Seção", O("Peças"), O("Comprimento útil"), O("Volume"), "Fornecedor (catálogo)", "Barras a comprar", O("Aprov.")], Ha.map(function (Ra) {
var Sa = Ra.catalogo, Ta = Ra.plano;
var Ua = Ta ? Object.keys(Ta.porComprimento).sort(function (Va, Wa) { return Va - Wa; }).map(function (Va) { return Ta.porComprimento[Va] + " × " + n(Number(Va), 0) + " m"; }).join("; ") : "";
return N([L(p(J[Ra.especie] || Ra.especie)), L(p(Ra.secao)), M(n(Ra.n, 0)), M(o(Ra.util_m, 1, "m")), M(o(Ra.volume_m3, 3, "m³")),
L(Sa ? p(Sa.fornecedor) + " — " + r(Sa.nome) + ", p. " + r(Sa.pagina) + (Sa.bruta ? ' <span class="nota">(medida bruta)</span>' : "") + (Ra.origem ? ' <span class="nota">(' + r(Ra.origem.texto) + ")</span>" : "")
: Ra.sobMedida ? p(Ra.sobMedida.fornecedor) + ' <span class="nota">(cotação por m³; maior peça ' + n(Ra.sobMedida.maiorPeca_m, 2) + " m)</span>" : '<span class="alerta-tx">sem fornecedor no catálogo</span>'),
L(Ua || "—"), M(Ta ? n(Ta.aproveitamento * 100, 0) + c + "%" : "—")], Ra.pendencia ? "linha-alerta" : "");
}), { classe: "compacta", nota: "Medida bruta: o catálogo informa medidas brutas; a peça aplainada pode chegar menor — a seção de cálculo é decisão do RT. Preço: não consta do orçamento recebido para a madeira serrada." });
var Ia = Ba.esp;
if (Ia) {
var Ja = {}, Ka = {}; Object.keys(m(Ia.porEspecie)).forEach(function (Ra) { Ja[Ra] = j(Ia.porEspecie[Ra].volume_m3, 0); Ka[Ra] = j(Ia.porEspecie[Ra].n, 0); });
var La = {}, Ma = {}; Ha.forEach(function (Ra) { La[Ra.especie] = (La[Ra.especie] || 0) + j(Ra.volume_m3, 0); Ma[Ra.especie] = (Ma[Ra.especie] || 0) + j(Ra.n, 0); });
var Na = w(Object.keys(Ja).concat(Object.keys(La)));
Ea += Ca.tab("Volume por espécie — especificação × lista de compra", ["Espécie", O("Peças (especificação)"), O("Peças (compra)"), O("Volume da fonte"), O("Volume da compra (L × b × h)")], Na.map(function (Ra) {
return N([L(p(J[Ra] || Ra)), M(n(Ka[Ra] || 0, 0)), M(n(Ma[Ra] || 0, 0)), M(o(Ja[Ra] || 0, 3, "m³")), M(o(La[Ra] || 0, 3, "m³"))]);
}), { nota: "O volume da compra usa o comprimento de corte × a seção nominal; o da fonte é o volume de cada peça no modelo BIM." });
var Oa = D(Na.map(function (Ra) { return Ka[Ra] || 0; })), Pa = D(Na.map(function (Ra) { return Ma[Ra] || 0; }));
Ca.conferir("pecasCompra", Oa === Pa, "peças da lista de compra = peças com espécie especificada: " + n(Pa, 0) + " × " + n(Oa, 0));
}
} else Ea += S(Ca, "O resultado não traz a lista de compra da madeira.", "Lista de compra da madeira");
var Qa = Ga && Ga.DADOS ? l(Ga.DADOS.orcamentos) : [];
Ea += P(Da + ".2", "Painéis e materiais do orçamento recebido");
if (Qa.length) Qa.forEach(function (Ra) {
var Sa = l(Ra.itens).map(function (Ta) {
var Ua = Ga.produto(Ta.produtoId);
return N([L(p(Ta.codigo)), L(r(Ta.descricao) + (Ua ? '<br><span class="nota">' + r([Ua.fabricante, Ua.linha].filter(Boolean).join(" ")) + "</span>" : "")), M(n(Ta.qtd, 0) + " " + p(Ta.unidade)), M("R$" + c + n(Ta.valorUnit, 2)), M("R$" + c + n(Ta.total, 2))]);
});
if (i(Ra.frete)) Sa.push(N([L(""), L("Frete"), M(""), M(""), M("R$" + c + n(Ra.frete, 2))]));
Sa.push(N([L(""), L("<b>Total do orçamento</b>"), M(""), M(""), M("<b>R$" + c + n(Ra.total, 2) + "</b>")], "tot"));
Ea += Ca.tab("Orçamento " + p(Ra.fornecedor) + " nº " + p(Ra.numero) + ", de " + p(v(Ra.data)) + (Ra.cliente ? " (cliente " + p(Ra.cliente) + ")" : ""), ["Código", "Item", O("Qtd."), O("Unitário"), O("Total")], Sa,
{ classe: "compacta", nota: "Preços do orçamento recebido, na data dele (sem atualização). Condições: " + k(Ra.condicoes).map(function (Ta) { return r(Ta); }).join("; ") + "." });
});
else Ea += S(Ca, "Nenhum orçamento recebido no catálogo.", "Preços de materiais (orçamento recebido)");
return Ea;
}
function sa(Ba, Ca, Da) {
var Ea = "", Fa = Ba.r;
var Ga = k(Fa.impedimentos);
if (Ga.length || Fa.ok === false) Ea += Q("<b>Pendências que impedem o uso deste cálculo para a obra:</b>" + (Ga.length ? "<ol>" + Ga.map(function (Ka) { return "<li>" + r(Ka, "impedimento") + "</li>"; }).join("") + "</ol>" : " o resultado está marcado como não aprovado (ok = falso).") + " Enquanto não forem resolvidas e o cálculo refeito, este memorial não pode ser usado para execução.", "erro");
var Ha = l(Fa.premissas);
Ea += P(Da + ".1", "Premissas adotadas");
Ea += Ha.length ? Ca.tab("Premissas do cálculo", ["Item", "Valor adotado", "Fonte", "Confiança"], Ha.map(function (Ka) { return N([L("<b>" + r(Ka.item) + "</b>"), L(r(Ka.valor, "premissa")), L(r(Ka.fonte, "premissa")), L(r(Ka.confianca || ""))]); }), { classe: "compacta" }) : "<p>O resultado não lista premissas.</p>";
Ea += P(Da + ".2", "Pendências");
var Ia = k(Fa.pendencias);
Ea += Ia.length ? '<ol class="pend">' + Ia.map(function (Ka) { return "<li>" + r(Ka, "pendência") + "</li>"; }).join("") + "</ol>" : "<p>Sem pendências no resultado.</p>";
Ea += P(Da + ".3", "Itens não abrangidos por esta emissão");
Ea += "@@NAO_ABRANGIDOS@@";
Ea += "<p>Responsabilidade de terceiros: projeto e execução da fundação (recebe as reações da " + I("reacoes") + "), arquitetura e níveis de projeto, impermeabilização e instalações.</p>";
var Ja = k(Fa.avisos);
Ea += P(Da + ".4", "Observações do cálculo");
Ea += Ja.length ? "<ul>" + Ja.map(function (Ka) { return "<li>" + r(Ka, "aviso") + "</li>"; }).join("") + "</ul>" : "<p>Sem observações.</p>";
Ea += P(Da + ".5", "Conferências internas deste memorial");
Ea += "<p>Conferências feitas na geração do memorial: equilíbrio das reações com o piso, volume por espécie, peças da compra, η refeito das peças governantes e coerência dos textos dos motores.</p>@@CONFERENCIAS@@";
return Ea;
}
function ta(Ba, Ca, Da) {
var Ea = P(Da + ".1", "Normas técnicas");
Ea += '<ul class="refs">' + F.map(function (La) { return "<li>" + p(La.id) + " — " + p(La.titulo) + "." + (La.url ? '<span class="url">' + A(La.url, p(La.url)) + "</span>" : "") + "</li>"; }).join("") + "</ul>";
Ea += P(Da + ".2", "Catálogos e fichas técnicas dos fabricantes");
var Fa = Ba.mc, Ga = [];
if (Fa && Fa.DADOS) {
var Ha = [];
function add(La, Ma) { if (!La) return; var Na = Fa.fonte(La) || {}; Ha.push({ p: La, f: Na, uso: Ma }); }
add(Fa.produto("nibra-evoply"), "chapa de contraventamento (premissa)");
add(Fa.produto("eternit-painel-wall-40"), "painel do piso seco");
l(Fa.DADOS.orcamentos).forEach(function (La) { l(La.itens).forEach(function (Ma) { var Na = Fa.produto(Ma.produtoId); if (Na && ["nibra-evoply", "eternit-painel-wall-40"].indexOf(Na.id) < 0) add(Na, "item do orçamento " + La.numero); }); });
if (Ba.compra) l(Ba.compra.grupos).forEach(function (La) { if (La.catalogo && La.catalogo.produtoId) add(Fa.produto(La.catalogo.produtoId), "madeira serrada " + La.secao); });
var Ia = {};
Ha.forEach(function (La) {
var Ma = La.p.id; if (Ia[Ma]) return; Ia[Ma] = true;
var Na = z(La.p.link) || z(La.f.site);
Ga.push("<li><b>" + r((La.f.fabricante ? String(La.f.fabricante).split(" (")[0] + " — " : "") + (La.p.linha || La.p.id)) + "</b>: " + r(La.f.titulo || "catálogo") + (La.f.edicao_data ? " (" + r(String(La.f.edicao_data).split(" (")[0]) + ")" : "") + (La.p.pagina ? ", p. " + r(La.p.pagina) : "") + " — " + p(La.uso) + "." + (Na ? '<span class="url">' + A(Na, p(Na)) + "</span>" : "") + "</li>");
});
var Ja = Object.keys(m(Fa.DADOS.fontes)).filter(function (La) { return /klimas|eurotec|eurovent/.test(La); });
Ja.forEach(function (La) { var Ma = Fa.DADOS.fontes[La], Na = z(Ma.site); Ga.push("<li><b>" + r(String(Ma.fabricante || La).split(" (")[0]) + "</b>: " + r(Ma.titulo || Ma.arquivo) + (Ma.edicao_data ? " (" + r(String(Ma.edicao_data).split(" (")[0]) + ")" : "") + " — catálogo de referência dos fixadores e membranas." + (Na ? '<span class="url">' + A(Na, p(Na)) + "</span>" : "") + "</li>"); });
}
Ea += Ga.length ? '<ul class="refs">' + Ga.join("") + "</ul>" : "<p>Catálogo não disponível.</p>";
Ea += P(Da + ".3", "Documentos da obra");
var Ka = k(Ba.op.documentosReferencia);
Ea += Ka.length ? '<ul class="refs">' + Ka.map(function (La) { return "<li>" + r(La) + "</li>"; }).join("") + "</ul>" : "<p>—</p>";
Ea += P(Da + ".4", "Ferramenta de cálculo");
Ea += "<p>OrçaPRO" + (Ba.op.versao ? " (" + r(Ba.op.versao) + ")" : "") + " — módulo de estruturas de madeira: espécies por função, descida de cargas e verificação do piso seco (regressão de 141 casos do emitido R03), gerador do modelo analítico (idêntico ao gerador emitido, 1.364 nós e 1.800 barras na fonte R03), paredes de contraventamento (608 valores iguais ao cálculo emitido), ligações (regressão do calc_ligacoes e de 1.940 células das tabelas da Klimas) e lista de compra.</p>";
return Ea;
}
function ua(Ba, Ca) {
var Da = Ba.rp, Ea = m(Ba.op.bimManager), Fa = m(Ba.op.contratanteAssinatura), Ga = Ba.ob;
var Ha = "<p>Este memorial apresenta o cálculo da estrutura de madeira descrita na " + I("objeto") + " — ações, combinações, modelo analítico, verificação do piso seco, resistência das paredes de contraventamento, ligações e reações para a fundação — com as expressões, os valores e o resultado de cada verificação. As premissas, as pendências e os itens não abrangidos estão na " + I("premissas") + ".</p>";
Ha += "<p>As partes identificadas como “não abrangido nesta emissão” não estão verificadas por este documento e precisam ser verificadas antes da execução correspondente.</p>";
if (Ba.r.ok !== true) Ha += Q("<b>Há verificações que não atendem ou pendências que impedem o uso (" + I("premissas") + "): enquanto não forem resolvidas e o cálculo refeito, este memorial não pode ser usado para execução.</b>", "erro");
if (Ba.d.situacao) Ha += Q("<b>" + r(Ba.d.situacao) + ".</b>", "alerta");
Ha += "<p>Responsável técnico pelo projeto e pelo dimensionamento: " + s(Da.abrev || Da.titulo, "TÍTULO") + " " + s(Da.nome, "NOME DO RESPONSÁVEL TÉCNICO") + ", " + p(Da.conselho || "CREA") + " nº " + s(Da.crea, "Nº DO REGISTRO") + " — " + s(Da.empresa, "EMPRESA") + (Da.cnpj ? ", CNPJ " + p(Da.cnpj) : "") + (Da.endereco ? ", " + p(Da.endereco) : "") + ".</p>";
function Ia(Ja, Ka) { return '<div class="assin"><div class="assin-linha"></div>' + Ka.map(function (La) { return "<div>" + La + "</div>"; }).join("") + '<div class="assin-tit">' + Ja + "</div></div>"; }
Ha += '<div class="assin-grade">' +
Ia("Responsável técnico", ["<b>" + s(Da.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</b>", s(Da.titulo, "TÍTULO PROFISSIONAL") + " — " + p(Da.conselho || "CREA") + " nº " + s(Da.crea, "Nº"), s(Da.empresa, "EMPRESA")]) +
Ia("BIM Manager", ["<b>" + s(Ea.nome, "NOME DO BIM MANAGER") + "</b>", s(Ea.titulo, "TÍTULO"), s(Ea.empresa, "EMPRESA")]) +
Ia("Contratante", ["<b>" + s(Fa.nome, "REPRESENTANTE DA CONTRATANTE") + "</b>", s(Fa.cargo, "CARGO"), s(Fa.empresa || Ga.contratante, "CONTRATANTE")]) +
"</div>";
Ha += '<p class="local">' + s(Ba.op.local || Ga.cidade, "LOCAL") + ", " + p(Ba.data) + ".</p>";
return Ha;
}
function va(Ba, Ca, Da) {
return '<div class="logo-box">' + (y(Ba) ? '<img class="logo" src="' + p(Ba) + '" alt="' + p(Da) + '">' : '<div class="logo-ph"><span class="ph">[LOGO]</span></div>') + '<div class="logo-rot">' + p(Ca) + "</div></div>";
}
function wa(Ba) {
var Ca = Ba.op, Da = m(Ca.logos), Ea = Ba.ob, Fa = Ba.rp, Ga = m(Ca.bimManager), Ha = Ba.r;
var Ia = Ba.modelo ? Z(Ba, { modo: "iso", titulo: "Perspectiva do modelo", placas: true }) : "";
var Ja = Ba.ligs.filter(function (Na) { return i(Na.eta) && Na.eta > 1 && !Na.substituidaPor; }).length + (Ba.piso ? l(Ba.piso.pecas).filter(function (Na) { return ka(Na) > 1; }).length : 0) + Ba.verifs.filter(function (Na) { return j(Na.eta, 0) > 1; }).length;
var Ka = k(Ha.impedimentos), La;
if (Ja || Ka.length || Ha.ok !== true) La = '<span class="falha">NÃO ATENDE — ver ' + I("premissas") + "</span>: " + [Ja ? B(Ja, "verificação não atende", "verificações não atendem") : "", Ka.length ? B(Ka.length, "pendência impede o uso", "pendências impedem o uso") : ""].filter(Boolean).join("; ") + (Ja || Ka.length ? "" : "cálculo incompleto para uso na obra") + ".";
else La = '<span class="ok">Atende — todas as verificações desta emissão atendem</span>; partes não abrangidas na ' + I("premissas") + ".";
var Ma = l(Ca.revisoes);
if (!Ma.length) Ma = [{ rev: Ba.rev, data: Ba.data, descricao: "Emissão inicial" }];
return '<section class="capa" id="sec-capa">' +
'<div class="capa-logos">' + va(Da.ra, "Projeto e cálculo", "RA Engenharia") + va(Da.contratante, "Contratante", "Contratante") + va(Da.proprietario, "Proprietário", "Proprietário") + "</div>" +
'<div class="capa-faixa"><span class="f1"></span><span class="f2"></span><span class="f3"></span></div>' +
'<div class="capa-tit"><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>Estrutura de madeira — ' + p(Ba.obraNome) + "</h1>" +
'<div class="sub">Piso seco, modelo estrutural, paredes de contraventamento, ligações, reações para a fundação e lista de compra</div></div>' +
(Ba.d.situacao ? '<div class="capa-sit">' + r(Ba.d.situacao) + "</div>" : "") +
'<div class="capa-arte">' + Ia + "</div>" +
'<table class="capa-ficha"><tbody>' +
"<tr><td>Documento</td><td><b>" + s(Ba.num, "Nº DO DOCUMENTO") + " " + p(Ba.rev) + "</b> — " + p(Ba.data) + "</td></tr>" +
"<tr><td>Obra</td><td>" + s(Ea.nome, "OBRA") + "</td></tr>" +
"<tr><td>Endereço</td><td>" + s([Ea.endereco, Ea.cidade].filter(Boolean).join(" — "), "ENDEREÇO") + "</td></tr>" +
"<tr><td>Proprietário</td><td>" + s(Ea.proprietario || Ea.cliente, "PROPRIETÁRIO") + (Ea.proprietarioCnpj ? " — CNPJ " + p(Ea.proprietarioCnpj) : "") + "</td></tr>" +
"<tr><td>Contratante</td><td>" + s(Ea.contratante, "CONTRATANTE") + "</td></tr>" +
"<tr><td>Responsável técnico</td><td>" + s(Fa.abrev || Fa.titulo, "TÍTULO") + " " + s(Fa.nome, "NOME") + " — " + p(Fa.conselho || "CREA") + " nº " + s(Fa.crea, "Nº") + " — " + s(Fa.empresa, "EMPRESA") + (Fa.cnpj ? " (CNPJ " + p(Fa.cnpj) + ")" : "") + "</td></tr>" +
"<tr><td>BIM Manager</td><td>" + s(Ga.titulo, "TÍTULO") + " " + s(Ga.nome, "NOME") + (Ga.empresa ? " — " + p(Ga.empresa) : "") + "</td></tr>" +
"<tr><td>Situação do cálculo</td><td" + (Ja || Ka.length || Ha.ok !== true ? ' class="sit-falha"' : "") + ">" + La + "</td></tr>" +
"</tbody></table>" +
'<table class="capa-rev"><caption>Quadro de revisões</caption><thead><tr><th>Rev.</th><th>Data</th><th>Descrição</th><th>Por</th></tr></thead><tbody>' +
Ma.map(function (Na) { return "<tr><td>" + p(Na.rev) + "</td><td>" + p(Na.data) + "</td><td>" + r(Na.descricao) + "</td><td>" + p(Na.por || "") + "</td></tr>"; }).join("") + "</tbody></table>" +
"</section>";
}
function xa(Ba, Ca) {
return '<section class="sumario" id="sumario"><h2 class="sem-num">Sumário</h2><ol class="sum">' +
G.map(function (Da, Ea) { return '<li><a href="#sec-' + Da.id + '"><span class="sn">' + (Ea + 1) + "</span>" + p(Da.titulo) + "</a></li>"; }).join("") + "</ol>" +
'<p class="nota">Este memorial contém ' + G.length + " seções numeradas, " + Ca.nFig + " figuras e " + Ca.nTab + " tabelas. Documento " + p(Ba.num) + " " + p(Ba.rev) + " de " + p(Ba.data) + ".</p></section>";
}
function ya(Ba) {
var Ca = Ba.rp;
var Da = Ba.obraNome + " — Estrutura de madeira", Ea = "Memorial de cálculo " + (Ba.num ? Ba.num + " " : "") + Ba.rev;
var Fa = [Ca.empresa || "RA Engenharia", Ca.nome ? "Resp. técnico: " + (Ca.abrev ? Ca.abrev + " " : "") + Ca.nome + (Ca.crea ? " — " + (Ca.conselho || "CREA") + " " + Ca.crea : "") : ""].filter(Boolean).join(" · ");
var Ga = "font: 7.3pt 'Segoe UI', Helvetica, Arial, sans-serif; color: #5b6774;";
var Ha = h.azul;
return "@page { size: A4; margin: 20mm 14mm 17mm 18mm;" +
" @top-left { content: " + x(Da) + "; " + Ga + " vertical-align: bottom; padding-bottom: 3mm; border-bottom: 0.6pt solid " + h.areia + "; }" +
" @top-right { content: " + x(Ea) + "; " + Ga + " vertical-align: bottom; padding-bottom: 3mm; border-bottom: 0.6pt solid " + h.areia + "; }" +
" @bottom-left { content: " + x(Fa) + "; " + Ga + " vertical-align: top; padding-top: 3mm; }" +
" @bottom-right { content: \"Página \" counter(page) \" de \" counter(pages); " + Ga + " vertical-align: top; padding-top: 3mm; } }" +
"@page :first { @top-left { content: none; border: none; } @top-right { content: none; border: none; } @bottom-left { content: none; } @bottom-right { content: none; } }" +
"html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }" +
"body { font: 9.2pt/1.42 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; background: #ffffff; margin: 0; }" +
"@media screen { body { max-width: 182mm; margin: 10mm auto; padding: 0 10mm; } .sec, .sumario { border-top: 1px dashed #c9d2dc; margin-top: 10mm; padding-top: 6mm; } }" +
"h1 { font-size: 20pt; font-weight: 600; margin: 2mm 0 2mm; color: " + Ha + "; letter-spacing: -0.01em; }" +
"h2 { font-size: 13.5pt; font-weight: 600; margin: 0 0 4mm; padding-bottom: 1.6mm; border-bottom: 1.4pt solid " + Ha + "; color: #1d2733; break-after: avoid; }" +
"h2 .num { color: " + Ha + "; margin-right: 3mm; } h2 .de { float: right; font-size: 7.2pt; font-weight: 400; color: #8a95a3; margin-top: 2.6mm; }" +
"h3 { font-size: 10.6pt; font-weight: 600; margin: 5mm 0 2mm; color: " + Ha + "; break-after: avoid; }" +
"p { margin: 0 0 2.2mm; text-align: justify; } ul, ol { margin: 0 0 2.4mm; padding-left: 5mm; } li { margin-bottom: 0.8mm; }" +
".sec { break-before: page; } h3.nova-pag { break-before: page; }" +
"table.t { width: 100%; border-collapse: collapse; margin: 1.5mm 0 4mm; font-size: 7.9pt; line-height: 1.3; font-variant-numeric: tabular-nums; }" +
"table.t caption { caption-side: top; text-align: left; font-size: 8.1pt; padding-bottom: 1.2mm; color: #1d2733; }" +
"table.t th { background: #e6edf3; color: " + Ha + "; font-weight: 600; text-align: left; border: 0.5pt solid #b8c4d0; padding: 1mm 1.3mm; vertical-align: bottom; }" +
"table.t td { border: 0.5pt solid #ccd5de; padding: 0.85mm 1.3mm; vertical-align: top; overflow-wrap: break-word; }" +
"table.t tbody tr:nth-child(even) td { background: #f6f8fa; } table.t tr.tot td { background: #eef3f8; border-top: 0.9pt solid #8a97a6; }" +
"table.t tr.linha-falha td { background: #fbefed; } table.t tr.linha-alerta td { background: #fbf6ea; }" +
"table.t th.n, table.t td.n { text-align: right; white-space: nowrap; } table.t td.r { text-align: right; }" +
"table.compacta { font-size: 7.3pt; } table.compacta td { padding: 0.6mm 1.1mm; } table.resumo { font-size: 7.1pt; }" +
"table.ficha td:first-child { width: 30%; color: #3a4654; }" +
"table.verif { table-layout: fixed; } table.verif th:first-child { width: 9%; } table.verif td:first-child { text-align: center; }" +
"table.normas { font-size: 7.4pt; table-layout: fixed; } table.normas th:nth-child(1) { width: 17%; } table.normas th:nth-child(2) { width: 30%; } table.normas th:nth-child(3) { width: 23%; }" +
"table.camadas td:nth-child(3) { width: 46%; }" +
"table.curta { break-inside: avoid; } thead { display: table-header-group; } tr { break-inside: avoid; } caption { break-after: avoid; }" +
".eq { font-family: 'Cambria Math', Cambria, 'Times New Roman', serif; font-size: 8.6pt; }" +
".fig { margin: 2mm 0 5mm; text-align: center; break-inside: avoid; } .fig svg { max-width: 100%; height: auto; max-height: 120mm; }" +
"figcaption { font-size: 7.9pt; color: #3a4654; margin-top: 1.5mm; text-align: center; }" +
".nota { font-size: 7.6pt; color: #4a5664; } p.nota { margin-top: -2mm; }" +
".ok { color: " + h.verde + "; font-weight: 700; } .falha { color: " + h.falha + "; font-weight: 700; } .ph { color: #b3261e; font-weight: 600; } .na { color: #6b5d45; font-style: italic; } .alerta-tx { color: #9a5b12; }" +
".caixa { border: 0.6pt solid #b8c4d0; border-left: 2.4pt solid " + Ha + "; background: #f3f6f9; padding: 2.2mm 3mm; margin: 2mm 0 4mm; break-inside: avoid; }" +
".caixa.alerta { border-left-color: " + h.alerta + "; background: #fbf6ea; } .caixa.neutra { border-left-color: " + h.areia + "; background: #f7f4ee; } .caixa.erro { border-left-color: " + h.falha + "; background: #fbf1ef; } .caixa ul { margin: 1.5mm 0 0; }" +
"a { color: " + Ha + "; text-decoration: none; } .url { display: block; font-size: 6.6pt; color: #6b7785; word-break: break-all; } ul.refs li { margin-bottom: 1.6mm; }" +
"ol.regras li, ol.pend li { margin-bottom: 1.4mm; text-align: justify; }" +
".capa { height: 258mm; display: flex; flex-direction: column; break-after: page; }" +
".capa-logos { display: flex; justify-content: space-between; align-items: flex-end; gap: 6mm; } .logo-box { flex: 1; text-align: center; }" +
".logo-box .logo { max-height: 24mm; max-width: 56mm; } .logo-ph { height: 20mm; display: flex; align-items: center; justify-content: center; border: 0.6pt dashed #c9b9a0; font-size: 10pt; }" +
".logo-rot { font-size: 6.8pt; letter-spacing: 0.12em; text-transform: uppercase; color: #8a7a62; margin-top: 1.2mm; }" +
".capa-faixa { display: flex; height: 1.3mm; margin: 5mm 0 7mm; } .capa-faixa span { display: block; height: 100%; } .capa-faixa .f1 { flex: 6; background: " + Ha + "; } .capa-faixa .f2 { flex: 2; background: " + h.areia + "; } .capa-faixa .f3 { flex: 1; background: " + h.verde + "; }" +
".capa-tit .sobre { font-size: 8.5pt; letter-spacing: 0.2em; color: " + h.marrom + "; font-weight: 600; } .capa-tit .sub { color: #4a5664; font-size: 9.6pt; }" +
".capa-sit { margin-top: 3mm; border: 0.8pt solid " + h.falha + "; color: " + h.falha + "; font-weight: 600; font-size: 8.4pt; text-align: center; padding: 1.4mm; letter-spacing: 0.04em; }" +
".capa-arte { flex: 1; display: flex; align-items: center; justify-content: center; margin: 3mm 0; min-height: 0; } .capa-arte svg { max-width: 100%; max-height: 82mm; height: auto; }" +
".capa-ficha, .capa-rev { width: 100%; border-collapse: collapse; font-size: 8.1pt; margin-top: 1.5mm; } .capa-ficha td { border-bottom: 0.5pt solid #ccd5de; padding: 1.1mm 1.5mm; vertical-align: top; } .capa-ficha td:first-child { width: 26%; color: #5b6774; }" +
".capa-rev caption { text-align: left; font-weight: 600; color: " + Ha + "; font-size: 8.2pt; padding: 2mm 0 1mm; } .capa-rev th { background: #e6edf3; border: 0.5pt solid #b8c4d0; padding: 1mm 1.5mm; text-align: left; font-weight: 600; } .capa-rev td { border: 0.5pt solid #ccd5de; padding: 1.1mm 1.5mm; }" +
".capa .ok, .capa .falha { white-space: normal; } .capa-ficha td.sit-falha { background: #fbefed; color: #a3352b; }" +
".sumario { break-after: page; } ol.sum { list-style: none; padding: 0; margin: 3mm 0 6mm; font-size: 10.4pt; }" +
"ol.sum li { padding: 1.6mm 0; border-bottom: 0.5pt solid #e1e7ed; } ol.sum .sn { display: inline-block; width: 9mm; color: " + Ha + "; font-weight: 600; } ol.sum a { color: #1d2733; }" +
".assin-grade { display: flex; justify-content: space-between; gap: 6mm; margin: 26mm 0 6mm; break-inside: avoid; } .assin { flex: 1; text-align: center; font-size: 8.2pt; }" +
".assin-linha { border-top: 0.7pt solid #1d2733; margin-bottom: 2mm; } .assin div { margin-bottom: 0.6mm; } .assin-tit { margin-top: 1.5mm; font-size: 7pt; letter-spacing: 0.14em; text-transform: uppercase; color: " + h.marrom + "; }" +
"p.local { margin-top: 10mm; text-align: center; }";
}
function za(Ba, Ca) {
Ca = Ca || {};
e.invalidos = 0; e.indefinidos = [];
if (!Ba || typeof Ba !== "object") return { ok: false, motivo: "Sem resultado de cálculo para gerar o memorial.", html: "", titulo: "", secoes: [], figuras: 0, tabelas: 0, avisos: [], conferencias: [] };
var Da = U(Ba, Ca), Ea = new K();
k(Ba.naoAbrangido).forEach(function (Qa) { Ea.naoAbrangido(String(Qa)); });
var Fa = { objeto: ca, normas: da, materiais: fa, acoes: ga, modelo: ha, piso: la, superestrutura: ma,
paredes: na, ligacoes: oa, reacoes: pa, nivel: qa, compra: ra, premissas: sa, referencias: ta, termo: ua };
var Ga = G.map(function (Qa, Ra) {
var Sa = Ra + 1, Ta;
try { Ta = Fa[Qa.id](Da, Ea, Sa); }
catch (Ua) { Ea.aviso("Seção " + Sa + " (" + Qa.titulo + ") gerada com erro: " + (Ua && Ua.message)); Ta = Q("<b>Esta seção não pôde ser gerada:</b> " + p(Ua && Ua.message) + ".", "erro"); }
return '<section class="sec" id="sec-' + Qa.id + '"><h2><span class="num">' + Sa + "</span>" + p(Qa.titulo) + '<span class="de">seção ' + Sa + " de " + G.length + " · " + p(Da.rev) + "</span></h2>" + Ta + "</section>";
}).join("");
var Ha = Da.esp;
if (Ha && l(Ba.pecas).length) {
var Ia = {}; l(Ba.pecas).forEach(function (Qa) { Ia[Qa.id] = j(Qa.volume_m3, 0); });
var Ja = D(Object.keys(m(Ha.porEspecie)).map(function (Qa) { return Ha.porEspecie[Qa].volume_m3; }));
var Ka = D(l(Ba.pecas).filter(function (Qa) { return Qa.secao_cm; }).map(function (Qa) { return Qa.volume_m3; }));
var La = k(Ha.semRegra).length;
Ea.conferir("volume", Math.abs(Ja - Ka) <= 1e-6 * Math.max(1, Ka) && La === 0, "Σ volume por espécie = " + o(Ja, 4, "m³") + " × Σ volume das peças de madeira da fonte = " + o(Ka, 4, "m³") + (La ? " (" + La + " peças sem regra de espécie)" : ""));
}
if (e.invalidos) Ea.aviso(B(e.invalidos, "coordenada inválida", "coordenadas inválidas") + " nas figuras (desenhadas na origem).");
e.indefinidos.forEach(function (Qa) { Ea.aviso("Texto do motor com valor indefinido — " + Qa); });
Ea.conferir("textos", e.indefinidos.length === 0, "textos dos motores sem valor indefinido" + (e.indefinidos.length ? ": " + e.indefinidos.length + " ocorrência(s)" : ""));
var Ma = '<ul class="conf">' + Ea.conf.map(function (Qa) { return "<li>" + (Qa.ok ? '<span class="ok">verdadeira</span>' : '<span class="falha">FALSA</span>') + " — " + p(Qa.texto) + "</li>"; }).join("") + "</ul>";
var Na = Ea.avisos.slice();
Ma += Na.length ? Q("<b>Divergências encontradas:</b><ul>" + Na.map(function (Qa) { return "<li>" + p(Qa) + "</li>"; }).join("") + "</ul>", "erro") : Q("Todas as conferências internas passaram.");
Ga = Ga.replace("@@CONFERENCIAS@@", Ma);
Ga = Ga.replace("@@NAO_ABRANGIDOS@@", Ea.naoAbr.length ? "<ul>" + Ea.naoAbr.map(function (Qa) { return "<li>" + p(Qa) + "</li>"; }).join("") + "</ul>" : "<p>Nenhum.</p>");
var Oa = "Memorial de cálculo — Estrutura de madeira — " + Da.obraNome;
var Pa = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="OrçaPRO — MadMemorial"><title>' + p(Oa) + "</title><style>" + ya(Da) + "</style></head><body>" +
wa(Da) + xa(Da, Ea) + Ga + "</body></html>";
return {
ok: true, html: Pa, titulo: Oa,
secoes: [{ id: "capa", numero: null, titulo: "Capa" }].concat(G.map(function (Qa, Ra) { return { id: Qa.id, numero: Ra + 1, titulo: Qa.titulo }; })),
figuras: Ea.nFig, tabelas: Ea.nTab, avisos: Na, conferencias: Ea.conf.slice(), naoAbrangidos: Ea.naoAbr.slice()
};
}
var Aa = { gerar: za, SECOES: G, NORMAS: F, CORES: h,
_i: { Doc: K, css: ya, logoBox: va, esc: p, br: n, un: o, td: L, trw: N, tn: M, thn: O, h3: P, caixa: Q, situ: R, ph: s, t: r, tabVerif: T, plural: B, dataTxt: u, fin: i, COR: h, reset: function () { e.invalidos = 0; e.indefinidos = []; }, estado: e } };
a.MadMemorial = Aa;
if (typeof module !== "undefined" && module.exports) module.exports = Aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
