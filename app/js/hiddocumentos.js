/*RA:d78c5c7da6b90c9f69be158b6650763a:3863b358aae5fa50b1f2ca2a8326b9a5*/
(function (a) {
"use strict";
function b(va, wa) {
if (a[va]) return a[va];
if (typeof require === "function") { try { return require(wa); } catch (xa) { return null; } }
return null;
}
function c(va) { return Array.isArray(va) ? va : []; }
function d() { return b("HidMemorial", "./hidmemorial.js") || {}; }
function e(va) { var wa = d(); return wa.limpaFonte ? wa.limpaFonte(va) : va; }
function f(va) { var wa = d(); return wa.creaTxt ? wa.creaTxt(va) : ((va && va.conselho) || "CREA") + " nº " + ((va && va.crea) || "[Nº]"); }
function g(va) { var wa = d(); return wa.enderecoTxt ? wa.enderecoTxt(va) : [va && va.endereco, va && va.cidade].filter(Boolean).join(" — "); }
function h(va, wa) { var xa = b("HidTextoDoc", "./hidtextodoc.js"); return k(xa ? xa.plural(va) : va).replace(/(<style[\s\S]*?<\/style>)|>([^<]+)</g, function (ya, za, Aa) { return za ? za : ">" + e(wa ? wa(Aa) : Aa) + "<"; }); }
function i(va) { return va && typeof va === "object" && !Array.isArray(va) ? va : {}; }
function j(va) { return c(va).filter(function (wa) { return wa && typeof wa === "object" && !Array.isArray(wa); }); }
function k(va) { return va == null ? "" : String(va); }
function l(va) { return typeof va === "number" && isFinite(va); }
function m(va) { return k(va).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
function n(va) { var wa = []; c(va).forEach(function (xa) { if (xa != null && xa !== "" && wa.indexOf(xa) < 0) wa.push(xa); }); return wa; }
function o(va) { va = c(va); return va.length > 1 ? va.slice(0, -1).join(", ") + " e " + va[va.length - 1] : (va[0] || ""); }
function p(va) { var wa = k(va); if (wa.normalize) wa = wa.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); return wa.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "x"; }
var q = { azul: "#00406A", marrom: "#6F5F48", verde: "#3F7818", areia: "#A89868", falha: "#a3352b", alerta: "#9a5b12" };
var r = 52, s = 118, t = 2, u = 3;
function v(va, wa) {
if (!l(va)) return "—";
wa = wa == null ? t : wa;
var xa = Math.abs(va).toFixed(wa), ya = xa.split("."), za = ya[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (va < 0 && Number(xa) !== 0 ? "−" : "") + za + (ya.length > 1 ? "," + ya[1] : "");
}
function w(va) { return (va < 10 ? "0" : "") + va; }
function x(va) {
if (va instanceof Date && !isNaN(va.getTime())) return w(va.getDate()) + "/" + w(va.getMonth() + 1) + "/" + va.getFullYear();
if (typeof va === "string" && va.trim()) return va.trim();
return x(new Date());
}
function y(va) {
var wa = q.azul, xa = "font: 7.3pt 'Segoe UI', Helvetica, Arial, sans-serif; color: #5b6774;";
function ya(za) { return '"' + k(za).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ").replace(/</g, "\\3c ") + '"'; }
return "@page { size: A4; margin: 20mm 12mm 17mm 16mm;" +
" @top-left { content: " + ya(va.topoE) + "; " + xa + " vertical-align: bottom; padding-bottom: 3mm; border-bottom: 0.6pt solid " + q.areia + "; }" +
" @top-right { content: " + ya(va.topoD) + "; " + xa + " vertical-align: bottom; padding-bottom: 3mm; border-bottom: 0.6pt solid " + q.areia + "; }" +
" @bottom-left { content: " + ya(va.rodE) + "; " + xa + " vertical-align: top; padding-top: 3mm; }" +
" @bottom-right { content: \"Página \" counter(page) \" de \" counter(pages); " + xa + " vertical-align: top; padding-top: 3mm; } }" +
"@page :first { @top-left { content: none; border: none; } @top-right { content: none; border: none; } @bottom-left { content: none; } @bottom-right { content: none; } }" +
"html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }" +
"body { font: 9.2pt/1.42 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; background: #ffffff; margin: 0; }" +
"@media screen { body { max-width: 190mm; margin: 10mm auto; padding: 0 8mm; } .sec, .sumario { border-top: 1px dashed #c9d2dc; margin-top: 10mm; padding-top: 6mm; } }" +
"h1 { font-size: 19pt; font-weight: 600; margin: 2mm 0; color: " + wa + "; }" +
"h2 { font-size: 13.5pt; font-weight: 600; margin: 0 0 4mm; padding-bottom: 1.6mm; border-bottom: 1.4pt solid " + wa + "; color: #1d2733; break-after: avoid; }" +
"h2 .num { color: " + wa + "; margin-right: 3mm; }" +
"h3 { font-size: 10.6pt; font-weight: 600; margin: 5mm 0 2mm; color: " + wa + "; break-after: avoid; }" +
"h4 { font-size: 9.6pt; font-weight: 600; margin: 3.5mm 0 1.5mm; color: #2c3a48; break-after: avoid; }" +
"p { margin: 0 0 2.2mm; text-align: justify; } ul, ol { margin: 0 0 2.4mm; padding-left: 5mm; } li { margin-bottom: 0.9mm; }" +
".sec { break-before: page; } .sec.segue { break-before: auto; margin-top: 7mm; }" +
"table.t { width: 100%; border-collapse: collapse; margin: 1.5mm 0 4mm; font-size: 7.9pt; line-height: 1.3; }" +
"table.t caption { caption-side: top; text-align: left; font-size: 8.1pt; padding-bottom: 1.2mm; }" +
"table.t th { background: #e6edf3; color: " + wa + "; font-weight: 600; text-align: left; border: 0.5pt solid #b8c4d0; padding: 1mm 1.3mm; vertical-align: bottom; }" +
"table.t td { border: 0.5pt solid #ccd5de; padding: 0.85mm 1.3mm; vertical-align: top; overflow-wrap: break-word; }" +
"table.t tbody tr:nth-child(even) td { background: #f6f8fa; } table.t tr.linha-alerta td { background: #fbf6ea; } table.t tr.linha-falha td { background: #fbefed; }" +
"table.t th.n, table.t td.n { text-align: right; white-space: nowrap; }" +
"table.t td.ico { width: 15mm; text-align: center; vertical-align: middle; background: #fff !important; padding: 0.5mm; } img.peca-ico { width: 14mm; height: 14mm; object-fit: contain; display: block; margin: 0 auto; }" +
"table.chk td.caixa-sel { white-space: nowrap; width: 20mm; } table.chk td.ass { width: 34mm; } table.chk td.dt { width: 18mm; }" +
"table.curta { break-inside: avoid; } thead { display: table-header-group; } tr { break-inside: avoid; } caption { break-after: avoid; }" +
".nota { font-size: 7.6pt; color: #4a5664; } .fonte { font-size: 7.4pt; color: #5b6774; } .pend { color: " + q.alerta + "; font-weight: 600; } .falha { color: " + q.falha + "; font-weight: 700; } .ok { color: " + q.verde + "; font-weight: 700; } .ph { color: #b3261e; font-weight: 600; }" +
".caixa { border: 0.6pt solid #b8c4d0; border-left: 2.4pt solid " + wa + "; background: #f3f6f9; padding: 2.2mm 3mm; margin: 2mm 0 4mm; break-inside: avoid; }" +
".caixa.alerta { border-left-color: #c27c2c; background: #fbf6ea; } .caixa.erro { border-left-color: " + q.falha + "; background: #fbf1ef; }" +
"a { color: #0b5cad; text-decoration: underline; text-decoration-thickness: 0.5pt; } a.volta { font-size: 7.4pt; text-decoration: none; } .links-pr { font-size: 7.8pt; margin: 0 0 2mm; }" +
".capa { height: 258mm; display: flex; flex-direction: column; break-after: page; }" +
".capa-logos { display: flex; justify-content: space-between; align-items: flex-end; gap: 6mm; } .logo-box { flex: 1; text-align: center; } .logo-box img { max-height: 24mm; max-width: 56mm; }" +
".logo-txt { font-size: 13pt; font-weight: 600; color: " + wa + "; padding: 4mm 0; } .logo-ph { height: 20mm; display: flex; align-items: center; justify-content: center; border: 0.6pt dashed #c9b9a0; font-size: 10pt; } .logo-rot { font-size: 6.8pt; letter-spacing: 0.12em; text-transform: uppercase; color: #8a7a62; margin-top: 1.2mm; }" +
".capa-faixa { display: flex; height: 1.3mm; margin: 5mm 0 7mm; } .capa-faixa span { display: block; height: 100%; } .capa-faixa .f1 { flex: 6; background: " + wa + "; } .capa-faixa .f2 { flex: 2; background: " + q.areia + "; } .capa-faixa .f3 { flex: 1; background: " + q.verde + "; }" +
".capa-tit .sobre { font-size: 8.5pt; letter-spacing: 0.2em; color: " + q.marrom + "; font-weight: 600; } .capa-tit .sub { color: #4a5664; font-size: 9.6pt; } .capa-vazio { flex: 1; }" +
".capa-qr { display: flex; gap: 4mm; align-items: center; margin: 4mm 0; font-size: 8pt; } .capa-qr svg { width: 26mm; height: 26mm; }" +
".capa-ficha, .capa-rev { width: 100%; border-collapse: collapse; font-size: 8.1pt; margin-top: 1.5mm; } .capa-ficha td { border-bottom: 0.5pt solid #ccd5de; padding: 1.1mm 1.5mm; vertical-align: top; } .capa-ficha td:first-child { width: 26%; color: #5b6774; } .capa-ficha td.sit-falha { background: #fbefed; color: " + q.falha + "; }" +
".capa-rev caption { text-align: left; font-weight: 600; color: " + wa + "; font-size: 8.2pt; padding: 2mm 0 1mm; } .capa-rev th { background: #e6edf3; border: 0.5pt solid #b8c4d0; padding: 1mm 1.5mm; text-align: left; font-weight: 600; } .capa-rev td { border: 0.5pt solid #ccd5de; padding: 1.1mm 1.5mm; }" +
".sumario { break-after: page; } ol.sum { list-style: none; padding: 0; margin: 3mm 0 6mm; font-size: 10pt; } ol.sum li { padding: 1.3mm 0; border-bottom: 0.5pt solid #e1e7ed; } ol.sum ol { list-style: none; padding-left: 9mm; margin: 1mm 0 0; font-size: 8.6pt; } ol.sum ol li { border: none; padding: 0.5mm 0; }" +
"ol.sum .sn { display: inline-block; width: 9mm; color: " + wa + "; font-weight: 600; } ol.sum a { color: #1d2733; text-decoration: none; }" +
".assin-grade { display: flex; justify-content: space-between; gap: 6mm; margin: 20mm 0 6mm; break-inside: avoid; } .assin { flex: 1; text-align: center; font-size: 8.2pt; } .assin-linha { border-top: 0.7pt solid #1d2733; margin-bottom: 2mm; } .assin-tit { margin-top: 1.5mm; font-size: 7pt; letter-spacing: 0.14em; text-transform: uppercase; color: " + q.marrom + "; }" +
".libera { display: flex; gap: 5mm; margin: 2mm 0 5mm; font-size: 8pt; break-inside: avoid; } .libera div { flex: 1; border-top: 0.6pt solid #1d2733; padding-top: 1mm; margin-top: 9mm; }";
}
function z(va) { this.reg = va || b("HidDocLinks", "./hiddoclinks.js"); this.usados = []; this.falhos = []; this.alvos = {}; this.refs = {}; }
z.prototype.portal = function (va) { if (this.usados.indexOf(va) < 0) this.usados.push(va); return '<a href="' + m(va) + '">' + m(va) + "</a>"; };
function A(va) { try { return /[\s\u0080-\uffff]/.test(va) ? encodeURI(decodeURI(va)) : va; } catch (wa) { return va; } }
z.prototype.ok = function (va) { var wa = this.reg; return !!(wa && wa.ok && wa.ok(k(va).split("#")[0])); };
z.prototype.ext = function (va, wa, xa) {
va = k(va).trim();
if (!va) return m(wa);
if (this.ok(va)) { if (this.usados.indexOf(va) < 0) this.usados.push(va); return '<a href="' + m(A(va)) + '">' + m(wa) + "</a>"; }
if (!this.falhos.some(function (ya) { return ya.url === va; })) this.falhos.push({ url: va, onde: xa || wa, motivo: this.reg ? "link não conferido ou fora do ar no registro de links" : "registro de links não carregado" });
return m(wa) + ' <span class="pend">(link não conferido)</span>';
};
z.prototype.arquivo = function (va, wa, xa) { return '<a href="' + m(va + (wa ? "#page=" + wa : "")) + '">' + m(xa) + "</a>"; };
z.prototype.alvo = function (va) { this.alvos[va] = 1; return va; };
z.prototype.int = function (va, wa) { this.refs[va] = 1; return '<a href="#' + m(va) + '">' + wa + "</a>"; };
function B(va, wa) {
var xa = j(va && va.verificacoes), ya = xa.filter(function (Ea) { return Ea.status === "reprovado"; }).length;
var za = j(va && va.avisos).filter(function (Ea) { return Ea.gravidade === "erro"; }).length, Aa = !!(va && va.fixture === true);
var Ba = d(), Ca = Ba.itensConfirmar ? Ba.itensConfirmar(va, wa) : [], Da = Ca.length || c(va && va.pendencias).length + xa.filter(function (Ea) { return Ea.status === "pendente"; }).length;
if (wa) {
ya += j(wa.verificacoes).filter(function (Ea) { return Ea.status === "reprovado"; }).length + j(wa.avisos).filter(function (Ea) { return Ea.gravidade === "erro"; }).length;
if (wa.fixture === true) Aa = true;
}
if (Aa) return { ok: false, tipo: "fixture", rep: ya, pen: Da, txt: '<span class="falha">NÃO É NORMA</span> — calculado com tabelas de teste' };
if (ya || za) return { ok: false, tipo: "reprovado", rep: ya, pen: Da, txt: '<span class="falha">Não atende</span> — ' + [ya ? ya + " verificação(ões) reprovada(s)" : "", za ? za + " aviso(s) de erro" : "", Da ? Da + " item(ns) a confirmar" : ""].filter(Boolean).join("; ") + " (ver o memorial de cálculo)." };
if (Da) return { ok: false, tipo: "emitido", rep: 0, pen: Da, txt: '<span class="pend">' + (a.HidStatusEmissao || "Emitido para execução") + ' — com ' + Da + (Da === 1 ? " item a confirmar" : " itens a confirmar") + "</span> (ver o quadro de confirmações no memorial de cálculo)." };
if (!(va && va.ok === true) || (wa && wa.ok !== true)) return { ok: false, tipo: "incompleto", rep: 0, pen: 0, txt: '<span class="falha">Não verificado — situação incompleta</span> (ver o memorial de cálculo).' };
return { ok: true, tipo: "atende", rep: 0, pen: 0, txt: '<span class="ok">Atende — todas as verificações desta emissão atendem</span>.' };
}
var C = { "MEMORIAL DESCRITIVO": "MD-HID", "MANUAL DE EXECUÇÃO E USO": "ME-HID" };
function D(va, wa, xa, ya) { this.c = va; this.tipo = wa; this.titulo = xa; this.sub = ya; this.secs = []; this.nTab = 0; this.pend = []; this.L = new z(va.op.links); }
D.prototype.tab = function (va, wa, xa, ya) {
ya = ya || {};
if (!xa.length) return ya.vazio ? '<p class="nota">' + ya.vazio + "</p>" : "";
this.nTab++;
return '<table class="t' + (ya.classe ? " " + ya.classe : "") + (xa.length <= 8 ? " curta" : "") + '"' + (ya.id ? ' id="' + m(ya.id) + '"' : "") + "><caption><b>Tabela " + this.nTab + "</b> — " + va + "</caption><thead><tr>" +
wa.map(function (za) { return typeof za === "string" ? "<th>" + za + "</th>" : '<th class="' + za.c + '">' + za.t + "</th>"; }).join("") + "</tr></thead><tbody>" + xa.join("") + "</tbody></table>";
};
D.prototype.secao = function (va, wa, xa, ya) { this.secs.push({ id: va, titulo: wa, html: xa, sub: c(ya && ya.sub), segue: !!(ya && ya.segue) }); };
D.prototype.pendencia = function (va, wa) { if (!this.pend.some(function (xa) { return xa.texto === va; })) this.pend.push({ texto: va, motivo: wa || "" }); };
function E(va, wa) { return "<td" + (wa ? ' class="' + wa + '"' : "") + ">" + (va == null ? "" : va) + "</td>"; }
function F(va, wa, xa) { return "<tr" + (xa ? ' id="' + m(xa) + '"' : "") + (wa ? ' class="' + wa + '"' : "") + ">" + va.join("") + "</tr>"; }
function G(va, wa) { return '<div class="caixa' + (wa ? " " + wa : "") + '">' + va + "</div>"; }
function H(va, wa) { var xa = k(va).trim(); return xa ? m(xa) : '<span class="ph">[' + m(wa) + "]</span>"; }
function I(va, wa) {
var xa = typeof va === "string" && /^(data:image\/(png|jpe?g|svg\+xml|webp)[;,]|https?:\/\/)/i.test(va);
if (xa) return '<div class="logo-box"><img src="' + m(va) + '" alt="' + m(wa) + '"><div class="logo-rot">' + m(wa) + "</div></div>";
return wa === "Projeto" ? '<div class="logo-box"><div class="logo-txt">RA Engenharia Especial</div><div class="logo-rot">' + m(wa) + "</div></div>" : "";
}
D.prototype.capa = function () {
var va = this.c, wa = va.op, xa = va.ob, ya = va.rp, za = i(wa.logos), Aa = va.revs, Ba = va.sit;
var Ca = "";
if (va.portal) {
var Da = b("QR", "./qr.js"), Ea = Da && Da.svg ? Da.svg(va.portal, { tamanhoPx: s, correcao: "M" }) : "";
Ca = '<div class="capa-qr">' + (Ea || "") + "<div><b>Portal da obra</b><br>" + this.L.portal(va.portal) + "<br><span class=\"nota\">Pranchas, modelo 3D e documentos atualizados.</span></div></div>";
}
return '<section class="capa" id="capa"><div class="capa-logos">' + I(za.ra, "Projeto") + I(za.contratante, "Contratante") + (za.proprietario && za.proprietario !== za.contratante ? I(za.proprietario, "Proprietário") : "") + "</div>" +
'<div class="capa-faixa"><span class="f1"></span><span class="f2"></span><span class="f3"></span></div>' +
'<div class="capa-tit"><div class="sobre">' + m(this.tipo) + "</div><h1>" + m(this.titulo) + " — " + m(va.obraNome) + '</h1><div class="sub">' + m(this.sub) + "</div></div>" + Ca +
'<div class="capa-vazio"></div><table class="capa-ficha"><tbody>' +
"<tr><td>Documento</td><td><b>" + m(va.num || C[this.tipo] || "PL-HID") + " " + m(va.rev) + "</b> — " + m(va.data) + "</td></tr>" +
"<tr><td>Obra</td><td>" + H(xa.nome, "OBRA") + "</td></tr>" +
"<tr><td>Endereço</td><td>" + H(g(xa), "ENDEREÇO") + "</td></tr>" +
"<tr><td>Proprietário</td><td>" + H(xa.proprietario || xa.cliente, "PROPRIETÁRIO") + "</td></tr>" +
"<tr><td>Responsável técnico</td><td>" + H(ya.titulo, "TÍTULO") + " " + H(ya.nome, "NOME") + " — " + m(f(ya)) + " — " + H(ya.empresa, "EMPRESA") + (ya.cnpj ? " (CNPJ " + m(ya.cnpj) + ")" : "") + "</td></tr>" +
"<tr><td>Situação do cálculo</td><td" + (Ba.ok ? "" : ' class="sit-falha"') + ">" + Ba.txt + "</td></tr></tbody></table>" +
'<table class="capa-rev"><caption>Quadro de revisões</caption><thead><tr><th>Rev.</th><th>Data</th><th>Descrição</th><th>Por</th></tr></thead><tbody>' +
Aa.map(function (Fa) { return "<tr><td>" + m(Fa.rev) + "</td><td>" + m(Fa.data) + "</td><td>" + m(Fa.descricao) + "</td><td>" + m(Fa.por || "") + "</td></tr>"; }).join("") + "</tbody></table></section>";
};
D.prototype.html = function () {
var va = this, wa = this.c;
var xa = '<section class="sumario" id="sumario"><h2>Sumário</h2><ol class="sum">' + this.secs.map(function (Da, Ea) {
return '<li><a href="#' + m(Da.id) + '"><span class="sn">' + (Ea + 1) + "</span>" + m(Da.titulo) + "</a>" +
(Da.sub.length ? "<ol>" + Da.sub.map(function (Fa, Ga) { return '<li><a href="#' + m(Fa.id) + '">' + (Ea + 1) + "." + (Ga + 1) + " " + m(Fa.titulo) + "</a></li>"; }).join("") + "</ol>" : "") + "</li>";
}).join("") + "</ol></section>";
var ya = this.secs.map(function (Da, Ea) {
return '<section class="sec' + (Da.segue ? " segue" : "") + '" id="' + m(Da.id) + '"><h2><span class="num">' + (Ea + 1) + "</span>" + m(Da.titulo) + "</h2>" + Da.html.replace(/@@N@@/g, String(Ea + 1)) + '<p class="nota"><a class="volta" href="#sumario">↑ voltar ao sumário</a></p></section>';
}).join("");
var za = this.titulo + " — " + wa.obraNome;
var Aa = { topoE: wa.obraNome + " — " + this.titulo, topoD: this.tipo.charAt(0) + this.tipo.slice(1).toLowerCase() + " " + (wa.num ? wa.num + " " : "") + wa.rev, rodE: [wa.rp.empresa || "RA Engenharia", wa.rp.nome ? "Resp. técnico: " + wa.rp.nome + (wa.rp.crea ? " — " + f(wa.rp) : "") : ""].filter(Boolean).join(" · ") };
var Ba = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="OrçaPRO — HidDocumentos"><title>' + m(za) + "</title><style>" + y(Aa) + "</style></head><body>" +
this.capa() + xa + ya + "</body></html>";
Ba = h(Ba, wa.rotula);
var Ca = sa(Ba);
return { ok: true, titulo: za, html: Ba, secoes: this.secs.map(function (Da, Ea) { return { id: Da.id, numero: Ea + 1, titulo: Da.titulo }; }), tabelas: this.nTab,
pendencias: this.pend.concat(this.L.falhos.map(function (Da) { return { texto: "Link não conferido: " + Da.url, motivo: Da.onde + " — " + Da.motivo }; })),
links: { externos: this.L.usados.slice(), falhos: this.L.falhos.slice(), internos: Ca.internos, quebrados: Ca.quebrados } };
};
D.prototype.secaoPendencias = function (va, wa) {
var xa = this, ya = this.pend.concat(c(wa));
var za = this.L.falhos.map(function (Aa) { return { texto: "Link não conferido: " + Aa.url, motivo: Aa.onde + " — " + Aa.motivo }; });
ya = ya.concat(za);
this.secao(va, "Pendências deste documento", ya.length ? "<p>Os itens abaixo dependem de informação do fabricante, do local ou de confirmação do responsável técnico. Não foram escritos de memória: ficam pendentes até o dado existir.</p>" +
this.tab("Pendências", ["#", "Item", "Motivo"], ya.map(function (Aa, Ba) { return F([E(String(Ba + 1)), E(m(Aa.texto)), E(m(Aa.motivo))], "linha-alerta"); }), { classe: "compacta" }) : "<p>Nenhuma pendência.</p>");
void xa;
};
function J(va, wa) {
if (wa && wa.cargo) return k(wa.cargo);
var xa = (wa && wa.nome) || va.ob.contratante || va.ob.proprietario || "";
return xa && xa === (va.ob.proprietario || va.ob.cliente) ? "Proprietário" : "";
}
D.prototype.secaoTermo = function (va, wa) {
var xa = this.c, ya = xa.rp, za = i(xa.op.contratanteAssinatura);
this.secao(va, "Responsabilidade técnica", "<p>" + wa + "</p>" +
'<div class="assin-grade"><div class="assin"><div class="assin-linha"></div><div><b>' + H(ya.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</b></div><div>" + H(ya.titulo, "TÍTULO") + " — " + m(f(ya)) + "</div>" + (ya.empresa ? "<div>" + m(ya.empresa) + (ya.cnpj ? " — CNPJ " + m(ya.cnpj) : "") + "</div>" : "") + '<div class="assin-tit">Responsável técnico</div></div>' +
'<div class="assin"><div class="assin-linha"></div><div><b>' + H(za.nome || xa.ob.contratante || xa.ob.proprietario, "NOME DO CONTRATANTE") + "</b></div>" + (J(xa, za) ? "<div>" + m(J(xa, za)) + "</div>" : "") + (za.empresa ? "<div>" + m(za.empresa) + "</div>" : "") + '<div class="assin-tit">Contratante</div></div></div>' +
'<p style="text-align:center">' + (xa.op.local ? m(xa.op.local) + ", " : "") + m(xa.data) + ".</p>");
};
var K = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto sanitário e ventilação", pluvial: "Águas pluviais", incendio: "Incêndio", tratamento_fossa: "Tratamento de esgoto (fossa, filtro e sumidouro)", tratamento_ete: "Tratamento de esgoto (ETE)", tratamento_eta: "Tratamento de água (ETA)", tratamento_outro: "Tratamento", industrial: "Fluidos industriais", gas: "Gás GLP (abrigo e rede embutida)", climatizacao: "Climatização" };
var L = { agua_fria: ["agua_fria"], agua_quente: ["agua_quente"], esgoto: ["esgoto", "ventilacao"], pluvial: ["pluvial"], incendio: ["incendio"], industrial: ["industrial", "ar_comprimido", "vapor", "oleo"], gas: ["gas"], climatizacao: ["frigorigeno", "dreno"] };
var M = { gas: /gas|g[áa]s/i, agua_fria: /^planta-af|esquema|^iso|detalhes/, agua_quente: /^planta-aq|^iso/, esgoto: /^planta-es|esquema|^iso|detalhes/, pluvial: /^planta-ap/, incendio: /^planta-in/, tratamento_fossa: /^tratamento/, tratamento_ete: /^tratamento/, tratamento_eta: /^tratamento/, tratamento_outro: /^tratamento/, industrial: /^planta-(ind|ar|vp|gas|ol)/, climatizacao: /^clim|^planta-cl/,
ambiente: /^planta-(af|es)|esquema|detalhes/ };
function N(va, wa) {
wa = wa || {};
var xa = b("HidTextoDoc", "./hidtextodoc.js");
var ya = xa ? xa.preparar(i(va.resultado)) : i(va.resultado), za = va.clima && typeof va.clima === "object" && Array.isArray(va.clima.ambientes) ? va.clima : null;
var Aa = i(wa.obra), Ba = i(wa.responsavel), Ca = i(wa.documento);
var Da = j(wa.revisoes); if (!Da.length) Da = [{ rev: Ca.revisao || "R00", data: x(Ca.data), descricao: "Emissão inicial" }];
var Ea = b("HidManual", "./hidmanual.js"), Fa = Ea ? Ea.presentes(ya, { clima: !!za }).slice() : [];
if (i(i(ya.sistemas).gas).trechos && Fa.indexOf("gas") < 0) { var Ga = Fa.indexOf("climatizacao"); Fa.splice(Ga < 0 ? Fa.length : Ga, 0, "gas"); }
var Ha = k(i(va.portal).url).trim();
return { rotula: xa ? xa.trocador(xa.mapaIds(ya, i(va.nomesAmbientes))) : null, r: ya, k: za, op: wa, ob: Aa, rp: Ba, num: k(Ca.numero), rev: Ca.revisao || "R00", data: x(Ca.data), revs: Da, obraNome: Aa.nome ? k(Aa.nome) : "[OBRA]",
sis: Fa, extras: j(va.secoesExtras), pecas: j(va.pecas).filter(function (Ia) { return Ia.classe !== "montagem"; }), montagem: j(va.pecas).filter(function (Ia) { return Ia.classe === "montagem"; }), icones: i(va.icones), pranchas: j(va.pranchas), arqPranchas: k(va.arquivoPranchas) || "projeto-hidrossanitario.pdf",
nomesAmb: i(va.nomesAmbientes), peso: va.peso && va.peso.total ? va.peso : null,
portal: /^https:\/\/\S+$/i.test(Ha) ? Ha : "", sit: B(ya, za), HM: Ea, PC: b("HidPecas", "./hidpecas.js"), CAT: b("HidCatalogo", "./hidcatalogo.js") };
}
function O(va) { return K[va] || va; }
function P(va) { var wa = o(va.sis.map(function (xa, ya) { var za = O(xa); return ya ? za.charAt(0).toLowerCase() + za.slice(1) : za; })); return wa || "Instalações prediais"; }
function Q(va, wa) {
var xa = L[wa];
if (!xa) return [];
return va.pecas.filter(function (ya) { return xa.indexOf(ya.sistema) >= 0; });
}
function R(va) { return va.pecas.filter(function (wa) { return wa.classe === "louca" || !wa.sistema; }); }
function S(va, wa) { var xa = M[wa]; return xa ? va.pranchas.filter(function (ya) { return xa.test(k(ya.id)) || (wa === "gas" && xa.test(k(ya.titulo))); }) : []; }
function T(va, wa, xa, ya) {
var za = xa.ficha && va.PC ? va.PC.ficha(xa.ficha) : null, Aa = c(xa.referencias).length ? j(xa.referencias) : (za ? j(i(za.comercial).fabricante) : []), Ba = [];
Aa.forEach(function (Ca) {
var Da = va.CAT && va.CAT.porCodigo ? va.CAT.porCodigo(Ca.fabricante, Ca.codigo) : null, Ea = Da && Da.fonte ? Da.fonte : null;
if (Ea && Ea.url) { var Fa = Ea.pagina || Ca.pagina; Ba.push(wa.L.ext(Ea.url + (Fa ? "#page=" + Fa : ""), Ca.fabricante + " " + Ca.codigo + (Fa ? ", p. " + Fa : ""), ya)); }
});
return n(Ba).join("<br>");
}
function U(va, wa) {
var xa = wa.icone ? va.icones[wa.icone] : null;
return xa && /^data:image\//.test(xa) ? '<img class="peca-ico" src="' + m(xa) + '" alt="' + m(wa.descricao) + '">' : '<span class="nota">sem ícone</span>';
}
function V(va) { return l(va.quantidade) ? v(va.quantidade, va.unidade === "m" ? t : 0) + " " + m(va.unidade || "") : "—"; }
function W(va, wa) { return va.PC && va.PC.agrupar ? va.PC.agrupar(wa) : wa; }
function X(va, wa) {
var xa = wa.normaPendente ? "o catálogo do fabricante não imprime a norma do produto" : "peça sem ficha técnica no catálogo nativo", ya = va.pend.filter(function (Aa) { return Aa.normaDe && Aa.motivo === xa; })[0], za = k(wa.descricao);
if (!ya) { ya = { texto: "", motivo: xa, normaDe: [] }; va.pend.push(ya); }
if (ya.normaDe.indexOf(za) < 0) ya.normaDe.push(za);
ya.texto = "Norma do produto a pedir ao fornecedor (" + ya.normaDe.length + " peça" + (ya.normaDe.length === 1 ? "" : "s") + "): " + ya.normaDe.join("; ");
}
function Y(va, wa, xa, ya, za, Aa) {
xa = W(va, xa);
return wa.tab(ya, ["Peça", "Descrição", { t: "Qtd.", c: "n" }, "Código do fabricante", "Norma do produto", "Ficha técnica"],
xa.map(function (Ba) {
if (!Ba.norma) X(wa, Ba);
return F([E(U(va, Ba), "ico"), E("<b>" + m(Ba.descricao) + "</b>" + (Ba.produto ? "<br><span class=\"nota\">" + m(Ba.produto) + "</span>" : "")), E(V(Ba), "n"),
E(c(Ba.fabricante).length ? c(Ba.fabricante).map(m).join("<br>") : "—"), E(Ba.norma ? m(Ba.norma) : '<span class="pend">não consta no catálogo</span>'),
E(Aa !== false ? (T(va, wa, Ba, za) || "—") : "—")]);
}), { classe: "compacta", vazio: "Sem peças deste sistema na lista de material do modelo." });
}
function Z(va, wa) {
return wa.length ? "<ul>" + wa.map(function (xa) {
if (xa.pend) { va.pendencia(xa.texto, xa.pend); return '<li><span class="pend">PENDENTE</span> — ' + m(xa.texto) + ' <span class="nota">(' + m(xa.pend) + ")</span></li>"; }
return "<li>" + m(xa.texto) + ' <span class="fonte">[' + xa.fontes.map(function (ya) { return ya.url ? va.L.ext(ya.url, ya.ref, "fonte de instrução") : m(ya.ref); }).join("; ") + "]</span></li>";
}).join("") + "</ul>" : '<p class="nota">Não se aplica a este sistema.</p>';
}
function _(va, wa) {
var xa = va.L.reg, ya = xa && xa.norma ? xa.norma(wa) : null;
if (!ya) return m(wa);
return "ABNT NBR " + m(ya.edicao || wa) + " (" + va.L.ext(ya.url, "catálogo ABNT", "catálogo da ABNT: " + wa) + (ya.emVigor === false ? ', <span class="pend">fora de vigor no catálogo da ABNT</span>' : "") + ")";
}
function $(va, wa) {
var xa = b("HidMemorial", "./hidmemorial.js");
if (!xa || !xa.gerar) return { ok: false, motivo: "o módulo do memorial (js/hidmemorial.js) não carregou", html: "" };
var ya = {}; Object.keys(va.op).forEach(function (Ba) { ya[Ba] = va.op[Ba]; });
ya.nomesAmbientes = va.nomesAmb; ya.clima = va.k; ya.materiais = va.pecas.concat(va.montagem); ya.icones = va.icones; ya.links = ya.links || b("HidDocLinks", "./hiddoclinks.js");
var za = xa.gerar(va.r, ya);
if (!za || !za.ok) return { ok: false, motivo: (za && za.motivo) || "não foi possível gerar", html: "" };
var Aa = sa(za.html);
za.nome = "memorial-de-calculo-" + p(va.obraNome) + "-" + va.rev;
za.pendencias = c(za.naoAbrangidos).map(function (Ba) { return { texto: Ba, motivo: "não abrangido nesta emissão" }; });
za.links = { externos: Aa.externos, internos: Aa.internos, quebrados: Aa.quebrados, falhos: [] };
void wa;
return za;
}
function aa(va) {
var wa = i(i(va.r.sistemas).gas), xa = i(wa.projetoGas), ya = i(xa.memorial);
return { g: wa, pg: xa, ab: i(xa.abrigo), rd: i(xa.rede), mm: ya, es: i(ya.estanqueidade), fl: i(wa.fluido), cons: j(xa.consumidores) };
}
function ba(va, wa) {
var xa = aa(va), ya = [
["Abrigo dos botijões", "Abrigo para 2 botijões P13 (um em uso, um reserva), ao ar livre, fora da projeção da edificação, com ventilação permanente, porta e base nivelada, nas dimensões a definir com a distribuidora de gás (abrigo de 2 botijões P13); área livre à frente para a troca.", "dimensões e norma de abrigo a confirmar com a distribuidora"],
["Regulador de pressão", "Regulador de GLP para baixa pressão, com vazão nominal igual ou maior que a vazão de projeto" + (l(xa.mm.vazao_m3_h) ? " (" + v(xa.mm.vazao_m3_h, u) + " m³/h)" : "") + (l(xa.fl.pressao_kPa) ? " e pressão de saída de " + v(xa.fl.pressao_kPa, t) + " kPa" : "") + "; produto certificado, com ficha do fabricante.", "produto de referência a definir na compra"],
["Registro de corte geral", "Registro de esfera para gás, de corpo em latão, DN igual ao da rede, instalado logo após o regulador, em local de acesso livre.", "produto de referência a definir na compra"],
["Válvula do ponto de consumo", "Registro de bloqueio para gás no ponto de cada aparelho, de fácil acesso, antes da ligação ao aparelho.", "produto de referência a definir na compra"],
["Ligação do aparelho", "Mangueira ou tubo flexível específico para gás, com validade gravada, de comprimento mínimo necessário e sem emenda; vedada a gambiarra com tubo de água ou borracha comum.", "produto de referência a definir na compra"]
];
return "<h3>@@N@@.3 Componentes do abrigo, da regulagem e do ponto</h3><p>Os componentes abaixo não constam da lista de material do modelo; ficam especificados por desempenho, e o produto é definido na compra, com a ficha do fabricante, antes da execução.</p>" +
wa.tab("Componentes do gás por desempenho", ["Componente", "Requisito de desempenho", "Referência"], ya.map(function (za) { return F([E("<b>" + m(za[0]) + "</b>"), E(m(za[1])), E('<span class="pend">' + m(za[2]) + "</span>")]); }), { classe: "compacta" });
}
function ca(va) {
var wa = aa(va), xa = wa.es;
return (xa.etapa1 ? "1ª etapa: " + k(xa.etapa1.regra) + (l(xa.etapa1.pressao_kPa) ? " (pressão de ensaio " + v(xa.etapa1.pressao_kPa, 1) + " kPa)" : "") + ". " : "1ª etapa: valor de ensaio a confirmar (tabela de estanqueidade indisponível no cálculo). ") + (xa.etapa2 ? "2ª etapa: " + k(xa.etapa2.regra) + ". " : "") + (xa.fonte ? "Fonte: " + k(xa.fonte) + "." : "");
}
function da(va, wa) {
var xa = aa(va), ya = "man-gas", za = "@@N@@", Aa = "";
var Ba = Q(va, "gas");
Aa += ka(va, wa, "gas", { id: ya + "-abrigo", titulo: "Gás (GLP) — abrigo e rede" });
Aa += "<p>Gás <b>GLP</b> em dois botijões P13 (um em uso, um reserva)" + (l(xa.fl.pressao_kPa) ? ", pressão " + v(xa.fl.pressao_kPa, t) + " kPa na saída do regulador" : "") + ", rede de tubo de cobre classe " + m(xa.g.serie || "A") + " embutida" + (xa.cons.length ? ", para " + m(o(xa.cons.map(function (Da) { return k(Da.aparelho).replace(/_/g, " "); }))) : "") + ". As instruções abaixo são práticas gerais de segurança e de execução; a norma de instalação aplicável é a citada no memorial de cálculo, e o fornecedor do gás (distribuidora) tem a última palavra sobre o abrigo.</p>";
Aa += '<h3 id="' + ya + '-material">' + za + ".1 Materiais</h3>" + (Ba.length ? Y(va, wa, Ba, "Material — Gás (GLP)", "manual: material de gás") : '<p class="nota">O modelo não trouxe peças de gás na lista de material.</p>') + ba(va, wa).replace("@@N@@.3", za + ".2");
Aa += '<h3 id="' + ya + '-abrigo">' + za + ".3 Abrigo dos botijões</h3><ul>" +
"<li>Executar o abrigo na posição das pranchas: ao ar livre, fora da projeção da edificação, com ventilação permanente na parte baixa e na parte alta" + (xa.ab.parede ? ", apoiado na parede indicada na prancha" : "") + ".</li>" +
(l(xa.ab.afastamento_m) ? "<li>Manter o afastamento de projeto de " + v(xa.ab.afastamento_m, t) + " m até " + m(String(xa.ab.afastDe || "").replace(/^.*?\bci-(\d+)$/i, "CI-$1") || "o ralo ou caixa de esgoto mais próximo") + "; nenhum ralo, caixa ou abertura para o interior da casa dentro desse afastamento.</li>" : "") +
"<li>Deixar livre a área à frente do abrigo indicada na prancha, para a troca do botijão, sem obstáculo nem material guardado.</li>" +
"<li>Base nivelada e firme; dimensões, ventilação e porta conforme as exigências da distribuidora de gás (abrigo de 2 botijões P13, dimensões a definir com ela).</li></ul>";
Aa += '<h3 id="' + ya + '-execucao">' + za + ".4 Execução da rede, regulador e registros</h3><ul>" +
"<li>Instalar o regulador logo na saída do abrigo, na pressão indicada no memorial de cálculo, seguido do registro de corte geral, em local de acesso livre e identificado.</li>" +
"<li>Rede de cobre classe " + m(xa.g.serie || "A") + " conforme as pranchas e a lista de material; trecho embutido sem emenda dentro da parede ou do piso sempre que possível, e luvas e conexões somente onde a prancha indicar, para o ensaio e a manutenção.</li>" +
"<li>Proteger o tubo embutido contra o contato direto com a argamassa e com outras tubulações; manter a distância das tubulações elétricas e de esgoto exigida pela norma de instalação, conferida com a prancha.</li>" +
"<li>Instalar a válvula de bloqueio no ponto de cada aparelho, em local acessível, e ligar o aparelho com flexível próprio para gás, dentro da validade.</li>" +
"<li>Identificar a tubulação de gás nas esperas e no abrigo, e registrar as posições no cadastro como executado (as built).</li></ul>";
Aa += '<h3 id="' + ya + '-ensaio">' + za + ".5 Ensaio de estanqueidade (antes de pôr em uso)</h3>" +
"<p>" + m(ca(va)) + " O ensaio é executado com a rede ainda aberta (antes do revestimento) e repetido antes de pôr o gás em uso, com registro em formulário assinado.</p>" +
"<p><b>Para o proprietário:</b> exija a cópia do registro do ensaio de estanqueidade assinado pelo executante antes de aceitar a instalação e de contratar a primeira carga de botijões. Não ligue o gás sem esse registro.</p>";
Aa += '<h3 id="' + ya + '-uso">' + za + ".6 Uso e cuidados do proprietário</h3><ul>" +
"<li>Troca de botijão somente com o registro do botijão fechado, sem chama nem faísca por perto, e por pessoa que conheça o procedimento ou pelo entregador.</li>" +
"<li>Depois de cada troca, passar espuma de água com sabão nas conexões do regulador; se formar bolha, fechar, reapertar e repetir. Nunca testar vazamento com chama.</li>" +
"<li>Cheiro de gás: fechar o registro do botijão, abrir portas e janelas, não acionar interruptores, telefone nem chama, sair do ambiente e chamar o fornecedor ou a distribuidora de fora da casa.</li>" +
"<li>Manter livres a ventilação do abrigo e a área à frente; não guardar combustível, material inflamável nem entulho no abrigo.</li>" +
"<li>Fechar o registro geral nas ausências longas. Não pintar nem cobrir o regulador e os registros. Trocar o flexível antes do fim da validade gravada nele.</li>" +
"<li>Qualquer obra que fure parede ou piso por onde a tubulação passa: consultar as pranchas de gás antes; tubo embutido de gás não pode ser furado.</li></ul>";
var Ca = [{ nome: "Recebimento", itens: ["Tubo, conexões, regulador, registros e flexíveis conforme a especificação e com ficha do fabricante"] },
{ nome: "Abrigo", itens: ["Abrigo na posição e no afastamento das pranchas, com ventilação e área livre à frente"] },
{ nome: "Rede", itens: ["Rede de cobre conforme as pranchas, sem emenda embutida fora do previsto", "Registro de corte geral e válvula do ponto instalados e identificados"] },
{ nome: "Ensaio", itens: ["Ensaio de estanqueidade executado e registrado antes do revestimento", "Ensaio repetido antes de pôr o gás em uso, com registro assinado entregue ao proprietário"] },
{ nome: "Liberação", itens: ["Orientação de uso e emergência dada ao proprietário", "Cadastro como executado entregue"] }];
Aa += '<h3 id="' + ya + '-checklist">' + za + ".7 Checklist de inspeção</h3>" + la(wa, "Checklist de inspeção — Gás (GLP)", Ca) + '<div class="libera"><div>Executante</div><div>Fiscalização / responsável técnico</div><div>Data</div></div>';
wa.secao(ya, O("gas"), Aa);
wa.secs[wa.secs.length - 1].sub = [{ id: ya + "-material", titulo: "Materiais" }, { id: ya + "-abrigo", titulo: "Abrigo dos botijões" }, { id: ya + "-execucao", titulo: "Execução da rede, regulador e registros" }, { id: ya + "-ensaio", titulo: "Ensaio de estanqueidade" }, { id: ya + "-uso", titulo: "Uso e cuidados do proprietário" }, { id: ya + "-checklist", titulo: "Checklist de inspeção" }];
}
function ea(va, wa) {
var xa = va.r, ya = i(xa.sistemas), za = "";
function Aa(Qa) { return n(j(Qa).map(function (Ra) { return Ra.dn; }).filter(l)).sort(function (Ra, Sa) { return Ra - Sa; }); }
function Ba(Qa) { return n(j(Qa).map(function (Ra) { return Ra.material; })); }
if (wa === "agua_fria" && ya.agua_fria) {
var Ca = ya.agua_fria, Da = Aa(Ca.trechos);
var Ea = i(xa.entradaResumo).alimentacao || (Ca.alimentacao && Ca.alimentacao.tipo) || "", Fa = { rede_publica: "rede pública", reservatorio: "reservatório" };
za += "<p>Alimentação: <b>" + m(Fa[Ea] || Ea || "conforme o memorial de cálculo") + "</b>. Rede com " + j(Ca.trechos).length + " trecho(s) e " + j(Ca.pontos).length + " ponto(s) de utilização; diâmetros de " + (Da.length ? "DN " + Da[0] + " a DN " + Da[Da.length - 1] : "—") + " (resultado do cálculo).</p>";
} else if (wa === "esgoto" && ya.esgoto) {
var Ga = ya.esgoto, Ha = Aa(Ga.trechos);
za += "<p>Rede de esgoto primário e secundário com " + j(Ga.trechos).length + " trecho(s) e " + j(Ga.pontos).length + " ponto(s) de contribuição; diâmetros de " + (Ha.length ? "DN " + Ha[0] + " a DN " + Ha[Ha.length - 1] : "—") + "; ventilação conforme o memorial de cálculo. Esgoto e águas pluviais em redes separadas.</p>";
} else if (wa === "gas" && ya.gas) {
var Ia = i(ya.gas.projetoGas), Ja = i(Ia.abrigo), Ka = i(Ia.rede), La = i(ya.gas.fluido), Ma = j(Ia.consumidores), Na = Aa(ya.gas.trechos);
za += "<p>Gás <b>GLP</b> em botijões P13 (2 botijões, um em uso e um reserva) no abrigo ao ar livre" + (Ja.parede ? ", fora da projeção da edificação" : "") + ". Rede de <b>tubo de cobre classe " + m(ya.gas.serie || "A") + "</b> embutida (parede e piso), " + (Na.length ? "DN " + Na[0] + (Na.length > 1 ? " a DN " + Na[Na.length - 1] : "") + ", " : "") + (l(Ka.comprimento_m) ? v(Ka.comprimento_m, t) + " m de percurso, " : "") + (l(La.pressao_kPa) ? "pressão " + v(La.pressao_kPa, t) + " kPa na saída do regulador, " : "") + "atendendo " + (Ma.length ? m(o(Ma.map(function (Qa) { return k(Qa.aparelho).replace(/_/g, " "); }))) : "o ponto de consumo") + ".</p>";
} else if (wa === "agua_quente" && ya.agua_quente) {
za += "<p>Rede de água quente com " + j(ya.agua_quente.trechos).length + " trecho(s). Material e aquecimento conforme o memorial de cálculo e as pranchas.</p>";
} else if (wa === "pluvial" && ya.pluvial) {
za += "<p>Captação e condução das águas pluviais com " + j(ya.pluvial.trechos).length + " condutor(es) calculado(s).</p>";
} else if (wa === "incendio" && ya.incendio) {
var Oa = i(ya.incendio.enquadramento);
za += "<p>Medidas de segurança contra incêndio do enquadramento " + m(Oa.divisao || "—") + " (área " + v(Oa.area_m2, 0) + " m², altura " + v(Oa.altura_m, t) + " m), conforme o memorial de cálculo.</p>";
} else if (/^tratamento/.test(wa) && ya.tratamento) {
za += "<p>Unidades de tratamento: " + m(o(j(ya.tratamento.unidades).map(function (Qa) { return Qa.nome || Qa.tipo; }))) + ".</p>";
} else if (wa === "climatizacao" && va.k) {
var Pa = j(va.k.ambientes).filter(function (Qa) { return Qa.climatizar !== false; });
za += "<p>Climatização de " + Pa.length + " ambiente(s), com o equipamento escolhido pelo cálculo de carga térmica (ver o memorial de cálculo).</p>";
}
return za || "<p>Sistema conforme o memorial de cálculo e as pranchas.</p>";
}
function fa(va) {
var wa = j(va.coeficientes).filter(function (ya) { return /press|Di\b|vaz|DN m/i.test(ya.rotulo); });
var xa = [];
if (va.material) xa.push("material " + m(va.material));
if (l(va.dn)) xa.push("DN " + m(va.dn));
wa.forEach(function (ya) { xa.push(m(ya.rotulo) + ": " + (ya.pendente ? '<span class="pend">' + m(ya.texto) + "</span>" : m(ya.texto) + (ya.fonte ? ' <span class="fonte">(' + m(ya.fonte) + ")</span>" : ""))); });
return xa.length ? xa.join("<br>") : "conforme a norma do produto";
}
function ga(va, wa, xa) {
j(va.extras).filter(function (ya) { return ya.doc === xa; }).forEach(function (ya) {
var za = c(ya.paragrafos).map(function (Aa) { return "<p>" + m(Aa) + "</p>"; }).join("");
wa.secao((xa === "manual" ? "man-x-" : "dsc-x-") + p(ya.id), k(ya.titulo), za);
});
}
function ha(va) {
var wa = new D(va, "MEMORIAL DESCRITIVO", "Especificação de materiais e desempenho", P(va));
wa.secao("dsc-objeto", "Objeto e documentos do projeto",
"<p>Este memorial descreve os sistemas de instalações da obra <b>" + H(va.ob.nome, "OBRA") + "</b> e especifica, por desempenho, os materiais e as peças a fornecer e instalar. Os diâmetros, as vazões e as verificações estão no memorial de cálculo; o traçado, nas pranchas; a execução e os testes, no manual de execução e uso.</p>" +
wa.tab("Documentos do projeto", ["Documento", "Conteúdo"], [
F([E("Memorial de cálculo " + m(va.num || "MC-HID") + " " + m(va.rev)), E("Dimensionamento, verificações, decisões automáticas e pendências")]),
F([E("Pranchas (" + va.pranchas.length + " folha(s))"), E(va.pranchas.length ? va.pranchas.map(function (za) { return m(za.numero) + " — " + m(za.titulo); }).join("<br>") : '<span class="pend">pranchas não geradas nesta emissão</span>')]),
F([E("Manual de execução e uso"), E("Sequência, material, ferramentas, testes, checklists, uso e manutenção")])
], { classe: "compacta" }));
wa.secao("dsc-criterio", "Critério de especificação",
"<p>Os produtos são especificados <b>por desempenho</b>: para cada componente, o requisito exigido (material, diâmetro, pressão de serviço e demais características que o cálculo usou), a norma do produto e um produto de referência com o código do fabricante. Pode ser empregado produto de outro fabricante, desde que o fornecedor declare atender à mesma norma e ao mesmo desempenho; a troca é registrada e aprovada pelo responsável técnico antes da compra.</p>" +
"<p>Os coeficientes que o cálculo usou para cada peça estão no memorial de cálculo, com a fonte. A ficha técnica do produto de referência está ligada em cada linha das tabelas.</p>");
va.sis.forEach(function (za, Aa) {
var Ba = W(va, Q(va, za));
var Ca = "<h3>@@N@@.1 Descrição</h3>" + ea(va, za) + "<h3>@@N@@.2 Especificação por desempenho</h3>";
if (Ba.length) Ca += wa.tab("Especificação por desempenho — " + m(O(za)), ["Peça", "Componente", "Requisito de desempenho", "Norma do produto", "Referência (código)", "Ficha técnica"],
Ba.map(function (Ea) {
if (!Ea.norma) X(wa, Ea);
return F([E(U(va, Ea), "ico"), E("<b>" + m(Ea.descricao) + "</b><br><span class=\"nota\">" + V(Ea) + "</span>"), E(fa(Ea)), E(Ea.norma ? m(Ea.norma) : '<span class="pend">não consta no catálogo</span>'),
E(c(Ea.fabricante).length ? c(Ea.fabricante).map(m).join("<br>") : "—"), E(T(va, wa, Ea, "descritivo: " + k(Ea.descricao)) || "—")]);
}), { classe: "compacta" });
else if (za === "climatizacao" && va.k) {
var Da = j(va.k.ambientes).filter(function (Ea) { return Ea.escolha && Ea.escolha.equipamento; });
Ca += wa.tab("Equipamentos de climatização", ["Ambiente", "Tipo", "Capacidade exigida", "Referência (evaporadora / condensadora)"],
Da.map(function (Ea) { var Fa = Ea.escolha, Ga = Fa.equipamento; return F([E(m(Ea.nome)), E(m(Fa.tipo)), E(v(i(Ea.carga).requerida_BTUh, 0) + " BTU/h (carga térmica requerida); capacidade nominal de referência " + v(Ga.capacidade_BTUh, 0) + " BTU/h"), E(m(Ga.fabricante) + " " + m(Ga.evaporadora) + " / " + m(Ga.condensadora))]); }),
{ classe: "compacta", vazio: "Nenhum equipamento escolhido pelo cálculo (ver pendências no memorial de cálculo)." });
} else Ca += '<p class="nota">O modelo não trouxe peças deste sistema na lista de material.</p>';
if (za === "gas") Ca += ba(va, wa);
wa.secao("dsc-sis-" + p(za), O(za), Ca, { segue: Aa > 0 });
});
ga(va, wa, "descritivo");
var xa = R(va);
wa.secao("dsc-aparelhos", "Louças, metais e equipamentos", xa.length ? "<p>Aparelhos sanitários, metais e equipamentos do modelo, com o produto de referência do tipo escolhido.</p>" + Y(va, wa, xa, "Louças, metais e equipamentos", "descritivo: aparelhos") : "<p>O modelo não tem louças, metais nem equipamentos com ficha.</p>");
wa.secao("dsc-material", "Lista completa de material", (va.pecas.length ? Y(va, wa, va.pecas, "Lista de material do modelo", "descritivo: lista de material") : '<p><span class="pend">Lista de material não informada</span> (o modelo não trouxe o quantitativo).</p>') + (!va.montagem.length ? "" : wa.tab("Materiais de montagem e ferramentas", ["Item", { t: "Qtd.", c: "n" }, "Preço"], va.montagem.map(function (za) { return F([E(m(za.descricao)), E(m(String(za.quantidade).replace(".", ",") + " " + za.unidade), "n"), E(m(za.incluso))]); }), { classe: "compacta" })));
if (!va.pecas.length) wa.pendencia("Lista de material", "o modelo não trouxe o quantitativo de peças");
wa.secaoPendencias("dsc-pendencias");
wa.secaoTermo("dsc-termo", "O responsável técnico declara que as especificações acima correspondem ao projeto. Produto equivalente só substitui o de referência com a declaração do fornecedor de atendimento à mesma norma e ao mesmo desempenho, aprovada antes da compra.");
var ya = wa.html();
ya.nome = "memorial-descritivo-" + p(va.obraNome) + "-" + va.rev;
return ya;
}
var ia = { lavatorio: "lavatório", bacia_caixa_acoplada: "bacia com caixa acoplada", bacia_valvula: "bacia com válvula", pia_cozinha: "pia de cozinha", tanque: "tanque", chuveiro: "chuveiro", maquina_lavar_roupa: "máquina de lavar roupa", mictorio: "mictório" };
function ja(va) {
var wa = j(va.r.decisoesAutomaticas), xa = [];
wa.forEach(function (Ga) {
var Ha = /^Ambiente\s+(\S+)\s*\(([^)]*)\)/.exec(k(Ga.elemento));
if (Ha) xa.push({ id: Ha[1], nome: "Ambiente " + Ha[1], aparelhos: Ha[2].split(/\s*,\s*/).filter(Boolean), decisoes: j(Ga.decisoes).map(function (Ia) { return k(Ia.texto); }), pendencias: j(Ga.pendencias).map(function (Ia) { return k(Ia.motivo || Ia.chave); }) });
});
var ya = {}, za = {};
xa = xa.filter(function (Ga) {
var Ha = Ga.aparelhos.filter(function (Ja) { return !ya[Ja]; });
Ga.aparelhos.forEach(function (Ja) { if (!ya[Ja]) { ya[Ja] = 1; za[Ja] = Ga; } });
if (!Ha.length) {
var Ia = za[Ga.aparelhos[0]]; if (Ia) { Ga.decisoes.forEach(function (Ja) { if (Ia.decisoes.indexOf(Ja) < 0) Ia.decisoes.push(Ja); }); Ga.pendencias.forEach(function (Ja) { if (Ia.pendencias.indexOf(Ja) < 0) Ia.pendencias.push(Ja); }); }
return false;
}
Ga.aparelhos = Ha;
return true;
});
var Aa = d();
xa.forEach(function (Ga) {
Ga.decisoes = Ga.decisoes.map(function (Ha) { return Aa.decisaoCliente ? Aa.decisaoCliente(Ha) : Ha; }).filter(Boolean);
Ga.pendencias = Ga.pendencias.map(function (Ha) { return Aa.decisaoCliente ? Aa.decisaoCliente(Ha) : Ha; }).filter(Boolean);
});
var Ba = {}; wa.forEach(function (Ga) { var Ha = /^Kit de (\S+)\s+—\s+(.*)$/.exec(k(Ga.elemento)); if (Ha) Ba[Ha[1]] = { nome: Ha[2], decisoes: j(Ga.decisoes).map(function (Ia) { return k(Ia.texto); }), pendencias: j(Ga.pendencias).map(function (Ia) { return k(Ia.motivo || Ia.chave); }) }; });
var Ca = i(i(va.r.sistemas).agua_fria), Da = i(i(va.r.sistemas).esgoto), Ea = {};
j(Ca.pontos).forEach(function (Ga) { if (Ga.famInst) { Ea[Ga.famInst] = Ea[Ga.famInst] || { id: Ga.famInst, aparelho: Ga.aparelho }; Ea[Ga.famInst].af = Ga; } });
j(Da.pontos).forEach(function (Ga) { if (Ga.famInst) { Ea[Ga.famInst] = Ea[Ga.famInst] || { id: Ga.famInst, aparelho: Ga.aparelho }; Ea[Ga.famInst].es = Ga; } });
if (!xa.length) {
var Fa = Object.keys(Ea);
if (Fa.length) xa.push({ id: "aparelhos", nome: "Aparelhos do modelo", aparelhos: Fa, decisoes: [], pendencias: [], semAmbiente: true });
}
xa.forEach(function (Ga, Ha) {
Ga.itens = Ga.aparelhos.map(function (Na) { var Oa = Ea[Na] || Ea[String(Na).replace(/-vd$/, "")] || { id: Na }; return { id: Na, aparelho: Oa.aparelho || "", af: Oa.af || Ea[Na + "-vd"] && Ea[Na + "-vd"].af || null, es: Oa.es || null, kit: Ba[Na] || null }; });
if (!Ga.itens.some(function (Na) { return /bacia/.test(k(Na.aparelho)); })) Ga.decisoes = Ga.decisoes.map(function (Na) { return Na.replace(/,\s*[\d.,]+\s*m da saída da bacia(?=\s*\()/g, ""); });
if (!Ga.semAmbiente) {
var Ia = n(Ga.itens.map(function (Na) { return Na.kit ? Na.kit.nome.split(" (")[0].split(" com ")[0].split(" / ")[0].toLowerCase() : (ia[Na.aparelho] || k(Na.aparelho).replace(/_/g, " ")); }).filter(Boolean));
var Ja = va.nomesAmb || {}, Ka = String(Ga.id), La = Ja[Ka] != null ? Ka : (Ja[Ka.replace(/^amb/, "")] != null ? Ka.replace(/^amb/, "") : Object.keys(Ja).filter(function (Na) { return Ka.indexOf(Na) >= 0; }).sort(function (Na, Oa) { return Oa.length - Na.length; })[0]);
var Ma = k(La != null ? Ja[La] : "").trim();
Ga.nome = (Ma || "Ambiente " + (Ha + 1)) + (Ia.length ? " — " + o(Ia) : "");
}
});
return xa;
}
function ka(va, wa, xa, ya) {
var za = S(va, xa);
if (!za.length) return "";
za.forEach(function (Aa) { var Ba = "pr-" + p(Aa.id); wa.voltas = wa.voltas || {}; (wa.voltas[Ba] = wa.voltas[Ba] || []).push(ya); });
return '<p class="links-pr">Pranchas deste item: ' + za.map(function (Aa) { return wa.L.int("pr-" + p(Aa.id), m(Aa.numero || Aa.id) + " — " + m(Aa.titulo)); }).join(" · ") + "</p>";
}
function la(va, wa, xa) {
var ya = [];
xa.forEach(function (za) {
za.itens.forEach(function (Aa, Ba) {
ya.push(F([E(Ba === 0 ? "<b>" + m(za.nome) + "</b>" : ""), E(m(String(Aa).replace(/^☐\s*/, ""))), E("☐ Sim&nbsp; ☐ Não", "caixa-sel"), E("", "ass"), E("", "dt")]));
});
});
return va.tab(wa, ["Etapa", "Item verificado", "Conforme", "Responsável (nome e assinatura)", "Data"], ya, { classe: "chk compacta" });
}
function ma(va) { var wa = k(va); var xa = wa.search(/[.;:](\s|$)/); return (xa > 0 && xa < 170 ? wa.slice(0, xa) : wa.slice(0, 170)).replace(/\s+$/, ""); }
function na(va, wa) {
var xa = va.itens.length, ya = xa ? va.itens.slice(0, 4).join("; ") + (xa > 4 ? " e mais " + (xa - 4) : "") : "";
return !ya ? "" : wa ? '<p class="nota">Nesta obra: ' + m(ya) + ".</p>" : ' <span class="nota">(nesta obra: ' + m(ya) + ")</span>";
}
function oa(va, wa) {
var xa = va.slice(1), ya = xa.every(function (za) { return za === xa[0]; });
if (!wa) return m(va[0]) + ": " + xa.map(m).join(", ");
return m(va[0]) + ": " + (ya ? m(xa[0]) + " a " + wa.slice(1).map(m).join(" e a ") : xa.map(function (za, Aa) { return m(za) + " a " + m(wa[Aa + 1]); }).join(", "));
}
function pa(va, wa) {
var xa = b("HidProps", "./hidprops.js"), ya = {}, za = "";
var Aa = va.pecas.filter(function (Ba) { var Ca = /^tb\.([a-z_]+)\.(\d+)/.exec(k(Ba.ficha)); if (!Ca || ya[Ca[1]]) return false; ya[Ca[1]] = Ca[2]; return true; });
if (!Aa.length) return "";
if (!xa) { wa.pendencia("Propriedades dos materiais instalados", "o módulo js/hidprops.js não carregou: gere o manual de novo com a internet ligada"); return ""; }
Object.keys(ya).forEach(function (Ba) {
var Ca = xa.de({ classe: "tubo", ficha: va.PC ? va.PC.ficha("tb." + Ba + "." + ya[Ba]) : null, obj: { material: Ba, dn: Number(ya[Ba]) } }), Da = [], Ea = Aa.filter(function (Ga) { return Ga.ficha.indexOf("tb." + Ba + ".") === 0; })[0].material;
c(Ca && Ca.grupos).forEach(function (Ga) {
if (Ga.id === "pc") return;
Ga.itens.forEach(function (Ha) {
if (/^(Cor no modelo|Visibilidade)$/.test(Ha.rotulo)) return;
var Ia = Ha.tabela ? Ha.tabela.map(function (Ja) { return oa(Ja, Ha.cab); }).join("<br>") : m(Ha.texto);
Da.push(F([E(m(Ha.rotulo)), E("<b>" + Ia + "</b>" + (Ha.obs ? '<br><span class="nota">' + m(Ha.obs) + "</span>" : "")), E(c(Ha.refs).filter(function (Ja) { return Ja && Ja[0]; }).map(function (Ja) { return (Ja[2] ? wa.L.ext(Ja[2], Ja[0], "propriedade: " + Ea) : m(Ja[0])) + (Ja[1] ? ", " + m(Ja[1]).replace(/ /g, "&nbsp;") : ""); }).join("<br>") || "—")]));
});
});
if (Da.length) za += wa.tab("Propriedades — " + m(Ea), ["Propriedade", "Valor", "Fonte"], Da, { classe: "compacta" });
var Fa = c(Ca && Ca.faltam).filter(function (Ga) { return !/^(Peso|Custo|Montagem|Uso)/.test(Ga.rotulo); });
if (Fa.length) za += '<p class="nota">Ainda sem fonte: ' + Fa.map(function (Ga) { return m(Ga.rotulo.toLowerCase()) + " (" + m(Ga.motivo) + ")"; }).join("; ") + ".</p>";
});
return za ? "<h3>@@N@@.1 Materiais dos tubos e das conexões</h3><p>Valores do fabricante ou da norma do produto, com a página. Servem para escolher produto de limpeza e tinta, conferir a temperatura da água e comprar peça de reposição do mesmo material.</p>" + za : "";
}
function qa(va, wa) {
var xa = b("HidPeso", "./hidpeso.js"), ya = va.peso;
if (!ya || !xa || !ya.total || !ya.total.n) return "";
var za = xa.linhas(ya), Aa = "<h3>@@N@@.2 Peso das instalações</h3><p>As instalações pesam <b>" + xa.peso(ya.total.vazio + ya.total.agua) + "</b> cheias de água e " + xa.peso(ya.total.vazio) + " vazias. " +
(ya.faltam.length ? "O peso real é maior: " + (ya.total.n - ya.total.comPeso) + " de " + ya.total.n + " peças estão sem peso no catálogo e ficaram fora da soma." : "Todas as " + ya.total.n + " peças estão na soma.") + "</p>";
function Ba(Ca, Da, Ea) { return wa.tab(Ca, [Ea, { t: "Tubo", c: "n" }, { t: "Vazio", c: "n" }, { t: "Cheio de água", c: "n" }], za.filter(function (Fa) { return Fa[0] === Da; }).map(function (Fa) { return F([E(m(Fa[1])), E(Fa[2] ? v(Fa[2], 1) + " m" : "—", "n"), E(Fa[4] > 0 ? xa.peso(Fa[3]) : "sem dado", "n"), E(Fa[4] > 0 ? xa.peso(Fa[4]) : "sem dado", "n")]); }), { classe: "compacta" }); }
Aa += Ba("Peso por pavimento que segura", "Pavimento", "Pavimento") + Ba("Peso por sistema", "Sistema", "Sistema");
if (ya.reservatorios.length) Aa += wa.tab("Reservatórios cheios (carga concentrada)", ["Reservatório", "Pavimento", { t: "Vazio", c: "n" }, { t: "Cheio de água", c: "n" }, { t: "Na base", c: "n" }],
ya.reservatorios.map(function (Ca) { var Da = Ca.agua + (Ca.vazio || 0); return F([E(m(Ca.nome)), E(m(Ca.nivel)), E(Ca.vazio == null ? "sem dado" : xa.peso(Ca.vazio), "n"), E(xa.peso(Da), "n"), E(Ca.base_m2 ? v(Da / Ca.base_m2, 0) + " kg/m² (" + v(Ca.kNm2, 2) + " kN/m²)" : "sem dado", "n")]); }), { classe: "compacta" });
return Aa + '<p class="nota">' + xa.AVISOS.map(m).join(" ") + "</p>";
}
function ra(va) {
var wa = va.HM, xa = new D(va, "MANUAL DE EXECUÇÃO E USO", "Manual de execução e uso", P(va));
if (!wa || !wa.partes) return { ok: false, motivo: "o módulo do manual (js/hidmanual.js) não carregou", html: "" };
var ya = wa.partes(va.r, { clima: !!va.k, materiais: va.op.materiaisProjeto, pecas: va.pecas });
if (ya.semPecas) xa.pendencia("Instruções de montagem e de uso por peça", "o módulo js/hidmanualpecas.js não carregou: gere o manual de novo com a internet ligada");
var za = xa.L.reg;
var Aa = "<p>Este manual orienta a execução, os testes, a inspeção e o uso das instalações da obra <b>" + H(va.ob.nome, "OBRA") + "</b>. Cada instrução traz a fonte (documento e página). Instrução de fabricante vale para o produto dele e não substitui a norma; o que o acervo não cobre aparece como <span class=\"pend\">PENDENTE</span>, com o motivo, e não foi escrito de memória.</p>" +
"<p>Os textos sublinhados são links: os internos levam à prancha, ao checklist ou ao item citado (e voltam); os externos abrem a ficha técnica do fabricante, a página da norma no catálogo da ABNT ou o vídeo oficial de instalação, conferidos em " + m((za && za.conferidoEm) || "—") + ".</p>";
if (va.sit.tipo === "emitido") Aa += G("<b>Situação do cálculo: " + va.sit.txt.replace(/<[^>]+>/g, "") + "</b> Este manual traz procedimentos de execução e de uso; os itens a confirmar, cada um com a premissa adotada, estão no quadro do memorial de cálculo e devem ser conferidos pelo responsável técnico antes da execução do item correspondente.", "alerta");
else if (!va.sit.ok) Aa += G("<b>Situação do cálculo: " + va.sit.txt.replace(/<[^>]+>/g, "") + "</b> Este manual traz procedimentos de execução e de uso; <b>não afirma conformidade</b> do projeto. Os itens não verificados estão no memorial de cálculo.", "alerta");
if (va.portal) Aa += "<p>Portal da obra (pranchas, modelo 3D e documentos atualizados): " + xa.L.portal(va.portal) + ".</p>";
xa.secao("man-apresentacao", "Apresentação e como usar este manual", Aa);
ya.sistemas.forEach(function (Na) {
var Oa = Na.chave, Pa = "man-" + p(Oa), Qa = "", Ra = "@@N@@";
Qa += ka(va, xa, Oa, { id: Pa + "-montagem", titulo: Na.nome + " — sequência de execução" });
Qa += '<h3 id="' + Pa + '-montagem">' + Ra + ".1 Sequência de execução</h3>" + Z(xa, Na.secoes.filter(function (_a) { return _a.id === "montagem"; })[0].itens);
var Sa = Q(va, Oa);
Qa += '<h3 id="' + Pa + '-material">' + Ra + ".2 Material</h3>" + (Sa.length ? Y(va, xa, Sa, "Material — " + m(Na.nome), "manual: material de " + Na.nome) : (Oa === "climatizacao" && va.k ? "<p>Equipamentos e linhas conforme o memorial descritivo.</p>" : '<p class="nota">O modelo não trouxe peças deste sistema na lista de material.</p>'));
Qa += '<h3 id="' + Pa + '-ferramentas">' + Ra + ".3 Ferramentas e insumos</h3>" + Z(xa, Na.ferramentas);
Qa += '<h3 id="' + Pa + '-cuidados">' + Ra + ".4 Cuidados por material e por peça</h3>" + (Na.materiais.length ? Na.materiais.map(function (_a) { return "<p><b>" + m(_a.nome) + "</b></p>" + Z(xa, _a.itens); }).join("") : '<p class="nota">Sem material definido.</p>');
Na.pecas.forEach(function (_a) { if (_a.igualA || _a.montagem.length) Qa += "<p><b>" + m(_a.nome) + "</b>" + na(_a) + (_a.igualA ? ": montar como a peça “" + m(_a.igualA) + "”, acima." : "") + "</p>" + (_a.igualA ? "" : Z(xa, _a.montagem)); });
var Ta = Na.secoes.filter(function (_a) { return _a.id === "teste"; })[0].itens;
Qa += '<h3 id="' + Pa + '-testes">' + Ra + ".5 Testes</h3>" + Z(xa, Ta);
var Ua = Na.secoes.filter(function (_a) { return _a.id === "limpeza"; })[0].itens;
if (Ua.length) Qa += '<h3 id="' + Pa + '-limpeza">' + Ra + ".6 Limpeza e desinfecção</h3>" + Z(xa, Ua);
var Va = za && za.normasDoSistema ? za.normasDoSistema(Oa) : [];
if (Va.length) Qa += '<p class="nota">Normas deste sistema (edição vigente conferida na ficha da ABNT; no catálogo, buscar pelo número): ' + Va.map(function (_a) { return _(xa, _a); }).join(" · ") + "</p>";
var Wa = za && za.videos ? za.videos(Oa) : [];
if (Wa.length) Qa += '<p class="nota">Vídeos oficiais de instalação: ' + Wa.map(function (_a) { return xa.L.ext(_a.url, _a.fabricante + " — " + _a.titulo, "vídeo oficial (" + O(Oa) + ")"); }).join(" · ") + "</p>";
var Xa = [{ nome: "Recebimento", itens: ["Material conforme a especificação (material, DN, classe e norma do produto)", "Armazenamento conforme a sequência de execução (item " + Ra + ".1)"] }];
var Ya = Na.secoes.filter(function (_a) { return _a.id === "montagem"; })[0].itens.filter(function (_a) { return !_a.pend; });
if (Ya.length) Xa.push({ nome: "Execução", itens: Ya.map(function (_a) { return ma(_a.texto); }) });
var Za = Ta.filter(function (_a) { return !_a.pend; });
if (Za.length) Xa.push({ nome: "Testes", itens: Za.map(function (_a) { return ma(_a.texto); }) });
Xa.push({ nome: "Liberação", itens: ["Pendências da etapa resolvidas ou registradas", "Registro fotográfico e formulário de teste arquivados"] });
Qa += '<h3 id="' + Pa + '-checklist">' + Ra + ".7 Checklist de inspeção</h3>" + la(xa, "Checklist de inspeção — " + m(Na.nome), Xa) +
'<div class="libera"><div>Executante</div><div>Fiscalização / responsável técnico</div><div>Data</div></div>';
xa.secao("man-sis-" + p(Oa), Na.nome, Qa);
xa.secs[xa.secs.length - 1].sub = [{ id: Pa + "-montagem", titulo: "Sequência de execução" }, { id: Pa + "-material", titulo: "Material" }, { id: Pa + "-ferramentas", titulo: "Ferramentas e insumos" }, { id: Pa + "-cuidados", titulo: "Cuidados por material e por peça" }, { id: Pa + "-testes", titulo: "Testes" }, { id: Pa + "-checklist", titulo: "Checklist de inspeção" }];
});
if (i(i(va.r.sistemas).gas).trechos) da(va, xa);
ga(va, xa, "manual");
var Ba = ja(va), Ca = "";
if (Ba.length) {
Ca += "<p>Para cada ambiente: os aparelhos, os pontos de água e de esgoto que o cálculo definiu e o checklist de entrega. As decisões automáticas (alturas dos pontos, caixa sifonada, ventilação, esperas) trazem a fonte no memorial de cálculo.</p>";
Ba.forEach(function (Na, Oa) {
var Pa = "amb-" + p(Na.id);
Ca += '<h3 id="' + Pa + '">@@N@@.' + (Oa + 1) + " " + m(Na.nome) + "</h3>" + ka(va, xa, "ambiente", { id: Pa, titulo: Na.nome });
Ca += xa.tab("Aparelhos e pontos — " + m(Na.nome), ["Aparelho", "Água fria (ponto)", "Esgoto (ponto)", "Kit e decisões"],
Na.itens.map(function (Qa) {
var Ra = Qa.af, Sa = Qa.es;
return F([E("<b>" + m(Qa.id) + "</b>" + (Qa.aparelho ? "<br><span class=\"nota\">" + m(Qa.aparelho) + "</span>" : "")),
E(Ra ? (l(Ra.cota) ? "cota " + v(Ra.cota, t) + " m" : "") + (l(Ra.vazao_ls) ? (l(Ra.cota) ? "<br>" : "") + "vazão " + v(Ra.vazao_ls, t) + " L/s" : "") || "—" : "—"),
E(Sa ? (l(Sa.uhc) ? "UHC " + v(Sa.uhc, 0) : "") + (l(Sa.dnMin) ? " · DN mín. " + v(Sa.dnMin, 0) : "") || "—" : "—"),
E(Qa.kit ? m(Qa.kit.nome) + (Qa.kit.pendencias.length ? '<br><span class="pend">' + Qa.kit.pendencias.length + " pendência(s)</span>" : "") : "—")]);
}), { classe: "compacta" });
if (Na.decisoes.length) Ca += "<p><b>Decisões do ambiente:</b></p><ul>" + Na.decisoes.map(function (Qa) { return "<li>" + m(Qa) + "</li>"; }).join("") + "</ul>";
Na.pendencias.forEach(function (Qa) { xa.pendencia(Na.nome + ": " + Qa, "decisão automática sem fonte (ver o memorial de cálculo)"); });
Ca += la(xa, "Checklist de entrega — " + m(Na.nome), [{ nome: "Pontos", itens: ["Pontos de água e de esgoto na posição e na altura das pranchas", "Caixa sifonada, ralos e ventilação conforme as pranchas"] },
{ nome: "Testes", itens: ["Estanqueidade da água fria do ambiente executada antes do revestimento (seção de testes da água fria)", "Ensaio do esgoto do ambiente executado (seção de testes do esgoto)"] },
{ nome: "Aparelhos", itens: ["Aparelhos fixados, vedados e funcionando", "Sifões e fechos hídricos cheios na entrega"] }]) + '<div class="libera"><div>Executante</div><div>Fiscalização / responsável técnico</div><div>Data</div></div>';
});
xa.secao("man-ambientes", "Execução por ambiente", Ca);
xa.secs[xa.secs.length - 1].sub = Ba.map(function (Na) { return { id: "amb-" + p(Na.id), titulo: Na.nome }; });
}
var Da = "";
if (va.pranchas.length) {
Da += "<p>As pranchas estão no arquivo <b>" + m(va.arqPranchas) + "</b>, que acompanha este manual na mesma pasta. Cada folha abaixo abre o PDF na página dela e lista os itens deste manual que remetem a ela.</p>";
Da += xa.tab("Pranchas e detalhes", ["Folha", "Conteúdo", "Abrir", "Itens deste manual que remetem a esta folha"],
va.pranchas.map(function (Na, Oa) {
var Pa = "pr-" + p(Na.id), Qa = (xa.voltas || {})[Pa] || [];
xa.L.alvo(Pa);
return F([E("<b>" + m(Na.numero || Na.id) + "</b>"), E(m(Na.titulo)), E(xa.L.arquivo(va.arqPranchas, Oa + 1, "abrir a folha")), E(Qa.length ? Qa.map(function (Ra) { return xa.L.int(Ra.id, m(Ra.titulo)); }).join("<br>") : "—")], "", Pa);
}), { classe: "compacta" });
} else { Da += '<p><span class="pend">Pranchas não geradas nesta emissão.</span> Gere as pranchas para os links da execução apontarem para as folhas.</p>'; xa.pendencia("Pranchas do projeto", "as pranchas não foram geradas junto com este manual"); }
xa.secao("man-pranchas", "Pranchas e detalhes", Da);
var Ea = pa(va, xa), Fa = qa(va, xa);
if (Ea || Fa) xa.secao("man-materiais", "Propriedades e peso do que foi instalado", Ea + Fa);
var Ga = "<p>Instruções ao proprietário e ao usuário, por sistema. Registre cada manutenção no quadro do fim desta seção; a gestão da manutenção da edificação segue a " + _(xa, "ABNT NBR 5674") + " e o conteúdo deste manual, a " + _(xa, "ABNT NBR 14037") + ".</p>";
ya.sistemas.forEach(function (Na, Oa) {
var Pa = Na.secoes.filter(function (Sa) { return Sa.id === "uso"; })[0].itens, Qa = Na.secoes.filter(function (Sa) { return Sa.id === "manutencao"; })[0].itens, Ra = Na.secoes.filter(function (Sa) { return Sa.id === "limpeza"; })[0].itens;
Ga += '<h3 id="uso-' + p(Na.chave) + '">@@N@@.' + (Oa + 1) + " " + m(Na.nome) + "</h3>";
if (Pa.length) Ga += "<h4>Uso correto</h4>" + Z(xa, Pa);
Na.materiais.forEach(function (Sa) { if (Sa.uso.length) Ga += "<h4>" + m(Sa.nome) + "</h4>" + Z(xa, Sa.uso); });
Na.pecas.forEach(function (Sa) { if (Sa.uso.length) Ga += "<h4>" + m(Sa.nome) + "</h4>" + na(Sa, true) + Z(xa, Sa.uso); });
if (Na.proprietario.length) Ga += "<h4>Limpeza das caixas e o que não descartar</h4>" + Z(xa, Na.proprietario);
if (Qa.length) Ga += "<h4>Manutenção e periodicidade</h4>" + Z(xa, Qa);
if (Ra.length && !Qa.length) Ga += "<h4>Limpeza</h4>" + Z(xa, Ra);
});
var Ha = []; for (var Ia = 0; Ia < 8; Ia++) Ha.push(F([E(""), E(""), E(""), E(""), E("")]));
Ga += '<h3 id="uso-registro">Registro de manutenção</h3>' + xa.tab("Registro de manutenção", ["Data", "Sistema e serviço executado", "Empresa / profissional", "Próxima data", "Assinatura"], Ha, { classe: "chk" });
xa.secao("man-uso", "Uso e manutenção — proprietário", Ga);
var Ja = za && za.legal ? za.legal("cc618") : null;
xa.secao("man-garantia", "Garantia e responsabilidades",
"<p><b>Solidez e segurança.</b> Nos contratos de empreitada de edifícios ou outras construções consideráveis, o empreiteiro de materiais e execução responde, durante o prazo irredutível de cinco anos, pela solidez e segurança do trabalho, em razão dos materiais e do solo (" + (Ja ? xa.L.ext(Ja.url, "Código Civil, Lei 10.406/2002, art. 618", "garantia — Código Civil") : "Código Civil, Lei 10.406/2002, art. 618") + ").</p>" +
"<p><b>Componentes.</b> Tubos, conexões, louças, metais e equipamentos têm o prazo e as condições do termo de garantia do fabricante, entregue com o produto; os prazos recomendados por sistema estão na " + _(xa, "ABNT NBR 17170") + ". A garantia do fabricante pode ser perdida sem a manutenção prevista no manual dele (ver a seção de uso e manutenção).</p>" +
xa.tab("Responsabilidades", ["Parte", "Responsabilidade"], [
F([E("<b>Projetista</b>"), E("O projeto e o cálculo, nos termos da ART, com as pendências declaradas no memorial de cálculo.")]),
F([E("<b>Construtor / instalador</b>"), E("Executar conforme as pranchas e este manual, fazer e registrar os testes, preencher os checklists e entregar o cadastro como executado (as built).")]),
F([E("<b>Proprietário / usuário</b>"), E("Usar e manter conforme este manual e os manuais dos fabricantes e registrar as manutenções no quadro deste manual.")])
], { classe: "compacta" }));
var Ka = {};
ya.sistemas.forEach(function (Na) { Na.secoes.concat([{ itens: Na.ferramentas }, { itens: Na.proprietario }]).concat(Na.materiais, Na.materiais.map(function (Oa) { return { itens: Oa.uso }; }), Na.pecas.map(function (Oa) { return { itens: Oa.montagem.concat(Oa.uso) }; })).forEach(function (Oa) { c(Oa.itens).forEach(function (Pa) { c(Pa.fontes).forEach(function (Qa) { Ka[Qa.id] = Qa; }); }); }); });
var La = Object.keys(Ka).map(function (Na) { var Oa = Ka[Na]; return F([E(m(Oa.doc)), E(m(Oa.tipo)), E(Oa.url ? xa.L.ext(Oa.url, "abrir o documento", "fonte: " + Oa.doc) : "—")]); });
xa.secao("man-fontes", "Fontes e links", xa.tab("Fontes das instruções", ["Documento", "Tipo", "Link"], La, { classe: "compacta", vazio: "Nenhuma fonte citada." }) +
(za && za.conferidoEm ? '<p class="nota">Links externos conferidos (resposta do servidor) em ' + m(za.conferidoEm) + ". Link que não respondeu foi retirado e consta nas pendências.</p>" : ""));
xa.secaoPendencias("man-pendencias");
xa.secaoTermo("man-termo", "O responsável técnico declara que este manual corresponde ao projeto e às fontes indicadas. Os itens pendentes não estão cobertos por esta declaração.");
var Ma = xa.html();
Ma.nome = "manual-execucao-e-uso-" + p(va.obraNome) + "-" + va.rev;
Ma.ambientes = Ba.length;
return Ma;
}
function sa(va) {
var wa = k(va), xa = {}, ya, za = /\sid="([^"]+)"/g, Aa = 0, Ba = [], Ca = [];
while ((ya = za.exec(wa))) xa[ya[1]] = 1;
var Da = /<a\s[^>]*href="([^"]*)"/g;
while ((ya = Da.exec(wa))) {
var Ea = ya[1].replace(/&amp;/g, "&");
if (Ea.charAt(0) === "#") { Aa++; if (!xa[Ea.slice(1)]) Ba.push(Ea); }
else if (/^https?:/i.test(Ea)) { if (Ca.indexOf(Ea) < 0) Ca.push(Ea); }
}
return { internos: Aa, quebrados: Ba, externos: Ca };
}
function ta(va, wa) {
va = va || {}; wa = wa || {};
var xa = va.resultado;
if (!xa || typeof xa !== "object" || !xa.sistemas) return { ok: false, motivo: "Dimensione primeiro: sem resultado de cálculo não há documento a gerar.", avisos: [] };
var ya = N(va, wa), za = { ok: true, avisos: [] };
function Aa(Ba, Ca) { try { return Ca(); } catch (Da) { za.avisos.push(Ba + ": " + (Da && Da.message ? Da.message : Da)); return { ok: false, motivo: (Da && Da.message) || String(Da), html: "" }; } }
za.memorial = Aa("memorial de cálculo", function () { return $(ya, va); });
za.descritivo = Aa("memorial descritivo", function () { return ha(ya); });
za.manual = Aa("manual", function () { return ra(ya); });
["memorial", "descritivo", "manual"].forEach(function (Ba) {
var Ca = za[Ba];
if (!Ca || !Ca.ok) { za.ok = false; za.avisos.push(Ba + ": " + ((Ca && Ca.motivo) || "falhou")); return; }
if (/\b(undefined|NaN)\b/.test(Ca.html.replace(/<style[\s\S]*?<\/style>/, "").replace(/<[^>]+>/g, " "))) za.avisos.push(Ba + ": o texto tem valor indefinido (defeito do gerador)");
if (c(Ca.links && Ca.links.quebrados).length) za.avisos.push(Ba + ": " + Ca.links.quebrados.length + " link(s) interno(s) sem alvo");
});
za.situacao = ya.sit;
za.pendencias = [].concat(c(za.descritivo && za.descritivo.pendencias), c(za.manual && za.manual.pendencias));
za.links = { externos: n([].concat(c(za.memorial.links && za.memorial.links.externos), c(za.descritivo.links && za.descritivo.links.externos), c(za.manual.links && za.manual.links.externos))),
falhos: [].concat(c(za.descritivo.links && za.descritivo.links.falhos), c(za.manual.links && za.manual.links.falhos)) };
return za;
}
var ua = { VERSAO: 1, gerar: ta, verificarLinks: sa, situacao: B, ambientes: function (va) { return ja(N(va, {})); }, NOME_SIS: K };
a.HidDocumentos = ua;
if (typeof module !== "undefined" && module.exports) module.exports = ua;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
