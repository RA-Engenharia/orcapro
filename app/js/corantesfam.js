/*RA:716b039956804e65eae0b8b56c4b594a:93928b9c0bf0343ddd012a5154d52f26*/
(function (a) {
"use strict";
var b = ["Acabamento", "Estrutura", "Detalhe"];
var c = ["tecido terracota","madeira freijo","tecido grafite","metal preto","tecido bege","mdf freijo","tecido off-white","mdf off-white","tecido rosa","inox","couro sintetico preto","laca bege","tecido cinza","laca cinza","mdf grafite","mdf carvalho","couro marrom","laca grafite","tecido verde","madeira nogueira","tecido azul","couro preto","mdf nogueira","tecido linho","palha natural","couro caramelo","colchao","plástico preto","madeira clara","mdf preto"];
var d = {
"banqueta-bancada": {
"banqueta-bancada-unimovel-aco-encosto": "||0.1",
"banqueta-bancada-artefamol-new-dubai": "2.2||0.1",
"banqueta-bancada-tokstok-fabric": "||0.3",
"banqueta-bancada-shangai-belle2": "||4.1",
"banqueta-bancada-arkell-laura": "||0.1",
"banqueta-bancada-tokstok-texas": "|3.3|0.3",
"banqueta-bancada-tokstok-skand": "|5.5|0.5",
"banqueta-bancada-cra-file": "||0.1",
"banqueta-bancada-modern-kayla": "6.7|3.3|0.3",
"banqueta-bancada-tokstok-prosa": "8.8|3.3|0.3",
"banqueta-bancada-tokstok-bent": "|9.9|0.9",
"banqueta-bancada-yescasa-nice": "10.10||0.1",
"banqueta-bancada-loft7-eiffel": "|3.3|0.3",
"banqueta-bancada-tokstok-gipsy": "10.10||0.1",
"banqueta-bancada-cabecasa-tie-encosto": "|5.5|0.5",
"banqueta-bancada-tokstok-ares-palhinha": "4.4|3.3|0.3",
"banqueta-bancada-imperio-allegra": "4.11|3.3|0.1",
"banqueta-bancada-loft7-cassia": "6.7||0.1",
"banqueta-bancada-tokstok-sela": "|3.3|0.2",
"banqueta-bancada-tokstok-discus": "2.2||0.1",
"banqueta-bancada-mobly-kaila": "6.7||0.1",
"banqueta-bancada-zurc-gaia": "|3.3|0.3",
"banqueta-bancada-lyam-betta": "|3.3|0.3",
"banqueta-bancada-mobly-arm": "12.13|14.14|0.14"
},
"beliche-cama-infantil": {
"cama-junior-tokstok-saui-78": "15.15|3.15|15.15",
"bicama-oppa-serra-78": "15.15|3.15|15.15",
"beliche-oppa-astro-88": "15.15|3.15|15.15",
"cama-beliche-tokstok-newlink-98": "15.15|3.15|15.15",
"cama-beliche-tokstok-woodhome-78": "15.15|3.15|15.15"
},
"cabeceira-painel": {
"cabeceira-painel-oppa-serena-casal-140": "|3.15|15.16",
"cabeceira-painel-tokstok-urca-palhinha": "|3.5|5.16",
"cabeceira-painel-tokstok-resting-casal": "|3.1|5.16",
"cabeceira-painel-tokstok-pauta-casal": "|3.15|15.16",
"cabeceira-painel-tokstok-regence-casal": "|3.15|15.16",
"cabeceira-painel-tebarrot-havana-casal": "|3.5|5.16",
"cabeceira-painel-oppa-serena-queen-160": "|3.15|15.16",
"cabeceira-painel-tokstok-quester-casal": "|3.15|15.4",
"cabeceira-painel-tokstok-nordic-casal": "|3.15|15.16",
"cabeceira-painel-oppa-serena-king-195": "|3.15|15.16",
"cabeceira-painel-oppa-bali-extensivel": "|3.15|15.16",
"cabeceira-painel-modern-frida-extensivel": "|3.5|5.16"
},
"cadeira-escritorio-giratoria": {
"cadeira-giratoria-stilos-back-system-job": "|3.3|0.2",
"cadeira-giratoria-tokstok-diner": "2.2||0.2",
"cadeira-giratoria-tokstok-job": "||0.10",
"cadeira-giratoria-tokstok-easy": "2.17||0.17",
"cadeira-giratoria-tokstok-kind": "2.2||0.2",
"cadeira-giratoria-tokstok-premier-alta": "2.2||0.17",
"cadeira-giratoria-nagano-mesh-executiva": "||0.2",
"cadeira-giratoria-tokstok-concept": "||0.12",
"escr-hermanmiller-zeph-com-braco": "12.13|3.3|0.13",
"cadeira-giratoria-rivatti-cadis-diretor": "||0.2",
"cadeira-giratoria-roal-new-opus-relax": "|3.3|0.18",
"cadeira-giratoria-tokstok-web": "|3.3|0.2",
"cadeira-giratoria-tokstok-bot": "||0.2",
"escr-hermanmiller-sayl": "6.6|3.3|0.6",
"cadeira-giratoria-fox-f161": "|3.3|0.2",
"cadeira-giratoria-rivatti-lisboa-diretor-couro": "||0.19",
"cadeira-giratoria-tokstok-bytes": "|3.3|0.2",
"cadeira-giratoria-cavaletti-yon-47301": "|9.9|0.20",
"cadeira-giratoria-flexform-plus": "|3.3|0.12",
"cadeira-giratoria-flexform-plimode": "||0.20",
"cadeira-giratoria-flexform-duke": "||0.21",
"cadeira-giratoria-frisokar-job": "||0.12",
"escr-hermanmiller-setu": "||0.6",
"cadeira-giratoria-tokstok-webz-i": "||0.2",
"cadeira-giratoria-fratini-melbourne-presidente": "||0.10",
"cadeira-giratoria-tokstok-insight": "|3.3|0.2",
"cadeira-giratoria-tokstok-adjust": "|3.3|0.2",
"cadeira-giratoria-fratini-shanghai-diretor": "|5.5|0.2",
"cadeira-giratoria-tokstok-next": "|3.3|0.2",
"cadeira-giratoria-tokstok-sync": "|3.3|0.12",
"cadeira-giratoria-tokstok-jeff": "|3.3|0.12",
"escr-hermanmiller-mirra2-triflex": "||0.12",
"cadeira-giratoria-flexform-dot": "||0.2",
"cadeira-giratoria-tokstok-settings": "|3.3|0.12",
"escr-hermanmiller-aeron-b": "||0.12",
"cadeira-giratoria-tokstok-round": "|3.3|0.2",
"cadeira-giratoria-frisokar-addit-diretor": "||0.2",
"cadeira-giratoria-tokstok-lavoro": "2.2||0.17",
"escr-hermanmiller-embody": "6.6|9.9|0.6"
},
"cadeira-jantar": {
"cadjantar-dpot-girafa": "|22.22|",
"cadeira-jantar-mobly-dior-cristal": "12.3||",
"cadeira-jantar-tokstok-texas": "|3.3|",
"cadeira-jantar-tokstok-atom": "2.21||0.3",
"cadeira-jantar-tokstok-talk-empilhavel": "2.21||",
"cadeira-jantar-tokstok-prosa": "|3.3|",
"cadeira-jantar-tokstok-viernes-palhinha": "2.21||",
"cadeira-jantar-granbelo-veiga-g78": "|14.14|",
"cadeira-jantar-mobly-viola": "|5.5|",
"cadeira-jantar-malube-rubi-palha": "23.24|5.5|",
"cadeira-jantar-dunamobi-bali": "|22.22|",
"cadeira-jantar-tokstok-ares-palhinha": "4.21|3.3|",
"jantar-hermanmiller-eames-plastico-moldado": "12.13||",
"cadeira-jantar-tokstok-skand": "|3.3|",
"cadeira-jantar-tokstok-bossa-palhinha": "4.21|3.3|",
"cadeira-jantar-cabecasa-tie-kit4": "23.24|15.15|",
"cadeira-jantar-tokstok-tango": "2.21|3.3|0.3",
"cadjantar-lider-poema": "12.21|3.3|",
"cadeira-jantar-difranco-alice": "25.15|15.15|",
"cadeira-jantar-cercatto-rohe": "|15.15|",
"cadeira-jantar-tokstok-marai": "4.21|3.3|",
"cadjantar-etel-iporanga": "12.21|3.3|",
"cadeira-jantar-newgreen-katrina": "2.21||0.3",
"cadeira-jantar-dunamobi-mariana-giratoria": "|22.22|",
"cadeira-jantar-estilomoveis-helen": "|5.5|",
"cadeira-jantar-yescasa-anne": "|15.15|",
"cadjantar-breton-bolero": "|15.15|",
"cadjantar-lider-neo-giratoria": "12.21|3.3|",
"cadjantar-sierra-quintana-3397": "|5.5|",
"jantar-hermanmiller-eames-plywood-dcw": "|3.3|",
"cadeira-jantar-divinidecor-essencial": "|15.15|",
"cadeira-jantar-mobillare-isis-kit2": "0.21|3.3|",
"cadeira-jantar-ccs-lina-courissimo": "|22.22|"
},
"cadeira-visitante-fixa": {
"cadeira-visitante-plaxmetal-niala": "2.17||",
"cadeira-visitante-lyam-kimi-p03": "12.13||",
"cadeira-visitante-plaxmetal-beezi-4pes": "2.17||",
"visit-breton-le-mans-office": "|5.5|",
"cadeira-visitante-masticmol-2000-empilhavel": "2.17||",
"cadeira-visitante-wave-pierre-w120a": "2.2||",
"cadeira-visitante-waw-mesh-fixa": "2.2||"
},
"cama-casal": {
"cama-casal-veneza-flutuante-led": "|3.11|",
"cama-casal-oppa-habitual": "12.13|3.13|12.13",
"cama-casal-tokstok-maboo-138": "2.17|3.17|2.17",
"cama-breton-afeto": "|3.1|",
"cama-casal-tokstok-patente-138": "12.13|3.13|12.13",
"cama-casal-tokstok-vila-138": "12.13|3.13|12.13",
"cama-casal-tokstok-tinto-high-138": "6.7|3.7|6.7",
"cama-casal-tokstok-skand-138": "2.17|3.17|2.17",
"cama-lider-shape-casal-138": "|3.1|",
"cama-casal-tokstok-mandu-gavetas-138": "12.13|3.13|",
"cama-casal-oppa-siena-estofada": "|3.1|",
"cama-casal-tokstok-sox-138": "4.11|3.11|"
},
"cama-king": {
"cama-king-abmaza-osaka-flutuante": "|3.11|",
"cama-king-lyam-sunem-courissimo": "|15.1|",
"cama-king-oppa-vale": "12.13|3.13|12.13",
"cama-lider-shape-king-193": "|3.1|",
"cama-king-oppa-siena-estofada": "|3.1|",
"cama-sierra-carrara-king-3546k": "12.13|5.13|"
},
"cama-queen": {
"cama-queen-oppa-vale": "12.13|3.13|12.13",
"cama-lider-shape-queen-158": "|3.1|",
"cama-queen-oppa-siena-estofada": "|3.1|",
"cama-sierra-carrara-queen-3546q": "12.13|5.13|"
},
"cama-solteiro": {
"cama-solteiro-tokstok-joker-88": "6.7|3.3|6.7",
"cama-solteiro-tokstok-maboo-88": "2.17|3.17|2.17",
"cama-solteiro-tokstok-flat-88": "2.17||2.17",
"cama-solteiro-tokstok-vila-88": "12.13|3.13|12.13",
"cama-solteiro-tokstok-tinto-88": "12.13|3.13|12.13",
"cama-solteiro-oppa-habitual-88": "12.13|3.13|12.13",
"cama-solteiro-tokstok-skand-98": "2.17|3.17|2.17"
},
"colchao": {
"colchao-ortobom-iso100-solteiro-18": "||0.26",
"colchao-kinghouse-solteirao-19": "||0.26",
"colchao-inducol-qatar-casal-22": "||0.26",
"colchao-yescasa-d28-casal-17": "||0.26",
"colchao-ortobom-airtech-casal-25": "||0.26",
"colchao-herval-essenza-casal-29": "||0.26",
"colchao-cabecasa-herval-cronos-casal-28": "||0.26",
"colchao-probel-queen-30": "||0.26",
"colchao-gazin-tower-queen-34": "||0.26"
},
"maca-consultorio-mesa-clinica": {
"maca-metalsolution-ginecologica-gaveta": "4.4|9.9|",
"maca-metalsolution-pediatrica-135x55": "2.2|3.3|",
"maca-metalsolution-mesa-exame-180x55": "4.4|3.3|",
"maca-santobox-premium": "|3.3|",
"maca-grandbelo-g83-lash-180x60": "|9.9|",
"maca-paro-eduarda-60x182": "|3.3|",
"maca-lorben-portatil-dobravel": "6.6|3.3|",
"maca-estopar-botone-60x200": "|3.19|",
"maca-paro-marta-64x190": "12.12|3.19|",
"maca-barelle-portatil-80-regulavel": "4.4|3.3|"
},
"poltrona": {
"poltrona-tokstok-leo-tauari": "12.13|3.3|",
"poltrona-oppa-mocca-pinhao": "|3.3|",
"poltrona-tokstok-bossa-nova-nozes-bege": "|3.3|",
"poltrona-oppa-asa-cinza": "|3.3|",
"poltrona-oppa-enlace-areia": "|3.3|",
"poltrona-tokstok-win-camelo": "|3.3|",
"poltrona-oppa-lana-verde": "|3.3|",
"poltrona-hermanmiller-eames-lounge-otomana": "|3.3|",
"poltrona-vissoto-charles-eames-couro-preto": "|3.3|",
"poltrona-breton-franz": "|5.5|",
"poltrona-dpot-mole": "|5.5|"
},
"poltrona-externa-espreguicadeira": {
"poltrona-lvmoveis-naval-corda-nautica": "2.2|9.9|0.9",
"poltrona-acesse-porto": "12.12|9.9|0.12",
"espreguicadeira-voratto-fresia": "|9.9|0.18",
"espreguicadeira-sarah-moveis-180": "|9.9|0.27",
"espreguicadeira-athenas-liz-luxo": "|9.9|0.12",
"esp-breton-lombok": "|9.9|0.24",
"poltext-tidelli-caraiva-3701": "|3.3|0.12",
"poltrona-acesse-santiago": "|9.9|0.9",
"poltext-butzke-vila-rica": "|3.3|0.12",
"esp-tidelli-padang-6708": "|3.3|0.24",
"esp-butzke-bali": "|3.3|0.27",
"esp-tidelli-beach-4308fd": "|9.9|0.12",
"poltext-tidelli-marco-2901": "|3.3|0.12",
"poltext-butzke-maiorca": "|3.3|0.12",
"esp-butzke-ibiza": "|3.3|0.24",
"esp-tidelli-caraiva-3708": "|3.3|0.12",
"poltext-sierra-morel-5095-1": "|9.9|0.12",
"poltext-tidelli-soft-5701": "|3.3|0.12",
"esp-dpot-chaise-timbo": "|5.5|0.24",
"esp-lider-daybed-ploc-140": "|3.3|0.24"
},
"puff-banco": {
"puff-tokstok-taboa-redondo-70": "|15.28|",
"puff-sallarhome-bella-bau-90": "|15.15|",
"banco-hermanmiller-nelson-pes-madeira": "|5.5|",
"puff-cabecasa-baru-bau-140": "|15.15|",
"puff-tokstok-ares-banco-3l-tauari": "|3.3|",
"puff-tokstok-george-nelson-banco-2l": "|3.3|"
},
"sofa-2-lugares": {
"sofa-2l-oppa-tranca-castanheira-corda-preta": "|3.3|",
"sofa-2l-oppa-agnes-cru": "|15.1|",
"sofa-2l-tokstok-muy-com-puff-bau": "|15.7|",
"sofa-2l-tokstok-anga-modulo-2-lugares": "|15.28|",
"sofa2-dpot-mole-185": "|5.1|",
"sofa-2l-tokstok-units-com-puff": "|14.1|"
},
"sofa-3-lugares": {
"sofa-3l-tokstok-hit-corsin-preto": "|29.28|",
"sofa-3l-tokstok-teo-deserto": "|15.28|",
"sofa-3l-kimidesign-beny-180": "|15.15|",
"sofa-3l-tokstok-meets-cinza": "|14.28|",
"sofa-3l-tokstok-muy-cinza-claro-mescla": "|14.1|",
"sofa-3l-scaladecor-dakota-200-couro": "|15.1|",
"sofa-3l-oppa-ease-bege-200": "|3.11|",
"sofa3-sierra-morel-5095-3": "|9.13|",
"sofa-3l-granbelo-estocolmo-205": "|29.1|",
"sofa3-dpot-mole-220": "|5.1|",
"sofa-3l-drossi-toquio-d07-230": "|14.1|"
},
"sofa-canto-chaise": {
"sofa-canto-tokstok-anga-chaise-longue": "|5.1|",
"sofa-canto-mobly-living-200-chaise": "23.23|5.1|",
"sofa-canto-tokstok-tablet-chaise-esq": "|15.28|",
"sofa-canto-netsofas-miro-216": "|15.1|",
"sofa-canto-imperio-maria-261": "|15.28|",
"sofa-canto-imperio-bia-348": "|15.28|"
},
"sofa-retratil-reclinavel": {
"sofa-retratil-tokstok-jack-cinza-claro": "|14.1|",
"sofa-retratil-tokstok-dozy-deserto": "|15.1|",
"sofa-retratil-netsofas-jobim-205": "|15.1|",
"sofa-retratil-netsofas-eureka-230": "|15.1|",
"sofa-retratil-mpozenato-moritz-230": "|14.1|"
}
};
function e(n, o) { return Object.prototype.hasOwnProperty.call(n, o); }
function f(n, o) { var p = String(n || "").replace(/^ra-cat-/, ""); return /^ra-cat-/.test(String(n)) && e(d, p) && e(d[p], o) ? d[p][o] : null; }
function g(n, o) {
var p = f(n, o); if (!p) return null; var q = {};
p.split("|").forEach(function (r, s) { if (r) { var t = r.split("."); q[b[s]] = [c[+t[0]], c[+t[1]]]; } }); return q;
}
function h(n) { return /^ra-cat-/.test(String(n)) && e(d, String(n).slice(7)); }
function i(n, o) {
if (!n) return n; if (n.op === "lote") { (n.ops || []).forEach(function (s) { i(s, o); }); return n; }
if (n.op === "familia" && h(n.famId)) n.corFicha = 1;
else if (n.op === "instancia" && (n.tipoId != null || n.famId != null)) {
var p = (o && o.familias) || [], q = null, r; for (r = 0; r < p.length && !q; r++) if (p[r].id === n.id) q = p[r];
if (!q || h(n.famId != null ? n.famId : q.famId)) n.corFicha = 1;
}
return n;
}
function j(n, o) {
if (!o.corFicha && f(n.famId, n.tipoId)) n.inst.Cor_anterior = true;
else if (o.op === "instancia") delete n.inst.Cor_anterior;
}
function k(n) { (n.tipos || []).forEach(function (o) { var p = g(n.id, o.id); if (p) o.corAntes = p; }); return n; }
function l(n) {
var o = String((n && n.uid) || ""), p = a.BIM; if (o.indexOf("edit:") !== 0 || !p || !p.instanciaAlterar || !p.editarEstado) return [];
var q = o.slice(5), r = (((p.editarEstado() || {}).estado || {}).familias || []).filter(function (t) { return t.inst && t.inst.Cor_anterior && f(t.famId, t.tipoId); });
if (!r.some(function (t) { return t.id === q; })) return [];
var s = [{ id: "corant:uma", rotulo: "Cor do catálogo mudou", tipo: "botao", rotuloBotao: "Usar a do fabricante", fn: function () { p.instanciaAlterar(q, { inst: { Cor_anterior: false } }); } }];
if (r.length > 1 && p.editarLote) s.push({ id: "corant:todas", rotulo: "As " + r.length + " peças do projeto", tipo: "botao", rotuloBotao: "Atualizar todas", fn: function () {
p.editarLote({ op: "lote", id: "cor-fabricante-" + Date.now(), ops: r.map(function (t) { return { op: "instancia", id: t.id, inst: { Cor_anterior: false } }; }) }); } });
return [{ nome: "Cor do fabricante", topo: true, params: s }];
}
var m = { secoes: l, de: g, marcar: i, mexe: h, repor: j, porNosTipos: k, tabela: d };
a.CorAntesFam = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : this);
