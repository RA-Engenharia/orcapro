/*RA:ee06c9daa2882f0cc77aac8719726bd0:e5315defa7055c080ba1784f4fc4ad5c*/
(function (a) {
"use strict";
var b = {
mlc: [14000.00, "m³", "MLC GL24h aplainada — maior referência (varejo Deck Deck); CYPE R$ 2.734 e R$ 5.717 — PRECOS_REFERENCIA"],
mlc_trat: [16100.00, "m³", "MLC GL24h tratada autoclave — MLC + 15 % de tratamento (ADOT; sem sobretaxa publicada)"],
mlc_torn: [18200.00, "m³", "MLC torneada Ø32 — MLC + 30 % de usinagem (ADOT)"],
rolico: [336.54, "m", "Eucalipto roliço Ø30 autoclavado cat. 5 — SINAPI SC 2788 (06/2026) R$ 280,45/m + 20 % pela retenção de CCA de água salgada (ADOT)"],
frete: [600.00, "m³", "Frete da madeira (fábrica PR/SC → obra) — ADOT (sem referência publicada)"],
montagem: [1095.36, "m³", "Montagem de estrutura de MLC — horas/m³ (CYPE) × carpinteiro 88262 + ajudante 88239 SINAPI SC"],
munck_h: [365.65, "h", "Caminhão guindauto 14,3 t — SINAPI 106251"],
aco_galv: [49.74, "kg", "Aço carbono fabricado e galvanizado — SINAPI 104468 (maior referência)"],
inox_kg: [150.00, "kg", "Peça de aço inox 316 fabricada — ADOT (3× o aço galvanizado)"],
pino16: [60.00, "un", "Pino liso inox 316 Ø16 × 260–300 mm cortado — ADOT (~0,45 kg × R$ 80/kg + corte/chanfro)"],
paraf16: [75.00, "un", "Parafuso sextavado inox A4 Ø16 com porca e arruelas — ADOT (3× SINAPI 4344 zincado R$ 24,83)"],
paraf12: [50.00, "un", "Parafuso inox A4 Ø12 com porca e arruelas — ADOT"],
chumb20: [180.00, "un", "Barra roscada inox A4-70 M20 + ancoragem química instalada — ADOT (cartucho R$ 79,90 + barra inox + MO)"],
wt300: [35.00, "un", "Parafuso estrutural rosca total SFS WT-T 8,2×300 (ou VGZ/ASSY equivalente) — ADOT (sem preço BR publicado)"],
wt190: [22.00, "un", "Parafuso estrutural rosca total SFS WT-T 8,2×190 — ADOT"],
fita_m: [11.66, "m", "Fita perfurada 60×2 galvanizada — 0,942 kg/m × SICRO R$ 12,38/kg"],
fita_paraf: [0.80, "un", "Parafuso 5×50 para fita — ADOT"],
tensor: [25.00, "un", "Tensor da fita — ADOT"],
lig_escora: [250.00, "cj", "Ligação da escora: 2 chapas inox 4 mm + 2 parafusos Ø16 inox — ADOT"],
lig_verga: [650.00, "cj", "Ligação da verga na V: chapa em T inox 8 mm + pinos Ø12 + parafusos Ø16 — ADOT"],
neoprene_dm3: [168.39, "dm³", "Aparelho de apoio de neoprene fretado — SICRO-ES 0307731 (04/2026), o MAIOR preço público das bases do sistema; PROVISÓRIO — base de outro estado"],
apoio_deck: [180.00, "un", "Apoio da viga do deck em bloco: chapa inox U 6 mm + 2 chumbadores M12 + neoprene — ADOT"],
mao_francesa: [304.00, "un", "Mão-francesa MLC tratada 6×12×0,9 m + 4 parafusos Ø12 inox — derivado (MLC trat + paraf12)"],
telha_cer: [306.50, "m²", "Telha cerâmica sobre ripas, fornecida e instalada — ADOT: adotado o preço da telha PIR do banco (o mais alto); sem referência cerâmica publicada nesta base — substituir pelo da obra"],
telha: [306.50, "m²", "Telha termoacústica PIR 30 mm fornecida e instalada — ORSE-12730 (maior; SINAPI 94216 R$ 246,97)"],
rufo: [76.39, "m", "Rufo 33 cm — SINAPI 100327 R$ 58,76 + 30 % pré-pintado (ADOT)"],
calha: [119.61, "m", "Calha 50 cm — SINAPI 94228 R$ 92,01 + 30 % pré-pintado (ADOT)"],
condutor: [39.70, "m", "Condutor PVC DN100 — SINAPI 89578"],
lambri: [148.35, "m²", "Lambri pinus 25 mm tratado — material (SINAPI 3283 ×2,5) R$ 64,57 + instalação (96112) R$ 83,78"],
verniz: [111.08, "m²", "Verniz/stain marítimo 3 demãos aplicado — derivado (galão R$ 479,90, 17 m²/demão) + MO SINAPI 102223"],
faixa: [250.16, "m²", "Faixa superior: painel de madeira (lambri) R$ 148,35 + subestrutura R$ 40,00 (ADOT) + pintura preta R$ 61,81 (SINAPI 100758)"],
testeira: [165.00, "m", "Testeira 32×250 tratada pintada — derivado (MLC trat × 0,008 m³ + MO + pintura)"],
deck_m2: [665.18, "m²", "Deck de cumaru 21×145: material R$ 566,00 (SINAPI nacional 6180 09/2026 — maior; SC 06/2026 R$ 199,50) + instalação R$ 39,18 (105090) + fixação oculta inox R$ 60,00 (ADOT)"],
degrau: [246.00, "un", "Degrau de cumaru 1,03×0,29×0,04 + MO + verniz — derivado (cumaru R$ 10.552/m³ SINAPI 6186)"],
gc_m: [904.00, "m", "Guarda-corpo de cumaru h 1,10 (montantes 9×9 a 1,20 + corrimão + réguas 4×4 + suporte inox em U + MO + verniz) — derivado"],
porta138: [5555.60, "un", "Porta maciça 1,38×2,47 completa — derivado SINAPI R$ 3.703,73 × 1,5 (cumaru + ferragens inox, ADOT)"],
porta108: [4328.97, "un", "Porta maciça 1,08×2,26 completa — derivado SINAPI R$ 2.885,98 × 1,5 (ADOT)"],
portao: [2414.21, "un", "Portão de madeira 2 folhas 0,87×2,22 — derivado SINAPI 4998 × área × 1,5 (ADOT)"],
ripado: [232.77, "m²", "Ripado de cumaru instalado — ORSE-1943"],
andaime_m2mes: [39.76, "m²·mês", "Andaime — ORSE-13311"],
andaime_mont: [25.06, "m²", "Montagem/desmontagem de andaime — SINAPI 97063"],
encarregado_h: [55.00, "h", "Encarregado de carpintaria — ADOT (SINAPI encarregado geral ~)"],
engenheiro_h: [150.00, "h", "Engenheiro civil (acompanhamento técnico) — ADOT"],
mobilizacao: [5000.00, "vb", "Mobilização/desmobilização e canteiro de carpintaria — ADOT"],
art: [262.55, "un", "ART de execução (CREA) — ADOT"]
};
var c = 0.2624;
var d = ["Cobertura — terças", "Cobertura — vigas", "Casa — pilares", "Cobertura — travamentos", "Casa — vergas"];
function e(p, q) { var r = Math.pow(10, q); return Math.round(p * r + (p >= 0 ? 1e-9 : -1e-9)) / r; }
function f(p, q) { var r = Number(p); return p == null || p === "" || !isFinite(r) ? q : r; }
function g(p, q) { return String(p || "").indexOf(q) === 0; }
function h(p, q) { for (var r = 0; r < q.length; r++) if (g(p, q[r])) return true; return false; }
function i(p) { return /ADOT|derivado/i.test(String(p || "")); }
function j(p, q) {
var r = b[p]; if (!r) throw new Error("madorcamento: preço desconhecido " + p);
var s = q && q[p];
if (s && isFinite(Number(s.pu)) && Number(s.pu) >= 0) return { pu: e(Number(s.pu), 2), un: r[1], fonte: s.fonte ? String(s.fonte) : "Preço informado pelo usuário (sem fonte)", adotado: !s.fonte, editado: true };
return { pu: r[0], un: r[1], fonte: r[2], adotado: i(r[2]), editado: false };
}
function k(p) {
var q = p.secao || {}, r = p.comprimento_m || 0, s = p.qtd == null ? 1 : p.qtd;
if (q.tipo === "ret") return 2 * (q.b + q.h) * r * s;
if (q.tipo === "circ") return Math.PI * q.d * r * s;
if (q.tipo === "perfil") return 2 * (q.b + 0.55) * r * s + 2 * q.area_media / q.b * r;
return 0;
}
function l(p) {
p = p || {};
var q = p.pecas || [], r = p.ligacoes || {}, s = p.extras || {}, t = p.precos || {}, u = p.bdi == null ? c : p.bdi;
var v = (p.secoes && p.secoes.P) || {}, w = p.teto || null;
function x(Aa) { var Ba = 0; q.forEach(function (Ca) { if (Ca.id === Aa) Ba += Ca.qtd == null ? 1 : Ca.qtd; }); return Ba; }
function y(Aa) { var Ba = 0; q.forEach(function (Ca) { if (g(Ca.id, Aa)) Ba += Ca.qtd == null ? 1 : Ca.qtd; }); return Ba; }
function z(Aa) { return Aa.volume_m3 || 0; }
var A = 0, B = 0, C = 0, D = 0, E = 0, F = 0, G = 0, H = {};
q.forEach(function (Aa) {
var Ba = String(Aa.material || ""), Ca = h(Aa.grupo, d);
if (Ca && Ba.indexOf("torneada") < 0) A += z(Aa);
if (Ba.indexOf("torneada") >= 0) B += z(Aa);
if ((h(Aa.grupo, ["Deck", "Escada"]) || /contraventamento em X \(R73\)/.test(String(Aa.grupo || ""))) && Ba.indexOf("MLC") >= 0) C += z(Aa);
if (/^Eucalipto roli/.test(Ba) && Aa.secao) { D += z(Aa); var Da = (Aa.comprimento_m || 0) * (Aa.qtd == null ? 1 : Aa.qtd), Ea = Aa.secao.tipo === "circ" && Aa.secao.d > 0 ? Aa.secao.d : 0.30; E += Da; F += Da * Math.pow(Ea / 0.30, 2); H[Math.round(Ea * 100)] = (H[Math.round(Ea * 100)] || 0) + Da; }
if (Ca) G += k(Aa);
});
var I = 4, J = r.placaBase || { dimensoes_mm: [0, 0], chumbadores: { total: 0 } }, K = J.dimensoes_mm[0] / 1000, L = (J.espessura_mm || 25) / 1000;
var M = r.base || { n: 0, comprimento: 0, chapa: { largura_mm: 0 } }, N = r.topo || { n: 0 }, O = r.topoV || { n: 0 };
var P = v.forma === "duplo", Q, R, S, T;
if (!P) {
Q = I * (K * K * L * 7850 + 2 * (M.chapa.largura_mm / 1000) * (M.comprimento + 0.10) * 0.016 * 7850);
R = I * ((0.20 * 0.40 * 0.016 * 2 + 0.30 * 0.30 * 0.016) * 7850);
S = I * (2 * M.n + N.n + O.n); T = 0;
} else {
Q = I * (K * K * L * 7850 + 4 * f(v.h, 0) * (M.comprimento + 0.10) * 0.012 * 7850);
R = 0; S = 0; T = I * (2 * M.n + N.n);
}
var U = I * (J.chumbadores ? J.chumbadores.total : 0);
var V = 0, W = 0; q.forEach(function (Aa) { if (g(Aa.id, "FX")) { V++; W += Aa.comprimento_m || 0; } });
var X = (r.fita && r.fita.parafusosPorPonta) || 0;
var Y = w ? w.x1 - w.x0 : 0, Z = w ? w.y1 - w.y0 : 0;
var _ = f(s.prazoSemanas, 8), $ = f(s.horasEncarregado, _ * 44), aa = f(s.horasEngenheiro, Math.round(0.2 * _ * 44));
var ba = f(s.areaAndaime, w ? e(2 * (Y + Z) * f(s.alturaAndaime, 3.65), 0) : 0), ca = f(s.mesesAndaime, 2);
var da = f(s.rufoM, w ? 2 * Z + Y : 0), ea = f(s.calhaM, Y);
var fa = [], ga;
function ha(Aa, Ba, Ca, Da, Ea, Fa) {
var Ga = j(Da, t), Ha = e(Ca, 3), Ia = Fa && !Ga.editado ? e(Ga.pu * Fa, 2) : Ga.pu, Ja = Fa && !Ga.editado && Math.abs(Fa - 1) > 1e-9 ? Ga.fonte + " — ADOÇÃO: preço do roliço proporcional à ÁREA da seção em relação ao Ø30 da referência (fator " + String(e(Fa, 3)).replace(".", ",") + " sobre o metro adotado)" : Ga.fonte;
fa.push({ etapa: ga, codigo: Aa, descricao: Ba, un: Ga.un, qtd: Ha, pu: Ia, total: e(Ha * Ia, 2), fonte: Ja, chave: Da, adotado: Ga.adotado, editado: Ga.editado, obs: Ea || "" });
}
ga = "01 ESTRUTURA DE MADEIRA DA CASA (MLC)";
ha("01.01", "Fornecimento de MLC GL24h aplainada — terças, vigas V de altura variável, pilares, vergas, travessas, bloqueadores e escoras (lista de peças)", A, "mlc");
if (B) ha("01.02", "Fornecimento de pilares de MLC torneados", B, "mlc_torn");
ha("01.03", "Frete da madeira até a obra (casa + decks)", A + B + C, "frete");
ha("01.04", "Montagem da estrutura (casa)", A + B, "montagem");
ha("01.05", "Caminhão guindauto para içamento (" + f(s.diariasMunck, 4) + " diárias de 8 h)", f(s.horasMunck, f(s.diariasMunck, 4) * 8), "munck_h");
ha("01.06", "Proteção da madeira aparente: stain/verniz marítimo 3 demãos", G, "verniz");
ga = "02 LIGAÇÕES E FERRAGENS";
ha("02.01", "Peças de aço galvanizado a fogo fabricadas — bases engastadas (" + (P ? "garfo" : "chapa em cruz") + ") e topo dos pilares", Q + R, "aco_galv");
var ia = !P && M.d && M.d < 0.0155;
if (S) ha("02.02", "Pinos lisos inox 316 Ø16" + (ia ? " (topos; bases em cruz com Ø12 orçados ao preço do Ø16)" : " (bases e topos)"), S, "pino16");
if (T) ha("02.03", "Parafusos passantes inox A4 Ø16 ajustados (bases e topos)", T, "paraf16");
ha("02.04", "Chumbadores M20 inox A4-70 com ancoragem química", U, "chumb20");
ha("02.05", "Parafusos SFS WT-T 8,2×300 (terça→V e reforço da V)", x("WT-TV") + x("WT-RV"), "wt300");
ha("02.06", "Parafusos SFS WT-T 8,2×190 (bloqueadores)", x("WT-190"), "wt190");
ha("02.07", "Fita perfurada 60×2 do contraventamento", W, "fita_m");
ha("02.08", "Parafusos da fita", V * 2 * X, "fita_paraf");
ha("02.09", "Tensores da fita", V, "tensor");
ha("02.10", "Ligações das escoras", x("ESC-LIG"), "lig_escora");
ha("02.11", "Ligações das vergas na viga V", x("LIG-VG"), "lig_verga");
ga = "03 COBERTURA E FORRO";
ha("03.01", "Telha termoacústica PIR 30 mm, fornecida e instalada, fixação inox em terça de madeira", x("TL"), "telha");
ha("03.02", "Rufos laterais e frontal pré-pintados", da, "rufo");
ha("03.03", "Calha posterior pré-pintada", ea, "calha");
ha("03.04", "Condutores pluviais", f(s.condutoresM, 8), "condutor");
ha("03.05", "Forro aparente: lambri pinus 25 mm macho-fêmea sobre as terças", x("LB"), "lambri");
ha("03.06", "Verniz marítimo no lambri (face aparente)", x("LB"), "verniz");
ha("03.07", "Fechamento da faixa superior (preta)", x("FXS"), "faixa");
ha("03.08", "Testeira do beiral", x("TE"), "testeira");
ga = "04 DECKS E ESCADA";
ha("04.01", "Fornecimento de MLC GL24h tratada em autoclave — vigas, barrotes, pilaretes, longarinas", C, "mlc_trat");
if (E > 0) ha("04.02", "Pilares roliços do deck: eucalipto autoclavado, categoria 5" + (E > 0 && Math.abs(F / E - 1) > 1e-9 ? " (" + Object.keys(H).map(function (Aa) { return "Ø" + Aa + " " + String(e(H[Aa], 2)).replace(".", ",") + " m"; }).join(" + ") + ")" : ""), E, "rolico", "", E > 0 ? F / E : 1);
var ja = p.deck || null, ka = ((ja && ja.mf) || []).reduce(function (Aa, Ba) { return Aa + Ba.pecas * Ba.LpecaM * Ba.b * Ba.h; }, 0) + ((ja && ja.bloqueio) ? ja.bloqueio.n * ja.bloqueio.vUnM3 : 0);
ha("04.03", "Montagem da estrutura dos decks e escada (inclui mãos-francesas e bloqueios)", C + D + ka, "montagem");
var la = 0, ma = 0, na = "", oa = [], pa = []; q.forEach(function (Aa) {
var Ba = /^(.+)-MF\d+$/.exec(Aa.id); if (Ba && !((p.deck && p.deck.mf) || []).some(function (Ca) { return Ca.deck === Ba[1]; })) la += Aa.qtd == null ? 1 : Aa.qtd;
if (/-APOIO$/.test(Aa.id)) { ma += Aa.qtd == null ? 1 : Aa.qtd; na = Aa.descricao || na; oa.push({ deck: Aa.id.replace(/-APOIO$/, ""), q: Aa.qtd == null ? 1 : Aa.qtd }); }
if (/-TAB$/.test(Aa.id)) pa.push(Aa);
});
if (la > 0) ha("04.04", "Mãos-francesas dos pilaretes", la, "mao_francesa");
var qa = (p.deck && p.deck.apoioU) || null, ra = (p.deck && p.deck.pedestais) || [], sa = ra.reduce(function (Aa, Ba) { return Aa + Ba.n; }, 0);
var ta = sa ? sa + " apoio(s) em PEDESTAL de concreto, alturas " + ra.reduce(function (Aa, Ba) { return Math.min(Aa, Ba.hMin); }, 1e9).toFixed(2).replace(".", ",") + " a " + ra.reduce(function (Aa, Ba) { return Math.max(Aa, Ba.hMax); }, 0).toFixed(2).replace(".", ",") + " m: os pedestais são da FUNDAÇÃO / outra empresa e NÃO estão neste orçamento; aqui só o apoio em U (com o neoprene)" : "";
if (qa && ma > 0) {
ha("04.05", "Apoios das vigas em U de inox 316 t = " + String(e(qa.t * 1000, 0)).replace(".", ",") + " mm (" + String(e(qa.kgU, 2)).replace(".", ",") + " kg por apoio) sobre pedestal/mureta da fundação" + (ta ? " — " + ta : ""), ma * qa.kgU, "inox_kg", "peso (base real de 360 mm com os chumbadores fora das abas) × R$/kg do inox do sistema: ADOÇÃO SEM FONTE PÚBLICA — COTAR com o serralheiro");
ha("04.05a", "Parafusos passantes inox ~320 mm dos apoios em U (2 por apoio, atravessam a viga e as abas) — PROVISÓRIO: preço do maior parafuso inox do sistema (Ø16)", ma * 2, "paraf16");
ha("04.05d", "Calço de neoprene dos apoios em U (largura da viga × 0,30 m × 5 mm por apoio) — PROVISÓRIO, base de outro estado (SICRO-ES 0307731)", oa.reduce(function (Aa, Ba) { var Ca = ra.filter(function (Da) { return Da.deck === Ba.deck; })[0]; return Aa + Ba.q * ((Ca && Ca.bViga) || qa.bViga || 0.2) * 0.30 * 0.005 * 1000; }, 0), "neoprene_dm3");
ha("04.05b", "Chumbadores M12 inox dos apoios em U (2 por apoio; preço do M20 com ancoragem química, a favor)", ma * 2, "chumb20");
} else if (ma > 0) ha("04.05", "Apoios das vigas em bloco/mureta" + (ta ? " — " + ta : ""), ma, "apoio_deck");
pa.forEach(function (Aa, Ba) { ha("04." + (6 + Ba < 10 ? "0" : "") + (6 + Ba), "Deck de cumaru 21×145 com fixação oculta inox — " + String(Aa.grupo || "").replace(/ — tábuas$/, "").toLowerCase(), Aa.qtd, "deck_m2"); });
var ua = 6 + pa.length;
ha("04." + (ua < 10 ? "0" : "") + ua, "Degraus de cumaru da escada", x("ESC-D"), "degrau");
ga = "05 GUARDA-CORPO, PORTAS E RIPADO";
ha("05.01", "Guarda-corpo de cumaru h 1,10 m com suporte inox", y("GC"), "gc_m");
ha("05.02", "Porta de madeira maciça 1,38×2,47 m completa", f(s.porta138, 0), "porta138");
ha("05.03", "Porta de madeira maciça 1,08×2,26 m completa", f(s.porta108, 0), "porta108");
ha("05.04", "Portão de madeira 2 folhas 0,87×2,22 m", f(s.portao, 0), "portao");
ha("05.05", "Ripado vertical de cumaru da fachada", f(s.ripado, 0), "ripado");
var va = p.deck || null, wa = 5; function xa() { wa++; return "05." + (wa < 10 ? "0" : "") + wa; }
if (va && va.chapaApoio) { ha(xa(), "Chapa de apoio inox 316 " + Math.round(va.chapaApoio.ladoM * 1000) + "×" + Math.round(va.chapaApoio.ladoM * 1000) + "×8 mm do lado oposto da viga de borda, uma por montante (" + va.chapaApoio.n + " un, calculada no T7)", va.chapaApoio.n * va.chapaApoio.kgUn, "inox_kg"); ha(xa(), "Parafusos passantes inox A4 Ø12 da fixação dos montantes (2 por montante)", va.chapaApoio.n * 2, "paraf12"); }
if (va && va.bloqueio) { ha(xa(), "Bloqueios de MLC tratada entre barrotes na linha dos montantes (" + va.bloqueio.n + " un)", va.bloqueio.n * va.bloqueio.vUnM3, "mlc_trat"); ha(xa(), "Parafusos de rosca total WT-T 8,2×190 dos bloqueios (" + va.bloqueio.parafusosPorUn + " por bloqueio)", va.bloqueio.n * va.bloqueio.parafusosPorUn, "wt190"); }
(va && va.bases || []).forEach(function (Aa) { ha(xa(), "Chumbadores M" + Math.round(Aa.d * 1000) + " inox A4-70 das bases dos pilares do deck " + Aa.deck + " (" + Aa.nPorPilar + " por pilar, " + Aa.nPilares + " pilares; " + (Aa.d <= 0.0125 ? "preço do parafuso inox Ø12 com porca e arruelas" : "preço do M20, a favor") + ")", Aa.n, Aa.d <= 0.0125 ? "paraf12" : "chumb20"); });
(va && va.cx || []).forEach(function (Aa) {
ha(xa(), "Parafusos passantes inox das pontas das diagonais do contraventamento em X do deck " + Aa.deck + " (" + Aa.b12 + " Ø12 + " + Aa.b16 + " Ø16; " + Aa.nDiag + " diagonais MLC " + Math.round(Aa.sec.b * 100) + "×" + Math.round(Aa.sec.h * 100) + " cm, " + String(e(Aa.comp, 1)).replace(".", ",") + " m) — PROVISÓRIO: preço do maior parafuso inox do sistema (Ø16)", Aa.b12 + Aa.b16, "paraf16");
if (Aa.cruzes) ha(xa(), "Parafusos de amarração no cruzamento das diagonais do deck " + Aa.deck + " (" + Aa.cruzes + " cruzes; passam pelo bloco espaçador de MLC, que está no volume do fornecimento 04.01) — PROVISÓRIO: preço do Ø16", Aa.cruzes, "paraf16");
if (Aa.chapas) { ha(xa(), "Chapas de inox 316 t = 8 mm (150×300 mm) de ancoragem das diagonais no topo dos pedestais do deck " + Aa.deck + " (" + Aa.chapas + " un, " + String(e(Aa.kgChapa, 2)).replace(".", ",") + " kg cada) — preço do inox: ADOÇÃO SEM FONTE PÚBLICA, COTAR", Aa.chapas * Aa.kgChapa, "inox_kg"); ha(xa(), "Chumbadores inox da ancoragem das diagonais nos pedestais do deck " + Aa.deck + " (2 por chapa; preço do M20 com ancoragem química, a favor)", Aa.chumb, "chumb20"); }
});
(va && va.travessas || []).forEach(function (Aa) {
ha(xa(), "Estribos de inox 316 das travessas da 2ª mão-francesa do deck " + Aa.deck + " (" + Aa.estribos + " un: " + Aa.n + " travessas de MLC " + Math.round(Aa.b * 100) + "×" + Math.round(Aa.h * 100) + " cm biapoiadas entre vigas; placa 6 mm em L, " + String(e(Aa.kgEstribo, 2)).replace(".", ",") + " kg cada) — preço do inox: ADOÇÃO SEM FONTE PÚBLICA, COTAR", Aa.estribos * Aa.kgEstribo, "inox_kg");
ha(xa(), "Parafusos passantes inox ~200 mm dos estribos das travessas do deck " + Aa.deck + " (" + Aa.parafPorEstribo + " por estribo) — PROVISÓRIO: preço do maior parafuso inox do sistema (Ø16)", Aa.estribos * Aa.parafPorEstribo, "paraf16");
});
(va && va.mf || []).forEach(function (Aa) {
ha(xa(), "Mãos-francesas DUPLAS do deck " + Aa.deck + ": " + Aa.pecas + " peças MLC tratada 6×12 cm de " + String(e(Aa.LpecaM, 2)).replace(".", ",") + " m (0,9 m entre nós + sobras para a3,t)", Aa.pecas * Aa.LpecaM * Aa.b * Aa.h, "mlc_trat");
ha(xa(), "Parafusos passantes inox ~320 mm (Ø" + Math.round(Aa.dParafuso * 1000) + ") das mãos-francesas duplas do deck " + Aa.deck + " (" + Aa.porPonta + " por ponta, " + Aa.ids + " pilaretes × 2 direções × 2 pontas)", Aa.parafusos, "paraf16");
});
(va && va.mfExtra || []).forEach(function (Aa) { ha(xa(), "Parafusos inox Ø12 a mais nas mãos-francesas do deck " + Aa.deck + " (" + Aa.porPonta + " por ponta no cálculo; o preço unitário da mão-francesa já traz 2 por ponta)", Aa.extra, "paraf12"); });
(va && va.basesEng || []).forEach(function (Aa) {
ha(xa(), "Pinos inox Ø" + Math.round(Aa.dPino * 1000) + " mm da ligação madeira–chapa das bases engastadas do deck " + Aa.deck + " (" + Aa.pinos + " un em " + Aa.nPilares + " pilaretes; preço do parafuso Ø12)", Aa.pinos, "paraf12");
ha(xa(), "Chapas em cruz t = 16 mm (aço ASTM A36 galvanizado a fogo) das bases engastadas do deck " + Aa.deck + " (" + Aa.nPilares + " pilaretes; como a base em cruz da T1)", Aa.kgChapa, "aco_galv");
if (Aa.wt) ha(xa(), "Parafusos de rosca total WT-T 8,2 de reforço ao fendilhamento das bases engastadas do deck " + Aa.deck + " (" + Aa.wt + " por pilarete)", Aa.wt * Aa.nPilares, "wt190");
});
(va && va.cv || []).forEach(function (Aa) {
if (Aa.tipo === "tirante") { ha(xa(), "Tirantes inox A4-70 Ø" + Math.round(Aa.d * 1000) + " mm do contraventamento em X do deck " + Aa.deck + " (" + Aa.nDiag + " tirantes, " + String(e(Aa.compM, 1)).replace(".", ",") + " m; massa = π·d²/4·7.900 kg/m³)", Aa.compM * Math.PI * Aa.d * Aa.d / 4 * 7900, "inox_kg"); ha(xa(), "Esticadores (terminais de aperto) e olhais dos tirantes do deck " + Aa.deck + " (preço do M20, a favor)", Aa.esticadores * 3, "chumb20"); }
else { ha(xa(), "Chapas internas de aço inox 316 t = 8 mm das " + Aa.nPontas + " pontas das diagonais do deck " + Aa.deck, Aa.nPontas * Aa.kgChapaDiagUn, "inox_kg"); ha(xa(), "Pinos inox Ø" + Math.round(Aa.dPinoDiag * 1000) + " mm das pontas das diagonais do deck " + Aa.deck + " (" + Aa.pinosDiag + " un; preço do M20, a favor)", Aa.pinosDiag, "chumb20"); }
ha(xa(), "Chapas/olhais inox 316 t = 8 mm de ligação ao pilar do deck " + Aa.deck + " (" + Aa.nPontas + " un)", Aa.nPontas * Aa.kgChapaPilarUn, "inox_kg"); ha(xa(), "Parafusos passantes inox da ligação ao pilar do deck " + Aa.deck + " (" + Aa.parafPilar + " un; preço do M20, a favor)", Aa.parafPilar, "chumb20");
});
(va && va.amarracao || []).forEach(function (Aa) { ha(xa(), "Amarração do deck " + Aa.deck + " à edificação: chumbadores/parafusos Ø" + Math.round(Aa.d * 1000) + " inox com ancoragem química (preço do M20, a favor)", Aa.n, "chumb20"); ha(xa(), "Chapas de apoio inox " + Math.round(Aa.ladoM * 1000) + "×" + Math.round(Aa.ladoM * 1000) + "×8 mm da amarração do deck " + Aa.deck, Aa.n * Aa.kgUn, "inox_kg"); });
ga = "06 SERVIÇOS GERAIS E ADMINISTRAÇÃO LOCAL";
ha("06.01", "Andaime (" + ca + " meses)", ba * ca, "andaime_m2mes");
ha("06.02", "Montagem e desmontagem do andaime", ba, "andaime_mont");
ha("06.03", "Encarregado de carpintaria (" + _ + " semanas)", $, "encarregado_h");
ha("06.04", "Acompanhamento técnico do engenheiro (20 % do prazo)", aa, "engenheiro_h");
ha("06.05", "Mobilização, desmobilização e canteiro", 1, "mobilizacao");
ha("06.06", "ART de execução", 1, "art");
var ya = e(fa.reduce(function (Aa, Ba) { return Aa + Ba.total; }, 0), 2), za = {};
fa.forEach(function (Aa) { za[Aa.etapa] = e((za[Aa.etapa] || 0) + Aa.total, 2); });
return { opcao: p.opcao || "A", nome: p.nome || "", itens: fa, etapas: za, custo_direto: ya, bdi: u, preco: e(ya * (1 + u), 2),
volumes: { mlc: e(A, 3), mlc_torneada: e(B, 3), mlc_tratada: e(C, 3), rolico: e(D, 3) }, area_verniz: e(G, 1),
adotados: fa.filter(function (Aa) { return Aa.adotado; }).length };
}
function m(p) {
p = p || {};
var q = p.pecas || [], r = p.extras || {}, s = p.precos || {}, t = p.bdi == null ? c : p.bdi, u = p.params || {}, v = p.secoes || {}, w = p.ligacoes || {}, x = (p.ligacoesT2 && p.ligacoesT2.ligacoes) || {};
var y = u.a || 0, z = u.b || 0, A = u.incl || 0.3, B = Math.sqrt(1 + A * A), C = (u.beiral && u.beiral.frente) || 0, D = (u.beiral && u.beiral.fundo) || 0, E = (u.beiral && u.beiral.esq) || 0, F = (u.beiral && u.beiral.dir) || 0;
var G = Math.max(1, Math.ceil((z / 2) * B / ((u.cobertura && u.cobertura.sTercaMax) || 1.4) - 1e-9));
function H(ta) { var ua = 0; q.forEach(function (va) { if (va.marca === ta) ua += va.qtd == null ? 1 : va.qtd; }); return ua; }
function I(ta) { var ua = 0; q.forEach(function (va) { if (va.id === ta) ua += va.qtd == null ? 1 : va.qtd; }); return ua; }
var J = 0, K = 0; q.forEach(function (ta) { if (/MLC/.test(String(ta.material || "")) && ta.volume_m3) { J += ta.volume_m3; K += k(ta); } });
var L = H("P") + H("PO") + H("PC"), M = w.placaBase || { dimensoes_mm: [0, 0], chumbadores: { total: 0 } }, N = M.dimensoes_mm[0] / 1000, O = (M.espessura_mm || 25) / 1000, P = w.base || { n: 0, comprimento: 0, chapa: { largura_mm: 0 } };
var Q = L * (N * N * O * 7850 + 2 * ((P.chapa && P.chapa.largura_mm) || 0) / 1000 * ((P.comprimento || 0) + 0.10) * 0.016 * 7850), R = L * ((M.chumbadores && M.chumbadores.total) || 0);
var S = H("BI"), T = { noBanzoSuperior: S * 2, noBanzoInferior: S * 4, noPendural: H("PD") * 4, noDiagonal: H("DG") * 4, contravDiagonal: (H("DX") + H("DV")) * 4, contravParede: H("DP") * 4, contravLB: H("LB") * Math.max(0, S - 2) * 2, tesouraPilar: S * 4, cumeeiraPilar: H("PC") * 2, frechalPilar: (H("P") + H("PO")) * 2 };
var U = x.noBanzoInferior3 && x.noBanzoInferior3.nos && x.noBanzoInferior3.nos.BI, V = !!(U && U.chapaUnica);
var W = 0, X = 0, Y = 0, Z = 0, _ = 0, $ = 0;
Object.keys(x).forEach(function (ta) {
var ua = x[ta], va = T[ta] || 0;
if ((ta === "noDiagonal" || ta === "noPendural") && ua.banzo && ua.banzo.BS && ua.banzo.BI && ua.pinos && ua.pinos.ok) {
var wa = H(ta === "noDiagonal" ? "DG" : "PD"), xa = [ua.pinos, ua.banzo.BS.pinos, ua.banzo.BI.pinos], ya = Math.max.apply(null, xa.map(function (Da) { return Da.comprimento || 0.2; })), za = Math.max(0.03, ua.chapa ? ua.chapa.largura_mm / 1000 : 0.1);
xa.forEach(function (Da) { if (Da.nc > 1 && Da.centroGrupo) za = Math.max(za, 2 * Da.centroGrupo.a + 4 * Da.d); });
W += wa * 2 * ua.pinos.n + wa * (ua.banzo.BS.pinos.n + ua.banzo.BI.pinos.n);
if (V) {
var Aa = [ua.pinos, ua.banzo.BS.pinos], Ba = Math.max.apply(null, Aa.map(function (Da) { return Da.comprimento || 0.2; })), Ca = Math.max(0.03, ua.chapa ? ua.chapa.largura_mm / 1000 : 0.1);
if (ua.banzo.BS.pinos.nc > 1 && ua.banzo.BS.pinos.centroGrupo) Ca = Math.max(Ca, 2 * ua.banzo.BS.pinos.centroGrupo.a + 4 * ua.banzo.BS.pinos.d);
X += wa * 0.008 * Ca * (Ba + 0.05) * 7850;
} else X += va * 0.008 * za * (ya + 0.05) * 7850;
} else if (ua.pinos && ua.pinos.ok) { W += va * ua.pinos.n; X += va * 0.008 * Math.max(0.03, (ua.chapa ? ua.chapa.largura_mm / 1000 : 0.1)) * ((ua.pinos.comprimento || 0.2) + 0.05) * 7850; }
if (ua.f90 && ua.f90.reforco && va) Y += va * ua.f90.reforco.parafusos;
if (ta === "tercaTesoura") Y += H("T") * 4 * ua.porApoio + H("CM") * 4 * ua.porApoio;
if (ta === "caibroCumeeira") Y += H("CB") * ua.porApoio;
if (ta === "caibroFrechal") { Z = H("CB"); _ = Z * 0.008 * 0.20 * 0.30 * 7850; $ = Z * ua.cinta.parafusos; }
});
if (V && x.noDiagonal && x.noPendural) {
var aa = H("DG"); X += aa * 0.008 * Math.max(0.03, U.chapa.largura_mm / 1000) * (U.chapa.comprimento_mm / 1000 + (x.noDiagonal.pinos.comprimento || 0.2) + (x.noPendural.pinos.comprimento || 0.2) + 0.05) * 7850;
}
var ba = 0, ca = 0, da = 0; q.forEach(function (ta) { if (ta.id === "FX" || ta.id === "FV") { ba += ta.qtd || 0; } if (ta.id === "FP") { ca += ta.qtd || 0; } });
da = Math.ceil((ba + ca) / (Math.sqrt(Math.pow(Math.max(y / Math.max(1, Math.ceil(y / 4)), 1), 2) + 9) || 4));
var ea = (x.fita && x.fita.parafusosPorPonta) || 8;
var fa = H("TI") || 0, ga = q.filter(function (ta) { return ta.id === "TI"; })[0];
var ha = (y + E + F) * (((z / 2) + C) + ((z / 2) + D)) * B;
var ia = f(r.prazoSemanas, 6), ja = f(r.horasEncarregado, ia * 44), ka = f(r.horasEngenheiro, Math.round(0.2 * ia * 44)), la = f(r.areaAndaime, e(2 * (y + z) * f(r.alturaAndaime, 4.5), 0)), ma = f(r.mesesAndaime, 2);
var na = [], oa;
function pa(ta, ua, va, wa, xa) { var ya = j(wa, s), za = e(va, 3); na.push({ etapa: oa, codigo: ta, descricao: ua, un: ya.un, qtd: za, pu: ya.pu, total: e(za * ya.pu, 2), fonte: ya.fonte, chave: wa, adotado: ya.adotado, editado: ya.editado, obs: xa || "" }); }
oa = "01 ESTRUTURA DE MADEIRA (MLC)";
pa("01.01", "Fornecimento de MLC GL24h aplainada — pilares, frechais, " + (u.sistema === "cumeeira" ? "viga de cumeeira e caibros" : "tesouras e terças"), J, "mlc");
pa("01.02", "Frete da madeira até a obra", J, "frete");
pa("01.03", "Montagem da estrutura", J, "montagem");
pa("01.04", "Caminhão guindauto para içamento (" + f(r.diariasMunck, 3) + " diárias de 8 h)", f(r.horasMunck, f(r.diariasMunck, 3) * 8), "munck_h");
pa("01.05", "Proteção da madeira aparente: stain/verniz marítimo 3 demãos", K, "verniz");
oa = "02 LIGAÇÕES E FERRAGENS";
pa("02.01", "Peças de aço galvanizado a fogo — bases engastadas dos pilares (placa + chapas em cruz)", Q, "aco_galv");
pa("02.02", "Chumbadores M20 inox A4-70 com ancoragem química", R, "chumb20");
pa("02.03", "Pinos inox Ø10–16 dos nós (tesoura / cumeeira / apoio dos pilares); os de Ø10 e Ø12 orçados ao preço do Ø16", W + L * (2 * (P.n || 0)), "pino16");
pa("02.04", "Chapas internas de aço inox 8 mm dos nós", X + _, "inox_kg");
pa("02.05", "Parafusos SFS WT-T 8,2×300 (terça/caibro nos apoios) e cintas do assento deslizante", Y + $, "wt300");
var qa = v.FT ? (v.FT.b * v.FT.e) / (0.06 * 0.002) : 1;
if ((ba + ca) > 0) {
pa("02.06", (v.FT ? "Fita/chapa de aço do contraventamento (águas, planos verticais e paredes)" : "Fita de aço do contraventamento das paredes (as águas e os planos verticais são de MLC: item 01.01)") + (v.FT ? " " + Math.round(v.FT.b * 1000) + "×" + String(v.FT.e * 1000).replace(".", ",") + " mm, orçada em m equivalentes de 60×2" : " 60×2"), (ba + ca) * qa, "fita_m");
pa("02.07", "Parafusos da fita", da * 2 * ea, "fita_paraf");
pa("02.08", "Tensores da fita", da, "tensor");
}
if (fa) pa("02.09", "Tirantes de aço (barra roscada) no nível do frechal", fa * Math.PI * Math.pow(((v.TI && v.TI.d) || 0.016), 2) / 4 * 7850 * z, "inox_kg");
oa = "03 COBERTURA";
pa("03.01", "Telha cerâmica sobre ripas, fornecida e instalada (área inclinada)", ha, "telha_cer");
pa("03.02", "Rufos laterais dos oitões", 2 * ((z / 2 + C) + (z / 2 + D)) * B, "rufo");
pa("03.03", "Calhas dos beirais (duas águas)", 2 * (y + E + F), "calha");
pa("03.04", "Condutores pluviais", f(r.condutoresM, 12), "condutor");
oa = "04 SERVIÇOS GERAIS E ADMINISTRAÇÃO LOCAL";
pa("04.01", "Andaime (" + ma + " meses)", la * ma, "andaime_m2mes");
pa("04.02", "Montagem e desmontagem do andaime", la, "andaime_mont");
pa("04.03", "Encarregado de carpintaria (" + ia + " semanas)", ja, "encarregado_h");
pa("04.04", "Acompanhamento técnico do engenheiro (20 % do prazo)", ka, "engenheiro_h");
pa("04.05", "Mobilização, desmobilização e canteiro", 1, "mobilizacao");
pa("04.06", "ART de execução", 1, "art");
var ra = e(na.reduce(function (ta, ua) { return ta + ua.total; }, 0), 2), sa = {};
na.forEach(function (ta) { sa[ta.etapa] = e((sa[ta.etapa] || 0) + ta.total, 2); });
return { opcao: p.opcao || "T2", nome: p.nome || "", itens: na, etapas: sa, custo_direto: ra, bdi: t, preco: e(ra * (1 + t), 2), volumes: { mlc: e(J, 3) }, area_verniz: e(K, 1), area_telhado_m2: e(ha, 2),
adotados: na.filter(function (ta) { return ta.adotado; }).length,
pendencias: ["Preço da telha cerâmica = o da telha PIR do banco (o mais alto; sem referência cerâmica publicada nesta base) — substituir pelo da obra.", "Ripas, caibrinhos e cumeeira cerâmica dentro do preço da telha; caibros secundários não modelados.", "Fundação e vedações fora do escopo da madeira."] };
}
function n(p, q) {
var r = {}, s = [];
p.itens.forEach(function (t) {
if (!r[t.etapa]) { r[t.etapa] = []; s.push(t.etapa); }
if (t.qtd > 0) r[t.etapa].push({ codigo: "", descricao: t.descricao + (t.adotado ? " [adoção RA — confirmar]" : ""), unidade: t.un, quantidade: t.qtd, custoUnitario: t.pu, fonte: t.fonte, adotado: t.adotado });
});
return { nome: (q && q.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + "Estrutura de madeira" + (p.nome ? " — " + p.nome : "") + " (opção " + p.opcao + ")", bdi: p.bdi, etapas: s.map(function (t) { return { nome: t, itens: r[t] }; }).filter(function (t) { return t.itens.length; }) };
}
var o = { PRECOS: b, BDI_PADRAO: c, orcar: l, orcarT2: m, paraOrcamento: n, preco: j, areaFaces: k };
if (typeof module !== "undefined" && module.exports) module.exports = o;
else a.MadOrcamento = o;
})(typeof window !== "undefined" ? window : this);
