/*RA:16deb63be3f837e34ce80609cbcdfecc:ac220cacfb4e221a2130268a04b449db*/
(function (a) {
"use strict";
var b = {};
b.MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
function c(Y) { return String(Y == null ? "" : Y).trim(); }
function d(Y) { var Z = +Y; return isFinite(Z) ? Z : 0; }
function e(Y) {
return String(Y == null ? "" : Y)
.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function f(Y) { return String(Y).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, ""); }
function g(Y) {
Y = String(Y == null ? "" : Y);
if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(Y);
var Z = [], _, $;
for (_ = 0; _ < Y.length; _++) {
$ = Y.charCodeAt(_);
if ($ >= 0xD800 && $ <= 0xDBFF && _ + 1 < Y.length) {
var aa = Y.charCodeAt(_ + 1);
if (aa >= 0xDC00 && aa <= 0xDFFF) { $ = 0x10000 + (($ - 0xD800) << 10) + (aa - 0xDC00); _++; }
}
if ($ < 0x80) Z.push($);
else if ($ < 0x800) Z.push(0xC0 | ($ >> 6), 0x80 | ($ & 63));
else if ($ < 0x10000) Z.push(0xE0 | ($ >> 12), 0x80 | (($ >> 6) & 63), 0x80 | ($ & 63));
else Z.push(0xF0 | ($ >> 18), 0x80 | (($ >> 12) & 63), 0x80 | (($ >> 6) & 63), 0x80 | ($ & 63));
}
return new Uint8Array(Z);
}
b.utf8 = g;
var h = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var i = null;
function j(Y) {
var Z = String(Y || "").replace(/[^A-Za-z0-9+\/=]/g, "");
if (!i) { i = {}; for (var _ = 0; _ < 64; _++) i[h.charAt(_)] = _; }
var $ = Z.length, aa = 0;
if ($ && Z.charAt($ - 1) === "=") aa++;
if ($ > 1 && Z.charAt($ - 2) === "=") aa++;
var ba = new Uint8Array(Math.floor(($ * 3) / 4) - aa), ca = 0, da;
for (da = 0; da < $; da += 4) {
var ea = i[Z.charAt(da)] || 0, fa = i[Z.charAt(da + 1)] || 0,
ga = i[Z.charAt(da + 2)] || 0, ha = i[Z.charAt(da + 3)] || 0;
var ia = (ea << 18) | (fa << 12) | (ga << 6) | ha;
if (ca < ba.length) ba[ca++] = (ia >> 16) & 255;
if (ca < ba.length) ba[ca++] = (ia >> 8) & 255;
if (ca < ba.length) ba[ca++] = ia & 255;
}
return ba;
}
b.deBase64 = j;
var k = null;
function l(Y) {
if (!k) {
k = new Int32Array(256);
for (var Z = 0; Z < 256; Z++) { var _ = Z; for (var $ = 0; $ < 8; $++) _ = (_ & 1) ? (0xEDB88320 ^ (_ >>> 1)) : (_ >>> 1); k[Z] = _; }
}
var aa = -1;
for (var ba = 0; ba < Y.length; ba++) aa = k[(aa ^ Y[ba]) & 255] ^ (aa >>> 8);
return (aa ^ -1) >>> 0;
}
b.crc32 = l;
function m(Y, Z, _) { Y[Z] = _ & 255; Y[Z + 1] = (_ >>> 8) & 255; }
function n(Y, Z, _) { Y[Z] = _ & 255; Y[Z + 1] = (_ >>> 8) & 255; Y[Z + 2] = (_ >>> 16) & 255; Y[Z + 3] = (_ >>> 24) & 255; }
var o = ((2026 - 1980) << 9) | (1 << 5) | 1, p = 0;
b.zip = function (Y) {
var Z = [], _ = 0;
(Y || []).forEach(function (ea) {
var fa = (typeof ea.dados === "string") ? g(ea.dados) : (ea.dados || new Uint8Array(0));
var ga = g(ea.nome);
Z.push({ nome: ga, dados: fa, crc: l(fa), off: 0 });
_ += 30 + ga.length + fa.length + 46 + ga.length;
});
var $ = new Uint8Array(_ + 22), aa = 0, ba, ca;
for (ba = 0; ba < Z.length; ba++) {
ca = Z[ba]; ca.off = aa;
n($, aa, 0x04034b50); m($, aa + 4, 20); m($, aa + 6, 0x0800); m($, aa + 8, 0);
m($, aa + 10, p); m($, aa + 12, o); n($, aa + 14, ca.crc);
n($, aa + 18, ca.dados.length); n($, aa + 22, ca.dados.length);
m($, aa + 26, ca.nome.length); m($, aa + 28, 0);
aa += 30; $.set(ca.nome, aa); aa += ca.nome.length; $.set(ca.dados, aa); aa += ca.dados.length;
}
var da = aa;
for (ba = 0; ba < Z.length; ba++) {
ca = Z[ba];
n($, aa, 0x02014b50); m($, aa + 4, 20); m($, aa + 6, 20); m($, aa + 8, 0x0800); m($, aa + 10, 0);
m($, aa + 12, p); m($, aa + 14, o); n($, aa + 16, ca.crc);
n($, aa + 20, ca.dados.length); n($, aa + 24, ca.dados.length);
m($, aa + 28, ca.nome.length); m($, aa + 30, 0); m($, aa + 32, 0); m($, aa + 34, 0); m($, aa + 36, 0);
n($, aa + 38, 0); n($, aa + 42, ca.off);
aa += 46; $.set(ca.nome, aa); aa += ca.nome.length;
}
n($, aa, 0x06054b50); m($, aa + 4, 0); m($, aa + 6, 0); m($, aa + 8, Z.length); m($, aa + 10, Z.length);
n($, aa + 12, aa - da); n($, aa + 16, da); m($, aa + 20, 0);
return $;
};
function q(Y, Z) {
try {
if (Z === "png" && Y.length > 24) return { w: (Y[16] << 24 | Y[17] << 16 | Y[18] << 8 | Y[19]) >>> 0, h: (Y[20] << 24 | Y[21] << 16 | Y[22] << 8 | Y[23]) >>> 0 };
if (Z === "gif" && Y.length > 10) return { w: Y[6] | (Y[7] << 8), h: Y[8] | (Y[9] << 8) };
if (Z === "jpeg") {
var _ = 2;
while (_ + 9 < Y.length) {
if (Y[_] !== 0xFF) { _++; continue; }
var $ = Y[_ + 1];
if ($ === 0xD8 || $ === 0x01 || ($ >= 0xD0 && $ <= 0xD7)) { _ += 2; continue; }
var aa = (Y[_ + 2] << 8) | Y[_ + 3];
if ($ >= 0xC0 && $ <= 0xCF && $ !== 0xC4 && $ !== 0xC8 && $ !== 0xCC) {
return { h: (Y[_ + 5] << 8) | Y[_ + 6], w: (Y[_ + 7] << 8) | Y[_ + 8] };
}
_ += 2 + aa;
}
}
} catch (ba) {}
return { w: 3, h: 2 };
}
b.dimensoes = q;
var r = { br: 1, img: 1, hr: 1, input: 1, meta: 1, link: 1, source: 1, wbr: 1, col: 1 };
var s = { script: 1, style: 1, svg: 1, template: 1, head: 1, noscript: 1, canvas: 1, video: 1, audio: 1, iframe: 1 };
var t = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", middot: "·", ndash: "–", mdash: "—",
hellip: "…", laquo: "«", raquo: "»", copy: "©", reg: "®", deg: "°", times: "×", bull: "•", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”" };
function u(Y) {
return String(Y).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, function (Z, _) {
if (_.charAt(0) === "#") {
var $ = (_.charAt(1) === "x" || _.charAt(1) === "X") ? parseInt(_.slice(2), 16) : parseInt(_.slice(1), 10);
if (!isFinite($) || $ < 0 || $ > 0x10FFFF) return Z;
if ($ > 0xFFFF) { $ -= 0x10000; return String.fromCharCode(0xD800 + ($ >> 10), 0xDC00 + ($ & 0x3FF)); }
return String.fromCharCode($);
}
return t.hasOwnProperty(_) ? t[_] : Z;
});
}
function v(Y) {
var Z = {}, _ = /([a-zA-Z_:][-\w:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g, $;
while (($ = _.exec(Y))) Z[$[1].toLowerCase()] = u($[2] !== undefined ? $[2] : ($[3] !== undefined ? $[3] : ($[4] !== undefined ? $[4] : "")));
return Z;
}
b.arvore = function (Y) {
var Z = String(Y == null ? "" : Y);
var _ = { tag: "#root", attrs: {}, filhos: [] }, $ = [_], aa = 0, ba = Z.length;
function ca() { return $[$.length - 1]; }
function da(ra) { if (ra) ca().filhos.push({ tag: "#text", texto: u(ra) }); }
while (aa < ba) {
var ea = Z.indexOf("<", aa);
if (ea < 0) { da(Z.slice(aa)); break; }
da(Z.slice(aa, ea));
if (Z.substr(ea, 4) === "<!--") { var fa = Z.indexOf("-->", ea + 4); aa = fa < 0 ? ba : fa + 3; continue; }
if (Z.substr(ea, 2) === "<!") { var ga = Z.indexOf(">", ea); aa = ga < 0 ? ba : ga + 1; continue; }
var ha = Z.indexOf(">", ea);
if (ha < 0) { da(Z.slice(ea)); break; }
var ia = Z.slice(ea + 1, ha);
aa = ha + 1;
if (ia.charAt(0) === "/") {
var ja = ia.slice(1).trim().toLowerCase();
for (var ka = $.length - 1; ka > 0; ka--) { if ($[ka].tag === ja) { $.length = ka; break; } }
continue;
}
var la = /\/\s*$/.test(ia);
if (la) ia = ia.replace(/\/\s*$/, "");
var ma = ia.match(/^([a-zA-Z][\w:-]*)([\s\S]*)$/);
if (!ma) continue;
var na = ma[1].toLowerCase();
var oa = { tag: na, attrs: v(ma[2] || ""), filhos: [] };
if (s[na]) {
var pa = Z.indexOf("</" + na, aa);
var qa = pa < 0 ? -1 : Z.indexOf(">", pa);
aa = qa < 0 ? ba : qa + 1;
continue;
}
ca().filhos.push(oa);
if (!la && !r[na]) $.push(oa);
}
return _;
};
function w(Y) { return (" " + String((Y && Y.attrs && Y.attrs["class"]) || "") + " "); }
function x(Y, Z) { return w(Y).indexOf(" " + Z + " ") > -1; }
function y(Y, Z) {
var _ = String((Y && Y.attrs && Y.attrs.style) || "");
var $ = new RegExp("(?:^|;)\\s*" + Z.replace(/[-]/g, "\\-") + "\\s*:\\s*([^;]+)", "i");
var aa = _.match($);
return aa ? aa[1].trim() : "";
}
function z(Y) {
if (!Y) return "";
if (Y.tag === "#text") return Y.texto;
var Z = "";
(Y.filhos || []).forEach(function (_) { Z += (_.tag === "br") ? "\n" : z(_); });
return Z;
}
function A(Y) {
var Z = c(Y);
var _ = Z.match(/^#([0-9a-fA-F]{6})$/);
if (_) return _[1].toUpperCase();
_ = Z.match(/^#([0-9a-fA-F]{3})$/);
if (_) return (_[1].charAt(0) + _[1].charAt(0) + _[1].charAt(1) + _[1].charAt(1) + _[1].charAt(2) + _[1].charAt(2)).toUpperCase();
_ = Z.match(/^rgba?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
if (_) return [_[1], _[2], _[3]].map(function ($) { var aa = (+$).toString(16); return (aa.length < 2 ? "0" : "") + aa; }).join("").toUpperCase();
return "";
}
function B(Y) {
var Z = c(Y);
if (!Z) return "";
var _ = Z.match(/^\s*["']([^"']+)["']/) || Z.match(/^\s*([^,]+)/);
var $ = _ ? _[1].trim() : "";
return /^(serif|sans-serif|monospace|system-ui)$/i.test($) ? "" : $;
}
var C = { w: 11906, h: 16838, mt: 1021, mb: 1021, ml: 907, mr: 907 };
var D = { w: 6803, h: 12076, mt: 794, mb: 794, ml: 680, mr: 680 };
var E = { w: 16838, h: 11906, mt: 851, mb: 851, ml: 851, mr: 851, deitado: true };
var F = 635;
function G(Y) {
Y = Y || {};
this.op = Y;
this.pg = (Y.formato === "vertical") ? D : (Y.formato === "a4-paisagem" ? E : C);
this.largura = this.pg.w - this.pg.ml - this.pg.mr;
this.cores = {
titulo: A(Y.corTitulo) || "0F2740", texto: A(Y.corTexto) || "1A2632",
destaque: A(Y.corDestaque) || "2E6F9E", escuro: A(Y.corFundoEscuro) || "143454"
};
this.fontes = { titulo: B(Y.fonteTitulo) || B(Y.fonteTexto) || "Calibri", texto: B(Y.fonteTexto) || "Calibri" };
this.corpo = [];
this.media = [];
this.rels = [];
this.avisos = [];
this.idImg = 0;
this.usaBullet = false; this.usaNumero = false;
this.marcas = { nomes: {}, usados: {}, n: 0, pendentes: [] };
}
G.prototype.rId = function () { return "rId" + (100 + this.rels.length); };
function H(Y) {
var Z = "";
if (Y.fonte) Z += '<w:rFonts w:ascii="' + e(Y.fonte) + '" w:hAnsi="' + e(Y.fonte) + '" w:cs="' + e(Y.fonte) + '"/>';
if (Y.negrito) Z += "<w:b/><w:bCs/>";
if (Y.italico) Z += "<w:i/><w:iCs/>";
if (Y.caixaAlta) Z += "<w:caps/>";
if (Y.sublinhado) Z += '<w:u w:val="single"/>';
if (Y.cor) Z += '<w:color w:val="' + Y.cor + '"/>';
if (Y.tamanho) Z += '<w:sz w:val="' + Math.round(Y.tamanho * 2) + '"/><w:szCs w:val="' + Math.round(Y.tamanho * 2) + '"/>';
if (Y.espaco) Z += '<w:spacing w:val="' + Y.espaco + '"/>';
return Z ? "<w:rPr>" + Z + "</w:rPr>" : "";
}
function I(Y, Z) {
var _ = f(String(Y == null ? "" : Y));
if (!_) return "";
var $ = _.split("\n"), aa = "";
for (var ba = 0; ba < $.length; ba++) {
if (ba) aa += "<w:r>" + H(Z) + "<w:br/></w:r>";
if ($[ba]) aa += "<w:r>" + H(Z) + '<w:t xml:space="preserve">' + e($[ba]) + "</w:t></w:r>";
}
return aa;
}
G.prototype.nomeMarca = function (Y) {
var Z = this.marcas, _ = String(Y);
if (Z.nomes[_]) return Z.nomes[_];
var $ = ("m" + _.replace(/[^A-Za-z0-9_]/g, "_")).slice(0, 36), aa = $, ba = 1;
while (Z.usados[aa]) aa = $ + "_" + (ba++);
Z.usados[aa] = 1; Z.nomes[_] = aa;
return aa;
};
G.prototype.marcador = function (Y) {
var Z = this.marcas, _ = ++Z.n;
return '<w:bookmarkStart w:id="' + _ + '" w:name="' + this.nomeMarca(Y) + '"/><w:bookmarkEnd w:id="' + _ + '"/>';
};
G.prototype.tomarMarcas = function () {
var Y = this, Z = this.marcas.pendentes; this.marcas.pendentes = [];
return Z.map(function (_) { return Y.marcador(_); }).join("");
};
function J(Y, Z) { var _ = {}; for (var $ in Y) if (Object.prototype.hasOwnProperty.call(Y, $)) _[$] = Y[$]; for (var aa in Z) if (Object.prototype.hasOwnProperty.call(Z, aa)) _[aa] = Z[aa]; return _; }
function K(Y) {
var Z = "";
if (Y.estilo) Z += '<w:pStyle w:val="' + Y.estilo + '"/>';
if (Y.numId) Z += '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="' + Y.numId + '"/></w:numPr>';
if (Y.bordaBaixo || Y.bordaCima || Y.bordaEsq) {
Z += "<w:pBdr>";
if (Y.bordaCima) Z += '<w:top w:val="single" w:sz="' + (Y.bordaCima.sz || 6) + '" w:space="1" w:color="' + (Y.bordaCima.cor || "000000") + '"/>';
if (Y.bordaEsq) Z += '<w:left w:val="single" w:sz="' + (Y.bordaEsq.sz || 18) + '" w:space="8" w:color="' + (Y.bordaEsq.cor || "000000") + '"/>';
if (Y.bordaBaixo) Z += '<w:bottom w:val="single" w:sz="' + (Y.bordaBaixo.sz || 8) + '" w:space="1" w:color="' + (Y.bordaBaixo.cor || "000000") + '"/>';
Z += "</w:pBdr>";
}
if (Y.fundo) Z += '<w:shd w:val="clear" w:color="auto" w:fill="' + Y.fundo + '"/>';
Z += '<w:spacing w:before="' + (Y.antes != null ? Y.antes : 0) + '" w:after="' + (Y.depois != null ? Y.depois : 120) + '"' + (Y.entrelinha ? ' w:line="' + Y.entrelinha + '" w:lineRule="auto"' : "") + "/>";
if (Y.numId) Z += '<w:ind w:left="567" w:hanging="283"/>';
else if (Y.recuo) Z += '<w:ind w:left="' + Y.recuo + '"/>';
if (Y.alinha) Z += '<w:jc w:val="' + Y.alinha + '"/>';
if (Y.juntos) Z += "<w:keepNext/>";
return "<w:pPr>" + Z + "</w:pPr>";
}
function L(Y, Z) { return "<w:p>" + K(Y || {}) + (Z || "") + "</w:p>"; }
var M = '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
G.prototype.imagem = function (Y, Z, _, $) {
var aa = String((Y.attrs && Y.attrs.src) || "");
var ba = aa.match(/^data:image\/(png|jpe?g|gif|webp);base64,([\s\S]+)$/i);
if (!ba) { if (aa) this.avisos.push("imagem fora do formato embutido foi deixada de fora"); return ""; }
var ca = ba[1].toLowerCase() === "jpg" ? "jpeg" : ba[1].toLowerCase();
if (ca === "webp") { this.avisos.push("uma imagem WebP ficou de fora (o Word não a abre)"); return ""; }
this.cacheImg = this.cacheImg || {};
var da = this.cacheImg[aa], ea, fa, ga, ha;
if (da) { ea = null; fa = da.dim; ga = da.rid; ha = da.nome; }
else {
ea = j(ba[2]);
if (!ea.length) return "";
fa = q(ea, ca);
}
var ia = (fa.w > 0 && fa.h > 0) ? fa.w / fa.h : 1.5;
var ja = Z, ka = ja / ia;
if (_ && ka > _) { ka = _; ja = ka * ia; }
this.idImg++;
if (!da) {
ga = this.rId();
ha = "image" + this.idImg + "." + (ca === "jpeg" ? "jpg" : ca);
this.media.push({ nome: ha, dados: ea, tipo: ca });
this.rels.push({ id: ga, tipo: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", alvo: "media/" + ha });
this.cacheImg[aa] = { rid: ga, nome: ha, dim: fa };
}
var la = Math.round(ja * F), ma = Math.round(ka * F);
var na = "<w:r><w:drawing><wp:inline distT=\"0\" distB=\"0\" distL=\"0\" distR=\"0\"><wp:extent cx=\"" + la + "\" cy=\"" + ma + "\"/>"
+ '<wp:docPr id="' + this.idImg + '" name="Imagem ' + this.idImg + '"/>'
+ '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">'
+ '<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'
+ '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="' + this.idImg + '" name="' + e(ha) + '"/><pic:cNvPicPr/></pic:nvPicPr>'
+ '<pic:blipFill><a:blip r:embed="' + ga + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>'
+ '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + la + '" cy="' + ma + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic>'
+ "</a:graphicData></a:graphic></wp:inline></w:drawing></w:r>";
return L({ alinha: $ || "center", depois: 120 }, na);
};
G.prototype.inline = function (Y, Z, _) {
var $ = this;
(Y.filhos || []).forEach(function (aa) {
if (aa.tag === "#text") { _.runs += I(aa.texto.replace(/\s+/g, " "), Z); return; }
if (aa.tag === "br") { _.runs += "<w:r>" + H(Z) + "<w:br/></w:r>"; return; }
if (aa.tag === "img") { _.imagens.push(aa); return; }
var ba = Z;
if (aa.tag === "b" || aa.tag === "strong") ba = J(Z, { negrito: true });
else if (aa.tag === "i" || aa.tag === "em") ba = J(Z, { italico: true });
else if (aa.tag === "small" || x(aa, "tp-qtd") || x(aa, "tp-cc-nota") || x(aa, "tp-opc-nota")) ba = J(Z, { tamanho: Math.max(7, (Z.tamanho || 11) - 2), cor: Z.cor === "FFFFFF" ? "FFFFFF" : "6B7280" });
else if (aa.tag === "span" && x(aa, "tp-cr-v")) ba = J(Z, { tamanho: 7.5 });
else if (aa.tag === "span" && x(aa, "cpl-pre")) ba = J(Z, { negrito: true, cor: "B91C1C" });
if (aa.tag === "span" && (x(aa, "tp-cr-b") || x(aa, "tp-gt-b") || x(aa, "tp-gt-marco") || x(aa, "tp-gt-trilho"))) {
if (x(aa, "tp-gt-trilho")) {
var ca = (aa.filhos || []).filter(function (sa) { return sa.tag === "span"; })[0];
var da = ca ? d(y(ca, "width").replace("%", "")) : 0;
var ea = ca ? d(y(ca, "left").replace("%", "")) : 0;
var fa = 24, ga = Math.round((ea / 100) * fa), ha = Math.max(ga + 1, Math.round(((ea + (x(ca || {}, "tp-gt-marco") ? 2 : da)) / 100) * fa));
var ia = ""; for (var ja = 0; ja < fa; ja++) ia += (ja >= ga && ja < ha) ? "█" : "░";
_.runs += I(ia, J(Z, { cor: $.cores.destaque, tamanho: 7, fonte: "Consolas" }));
return;
}
var ka = d(y(aa, "width").replace("%", ""));
var la = Math.max(1, Math.round((ka / 100) * 8)), ma = ""; for (var na = 0; na < la; na++) ma += "█";
_.runs += I(ma, J(Z, { cor: $.cores.destaque, tamanho: 7 }));
return;
}
if (aa.attrs && aa.attrs.id && aa.tag !== "#text") _.runs += $.marcador(aa.attrs.id);
if (aa.tag === "a") {
var oa = String((aa.attrs && aa.attrs.href) || "").trim();
if (!oa) { $.inline(aa, ba, _); return; }
var pa = { runs: "", imagens: _.imagens }, qa = J(ba, { cor: "0563C1", sublinhado: true });
$.inline(aa, qa, pa);
if (!pa.runs) return;
if (oa.charAt(0) === "#") { _.runs += '<w:hyperlink w:anchor="' + $.nomeMarca(u(oa.slice(1))) + '" w:history="1">' + pa.runs + "</w:hyperlink>"; return; }
if (/^(javascript|data|vbscript):/i.test(oa)) { _.runs += pa.runs; return; }
var ra = $.rId();
$.rels.push({ id: ra, tipo: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", alvo: u(oa), externo: true });
_.runs += '<w:hyperlink r:id="' + ra + '" w:history="1">' + pa.runs + "</w:hyperlink>";
return;
}
$.inline(aa, ba, _);
});
};
var N = { div: 1, section: 1, article: 1, header: 1, footer: 1, main: 1, p: 1, h1: 1, h2: 1, h3: 1, h4: 1, h5: 1, h6: 1, ul: 1, ol: 1, li: 1, table: 1, figure: 1, figcaption: 1, blockquote: 1, pre: 1, hr: 1, nav: 1 };
function O(Y) { return (Y.filhos || []).some(function (Z) { return Z.tag !== "#text" && (N[Z.tag] || (Z.filhos && Z.filhos.length && O(Z))); }); }
G.prototype.bloco = function (Y, Z) {
var _ = this;
if (!Y) return;
if (Y.tag === "#text") { var $ = Y.texto.replace(/\s+/g, " ").trim(); if ($) this.corpo.push(L({ alinha: Z.alTxt, depois: 120 }, I($, Z.f))); return; }
var aa = Y.tag;
if (x(Y, "tp-wm") || x(Y, "wm") || x(Y, "tp-orn") || x(Y, "tp-sombra") || x(Y, "no-print") || x(Y, "prop-toolbar")) return;
if (Y.attrs && Y.attrs.id) this.marcas.pendentes.push(Y.attrs.id);
if (aa === "img") { this.corpo.push(this.imagemBloco(Y, Z)); return; }
if (aa === "hr" || x(Y, "tp-rule")) { this.corpo.push(L({ bordaBaixo: { cor: Z.corTitulo || this.cores.titulo, sz: 8 }, depois: 160, antes: 0 }, "")); return; }
if (aa === "table") { this.tabela(Y, Z); return; }
if (aa === "ul" || aa === "ol") { this.lista(Y, Z, aa === "ol"); return; }
if (x(Y, "tp-cols") || x(Y, "cols") || x(Y, "tp-assin") || x(Y, "assinaturas")) { this.colunas(Y, Z); return; }
if (x(Y, "tp-cc") || x(Y, "tp-full")) { this.capa(Y, Z); return; }
var ba = /^h[1-6]$/.test(aa);
if (ba || aa === "p" || aa === "figcaption" || aa === "li" || (!O(Y) && (Y.filhos || []).length)) {
var ca = this.estiloParagrafo(Y, Z), da = this.estiloRun(Y, Z, ba);
var ea = { runs: this.tomarMarcas(), imagens: [] };
this.inline(Y, da, ea);
ea.imagens.forEach(function (ga) { _.corpo.push(_.imagemBloco(ga, Z)); });
if (ea.runs) this.corpo.push(L(ca, ea.runs));
return;
}
var fa = this.contexto(Y, Z);
(Y.filhos || []).forEach(function (ga) { _.bloco(ga, fa); });
};
G.prototype.contexto = function (Y, Z) {
var _ = J(Z, {});
var $ = y(Y, "--tp-al-tit"), aa = y(Y, "--tp-al-txt");
if ($) _.alTit = ($ === "left" ? "left" : $ === "right" ? "right" : $ === "center" ? "center" : _.alTit);
if (aa) _.alTxt = (aa === "justify" ? "both" : aa === "right" ? "right" : aa === "center" ? "center" : "left");
if (x(Y, "tp-bloco") || x(Y, "bloco")) _.bloco = true;
if (x(Y, "tp-serv-card")) _.cartao = true;
if (x(Y, "tp-ci-row") || x(Y, "ci-row") || x(Y, "tp-cc-row")) _.linhaInfo = true;
return _;
};
G.prototype.estiloParagrafo = function (Y, Z) {
var _ = Y.tag, $ = { alinha: Z.alTxt, depois: 120 };
var aa = w(Y);
if (/^h[1-6]$/.test(_)) { $.estilo = "Heading" + Math.min(3, +_.charAt(1)); $.juntos = true; $.antes = _ === "h1" ? 0 : 200; $.depois = 120; $.alinha = Z.alTit || (x(Y, "tp-h1c") || x(Y, "tp-vazado") || x(Y, "tp-cc-h1") ? "center" : undefined); }
if (/ tp-total | tp-pag | tp-opc-tot | tp-opc-txt | tp-contatos | tp-fim-p /.test(aa)) $.alinha = "center";
if (/ tp-total | tp-opc-tot /.test(aa)) { $.antes = 160; }
if (/ tp-leg | nota | tp-cc-rod | tp-rodape | capa-rod | pg-rod /.test(aa)) { $.depois = 80; }
if (/ tp-rodape | pg-rod | capa-rod /.test(aa)) { $.alinha = "center"; $.antes = 240; $.bordaCima = { cor: this.cores.destaque, sz: 4 }; }
if (/ tp-cc-kicker | kicker /.test(aa)) { $.depois = 60; }
if (/ tp-linha | linha-assin /.test(aa)) { $.bordaCima = { cor: Z.corTexto || this.cores.texto, sz: 6 }; $.antes = 480; $.depois = 40; }
if (x(Y, "tp-cc-row") || x(Y, "ci-row")) { $.bordaBaixo = { cor: "FFFFFF", sz: 2 }; $.depois = 60; }
if (Z.bloco && /^h[1-6]$/.test(_)) { $.antes = 120; }
if (Z.bloco && _ === "p") { $.bordaEsq = { cor: this.cores.destaque, sz: 18 }; $.recuo = 0; $.depois = 200; }
if (Z.cartao) { $.bordaEsq = { cor: this.cores.destaque, sz: 18 }; $.depois = 60; }
if (Z.alTxt && _ === "p" && !$.alinha) $.alinha = Z.alTxt;
if (Z.fundo) $.fundo = Z.fundo;
return $;
};
G.prototype.estiloRun = function (Y, Z, _) {
var $ = w(Y), aa = J(Z.f, {});
if (_) {
aa.negrito = true; aa.fonte = this.fontes.titulo; aa.cor = Z.branco ? "FFFFFF" : this.cores.titulo;
aa.tamanho = Y.tag === "h1" ? 26 : Y.tag === "h2" ? 17 : 12.5;
if (x(Y, "tp-h1c") || x(Y, "tp-vazado")) { aa.tamanho = 22; aa.caixaAlta = true; }
if (x(Y, "tp-cc-h1") || x(Y, "tp-h1")) { aa.tamanho = 26; }
if (x(Y, "pg-tit")) { aa.tamanho = 18; }
}
if (/ tp-cc-kicker | kicker /.test($)) { aa.tamanho = 10; aa.espaco = 60; aa.caixaAlta = true; aa.negrito = true; }
if (/ tp-chamada /.test($)) { aa.tamanho = 13; aa.caixaAlta = true; aa.fonte = this.fontes.titulo; }
if (/ tp-cli | tp-num-capa /.test($)) { aa.tamanho = 12; aa.espaco = 40; aa.caixaAlta = true; }
if (/ tp-cc-obra | capa-obra /.test($)) { aa.tamanho = 13; }
if (/ tp-total | tp-opc-tot /.test($)) { aa.tamanho = 14; aa.cor = Z.branco ? "FFFFFF" : this.cores.titulo; }
if (/ tp-pag | tp-contatos /.test($)) { aa.cor = Z.branco ? "FFFFFF" : this.cores.titulo; }
if (/ tp-leg | nota | tp-cc-rod | tp-rodape | capa-rod | pg-rod | tp-fig | tp-opc-nota /.test($)) { aa.tamanho = 9.5; aa.cor = Z.branco ? "FFFFFF" : "4B5563"; }
if (/ tp-marca /.test($)) { aa.tamanho = 11; aa.espaco = 40; aa.caixaAlta = true; aa.cor = this.cores.titulo; }
if (/ tp-sobre-p | tp-fim-p /.test($)) { aa.tamanho = 12.5; }
if (/ tp-rot /.test($)) { aa.negrito = true; }
if (Z.cartao && Y.tag === "span") { aa.tamanho = 10.5; }
return aa;
};
G.prototype.imagemBloco = function (Y, Z) {
var _ = w(Y);
if (/ tp-logo | logo /.test(_) || (Y.attrs && /logo/i.test(Y.attrs.alt || ""))) return this.imagem(Y, Math.min(2600, this.largura), 1400, Z.alTit === "center" ? "center" : "left");
if (/ tp-bg | tp-gal | tp-contato-img /.test(_)) return this.imagem(Y, this.largura, Math.round(this.pg.h * 0.4), "center");
return this.imagem(Y, Math.round(this.largura * 0.8), Math.round(this.pg.h * 0.45), "center");
};
G.prototype.lista = function (Y, Z, _) {
var $ = this;
if (_) this.usaNumero = true; else this.usaBullet = true;
(Y.filhos || []).forEach(function (aa) {
if (aa.tag !== "li") return;
var ba = { runs: $.tomarMarcas() + (aa.attrs && aa.attrs.id ? $.marcador(aa.attrs.id) : ""), imagens: [] };
$.inline(aa, Z.f, ba);
$.corpo.push(L({ numId: _ ? 2 : 1, alinha: Z.alTxt, depois: 60 }, ba.runs));
});
};
G.prototype.colunas = function (Y, Z) {
var _ = this;
var $ = (Y.filhos || []).filter(function (da) { return da.tag !== "#text"; });
if (!$.length) return;
var aa = Math.floor(this.largura / $.length);
var ba = '<w:tbl><w:tblPr><w:tblW w:w="' + this.largura + '" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="60" w:type="dxa"/><w:right w:w="160" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>';
$.forEach(function () { ba += '<w:gridCol w:w="' + aa + '"/>'; });
ba += "</w:tblGrid><w:tr>";
var ca = x(Y, "tp-assin") || x(Y, "assinaturas");
$.forEach(function (da) {
var ea = new G(_.op); ea.cores = _.cores; ea.fontes = _.fontes; ea.media = _.media; ea.rels = _.rels; ea.idImg = _.idImg; ea.avisos = _.avisos;
var fa = J(Z, {});
if (ca) { fa.alTxt = "center"; }
(da.filhos || []).forEach(function (ha) { ea.bloco(ha, fa); });
_.idImg = ea.idImg; _.usaBullet = _.usaBullet || ea.usaBullet; _.usaNumero = _.usaNumero || ea.usaNumero;
var ga = ea.corpo.join("") || L({}, "");
if (ca && !/<w:pBdr>/.test(ga)) ga = L({ bordaCima: { cor: _.cores.texto, sz: 6 }, antes: 480, alinha: "center" }, I(z(da).replace(/\s+/g, " ").trim(), J(Z.f, { tamanho: 10.5 })));
ba += '<w:tc><w:tcPr><w:tcW w:w="' + aa + '" w:type="dxa"/></w:tcPr>' + ga + "</w:tc>";
});
ba += "</w:tr></w:tbl>" + L({ depois: 120 }, "");
this.corpo.push(ba);
};
G.prototype.capa = function (Y, Z) {
var _ = this;
var $ = A(y(Y, "background-color")) || this.cores.escuro;
var aa = [], ba = [];
function ca(ha) {
(ha.filhos || []).forEach(function (ia) {
if (ia.tag === "#text") { if (ia.texto.trim()) ba.push(ia); return; }
if (ia.tag === "img" && x(ia, "tp-bg")) { aa.push(ia); return; }
if (x(ia, "tp-sombra") || x(ia, "tp-orn") || x(ia, "tp-bg-cor") || x(ia, "tp-vazio")) return;
ba.push(ia);
});
}
ca(Y);
aa.forEach(function (ha) { _.corpo.push(_.imagem(ha, _.largura, Math.round(_.pg.h * 0.42), "center")); });
var da = new G(this.op); da.cores = this.cores; da.fontes = this.fontes; da.media = this.media; da.rels = this.rels; da.idImg = this.idImg; da.avisos = this.avisos;
var ea = J(Z, { branco: true, f: J(Z.f, { cor: "FFFFFF" }), fundo: $, alTit: Z.alTit });
ba.forEach(function (ha) { da.bloco(ha, ea); });
this.idImg = da.idImg;
var fa = da.corpo.join("") || L({}, "");
var ga = '<w:tbl><w:tblPr><w:tblW w:w="' + this.largura + '" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="500" w:type="dxa"/><w:left w:w="500" w:type="dxa"/><w:bottom w:w="500" w:type="dxa"/><w:right w:w="500" w:type="dxa"/></w:tblCellMar></w:tblPr>'
+ '<w:tblGrid><w:gridCol w:w="' + this.largura + '"/></w:tblGrid><w:tr><w:trPr><w:trHeight w:val="' + Math.round((this.pg.h - this.pg.mt - this.pg.mb) * (aa.length ? 0.42 : 0.85)) + '" w:hRule="atLeast"/></w:trPr>'
+ '<w:tc><w:tcPr><w:tcW w:w="' + this.largura + '" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="' + $ + '"/><w:vAlign w:val="center"/></w:tcPr>' + fa + "</w:tc></w:tr></w:tbl>";
this.corpo.push(ga + L({ depois: 0 }, ""));
};
G.prototype.tabela = function (Y, Z) {
var _ = this;
var $ = [];
function aa(ta) {
(ta.filhos || []).forEach(function (ua) {
if (ua.tag === "tr") $.push({ tr: ua, pai: ta.tag });
else if (ua.tag === "thead" || ua.tag === "tbody" || ua.tag === "tfoot") aa(ua);
});
}
aa(Y);
if (!$.length) return;
var ba = 0;
$.forEach(function (ta) { var ua = 0; (ta.tr.filhos || []).forEach(function (va) { if (va.tag === "td" || va.tag === "th") ua += Math.max(1, d(va.attrs.colspan) || 1); }); if (ua > ba) ba = ua; });
if (!ba) return;
var ca = $[0].tr, da = [], ea;
for (ea = 0; ea < ba; ea++) da.push(false);
var fa = 0;
(ca.filhos || []).forEach(function (ta) { if (ta.tag !== "td" && ta.tag !== "th") return; var ua = Math.max(1, d(ta.attrs.colspan) || 1); if (x(ta, "tp-num") || x(ta, "r") || x(ta, "tp-cr-m") || x(ta, "tp-gt-c")) for (var va = 0; va < ua; va++) da[fa + va] = true; fa += ua; });
var ga = da.filter(Boolean).length, ha = ba - ga;
var ia = Math.round(this.largura * (ga >= 4 ? 0.1 : 0.2)), ja = ha ? Math.floor((this.largura - ia * ga) / ha) : 0;
var ka = da.map(function (ta) { return ta ? ia : ja; });
var la = this.largura, ma = [];
(Y.filhos || []).forEach(function (ta) { if (ta.tag === "colgroup") (ta.filhos || []).forEach(function (ua) { if (ua.tag === "col") { var va = /([\d.]+)\s*mm/.exec(y(ua, "width")); ma.push(va ? +va[1] : 0); } }); });
if (ma.length === ba && ma.every(function (ta) { return ta > 0; })) {
var na = ma.reduce(function (ta, ua) { return ta + ua; }, 0), oa = /([\d.]+)\s*mm/.exec(y(Y, "width"));
if (oa) la = Math.min(la, Math.round(+oa[1] * 56.7));
ka = ma.map(function (ta) { return Math.floor(la * ta / na); });
la = ka.reduce(function (ta, ua) { return ta + ua; }, 0);
}
var pa = Z.corTitulo || this.cores.titulo;
var qa = x(Y, "tp-cols") || x(Y, "ld-fr");
var ra = '<w:tbl><w:tblPr><w:tblW w:w="' + la + '" w:type="dxa"/>' + (la < this.largura ? '<w:jc w:val="center"/>' : "") + '<w:tblLayout w:type="fixed"/>'
+ (qa ? "" : '<w:tblBorders><w:top w:val="single" w:sz="4" w:color="' + pa + '"/><w:left w:val="single" w:sz="4" w:color="' + pa + '"/><w:bottom w:val="single" w:sz="4" w:color="' + pa + '"/><w:right w:val="single" w:sz="4" w:color="' + pa + '"/><w:insideH w:val="single" w:sz="4" w:color="' + pa + '"/><w:insideV w:val="single" w:sz="4" w:color="' + pa + '"/></w:tblBorders>')
+ '<w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>';
ka.forEach(function (ta) { ra += '<w:gridCol w:w="' + ta + '"/>'; });
ra += "</w:tblGrid>";
var sa = (x(Y, "tp-cr") || x(Y, "tp-gt") || x(Y, "tp-ana")) ? 9 : (ba >= 7 ? 7.5 : (ba >= 5 ? 8.5 : 10));
$.forEach(function (ta) {
var ua = x(ta.tr, "tp-grupo"), va = ta.pai === "tfoot";
ra += "<w:tr>" + (ta.pai === "thead" ? "<w:trPr><w:tblHeader/></w:trPr>" : "");
var wa = 0;
(ta.tr.filhos || []).forEach(function (xa) {
if (xa.tag !== "td" && xa.tag !== "th") return;
var ya = Math.max(1, d(xa.attrs.colspan) || 1), za = 0;
for (var Aa = 0; Aa < ya; Aa++) za += ka[wa + Aa] || 0;
var Ba = xa.tag === "th";
var Ca = Ba ? pa : (ua ? "E5E7EB" : (va ? "EEF4FA" : ""));
var Da = J(Z.f, { tamanho: sa, negrito: Ba || ua || va, cor: Ba ? "FFFFFF" : Z.f.cor, caixaAlta: ua });
var Ea = (x(xa, "tp-num") || x(xa, "r") || x(xa, "n") || da[wa]) ? "right" : (x(xa, "tp-cr-c") || x(xa, "tp-gt-c") || x(xa, "c") || /center/i.test(y(xa, "text-align")) ? "center" : "left");
if (wa === 0 && ta.tr.attrs && ta.tr.attrs.id) _.marcas.pendentes.push(ta.tr.attrs.id);
if (xa.attrs && xa.attrs.id) _.marcas.pendentes.push(xa.attrs.id);
var Fa = { runs: "", imagens: [] };
if (O(xa)) {
var Ga = new G(_.op); Ga.cores = _.cores; Ga.fontes = _.fontes; Ga.media = _.media; Ga.rels = _.rels; Ga.idImg = _.idImg; Ga.avisos = _.avisos; Ga.marcas = _.marcas; Ga.cacheImg = _.cacheImg = _.cacheImg || {};
(xa.filhos || []).forEach(function (Ia) { Ga.bloco(Ia, J(Z, { f: Da, alTxt: Ea })); });
_.idImg = Ga.idImg;
Fa.runs = Ga.corpo.join("");
} else {
Fa.runs = _.tomarMarcas();
_.inline(xa, Da, Fa);
var Ha = Fa.imagens.map(function (Ia) { return _.imagem(Ia, Math.max(300, za - 200), 1000, "center"); }).join("");
Fa.runs = (Fa.runs || !Ha ? L({ alinha: Ea, depois: 0 }, Fa.runs) : "") + Ha;
if (!Fa.runs) Fa.runs = L({ depois: 0 }, "");
}
ra += '<w:tc><w:tcPr><w:tcW w:w="' + za + '" w:type="dxa"/>' + (ya > 1 ? '<w:gridSpan w:val="' + ya + '"/>' : "")
+ (/solid/i.test(y(xa, "border-bottom")) ? '<w:tcBorders><w:bottom w:val="single" w:sz="8" w:color="000000"/></w:tcBorders>' : "")
+ (Ca ? '<w:shd w:val="clear" w:color="auto" w:fill="' + Ca + '"/>' : "") + "<w:vAlign w:val=\"" + (/bottom/i.test(y(xa, "vertical-align")) ? "bottom" : "center") + "\"/></w:tcPr>" + Fa.runs + "</w:tc>";
wa += ya;
});
while (wa < ba) { ra += '<w:tc><w:tcPr><w:tcW w:w="' + (ka[wa] || 0) + '" w:type="dxa"/></w:tcPr>' + L({ depois: 0 }, "") + "</w:tc>"; wa++; }
ra += "</w:tr>";
});
ra += "</w:tbl>" + L({ depois: 120 }, "");
this.corpo.push(ra);
};
G.prototype.documento = function (Y) {
var Z = this;
var _ = [];
function $(ba) {
(ba.filhos || []).forEach(function (ca) {
if (ca.tag === "section" || x(ca, "pg") || x(ca, "tp-pg")) _.push(ca);
else if (ca.tag !== "#text" && ca.filhos && ca.filhos.length) $(ca);
});
}
$(Y);
var aa = { f: { fonte: this.fontes.texto, tamanho: 11, cor: this.cores.texto }, alTxt: undefined, alTit: undefined, corTitulo: this.cores.titulo, corTexto: this.cores.texto };
if (!_.length) { (Y.filhos || []).forEach(function (ba) { Z.bloco(ba, aa); }); return; }
_.forEach(function (ba, ca) {
var da = x(ba, "curta") || x(ba, "segue");
if (da) { } else if (ca) Z.corpo.push(M);
if (ba.attrs && ba.attrs.id) Z.marcas.pendentes.push(ba.attrs.id);
var ea = Z.contexto(ba, aa);
var fa = x(ba, "tp-cheia") || x(ba, "capa");
if (fa && !(ba.filhos || []).some(function (ga) { return x(ga, "tp-full") || x(ga, "tp-cc"); })) {
Z.capa(ba, ea);
return;
}
(ba.filhos || []).forEach(function (ga) { Z.bloco(ga, ea); });
});
};
var P = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
+ 'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
+ 'xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" '
+ 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
+ 'xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
var Q = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
function R(Y) {
function Z(_, $, aa, ba) {
return '<w:style w:type="paragraph" w:styleId="' + _ + '"><w:name w:val="' + $ + '"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>'
+ '<w:pPr><w:keepNext/><w:spacing w:before="' + ba + '" w:after="120"/></w:pPr>'
+ '<w:rPr><w:rFonts w:ascii="' + e(Y.fontes.titulo) + '" w:hAnsi="' + e(Y.fontes.titulo) + '" w:cs="' + e(Y.fontes.titulo) + '"/><w:b/><w:bCs/><w:color w:val="' + Y.cores.titulo + '"/><w:sz w:val="' + (aa * 2) + '"/><w:szCs w:val="' + (aa * 2) + '"/></w:rPr></w:style>';
}
return Q + '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
+ '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="' + e(Y.fontes.texto) + '" w:hAnsi="' + e(Y.fontes.texto) + '" w:cs="' + e(Y.fontes.texto) + '" w:eastAsia="' + e(Y.fontes.texto) + '"/><w:color w:val="' + Y.cores.texto + '"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="pt-BR"/></w:rPr></w:rPrDefault>'
+ '<w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
+ '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>'
+ Z("Heading1", "heading 1", 26, 0) + Z("Heading2", "heading 2", 17, 200) + Z("Heading3", "heading 3", 12.5, 160)
+ '<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>'
+ "</w:styles>";
}
function S() {
return Q + '<w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
+ '<w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="&#8226;"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/></w:rPr></w:lvl></w:abstractNum>'
+ '<w:abstractNum w:abstractNumId="1"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="%1."/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr></w:lvl></w:abstractNum>'
+ '<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num><w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num></w:numbering>';
}
function T(Y) {
var Z = {};
Y.media.forEach(function ($) { Z[$.tipo] = 1; });
var _ = '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>';
if (Z.png) _ += '<Default Extension="png" ContentType="image/png"/>';
if (Z.jpeg) _ += '<Default Extension="jpg" ContentType="image/jpeg"/>';
if (Z.gif) _ += '<Default Extension="gif" ContentType="image/gif"/>';
return Q + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' + _
+ '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
+ '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
+ '<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>'
+ '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'
+ '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>'
+ "</Types>";
}
function U() {
return Q + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
+ '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
+ '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'
+ '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>'
+ "</Relationships>";
}
function V(Y) {
var Z = Q + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
+ '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
+ '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>';
Y.rels.forEach(function (_) { Z += '<Relationship Id="' + _.id + '" Type="' + _.tipo + '" Target="' + e(_.alvo) + '"' + (_.externo ? ' TargetMode="External"' : "") + "/>"; });
return Z + "</Relationships>";
}
function W(Y) {
var Z = (c(Y.data) || "2026-01-01T00:00:00Z").replace(/\.\d+Z$/, "Z");
if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(Z)) Z = "2026-01-01T00:00:00Z";
return Q + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'
+ "<dc:title>" + e(c(Y.titulo) || "Proposta") + "</dc:title><dc:creator>" + e(c(Y.criador) || "") + "</dc:creator>"
+ '<dcterms:created xsi:type="dcterms:W3CDTF">' + e(Z) + '</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">' + e(Z) + "</dcterms:modified>"
+ "</cp:coreProperties>";
}
function X(Y) {
return Q + '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" '
+ 'xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>' + e(c(Y.aplicativo) || "OrçaPRO") + "</Application></Properties>";
}
b.deHtml = function (Y, Z) {
Z = Z || {};
var _ = new G(Z);
_.documento(b.arvore(Y));
if (_.marcas.pendentes.length) _.corpo.push(L({ depois: 0 }, _.tomarMarcas()));
var $ = _.corpo.join("");
if (!$) $ = L({}, I("(documento vazio)", _.fontes.texto ? { fonte: _.fontes.texto } : {}));
var aa = '<w:sectPr><w:pgSz w:w="' + _.pg.w + '" w:h="' + _.pg.h + '"' + (_.pg.deitado ? ' w:orient="landscape"' : "") + '/><w:pgMar w:top="' + _.pg.mt + '" w:right="' + _.pg.mr + '" w:bottom="' + _.pg.mb + '" w:left="' + _.pg.ml + '" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr>';
var ba = Q + "<w:document " + P + "><w:body>" + $ + aa + "</w:body></w:document>";
var ca = [
{ nome: "[Content_Types].xml", dados: T(_) },
{ nome: "_rels/.rels", dados: U() },
{ nome: "word/document.xml", dados: ba },
{ nome: "word/styles.xml", dados: R(_) },
{ nome: "word/numbering.xml", dados: S() },
{ nome: "word/_rels/document.xml.rels", dados: V(_) },
{ nome: "docProps/core.xml", dados: W(Z) },
{ nome: "docProps/app.xml", dados: X(Z) }
];
_.media.forEach(function (da) { ca.push({ nome: "word/media/" + da.nome, dados: da.dados }); });
return { bytes: b.zip(ca), avisos: _.avisos, partes: ca.map(function (da) { return da.nome; }), imagens: _.media.length };
};
b.nomeArquivo = function (Y) {
var Z = c(Y).replace(/\s+/g, " ").replace(/[\\\/:*?"<>|]+/g, "-").replace(/\s*[—–]\s*/g, " - ").replace(/^-+|-+$/g, "").trim();
if (!Z) Z = "Proposta";
if (Z.length > 120) Z = Z.slice(0, 120);
return Z + ".docx";
};
a.Docx = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : this);
