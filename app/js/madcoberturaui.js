/*RA:c99e0c9c33b70445f8b75f75900334f7:ddc6fef3208a1c122b9ac069c614880e*/
(function (a) {
"use strict";
function b(X) { return Array.isArray(X) ? X : []; }
function c(X) { return typeof X === "number" && isFinite(X); }
function d(X) { return String(X == null ? "" : X).replace(/[&<>"]/g, function (Y) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[Y]; }); }
function e(X, Y) { var Z = Number(X); return isFinite(Z) ? Z.toFixed(Y == null ? 2 : Y).replace(".", ",") : "—"; }
function f() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (X) { return false; } }
function g(X) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(X); } catch (Y) {} }
function h() { return a.MadCobertura || null; }
function i() { return a.BIM || null; }
function j() { try { var X = i(); return X && X.editarEstado ? X.editarEstado().estado : null; } catch (Y) { return null; } }
function k(X, Y) { var Z = i(); if (!Z || !Z.editarLote) { g("O editor 3D não está aberto."); return false; } return !!Z.editarLote({ op: "lote", id: Y, origem: "madeira-cobertura", ops: X }); }
function l(X, Y) { var Z = a.BimCoberturaUI; return Z && Z.janela ? Z.janela(X, Y) : null; }
function m(X) { return b(X && X.telhados).filter(function (Y) { return Y && Y.ok && (Y.modo !== "extrusao" || !!(a.BimTelhado && a.BimTelhado.perimetroVirtual && a.BimTelhado.perimetroVirtual(Y))); }); }
var n = { rodando: false, fila: [], pref: { aparente: false, ligacaoOculta: false, forro: false, apoio: null, tesoura: null }, timer: 0, ultimo: {}, worker: null, progresso: null, resultado: {} };
function o() { try { var X = a.Gestao; return String((X && X._bimSel) || "geral"); } catch (Y) { return "geral"; } }
function p() { return "orcapro:madeira:eng:v1:" + o(); }
function q() {
try { var X = a.localStorage.getItem(p()), Y = X ? JSON.parse(X) : null; return Y && Y.estado && Y.estado.obra ? JSON.parse(JSON.stringify(Y.estado.obra)) : {}; } catch (Z) { return {}; }
}
function r(X, Y, Z) {
try {
var _ = a.localStorage.getItem(p()), $ = _ ? JSON.parse(_) : null, aa = a.MadEngEntrada;
if (!$ || !$.estado) $ = { v: 2, estado: aa ? aa.migrar({}) : { obra: {} }, resumos: {}, porTip: {} };
$.estado.obra = $.estado.obra || {}; $.estado.obra.lat = X; $.estado.obra.lon = Y; if (Z) $.estado.obra.local = Z;
a.localStorage.setItem(p(), JSON.stringify($)); return true;
} catch (ba) { return false; }
}
function s(X) {
var Y = a.IcarGeo, Z = null; X = String(X || "").replace(/[−–]/g, "-").trim();
if (Y && Y.lerCoordenada) { try { Z = Y.lerCoordenada(X); } catch ($) { Z = null; } }
if (!Z) { var _ = /^\s*(-?\d+(?:[.,]\d+)?)\s*[;,\s]\s*(-?\d+(?:[.,]\d+)?)\s*$/.exec(X); if (_) Z = { lat: parseFloat(_[1].replace(",", ".")), lon: parseFloat(_[2].replace(",", ".")) }; }
return Z && c(Z.lat) && c(Z.lon) ? Z : null;
}
function t() { try { var X = /[?&]v=([^&]+)/.exec(String(a.location && a.location.search || "")); return X ? X[1] : ""; } catch (Y) { return ""; } }
function u(X, Y) {
return new Promise(function (Z, _) {
var $ = "mc" + new Date().getTime(), aa = null;
function ba(ca) {
var da = a.MadEngWorker; if (!da) { _(new Error("o motor da madeira não carregou (" + ca + ")")); return; }
var ea = da.MOTORES.filter(function (ha) { return !a[da.GLOBAL_DE[ha]] || /^mad(dimensionar2|auditor|ligacoes|tipologias)/.test(ha); }), fa = 0, ga = a.document;
(function ha() {
if (fa >= ea.length) { setTimeout(function () { try { Z(JSON.parse(JSON.stringify(da.rodar(X, null)))); } catch (ka) { _(ka); } }, 60); return; }
var ia = ea[fa++], ja = ga.createElement("script"); ja.src = "js/" + ia + (t() ? "?v=" + encodeURIComponent(t()) : ""); ja.async = false; ja.onload = ha; ja.onerror = function () { _(new Error("não carregou js/" + ia)); };
(ga.head || ga.documentElement).appendChild(ja);
})();
}
try { aa = new a.Worker("js/madengworker.js" + (t() ? "?v=" + encodeURIComponent(t()) : "")); } catch (ca) { aa = null; }
if (!aa) { ba("o navegador não abriu o processo paralelo"); return; }
n.worker = aa;
aa.onmessage = function (ca) {
var da = ca.data || {}; if (da.id !== $) return;
if (da.tipo === "progresso") { if (Y) Y(da); }
else if (da.tipo === "fim") { try { aa.terminate(); } catch (ea) {} n.worker = null; try { Z(JSON.parse(da.texto)); } catch (ea) { _(ea); } }
else if (da.tipo === "erro") { try { aa.terminate(); } catch (ea) {} n.worker = null; if (/Não carregou/.test(da.mensagem || "")) ba(da.mensagem); else _(new Error(da.mensagem)); }
};
aa.onerror = function (ca) { if (ca && ca.preventDefault) ca.preventDefault(); try { aa.terminate(); } catch (da) {} n.worker = null; ba("o processo paralelo falhou"); };
aa.postMessage({ tipo: "calcular", id: $, sol: X });
});
}
function v(X) {
var Y = a.document, Z = 0;
return new Promise(function (_, $) {
(function aa() {
while (Z < X.length && a[X[Z][0]]) Z++;
if (Z >= X.length) { _(true); return; }
var ba = X[Z][1], ca = Y.createElement("script"); Z++;
ca.src = "js/" + ba + (t() ? "?v=" + encodeURIComponent(t()) : ""); ca.async = false; ca.onload = aa; ca.onerror = function () { $(new Error("não carregou js/" + ba)); };
(Y.head || Y.documentElement).appendChild(ca);
})();
});
}
function w(X) {
var Y = X && X.calcMadeira && X.calcMadeira.cfg ? (h() && h().cfgEfetiva ? h().cfgEfetiva(X.calcMadeira) : X.calcMadeira.cfg) : null, Z = n.pref;
return { sistema: Y ? Y.sistema : null, apoio: Y ? Y.apoio : Z.apoio, tesoura: Y ? Y.tesoura : Z.tesoura, fechamento: Y ? Y.fechamento : Z.fechamento, aparente: Y ? !!Y.aparente : Z.aparente, ligacaoOculta: Y ? !!Y.ligacaoOculta : Z.ligacaoOculta, forro: Y ? !!Y.forro : Z.forro };
}
function x(X) {
var Y = l("Onde é a obra?", '<p>O vento da cobertura (NBR 6123) sai do V0 do local. Digite as <b>coordenadas</b> da obra (ex.: <code>−19,92 −43,94</code>) ou cole o link do mapa.</p>' +
'<p><input id="mcob-loc" class="inp" style="width:100%" placeholder="latitude longitude"></p><p><button type="button" class="btn" id="mcob-loc-ok">Usar e calcular</button></p><p id="mcob-loc-msg" style="color:#b9770e"></p>');
if (!Y) { g("Informe a cidade ou as coordenadas da obra no módulo Madeira (Estruturas de madeira › passo 1)."); return; }
Y.querySelector("#mcob-loc-ok").addEventListener("click", function () {
var Z = s(Y.querySelector("#mcob-loc").value);
if (!Z) { Y.querySelector("#mcob-loc-msg").textContent = "Não entendi. Use dois números: latitude e longitude."; return; }
r(Math.round(Z.lat * 1e6) / 1e6, Math.round(Z.lon * 1e6) / 1e6, "");
var _ = Y.parentNode; try { var $ = Y.querySelector("[data-cob-fechar]"); if ($) $.click(); } catch (aa) {} void _; X();
});
}
function y(X) { return X ? (X.etapa === "dimensionar" ? "dimensionando (iteração " + (X.it || 0) + ")" : String(X.etapa || "")) : ""; }
function z(X, Y) {
Y = Y || {};
function Z(fa, ga) { var ha = Y.aoFim; Y.aoFim = null; if (ha) { try { ha(fa, ga); } catch (ia) { } } }
var _ = h(), $ = j(); if (!_ || !$) { g("O motor da madeira calculada não carregou."); Z(false); return false; }
var aa = m($).filter(function (fa) { return String(fa.id) === String(X); })[0]; if (!aa) { g("Telhado " + X + " não encontrado."); Z(false); return false; }
if (n.rodando) { if (n.fila.indexOf(String(X)) < 0) n.fila.push(String(X)); g("Já tem um cálculo de madeira rodando; o do telhado " + X + " entra na fila."); return true; }
var ba = w(aa); if (Y.cfg) Object.keys(Y.cfg).forEach(function (fa) { ba[fa] = Y.cfg[fa]; });
var ca = _.preparar($, X, ba, { obra: q() });
if (!ca.ok) {
if (ca.pendente === "local") { x(function () { z(X, Y); }); return false; }
g("Madeira calculada: " + ca.motivo); if (!Y.silencioso) l("Madeira calculada — telhado " + X, "<p><b>Não deu para calcular.</b></p><p>" + d(ca.motivo) + "</p>");
Z(false, { motivo: ca.motivo });
return false;
}
n.rodando = true; n.progresso = "preparando";
function da() { n.rodando = false; n.progresso = null; var fa = n.fila.shift(); if (fa) setTimeout(function () { z(fa, { silencioso: true }); }, 50); }
function ea(fa) {
var ga = fa.calc, ha = [_.opAplicar(X, ga)];
var ia = k(ha, "mc-" + X + "-" + new Date().getTime());
if (ia) { n.ultimo[X] = ga.chave; n.resultado[X] = fa; g("Madeira calculada (telhado " + X + "): " + fa.resumo); if (!Y.silencioso) N(X, fa); }
else g("Não consegui gravar o cálculo no telhado " + X + ".");
da(); Z(!!ia, fa);
}
if (ca.via === "laco") { v([["MadLig", "madligacoes.js"]]).then(function () { ea(_.rodarLaco(ca)); }, function (fa) { g("Madeira calculada: " + (fa && fa.message ? fa.message : fa)); da(); Z(false); }); return true; }
g("Calculando as tesouras do telhado " + X + " no módulo Madeira (leva alguns minutos; pode continuar trabalhando)…");
(function fa(ga) {
u(ga.sol, function (ha) { n.progresso = y(ha); }).then(function (ha) {
var ia = _.concluirMotor(ga, ha);
if (ia.repetir) { g("Madeira (telhado " + X + "): não fechou com tesouras a " + e(ga.sTes) + " m — tentando espaçamento menor…"); fa(_.proximaTentativa(ga)); return; }
ea(ia);
}, function (ha) { g("Cálculo da madeira falhou: " + (ha && ha.message ? ha.message : ha)); da(); Z(false); });
})(ca);
return true;
}
var A = "Nenhum telhado ou estrutura de madeira no modelo aberto. Desenhe o telhado (Cobertura › Cobertura) ou use 'Abrir exemplo'.";
function B(X, Y) { try { if (a.UI && a.UI.toast) a.UI.toast(X, Y || "ok", 7000); } catch (Z) {} }
function C() { try { var X = i(), Y = X && X.selecao ? X.selecao() : null; return b(Y && Y.uids); } catch (Z) { return []; } }
function D(X) {
var Y = m(X), Z = C().map(function ($) { var aa = /^edit:(.+)$/.exec(String($ || "")); return aa ? aa[1] : null; }).filter(Boolean);
var _ = Y.filter(function ($) { return Z.indexOf(String($.id)) >= 0; });
return { todos: Y, lista: _.length ? _ : Y, selecionado: _.length > 0 };
}
function E(X) {
var Y = '<div data-mcob="resumo-modelo"><p style="margin:0 0 6px"><b>Madeira calculada — ' + X.length + ' telhados do modelo</b></p><ul style="margin:0 0 0 18px;padding:0">';
X.forEach(function (Z) {
var _ = Z.out && Z.out.calc;
Y += "<li>Telhado " + d(Z.tid) + ": " + (Z.ok && _ ? "<b>" + d(_.tipologia && _.tipologia.tipo ? _.tipologia.tipo : _.sistema) + "</b> — " + d(_.sistema) + (_.preliminar ? " (PRELIMINAR)" : "") + ' <button type="button" class="btn" data-mcob-ver="' + d(Z.tid) + '">Ver o resultado</button>' : "não calculado — " + d(Z.motivo || "veja o status")) + "</li>";
});
return Y + "</ul></div>";
}
function F() { g(A); B(A, "aviso"); return { ok: false, motivo: "sem-modelo", aviso: A }; }
function G(X) {
X = X || {};
var Y = j();
if (!h() || !Y) return F();
var Z = D(Y);
if (!Z.lista.length) return F();
var _ = Z.lista.map(function (ea) { return String(ea.id); }), $ = [], aa = _.length === 1;
var ba = "Calculando a madeira " + (aa ? "do telhado " + _[0] : "de " + _.length + " telhados (" + (Z.selecionado ? "selecionados" : "todos do modelo") + ")") + " — o resultado abre no fim.";
g(ba); B(ba, "ok");
function ca() {
if (aa) return;
var ea = l("Madeira calculada — modelo", E($)); if (!ea) return;
ea.addEventListener("click", function (fa) { var ga = fa.target && fa.target.getAttribute ? fa.target.getAttribute("data-mcob-ver") : null; if (!ga) return; var ha = $.filter(function (ia) { return ia.tid === ga; })[0]; if (ha && ha.out) N(ga, ha.out); });
}
function da(ea) {
if (ea >= _.length) { ca(); return; }
var fa = _[ea];
z(fa, { silencioso: !aa, aoFim: function (ga, ha) { $.push({ tid: fa, ok: !!ga, out: ha, motivo: ha && ha.motivo }); da(ea + 1); } });
}
da(0);
return { ok: true, telhados: _, selecionado: Z.selecionado };
}
function H(X, Y, Z) {
try { var _ = new a.Blob([Y], { type: Z }), $ = a.document.createElement("a"); $.href = a.URL.createObjectURL(_); $.download = X; a.document.body.appendChild($); $.click(); setTimeout(function () { $.remove(); }, 500); return true; } catch (aa) { return false; }
}
function I(X) {
var Y = j(), Z = m(Y).filter(function (ba) { return String(ba.id) === String(X); })[0], _ = a.MadTelhadoDes;
if (!Z || !Z.calcMadeira || !Z.calcMadeira.motor || !_) { g("Calcule a madeira do telhado " + X + " antes (Madeira calculada › Calcular)."); return false; }
if (n.rodando) { g("Já tem um cálculo de madeira rodando: espere terminar."); return false; }
var $ = q(), aa = _.solicitar(Z.calcMadeira, $);
if (!aa.sol) { if (aa.pendente) { x(function () { I(X); }); return false; } g("Saídas da madeira: " + aa.motivo); return false; }
n.rodando = true; g("Gerando pranchas, memorial e orçamento do telhado " + X + ": o motor roda de novo com a mesma entrada (alguns minutos; a tela segue livre)…");
u(aa.sol, function (ba) { n.progresso = y(ba); }).then(function (ba) {
n.rodando = false; n.progresso = null;
var ca = _.saidas(ba, { obra: { nome: (a.Gestao && a.Gestao._bimNome) || "Cobertura", cidade: $.local || "" }, codigo: "COB-" + X, data: new Date().toISOString().slice(0, 10), preliminar: !!Z.calcMadeira.preliminar });
if (!ca.ok) { g("Saídas da madeira: " + (ca.motivo || (ca.memorial && ca.memorial.motivo) || "falhou")); return; }
var da = "cobertura-" + X + "-madeira";
H(da + "-memorial.html", ca.memorial.html, "text/html");
if (ca.manual && ca.manual.ok) H(da + "-manual-montagem.html", ca.manual.html, "text/html");
var ea = a.SvgPdf; if (ca.pranchas && ca.pranchas.ok && ea) H(da + "-pranchas.pdf", ea.pdf(ca.pranchas.folhas.map(function (fa) { return fa.svg; }), { titulo: "Pranchas — estrutura de madeira da cobertura " + X }), "application/pdf");
n.saidas = n.saidas || {}; n.saidas[X] = { orcamento: ca.orcamento, folhas: ca.pranchas && ca.pranchas.folhas ? ca.pranchas.folhas.length : 0 };
g("Madeira do telhado " + X + ": memorial, manual, " + (n.saidas[X].folhas) + " pranchas e orçamento (R$ " + (ca.orcamento ? ca.orcamento.custo_direto : "—") + ", " + (ca.orcamento ? ca.orcamento.ligacoes : 0) + " itens de ligação) gerados.");
}, function (ba) { n.rodando = false; n.progresso = null; g("Saídas da madeira falharam: " + (ba && ba.message ? ba.message : ba)); });
return true;
}
function J(X) {
var Y = j(), Z = m(Y).filter(function (da) { return String(da.id) === String(X); })[0], _ = a.MadEngUI;
if (!Z || !Z.calcMadeira || !Z.calcMadeira.motor || !Z.calcMadeira.motor.entrada || !_) { g("Calcule a madeira do telhado " + X + " antes."); return false; }
var $ = Z.calcMadeira.motor, aa = $.tip === "T2" ? "t2" : ($.tip === "T4" ? "t4" : "t3"), ba = q();
_.abrir(); var ca = _.estadoProjeto(); if (!ca) return false;
ca.tip = $.tip; ca[aa] = JSON.parse(JSON.stringify($.entrada)); if (ba.lat != null) { ca.obra.lat = ba.lat; ca.obra.lon = ba.lon; if (ba.local) ca.obra.local = ba.local; }
_.abrir(); try { _.passo(4); } catch (da) {}
g("Módulo Madeira aberto com a entrada do telhado " + X + " (" + $.tip + ", tesoura " + ($.variante || "—") + "). Calcular reproduz o mesmo resultado.");
return true;
}
var K = { perna: "Perna (banzo superior)", linha: "Linha (banzo inferior)", pendural: "Pendural (montante)", escora: "Escora (diagonal)", terca: "Terça", caibro: "Caibro", viga: "Viga sobre pilares", espigao: "Espigão" };
function L(X) {
try { var Y = j(), Z = m(Y).filter(function ($) { return String($.id) === String(X); })[0]; if (!Z || !Z.pacote || !Z.pacote.avisos) return ""; var _ = Z.pacote.avisos.filter(function ($) { return /^Cota: a estrutura do motor/.test($); })[0]; return _ ? _.replace(/^Cota: /, "") : ""; } catch ($) { return ""; }
}
function M(X, Y) {
var Z = '<div data-mcob="resultado"><p style="margin:0 0 6px"><b>' + (Y.preliminar ? '<span style="color:#c0392b">PRELIMINAR</span> — ' : "") + d(Y.sistema) + (Y.aparente ? " — telhado aparente" : "") + "</b></p>";
Z += "<p style=\"margin:0 0 6px\">Apoio " + (Y.apoioAuto ? "detectado no modelo" : "escolhido") + ": <b>" + d(Y.apoio) + "</b>. Telha: peso " + e(Y.pesoTelha, 2) + " kN/m² + trama " + e(Y.pesoTrama, 2) + " kN/m² = <b>" + e(Y.pesoTotal, 2) + " kN/m²</b> no cálculo. Modelo de madeira: " + d(Y.modelo) + ".</p>";
Z += '<table style="border-collapse:collapse;font-size:12px;margin:6px 0"><tr><th align="left">Peça</th><th align="left">Seção calculada</th></tr>' + Object.keys(Y.secoes || {}).map(function (ca) { var da = Y.secoes[ca]; return "<tr><td style=\"padding:2px 10px 2px 0\">" + d(K[ca] || ca) + "</td><td>" + e(da.b * 100, 0) + " × " + e(da.h * 100, 0) + " cm</td></tr>"; }).join("") + "</table>";
if (Y.espApoio) Z += "<p style=\"margin:0 0 6px\">Apoios a no máximo <b>" + e(Y.espApoio) + " m</b> (escolhido pelo laço de cálculo); terças a " + e(Y.espTerca) + " m (vão da telha / caibro).</p>";
if (Y.eta) Z += "<p style=\"margin:0 0 6px;font-size:12px\">Aproveitamento (η): " + Object.keys(Y.eta).filter(function (ca) { return Y.eta[ca] != null; }).map(function (ca) { return d(ca) + " " + e(Y.eta[ca], 3); }).join("; ") + ".</p>";
if (Y.tipologia) Z += "<p style=\"margin:0 0 6px\">Tipologia: <b>" + d(Y.tipologia.tipo) + (Y.tipologia.variante ? " · tesoura " + d(Y.tipologia.variante) : "") + "</b> (" + (Y.tipologia.auto ? "automática pela forma e pelo vão" : "escolhida") + "). " + d(Y.tipologia.criterio || "") + (Y.tipologia.fonte ? ' <span style="font-size:11px;color:#6b7280">Fonte: ' + d(Y.tipologia.fonte) + "</span>" : "") + "</p>";
var _ = X && h() ? h().situacao(j() || {}, X).sugestaoTesoura : null;
if (_) Z += "<p style=\"margin:0 0 6px;font-size:12px;color:#b9770e\"><b>Sugestão:</b> " + d(_.texto) + ' <button type="button" class="btn" data-mcob-acao="tesoura">Trocar para tesoura</button></p>';
if (Y.sugestao) Z += "<p style=\"margin:0 0 6px;font-size:12px;color:#b9770e\"><b>Sugestão:</b> " + d(Y.sugestao) + "</p>";
if (Y.motor && X) { var $ = L(X); if ($) Z += "<p style=\"margin:0 0 6px;font-size:12px;color:#b9770e\"><b>Cota:</b> " + d($) + "</p>"; }
if (Y.motor) Z += "<p style=\"margin:0 0 6px;font-size:12px\">As peças do modelo são os <b>membros do motor</b> com os sólidos cortados (encaixe de carpinteiro)" + (Y.motor.origem === "migrado" ? ' — <b>MIGRADO</b> do cálculo anterior (cópia guardada): use <b>Recalcular</b> para fechar o cálculo' : "") + ".</p>";
function aa(ca, da) { da = b(da); return da.length ? "<h4 style=\"margin:8px 0 3px\">" + ca + "</h4><ul style=\"margin:0 0 0 18px;padding:0\">" + da.map(function (ea) { return "<li>" + d(ea) + "</li>"; }).join("") + "</ul>" : ""; }
Z += aa("Por que PRELIMINAR", Y.preliminar ? Y.motivos : []) + aa("Premissas", Y.premissas) + aa("Não verificado neste cálculo", Y.naoVerificado) + aa("Avisos", Y.avisos) + aa("Sem peça própria no modelo", Y.semPeca);
var ba = Y.vigasDistribuicao;
if (ba) {
Z += "<h4 style=\"margin:10px 0 4px\">Viga de distribuição (meio da laje)</h4><p style=\"margin:0 0 4px;font-size:12px\">" + (ba.secao ? "Seção <b>" + e(ba.secao.b * 100, 0) + "×" + e(ba.secao.h * 100, 0) + " cm</b> (madeira serrada, catálogo: h ≤ " + e((ba.limites ? ba.limites.hMax_m : 0.25) * 100, 0) + " cm, L ≤ " + e(ba.limites ? ba.limites.Lmax_m : 5, 0) + " m)" : "<b>Sem seção que feche</b>") + (ba.ok ? "" : " — <b>PRELIMINAR</b>") + ". Critério de meio da laje: " + e(Y.distMeio, 2) + " m do eixo da parede/viga.</p>";
if (ba.calco) Z += "<p style=\"margin:0 0 4px;font-size:12px\"><b>Coxim</b> " + e(ba.calco.b * 100, 0) + "×" + e(ba.calco.h * 100, 0) + " cm sobre a parede (folga " + e(ba.calco.folga_mm, 1) + " mm acima da flecha de " + e(ba.calco.flecha_mm, 1) + " mm); σc90 " + e(ba.calco.sigmaC90_MPa, 2) + " ≤ fc90,d " + e(ba.calco.fc90d_MPa, 2) + " MPa (η " + e(ba.calco.eta, 2) + ").</p>";
Z += "<ul style=\"margin:0 0 4px 18px;padding:0;font-size:12px\">" + b(ba.vigas).map(function (ca) { return "<li>" + d(ca.id) + ": vão " + e(ca.L, 2) + " m, " + ca.nPontaletes + " pontalete(s); η flexão " + e(ca.etaFlexao, 2) + ", flecha " + e(ca.etaFlecha, 2) + ", lateral " + e(ca.etaLateral, 2) + ", σc90 apoio " + e(ca.etaC90Apoio, 2) + "</li>"; }).join("") + "</ul>";
if (Y.cargasNasParedes && Y.cargasNasParedes.length) Z += "<p style=\"margin:0 0 4px;font-size:12px\"><b>Cargas nas paredes/vigas</b> (reação de cálculo): " + Y.cargasNasParedes.map(function (ca) { return d(ca.apoio) + " " + e(ca.kN, 1) + " kN"; }).join(" · ") + ". Confirmar a resistência da parede com o RT.</p>";
if (ba.premissa) Z += "<p style=\"margin:0 0 4px;font-size:11px;opacity:.8\">" + d(ba.premissa) + ".</p>";
}
if (Y.tipo === "T3TU") {
if (b(Y.cargasNasParedes).length) Z += "<p style=\"margin:8px 0 0;font-size:12px\"><b>Cargas nas paredes</b> (reação de cálculo, soma dos pilares de cada parede): " + Y.cargasNasParedes.map(function (ca) { return d(ca.apoio) + " " + e(ca.kN, 1) + " kN"; }).join(" · ") + (Y.equilibrioReacoes ? "; equilíbrio vertical " + (Y.equilibrioReacoes.ok ? "fecha (±1 %)" : "NÃO fecha") : "") + ". Confirmar a resistência da parede com o RT.</p>";
if (b(Y.pendenciasRT).length) Z += "<p style=\"margin:6px 0 0;font-size:12px\"><b>Pendências ao RT (cantos côncavos):</b> " + Y.pendenciasRT.map(d).join(" ") + "</p>";
Z += "<p style=\"margin:6px 0 0;font-size:12px\"><b>Pranchas, manual de montagem e fichas de corte do T/U:</b> botão de saídas do telhado (as mesmas do L); pinos, chapas e folgas verificados nó a nó." + (b(Y.naoVerificado).length ? " <b>NÃO verificado (RT):</b> " + Y.naoVerificado.map(function (ca) { return d(String(ca).replace(/ — confirmar pelo RT\.?$/, "")); }).join(" · ") : "") + "</p>";
}
if (Y.cargasNaLaje && Y.cargasNaLaje.n) Z += "<p style=\"margin:8px 0 0;font-size:12px\"><b>Cargas na laje:</b> " + Y.cargasNaLaje.n + " pontaletes × " + e(Y.cargasNaLaje.porPonto_kN, 2) + " kN (total " + e(Y.cargasNaLaje.total_kN, 1) + " kN). " + d(Y.cargasNaLaje.aviso) + ".</p>";
if (Y.aparente) Z += "<p style=\"margin:8px 0 0;font-size:12px\">Telhado aparente: peças com acabamento à vista" + (Y.ligacaoOculta ? ", ligações ocultas" : "") + "; sem forro. Os cortes de encaixe vêm do módulo de encaixes (js/madencaixe.js) quando ele estiver no sistema.</p>";
Z += '<p style="margin:10px 0 0"><button type="button" class="btn" data-mcob-acao="recalcular">Recalcular</button> <button type="button" class="btn" data-mcob-acao="limpar">Voltar à madeira de partida</button></p>' + (Y.motor && Y.motor.entrada ? '<p style="margin:6px 0 0"><button type="button" class="btn" data-mcob-acao="saidas">Gerar pranchas, memorial e orçamento da madeira</button> <button type="button" class="btn" data-mcob-acao="modulo">Abrir no módulo Madeira</button></p>' : "") + "</div>";
void X; return Z;
}
function N(X, Y) {
var Z = Y && Y.calc ? Y.calc : null; if (!Z) return;
var _ = l("Madeira calculada — telhado " + X, M(X, Z)); if (!_) return;
_.addEventListener("click", function ($) {
var aa = $.target && $.target.getAttribute ? $.target.getAttribute("data-mcob-acao") : null; if (!aa) return;
if (aa === "recalcular") z(X, {});
if (aa === "tesoura") z(X, { cfg: { sistema: "tesoura", aparente: false } });
if (aa === "saidas") I(X);
if (aa === "modulo") J(X);
if (aa === "limpar") { k([h().opLimpar(X)], "mc-limpar-" + X); g("Cálculo removido: o telhado volta às seções de partida do SINAPI."); }
});
}
function O(X) {
var Y = [];
m(X).forEach(function (Z) { var _ = Z.calcMadeira; if (_ && !_.motor && /tesoura/i.test(String(_.sistema || "")) && (_.tipo === "T2" || _.tipo === "T3") && !(n.mantido && n.mantido[Z.id]) && !(_.cfg && _.cfg.manterV1)) Y.push(String(Z.id)); });
return Y;
}
function P(X) {
n.avisadoAntigo = n.avisadoAntigo || {};
O(X).forEach(function (Y) {
if (n.avisadoAntigo[Y]) return; n.avisadoAntigo[Y] = 1;
g("Telhado " + Y + ": cálculo da madeira da versão anterior. Nada foi alterado. Migrar para a geometria do motor / Recalcular / Manter: Cobertura › Telhado automático › Madeira calculada.");
});
}
function Q(X) {
var Y = a.MadTelhadoDes, Z = j(); if (!Y || !Z) return false;
var _ = null; try { _ = Y.migrar(Z, X, { obra: q() }); } catch ($) { _ = null; }
if (!_) { g("Telhado " + X + ": nada a migrar."); return false; }
if (_.op) k([_.op], "mc-migrar-" + X);
g(_.aviso + (_.op && _.op.calcMadeira && _.op.calcMadeira.sugestao ? " " + _.op.calcMadeira.sugestao : ""));
return !!_.op;
}
function R(X) {
n.mantido = n.mantido || {}; n.mantido[X] = 1;
var Y = j(), Z = Y && m(Y).filter(function ($) { return String($.id) === String(X); })[0];
if (Z && Z.calcMadeira) { var _ = JSON.parse(JSON.stringify(Z.calcMadeira)); _.cfg = _.cfg || {}; _.cfg.manterV1 = true; k([h().opAplicar(X, _)], "mc-manter-" + X); }
g("Telhado " + X + ": cálculo anterior MANTIDO como está."); return true;
}
function S() {
if (typeof document === "undefined" || document.hidden || n.rodando) return;
if (!f()) return;
var X = h(), Y = j(); if (!X || !Y) return;
P(Y);
m(Y).forEach(function (Z) {
if (!Z.calcMadeira || n.rodando) return;
var _ = X.situacao(Y, Z.id);
if (!_.calculado || !_.desatualizado) { delete n["estavel" + Z.id]; return; }
if (n.ultimo[Z.id] === _.chaveNova) return;
var $ = "estavel" + Z.id;
if (n[$] !== _.chaveNova) { n[$] = _.chaveNova; return; }
n.ultimo[Z.id] = _.chaveNova;
g("O telhado " + Z.id + " mudou: recalculando a madeira…");
z(Z.id, { silencioso: true });
});
}
function T() { if (!f() || n.timer || typeof a.setInterval !== "function") return; n.timer = a.setInterval(function () { try { S(); } catch (X) {} }, 1500); }
function U(X) { var Y = j(), Z = m(Y); if (!Z.length) { g("Lance um telhado (Cobertura › Cobertura) antes."); return; } Z.forEach(function (_) { X(_); }); }
function V(X, Y) {
var Z = n.pref, _ = 0;
U(function ($) { var aa = w($); aa[X] = typeof Y === "function" ? Y(aa[X]) : Y; Z[X] = aa[X]; _++; if ($.calcMadeira) z($.id, { cfg: aa, silencioso: false }); else g("Ajuste guardado: vale no próximo cálculo (Madeira calculada › Calcular)."); });
void _;
}
var W = {
ativo: f, htmlResultado: M, chaveObra: p, gravarLocal: r, lerObra: q, calcular: z, calcularModelo: G, AVISO_SEM_MODELO: A, migrarAgora: Q, manterAntigo: R, antigosPendentes: O, gerarSaidas: I, abrirNoModulo: J, mostrar: N, vigiar: S, estado: n, rodarMotor: u, htmlResultado: M,
aposLancar: function (X) { if (!f() || !h()) return false; setTimeout(function () { z(X, { silencioso: true }); }, 80); T(); return true; },
params: function (X) {
return [{ id: "b2f:te:madCalc", rotulo: "Madeira (módulo de cálculo)", tipo: "lista", valor: X.madCalc === "auto" ? "auto" : "nao",
opcoes: [{ id: "nao", rotulo: "Só desenhar (madeira de partida)" }, { id: "auto", rotulo: "Calcular ao lançar — apoio e sistema automáticos" }] }];
},
secao: function (X, Y) {
var Z = h(), _ = j(), $ = Z && _ ? Z.situacao(_, Y) : { calculado: false }, aa = [], ba = $.calc;
var ca = function (ea, fa, ga) { return { id: ea, rotulo: fa, leitura: true, valor: ga == null || ga === "" ? "—" : ga }; };
if (!$.calculado) aa.push(ca("mcob:st", "Madeira", "não calculada — madeira de partida do SINAPI"));
else {
aa.push(ca("mcob:st", "Madeira", ($.desatualizado ? "DESATUALIZADA (o telhado mudou" + (n.rodando ? "; recalculando…)" : ")") : "em dia") + (ba.preliminar ? " — PRELIMINAR" : "")));
if (ba.motor) { var da = L(Y); if (da) aa.push(ca("mcob:cota", "Deslocamento de cota", da)); }
if (ba.sugestao) aa.push(ca("mcob:sug", "Sugestão", ba.sugestao));
aa.push(ca("mcob:sis", "Sistema", ba.sistema + " · apoio " + ba.apoio + (ba.aparente ? " · aparente" : "")));
Object.keys(ba.secoes || {}).forEach(function (ea) { aa.push(ca("mcob:s" + ea, K[ea] || ea, e(ba.secoes[ea].b * 100, 0) + "×" + e(ba.secoes[ea].h * 100, 0) + " cm")); });
}
aa.push({ id: "mcob:calc", rotulo: "Cálculo", tipo: "botao", rotuloBotao: $.calculado ? "Recalcular a madeira" : "Calcular a madeira", fn: function () { z(Y, {}); } });
if ($.calculado && ba && !ba.motor && /tesoura/i.test(String(ba.sistema || ""))) {
aa.push(ca("mcob:ant", "Cálculo da versão anterior", "nada foi alterado ao abrir; escolha: Migrar, Recalcular ou Manter"));
aa.push({ id: "mcob:migrar", rotulo: "Migrar", tipo: "botao", rotuloBotao: "Migrar para a geometria do motor", fn: function () { Q(Y); } });
aa.push({ id: "mcob:manter", rotulo: "Manter", tipo: "botao", rotuloBotao: "Manter como está", fn: function () { R(Y); } });
}
if ($.calculado) aa.push({ id: "mcob:ver", rotulo: "Resultado", tipo: "botao", rotuloBotao: "Ver o resultado", fn: function () { N(Y, { calc: ba }); } });
void X; return { nome: "Madeira calculada (módulo Madeira)", params: aa };
},
registrar: function (X, Y, Z) {
var _ = a.BimRibbon;
if (!_ || !X || !h()) return false;
_.acrescentar("arquitetura", "Arquitetura", "Madeira calculada", [
{ id: "mad-cob", rotulo: "Madeira\ncalculada", icone: "calculadora", grande: true, tipo: "menu",
dica: "Calcula a madeira do telhado no módulo Madeira: o sistema detecta o apoio (laje, paredes ou pilares), escolhe tesouras, terças sobre pontaletes ou vigas sobre pilares, fecha as seções em laço e devolve o resultado para as peças do modelo (ripas e telhas pela telha escolhida). Você só sobrescreve em Ajustar.",
itens: [{ id: "mad-cob-calc", rotulo: "Calcular a madeira do telhado (automático)", icone: "calculadora" }, { id: "mad-cob-ver", rotulo: "Ver o resultado", icone: "calculadora" },
{ id: "mad-cob-ap-auto", rotulo: "Ajustar › Apoio: detectar no modelo", icone: "estrutura" }, { id: "mad-cob-ap-laje", rotulo: "Ajustar › Apoio: sobre laje (pontaletes)", icone: "estrutura" },
{ id: "mad-cob-ap-paredes", rotulo: "Ajustar › Apoio: sobre paredes (tesouras)", icone: "estrutura" }, { id: "mad-cob-ap-pilares", rotulo: "Ajustar › Apoio: pilares do modelo (aparente)", icone: "estrutura" },
{ id: "mad-cob-fech-fechado", rotulo: "Ajustar › Sextavado/oitavado: edificação FECHADA (padrão sobre paredes)", icone: "estrutura" }, { id: "mad-cob-fech-aberto", rotulo: "Ajustar › Sextavado/oitavado: cobertura ABERTA (vento NBR 6123 8.2)", icone: "estrutura" }, { id: "mad-cob-tes-auto", rotulo: "Ajustar › Tesoura: automática pelo vão (Fink simples até ~9,6 m, Pratt acima)", icone: "estrutura" }, { id: "mad-cob-tes-pratt", rotulo: "Ajustar › Tesoura Pratt", icone: "estrutura" }, { id: "mad-cob-tes-howe", rotulo: "Ajustar › Tesoura Howe", icone: "estrutura" }, { id: "mad-cob-tes-fink", rotulo: "Ajustar › Tesoura Fink (2 águas)", icone: "estrutura" },
{ id: "mad-cob-aparente", rotulo: "Telhado aparente (liga/desliga)", icone: "camadas" }, { id: "mad-cob-oculta", rotulo: "Ligações ocultas (liga/desliga)", icone: "camadas" },
{ id: "mad-cob-saidas", rotulo: "Gerar pranchas, memorial e orçamento da madeira", icone: "calculadora" }, { id: "mad-cob-modulo", rotulo: "Abrir no módulo Madeira (com esta entrada)", icone: "estrutura" },
{ id: "mad-cob-migrar", rotulo: "Cálculo anterior: Migrar para a geometria do motor", icone: "calculadora" }, { id: "mad-cob-manter", rotulo: "Cálculo anterior: Manter como está", icone: "mais" },
{ id: "mad-cob-limpar", rotulo: "Voltar à madeira de partida", icone: "mais" }] }
]);
X["mad-cob"] = function () { return true; };
X["mad-cob-calc"] = function () { T(); G({ origem: "madeira-calculada" }); return true; };
X["mad-cob-ver"] = function () { U(function ($) { var aa = h().situacao(j(), $.id); if (aa.calculado) N($.id, { calc: aa.calc }); else g("O telhado " + $.id + " ainda não foi calculado."); }); return true; };
[["auto", null], ["laje", "laje"], ["paredes", "paredes"], ["pilares", "pilares"]].forEach(function ($) { X["mad-cob-ap-" + $[0]] = function () { V("apoio", $[1]); return true; }; });
["pratt", "howe", "fink"].forEach(function ($) { X["mad-cob-tes-" + $] = function () { V("tesoura", $); return true; }; });
X["mad-cob-migrar"] = function () { U(function ($) { if ($.calcMadeira && !$.calcMadeira.motor) Q($.id); }); return true; };
X["mad-cob-manter"] = function () { U(function ($) { if ($.calcMadeira && !$.calcMadeira.motor) R($.id); }); return true; };
X["mad-cob-saidas"] = function () { U(function ($) { if ($.calcMadeira && $.calcMadeira.motor) I($.id); }); return true; };
X["mad-cob-modulo"] = function () { U(function ($) { if ($.calcMadeira && $.calcMadeira.motor) J($.id); }); return true; };
["fechado", "aberto"].forEach(function ($) { X["mad-cob-fech-" + $] = function () { V("fechamento", $); return true; }; });
X["mad-cob-tes-auto"] = function () { V("tesoura", null); return true; };
X["mad-cob-aparente"] = function () { V("aparente", function ($) { return !$; }); return true; };
X["mad-cob-oculta"] = function () { V("ligacaoOculta", function ($) { return !$; }); return true; };
X["mad-cob-limpar"] = function () { U(function ($) { if ($.calcMadeira) k([h().opLimpar($.id)], "mc-limpar-" + $.id); }); g("Madeira de partida restaurada."); return true; };
T();
return true;
}
};
a.MadCoberturaUI = W;
if (typeof module !== "undefined" && module.exports) module.exports = W;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
