/*RA:f2b44dd6d6ba363096367794961de180:96239796f1794ba177e599f56669418f*/
(function (a) {
"use strict";
function b(e, f, g, h, i, j, k) {
var l = Math.round(i * j * 100) / 100;
var m = Math.round(i * k * 100) / 100;
var n = Math.round((i - l - m) * 100) / 100;
return {
id: Util.uid("itm"),
origem: e ? "SINAPI" : "PROPRIO",
baseFonte: e ? "SINAPI" : null,
codigo: e || "—",
descricao: f, unidade: g,
quantidade: h, custoUnitario: i,
custoMO: l, custoMAT: m, custoEQ: n
};
}
function c(e, f, g) { return { id: Util.uid("eta"), codigo: e, nome: f, itens: g }; }
var d = {
build: function () {
var e = Orcamento.novo({ numero: "ORC-2026-0820", nome: "Residência Unifamiliar — 120 m²" });
e.cliente = { nome: "Construtora Modelo Ltda", doc: "00.000.000/0001-00", contato: "contato@construtoramodelo.com.br" };
e.obra = { nome: "Residência Unifamiliar 120 m²", local: "Uberlândia / MG", regime: "Empreitada" };
e.art = "BR20260000000";
e.competenciaSinapi = e.competenciaSinapi || "2026-05";
e.uf = e.uf || "MG";
e.etapas = [
c("1.0", "Serviços Preliminares", [
b("98525", "Placa de obra em chapa galvanizada", "m²", 6, 612.00, .25, .70),
b("99059", "Limpeza mecanizada do terreno", "m²", 120, 5.80, .20, .00),
b("96995", "Locação de obra com gabarito de tábuas", "m²", 120, 28.40, .65, .30)
]),
c("2.0", "Fundações", [
b("96523", "Escavação manual de valas (fundação)", "m³", 18, 95.00, .90, .00),
b("94965", "Concreto magro para lastro, e=5cm", "m³", 4, 520.00, .25, .70),
b("94970", "Concreto usinado fck=25MPa para sapatas", "m³", 12, 620.00, .25, .70),
b("92449", "Fôrma de madeira para fundação", "m²", 60, 78.00, .55, .42),
b("92759", "Armação de aço CA-50 (fundação)", "kg", 850, 12.40, .25, .73)
]),
c("3.0", "Estrutura de Concreto Armado", [
b("94972", "Concreto usinado fck=25MPa (pilares/vigas/lajes)", "m³", 28, 640.00, .25, .70),
b("92447", "Fôrma de madeira para estrutura", "m²", 320, 82.00, .55, .42),
b("92761", "Armação de aço CA-50 (estrutura)", "kg", 2100, 12.40, .25, .73),
b("98557", "Laje pré-moldada para piso/forro", "m²", 90, 145.00, .35, .62)
]),
c("4.0", "Alvenaria e Vedações", [
b("103333", "Alvenaria de bloco cerâmico 14x19x29cm", "m²", 240, 78.00, .45, .53),
b("93183", "Vergas e contravergas em concreto armado", "m", 40, 38.00, .45, .53)
]),
c("5.0", "Cobertura", [
b("92541", "Estrutura de madeira para telha cerâmica", "m²", 150, 92.00, .45, .53),
b("94216", "Telha cerâmica tipo portuguesa", "m²", 150, 48.00, .40, .58)
]),
c("6.0", "Revestimentos e Acabamentos", [
b("87905", "Chapisco em paredes internas/externas", "m²", 480, 9.80, .55, .43),
b("87529", "Massa única (reboco) para recebimento de pintura", "m²", 480, 38.00, .58, .40),
b("87703", "Contrapiso em argamassa, e=4cm", "m²", 120, 42.00, .45, .53),
b("87263", "Revestimento cerâmico (porcelanato) para piso", "m²", 120, 118.00, .40, .58),
b("88489", "Pintura látex acrílica, 2 demãos", "m²", 480, 26.00, .55, .43),
b("87275", "Revestimento cerâmico de parede (áreas molhadas)", "m²", 60, 85.00, .45, .53)
]),
c("7.0", "Instalações", [
b("89714", "Ponto de instalação hidrossanitária", "pto", 28, 185.00, .50, .47),
b("93128", "Ponto de instalação elétrica", "pto", 42, 142.00, .50, .47),
b(null, "Louças, metais e acessórios (verba)", "vb", 1, 6800.00, .20, .78)
])
];
e.cronogramaMeses = 6;
e.cronograma = { params: { equipes: 4, paralelismo: 0.30, diasUteisSemana: 5, custoDiaEquipe: 750 } };
try { Orcamento.sincronizarPrazo(e); } catch (f) {}
try {
if (typeof DnitBdi !== "undefined") Orcamento.aplicarBdi(e, "dnit", DnitBdi.params());
} catch (f) {}
e.criadoEm = Util.agoraISO();
e.atualizadoEm = e.criadoEm;
return e;
}
};
a.OrcDemo = d;
})(window);
