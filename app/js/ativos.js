/*RA:8c0932d4db61cc3ecf59f63fccee7f39:1c131365cb435e51ca24163648b14955*/
(function (a) {
"use strict";
var b = [
{ id: "reservatorios", rotulo: "Bombas, reservatórios e equipamentos hidráulicos", lote: true },
{ id: "equipclima", rotulo: "Climatização", lote: true },
{ id: "quadros", rotulo: "Quadros elétricos", lote: true },
{ id: "aparelhos", rotulo: "Louças e metais", lote: false },
{ id: "registros", rotulo: "Registros e válvulas", lote: false },
{ id: "luminarias", rotulo: "Luminárias", lote: false },
{ id: "portas", rotulo: "Portas", lote: false },
{ id: "janelas", rotulo: "Janelas", lote: false },
{ id: "coberturas", rotulo: "Coberturas", lote: false },
{ id: "outros", rotulo: "Outros equipamentos", lote: false }
];
var c = [["", "—"], ["nota", "Data da nota"], ["instalacao", "Data da instalação"], ["entrega", "Entrega da obra"], ["outra", "Outra data"]];
var d = [["", "—"], ["fabricante", "Fabricante (certificado ou manual)"], ["contrato", "Contrato"], ["norma", "Norma técnica"], ["responsavel", "Responsável técnico"]];
var e = [["ativo", "Em uso"], ["substituido", "Substituído"], ["retirado", "Retirado"]];
var f = {
vigente: { rotulo: "Em garantia", cor: 0x2f9e58 },
vencendo: { rotulo: "Garantia vencendo", cor: 0xe08a00 },
vencida: { rotulo: "Garantia vencida", cor: 0xd1332b },
pendente: { rotulo: "Garantia pendente", cor: 0x8a939b }
};
var g = 60;
var h = 60, i = 20, j = 600;
function k(na, oa) { na = (na == null) ? "" : String(na); na = na.replace(/[\u0000-\u001f]+/g, " ").trim(); return oa ? na.slice(0, oa) : na; }
function l(na) { var oa = {}; na.forEach(function (pa) { oa[pa.id === undefined ? pa[0] : pa.id] = 1; }); return oa; }
var m = l(b), n = l(c), o = l(d), p = l(e);
function q(na, oa) { return Object.prototype.hasOwnProperty.call(na, oa); }
function r(na) { var oa = {}; for (var pa in (na || {})) if (q(na, pa)) oa[pa] = na[pa]; return oa; }
function s(na) { var oa = k(na); return /^\d+$/.test(oa) ? parseInt(oa, 10) : NaN; }
function t(na, oa) {
for (var pa = 0; pa < na.length; pa++) {
if (na[pa].id === oa) return na[pa].rotulo;
if (na[pa][0] === oa) return na[pa][1];
}
return "";
}
function u(na) {
var oa = {}, pa = [];
(Array.isArray(na) ? na : []).forEach(function (qa) { qa = k(qa, 300); if (qa && !q(oa, qa)) { oa[qa] = 1; pa.push(qa); } });
return pa;
}
function v(na, oa) { return [31, (na % 4 === 0 && na % 100 !== 0) || na % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][oa - 1]; }
function w(na) {
var oa = String(na == null ? "" : na).match(/^(\d{4})-(\d{2})-(\d{2})$/);
if (!oa) return null;
var pa = +oa[1], qa = +oa[2], ra = +oa[3];
if (qa < 1 || qa > 12 || ra < 1 || ra > v(pa, qa)) return null;
return { a: pa, m: qa, d: ra };
}
function x(na) { return !!w(na); }
function y(na) { return na < 10 ? "0" + na : String(na); }
function z(na, oa) {
var pa = w(na); if (!pa) return "";
var qa = pa.a * 12 + (pa.m - 1) + oa, ra = Math.floor(qa / 12), sa = qa - ra * 12 + 1;
return ra + "-" + y(sa) + "-" + y(Math.min(pa.d, v(ra, sa)));
}
function A(na, oa) {
var pa = w(na), qa = w(oa); if (!pa || !qa) return NaN;
return Math.round((Date.UTC(qa.a, qa.m - 1, qa.d) - Date.UTC(pa.a, pa.m - 1, pa.d)) / 86400000);
}
function B() { var na = new Date(); return na.getFullYear() + "-" + y(na.getMonth() + 1) + "-" + y(na.getDate()); }
function C(na) { var oa = w(na); return oa ? y(oa.d) + "/" + y(oa.m) + "/" + oa.a : ""; }
function D(na) {
var oa = r(na), pa = s(oa.qtd), qa = s(oa.garantiaMeses), ra = s(oa.notaItem);
oa.obraId = k(oa.obraId, 80); oa.obraNome = k(oa.obraNome, 160);
oa.nome = k(oa.nome, 160);
oa.categoria = q(m, oa.categoria) ? oa.categoria : "outros";
oa.qtd = pa >= 1 ? pa : 1;
oa.chaves = u(oa.chaves);
oa.chavesAntigas = u(oa.chavesAntigas).slice(-i);
["pavimento", "ambiente", "marca", "modelo", "serie"].forEach(function (sa) { oa[sa] = k(oa[sa], 120); });
oa.fornecedorId = k(oa.fornecedorId, 80); oa.fornecedorNome = k(oa.fornecedorNome, 160);
oa.notaId = k(oa.notaId, 80); oa.notaItem = oa.notaId && ra >= 1 ? ra : 0;
oa.instaladoEm = x(oa.instaladoEm) ? oa.instaladoEm : ""; oa.instaladoPor = k(oa.instaladoPor, 160);
oa.garantiaMeses = qa >= 0 ? Math.min(qa, j) : 0;
oa.garantiaInicio = x(oa.garantiaInicio) ? oa.garantiaInicio : "";
oa.garantiaBase = q(n, oa.garantiaBase) ? oa.garantiaBase : "";
oa.garantiaFonte = q(o, oa.garantiaFonte) ? oa.garantiaFonte : "";
oa.garantiaRef = k(oa.garantiaRef, 200);
oa.docIds = u(oa.docIds);
oa.situacao = q(p, oa.situacao) ? oa.situacao : "ativo";
oa.substituidoPor = k(oa.substituidoPor, 80);
oa.obs = k(oa.obs, 1000);
oa.hist = E(Array.isArray(oa.hist) ? oa.hist : []);
return oa;
}
function E(na) { return na.length > h ? [na[0]].concat(na.slice(na.length - h + 1)) : na.slice(); }
function F(na, oa, pa, qa, ra) {
var sa = r(na);
sa.hist = E((Array.isArray(sa.hist) ? sa.hist : []).concat([{ em: k(ra, 40), por: k(pa, 120), acao: k(oa, 60), detalhe: k(qa, 300) }]));
return sa;
}
function G(na) { var oa = k(na), pa = oa.indexOf("::"); return pa <= 0 || oa.length <= pa + 2 || oa.slice(pa + 2, pa + 6) === "eid:"; }
function H(na) { return !!na && (na.situacao || "ativo") === "ativo"; }
function I(na) {
var oa = {};
(na || []).forEach(function (pa) { if (H(pa)) u(pa.chaves).forEach(function (qa) { if (!q(oa, qa)) oa[qa] = pa.id; }); });
return oa;
}
var J = "Esta peça veio sem identidade no IFC. A ligação se perderia na próxima versão do arquivo. " +
"Peça ao projetista um IFC com GlobalId, ou salve a ficha sem lugar no 3D.";
function K(na, oa, pa) {
var qa = oa || [];
for (var ra = 0; ra < qa.length; ra++) if (qa[ra] && qa[ra].id !== pa && H(qa[ra]) && u(qa[ra].chaves).indexOf(na) >= 0) return qa[ra];
return null;
}
function L(na, oa, pa) {
var qa = k(oa, 300);
if (G(qa)) return { ok: false, reg: na, motivo: J };
if (u(na.chaves).indexOf(qa) >= 0) return { ok: true, reg: r(na), motivo: "" };
var ra = K(qa, pa, na.id);
if (ra) return { ok: false, reg: na, fichaId: ra.id, motivo: "Esta peça já está na ficha \u201C" + k(ra.nome) + "\u201D." };
var sa = r(na);
sa.chaves = u(sa.chaves).concat([qa]);
sa.chavesAntigas = u(sa.chavesAntigas).filter(function (ta) { return ta !== qa; });
return { ok: true, reg: sa, motivo: "" };
}
function M(na, oa) {
var pa = k(oa, 300), qa = u(na.chaves);
if (qa.indexOf(pa) < 0) return { ok: false, reg: na, motivo: "Esta peça não está ligada a esta ficha." };
var ra = r(na);
ra.chaves = qa.filter(function (sa) { return sa !== pa; });
ra.chavesAntigas = u(u(ra.chavesAntigas).filter(function (sa) { return sa !== pa; }).concat([pa])).slice(-i);
return { ok: true, reg: ra, motivo: "" };
}
function N(na, oa, pa) {
pa = pa || {};
if (!H(na)) return { ok: false, motivo: "Só dá para substituir equipamento em uso." };
if (!oa || !k(oa.id) || oa.id === na.id) return { ok: false, motivo: "A ficha nova precisa de identidade própria." };
var qa = r(na), ra = r(oa);
ra.chaves = u(qa.chaves);
ra.chavesAntigas = [];
["obraId", "obraNome", "pavimento", "ambiente"].forEach(function (sa) { if (!k(ra[sa])) ra[sa] = qa[sa]; });
ra.situacao = "ativo"; ra.substituidoPor = "";
qa.chavesAntigas = u(u(qa.chavesAntigas).concat(u(qa.chaves))).slice(-i);
qa.chaves = []; qa.situacao = "substituido"; qa.substituidoPor = ra.id;
qa = F(qa, "substituído", pa.por, "Por: " + k(ra.nome), pa.em);
ra = F(ra, "criada", pa.por, "No lugar de: " + k(qa.nome), pa.em);
return { ok: true, antiga: D(qa), nova: D(ra), motivo: "" };
}
function O(na, oa) {
na = na || {}; oa = oa || {};
var pa = [];
function qa(ra, sa) { pa.push({ campo: ra, msg: sa }); }
if (!k(na.nome)) qa("nome", "Dê um nome ao equipamento.");
if (na.qtd !== undefined && na.qtd !== "" && !(s(na.qtd) >= 1)) qa("qtd", "A quantidade é um número inteiro, de 1 em diante.");
if (na.garantiaMeses !== undefined && na.garantiaMeses !== "" && !(s(na.garantiaMeses) >= 0 && s(na.garantiaMeses) <= j)) qa("garantiaMeses", "A garantia é em meses inteiros, até " + j + ".");
[["instaladoEm", "A data de instalação não existe."], ["garantiaInicio", "A data de início da garantia não existe."]].forEach(function (ra) {
if (k(na[ra[0]]) && !x(k(na[ra[0]]))) qa(ra[0], ra[1]);
});
if (s(na.notaItem) >= 1) {
if (!k(na.notaId)) qa("notaItem", "Escolha a nota antes do item.");
else if (oa.nota && !(oa.nota.itens || []).some(function (ra) { return s(ra && ra.numero) === s(na.notaItem); })) qa("notaItem", "Este item não existe na nota escolhida.");
}
if ((na.situacao || "ativo") === "ativo") u(na.chaves).forEach(function (ra) {
if (G(ra)) { qa("chaves", J); return; }
var sa = K(ra, oa.fichas, na.id);
if (sa) qa("chaves", "A peça já está na ficha \u201C" + k(sa.nome) + "\u201D.");
});
return { ok: !pa.length, erros: pa };
}
function P(na, oa) {
if (na.garantiaBase !== "entrega") return x(na.garantiaInicio) ? na.garantiaInicio : "";
if (oa) return x(oa.entregaEm) ? oa.entregaEm : "";
return x(na.garantiaInicio) ? na.garantiaInicio : "";
}
function Q(na, oa, pa) {
na = na || {};
var qa = s(na.garantiaMeses), ra = P(na, oa), sa = x(pa) ? pa : B(), ta = [];
if (!(qa >= 1)) ta.push("o prazo");
if (!ra) ta.push(na.garantiaBase === "entrega" ? "a data de entrega da obra" : "a data de início");
if (!k(na.garantiaFonte) || !q(o, na.garantiaFonte)) ta.push("a fonte do prazo");
if (ta.length) return { estado: "pendente", inicio: ra, ate: "", dias: null, motivo: "Falta " + S(ta) + "." };
var ua = z(ra, qa), va = A(sa, ua);
return { estado: va < 0 ? "vencida" : va <= g ? "vencendo" : "vigente", inicio: ra, ate: ua, dias: va, motivo: "" };
}
function R(na) {
var oa = na && na.ate ? C(na.ate) : ""; if (!oa) return f[(na && na.estado) || "pendente"].rotulo;
return na.estado === "vencida" ? "Garantia vencida em " + oa : na.estado === "vencendo" ? "Garantia vence em " + oa : "Em garantia até " + oa;
}
function S(na) { return na.length < 2 ? (na[0] || "") : na.slice(0, -1).join(", ") + " e " + na[na.length - 1]; }
function T(na, oa) {
var pa = r(na);
if (pa.garantiaBase === "entrega" && oa && x(oa.entregaEm)) pa.garantiaInicio = oa.entregaEm;
if (oa && k(oa.nome)) pa.obraNome = k(oa.nome, 160);
return pa;
}
function U(na, oa) {
na = na || {}; oa = oa || {};
var pa = [], qa = Q(na, oa.obra, oa.hoje);
if (!k(na.marca) && !k(na.modelo)) pa.push("Falta marca e modelo.");
if (!k(na.instaladoEm)) pa.push("Falta a data de instalação.");
if (qa.estado === "pendente") pa.push("Garantia: " + qa.motivo.charAt(0).toLowerCase() + qa.motivo.slice(1));
if (!k(na.notaId)) pa.push("Sem nota fiscal ligada.");
if (!u(na.docIds).length) pa.push("Sem manual ou termo de garantia.");
if (!u(na.chaves).length && H(na)) pa.push(u(na.chavesAntigas).length ? "Desligada da peça do modelo: confira e ligue de novo." : "Sem lugar no 3D.");
return pa;
}
var V = [
[/^IFC(PUMP|TANK|FLOWTREATMENTDEVICE)/, "reservatorios"],
[/^IFC(UNITARYEQUIPMENT|AIRTOAIRHEATRECOVERY|FAN|COIL|CHILLER|COMPRESSOR|HEATEXCHANGER|EVAPORATIVECOOLER|EVAPORATOR|CONDENSER|COOLINGTOWER|COOLEDBEAM|SPACEHEATER|BOILER)/, "equipclima"],
[/^IFC(ELECTRICDISTRIBUTIONBOARD|ELECTRICDISTRIBUTIONPOINT|ELECTRICFLOWSTORAGEDEVICE)/, "quadros"],
[/^IFC(ELECTRICGENERATOR|ELECTRICMOTOR|SOLARDEVICE|TRANSFORMER|TRANSPORTELEMENT)/, "outros"],
[/^IFCSANITARYTERMINAL/, "aparelhos"], [/^IFCVALVE/, "registros"], [/^IFC(LIGHTFIXTURE|LAMP)/, "luminarias"],
[/^IFCDOOR/, "portas"], [/^IFCWINDOW/, "janelas"], [/^IFCROOF/, "coberturas"]
];
var W = /^IFC(FLOWMOVINGDEVICE|ENERGYCONVERSIONDEVICE|BUILDINGELEMENTPROXY|FLOWTERMINAL|FLOWCONTROLLER|DISTRIBUTIONELEMENT|DISTRIBUTIONFLOWELEMENT|DISCRETEACCESSORY|ELECTRICALELEMENT|EQUIPMENTELEMENT|FURNISHINGELEMENT)/;
var X = /^IFCFLOWSTORAGEDEVICE/;
var Y = /^(base|suporte|apoio|tampa|abrigo)\b/;
var Z = [
[/\b(condensador\w*|evaporador\w*|split|ar condicionado|cassete|fan ?coil|chiller|vrf|exaustor\w*|ventilador\w*)\b/, "equipclima"],
[/\b(bomba\w*|motobomba\w*|pressurizador\w*|reservatorio\w*|caixa d agua|cisterna\w*|aquecedor\w*|boiler\w*|filtro\w*)\b/, "reservatorios"],
[/\b(quadro (eletrico|de distribuicao|geral|de luz|de medicao)|qdc?\d*|qgbt|centro de medicao)\b/, "quadros"],
[/\b(elevador\w*|plataforma elevatoria|gerador\w*|nobreak\w*|inversor\w*|portao (eletronico|automatico)|motor de portao)\b/, "outros"],
[/\b(bacia sanitaria|vaso sanitario|mictorio\w*|lavatorio\w*|chuveiro\w*|ducha\w*|torneira\w*)\b/, "aparelhos"],
[/^(banheira|spa|ofuro)\b/, "reservatorios"],
[/^(geladeira|refrigerador|freezer|adega|cooktop|fogao|forno|torre quente|micro ondas|coifa|depurador|lava (e seca|loucas|roupas)|lavadora|secadora|maquina de lavar)\b/, "outros"]
];
function _(na) {
na = k(na).toLowerCase();
if (na.normalize) na = na.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
return na.replace(/[^a-z0-9]+/g, " ").trim();
}
function $(na) {
var oa = k(na && na.tipo).toUpperCase(), pa;
for (pa = 0; pa < V.length; pa++) if (V[pa][0].test(oa)) return { id: V[pa][1], certeza: true };
var qa = X.test(oa); if (!qa && !W.test(oa)) return null;
var ra = _([na.familia, na.tipoNome, na.nome].join(" "));
if (!Y.test(ra)) for (pa = 0; pa < Z.length; pa++) if (Z[pa][0].test(ra)) return { id: Z[pa][1], certeza: qa };
return qa ? { id: "outros", certeza: false, semNome: true } : null;
}
var aa = {
marca: /^(manufacturer|fabricante|marca)$/, modelo: /^(model ?label|model ?reference|modelo do fabricante|modelo)$/,
serie: /^(serial ?number|numero de serie|n de serie)$/, ambiente: /^(space|room ?name|ambiente)$/
};
function ba(na, oa) {
var pa = k(na && na.nome, 300), qa = k(na && na.id), ra = (oa && oa.valores) || {}, sa;
if (qa) ["(" + qa + ")", "(sintética " + qa + ")", "(sintético " + qa + ")"].forEach(function (ta) { if (pa.slice(-ta.length) === ta) pa = pa.slice(0, -ta.length).trim(); });
if (!na || !na.familia || typeof na.familia !== "object") return { nome: pa, familia: "", tipoNome: "", marca: "", modelo: "" };
sa = pa.indexOf(" : ");
return { nome: sa > 0 ? pa.slice(0, sa) : pa, familia: sa > 0 ? pa.slice(0, sa) : pa, tipoNome: sa > 0 ? pa.slice(sa + 3) : "", marca: ca(ra.Fabricante), modelo: ca(ra.Codigo) || ca(ra.Modelo) };
}
function ca(na) { na = k(na, 120); var oa = _(na); return !oa || /^(n a|nao informado|none|null|unset|undefined|default|generico|sem (produto|marca|fabricante|modelo)\b.*)$/.test(oa) ? "" : na; }
function da(na, oa) {
var pa = r(na), qa;
(oa || []).forEach(function (ra) {
var sa = "", ta = false;
((ra && ra.props) || []).forEach(function (ua) {
var va = _(ua && ua.n), wa = ca(ua && ua.v); if (!wa) return;
if (va === "codigo") sa = wa; if (aa.marca.test(va)) ta = true;
for (qa in aa) if (q(aa, qa) && !k(pa[qa]) && aa[qa].test(va)) pa[qa] = wa;
});
if (sa && ta && !k(pa.modelo)) pa.modelo = sa;
});
pa.nomeFicha = fa(pa.nome || pa.familia);
return pa;
}
function ea(na) { na = k(na, 300); var oa = na.indexOf(" : "); return oa > 0 ? na.slice(oa + 3) : ""; }
function fa(na) { return k(na, 300).split(" : ")[0].slice(0, 160).replace(/:\d{3,}$/, "").replace(/^([^:]+):\1$/, "$1").replace(/:/g, " "); }
function ga(na, oa, pa) {
var qa = I(oa), ra = {}, sa = [], ta = { semIdentidade: 0, jaTemFicha: 0 }, ua = null, va = {};
if (pa) { ua = {}; pa.forEach(function (za) { ua[za] = 1; }); }
(na || []).forEach(function (za) {
var Aa = $(za); if (!Aa || (ua && !ua[Aa.id])) return;
if (!za.chave || za.instavel || G(za.chave)) { ta.semIdentidade++; return; }
if (q(va, za.chave)) return; va[za.chave] = 1;
if (q(qa, za.chave)) { ta.jaTemFicha++; return; }
var Ba = (ea(za.nome) && fa(za.nome)) || fa(za.familia) || fa(za.nome) || k(za.tipoNome) || t(b, Aa.id);
var Ca = k(za.tipoNome) || ea(za.nome), Da = Aa.id + "|" + _(Ba) + "|" + _(Ca);
if (!q(ra, Da)) {
ra[Da] = { id: Da, categoria: Aa.id, nome: Ba, tipoNome: Ca, certeza: Aa.certeza, semNome: !!Aa.semNome, marcado: false, pecas: [] };
sa.push(Da);
}
if (!Aa.certeza) ra[Da].certeza = false;
ra[Da].pecas.push(za);
});
var wa = {}, xa = {};
b.forEach(function (za, Aa) { wa[za.id] = za.lote; xa[za.id] = Aa; });
var ya = sa.map(function (za) { var Aa = ra[za]; Aa.marcado = !!(wa[Aa.categoria] && Aa.certeza); return Aa; });
ya.sort(function (za, Aa) { return xa[za.categoria] - xa[Aa.categoria] || (za.nome < Aa.nome ? -1 : za.nome > Aa.nome ? 1 : 0); });
return { grupos: ya, fora: ta };
}
function ha(na, oa) {
var pa = k(na[0] && na[0][oa]);
return na.every(function (qa) { return k(qa[oa]) === pa; }) ? pa : "";
}
function ia(na, oa, pa) {
pa = pa || {};
var qa = I(pa.fichas), ra = [];
function sa(ta, ua, va) {
var wa = { id: pa.novoId(), obraId: pa.obraId, obraNome: pa.obraNome, nome: ua, categoria: ta.categoria, qtd: va.length, situacao: "ativo",
chaves: va.map(function (za) { return za.chave; }) };
["pavimento", "ambiente", "marca", "modelo", "serie"].forEach(function (za) { wa[za] = ha(va, za); });
var xa = va[0] && va[0].daFamilia, ya; if (xa && va.every(function (za) { return JSON.stringify(za.daFamilia) === JSON.stringify(xa); })) for (ya in xa) if (q(xa, ya)) wa[ya] = xa[ya];
ra.push(D(F(wa, "criada", pa.por, "A partir do modelo", pa.em)));
}
(na || []).forEach(function (ta) {
var ua = (ta.pecas || []).filter(function (va) {
if (!va.chave || va.instavel || G(va.chave) || q(qa, va.chave)) return false;
qa[va.chave] = 1; return true;
});
if (!ua.length) return;
if ((ta.modo || oa) === "uma-por-grupo") { sa(ta, ta.nome, ua); return; }
ua.forEach(function (va, wa) { sa(ta, ua.length > 1 ? ta.nome + " " + (wa + 1) : ta.nome, [va]); });
});
return ra;
}
function ja(na, oa, pa) {
var qa = { mapa: {}, contagem: { vigente: 0, vencendo: 0, vencida: 0, pendente: 0 }, semLugar: 0 };
(na || []).forEach(function (ra) {
if (!H(ra)) return;
var sa = Q(ra, oa, pa).estado, ta = u(ra.chaves);
qa.contagem[sa]++;
if (!ta.length) qa.semLugar++;
ta.forEach(function (ua) { qa.mapa[ua] = f[sa].cor; });
});
return qa;
}
function ka(na, oa) {
var pa = {}; (oa || []).forEach(function (qa) { pa[k(qa)] = 1; });
return (na || []).filter(H).map(function (qa) {
return { ficha: qa, perdidas: u(qa.chaves).filter(function (ra) { return q(pa, ra); }) };
}).filter(function (qa) { return qa.perdidas.length; });
}
function la(na, oa, pa, qa) {
na = na || {};
var ra = Q(na, oa, pa);
var sa = { id: k(na.id), nome: k(na.nome), categoria: k(na.categoria), qtd: s(na.qtd) >= 1 ? s(na.qtd) : 1, pavimento: k(na.pavimento),
ambiente: k(na.ambiente), marca: k(na.marca), modelo: k(na.modelo), instaladoEm: k(na.instaladoEm), garantia: ra.estado, garantiaAte: ra.ate };
if (qa && qa.serie) sa.serie = k(na.serie);
return sa;
}
var ma = {
CATEGORIAS: b, BASES: c, FONTES: d, SITUACOES: e, ESTADOS: f, AVISO_DIAS: g, MAX_HIST: h,
MAX_ANTIGAS: i, SEM_IDENTIDADE: J,
rotulo: t, dataOk: x, somarMeses: z, diasEntre: A, hojeLocal: B, dataBR: C,
normalizar: D, validar: O, garantia: Q, textoGarantia: R, congelarEntrega: T, pendencias: U, evento: F,
ehAtiva: H, chaveInstavel: G, porChave: I, ligar: L, desligar: M, substituir: N,
categoriaDaPeca: $, daPeca: da, nativa: ba, candidatos: ga, emLote: ia, pintura: ja, afetadas: ka, paraLink: la
};
if (typeof module !== "undefined" && module.exports) module.exports = ma;
a.Ativos = ma;
})(typeof window !== "undefined" ? window : this);
