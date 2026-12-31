/*RA:8f117416c0408c6acc608fd690756df2:c9e3ccbab459e874294f760254dc5daf*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) { } } return null; }
function c(C, D) { if (C == null || C === "") return D; var E = Number(String(C).replace(",", ".")); return isFinite(E) ? E : D; }
function d(C) { return c(C, null); }
function e(C, D) { if (C == null || !isFinite(C)) return "-"; return (Math.round(C * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D).replace(".", ","); }
function f(C) { return String(C == null ? "" : C).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(C) { return '<div class="nc-destaques">' + C.map(function (D) { return "<div><span>" + f(D[0]) + "</span><b>" + f(D[1]) + "</b></div>"; }).join("") + "</div>"; }
function h(C, D) { return '<table class="nc-tab"><thead><tr>' + C.map(function (E) { return "<th>" + f(E) + "</th>"; }).join("") + "</tr></thead><tbody>" + D.map(function (E) { return "<tr>" + E.map(function (F) { return "<td>" + f(F) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
function i(C) { return C.replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>"); }
function j(C, D, E, F, G) { var H = { k: C, rotulo: D, un: E, tipo: "num", grupo: F }; if (G) Object.keys(G).forEach(function (I) { H[I] = G[I]; }); return H; }
function k(C, D, E) {
var F = b("NativCalc", "./nativcalc.js"), G = D.calcular(E);
if (!G.ok) return F.invalido(C, G.motivo);
G.entrada = E; G.assinatura = F.assinatura(E);
return G;
}
function l(C, D, E) {
var F = {};
D.forEach(function (G) { F[G.k] = G.tipo === "check" ? !!C[G.k] : (G.tipo === "num" ? d(C[G.k]) : (C[G.k] || (G.padrao || ""))); });
(E || []).forEach(function (G) { F[G] = C[G] || ""; });
return F;
}
function m() {
var C = a.BimEdit, D = a.BIM, E = null;
if (D && D.editarOps && C) { try { E = C.aplicar(D.editarOps()); } catch (I) { E = null; } }
var F = E && E.terreno && E.terreno.plataformas || [], G = 0, H = 0;
F.forEach(function (I) { G += c(I && I.corte, 0); H += c(I && I.aterro, 0); });
return { n: F.length, corte: G, aterro: H };
}
function n() { return b("TerraEquip", "./terraequip.js"); }
var o = {
id: "terra-equipamentos", titulo: "Equipamentos e prazo de terraplenagem",
dados: [
j("volume", "Volume de corte no terreno", "m³", "Serviço"),
j("aterro", "Volume de aterro compactado", "m³", "Serviço", { ajuda: "para mostrar sobra ou falta de material" }),
j("empol", "Empolamento", "%", "Serviço", { ajuda: "do material, ex.: 25" }),
j("contracao", "Fator de contração", "", "Serviço", { ajuda: "m³ compactado por m³ no terreno, ex.: 0,9" }),
j("cacamba", "Caçamba", "m³", "Escavadeira ou carregadeira"),
j("enchimento", "Fator de enchimento", "", "Escavadeira ou carregadeira"),
j("cicloEsc", "Tempo de um ciclo", "s", "Escavadeira ou carregadeira"),
j("nEsc", "Quantidade", "un", "Escavadeira ou carregadeira", { padrao: "1" }),
j("eficiencia", "Eficiência", "", "Escavadeira ou carregadeira", { ajuda: "vazio = 0,83" }),
j("cxCaminhao", "Caçamba do caminhão", "m³", "Caminhão"),
j("cargaMax", "Carga máxima", "t", "Caminhão"),
j("densSolta", "Densidade do material solto", "t/m³", "Caminhão"),
j("nCam", "Quantidade de caminhões", "un", "Caminhão", { ajuda: "vazio = o necessário" }),
j("dmt", "Distância média de transporte", "km", "Transporte"),
j("vCheio", "Velocidade cheio", "km/h", "Transporte"),
j("vVazio", "Velocidade vazio", "km/h", "Transporte"),
j("tPosiciona", "Posicionar para carregar", "min", "Transporte"),
j("tDescarga", "Descarregar e manobrar", "min", "Transporte")
],
cargas: [
j("roloLargura", "Largura do rolo", "m", "Compactação"),
j("sobreposicao", "Sobreposição das faixas", "m", "Compactação", { padrao: "0,2" }),
j("roloVel", "Velocidade do rolo", "km/h", "Compactação"),
j("camada", "Espessura da camada compactada", "m", "Compactação"),
j("passadas", "Passadas", "un", "Compactação", { ajuda: "do aterro experimental" }),
j("nRolo", "Quantidade de rolos", "un", "Compactação", { ajuda: "vazio = o necessário" }),
j("horas", "Horas trabalhadas por dia", "h", "Prazo"),
j("diasMes", "Dias úteis por mês", "dias", "Prazo"),
j("prazo", "Prazo disponível", "dias úteis", "Prazo"),
j("custoEsc", "Custo horário da escavadeira", "R$/h", "Custo (opcional)"),
j("custoCam", "Custo horário do caminhão", "R$/h", "Custo (opcional)"),
j("custoRolo", "Custo horário do rolo", "R$/h", "Custo (opcional)")
],
acoesDados: [{ rotulo: "Puxar corte e aterro das plataformas do modelo", fn: function () {
var C = m();
if (!C.n || !(C.corte > 0 || C.aterro > 0)) return { erro: "O modelo aberto não tem plataforma com volume calculado (Massa e terreno › Plataforma)." };
return { valores: { volume: String(Math.round(C.corte)), aterro: String(Math.round(C.aterro)) }, msg: "Volumes somados de " + C.n + " plataforma(s). O modelo não muda." };
} }],
entrada: function (C) { return l(C, o.dados.concat(o.cargas)); },
calcular: function (C) { return k("terraequip", n(), C); },
resumo: function (C) {
var D = [["Produção no corte", e(C.prodBanco, 0) + " m³/h"], ["Prazo", e(C.dias, 1) + " dias úteis" + (C.meses ? " (" + e(C.meses, 1) + " meses)" : "")], ["Caminhões", C.nCam + " un"], ["Quem limita", C.limita],
["Ciclo do caminhão", e(C.ciclo, 1) + " min"], ["Viagens", String(C.viagens)]];
if (C.rolo) D.push(["Rolos", C.rolo.n + " un"]);
if (C.custo) D.push(["Custo informado", "R$ " + e(C.custo.total, 0)], ["Por m³ de corte", "R$ " + e(C.custo.porM3, 2)]);
if (C.sobra != null) D.push([C.sobra >= 0 ? "Sobra (bota-fora)" : "Falta (empréstimo)", e(Math.abs(C.sobra), 0) + " m³ no terreno"]);
return g(D) + o.detalhe(C);
},
detalhe: function (C) {
var D = [["Escavadeira", e(C.prodEsc / (1 + C.emp), 0)], ["Ponto de carga (posicionar + carregar)", e(C.prodPonto / (1 + C.emp), 0)], ["Frota de caminhões", e(C.prodFrota / (1 + C.emp), 0)]];
if (C.rolo) D.push(["Compactação", e(C.rolo.prod / C.contracao, 0)]);
return "<h4>Capacidade de cada parte (m³ no terreno por hora)</h4>" + h(["Parte", "m³/h"], D) +
"<h4>Turno simulado (um dia)</h4>" + h(["Item", "Valor"], [["Viagens completas", String(C.sim.viagens)], ["Volume no terreno", e(C.sim.volBanco, 0) + " m³"], ["Escavadeira ocupada", e(C.sim.escOcupada * 100, 0) + " % do tempo produtivo"], ["Espera total dos caminhões na fila", e(C.sim.espera, 0) + " min"]]);
},
cena: function (C) { return n().cena(C); },
figuras: function (C) { return n().figuras(C); },
legenda3d: function () { return '<p class="nc-vazio">Bancada de corte à esquerda, aterro em camadas à direita. Caminhões onde estão na metade do turno simulado.</p>'; },
memorial: function (C) {
return { titulo: C.nome, secoes: [{ titulo: "Produção e turno simulado", html: i(o.detalhe(C)) }], figuras: n().figuras(C),
quantitativos: [["Volume de corte no terreno", e(C.volume, 0) + " m³"], ["Volume solto transportado", e(C.volume * (1 + C.emp), 0) + " m³"], ["Viagens", String(C.viagens)], ["Momento de transporte (solto)", e(C.volume * (1 + C.emp) * C.dmt, 0) + " m³·km"], ["Horas de obra", e(C.horas, 0) + " h"]],
fontes: ["Produção por ciclo (capacidade, enchimento, eficiência e tempo de ciclo).", "ANTT, SICFER, produções de equipes mecânicas: fator de eficiência 0,83."] };
}
};
function p() { return b("AterroMole", "./aterromole.js"); }
var q = function (C) { return C.dreno === "sim"; }, r = function (C) { return C.dreno === "sim" && !(c(C.drenoD, 0) > 0); };
var s = {
id: "terra-aterro-mole", titulo: "Aterro sobre solo mole",
dados: [
j("H", "Altura do aterro", "m", "Aterro"),
j("crista", "Largura da plataforma no topo", "m", "Aterro"),
j("talude", "Talude (horizontal para 1 vertical)", "", "Aterro", { ajuda: "ex.: 2" }),
j("gamaAterro", "Peso específico γ", "kN/m³", "Aterro"),
j("cAterro", "Coesão c'", "kPa", "Aterro", { padrao: "0" }),
j("phiAterro", "Atrito φ'", "°", "Aterro"),
j("comprimento", "Comprimento do aterro", "m", "Aterro", { ajuda: "para os quantitativos" }),
j("Hs", "Espessura da camada mole", "m", "Argila"),
j("na", "Nível d'água (profundidade)", "m", "Argila"),
j("gsat", "Peso específico saturado", "kN/m³", "Argila"),
j("e0", "Índice de vazios inicial e0", "", "Argila"),
j("Cc", "Índice de compressão Cc", "", "Argila"),
j("Cr", "Índice de recompressão Cr", "", "Argila"),
j("sp", "Tensão de pré-adensamento σ'p", "kPa", "Argila", { ajuda: "ou informe o OCR" }),
j("ocr", "OCR", "", "Argila"),
j("su", "Su no topo da argila", "kPa", "Resistência"),
j("suk", "Aumento de Su por metro", "kPa/m", "Resistência", { padrao: "0" }),
j("mu", "Correção de Bjerrum μ", "", "Resistência", { ajuda: "1 se o Su já vem corrigido" }),
j("ganho", "Ganho de resistência m (ΔSu = m·Δσ')", "", "Resistência", { ajuda: "vazio = sem etapas" }),
j("Ualvo", "Adensamento antes de subir a etapa", "%", "Resistência", { padrao: "80" })
],
cargas: [
j("cv", "Adensamento vertical cv", "m²/ano", "Adensamento"),
{ k: "duplaDrenagem", rotulo: "Drena também por baixo (camada de areia embaixo)", tipo: "check", grupo: "Adensamento" },
j("Ca", "Adensamento secundário Cα", "", "Adensamento"),
{ k: "dreno", rotulo: "Drenos verticais", tipo: "sel", opcoes: [["", "sem drenos"], ["sim", "com drenos"]], grupo: "Drenos" },
j("esp", "Espaçamento", "m", "Drenos", { se: q }),
{ k: "malha", rotulo: "Malha", tipo: "sel", opcoes: [["triangular", "Triangular"], ["quadrada", "Quadrada"]], padrao: "triangular", grupo: "Drenos", se: q },
j("drenoD", "Diâmetro do dreno de areia", "mm", "Drenos", { se: q, ajuda: "vazio = geodreno" }),
j("drenoL", "Largura do geodreno", "mm", "Drenos", { se: r }),
j("drenoE", "Espessura do geodreno", "mm", "Drenos", { se: r }),
j("ch", "Adensamento horizontal ch", "m²/ano", "Drenos", { se: q }),
j("ds", "Amolgamento: diâmetro ds/dw", "", "Drenos", { se: q }),
j("kr", "Amolgamento: permeabilidade kh/ks", "", "Drenos", { se: q }),
j("tc", "Tempo para construir o aterro", "meses", "Prazos e critérios"),
j("tpav", "Pavimentar aos", "meses", "Prazos e critérios"),
j("anos", "Horizonte depois do pavimento", "anos", "Prazos e critérios", { padrao: "10" }),
j("adm", "Recalque admissível depois de pavimentar", "cm", "Prazos e critérios", { ajuda: "DNIT 381/2022, Classe I: 2 cm em 10 anos" }),
j("qc", "Sobrecarga na construção", "kPa", "Prazos e critérios", { padrao: "10" }),
j("q", "Sobrecarga na operação", "kPa", "Prazos e critérios", { padrao: "20" })
],
entrada: function (C) { var D = l(C, s.dados.concat(s.cargas)); D.dreno = D.dreno === "sim"; return D; },
calcular: function (C) { return k("aterromole", p(), C); },
resumo: function (C) {
return g([["Recalque final no eixo", e(C.S * 100, 1) + " cm"], ["Depois de pavimentar", e(C.residual * 100, 1) + " cm em " + e(C.anos, 0) + " anos"], ["90 % do adensamento", e(C.t90, 1) + " anos"],
["FS círculo crítico", C.estab ? e(C.estab.FS, 2) : "-"], ["Altura crítica sem sobrecarga", e(C.Hcrit, 1) + " m"]].concat(C.dreno ? [["Drenos por metro de aterro", e(C.drenoM, 0) + " m"]] : [])) + s.detalhe(C);
},
detalhe: function (C) {
var D = Math.max(1, Math.round(C.fatias.length / 8));
var E = "<h4>Tensões e recalque por profundidade (no eixo)</h4>" + h(["Profundidade (m)", "σ'v0 (kPa)", "Δσ (kPa)", "σ'p (kPa)", "Recalque da fatia (cm)"], C.fatias.filter(function (F, G) { return G % D === 0; }).map(function (F) { return [e(F.z, 2), e(F.s0, 1), e(F.ds, 1), e(F.sp, 1), e(F.dh * 100, 2)]; }));
if (C.etapas.length) E += "<h4>Construção por etapas (FS 1,3 pela capacidade de carga)</h4>" + h(["Etapa", "Subir até (m)", "Su disponível (kPa)", "Esperar antes da próxima (meses)"], C.etapas.map(function (F) { return [String(F.n), e(F.H, 2), e(F.su, 1), F.meses ? e(F.meses, 1) : "-"]; })) + (C.etapas.falta ? "<p class=\"nc-erro\">As etapas não chegam à altura pedida: faltam " + e(C.etapas.falta, 2) + " m. Use bermas, reforço ou outra solução.</p>" : "");
return E;
},
cena: function (C) { return p().cena(C); },
figuras: function (C) { return p().figuras(C); },
legenda3d: function (C) { return '<p class="nc-vazio">O aterro afunda o recalque calculado. Azul: nível d\'água. Vermelho: círculo crítico.' + (C.dreno ? " Claros: drenos verticais." : "") + "</p>"; },
memorial: function (C) {
var D = [["Aterro, por metro", e(C.volAterro, 1) + " m³"], ["Acréscimo para compensar o recalque, por metro (aproximado)", e(C.volRecalque, 1) + " m³"]];
if (C.dreno) D.push(["Drenos verticais, por metro", e(C.drenoM, 0) + " m"]);
if (C.comprimento > 0) { D.push(["Aterro no comprimento de " + e(C.comprimento, 0) + " m", e(C.volAterro * C.comprimento, 0) + " m³"]); if (C.dreno) D.push(["Drenos no comprimento", e(C.drenoM * C.comprimento, 0) + " m"]); }
return { titulo: C.nome, secoes: [{ titulo: "Recalque e etapas", html: i(s.detalhe(C)) }], figuras: p().figuras(C), quantitativos: D,
fontes: ["DNIT 381/2022-PRO, Projeto de aterros sobre solos moles para obras viárias (FS, recalques admissíveis, sobrecargas).", "Osterberg (1957), tensões sob aterros.", "Terzaghi (adensamento vertical); Barron (1948) e Hansbo (1981), drenos; Carrillo (1942), composição.", "Bishop (1955), método simplificado das fatias."] };
}
};
function t() { return b("Barragem", "./barragem.js"); }
var u = {
id: "barragem-terra", titulo: "Barragem de terra",
dados: [
j("H", "Altura do maciço", "m", "Maciço", { ajuda: "da base à crista" }),
j("crista", "Largura da crista", "m", "Maciço"),
j("montante", "Talude de montante (H para 1 V)", "", "Maciço", { ajuda: "ex.: 3" }),
j("jusante", "Talude de jusante (H para 1 V)", "", "Maciço", { ajuda: "ex.: 2,5" }),
j("comprimento", "Comprimento na crista", "m", "Maciço", { ajuda: "para volumes e vazão total" }),
j("compBase", "Comprimento no fundo do vale", "m", "Maciço"),
j("tapete", "Tapete drenante, comprimento", "m", "Drenagem interna", { ajuda: "a partir do pé de jusante; 0 = sem" }),
j("espTapete", "Tapete drenante, espessura", "m", "Drenagem interna", { padrao: "1" }),
j("d15f", "D15 do filtro", "mm", "Drenagem interna"),
j("d85", "d85 do solo do maciço", "mm", "Drenagem interna"),
j("d15", "d15 do solo do maciço", "mm", "Drenagem interna"),
j("cnu", "CNU do filtro (D60/D10)", "", "Drenagem interna"),
j("gama", "Maciço: γ", "kN/m³", "Solos"),
j("gsat", "Maciço: γ saturado", "kN/m³", "Solos"),
j("c", "Maciço: coesão c'", "kPa", "Solos"),
j("phi", "Maciço: atrito φ'", "°", "Solos"),
j("k", "Maciço: permeabilidade k", "m/s", "Solos", { ph: "ex.: 1e-7" }),
j("ru", "ru no final de construção", "", "Solos", { ajuda: "0 a 1; vazio = não verifica" }),
j("gamaF", "Fundação: γ", "kN/m³", "Solos"),
j("gsatF", "Fundação: γ saturado", "kN/m³", "Solos"),
j("cF", "Fundação: coesão c'", "kPa", "Solos"),
j("phiF", "Fundação: atrito φ'", "°", "Solos"),
j("kF", "Fundação: permeabilidade", "m/s", "Solos", { ph: "ex.: 1e-6" }),
j("T", "Fundação: espessura permeável", "m", "Solos"),
j("corte", "Trincheira de vedação (profundidade)", "m", "Solos", { padrao: "0" }),
{ k: "solo", rotulo: "Material da fundação (Lane)", tipo: "sel", opcoes: function () { var C = t().LANE, D = [["", "não informado"]]; Object.keys(C).forEach(function (E) { D.push([E, C[E][0]]); }); return D; }, grupo: "Solos" }
],
cargas: [
j("NA", "Nível normal da água (acima da base)", "m", "Reservatório"),
j("volReservatorio", "Volume do reservatório", "m³", "Reservatório"),
{ k: "dano", rotulo: "Dano potencial associado", tipo: "sel", opcoes: [["", "não classificado"], ["baixo", "Baixo"], ["medio", "Médio"], ["alto", "Alto"]], grupo: "Reservatório" },
j("fetch", "Fetch (maior pista de vento)", "km", "Vento e onda"),
j("profMedia", "Profundidade média no fetch", "m", "Vento e onda"),
j("vento", "Vento habitual", "km/h", "Vento e onda", { padrao: "80" }),
j("ventoExc", "Vento excepcional", "km/h", "Vento e onda", { padrao: "160" }),
{ k: "rugosidade", rotulo: "Proteção do talude de montante", tipo: "sel", opcoes: [["1", "Liso (concreto, blocos arrumados)"], ["0.9", "Grama"], ["0.6", "Enrocamento, 1 camada"], ["0.55", "Enrocamento, 2 ou mais camadas"]], padrao: "0.55", grupo: "Vento e onda" },
j("Q", "Cheia de projeto no vertedouro", "m³/s", "Vertedouro", { ajuda: "do estudo hidrológico" }),
j("largVert", "Largura do vertedouro", "m", "Vertedouro"),
{ k: "tipoVert", rotulo: "Soleira", tipo: "sel", opcoes: [["espessa", "Soleira espessa (C = 1,7)"], ["creager", "Perfil Creager (C = 2,2)"]], padrao: "espessa", grupo: "Vertedouro" },
j("C", "Coeficiente C (se tiver o seu)", "", "Vertedouro")
],
entrada: function (C) { return l(C, u.dados.concat(u.cargas)); },
calcular: function (C) { return k("barragem", t(), C); },
resumo: function (C) {
function D(E) { return E && E.ok ? e(E.FS, 2) : "-"; }
return g([["Crista mínima", e(C.cristaMin, 2) + " m"], ["Nível na cheia", e(C.NAmax, 2) + " m"], ["Carga no vertedouro", e(C.Hv, 2) + " m"], ["FS jusante", D(C.estab.jusante)], ["FS montante (rebaixamento)", D(C.estab.montante)],
["Percolação total", C.qTotal != null ? e(C.qTotal * 1000, 3) + " L/s" : "-"]].concat(C.volMacico != null ? [["Volume do maciço", e(C.volMacico, 0) + " m³"]] : [])) + u.detalhe(C);
},
detalhe: function (C) {
function D(F) { return [e(F.V, 0) + " km/h", e(F.Hs, 2), e(F.T, 1), e(F.R, 2), e(F.S, 3)]; }
var E = "<h4>Onda e borda livre</h4>" + h(["Vento", "Hs (m)", "Período (s)", "Espraiamento (m)", "Vento no lago (m)"], [D(C.ondaNor), D(C.ondaExc)]);
E += "<h4>Percolação (por metro de barragem)</h4>" + h(["Onde", "Vazão (L/s por metro)"], [["Maciço (" + (C.perc.tipo === "tapete" ? "tapete drenante" : C.perc.tipo) + ")", (C.q * 1000).toExponential(2).replace(".", ",")], ["Fundação", C.qf != null ? (C.qf * 1000).toExponential(2).replace(".", ",") : "não calculada"]]);
return E;
},
cena: function (C) { return t().cena(C); },
figuras: function (C) { return t().figuras(C); },
legenda3d: function () { return '<p class="nc-vazio">Azul: lago e parte saturada do maciço. Amarelo: tapete drenante. Vermelho e laranja: círculos críticos de jusante e montante.</p>'; },
memorial: function (C) {
var D = [["Área da seção máxima", e(C.areaSecao, 1) + " m²"]];
if (C.volMacico != null) D.push(["Volume do maciço (vale em trapézio)", e(C.volMacico, 0) + " m³"]);
if (C.volTapete != null) D.push(["Volume do tapete drenante", e(C.volTapete, 0) + " m³"]);
if (C.areaMontante != null) D.push(["Área do talude de montante a proteger", e(C.areaMontante, 0) + " m²"]);
return { titulo: C.nome, secoes: [{ titulo: "Onda, borda livre e percolação", html: i(u.detalhe(C)) }], figuras: t().figuras(C), quantitativos: D,
fontes: ["ANA, manual do empreendedor sobre segurança de barragens (módulo 2) e guia para projetos de barragens: borda livre, filtros, fatores de segurança.", "USACE, Shore Protection Manual (1984), ondas por fetch; Hunt (1959), espraiamento.", "Casagrande (1937) e Kozeny, linha de saturação.", "Lane (1935), razão de percolação.", "Bishop (1955), método simplificado das fatias.", "Lei 12.334/2010 e Lei 14.066/2020."] };
}
};
function v() { return b("Ferrovia", "./ferrovia.js"); }
var w = {
id: "ferrovia-via", titulo: "Via ferroviária",
dados: [
{ k: "bitola", rotulo: "Bitola", tipo: "sel", opcoes: [["metrica", "Métrica (1,000 m)"], ["larga", "Larga (1,600 m)"], ["padrao", "Padrão (1,435 m)"]], padrao: "metrica", grupo: "Curva" },
j("R", "Raio da curva", "m", "Curva"),
j("Vp", "Velocidade dos passageiros", "km/h", "Curva", { ajuda: "vazio = via só de carga" }),
j("h", "Superelevação adotada", "mm", "Curva", { ajuda: "vazio = o programa adota" }),
j("Lt", "Comprimento da transição", "m", "Curva"),
{ k: "trilho", rotulo: "Trilho", tipo: "sel", opcoes: [["TR37", "TR 37"], ["TR45", "TR 45"], ["TR50", "TR 50"], ["TR57", "TR 57"], ["TR68", "TR 68"], ["outro", "Outro (informar)"]], padrao: "TR57", grupo: "Via permanente" },
j("trM", "Outro trilho: massa", "kg/m", "Via permanente"),
j("trI", "Outro trilho: inércia I", "cm⁴", "Via permanente"),
j("trW", "Outro trilho: módulo W", "cm³", "Via permanente"),
{ k: "dormente", rotulo: "Dormente", tipo: "sel", opcoes: [["madeira", "Madeira"], ["concreto", "Concreto"]], padrao: "madeira", grupo: "Via permanente" },
j("lDorm", "Dormente: comprimento", "cm", "Via permanente"),
j("bDorm", "Dormente: largura", "cm", "Via permanente"),
j("hDorm", "Dormente: altura", "cm", "Via permanente"),
j("a", "Espaçamento entre eixos dos dormentes", "cm", "Via permanente", { ajuda: "57 cm = 1.750 por km" }),
j("socaria", "Faixa de socaria sob cada trilho", "cm", "Via permanente", { ajuda: "ex.: 70" }),
j("lastroC", "Coeficiente de lastro C", "kgf/cm³", "Lastro e apoio", { ajuda: "15 padrão alto; 5 a 8 médio" }),
j("hLastro", "Lastro sob o dormente", "cm", "Lastro e apoio"),
j("pc", "Tensão admissível no sublastro/subleito", "kgf/cm²", "Lastro e apoio"),
j("hSublastro", "Sublastro", "cm", "Lastro e apoio", { padrao: "0" }),
j("km", "Extensão da via", "km", "Lastro e apoio", { ajuda: "para os quantitativos" })
],
cargas: [
j("Vc", "Velocidade do trem de carga", "km/h", "Trem"),
j("rampa", "Rampa (subida)", "%", "Trem", { padrao: "0" }),
j("nLoco", "Locomotivas", "un", "Trem"),
j("mLoco", "Locomotiva: peso", "t", "Trem"),
j("eLoco", "Locomotiva: eixos", "un", "Trem", { padrao: "6" }),
j("potencia", "Potência por locomotiva", "kW", "Trem"),
j("nVag", "Vagões", "un", "Trem"),
j("mVag", "Vagão carregado: peso", "t", "Trem"),
j("eVag", "Vagão: eixos", "un", "Trem", { padrao: "4" }),
j("aderencia", "Aderência f0", "", "Trem", { padrao: "0,22" }),
j("rendimento", "Rendimento da transmissão", "", "Trem", { padrao: "0,82" }),
j("eixo", "Carga por eixo para a via", "t", "Carga na via", { ajuda: "vazio = a maior do trem" }),
j("Cd", "Coeficiente dinâmico", "", "Carga na via", { padrao: "1,4" })
],
entrada: function (C) { return l(C, w.dados.concat(w.cargas)); },
calcular: function (C) { return k("ferrovia", v(), C); },
resumo: function (C) {
var D = C.curva, E = C.via, F = C.trem;
return g([["Superelevação", e(D.h, 0) + " mm"], ["Transição mínima", e(D.Lmin, 0) + " m"], ["Velocidade máxima de carga", e(D.VlimCarga, 0) + " km/h"]]
.concat(F ? [["Vagões que o trem puxa", String(F.maxVag)]] : [])
.concat([["Tensão no trilho", e(E.z.sigma, 0) + " kgf/cm²"], ["Pressão no lastro", e(E.pa, 2) + " kgf/cm²"]])
.concat(E.hReq != null ? [["Lastro necessário", e(E.hReq, 0) + " cm"]] : [])) + w.detalhe(C);
},
detalhe: function (C) {
var D = C.curva, E = C.trem, F = C.quant, G = C.via;
var H = "<h4>Curva</h4>" + h(["Item", "Valor"], [["Superelevação teórica", e(D.hTeor, 0) + " mm"], ["Superelevação prática (2/3)", e(D.hPrat, 0) + " mm"], ["Adotada", e(D.h, 0) + " mm"], ["Velocidade máxima de passageiros", e(D.VlimPass, 0) + " km/h"], ["Velocidade máxima de carga", e(D.VlimCarga, 0) + " km/h"]]);
if (E) H += "<h4>Trem na rampa e na curva</h4>" + h(["Item", "Valor"], [["Peso do trem", e(E.massa, 0) + " t"], ["Resistência total", e(E.R / 1000, 1) + " tf"], ["Esforço pela aderência", e(E.Fad / 1000, 1) + " tf"], ["Esforço pela potência", E.Fpot != null ? e(E.Fpot / 1000, 1) + " tf" : "não informada"], ["Rampa compensada (rampa + curva)", e(E.rampaComp, 2) + " %"], ["Vagões que cabem", String(E.maxVag) + " (limite: " + E.limita + ")"]]);
H += "<h4>Via por quilômetro</h4>" + h(["Material", "Quantidade"], [["Dormentes", e(F.dormentes, 0) + " un"], ["Trilho " + G.nomeTrilho + " (2 fiadas)", e(F.trilhoT, 0) + " t"], ["Lastro", e(F.lastro, 0) + " m³"], ["Sublastro", F.sublastro > 0 ? e(F.sublastro, 0) + " m³" : "sem sublastro"]]);
return H;
},
cena: function (C) { return v().cena(C); },
figuras: function (C) { return v().figuras(C); },
legenda3d: function () { return '<p class="nc-vazio">Trecho de 7,2 m de via na curva, com a superelevação: trilhos, dormentes, lastro, sublastro e terreno.</p>'; },
memorial: function (C) {
var D = C.quant, E = C.km > 0 ? C.km : 1, F = C.km > 0 ? " (" + e(C.km, 1) + " km)" : " (por km)";
var G = [["Dormentes" + F, e(D.dormentes * E, 0) + " un"], ["Trilho" + F, e(D.trilhoT * E, 0) + " t"], ["Lastro" + F, e(D.lastro * E, 0) + " m³"]];
if (D.sublastro > 0) G.push(["Sublastro" + F, e(D.sublastro * E, 0) + " m³"]);
return { titulo: C.nome, secoes: [{ titulo: "Curva, trem e materiais", html: i(w.detalhe(C)) }], figuras: v().figuras(C), quantitativos: G,
fontes: ["Manual Didático de Ferrovias (UFPR, 2023): superelevação, resistências, Zimmermann.", "INFRA S.A., PRO-00019: superelevação em curvas ferroviárias.", "Davis (1926), resistência ao movimento.", "Talbot, altura de lastro; pressões admissíveis da prática norte-americana (AREMA)."] };
}
};
function x() { return b("Tunel", "./tunel.js"); }
var y = {
id: "tunel-ferradura", titulo: "Túnel",
dados: [
{ k: "metodo", rotulo: "Tipo de maciço", tipo: "sel", opcoes: [["q", "Rocha fraturada (sistema Q)"], ["cc", "Solo ou rocha branda (convergência-confinamento)"]], padrao: "q", grupo: "Seção" },
j("B", "Vão (largura)", "m", "Seção"),
j("H", "Altura total", "m", "Seção", { ajuda: "teto em semicírculo sobre as paredes" }),
j("extensao", "Extensão", "m", "Seção", { ajuda: "para os quantitativos" }),
j("RQD", "RQD", "%", "Rocha (sistema Q)", { ajuda: "0 a 100" }),
j("Jn", "Jn: famílias de juntas", "", "Rocha (sistema Q)", { ajuda: "1 família 2; 2 famílias 4; 3 famílias 9; triturada 20" }),
j("Jr", "Jr: rugosidade", "", "Rocha (sistema Q)", { ajuda: "0,5 lisa polida a 4 descontínua" }),
j("Ja", "Ja: alteração", "", "Rocha (sistema Q)", { ajuda: "0,75 sã; 1 só manchada; 4 argila" }),
j("Jw", "Jw: água", "", "Rocha (sistema Q)", { ajuda: "1 seca; 0,66 fluxo médio; 0,33 grande fluxo" }),
j("SRF", "SRF: tensões", "", "Rocha (sistema Q)", { ajuda: "1 tensão média; 2,5 a 10 zonas fracas" }),
{ k: "ESR", rotulo: "Uso do túnel (ESR)", tipo: "sel", opcoes: [["", "escolher"], ["3", "Mina, abertura provisória (3)"], ["1.6", "Adução de água, piloto, mina permanente (1,6)"], ["1.3", "Rodovia ou ferrovia secundária, acesso (1,3)"], ["1", "Rodovia ou ferrovia principal, emboque (1,0)"], ["0.8", "Estação, uso público (0,8)"]], grupo: "Rocha (sistema Q)" },
{ k: "local", rotulo: "Trecho", tipo: "sel", opcoes: [["", "corrente"], ["intersecao", "Interseção (Jn × 3)"], ["emboque", "Emboque (Jn × 2)"]], grupo: "Rocha (sistema Q)" },
j("cobertura", "Cobertura sobre o teto", "m", "Terreno (solo ou rocha branda)"),
j("gama", "Peso específico γ", "kN/m³", "Terreno (solo ou rocha branda)"),
j("E", "Módulo de elasticidade E", "MPa", "Terreno (solo ou rocha branda)"),
j("nu", "Poisson", "", "Terreno (solo ou rocha branda)", { padrao: "0,3" }),
j("c", "Coesão c", "kPa", "Terreno (solo ou rocha branda)"),
j("phi", "Atrito φ", "°", "Terreno (solo ou rocha branda)"),
j("frac", "Convergência já ocorrida ao instalar o suporte", "", "Terreno (solo ou rocha branda)", { padrao: "0,5", ajuda: "0 a 1" })
],
cargas: [
j("tProj", "Concreto projetado: espessura", "cm", "Suporte"),
j("fck", "Concreto projetado: fck", "MPa", "Suporte", { padrao: "30" }),
j("Ec", "Concreto projetado: módulo E", "GPa", "Suporte", { padrao: "25" }),
j("tBarra", "Tirante: carga de trabalho", "kN", "Suporte", { ajuda: "vazio = sem tirantes" }),
j("sBarra", "Tirante: espaçamento (malha s × s)", "m", "Suporte"),
j("lBarra", "Tirante: comprimento", "m", "Suporte", { ajuda: "vazio = 2 + 0,15·B/ESR no sistema Q" }),
j("FSmin", "Fator de segurança do suporte", "", "Suporte", { padrao: "1,5" }),
j("hAgua", "Água acima do eixo (sem drenagem)", "m", "Água e obra", { padrao: "0" }),
j("sobre", "Sobre-escavação", "%", "Água e obra", { padrao: "10" }),
j("reflexao", "Perda por reflexão do concreto", "%", "Água e obra", { padrao: "15" })
],
entrada: function (C) { return l(C, y.dados.concat(y.cargas)); },
calcular: function (C) { return k("tunel", x(), C); },
resumo: function (C) {
var D = C.suporte, E = C.q, F = C.cc;
var G = E ? [["Q", e(E.Q, E.Q < 1 ? 3 : 1) + " (" + E.classe + ")"], ["Vão sem suporte", e(E.vaoMax, 1) + " m"], ["Pressão no teto", e(E.pTeto, 0) + " kPa"], ["Tirante de teto", e(C.Ltir.teto, 1) + " m"]]
: [["Pressão no suporte", F.peq != null ? e(D.demanda, 0) + " kPa" : "sem anel"], ["Fechamento sem suporte", e(F.defLivre, 2) + " %"], ["Fechamento com suporte", F.defEq != null ? e(F.defEq, 2) + " %" : "-"], ["Terzaghi no teto", e(C.terzaghi.sv, 0) + " kPa"]];
return g(G.concat(D.pmax > 0 ? [["Capacidade do suporte", e(D.pmax, 0) + " kPa"]] : []).concat(D.FS != null ? [["Fator de segurança", e(D.FS, 2)]] : [])) + y.detalhe(C);
},
detalhe: function (C) {
var D = C.quant, E = C.extensao > 0 ? C.extensao : 1, F = C.extensao > 0 ? " em " + e(C.extensao, 0) + " m" : " por metro";
var G = "<h4>Quantitativos" + F + "</h4>" + h(["Serviço", "Quantidade"], [["Escavação (com sobre-escavação)", e(D.escavacao * E, 1) + " m³"], ["Concreto projetado (com reflexão)", e(D.projetado * E, 1) + " m³"]]
.concat(D.tirantes > 0 ? [["Tirantes", e(D.tirantes * E, 1) + " un" + (D.metros != null ? " (" + e(D.metros * E, 0) + " m)" : "")]] : []));
if (C.q) G += "<h4>Sistema Q</h4>" + h(["Item", "Valor"], [["Vão equivalente De = vão ÷ ESR", e(C.q.De, 2) + " m"], ["Pressão no teto", e(C.q.pTeto, 0) + " kPa"], ["Pressão nas paredes", e(C.q.pParede, 0) + " kPa"], ["Tirante de teto", e(C.Ltir.teto, 2) + " m"], ["Tirante de parede", e(C.Ltir.parede, 2) + " m"]]);
else G += "<h4>Terreno</h4>" + h(["Item", "Valor"], [["Tensão no eixo p0", e(C.cc.p0, 0) + " kPa"], ["Pressão crítica (início da plastificação)", e(C.cc.pcr, 0) + " kPa"], ["Deslocamento sem suporte", e(C.cc.livre.u * 1000, 1) + " mm"], ["Raio plástico sem suporte", e(C.cc.livre.rp, 2) + " m"]]
.concat(C.cc.eq ? [["Deslocamento no equilíbrio", e(C.cc.eq.u * 1000, 1) + " mm"], ["Raio plástico no equilíbrio", e(C.cc.eq.rp, 2) + " m"]] : []));
return G;
},
cena: function (C) { return x().cena(C); },
figuras: function (C) { return x().figuras(C); },
legenda3d: function () { return '<p class="nc-vazio">Trecho de 6 m: maciço translúcido, anel de concreto projetado em cinza e tirantes em vermelho.</p>'; },
memorial: function (C) {
var D = C.quant, E = C.extensao > 0 ? C.extensao : 1, F = C.extensao > 0 ? "" : " (por metro)";
var G = [["Escavação" + F, e(D.escavacao * E, 1) + " m³"], ["Concreto projetado" + F, e(D.projetado * E, 1) + " m³"]];
if (D.tirantes > 0) G.push(["Tirantes" + F, e(D.tirantes * E, 0) + " un"]);
return { titulo: C.nome, secoes: [{ titulo: "Maciço, suporte e quantitativos", html: i(y.detalhe(C)) }], figuras: x().figuras(C), quantitativos: G,
fontes: C.q ? ["Barton, Lien e Lunde (1974) e Grimstad e Barton (1993): sistema Q.", "IS 13365-2: pressão no teto e nas paredes, ESR.", "Lamé: anel de concreto."] : ["Duncan Fama (1993): convergência em Mohr-Coulomb.", "Lamé: anel de concreto.", "Terzaghi (1946): carga de arqueamento."] };
}
};
y.dados.forEach(function (C) {
var D = C.grupo === "Rocha (sistema Q)" ? "q" : C.grupo === "Terreno (solo ou rocha branda)" ? "cc" : null;
if (D) C.se = function (E) { return (E.metodo || "q") === D; };
});
w.dados.forEach(function (C) { if (C.k === "trM" || C.k === "trI" || C.k === "trW") C.se = function (D) { return D.trilho === "outro"; }; });
function z(C) { var D = b("NativCalcUI", "./nativcalcui.js"); return D ? D.abrir(C) : null; }
function A(C) {
var D = a.BimRibbon; if (!C || !D || !D.acrescentar) return false;
D.acrescentar("massa-terreno", "Massa e terreno", "Terraplenagem", [
{ id: "terra-equip", rotulo: "Equipamentos\ne prazo", icone: "calculadora", grande: true, dica: "Escavadeira, caminhões e rolo: produção, frota, fila simulada, prazo, custo (com os seus preços), 3D e memorial." },
{ id: "terra-aterro", rotulo: "Aterro em\nsolo mole", icone: "calculadora", grande: true, dica: "Recalque no tempo, drenos verticais, ruptura no fim da construção, etapas, 3D, desenhos e memorial (DNIT 381/2022). Cálculo de apoio — o engenheiro confere e assina (ART)." }], "anotar");
C["terra-equip"] = function () { z(o); return true; };
C["terra-aterro"] = function () { z(s); return true; };
D.acrescentar("massa-terreno", "Massa e terreno", "Barragens", [
{ id: "barragem-terra", rotulo: "Barragem\nde terra", icone: "calculadora", grande: true, dica: "Vertedouro, borda livre, linha de saturação, filtro, piping, estabilidade, volumes, 3D e memorial. Pré-dimensionamento — barragem exige responsável técnico (ART) e licença." }], "anotar");
C["barragem-terra"] = function () { z(u); return true; };
D.acrescentar("massa-terreno", "Massa e terreno", "Ferrovias e túneis", [
{ id: "ferrovia-via", rotulo: "Via\nferroviária", icone: "calculadora", grande: true, dica: "Superelevação, velocidade na curva, resistência do trem e rampa, trilho, dormente, lastro, quantitativos, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "tunel-ferradura", rotulo: "Túnel", icone: "calculadora", grande: true, dica: "Sistema Q ou convergência-confinamento, concreto projetado, tirantes, quantitativos, 3D e memorial. Pré-dimensionamento — túnel exige responsável técnico (ART)." }], "anotar");
C["ferrovia-via"] = function () { z(w); return true; };
C["tunel-ferradura"] = function () { z(y); return true; };
return true;
}
var B = { EQUIP: o, ATERRO: s, BARRAGEM: u, FERROVIA: w, TUNEL: y, registrar: A, abrir: z, volumesDoModelo: m };
a.TerraUI = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
