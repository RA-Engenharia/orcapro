/*RA:66fba1dcf56ffcf9ff65d115a7396865:48cfae097e78eb712d25a1610f5c8c56*/
(function (a) {
"use strict";
var b = {
marca: {
nome: "OrçaPRO IA",
slogan: "Do orçamento à entrega da obra",
fabricante: "RA Engenharia",
corPrimaria: "#0f2740",
corSecundaria: "#2e6f9e",
corAcento: "#16a34a",
logoTexto: '<span class="marca-top">OrçaPRO<span class="logo-ia">IA</span></span>'
},
iaBackend: "https://187-127-40-14.sslip.io",
painelIA: false,
licencaServer: "https://187-127-40-14.sslip.io",
appWebUrl: "https://ra-engenharia.github.io/orcapro/app/",
manifestoUrl: "https://raw.githubusercontent.com/RA-Engenharia/orcapro/main/download/latest.json",
versao: "1.2.693",
schemaVersao: 3,
ofertaFim: "2026-07-11T23:59:59-03:00",
planos: {
FREE: {
nome: "Free",
limiteOrcamentos: 2,
limiteItensPorOrcamento: 30,
features: { sinapi: true, bdi: true, exportar: false, escopoIA: false, proposta: false }
},
PRO: {
nome: "Pro",
limiteOrcamentos: Infinity,
limiteItensPorOrcamento: Infinity,
features: { sinapi: true, bdi: true, exportar: true, escopoIA: true, proposta: true }
}
},
sinapi: {
arquivoDemo: "data/sinapi-MG-2026-06.json",
arquivoAmostra: "data/sinapi-sample.json",
competenciaPadrao: "2026-06",
ufPadrao: "MG"
},
cronoRecursos: {
motor: true, rede: true, extras: true, cal: true, avanco: true,
bases: true, seloTardio: true, historico: true, filtro: true, pilha: true, sino: true
},
icamentoRecursos: { plano: true },
bimRecursos: { cristal: false, materiais: true, tecidoMao: true },
medccRecursos: {
medAvanco: true, medAvancoAuto: true, medOrigem: true,
ccGerar: true, ccAgente: true, ccDocumentos: true, ccSino: true, ccIA: false
},
bdiPresets: {
conservador: { nome: "Conservador", AC: 4.0, S: 0.8, R: 1.5, G: 0.4, DF: 1.2, L: 7.0, I: 8.65 },
padrao: { nome: "Padrão", AC: 4.0, S: 0.8, R: 0.97, G: 0.4, DF: 1.2, L: 8.0, I: 8.65 },
agressivo: { nome: "Agressivo", AC: 3.0, S: 0.5, R: 0.5, G: 0.3, DF: 1.0, L: 12.0, I: 8.65 }
},
backend: {
modo: "local",
sync: true,
firebaseConfig: {
apiKey: "AIzaSyBUebEPWde5kbZBYiDK4NAD3sPNBlpUj8o",
authDomain: "orcapro-9595f.firebaseapp.com",
projectId: "orcapro-9595f",
storageBucket: "orcapro-9595f.firebasestorage.app",
messagingSenderId: "157081125995",
appId: "1:157081125995:web:22233d4c255e2f435edd2e"
}
}
};
b.feature = function (c, d) {
var e = b.planos[d] || b.planos.FREE;
return !!(e.features && e.features[c]);
};
b.limite = function (c, d) {
var e = b.planos[d] || b.planos.FREE;
return e[c];
};
a.CONFIG = b;
})(window);
