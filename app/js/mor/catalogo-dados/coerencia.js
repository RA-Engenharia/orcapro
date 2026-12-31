/*RA:da36b675798e3be9737ddfbb721d5f8a:2473f7c0a205047917af17cc9dbf6c75*/
(function (a) {
"use strict";
var b = a.MorDados = a.MorDados || {};
b.coerencia = [
{
id: "alvenaria-revestimento",
se: { chaves: ["alvenaria.alvenaria", "muro.muroAlvenaria"], texto: "^alvenaria" },
exige: { chaves: ["revestimento.massaInt", "revestimento.emboco", "revestimento.massaExt", "murorev.muroChapisco", "murorev.muroMassa"], texto: "chapisco|reboco|emboco|massa unica" },
aviso: "Há alvenaria, mas nenhum chapisco/reboco/emboço/massa única. Se a parede é aparente, ignore; senão falta o revestimento."
},
{
id: "telha-estrutura",
se: { chaves: ["cobertura.telhaCer", "cobertura.telhaConc", "cobertura.telhaFibro", "cobertura.telhaMet"], texto: "^telhamento|^telha " },
exige: { chaves: ["cobertura.tramaMadeira", "cobertura.tramaMadeiraTerca", "cobertura.tesouraMadeira", "cobertura.tramaAcoCer", "cobertura.tramaAcoConc", "cobertura.tramaAcoOnd", "cobertura.tesouraAco", "estmetal.estruturaAco"], texto: "trama|tesoura|caibro|ripa|terca|engradamento|estrutura (de |em )?(madeira|aco|metalica)" },
aviso: "Há telha, mas nenhuma estrutura de apoio (trama, tesoura, caibro, ripa, terça). Se a estrutura vem em outro pacote, ignore."
},
{
id: "piso-contrapiso",
se: { chaves: ["pisos.pisoPorc", "pisos.pisoCer"], texto: "^revestimento ceramico (para )?piso|^piso (ceramic|porcelanat|vinilic|laminad)|^porcelanato" },
exige: { chaves: ["pisos.contrapiso"], texto: "contrapiso|camada regularizadora|regularizacao de piso" },
aviso: "Há piso de acabamento, mas nenhum contrapiso/camada regularizadora. Se a base já vem regularizada (laje nivelada, piso industrial), ignore."
},
{
id: "tomada-eletroduto",
se: { chaves: ["eletrica.tomada"], texto: "^tomada" },
exige: { chaves: ["eletrica.eletroduto"], texto: "eletroduto|conduite|canaleta" },
aviso: "Há tomada, mas nenhum eletroduto/conduíte/canaleta para levar o fio. Se a instalação é de outro contratado, ignore."
}
];
})(typeof window !== "undefined" ? window : globalThis);
