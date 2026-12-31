/*RA:aff02f408cbd6fcb2c3bc075dc6ad8a1:f0ee1e0ad92f9e72e13feeba4fda667f*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
var b = a.Gestao;
var c = b.ui;
var d = "tour360";
function e() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function f(db) { return Util.esc(db == null ? "" : String(db)); }
function g(db) { return (db == null || db === "") ? "—" : Util.fmtNum(db, 2); }
function h(db) { return (db == null || db === "") ? "—" : Util.fmtNum(db, 1); }
function i() { return a.Tour360; }
function j() { return a.Tour360View; }
b._t360Tour = "";
b._t360Pid = "";
b._t360Modo = "girar";
b._t360TipoMedida = "chao";
b._t360Cliques = [];
b._t360Medida = null;
b._t360Comparar = "";
b._t360ParPid = "";
b._t360Cortina = 0.5;
b._t360Opacidade = 0.5;
b._t360FotoPid = "";
b._t360AreaCliques = [];
b._t360Area = null;
b._t360AreaFechada = false;
b._t360PosPid = "";
b._t360Mini = true;
b._t360Rumo = null;
b._t360RenderAoSair = false;
b._t360Carregado = "";
b._t360Carregando = "";
b._t360Nivel = "";
b._t360PendResolvidas = false;
b._t360FocoHid = "";
function k(db) {
if (!db) return [];
var eb = String(db.obraId || "");
return l().filter(function (fb) { return String(fb.obraId || "") === eb; })
.sort(function (fb, gb) { return String(gb.data || "").localeCompare(String(fb.data || "")); });
}
function l() {
return Util.arr(c.lista(d)).filter(function (db) {
if (!db) return false;
if (typeof Auth === "undefined" || !Auth.podeObra) return true;
return Auth.podeObra(db.obraId);
});
}
function m() {
if (!b._t360Tour) return null;
var db = Store.obter(e(), d, b._t360Tour);
if (!db) return null;
if (typeof Auth !== "undefined" && Auth.podeObra && !Auth.podeObra(db.obraId)) return null;
return db;
}
function n(db) {
if (!db || !b._t360Pid || !i()) return null;
return i().pontoDe(db, b._t360Pid);
}
function o(db) {
if (!db || !db.obraId) return null;
return Store.obter(e(), "obras", db.obraId);
}
function p(db) {
var eb = o(db);
return eb ? (eb.nome || db.obraId) : (db && db.obraNome) || "—";
}
function q(db) {
if (!db) return [];
return l().filter(function (eb) {
return eb && String(eb.obraId) === String(db.obraId);
});
}
function r() {
var db = i();
return (db && db.hojeLocal) ? db.hojeLocal() : "";
}
function s(db, eb) {
var fb = String(db || "");
if (!fb || eb === "resolvida") return false;
var gb = r();
return !!gb && fb < gb;
}
function t(db) {
if (db === "resolvida") return "Resolvida";
if (db === "persiste") return "Piorou";
return "Aberta";
}
function u(db, eb, fb) {
var gb = i();
var hb = (db && gb) ? gb.pontoDe(db, eb) : null;
if (!hb) return null;
var ib = Util.arr(hb.hotspots), jb;
for (jb = 0; jb < ib.length; jb++) if (ib[jb] && ib[jb].hid === fb) return ib[jb];
return null;
}
function v(db, eb, fb) {
var gb = i();
var hb = (db && gb) ? gb.pontoDe(db, eb) : null;
if (!hb) return null;
var ib = gb.medidasDoPonto(hb), jb;
for (jb = 0; jb < ib.length; jb++) if (ib[jb] && ib[jb].mid === fb) return ib[jb];
return null;
}
var w = "__sem__";
function x(db) {
var eb = {}, fb = [];
Util.arr(db && db.pontos).forEach(function (gb) {
var hb = (gb && gb.nivel) ? String(gb.nivel) : "";
if (!hb || eb[hb]) return;
eb[hb] = true;
fb.push(hb);
});
fb.sort(function (gb, hb) { return gb.localeCompare(hb); });
return fb;
}
function y(db) {
return Util.arr(db && db.pontos).filter(function (eb) { return eb && !eb.nivel; }).length;
}
function z(db, eb) {
if (!eb) return true;
if (eb === w) return !!db && !db.nivel;
return !!db && String(db.nivel) === eb;
}
function A(db) {
var eb = b._t360Nivel;
if (!eb) return "";
if (eb === w) return y(db) ? eb : "";
return x(db).indexOf(eb) > -1 ? eb : "";
}
function B(db) {
var eb = b._t360Nivel;
return Util.arr(db && db.pontos).filter(function (fb) { return z(fb, eb); });
}
function C(db, eb) {
return Util.arr(db && db.pontos).filter(function (fb) { return z(fb, eb); }).length;
}
function D(db) {
var eb = x(db);
if (!eb.length) return "";
var fb = (eb.indexOf(w) < 0) ? y(db) : 0;
var gb = Util.arr(db.pontos).length;
var hb = '<select id="t360-nivel-sel" data-gacao="t360-nivel">'
+ '<option value=""' + (b._t360Nivel ? "" : " selected") + ">Todos os pavimentos (" + gb + ")</option>"
+ eb.map(function (ib) {
return '<option value="' + f(ib) + '"' + (b._t360Nivel === ib ? " selected" : "") + ">"
+ f(ib) + " (" + C(db, ib) + ")</option>";
}).join("")
+ (fb
? '<option value="' + w + '"' + (b._t360Nivel === w ? " selected" : "") + ">Sem pavimento informado (" + fb + ")</option>"
: "")
+ "</select>";
return c.campo("Pavimento", hb);
}
function E(db, eb) {
try {
if (typeof Fotos !== "undefined" && Fotos.carimbarRemotos) {
var fb = [];
Util.arr(db.pontos).forEach(function (ib) {
if (!ib) return;
if (ib.foto) fb.push(ib.foto);
if (ib.projecao && ib.projecao.foto) fb.push(ib.projecao.foto);
});
if (db.planta && db.planta.foto) fb.push(db.planta.foto);
Fotos.carimbarRemotos(fb);
}
} catch (ib) {}
try { if (i() && i().migrarAreas) i().migrarAreas(db); } catch (ib) {}
var gb = Store.salvar(e(), d, db);
if (!gb) {
UI.toast("NÃO consegui gravar esta visita — o armazenamento do navegador está cheio. Faça um backup em Configurações e apague visitas antigas antes de tentar de novo. O que você acabou de fazer NÃO foi salvo.", "erro");
return null;
}
if (gb && !eb && String(db.estado) === "publicado" && b._republicarPortal) {
var hb = o(db);
if (hb && hb.portalUser && F()) {
try {
b._republicarPortal(hb, function (ib) {
if (ib && (ib.ok || ib.semPortal)) return;
UI.toast("A alteração foi gravada aqui, mas o Portal do cliente NÃO foi atualizado ("
+ ((ib && ib.erro) || "sem detalhe") + ") — ele ainda vê a versão anterior. Republique a visita com internet.", "erro");
});
} catch (ib) {}
}
}
return gb;
}
function F() {
var db = i();
if (!db || typeof db.podePublicarPapel !== "function") return false;
var eb = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
try { return !!db.podePublicarPapel(eb); } catch (fb) { return false; }
}
function G() {
var db = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
return {
autorId: String(db._usuarioId || ""),
autor: (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : ""
};
}
function H(db, eb) {
return '<div class="card mb t360-aviso" style="border-left:4px solid var(--ambar,#b45309)">'
+ "<b>" + f(db) + "</b>" + (eb ? "<div>" + eb + "</div>" : "") + "</div>";
}
function I(db, eb) {
return '<div class="card mb t360-erro" style="border-left:4px solid #dc2626">'
+ "<b>" + f(db) + "</b>" + (eb ? "<div>" + eb + "</div>" : "") + "</div>";
}
function J(db) {
if (!db || !db.length) return "";
return '<ul style="margin:8px 0 0 18px">' + db.map(function (eb) { return "<li>" + f(eb) + "</li>"; }).join("") + "</ul>";
}
function K(db, eb, fb) {
var gb = [["resolvida", "Resolvida"], ["aberta", "Continua aberta"], ["persiste", "Piorou"]];
return gb.map(function (hb) {
var ib = (hb[0] === fb);
return '<button class="btn sm" data-gacao="t360-pend-status" '
+ 'data-pid="' + f(db) + '" data-hid="' + f(eb) + '" data-st="' + hb[0] + '"'
+ (ib
? ' aria-pressed="true" title="É como ela está marcada agora"'
+ ' style="box-shadow:inset 0 0 0 2px var(--aco,#2e6f9e);font-weight:700"'
: "")
+ ">" + hb[1] + "</button>";
}).join(" ");
}
function L(db) {
if (!db.prazo) return '<span class="muted">—</span>';
var eb = f(Util.fmtDia(db.prazo) || db.prazo);
if (s(db.prazo, db.status)) {
return '<b style="color:#dc2626">vencido em ' + eb + "</b>";
}
return eb;
}
function N(db) {
var eb = i();
if (!eb || typeof eb.pendenciasDe !== "function") return "";
var fb = eb.pendenciasDe(db) || [];
var gb = q(db);
var hb = (typeof eb.historicoTodas === "function") ? eb.historicoTodas(gb) : null;
var ib = fb.map(function (tb) {
var ub = hb ? (hb[tb.origemHid] || { visitas: 1, desde: tb.desdeData })
: ((typeof eb.historicoPendencia === "function")
? eb.historicoPendencia(gb, tb.origemHid)
: { visitas: 1, desde: tb.desdeData });
var vb = Util.num(ub.visitas) || 1;
var wb = Util.num(ub.datas) || vb;
return {
p: tb,
visitas: vb,
datas: wb,
desde: ub.desde || tb.desdeData,
arrastando: wb > 1 && tb.status !== "resolvida",
vencida: s(tb.prazo, tb.status)
};
});
var jb = 0, kb = 0, lb = 0, mb = 0;
ib.forEach(function (tb) {
if (tb.p.status === "resolvida") { mb++; return; }
jb++;
if (tb.arrastando) kb++;
if (tb.vencida) lb++;
});
var nb = null;
if (typeof eb.resumoPendencias === "function") {
try { nb = eb.resumoPendencias(gb, eb.hojeLocal()); } catch (tb) { nb = null; }
}
var ob = !!(nb && nb.tourId && String(nb.tourId) === String(db.id));
var pb = (ob && nb.deixadas) || [];
var qb = '<div class="card mb t360-pendencias"'
+ (kb || lb || pb.length ? ' style="border-left:4px solid #dc2626"' : "")
+ "><b>Pendências desta visita</b>";
var rb = "";
if (pb.length) {
rb = '<div class="card t360-pend-deixadas" style="border-left:4px solid #dc2626;margin:8px 0">'
+ "<b>" + pb.length + " pendência(s) ficaram para trás</b>"
+ '<p class="muted" style="margin:4px 0 0">Elas continuavam abertas numa visita anterior e não vieram para esta — '
+ "ou esta visita nasceu do zero, ou a estação foi apagada, ou o apontamento foi excluído. "
+ "Ninguém as marcou como resolvidas: elas só saíram da lista.</p>"
+ '<ul style="margin:6px 0 0 18px">'
+ pb.slice(0, 5).map(function (tb) {
return "<li>" + f(tb.estacao || "estação") + " · " + f(tb.texto || "sem descrição")
+ ' <span class="muted">(última vez em ' + f(Util.fmtDia(tb.ultimaData) || tb.ultimaData) + ")</span></li>";
}).join("")
+ (pb.length > 5 ? '<li class="muted">+' + (pb.length - 5) + " outra(s)</li>" : "")
+ "</ul></div>";
}
if (nb && Util.num(nb.mesmaData) > 1 && ob) {
rb += '<p class="muted" style="margin:6px 0 0">⚠ Esta obra tem '
+ Util.num(nb.mesmaData) + " visitas na data " + f(Util.fmtDia(nb.data) || nb.data)
+ '. A cobrança de pendências considera esta ("' + f(nb.titulo || db.titulo || "sem título") + '").</p>';
}
if (!fb.length) {
return qb + rb + '<p class="muted" style="margin:6px 0 0">Nenhuma. '
+ "Um comentário só vira pendência quando o tipo dele é <b>Atenção</b> ou <b>Pendência</b> — "
+ "esses dois atravessam para a próxima visita (por <b>Repetir visita</b>) enquanto não forem marcados como resolvidos. "
+ "Comentário e Aprovado são recado do dia e ficam nesta visita.</p></div>";
}
qb += rb;
qb += '<p class="muted" style="margin:6px 0 10px">'
+ "<b>" + jb + "</b> em aberto"
+ (kb ? " · <b style=\"color:#b45309\">" + kb + " se arrastando por mais de uma visita</b>" : "")
+ (lb ? " · <b style=\"color:#dc2626\">" + lb + " com prazo vencido</b>" : "")
+ (mb ? ' · <span class="muted">' + mb + " resolvida(s)</span>" : "")
+ "</p>";
ib.sort(function (tb, ub) {
var vb = (tb.p.status === "resolvida" ? 0 : 1) + (tb.arrastando ? 2 : 0) + (tb.vencida ? 4 : 0);
var wb = (ub.p.status === "resolvida" ? 0 : 1) + (ub.arrastando ? 2 : 0) + (ub.vencida ? 4 : 0);
if (vb !== wb) return wb - vb;
return String(tb.desde || "").localeCompare(String(ub.desde || ""));
});
qb += '<table class="tbl t360-tab-pendencias"><thead><tr>'
+ "<th>Estação</th><th>O que foi apontado</th><th>Desde</th><th>Responsável</th><th>Prazo</th><th>Situação</th><th></th>"
+ "</tr></thead><tbody>";
var sb = 0;
ib.forEach(function (tb) {
var ub = tb.p;
if (ub.status === "resolvida" && !b._t360PendResolvidas) return;
sb++;
var vb = tb.vencida ? "background:rgba(220,38,38,.10)"
: (tb.arrastando ? "background:rgba(180,83,9,.10)" : "");
qb += '<tr' + (vb ? ' style="' + vb + '"' : "") + ">"
+ "<td><b>" + f(ub.estacao || "—") + "</b>"
+ (ub.nivel ? '<br><span class="muted">' + f(ub.nivel) + "</span>" : "")
+ "</td>"
+ '<td style="min-width:200px">' + f(ub.texto || "—") + "</td>"
+ "<td>" + f(Util.fmtDia(tb.desde) || "—")
+ (tb.visitas > 1
? '<br>' + (tb.datas > 1 ? '<b style="color:#b45309">' : '<span class="muted">')
+ "há " + tb.visitas + " visitas" + (tb.datas > 1 ? "</b>" : "</span>")
: '<br><span class="muted">1ª visita</span>')
+ "</td>"
+ "<td>" + (ub.responsavel ? f(ub.responsavel) : '<span class="muted">sem dono</span>') + "</td>"
+ "<td>" + L(ub) + "</td>"
+ "<td>" + f(t(ub.status))
+ (ub.status === "resolvida" && ub.resolvidoEm ? '<br><span class="muted">em ' + f(Util.fmtDia(ub.resolvidoEm) || ub.resolvidoEm) + "</span>" : "")
+ "</td>"
+ "<td>"
+ '<div style="white-space:nowrap;margin-bottom:4px">'
+ '<button class="btn sm" data-gacao="t360-pend-ir" data-pid="' + f(ub.pid) + '" data-hid="' + f(ub.hid) + '" '
+ 'title="Abre a estação no 360 e gira até o ponto marcado na foto">Ver na foto</button> '
+ '<button class="btn sm" data-gacao="t360-editar-coment" data-pid="' + f(ub.pid) + '" data-hid="' + f(ub.hid) + '">Editar</button>'
+ "</div>"
+ '<div style="white-space:nowrap">' + K(ub.pid, ub.hid, ub.status) + "</div>"
+ "</td></tr>";
});
qb += "</tbody></table>";
if (!sb) {
qb += '<p class="muted" style="margin:8px 0 0">Todas as pendências desta visita estão resolvidas.</p>';
}
if (mb) {
qb += '<div class="flex mt"><button class="btn sm" data-gacao="t360-pend-resolvidas">'
+ (b._t360PendResolvidas ? "Esconder as resolvidas" : "Mostrar as " + mb + " resolvida(s)")
+ "</button></div>";
}
qb += '<p class="muted" style="margin:10px 0 0">Ao criar a próxima visita com <b>Repetir visita</b>, tudo que estiver '
+ "<b>em aberto</b> ou <b>piorou</b> nasce lá de novo, ligado a esta aparição — o que estiver "
+ "<b>resolvido</b> fica só no histórico.</p>";
return qb + "</div>";
}
b.renderTour360 = function () {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("tour360")) return b._semPermissao("tour360");
if (!i()) return b._moduloNaoCarregado("Tour Virtual 360", "js/tour360.js");
var db = m();
if (db && b._t360Pid) return V(db);
if (db) return P(db);
if (b._t360Tour) { b._t360Tour = ""; b._t360Pid = ""; }
return O();
};
function O() {
var db = i();
var eb = l().slice().sort(function (ib, jb) {
return String(jb.data || "").localeCompare(String(ib.data || ""));
});
var fb = a.Modulo.cab({ icone: "camera", titulo: "Tour Virtual 360",
sub: eb.length ? eb.length + " visita" + (eb.length === 1 ? "" : "s") + " · a foto que gira, comparada mês a mês" : "As visitas em foto 360 navegável",
primariaHtml: '<button class="btn primary" data-gacao="t360-nova">+ Nova visita</button>' });
if (!eb.length) return fb + c.vazioKit({ icone: "camera", titulo: "Nenhuma visita 360 registrada",
texto: "Cada visita é um conjunto de estações — pontos fixos da obra onde a foto 360 é tirada. A comparação entre dois meses existe quando a visita nova nasce da anterior, pelo botão Repetir visita." });
var gb = db.peso ? db.peso(l()) : null;
if (gb && gb.estado !== "ok") {
fb += a.Modulo.aviso({ tom: gb.estado === "perigo" ? "erro" : "alerta",
titulo: gb.estado === "perigo" ? "A sincronização está prestes a parar" : "Espaço na nuvem", texto: gb.aviso });
}
var hb = fb;
fb = '<table class="tbl t360-tabela"><thead><tr><th>Data</th><th>Visita</th><th>Obra</th>'
+ '<th class="num">Estações</th><th class="num">Com foto</th><th>Situação</th><th></th></tr></thead><tbody>';
eb.forEach(function (ib) {
var jb = db.resumo(ib);
var kb = o(ib);
var lb = db.estadoDe(ib, !!(kb && kb.portalUser));
var mb = lb === "publicado" ? "Publicada para o cliente"
: lb === "pronto" ? "Pronta (obra sem Portal)" : "Rascunho";
fb += '<tr class="t360-linha"><td><b>' + f(Util.fmtDia(ib.data) || ib.data) + "</b></td>"
+ "<td>" + f(ib.titulo || "—") + "</td>"
+ "<td>" + f(p(ib)) + "</td>"
+ '<td class="num">' + jb.pontos + "</td>"
+ '<td class="num">' + jb.comFoto + (jb.semFoto ? ' <span class="muted">(' + jb.semFoto + " sem)</span>" : "") + "</td>"
+ "<td>" + f(mb) + (jb.fotosPendentes ? ' <span class="muted">· ' + jb.fotosPendentes + " foto(s) por subir</span>" : "") + "</td>"
+ '<td class="t360-acoes" style="white-space:nowrap">'
+ '<button class="btn sm" data-gacao="t360-abrir" data-id="' + f(ib.id) + '">Abrir</button> '
+ '<button class="btn sm" data-gacao="t360-repetir" data-id="' + f(ib.id) + '" '
+ 'title="Cria a próxima visita com os mesmos pontos desta, para comparar mês a mês">Repetir visita</button> '
+ '<button class="btn sm primary" data-gacao="t360-publicar" data-id="' + f(ib.id) + '">'
+ (String(ib.estado) === "publicado" ? "Republicar" : "Publicar") + "</button> "
+ (String(ib.estado) === "publicado"
? '<button class="btn sm ghost" data-gacao="t360-despublicar" data-id="' + f(ib.id) + '" '
+ 'title="Tira esta visita do Portal do cliente">Despublicar</button>'
: "")
+ "</td></tr>";
});
return hb + a.Modulo.secao({ titulo: "Visitas", corpoHtml: fb + "</tbody></table>" });
}
function P(db) {
var eb = i();
var fb = eb.validar(db);
var gb = eb.cabePonto(db);
var hb = eb.resumo(db);
b._t360Nivel = A(db);
var ib = (typeof a.Tour360Rel !== "undefined");
var jb = '<span class="muted" style="margin-right:12px;align-self:center">'
+ f(p(db)) + " · " + f(Util.fmtDia(db.data) || db.data) + "</span>"
+ (ib
? '<button class="btn sm" data-gacao="t360-rel-pendencias" data-id="' + f(db.id) + '">Pendências</button> '
+ '<button class="btn sm" data-gacao="t360-antes-depois" data-id="' + f(db.id) + '">Antes e depois</button> '
+ '<button class="btn sm" data-gacao="t360-relatorio" data-id="' + f(db.id) + '">Relatório fotográfico</button> '
+ '<button class="btn sm" data-gacao="t360-video" data-id="' + f(db.id) + '">Gerar vídeo</button> '
: "")
+ '<button class="btn sm" data-gacao="t360-editar-tour">Editar visita</button> '
+ (String(db.estado) === "publicado"
? '<button class="btn sm ghost" data-gacao="t360-despublicar" data-id="' + f(db.id) + '">Despublicar</button> '
: "")
+ '<button class="btn sm" data-gacao="t360-voltar">Voltar à lista</button> ';
var kb = b._head(c.svg("galeria") + f(db.titulo || "Visita"), null, null, jb);
kb += '<div class="card mb t360-resumo"><div class="flex" style="gap:22px;flex-wrap:wrap">'
+ '<span><b>' + hb.pontos + "</b> estação(ões)</span>"
+ '<span><b>' + hb.comFoto + "</b> com foto</span>"
+ '<span><b>' + hb.comentarios + "</b> comentário(s)</span>"
+ '<span><b>' + hb.pontosDeAtencao + "</b> ponto(s) de atenção</span>"
+ '<span><b>' + hb.medidas + "</b> medida(s)</span>"
+ (hb.fotosPendentes ? '<span class="muted">' + hb.fotosPendentes + " foto(s) " + ((typeof Fotos !== "undefined" && Fotos.parada && Fotos.parada()) ? "por subir: sincronização desligada" : "ainda subindo") + "</span>" : "")
+ "</div>"
+ (db.baseadoEm ? '<p class="muted" style="margin:10px 0 0">Esta visita nasceu de outra: as estações têm o mesmo identificador, então o comparativo funciona.</p>' : "")
+ "</div>";
if (String(db.estado) === "publicado" && !F()) {
var lb = o(db);
if (lb && lb.portalUser) {
kb += H("Esta visita está no ar, e você não pode reenviá-la",
"<p>O que você alterar aqui fica gravado, mas a tela do cliente só muda quando quem publica reenviar a obra. "
+ "Avise quem responde pela obra para republicar.</p>");
}
}
kb += N(db);
if (fb.erros.length) kb += I("Antes de publicar", J(fb.erros));
if (fb.avisos.length) kb += H("Para você saber", J(fb.avisos));
kb += H("Como tirar a foto que gira em 360",
"<p>A foto se tira no <b>aplicativo de câmera do celular</b> e volta para cá pelo botão "
+ "<b>Usar foto do celular</b>, na linha da estação. O OrçaPRO <b>não consegue</b> abrir a câmera "
+ "já no modo certo — isso é regra do navegador, não ajuste faltando.</p>"
+ "<ol style=\"margin:6px 0 6px 18px\">"
+ "<li>Abra a câmera e procure <b>Foto esférica</b>, <b>Photo Sphere</b> ou <b>360</b> — o modo que dá a volta inteira, com chão e teto.</li>"
+ "<li>Fique parado no mesmo lugar e siga os pontos até fechar a volta.</li>"
+ "<li>Volte aqui e toque em <b>Usar foto do celular</b>.</li>"
+ "</ol>"
+ "<p class=\"muted\">O <b>Panorama</b> comum (varrer para o lado) também serve para girar e navegar, "
+ "mas <b>não mede</b>: ele sai em faixa, e o aplicativo só sabe quanto você girou se você disser.</p>"
+ "<p class=\"muted\"><b>iPhone, antes de tirar:</b> Ajustes › Câmera › Formatos › <b>Mais compatível</b>. "
+ "Em Alta eficiência a foto sai em HEIC e o navegador não abre.<br>"
+ "<b>Foto que veio por WhatsApp:</b> peça para reenviarem <b>como documento</b>. Como “foto”, o aplicativo "
+ "apaga a etiqueta de 360 e a medição some.</p>");
var mb = Util.arr(db.pontos);
if (!mb.length) {
kb += c.vazioBox("Esta visita ainda não tem estação nenhuma", "t360-add-ponto", "Adicionar a primeira estação");
} else {
var nb = B(db);
var ob = D(db);
if (ob) {
kb += '<div class="row t360-filtro-nivel">' + ob
+ c.campo("Mostrando", '<div style="padding-top:9px">'
+ (b._t360Nivel
? "<b>" + nb.length + "</b> de " + mb.length + " estação(ões) — o filtro está escondendo " + (mb.length - nb.length) + "."
: "<b>" + mb.length + "</b> estação(ões) — todos os pavimentos.")
+ "</div>")
+ "</div>";
}
kb += '<table class="tbl t360-pontos"><thead><tr><th></th><th>Estação</th><th>Nível</th>'
+ '<th class="num">Altura da câmera</th><th class="num">Comentários</th><th class="num">Medidas</th><th></th></tr></thead><tbody>';
nb.forEach(function (pb) {
var qb = !!pb.foto;
kb += '<tr class="t360-ponto">'
+ '<td><span class="t360-thumb" data-t360foto="' + f(pb.pid) + '">'
+ (qb ? "" : '<span class="muted t360-sem-foto">sem foto</span>') + "</span></td>"
+ "<td><b>" + f(pb.nome) + "</b>"
+ (pb.tipo !== "equirect" ? ' <span class="muted">(foto comum — não gira em 360)</span>' : "")
+ "</td>"
+ "<td>" + f(pb.nivel || "—") + "</td>"
+ '<td class="num">' + g(pb.alturaCam) + " m</td>"
+ '<td class="num">' + Util.arr(pb.hotspots).length + "</td>"
+ '<td class="num">' + eb.medidasDoPonto(pb).length + "</td>"
+ '<td class="t360-acoes" style="white-space:nowrap">'
+ (qb ? '<button class="btn sm primary" data-gacao="t360-ver" data-pid="' + f(pb.pid) + '">Abrir 360</button> ' : "")
+ '<button class="btn sm primary" data-gacao="t360-importar" data-pid="' + f(pb.pid) + '" '
+ 'title="Abre a galeria do celular: é por aqui que entra a foto tirada em Foto esférica ou Panorama">'
+ (qb ? "Trocar a foto 360" : "Usar foto do celular") + "</button> "
+ '<button class="btn sm" data-gacao="t360-foto" data-pid="' + f(pb.pid) + '" '
+ 'title="Abre a câmera: sai uma foto comum, que registra o ponto mas não gira em 360">Tirar foto comum</button> '
+ '<button class="btn sm" data-gacao="t360-editar-ponto" data-pid="' + f(pb.pid) + '">Editar</button> '
+ '<button class="btn sm danger" data-gacao="t360-excluir-ponto" data-pid="' + f(pb.pid) + '">Excluir</button>'
+ "</td></tr>";
});
kb += "</tbody></table>";
}
kb += Q(db);
kb += '<div class="flex mt t360-rodape">'
+ '<button class="btn primary" data-gacao="t360-add-ponto"' + (gb.cabe ? "" : " disabled") + ">+ Adicionar estação</button>"
+ '<span class="muted" style="align-self:center;margin-left:12px">'
+ (gb.cabe ? "Cabem mais " + gb.restam + " estação(ões) nesta visita." : "Esta visita chegou ao limite de estações — um tour maior que isso ninguém navega.")
+ "</span>"
+ '<span style="flex:1"></span>'
+ '<button class="btn danger" data-gacao="t360-excluir-tour">Excluir esta visita</button>'
+ "</div>";
kb += '<input type="file" id="t360-foto-in" accept="image/*" capture="environment" style="display:none">'
+ '<input type="file" id="t360-foto-imp" accept="image/*" style="display:none">'
+ '<input type="file" id="t360-planta-in" accept="image/*" style="display:none">';
return kb;
}
function Q(db) {
var eb = Util.arr(db.pontos);
var fb = eb.filter(function (hb) { return hb && hb.planta; });
var gb = '<div class="card mb t360-planta"><b>Planta baixa desta visita</b>';
if (!db.planta || !db.planta.foto) {
gb += '<p class="muted" style="margin:6px 0 10px">Com uma planta anexada, o visualizador ganha um <b>minimapa</b> no canto — um pino por estação, e o pino leva para lá. '
+ "O cliente vê o mesmo mapa no Portal. E quando ninguém fixou o rumo de uma seta na foto, ele sai da posição das duas estações na planta.</p>"
+ '<button class="btn" data-gacao="t360-planta-anexar">Anexar imagem da planta</button> '
+ (U() ? '<button class="btn" data-gacao="t360-planta-bim">Usar a planta baixa do BIM</button> ' : "")
+ '<span class="muted">Serve qualquer imagem: a prancha exportada como PNG, uma foto do papel, ou o corte do modelo. '
+ "PDF não entra direto — exporte como imagem antes.</span>";
return gb + "</div>";
}
gb += '<p class="muted" style="margin:6px 0 10px">Escolha a estação abaixo e <b>clique na planta</b> no lugar onde ela fica. '
+ fb.length + " de " + eb.length + " estação(ões) posicionada(s).</p>";
gb += '<div class="row">' + c.campo("Estação a posicionar",
'<select id="t360-pos-sel" data-gacao="t360-posicionar-sel">'
+ '<option value="">— escolha a estação —</option>'
+ eb.map(function (hb) {
return '<option value="' + f(hb.pid) + '"' + (hb.pid === b._t360PosPid ? " selected" : "") + ">"
+ f(hb.nome) + (hb.planta ? " (já posicionada)" : "") + "</option>";
}).join("") + "</select>") + "</div>";
gb += '<div id="t360-planta-quadro" style="position:relative;display:inline-block;max-width:100%;line-height:0;cursor:crosshair">'
+ '<img id="t360-planta-img" alt="Planta baixa da visita" style="display:block;max-width:100%;height:auto;border-radius:8px;border:1px solid var(--linha,#e2e8f0)">'
+ R(eb, b._t360PosPid) + "</div>";
gb += '<div class="flex mt" style="gap:8px;flex-wrap:wrap">'
+ '<button class="btn sm" data-gacao="t360-planta-anexar">Trocar a imagem</button> '
+ (U() ? '<button class="btn sm" data-gacao="t360-planta-bim">Trocar pela planta do BIM</button> ' : "")
+ '<button class="btn sm danger" data-gacao="t360-planta-remover">Remover a planta</button>'
+ "</div>";
if (fb.length) {
gb += '<table class="tbl mt t360-pinos"><thead><tr><th>#</th><th>Estação</th><th class="num">Posição na planta</th><th></th></tr></thead><tbody>';
fb.forEach(function (hb, ib) {
gb += "<tr><td>" + (ib + 1) + "</td><td>" + f(hb.nome) + "</td>"
+ '<td class="num">' + S(hb.planta.x) + "% × " + S(hb.planta.y) + "%</td>"
+ '<td><button class="btn sm" data-gacao="t360-tirar-pino" data-pid="' + f(hb.pid) + '">Tirar o pino</button></td></tr>';
});
gb += "</tbody></table>";
}
return gb + "</div>";
}
function R(db, eb) {
var fb = "", gb = 0;
Util.arr(db).forEach(function (hb) {
if (!hb || !hb.planta) return;
gb++;
var ib = (hb.pid === eb);
fb += '<span title="' + f(hb.nome || "") + (hb.foto ? "" : " (sem foto)") + '" style="position:absolute;'
+ "left:" + S(hb.planta.x) + "%;top:" + S(hb.planta.y) + "%;transform:translate(-50%,-50%);pointer-events:none;"
+ "min-width:22px;height:22px;border-radius:999px;text-align:center;"
+ "background:" + (ib ? "var(--verde,#15803d)" : "var(--aco,#2e6f9e)") + ";color:#fff;"
+ "font:700 11px/22px var(--fonte,system-ui,sans-serif);"
+ 'box-shadow:0 0 0 2px #fff,0 0 0 4px rgba(0,0,0,.45)">' + gb + "</span>";
});
return fb;
}
function S(db) { return Math.round(Util.num(db) * 1000) / 10; }
function T() {
var db = a.Carregar;
if (db && db.temGrupo && db.temGrupo("bim") && !(db.pronto && db.pronto("bim"))) {
return "O BIM ainda não foi aberto nesta sessão: abra o módulo BIM, carregue o modelo da obra e volte aqui.";
}
return "O visualizador BIM não está disponível nesta instalação.";
}
function U() {
var db = a.BIM;
if (!db || typeof db.plantaBaixa !== "function" || typeof db.cameraAtual !== "function") return false;
try { return !!db.cameraAtual(); } catch (eb) { return false; }
}
function V(db) {
var eb = i();
var fb = n(db);
if (!fb) { b._t360Pid = ""; return P(db); }
b._t360Nivel = A(db);
var gb = (typeof a.Tour360Rel !== "undefined");
var hb = '<span class="muted" style="margin-right:12px;align-self:center">'
+ f(db.titulo || "Visita") + " · " + f(Util.fmtDia(db.data) || db.data) + "</span>"
+ (gb
? '<button class="btn sm" data-gacao="t360-relatorio" data-id="' + f(db.id) + '">Relatório fotográfico</button> '
+ '<button class="btn sm" data-gacao="t360-video" data-id="' + f(db.id) + '">Gerar vídeo</button> '
: "")
+ '<button class="btn sm" data-gacao="t360-fechar-visualizador">Voltar às estações</button> ';
var ib = b._head(c.svg("galeria") + f(fb.nome || "Estação"), null, null, hb);
var jb = Util.arr(db.pontos).filter(function (ob) { return !!ob.foto; });
if (jb.length > 1) {
var kb = jb.filter(function (ob) { return z(ob, b._t360Nivel) || ob.pid === fb.pid; });
var lb = D(db);
ib += '<div class="row t360-navponto">' + c.campo("Estação",
'<select id="t360-ponto-sel" data-gacao="t360-ponto-sel">'
+ kb.map(function (ob) {
return '<option value="' + f(ob.pid) + '"' + (ob.pid === fb.pid ? " selected" : "") + ">"
+ f(ob.nome) + (ob.nivel ? " · " + f(ob.nivel) : "") + "</option>";
}).join("") + "</select>")
+ (lb || "")
+ "</div>";
if (b._t360Nivel && kb.length < jb.length) {
var mb = jb.filter(function (ob) { return z(ob, b._t360Nivel); }).length;
ib += '<p class="muted" style="margin:-6px 0 12px">'
+ (mb
? "O filtro de pavimento está escondendo " + (jb.length - kb.length) + " estação(ões) com foto."
: "Nenhuma estação deste pavimento tem foto ainda — a lista mostra a estação aberta para você não perder o lugar.")
+ " As setas dentro da foto continuam levando a todas.</p>";
}
}
var nb = [
["girar", "Girar"],
["medir", "Medir"],
["area", "Medir área"],
["comentar", "Comentar"],
["comparar", "Comparar"],
["projetado", "Projetado × Executado"]
];
ib += '<div class="flex mb t360-barra" style="gap:6px;flex-wrap:wrap">' + nb.map(function (ob) {
return '<button class="btn sm ' + (ob[0] === b._t360Modo ? "primary" : "") + '" data-gacao="t360-modo" data-modo="' + ob[0] + '">' + f(ob[1]) + "</button>";
}).join("")
+ '<span class="t360-barra-sep"></span>'
+ '<button class="btn sm" data-gacao="t360-telacheia" '
+ 'title="Tela cheia. Com o palco em foco, as setas do teclado giram e + / − aproximam.">Tela cheia</button> '
+ ((db.planta && db.planta.foto)
? '<button class="btn sm" data-gacao="t360-minimapa">' + (b._t360Mini ? "Esconder o minimapa" : "Mostrar o minimapa") + "</button>"
: "")
+ "</div>";
ib += '<div id="t360-host" class="t360-host t360-palco" style="height:min(70vh,620px);position:relative;overflow:hidden"></div>';
ib += '<div class="t360-painel mt">';
if (b._t360Modo === "medir") ib += aa(db, fb);
else if (b._t360Modo === "area") ib += ba(db, fb);
else if (b._t360Modo === "comentar") ib += ca(db, fb);
else if (b._t360Modo === "comparar") ib += da(db, fb);
else if (b._t360Modo === "projetado") ib += fa(db, fb);
else ib += W(db, fb);
ib += "</div>";
return ib;
}
function W(db, eb) {
var fb = '<div class="card"><p class="muted" style="margin:0 0 8px">'
+ "Arraste para girar, use a roda (ou dois dedos) para aproximar. "
+ "Altura da câmera nesta estação: <b>" + g(eb.alturaCam) + " m</b> — é ela que transforma ângulo em metro, "
+ "e por isso ela aparece junto de toda medida em vez de ficar escondida.</p>";
fb += Y(eb) + _(eb);
return fb + "</div>" + X(db, eb);
}
function X(db, eb) {
var fb = i();
var gb = (fb && fb.setasDe) ? fb.setasDe(db, eb) : [];
var hb = {}, ib;
for (ib = 0; ib < gb.length; ib++) hb[gb[ib].pid] = true;
var jb = Util.arr(db.pontos).filter(function (ob) { return ob && ob.pid !== eb.pid; });
var kb = '<div class="card mt t360-passagens"><b>Daqui se vai para:</b>';
if (!jb.length) {
return kb + '<p class="muted" style="margin:6px 0 0">Esta visita só tem esta estação — não há para onde andar. '
+ "Volte às estações e acrescente a próxima.</p></div>";
}
kb += '<p class="muted" style="margin:6px 0 10px">A seta na foto é o que transforma um álbum de fotos redondas em passeio. '
+ "A ligação vale nos <b>dois sentidos</b>: lá também nasce a seta de volta.</p>";
if (!gb.length) {
kb += '<p class="muted">Nenhuma passagem ligada ainda.</p>';
} else {
var lb = fb.vizinhosDe ? fb.vizinhosDe(eb) : [];
var mb = {};
for (ib = 0; ib < lb.length; ib++) if (lb[ib].yaw !== null && lb[ib].yaw !== undefined) mb[lb[ib].pid] = true;
kb += '<table class="tbl t360-tab-passagens"><thead><tr><th>Estação</th><th>Rumo da seta</th><th></th></tr></thead><tbody>';
gb.forEach(function (ob) {
var pb = (ob.yaw === null || ob.yaw === undefined);
kb += "<tr><td><b>" + f(ob.nome) + "</b>"
+ (ob.nivel ? ' <span class="muted">· ' + f(ob.nivel) + "</span>" : "")
+ (ob.semFoto ? ' <span style="color:var(--ambar,#b45309)">sem foto — a seta só aparece no 360 quando esta estação tiver uma</span>' : "")
+ "</td><td>"
+ (pb
? '<span class="muted">sem rumo — gire até a passagem ficar no centro e clique em "Fixar a seta aqui"</span>'
: h(ob.yaw) + "°" + (mb[ob.pid] ? "" : ' <span class="muted">(veio da posição na planta)</span>'))
+ '</td><td style="white-space:nowrap">'
+ '<button class="btn sm" data-gacao="t360-fixar-seta" data-pid="' + f(ob.pid) + '" '
+ 'title="Grava, como rumo desta seta, a direção que você está vendo agora">Fixar a seta aqui</button> '
+ (ob.semFoto ? "" : '<button class="btn sm primary" data-gacao="t360-ir-ponto" data-pid="' + f(ob.pid) + '">Ir</button> ')
+ '<button class="btn sm danger" data-gacao="t360-desligar" data-pid="' + f(ob.pid) + '">Desligar</button>'
+ "</td></tr>";
});
kb += "</tbody></table>";
}
var nb = jb.filter(function (ob) { return !hb[ob.pid]; });
if (nb.length) {
kb += '<div class="flex mt" style="gap:8px;align-items:center;flex-wrap:wrap">'
+ '<select id="t360-ligar-sel">' + nb.map(function (ob) {
return '<option value="' + f(ob.pid) + '">' + f(ob.nome) + (ob.foto ? "" : " (sem foto)") + "</option>";
}).join("") + "</select>"
+ '<button class="btn" data-gacao="t360-ligar">Ligar a esta estação</button>'
+ '<span class="muted">A seta nasce <b>sem rumo</b>: fixe-a depois, olhando para a passagem.</span></div>';
}
if (!db.planta || !db.planta.foto) {
kb += '<p class="muted" style="margin:10px 0 0">Esta visita não tem <b>planta baixa</b>: sem ela não há minimapa, '
+ 'e a seta sem rumo fixado não tem de onde sair. Anexe uma em "Voltar às estações".</p>';
}
return kb + "</div>";
}
function Y(db) {
var eb = i();
var fb = Util.arr(db.hotspots);
if (!fb.length) return '<p class="muted">Nenhum comentário nesta estação.</p>';
var gb = '<table class="tbl t360-coments"><thead><tr><th>#</th><th>Tipo</th><th>Comentário</th>'
+ "<th>Autor</th><th>Situação</th><th>Portal</th><th></th></tr></thead><tbody>";
fb.forEach(function (hb, ib) {
var jb = !!(eb && typeof eb.ehPendencia === "function" && eb.ehPendencia(hb));
var kb = (jb && typeof eb.statusDe === "function") ? eb.statusDe(hb) : "";
var lb = jb && s(hb.prazo, kb);
gb += '<tr data-t360coment="' + f(hb.hid) + '"' + (lb ? ' style="background:rgba(220,38,38,.10)"' : "") + ">"
+ "<td>" + (ib + 1) + "</td>"
+ '<td><span class="t360-chip t360-chip-' + f(hb.tipo || "comentario") + '">' + f($(hb.tipo)) + "</span></td>"
+ "<td>" + f(hb.texto || "—") + "</td>"
+ "<td>" + f(hb.autor || "—") + "</td>"
+ "<td>"
+ (jb
? f(t(kb))
+ (hb.responsavel ? '<br><span class="muted">' + f(hb.responsavel) + "</span>" : "")
+ (hb.prazo
? "<br>" + (lb
? '<b style="color:#dc2626">vencido em ' + f(Util.fmtDia(hb.prazo) || hb.prazo) + "</b>"
: '<span class="muted">prazo ' + f(Util.fmtDia(hb.prazo) || hb.prazo) + "</span>")
: "")
: '<span class="muted">—</span>')
+ "</td>"
+ "<td>" + (hb.paraCliente ? "sim" : "não") + "</td>"
+ '<td style="white-space:nowrap">'
+ '<button class="btn sm" data-gacao="t360-editar-coment" data-pid="' + f(db.pid) + '" data-hid="' + f(hb.hid) + '">Editar</button> '
+ (jb ? K(db.pid, hb.hid, kb) + " " : "")
+ '<button class="btn sm danger" data-gacao="t360-excluir-coment" data-pid="' + f(db.pid) + '" data-hid="' + f(hb.hid) + '">Excluir</button>'
+ "</td></tr>";
});
return gb + "</tbody></table>";
}
function Z(db) {
if (db === "altura") return "Altura";
if (db === "area") return "Área do piso";
return "Distância no chão";
}
function _(db) {
var eb = i();
var fb = eb.medidasDoPonto(db);
if (!fb.length) return "";
var gb = '<table class="tbl t360-medidas mt"><thead><tr><th>Tipo</th><th>Rótulo</th><th class="num">Medida</th><th>Confiança</th><th>Portal</th><th></th></tr></thead><tbody>';
fb.forEach(function (hb) {
var ib = eb.recalcular(hb, db);
var jb = (hb.tipo === "area");
gb += "<tr><td>" + f(Z(hb.tipo)) + "</td>"
+ "<td>" + f(hb.rotulo || "—") + "</td>"
+ '<td class="num">'
+ (ib.ok
? (jb
? "<b>" + g(ib.area) + " m²</b><br><span class=\"muted\">perímetro " + g(ib.perimetro) + " m · " + Util.arr(hb.cantos).length + " cantos</span>"
: "<b>" + g(ib.metros) + " m</b>")
: '<span class="muted">—</span>')
+ "</td>"
+ "<td>" + (ib.ok ? (ib.aproximada ? "aproximada (±" + h(ib.erroEstimadoPct) + "%)" : "±" + h(ib.erroEstimadoPct) + "%") : f(ib.motivo)) + "</td>"
+ "<td>" + (hb.paraCliente ? "sim" : "não") + "</td>"
+ '<td style="white-space:nowrap">'
+ '<button class="btn sm" data-gacao="t360-editar-medida" data-pid="' + f(db.pid) + '" data-mid="' + f(hb.mid) + '">Editar</button> '
+ '<button class="btn sm danger" data-gacao="t360-excluir-medida" data-pid="' + f(db.pid) + '" data-mid="' + f(hb.mid) + '">Excluir</button>'
+ "</td></tr>";
});
return gb + "</tbody></table>";
}
function $(db) {
if (db === "atencao") return "Atenção";
if (db === "pendencia") return "Pendência";
if (db === "aprovado") return "Aprovado";
return "Comentário";
}
function aa(db, eb) {
var fb = b._t360Cliques;
var gb = b._t360Medida;
var hb = '<div class="card"><div class="row">'
+ c.campo("O que medir", '<select id="t360-tipo-medida" data-gacao="t360-tipo-medida">'
+ '<option value="chao"' + (b._t360TipoMedida === "chao" ? " selected" : "") + ">Distância no chão (dois pontos no piso)</option>"
+ '<option value="altura"' + (b._t360TipoMedida === "altura" ? " selected" : "") + ">Altura (primeiro a base no chão, depois o topo)</option>"
+ "</select>")
+ c.campo("Altura da câmera", '<div style="padding-top:9px"><b>' + g(eb.alturaCam) + " m</b></div>")
+ c.campo("Cliques", '<div style="padding-top:9px">' + fb.length + " de 2</div>")
+ "</div>";
hb += '<p class="muted" style="margin:0 0 10px">'
+ (b._t360TipoMedida === "altura"
? "Marque primeiro onde a peça <b>encosta no chão</b> — é a base que dá a distância — e depois o topo."
: "Marque os dois pontos <b>no piso</b>. Ponto perto da linha do horizonte não mede: meio grau de erro no dedo vira dezenas de metros.")
+ "</p>";
if (gb && gb.ok === false) {
hb += I("Não dá para medir assim", "<p>" + f(gb.motivo) + "</p>"
+ (gb.codigo === "sem-altura"
? '<button class="btn primary" data-gacao="t360-calibrar">Calibrar por uma distância conhecida</button>'
+ '<span class="muted" style="margin-left:10px">Use os dois pontos que você acabou de marcar sobre algo cuja medida você sabe.</span>'
: ""));
} else if (gb && gb.ok) {
var ib = "<p style=\"font-size:20px;margin:6px 0\"><b>" + g(gb.metros) + " m</b>"
+ (gb.aproximada ? ' <span class="muted">(aproximada)</span>' : "") + "</p>"
+ '<p class="muted">' + f(gb.nota) + "</p>"
+ '<div class="row">' + c.campo("Rótulo (opcional)", c.inp("t360-med-rotulo", ""))
+ c.campo("Mostrar para o cliente", '<label style="display:inline-flex;align-items:center;gap:6px;padding-top:9px"><input type="checkbox" id="t360-med-cli"> no Portal</label>')
+ "</div>"
+ '<div class="flex"><button class="btn primary" data-gacao="t360-salvar-medida">Guardar esta medida</button> '
+ '<button class="btn" data-gacao="t360-limpar-medida">Medir outra</button></div>';
if (gb.aproximada) hb += H("Medida aproximada", ib);
else hb += '<div class="card mb t360-medida" style="border-left:4px solid var(--verde)">' + ib + "</div>";
}
if (fb.length && !gb) {
hb += '<div class="flex"><button class="btn" data-gacao="t360-limpar-medida">Recomeçar a medida</button></div>';
}
return hb + _(eb) + "</div>";
}
function ba(db, eb) {
var fb = b._t360AreaCliques;
var gb = b._t360Area;
var hb = '<div class="card"><div class="row">'
+ c.campo("Altura da câmera", '<div style="padding-top:9px"><b>' + g(eb.alturaCam) + " m</b></div>")
+ c.campo("Cantos marcados", '<div style="padding-top:9px">' + fb.length + " <span class=\"muted\">(de 3 a 24)</span></div>")
+ "</div>";
hb += '<p class="muted" style="margin:0 0 10px">Clique nos <b>cantos do piso</b>, em volta da área, na ordem em que eles aparecem — '
+ "como quem contorna a sala com o dedo. A cada canto novo a área parcial aparece aqui. "
+ "Canto perto da linha do horizonte não mede: meio grau de erro no dedo vira dezenas de metros.</p>";
if (gb && gb.ok === false) {
hb += I(gb.vertice ? "O canto " + gb.vertice + " não serve" : "Não dá para fechar a área assim",
"<p>" + f(gb.motivo) + "</p>"
+ '<button class="btn" data-gacao="t360-area-desfazer">Apagar o último canto</button> '
+ '<button class="btn" data-gacao="t360-area-limpar">Recomeçar a área</button>');
} else if (gb && gb.ok) {
var ib = '<p style="font-size:20px;margin:6px 0"><b>' + g(gb.area) + " m²</b> "
+ '<span class="muted">(±' + h(gb.erroEstimadoPct) + "%)</span>"
+ (gb.aproximada ? ' <span class="muted">— aproximada</span>' : "") + "</p>"
+ '<p class="muted">Perímetro <b>' + g(gb.perimetro) + " m</b> · " + gb.cantos + " cantos · altura da câmera " + g(gb.alturaCam) + " m</p>"
+ '<p class="muted">' + f(gb.nota) + "</p>";
if (b._t360AreaFechada) {
ib += '<div class="row">' + c.campo("Rótulo (o que é esta área)", c.inp("t360-area-rotulo", "", "Ex.: contrapiso da sala 2"))
+ c.campo("Mostrar para o cliente", '<label style="display:inline-flex;align-items:center;gap:6px;padding-top:9px"><input type="checkbox" id="t360-area-cli"> no Portal</label>')
+ "</div>"
+ '<div class="flex"><button class="btn primary" data-gacao="t360-area-salvar">Guardar esta área nas medidas</button> '
+ '<button class="btn" data-gacao="t360-area-limpar">Medir outra área</button></div>'
+ '<p class="muted" style="margin:8px 0 0">A área entra na <b>lista de medidas</b> desta estação, guardando os cantos que você marcou — '
+ "não o número. Corrigir depois a altura da câmera refaz o m² sozinho, e o cliente consegue conferir os cantos na própria foto.</p>";
} else {
ib += '<div class="flex"><button class="btn primary" data-gacao="t360-area-fechar">Fechar área</button> '
+ '<button class="btn" data-gacao="t360-area-desfazer">Apagar o último canto</button> '
+ '<button class="btn" data-gacao="t360-area-limpar">Recomeçar</button></div>'
+ '<p class="muted" style="margin:8px 0 0">Parcial: o polígono fecha do último canto de volta ao primeiro. Continue clicando para acrescentar cantos.</p>';
}
if (gb.aproximada) hb += H("Área aproximada", ib);
else hb += '<div class="card mb t360-medida" style="border-left:4px solid var(--verde)">' + ib + "</div>";
} else if (fb.length) {
hb += '<div class="flex"><span class="muted" style="align-self:center;margin-right:10px">Faltam ' + (3 - fb.length) + " canto(s) para fechar a menor área possível.</span>"
+ '<button class="btn" data-gacao="t360-area-desfazer">Apagar o último canto</button> '
+ '<button class="btn" data-gacao="t360-area-limpar">Recomeçar</button></div>';
}
return hb + _(eb) + "</div>";
}
function ca(db, eb) {
return '<div class="card"><p class="muted" style="margin:0 0 10px">'
+ "Clique na foto onde está o assunto. Cada clique abre a caixa do comentário — "
+ "e é você quem decide, ali, se ele vai para o Portal do Cliente.</p>"
+ Y(eb) + "</div>";
}
function da(db, eb) {
var fb = i();
var gb = l().filter(function (lb) {
return lb && lb.id !== db.id && String(lb.obraId) === String(db.obraId);
}).sort(function (lb, mb) { return String(mb.data || "").localeCompare(String(lb.data || "")); });
var hb = '<div class="card">';
if (!gb.length) {
return hb + '<p class="muted">Esta obra só tem esta visita. Para comparar, volte à lista e use '
+ "<b>Repetir visita</b> — a próxima nasce com as mesmas estações.</p></div>";
}
hb += '<div class="row">' + c.campo("Comparar com",
'<select id="t360-comparar-sel" data-gacao="t360-comparar-tour">'
+ '<option value="">— escolha a outra visita —</option>'
+ gb.map(function (lb) {
return '<option value="' + f(lb.id) + '"' + (lb.id === b._t360Comparar ? " selected" : "") + ">"
+ f((Util.fmtDia(lb.data) || lb.data) + " · " + (lb.titulo || "")) + "</option>";
}).join("") + "</select>") + "</div>";
var ib = b._t360Comparar ? Store.obter(e(), d, b._t360Comparar) : null;
if (!ib) return hb + '<p class="muted">Escolha a visita a comparar.</p></div>';
var jb = fb.parear(db, ib);
if (!jb.comparaveis) {
return hb + H("Nada a comparar", "<p>" + f(jb.aviso) + "</p>") + "</div>";
}
var kb = fb.paresComFoto(jb);
hb += '<p class="muted">' + jb.comparaveis + " estação(ões) em comum · <b>" + kb.prontos + "</b> com foto dos dois lados.</p>";
if (kb.semFoto.length) {
hb += H(kb.semFoto.length + " estação(ões) sem foto de um dos lados",
J(kb.semFoto.map(function (lb) { return lb.nome || lb.pid; })));
}
hb += '<table class="tbl t360-pares"><thead><tr><th>Estação</th><th>Alinhamento</th><th></th></tr></thead><tbody>';
jb.pares.forEach(function (lb) {
var mb = !!(lb.a.foto && lb.b.foto);
var nb = Util.num(lb.a.nortear) === Util.num(lb.b.nortear);
hb += "<tr><td><b>" + f(lb.nome) + "</b></td>"
+ "<td>" + (nb ? '<span class="muted">mesmo norte</span>' : '<span style="color:var(--ambar,#b45309)">norte diferente entre as duas fotos — a cortina pode abrir em paredes distintas</span>') + "</td>"
+ "<td>" + (mb
? '<button class="btn sm primary" data-gacao="t360-comparar-par" data-pid="' + f(lb.pid) + '">Ver lado a lado</button>'
: '<span class="muted">falta foto</span>') + "</td></tr>";
});
hb += "</tbody></table>";
if (b._t360ParPid) {
hb += '<div class="flex mt t360-cortina" style="gap:10px;align-items:center">'
+ '<span class="muted">' + f(Util.fmtDia(ea(db, ib).antes.data) || "") + "</span>"
+ '<input type="range" id="t360-cortina" min="0" max="100" step="1" value="' + Math.round(b._t360Cortina * 100) + '" style="flex:1">'
+ '<span class="muted">' + f(Util.fmtDia(ea(db, ib).depois.data) || "") + "</span>"
+ '<button class="btn sm" data-gacao="t360-fechar-comparativo">Sair do comparativo</button></div>';
}
return hb + "</div>";
}
function ea(db, eb) {
var fb = String(db.data || ""), gb = String(eb.data || "");
return (gb <= fb) ? { antes: eb, depois: db } : { antes: db, depois: eb };
}
function fa(db, eb) {
var fb = i();
var gb = fb.vistaDoPonto(eb, 0, 0);
var hb = '<div class="card">';
if (!gb.ok) {
hb += H("Estação ainda não ancorada no modelo", "<p>" + f(gb.motivo) + "</p>");
hb += '<button class="btn primary" data-gacao="t360-ancorar">Ancorar esta estação onde o BIM está agora</button>'
+ '<span class="muted" style="margin-left:10px">Leve a câmera do BIM até o lugar em que a foto foi tirada, apontando para o mesmo rumo, e volte aqui.</span>';
return hb + "</div>";
}
hb += '<p class="muted" style="margin:0 0 10px">Esta estação está ancorada no modelo. '
+ "O botão abaixo leva o BIM ao mesmo ponto e ao mesmo rumo que você está vendo na foto.</p>"
+ '<button class="btn primary" data-gacao="t360-vista-bim">Levar o BIM a esta vista</button> '
+ '<button class="btn" data-gacao="t360-ancorar">Reancorar pela câmera atual do BIM</button>';
if (!eb.projecao || !eb.projecao.foto) {
hb += '<div class="mt"><p class="muted" style="margin:0 0 8px">Para ver o <b>projeto por cima da foto</b>, é preciso um retrato do modelo tirado deste mesmo ponto.</p>'
+ '<button class="btn" data-gacao="t360-retratar-bim">Tirar o retrato do projeto (usa o BIM aberto)</button>'
+ '<span class="muted" style="margin-left:10px">Abra o módulo BIM com o modelo desta obra carregado e volte aqui.</span></div>';
} else {
hb += '<div class="mt t360-sobrepor">'
+ '<label>Projeto por cima da foto '
+ '<input type="range" id="t360-op" min="0" max="100" value="' + Math.round((b._t360Opacidade == null ? 0.5 : b._t360Opacidade) * 100) + '"></label> '
+ '<button class="btn sm" data-gacao="t360-vista-projeto">Voltar à vista do projeto</button> '
+ '<button class="btn sm" data-gacao="t360-retratar-bim">Tirar outro retrato</button>'
+ '<div class="muted" style="margin-top:6px">Retrato tirado em ' + f(Util.fmtDia(eb.projecao.em) || eb.projecao.em || "—")
+ '. Ele vale só deste rumo: ao girar a foto, a sobreposição some para não mostrar diferença que não existe.</div>'
+ '<div id="t360-op-aviso" class="muted" style="margin-top:4px"></div></div>';
}
return hb + "</div>";
}
function ga(db) {
var eb = a.Tour360Cap;
if (eb && typeof eb.abrirSeletor === "function") {
var fb = eb.abrirSeletor({ captura: !!db }, function (hb) {
if (!hb) return;
ma(hb, ja);
});
if (fb && fb.ok) return;
}
var gb = document.getElementById(db ? "t360-foto-in" : "t360-foto-imp");
if (!gb) { UI.toast("Não achei o seletor de foto nesta tela.", "erro"); return; }
gb.value = "";
gb.click();
}
function ha(db, eb) {
if (!db || !/^image\//.test(db.type || "")) {
UI.toast("Escolha um arquivo de imagem (PNG ou JPG). PDF não entra direto: exporte a prancha como imagem antes.", "erro");
eb(null); return;
}
var fb = new FileReader();
fb.onload = function () { eb(fb.result); };
fb.onerror = function () { UI.toast("Não consegui ler este arquivo.", "erro"); eb(null); };
fb.readAsDataURL(db);
}
function ia(db, eb, fb) {
if (typeof Fotos === "undefined" || !Fotos.guardar) {
UI.toast("O módulo de fotos não carregou — não dá para anexar a planta agora.", "erro");
return;
}
var gb = String(fb || "").replace(/\.[A-Za-z0-9]{2,5}$/, "") || "Planta baixa";
Fotos.guardar(eb, gb, { larguraMax: 2048, qualidade: 0.9 }).then(function (hb) {
if (hb && (hb.semIDB || (hb.d && !hb.id))) {
try { if (Fotos.apagar) Fotos.apagar([hb]); } catch (kb) {}
UI.toast("Este navegador não está guardando imagens fora do registro (IndexedDB indisponível), e a planta é grande demais para entrar no cadastro — ela travaria a sincronização desta empresa. Abra o OrçaPRO pelo aplicativo instalado, ou saia da janela anônima, e anexe de novo.", "erro");
return;
}
var ib = Store.obter(e(), d, db.id) || db;
var jb = ib.planta && ib.planta.foto;
ib.planta = { foto: hb, nome: gb };
if (!E(ib)) return;
if (jb) { try { Fotos.apagarSemDono([jb]); } catch (kb) {} }
Ia = ""; Ha = "";
UI.toast("Planta anexada. Agora escolha a estação e clique na planta para pôr o pino.", "ok");
(App.renderFundo || App.render).call(App);
})["catch"](function (hb) {
UI.toast("Não consegui guardar a planta: " + ((hb && hb.message) || hb), "erro");
});
}
function ja(db, eb) {
if (!db) { UI.toast("Não consegui ler a imagem.", "erro"); return; }
var fb = m();
var gb = fb ? i().pontoDe(fb, b._t360FotoPid) : null;
if (!gb) { UI.toast("Escolha antes em qual estação a foto entra.", "erro"); return; }
var hb = a.Tour360Cap;
var ib = (eb && eb.lane) || "";
if (!hb || !hb.planoLetterbox || !ib) { oa(fb, gb, db, eb); return; }
if (ib === "faixa") {
la(eb, function (jb) {
if (jb == null) return;
ka(fb, gb, db, eb, { covH: jb });
});
return;
}
if (ib === "gpano") { ka(fb, gb, db, eb, {}); return; }
oa(fb, gb, db, eb);
}
function ka(db, eb, fb, gb, hb) {
var ib = a.Tour360Cap;
na(fb, function (jb, kb) {
var lb = ib.planoLetterbox({
largura: jb, altura: kb,
gpano: (gb && gb.gpano) || null,
covH: (hb && hb.covH) || 0
});
if (!lb.ok) {
UI.toast(lb.motivo + (lb.saida ? " " + lb.saida : ""), "erro");
return;
}
var mb = new a.Image();
mb.onload = function () {
var nb = ib.letterbox(mb, lb);
if (!nb.ok) {
UI.toast(nb.motivo + (nb.saida ? " " + nb.saida : ""), "erro");
return;
}
var ob = {};
for (var pb in (gb || {})) ob[pb] = gb[pb];
ob.panoFonte = lb.fonte;
ob.panoCobH = lb.covH;
ob.panoCobV = lb.covV;
ob.panoCentroPitch = lb.centroPitch;
ob.encaixada = true;
oa(db, eb, nb.dataURI, ob);
};
mb.onerror = function () {
UI.toast("Não consegui abrir a imagem para encaixá-la na esfera.", "erro");
};
mb.src = fb;
});
}
function la(db, eb) {
var fb = (db && db.proporcao) || 0;
UI.modal("Quanto você girou o celular nesta foto?",
"<p>Esta foto é uma <b>faixa</b> (proporção " + f(String(fb)) + ":1) e não traz a etiqueta de 360 do aparelho. "
+ "Para colocar ela no lugar certo da esfera, preciso saber quantos graus você varreu.</p>"
+ '<div class="row">'
+ c.campo("Volta dada (graus) *", '<select id="t360-cov-op">'
+ '<option value="360">Dei a volta inteira — 360°</option>'
+ '<option value="180">Meia volta — 180°</option>'
+ '<option value="90">Um quarto — 90°</option>'
+ '<option value="">Outro valor…</option></select>')
+ c.campo("Se “outro”, quantos graus?", c.inp("t360-cov-h", "", "ex.: 200"))
+ "</div>"
+ '<p class="muted">Este número <b>não saiu do arquivo — você está informando</b>. Ele serve para a estação girar '
+ "e para as setas apontarem para o ambiente certo.</p>"
+ '<p class="muted">⚠ Enquanto for informado por você, <b>esta estação não mede por ângulo</b>: uma medida dependeria '
+ "de um giro que ninguém consegue conferir depois. Para medir, refaça em <b>Foto esférica</b> (Photo Sphere / 360), "
+ "que grava a geometria dentro do arquivo.</p>", [
{ texto: "Cancelar — quero refazer", classe: "ghost", onClick: function () { UI.fecharModal(); eb(null); } },
{ texto: "Usar assim", classe: "primary", onClick: function () {
var gb = c.v("t360-cov-op");
var hb = gb ? Util.num(gb) : Util.num(c.v("t360-cov-h"));
if (!(hb > 0) || hb > 360) {
UI.toast("Informe quantos graus você girou, entre 1 e 360 — sem esse número a foto não tem onde ser colocada na esfera.", "erro");
return;
}
UI.fecharModal();
eb(hb);
} }
]);
}
function ma(db, eb) {
var fb = a.Tour360Cap;
if (fb && typeof fb.lerArquivo === "function") {
fb.lerArquivo(db).then(function (hb) {
if (!hb || !hb.ok) {
UI.toast((hb && hb.motivo) || "Não consegui ler esta imagem.", "erro");
eb(null);
return;
}
if (hb.aviso) UI.toast(hb.aviso, "erro");
eb(hb.dataURI, hb);
})["catch"](function () { eb(null); });
return;
}
if (!db || !/^image\//.test(db.type || "")) { eb(null); return; }
var gb = new FileReader();
gb.onload = function () { eb(gb.result); };
gb.onerror = function () { eb(null); };
gb.readAsDataURL(db);
}
function na(db, eb) {
try {
var fb = new a.Image();
fb.onload = function () { eb(fb.naturalWidth || fb.width || 0, fb.naturalHeight || fb.height || 0); };
fb.onerror = function () { eb(0, 0); };
fb.src = db;
} catch (gb) { eb(0, 0); }
}
function oa(db, eb, fb, gb) {
if (typeof Fotos === "undefined" || !Fotos.guardar) {
UI.toast("O módulo de fotos não carregou — não dá para anexar agora.", "erro");
return;
}
var hb = i();
na(fb, function (ib, jb) {
var kb = hb.ehEquiretangular(ib, jb);
Fotos.guardar(fb, eb.nome || "Estação 360", { larguraMax: 4096, qualidade: 0.86 }).then(function (lb) {
if (lb && (lb.semIDB || (lb.d && !lb.id))) {
try { if (Fotos.apagar) Fotos.apagar([lb]); } catch (rb) {}
UI.toast("Este navegador não está guardando imagens fora do registro (IndexedDB indisponível), e um panorama é grande demais para entrar no cadastro — ele travaria a sincronização desta empresa. Abra o OrçaPRO pelo aplicativo instalado, ou saia da janela anônima, e anexe de novo.", "erro");
return;
}
var mb = Store.obter(e(), d, db.id) || db;
var nb = hb.pontoDe(mb, eb.pid);
if (!nb) { UI.toast("Esta estação não existe mais.", "erro"); return; }
var ob = nb.foto;
if (ob && typeof hb.marcarFrame === "function") hb.marcarFrame(nb);
nb.foto = lb;
nb.tipo = kb ? "equirect" : "plana";
nb.panoFonte = (gb && gb.panoFonte)
|| (kb ? "nativa" : "plana");
nb.panoCobH = Util.num((gb && gb.panoCobH) || 0);
nb.panoCobV = Util.num((gb && gb.panoCobV) || 0);
nb.panoCentroPitch = Util.num((gb && gb.panoCentroPitch) || 0);
var pb = gb && gb.dataOriginal;
var qb = (a.Tour360Cap && Tour360Cap.agoraLocal)
? Tour360Cap.agoraLocal() : Util.agoraISO();
nb.capturadoEm = pb || qb;
nb.capturadoFonte = pb ? "exif" : "anexo";
E(mb);
if (ob) { try { if (Fotos.apagar) Fotos.apagar([ob]); } catch (rb) {} }
b._t360Carregado = "";
if (!kb) {
UI.toast("Foto anexada, mas ela não tem proporção 2:1 — não gira em 360 e não dá para medir por ângulo.", "erro");
} else {
UI.toast("Foto anexada (" + ib + "x" + jb + ").", "ok");
}
(App.renderFundo || App.render).call(App);
});
});
}
function pa(db, eb) {
if (!db) return;
var fb = document.createElement("div");
fb.className = "t360-host-erro";
fb.style.cssText = "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:#dbe7f3;font-size:14px;line-height:1.5";
fb.textContent = eb || "Não consegui abrir o visualizador 360 aqui.";
db.appendChild(fb);
}
function qa() {
var db = j();
Ga(false);
if (!db || !db.montado || !db.montado()) return;
try { db.desmontar(); } catch (eb) {}
b._t360Carregado = "";
b._t360Carregando = "";
}
b._t360LargarPalco = qa;
var ra = false;
function sa() {
var db = document.getElementById("t360-host");
if (db && document.body && document.body.contains(db)) return;
if (ra) return;
ra = true;
a.setTimeout(function () { ra = false; qa(); }, 0);
}
function ta() {
var db = document.getElementById("t360-host");
if (!db) return;
var eb = j();
if (!eb) { pa(db, "O visualizador 360 não carregou (falta js/tour360view.js no index.html)."); return; }
var fb = m(), gb = n(fb);
if (!fb || !gb) return;
var hb = !(eb.montado && eb.montado());
eb.montar(db).then(function (ib) {
if (!ib || !ib.ok) { pa(db, ib && ib.motivo); return; }
if (hb && eb.aoQuadro) {
eb.aoQuadro(sa);
eb.aoQuadro(ab);
}
eb.aoClicar(Pa);
if (eb.aoMarcador) eb.aoMarcador(Na);
if (typeof eb.aoSeta === "function") eb.aoSeta(wa);
if (typeof eb.teclado === "function") { try { eb.teclado(true); } catch (jb) {} }
else if (typeof eb.ligarTeclado === "function") { try { eb.ligarTeclado(true); } catch (jb) {} }
else Ga(true);
Da();
ua(fb, gb);
})["catch"](function (ib) {
pa(db, "Falha ao abrir o visualizador 360: " + ((ib && ib.message) || ib));
});
}
function ua(db, eb) {
var fb = j(), gb = i();
var hb = (b._t360Modo === "comparar" && b._t360ParPid);
var ib = db.id + "|" + eb.pid + "|" + (hb ? "cmp:" + b._t360Comparar + ":" + b._t360ParPid : "un");
Oa(eb);
va(db, eb);
if (typeof Fotos === "undefined" || !Fotos.dataURI) {
pa(document.getElementById("t360-host"), "O módulo de fotos não carregou (falta js/fotos.js) — não há como buscar a imagem desta estação.");
return;
}
if (b._t360Carregado === ib) {
b._t360Rumo = null;
Aa();
return;
}
if (b._t360Carregando === ib) {
b._t360Rumo = null;
return;
}
b._t360Carregando = ib;
function jb(qb) {
b._t360Carregando = "";
if (qb) { b._t360Carregado = ib; za(); Aa(); }
}
if (hb) {
var kb = Store.obter(e(), d, b._t360Comparar);
if (!kb) { jb(false); return; }
var lb = gb.parear(db, kb);
var mb = null;
lb.pares.forEach(function (qb) { if (qb.pid === b._t360ParPid) mb = qb; });
if (!mb || !mb.a.foto || !mb.b.foto) { jb(false); return; }
var nb = ea(db, kb);
var ob = (nb.antes === db) ? mb.a : mb.b;
var pb = (nb.antes === db) ? mb.b : mb.a;
Promise.all([Fotos.dataURI(ob.foto), Fotos.dataURI(pb.foto)]).then(function (qb) {
if (!qb[0] || !qb[1]) {
pa(document.getElementById("t360-host"), "Uma das fotos ainda não está neste aparelho. Se ela foi tirada em outro celular, espere a sincronização.");
jb(false); return;
}
return fb.abrirComparativo(qb[0], qb[1], mb.a).then(function (rb) {
if (!rb || !rb.ok) { pa(document.getElementById("t360-host"), rb && rb.motivo); jb(false); return; }
fb.cortina(b._t360Cortina);
jb(true);
});
})["catch"](function () { jb(false); });
return;
}
if (!eb.foto) {
pa(document.getElementById("t360-host"), "Esta estação ainda não tem foto. Volte às estações e use \"Usar foto do celular\".");
jb(false); return;
}
Fotos.dataURI(eb.foto).then(function (qb) {
if (!qb) {
pa(document.getElementById("t360-host"), "A foto desta estação não está neste aparelho e não consegui baixá-la agora.");
jb(false); return;
}
return fb.abrir(qb, eb).then(function (rb) {
if (!rb || !rb.ok) { pa(document.getElementById("t360-host"), rb && rb.motivo); jb(false); return; }
if (!rb.equirect) UI.toast("Esta foto não tem proporção 2:1 — ela não gira em 360 e não dá para medir por ângulo.", "erro");
jb(true);
});
})["catch"](function () { jb(false); });
}
function va(db, eb) {
var fb = j(), gb = i();
if (!fb || !gb || !gb.setasDe) return [];
var hb = gb.setasDe(db, eb) || [];
if (typeof fb.setas === "function") {
try { fb.setas(hb); } catch (ib) {}
}
return hb;
}
function wa(db) {
var eb = (db && db.pid) ? db.pid : db;
if (!eb) return;
ya(String(eb));
}
function xa() {
var db = j();
if (db && typeof db.emTelaCheia === "function") {
try { if (db.emTelaCheia()) return true; } catch (hb) {}
}
var eb = a.document;
if (!eb) return false;
var fb = eb.fullscreenElement || eb.webkitFullscreenElement || eb.msFullscreenElement || null;
if (!fb) return false;
var gb = eb.getElementById("t360-host");
if (!gb) return false;
return fb === gb || (gb.contains && gb.contains(fb)) || (fb.contains && fb.contains(gb));
}
function ya(db) {
var eb = i();
var fb = m();
if (!fb || !db || !eb) return;
var gb = eb.pontoDe(fb, db);
if (!gb) { UI.toast("Esta estação não existe mais nesta visita.", "erro"); return; }
if (!gb.foto) {
UI.toast("A estação \"" + (gb.nome || "") + "\" ainda não tem foto — o 360 dela abriria preto. Volte às estações e use \"Usar foto do celular\".", "erro");
return;
}
var hb = j();
var ib = (hb && typeof hb.poseCorrigida === "function") ? hb.poseCorrigida() : null;
if (ib && ib.corrigido && typeof hb.girarParaCorrigido === "function") {
b._t360Rumo = { yaw: Util.num(ib.corrigido.yaw), corrigido: true };
} else if (hb && typeof hb.pose === "function") {
b._t360Rumo = { yaw: Util.num(hb.pose().yaw), corrigido: false };
} else {
b._t360Rumo = null;
}
b._t360Pid = String(db);
b._t360Cliques = []; b._t360Medida = null;
b._t360AreaCliques = []; b._t360Area = null; b._t360AreaFechada = false;
b._t360ParPid = "";
if (xa()) {
var jb = eb.pontoDe(fb, b._t360Pid);
if (!jb) return;
ua(fb, jb);
La();
b._t360RenderAoSair = true;
return;
}
App.render();
}
b._t360IrParaPonto = ya;
function za() {
var db = j();
var eb = b._t360Rumo;
b._t360Rumo = null;
if (!eb || !db) return;
if (eb.corrigido && typeof db.girarParaCorrigido === "function") {
try { db.girarParaCorrigido(eb.yaw); } catch (gb) {}
return;
}
if (typeof db.girarPara === "function") { try { db.girarPara(eb.yaw); } catch (gb) {} return; }
if (typeof db.olharPara === "function") {
var fb = (typeof db.pose === "function") ? db.pose() : { pitch: 0, fov: undefined };
try { db.olharPara(eb.yaw, fb.pitch, fb.fov); } catch (gb) {}
}
}
function Aa() {
var db = b._t360FocoHid;
b._t360FocoHid = "";
if (!db) return;
var eb = j();
var fb = m(), gb = n(fb);
if (!eb || !gb) return;
var hb = Util.arr(gb.hotspots), ib = null, jb;
for (jb = 0; jb < hb.length; jb++) if (hb[jb] && hb[jb].hid === db) { ib = hb[jb]; break; }
if (!ib) return;
if (typeof eb.girarPara === "function") {
try { eb.girarPara(Util.num(ib.yaw), Util.num(ib.pitch)); } catch (kb) {}
} else if (typeof eb.olharPara === "function") {
try { eb.olharPara(Util.num(ib.yaw), Util.num(ib.pitch)); } catch (kb) {}
}
try { Na(db); } catch (kb) {}
}
function Ba() {
var db = a.document;
if (!db) return;
var eb = db.getElementById("t360-sair-tc");
if (eb && eb.parentNode) eb.parentNode.removeChild(eb);
var fb = db.getElementById("t360-host");
if (!fb || !xa()) return;
var gb = db.createElement("button");
gb.type = "button";
gb.id = "t360-sair-tc";
gb.className = "btn sm";
gb.setAttribute("data-gacao", "t360-telacheia");
gb.textContent = "Sair da tela cheia";
gb.style.cssText = "position:absolute;right:10px;top:10px;z-index:5";
fb.appendChild(gb);
}
function Ca() {
Ba();
if (xa()) return;
if (!b._t360RenderAoSair) return;
b._t360RenderAoSair = false;
try { if (typeof App !== "undefined" && App.render) App.render(); } catch (db) {}
}
function Da() {
var db = j();
if (db && typeof db.aoTelaCheia === "function") {
try {
db.aoTelaCheia(function () { Ca(); });
} catch (gb) {}
}
if (b._t360FsLigada || !a.document) return;
b._t360FsLigada = true;
var eb = a.document;
function fb() {
var gb = j();
if (gb && gb.redimensionar) { a.setTimeout(function () { try { gb.redimensionar(); } catch (hb) {} }, 60); }
Ca();
}
eb.addEventListener("fullscreenchange", fb);
eb.addEventListener("webkitfullscreenchange", fb);
}
var Ea = false;
function Fa(db) {
var eb = j();
if (!eb || !eb.montado || !eb.montado() || !eb.pose || !eb.olharPara) return;
var fb = a.document && a.document.activeElement;
var gb = (fb && fb.tagName) ? String(fb.tagName).toLowerCase() : "";
if (gb === "input" || gb === "textarea" || gb === "select" || (fb && fb.isContentEditable)) return;
if (a.document && a.document.getElementById("modal-bg")) return;
if (db.ctrlKey || db.altKey || db.metaKey) return;
var hb = db.key || "";
var ib = eb.pose();
var jb = Math.max(1.5, Util.num(ib.fov, 75) / 12);
var kb = true;
if (hb === "ArrowLeft") eb.olharPara(ib.yaw - jb, ib.pitch, ib.fov);
else if (hb === "ArrowRight") eb.olharPara(ib.yaw + jb, ib.pitch, ib.fov);
else if (hb === "ArrowUp") eb.olharPara(ib.yaw, ib.pitch + jb, ib.fov);
else if (hb === "ArrowDown") eb.olharPara(ib.yaw, ib.pitch - jb, ib.fov);
else if ((hb === "+" || hb === "=") && eb.zoom) eb.zoom(-4);
else if ((hb === "-" || hb === "_") && eb.zoom) eb.zoom(4);
else kb = false;
if (kb && db.preventDefault) db.preventDefault();
}
function Ga(db) {
if (!a.document) return;
if (db && !Ea) {
a.document.addEventListener("keydown", Fa);
Ea = true;
return;
}
if (!db && Ea) {
a.document.removeEventListener("keydown", Fa);
Ea = false;
}
}
var Ha = "", Ia = "";
function Ja(db) { return db ? String(db.id || db.remoto || "") : ""; }
function Ka(db, eb) {
var fb = db && db.planta && db.planta.foto;
if (!fb) { eb(""); return; }
if (Ia === Ja(fb) && Ha) { eb(Ha); return; }
if (typeof Fotos === "undefined" || !Fotos.dataURI) { eb(""); return; }
Fotos.dataURI(fb).then(function (gb) {
if (!gb) { eb(""); return; }
Ia = Ja(fb); Ha = gb;
eb(gb);
})["catch"](function () { eb(""); });
}
function La() {
var db = a.document;
if (!db) return;
var eb = db.getElementById("t360-mini");
if (eb && eb.parentNode) eb.parentNode.removeChild(eb);
var fb = db.getElementById("t360-host");
if (!fb) return;
var gb = m(), hb = n(gb);
if (!gb || !hb || !gb.planta || !gb.planta.foto) return;
if (!b._t360Mini) {
if (!xa()) return;
var ib = db.createElement("button");
ib.type = "button";
ib.id = "t360-mini";
ib.className = "btn sm";
ib.setAttribute("data-gacao", "t360-minimapa");
ib.textContent = "Mapa";
ib.style.cssText = "position:absolute;right:10px;bottom:10px;z-index:4";
fb.appendChild(ib);
return;
}
Ka(gb, function (jb) {
var kb = db.getElementById("t360-host");
if (!kb || !b._t360Mini || db.getElementById("t360-mini")) return;
var lb = m(), mb = n(lb);
if (!lb || !mb) return;
var nb = db.createElement("div");
nb.id = "t360-mini";
nb.style.cssText = "position:absolute;right:10px;bottom:10px;z-index:4;width:min(46%,260px);"
+ "background:rgba(9,20,33,.78);border-radius:10px;padding:6px;box-shadow:0 4px 16px rgba(0,0,0,.4)";
var ob = db.createElement("div");
ob.style.cssText = "display:flex;align-items:center;gap:6px;margin-bottom:4px";
var pb = db.createElement("span");
pb.style.cssText = "flex:1;color:#e8f0f8;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap";
pb.textContent = lb.planta.nome || "Planta baixa";
var qb = db.createElement("button");
qb.type = "button";
qb.className = "btn sm";
qb.setAttribute("data-gacao", "t360-minimapa");
qb.textContent = "Esconder";
ob.appendChild(pb); ob.appendChild(qb);
nb.appendChild(ob);
if (!jb) {
var rb = db.createElement("div");
rb.style.cssText = "color:#e8f0f8;font-size:11px;line-height:1.35";
rb.textContent = "A imagem desta planta ainda não está neste aparelho. Se ela foi anexada em outro computador, espere a sincronização terminar.";
nb.appendChild(rb);
kb.appendChild(nb);
return;
}
var sb = db.createElement("div");
sb.style.cssText = "position:relative;line-height:0";
var tb = db.createElement("img");
tb.src = jb;
tb.alt = "Planta baixa da visita";
tb.style.cssText = "display:block;width:100%;height:auto;border-radius:6px";
sb.appendChild(tb);
var ub = Util.arr(lb.pontos), vb, wb = 0;
for (vb = 0; vb < ub.length; vb++) {
if (!ub[vb] || !ub[vb].planta) continue;
wb++;
sb.appendChild(Ma(db, ub[vb], wb, ub[vb].pid === mb.pid));
}
nb.appendChild(sb);
if (!wb) {
var xb = db.createElement("div");
xb.style.cssText = "color:#e8f0f8;font-size:11px;margin-top:5px;line-height:1.35";
xb.textContent = "Nenhuma estação posicionada nesta planta. Volte às estações para pôr os pinos.";
nb.appendChild(xb);
}
kb.appendChild(nb);
});
}
function Ma(db, eb, fb, gb) {
var hb = db.createElement("button");
hb.type = "button";
hb.className = "t360-mini-pino";
hb.setAttribute("data-gacao", "t360-ir-ponto");
hb.setAttribute("data-pid", eb.pid);
if (gb) hb.setAttribute("aria-current", "true");
hb.title = (eb.nome || "") + (eb.foto ? "" : " (sem foto)") + (gb ? " — você está aqui" : "");
hb.textContent = String(fb);
hb.style.cssText = "position:absolute;left:" + S(eb.planta.x) + "%;top:" + S(eb.planta.y) + "%;"
+ "transform:translate(-50%,-50%);min-width:" + (gb ? "26px" : "22px") + ";height:" + (gb ? "26px" : "22px") + ";"
+ "padding:0;border:0;border-radius:999px;cursor:pointer;text-align:center;"
+ "background:" + (gb ? "var(--verde,#15803d)" : (eb.foto ? "var(--aco,#2e6f9e)" : "#6b7280")) + ";color:#fff;"
+ "font:700 " + (gb ? "12px/26px" : "11px/22px") + " var(--fonte,system-ui,sans-serif);"
+ "box-shadow:0 0 0 2px #fff,0 0 0 4px rgba(0,0,0,.45)";
return hb;
}
function Na(db) {
var eb = m(), fb = n(eb);
if (!fb) return;
var gb = Util.arr(fb.hotspots), hb = null, ib;
for (ib = 0; ib < gb.length; ib++) if ((gb[ib].hid || ("h" + ib)) === db) { hb = gb[ib]; break; }
if (!hb) return;
var jb = document.querySelector('[data-t360coment="' + hb.hid + '"]');
if (jb && jb.scrollIntoView) {
jb.scrollIntoView({ block: "center" });
jb.style.transition = "background .25s";
jb.style.background = "var(--surface-2, rgba(46,111,158,.14))";
a.setTimeout(function () { try { jb.style.background = ""; } catch (kb) {} }, 1600);
return;
}
UI.toast((hb.tipo === "atencao" || hb.tipo === "pendencia" ? "Ponto de atenção: " : "") + (hb.texto || "(sem texto)"), "ok");
}
function Oa(db) {
var eb = j();
if (!eb || !eb.marcadores) return;
var fb = [];
Util.arr(db.hotspots).forEach(function (gb, hb) {
fb.push({
id: gb.hid || ("h" + hb),
yaw: Util.num(gb.yaw), pitch: Util.num(gb.pitch),
tipo: gb.tipo || "comentario",
texto: String(hb + 1),
rotulo: $(gb.tipo) + ": " + (gb.texto || "")
});
});
b._t360Cliques.forEach(function (gb, hb) {
fb.push({ id: "med" + hb, yaw: gb.yaw, pitch: gb.pitch, tipo: "medida", texto: String(hb + 1), rotulo: "Ponta da medida" });
});
b._t360AreaCliques.forEach(function (gb, hb) {
fb.push({ id: "area" + hb, yaw: gb.yaw, pitch: gb.pitch, tipo: "medida", texto: String(hb + 1), rotulo: "Canto " + (hb + 1) + " da área" });
});
eb.marcadores(fb);
}
function Pa(db) {
if (!db) return;
if (b._t360Modo === "medir") return Ra(db);
if (b._t360Modo === "area") return Ta(db);
if (b._t360Modo === "comentar") return Wa(db);
}
function Qa(db) {
var eb = i();
if (!eb || typeof eb.podeMedirAqui !== "function") return false;
var fb = m(), gb = n(fb);
if (!gb) return false;
var hb = eb.podeMedirAqui({ yaw: Util.num(db.yaw), pitch: Util.num(db.pitch) }, gb);
if (!hb) return false;
UI.toast(hb.motivo + (hb.saida ? " " + hb.saida : ""), "erro");
return true;
}
function Ra(db) {
if (b._t360Medida && b._t360Medida.ok) return;
if (Qa(db)) return;
b._t360Cliques.push({
yaw: Util.num(db.yaw), pitch: Util.num(db.pitch),
corr: { yaw: Util.num(db.corrigido && db.corrigido.yaw), pitch: Util.num(db.corrigido && db.corrigido.pitch) }
});
if (b._t360Cliques.length >= 2) Sa();
App.render();
}
function Sa() {
var db = i();
var eb = m(), fb = n(eb);
if (!fb) return;
var gb = b._t360Cliques[0].corr, hb = b._t360Cliques[1].corr;
b._t360Medida = (b._t360TipoMedida === "altura")
? db.medirAltura(gb, hb, Util.num(fb.alturaCam))
: db.medirChao(gb, hb, Util.num(fb.alturaCam));
}
function Ta(db) {
var eb = i();
var fb = m(), gb = n(fb);
if (!gb || !eb) return;
if (b._t360AreaFechada) return;
if (Qa(db)) return;
if (b._t360AreaCliques.length >= 24) {
UI.toast("Vinte e quatro cantos é o limite — meça por partes: fica mais confiável e mais fácil de conferir.", "erro");
return;
}
b._t360AreaCliques.push({
yaw: Util.num(db.yaw), pitch: Util.num(db.pitch),
corr: { yaw: Util.num(db.corrigido && db.corrigido.yaw), pitch: Util.num(db.corrigido && db.corrigido.pitch) }
});
Va();
App.render();
}
function Ua() {
b._t360AreaCliques = []; b._t360Area = null; b._t360AreaFechada = false;
}
function Va() {
var db = i();
var eb = m(), fb = n(eb);
if (!fb || !db || !db.medirArea) return;
var gb = b._t360AreaCliques;
if (gb.length < 3) { b._t360Area = null; return; }
var hb = [], ib;
for (ib = 0; ib < gb.length; ib++) hb.push(gb[ib].corr);
b._t360Area = db.medirArea(hb, Util.num(fb.alturaCam));
}
function Wa(db) {
var eb = m(), fb = n(eb);
if (!fb) return;
var gb = i();
if (Util.arr(fb.hotspots).length >= gb.MAX_HOTSPOTS) {
UI.toast("Esta estação já tem " + gb.MAX_HOTSPOTS + " comentários — o limite do módulo.", "erro");
return;
}
var hb = Util.num(db.yaw), ib = Util.num(db.pitch);
var jb = '<div class="row">'
+ c.campo("Tipo", '<select id="t360-h-tipo">'
+ '<option value="comentario">Comentário</option>'
+ '<option value="atencao">Atenção</option>'
+ '<option value="pendencia">Pendência</option>'
+ '<option value="aprovado">Aprovado</option></select>')
+ "</div>"
+ '<div class="field"><label>O que você viu aqui</label>'
+ '<textarea id="t360-h-texto" rows="4" style="width:100%"></textarea></div>'
+ Xa(null)
+ '<label style="display:inline-flex;align-items:center;gap:6px">'
+ '<input type="checkbox" id="t360-h-cli"> Mostrar para o cliente no Portal</label>';
UI.modal("Comentar nesta posição da foto", jb, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Guardar comentário", classe: "primary", onClick: function () {
var kb = c.v("t360-h-texto");
if (!kb) { UI.toast("Escreva o comentário antes de guardar.", "erro"); return; }
var lb = Store.obter(e(), d, eb.id);
var mb = lb ? gb.pontoDe(lb, fb.pid) : null;
if (!mb) { UI.toast("Esta estação não existe mais.", "erro"); UI.fecharModal(); return; }
var nb = G();
var ob = document.getElementById("t360-h-cli");
var pb = c.v("t360-h-tipo") || "comentario";
var qb = Za(pb);
mb.hotspots = Util.arr(mb.hotspots);
mb.hotspots.push({
hid: "h" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
tipo: pb,
texto: kb,
autor: nb.autor,
em: Util.agoraISO(),
yaw: hb, pitch: ib,
status: qb.status,
responsavel: qb.responsavel,
prazo: qb.prazo,
paraCliente: !!(ob && ob.checked)
});
E(lb);
UI.fecharModal();
UI.toast(qb.status ? "Pendência registrada — ela atravessa para a próxima visita enquanto não for resolvida." : "Comentário guardado.", "ok");
App.render();
} }
]);
Ya();
}
function Xa(db) {
var eb = db || {};
var fb = [];
try {
fb = Util.arr(c.lista("colaboradores")).filter(function (hb) {
return hb && hb.nome && hb.status !== "inativo";
});
} catch (hb) { fb = []; }
var gb = fb.map(function (hb) { return '<option value="' + f(hb.nome) + '"></option>'; }).join("");
return '<div id="t360-h-pend" style="display:none">'
+ '<div class="row">'
+ c.campo("Responsável", '<input id="t360-h-resp" list="t360-h-resp-lista" value="' + f(eb.responsavel || "") + '" placeholder="Quem resolve isto">'
+ '<datalist id="t360-h-resp-lista">' + gb + "</datalist>")
+ c.campo("Prazo", c.inp("t360-h-prazo", eb.prazo || "", "", "date"))
+ "</div>"
+ '<p class="muted" style="margin:-4px 0 10px">Atenção e Pendência <b>atravessam para a próxima visita</b> enquanto não forem '
+ "marcadas como resolvidas — é o que impede a fissura de agosto de sumir em setembro. "
+ "O prazo vencido aparece em vermelho no painel da visita.</p>"
+ "</div>";
}
function Ya() {
var db = a.document;
if (!db) return;
var eb = db.getElementById("t360-h-tipo");
var fb = db.getElementById("t360-h-pend");
if (!eb || !fb) return;
function gb() {
var hb = i();
var ib = eb.value;
var jb = (hb && hb.TIPOS_PENDENCIA)
? (hb.TIPOS_PENDENCIA.indexOf(ib) > -1)
: (ib === "atencao" || ib === "pendencia");
fb.style.display = jb ? "" : "none";
}
eb.onchange = gb;
gb();
}
function Za(db) {
var eb = i();
var fb = (eb && eb.TIPOS_PENDENCIA)
? (eb.TIPOS_PENDENCIA.indexOf(db) > -1)
: (db === "atencao" || db === "pendencia");
if (!fb) return { status: "", responsavel: "", prazo: "" };
var gb = c.v("t360-h-prazo");
return {
status: "aberta",
responsavel: c.v("t360-h-resp"),
prazo: /^\d{4}-\d{2}-\d{2}$/.test(gb) ? gb : ""
};
}
b.registrarAcoes("tour360", {
"t360-nova": function () {
var db = i();
var eb = c.lista("obras");
var fb = db.hojeLocal();
var gb = '<div class="row">'
+ c.campo("Obra *", '<select id="t360-nv-obra">' + c.optsRec(eb, "nome", "", "— escolha a obra —") + "</select>")
+ c.campo("Data da visita *", c.inp("t360-nv-data", fb, "", "date"))
+ "</div>"
+ '<div class="row">' + c.campo("Título", c.inp("t360-nv-titulo", "", "Visita " + fb)) + "</div>"
+ '<p class="muted">Visita criada do zero nasce com estações NOVAS. Para comparar com um mês anterior, '
+ 'volte à lista e use <b>Repetir visita</b> na visita antiga — é o que mantém o mesmo ponto entre as duas.</p>';
UI.modal("Nova visita 360", gb, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar visita", classe: "primary", onClick: function () {
var hb = c.v("t360-nv-obra");
var ib = c.v("t360-nv-data");
if (!hb) { UI.toast("Escolha a obra: toda visita pertence a uma obra.", "erro"); return; }
if (!/^\d{4}-\d{2}-\d{2}$/.test(ib)) { UI.toast("Informe a data da visita.", "erro"); return; }
if (typeof db.resumoPendencias === "function") {
var jb = l().filter(function (qb) { return String(qb.obraId || "") === String(hb); });
var kb = null;
try { kb = db.resumoPendencias(jb, db.hojeLocal()); } catch (qb) { kb = null; }
var lb = (kb && kb.abertas) || 0;
if (lb && !window.confirm(lb + " pendência(s) estão em aberto na última visita desta obra.\n\n"
+ "Uma visita criada do zero nasce SEM elas: as estações são novas, e a partir de hoje elas deixam de ser cobradas nesta obra.\n\n"
+ "Para trazer as pendências junto, cancele e use o botão Repetir visita na visita anterior.\n\n"
+ "Criar mesmo assim?")) return;
}
var mb = Store.obter(e(), "obras", hb);
var nb = G();
var ob = db.novo(hb, ib, {
obraNome: mb ? mb.nome : "",
titulo: c.v("t360-nv-titulo"),
autorId: nb.autorId, autor: nb.autor
});
var pb = E(ob);
if (!pb) { UI.toast("Não consegui gravar a visita.", "erro"); return; }
b._t360Tour = pb.id; b._t360Pid = "";
UI.fecharModal();
App.render();
} }
]);
},
"t360-abrir": function (db) {
b._t360Tour = db.id || ""; b._t360Pid = ""; b._t360Modo = "girar";
b._t360Cliques = []; b._t360Medida = null; b._t360ParPid = ""; b._t360Comparar = "";
Ua();
b._t360PosPid = "";
b._t360Nivel = "";
b._t360PendResolvidas = false;
b._t360FocoHid = "";
App.render();
},
"t360-pend-ir": function (db) {
var eb = m();
if (!eb || !db || !db.pid) return;
var fb = i().pontoDe(eb, db.pid);
if (!fb) { UI.toast("Esta estação não existe mais nesta visita.", "erro"); return; }
if (!fb.foto) {
UI.toast("A estação \"" + (fb.nome || "") + "\" ainda não tem foto — não há onde mostrar o ponto. Use \"Usar foto do celular\" na linha dela.", "erro");
return;
}
b._t360Pid = String(db.pid);
b._t360Modo = "girar";
b._t360FocoHid = String(db.hid || "");
b._t360Cliques = []; b._t360Medida = null; b._t360ParPid = "";
Ua();
App.render();
},
"t360-pend-status": function (db) {
var eb = i();
var fb = m();
if (!fb || !db || !db.pid || !db.hid) return;
var gb = (db.st === "resolvida" || db.st === "persiste") ? db.st : "aberta";
var hb = Store.obter(e(), d, fb.id);
var ib = u(hb, db.pid, db.hid);
if (!ib) { UI.toast("Este apontamento não existe mais nesta visita.", "erro"); return; }
var jb = (eb.statusDe ? eb.statusDe(ib) : "aberta");
if (jb === gb) { UI.toast("Já está marcada como \"" + t(gb) + "\".", "ok"); return; }
ib.status = gb;
if (gb === "resolvida") {
ib.resolvidoEm = r();
ib.resolvidoPor = G().autor;
b._t360PendResolvidas = true;
} else {
ib.resolvidoEm = "";
ib.resolvidoPor = "";
}
if (!E(hb)) return;
UI.toast(gb === "resolvida"
? "Marcada como resolvida — ela não vai mais atravessar para a próxima visita."
: (gb === "persiste"
? "Marcada como PIOROU. Ela continua atravessando para a próxima visita."
: "Marcada como em aberto. Ela continua atravessando para a próxima visita."), "ok");
App.render();
},
"t360-pend-resolvidas": function () {
b._t360PendResolvidas = !b._t360PendResolvidas;
App.render();
},
"t360-repetir": function (db) {
var eb = i();
var fb = Store.obter(e(), d, db.id);
if (!fb) return;
var gb = eb.hojeLocal();
var hb = '<div class="row">'
+ c.campo("Data da nova visita *", c.inp("t360-rp-data", gb, "", "date"))
+ c.campo("Título", c.inp("t360-rp-titulo", "Visita " + gb))
+ "</div>"
+ "<p>A visita nova nasce com as <b>mesmas " + Util.arr(fb.pontos).length + " estação(ões)</b> desta, "
+ "com o mesmo identificador de ponto, a mesma altura de câmera e o mesmo norte — e <b>sem</b> as fotos, "
+ "os comentários e as medidas, que são do dia em que foram feitos.</p>"
+ '<p class="muted">É esse identificador que faz o comparativo existir. Sem ele, as duas visitas são dois '
+ "conjuntos de pontos que ninguém consegue casar.</p>";
UI.modal("Repetir esta visita", hb, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar a próxima visita", classe: "primary", onClick: function () {
var ib = c.v("t360-rp-data");
if (!/^\d{4}-\d{2}-\d{2}$/.test(ib)) { UI.toast("Informe a data da nova visita.", "erro"); return; }
var jb = G();
var kb = eb.basearEm(fb, ib, { titulo: c.v("t360-rp-titulo"), autorId: jb.autorId, autor: jb.autor });
kb.baseadoEm = fb.id; kb.comparaCom = fb.id;
var lb = E(kb);
if (!lb) { UI.toast("Não consegui gravar a visita.", "erro"); return; }
b._t360Tour = lb.id; b._t360Pid = "";
UI.fecharModal();
UI.toast("Visita criada com " + Util.arr(kb.pontos).length + " estação(ões) da anterior.", "ok");
App.render();
} }
]);
},
"t360-publicar": function (db) {
var eb = i();
var fb = Store.obter(e(), d, db.id);
if (!fb) return;
var gb = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
if (eb.podePublicarPapel && !eb.podePublicarPapel(gb)) {
UI.toast("Publicar a visita para o cliente é do gestor. Avise quem responde pela obra — a visita já está pronta e salva aqui.", "erro");
return;
}
var hb = eb.podePublicar(fb);
if (!hb.ok) { UI.toast(hb.motivo, "erro"); return; }
var ib = eb.fotosPendentes(fb);
var jb = o(fb);
var kb = "<p><b>" + hb.pontosComFoto + " estação(ões) com foto</b> ficam disponíveis para o cliente.</p>"
+ (ib ? '<div class="card" style="border-left:4px solid #dc2626;margin:8px 0"><b>'
+ ib + " foto(s) ainda não subiram</b> e não vão aparecer para o cliente. "
+ ((typeof Fotos !== "undefined" && Fotos.parada && Fotos.parada()) ? "A sincronização está desligada neste aparelho: religue em Nuvem e espere terminar antes de avisá-lo." : "Espere a sincronização terminar antes de avisá-lo.") + "</div>" : "")
+ (jb && Object.prototype.toString.call(jb.portalRelatorios) === "[object Array]"
&& jb.portalRelatorios.indexOf("tour360") < 0
? '<div class="card" style="border-left:4px solid #b45309;margin:8px 0"><b>O tour ainda não está liberado no Portal desta obra.</b> '
+ "Ela foi publicada antes deste recurso existir, e a lista de relatórios dela ficou gravada sem ele. "
+ "Abra o cadastro da obra, marque <b>Tour virtual 360</b> na lista do Portal e publique de novo — "
+ "senão o cliente não verá a seção.</div>"
: "")
+ (jb && jb.portalUser
? '<p class="muted">Esta obra tem Portal do Cliente configurado.</p>'
: '<p class="muted">Esta obra <b>não tem Portal do Cliente</b> configurado, então a visita fica marcada como pronta e só é vista aqui dentro. O Portal se liga no cadastro da obra.</p>');
UI.modal("Publicar a visita de " + f(Util.fmtDia(fb.data) || fb.data), kb, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Publicar", classe: "primary", onClick: function () {
fb.estado = "publicado";
fb.publicadoEm = Util.agoraISO();
E(fb, true);
UI.fecharModal();
if (jb && jb.portalUser && b._republicarPortal) {
UI.toast("Publicando no Portal do cliente…", "ok");
b._republicarPortal(jb, function (lb) {
if (lb && lb.ok) UI.toast("Visita no ar para o cliente.", "ok");
else if (lb && lb.semPortal) UI.toast("Visita marcada como publicada (esta obra não tem Portal).", "ok");
else UI.toast("A visita foi marcada como publicada, mas o envio ao Portal falhou: " + ((lb && lb.erro) || "sem detalhe") + ". Tente republicar pela tela da obra.", "erro");
App.render();
});
return;
}
UI.toast("Visita publicada.", "ok");
App.render();
} }
]);
},
"t360-despublicar": function (db) {
var eb = i();
var fb = Store.obter(e(), d, (db && db.id) || b._t360Tour);
if (!fb) return;
if (String(fb.estado) !== "publicado") { UI.toast("Esta visita não está publicada.", "erro"); return; }
var gb = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
if (eb.podePublicarPapel && !eb.podePublicarPapel(gb)) {
UI.toast("Recolher a visita do Portal é do gestor, a mesma régua de publicar. Avise quem responde pela obra — nada foi alterado.", "erro");
return;
}
var hb = o(fb);
var ib = !!(hb && hb.portalUser);
var jb = "<p>A visita <b>" + f(fb.titulo || "") + "</b> (" + f(Util.fmtDia(fb.data) || fb.data) + ") volta a ser <b>rascunho</b>.</p>"
+ (ib
? "<p>Ela sai da tela do cliente assim que o Portal desta obra for reenviado — o que acontece agora, ao confirmar. "
+ "Nada é apagado: as fotos, os comentários e as medidas continuam aqui, e publicar de novo é um botão.</p>"
: '<p class="muted">Esta obra não tem Portal do Cliente configurado, então não havia nada no ar: a visita só deixa de estar marcada como publicada.</p>');
UI.modal("Despublicar a visita", jb, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Despublicar", classe: "danger", onClick: function () {
var kb = Store.obter(e(), d, fb.id) || fb;
kb.estado = "rascunho";
kb.despublicadoEm = Util.agoraISO();
if (!E(kb, true)) return;
UI.fecharModal();
if (!ib) {
UI.toast("Visita recolhida. Esta obra não tem Portal do Cliente, então não havia nada no ar.", "ok");
App.render();
return;
}
if (!b._republicarPortal) {
UI.toast("A visita virou rascunho aqui, mas NÃO consegui atualizar o Portal nesta instalação — o cliente pode continuar vendo. Republique a obra pela tela de Obras.", "erro");
App.render();
return;
}
UI.toast("Retirando do Portal do cliente…", "ok");
b._republicarPortal(hb, function (lb) {
if (lb && lb.ok) UI.toast("Visita recolhida — ela saiu do Portal do cliente.", "ok");
else if (lb && lb.semPortal) UI.toast("Visita recolhida (esta obra não tem Portal).", "ok");
else UI.toast("A visita virou rascunho aqui, mas o Portal NÃO foi atualizado (" + ((lb && lb.erro) || "sem detalhe") + ") — o cliente AINDA VÊ esta visita. Refaça com internet.", "erro");
App.render();
});
} }
]);
},
"t360-relatorio": function (db) {
var eb = a.Tour360Rel;
if (!eb) { UI.toast("O módulo de relatório não carregou (falta js/tour360rel.js).", "erro"); return; }
var fb = Store.obter(e(), d, db.id) || m();
if (!fb) return;
var gb = o(fb);
if (UI.loading) UI.loading("Montando o relatório fotográfico…");
eb.abrir(fb, {
obraNome: p(fb),
local: (gb && gb.local) || "",
autor: (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : "",
tours: k(fb),
hoje: M.hojeLocal()
}).then(function (hb) {
if (UI.loadingFim) UI.loadingFim();
if (!hb || !hb.ok) { UI.toast((hb && hb.motivo) || "Não consegui montar o relatório.", "erro"); return; }
if (hb.faltando) UI.toast(hb.faltando + " foto(s) não estão neste aparelho e saíram como aviso no documento.", "erro");
else if (hb.pendentes) UI.toast(hb.pendentes + " foto(s) ainda não subiram — o documento avisa isso.", "erro");
})["catch"](function (hb) {
if (UI.loadingFim) UI.loadingFim();
UI.toast("Falhou ao montar o relatório: " + (hb && hb.message ? hb.message : hb), "erro");
});
},
"t360-rel-pendencias": function (db) {
var eb = a.Tour360Rel;
if (!eb || !eb.abrirPendencias) { UI.toast("O módulo de relatório não carregou.", "erro"); return; }
var fb = Store.obter(e(), d, db.id) || m();
if (!fb) return;
var gb = o(fb);
if (UI.loading) UI.loading("Montando o relatório de pendências…");
eb.abrirPendencias(fb, {
tours: k(fb),
hoje: M.hojeLocal(),
obraNome: p(fb),
local: (gb && gb.local) || "",
autor: (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : ""
}).then(function (hb) {
if (UI.loadingFim) UI.loadingFim();
if (!hb || !hb.ok) { UI.toast((hb && hb.motivo) || "Nada em aberto nesta visita.", "erro"); return; }
if (hb.faltando) UI.toast(hb.faltando + " foto(s) não estão neste aparelho — o documento avisa.", "erro");
})["catch"](function (hb) {
if (UI.loadingFim) UI.loadingFim();
UI.toast("Falhou ao montar: " + ((hb && hb.message) || hb), "erro");
});
},
"t360-antes-depois": function (db) {
var eb = a.Tour360Rel;
if (!eb || !eb.abrirComparativo) { UI.toast("O módulo de relatório não carregou.", "erro"); return; }
var fb = Store.obter(e(), d, db.id) || m();
if (!fb) return;
var gb = k(fb).filter(function (jb) { return jb.id !== fb.id; });
if (!gb.length) {
UI.toast("Esta obra só tem esta visita. Use \"Repetir visita\" para criar a próxima com as mesmas estações — é daí que sai o antes e depois.", "erro");
return;
}
var hb = o(fb);
var ib = gb.map(function (jb) {
return '<option value="' + f(jb.id) + '">' + f(Util.fmtDia(jb.data) || jb.data) + (jb.titulo ? " — " + f(jb.titulo) : "") + "</option>";
}).join("");
UI.modal("Antes e depois", "<p>Compare esta visita com outra da mesma obra. O documento sai com as duas fotos de cada estação, no mesmo rumo.</p>"
+ c.campo("Comparar com", '<select id="t360-ad-sel">' + ib + "</select>"), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gerar documento", classe: "primary", onClick: function () {
var jb = Store.obter(e(), d, c.v("t360-ad-sel"));
UI.fecharModal();
if (!jb) { UI.toast("Não achei a outra visita.", "erro"); return; }
if (UI.loading) UI.loading("Montando o antes e depois…");
eb.abrirComparativo(fb, jb, {
obraNome: p(fb),
local: (hb && hb.local) || "",
autor: (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : ""
}).then(function (kb) {
if (UI.loadingFim) UI.loadingFim();
if (!kb || !kb.ok) { UI.toast((kb && kb.motivo) || "Não consegui comparar.", "erro"); return; }
var lb = Util.num(kb.soA) + Util.num(kb.soB);
if (lb) UI.toast(lb + " estação(ões) só existem em uma das visitas — o documento diz quais.", "erro");
})["catch"](function (kb) {
if (UI.loadingFim) UI.loadingFim();
UI.toast("Falhou: " + ((kb && kb.message) || kb), "erro");
});
} }
]);
},
"t360-video-comparativo": function (db) {
var eb = a.Tour360Rel;
var fb = j();
if (!eb || !eb.gravarComparativo) { UI.toast("O módulo de vídeo não carregou.", "erro"); return; }
if (!fb || !fb.montado || !fb.montado()) {
UI.toast("Abra uma estação no visualizador antes de gravar — o vídeo é gravado do que está na tela.", "erro");
return;
}
var gb = Store.obter(e(), d, db.id) || m();
if (!gb) return;
var hb = k(gb).filter(function (jb) { return jb.id !== gb.id; });
if (!hb.length) { UI.toast("Só há esta visita nesta obra — não há o que comparar.", "erro"); return; }
var ib = hb.map(function (jb) {
return '<option value="' + f(jb.id) + '">' + f(Util.fmtDia(jb.data) || jb.data) + "</option>";
}).join("");
UI.modal("Vídeo de antes e depois", "<p>Cada estação aparece nas duas datas, com a imagem nova entrando por cima da antiga.</p>"
+ c.campo("Comparar com", '<select id="t360-vc-sel">' + ib + "</select>")
+ '<p id="t360-vc-prog" class="muted"></p>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { try { eb.cancelar(); } catch (jb) {} UI.fecharModal(); } },
{ texto: "Gravar", classe: "primary", onClick: function () {
var jb = Store.obter(e(), d, c.v("t360-vc-sel"));
if (!jb) { UI.toast("Não achei a outra visita.", "erro"); return; }
var kb = eb.podeGravarComparativo ? eb.podeGravarComparativo(gb, jb, fb) : { ok: true };
if (!kb.ok) { UI.toast(kb.motivo, "erro"); return; }
var lb = document.getElementById("t360-vc-prog");
eb.gravarComparativo(gb, jb, null, {
aoAndar: function (mb, nb) { if (lb) lb.textContent = "Quadro " + mb + " de " + nb + "…"; }
}).then(function (mb) {
UI.fecharModal();
var nb = eb.baixar(mb);
if (!nb || !nb.ok) { UI.toast((nb && nb.motivo) || "Gravei, mas não consegui salvar o arquivo.", "erro"); return; }
if (mb.avisoFormato) UI.toast(mb.avisoFormato, "erro");
if (mb.quadrosPerdidos) UI.toast("Vídeo salvo, mas " + mb.quadrosPerdidos + " quadro(s) não entraram.", "erro");
else UI.toast("Vídeo de antes e depois salvo: " + mb.nome + ".", "ok");
})["catch"](function (mb) {
UI.fecharModal();
UI.toast("A gravação falhou: " + ((mb && mb.message) || mb), "erro");
});
} }
]);
},
"t360-video": function (db) {
var eb = a.Tour360Rel;
if (!eb) { UI.toast("O módulo de vídeo não carregou (falta js/tour360rel.js).", "erro"); return; }
var fb = j();
if (!fb || !fb.montado || !fb.montado()) {
UI.toast("Abra uma estação no visualizador (botão \"Abrir 360\") antes de gerar o vídeo — ele é gravado do que está na tela.", "erro");
return;
}
var gb = eb.podeGravar ? eb.podeGravar() : { ok: true };
if (!gb.ok) { UI.toast(gb.motivo, "erro"); return; }
var hb = Store.obter(e(), d, db.id) || m();
if (!hb) return;
UI.modal("Gerar vídeo do tour", "<p>O visualizador vai girar sozinho em cada estação e gravar o percurso. "
+ "Não mexa na tela durante a gravação.</p><p class=\"muted\">Formato: " + f(gb.formato || "WebM") + ".</p>"
+ (gb.aviso ? '<div class="card" style="border-left:4px solid #b45309;margin:8px 0">' + f(gb.aviso) + "</div>" : "")
+ '<p id="t360-vprog" class="muted"></p>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { try { eb.cancelar(); } catch (ib) {} UI.fecharModal(); } },
{ texto: "Antes e depois", classe: "ghost", onClick: function () {
UI.fecharModal();
b.acao("t360-video-comparativo", { id: hb.id });
} },
{ texto: "Gravar", classe: "primary", onClick: function () {
var ib = document.getElementById("t360-vprog");
eb.gravar(hb, null, {
aoAndar: function (jb, kb) { if (ib) ib.textContent = "Quadro " + jb + " de " + kb + "…"; }
}).then(function (jb) {
UI.fecharModal();
var kb = eb.baixar(jb);
if (!kb || !kb.ok) { UI.toast((kb && kb.motivo) || "Gravei, mas não consegui salvar o arquivo.", "erro"); return; }
if (jb.avisoFormato) UI.toast(jb.avisoFormato, "erro");
if (jb.quadrosPerdidos) UI.toast("Vídeo salvo, mas " + jb.quadrosPerdidos + " quadro(s) não entraram.", "erro");
else UI.toast("Vídeo salvo: " + jb.nome + " (" + jb.duracaoSeg + "s).", "ok");
})["catch"](function (jb) {
UI.fecharModal();
UI.toast("A gravação falhou: " + (jb && jb.message ? jb.message : jb), "erro");
});
} }
]);
},
"t360-voltar": function () {
b._t360Tour = ""; b._t360Pid = ""; b._t360Comparar = ""; b._t360ParPid = "";
App.render();
},
"t360-add-ponto": function () {
var db = i();
var eb = m();
if (!eb) return;
var fb = db.cabePonto(eb);
if (!fb.cabe) { UI.toast("Esta visita já tem o máximo de " + db.MAX_PONTOS + " estações.", "erro"); return; }
bb(eb, null);
},
"t360-editar-ponto": function (db) {
var eb = m();
if (!eb) return;
bb(eb, i().pontoDe(eb, db.pid));
},
"t360-excluir-ponto": function (db) {
var eb = m();
if (!eb) return;
var fb = i().pontoDe(eb, db.pid);
if (!fb) return;
var gb = Util.arr(fb.hotspots).length + i().medidasDoPonto(fb).length;
var hb = 0;
Util.arr(fb.hotspots).forEach(function (jb) {
if (i().pendenciaAberta && i().pendenciaAberta(jb)) hb++;
});
if (!window.confirm("Excluir a estação \"" + (fb.nome || "") + "\"?\n\n"
+ (hb ? hb + " pendência(s) EM ABERTO desta estação saem da cobrança e não passam para a próxima visita.\n" : "")
+ (gb ? gb + " comentário(s)/medida(s) vão junto.\n" : "")
+ "As visitas futuras que nascerem desta deixam de ter este ponto para comparar.")) return;
eb.pontos = Util.arr(eb.pontos).filter(function (jb) { return jb.pid !== fb.pid; });
E(eb);
var ib = [];
if (fb.foto) ib.push(fb.foto);
if (fb.projecao && fb.projecao.foto) ib.push(fb.projecao.foto);
if (ib.length) { try { if (typeof Fotos !== "undefined" && Fotos.apagar) Fotos.apagar(ib); } catch (jb) {} }
if (b._t360Pid === fb.pid) b._t360Pid = "";
UI.toast("Estação excluída.", "ok");
App.render();
},
"t360-foto": function (db) {
b._t360FotoPid = db.pid || "";
ga(true);
},
"t360-importar": function (db) {
b._t360FotoPid = db.pid || "";
ga(false);
},
"t360-capturar-girando": function (db) {
var eb = a.Tour360Cap;
if (!eb) { UI.toast("O módulo de captura não carregou.", "erro"); return; }
b._t360FotoPid = db.pid || b._t360FotoPid || "";
var fb = eb.podeCapturar();
if (!fb.ok) { UI.toast(fb.motivo + (fb.saida ? " " + fb.saida : ""), "erro"); return; }
UI.modal("Capturar girando", ""
+ '<div id="t360-cap-palco" style="position:relative;background:#0b1a2b;border-radius:10px;overflow:hidden;min-height:220px"></div>'
+ '<p id="t360-cap-txt" class="muted" style="margin:10px 0 4px">Preparando a câmera…</p>'
+ '<div style="height:8px;background:var(--linha,#e2e8f0);border-radius:99px;overflow:hidden">'
+ '<div id="t360-cap-barra" style="height:100%;width:0;background:var(--verde,#15803d);transition:width .2s"></div></div>'
+ '<p class="muted" style="margin-top:10px;font-size:12.5px">' + f(eb.AVISO_COSTURA) + "</p>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { try { eb.cancelar(); } catch (gb) {} UI.fecharModal(); } },
{ texto: "Terminar e usar", classe: "primary", onClick: function () {
var gb = eb.finalizar();
UI.fecharModal();
if (!gb || !gb.ok) { UI.toast((gb && gb.motivo) || "Nenhum quadro foi capturado.", "erro"); return; }
if (gb.aviso) UI.toast(gb.aviso, "erro");
if (!gb.completo) UI.toast("A volta não fechou (" + Math.round((gb.cobertura && gb.cobertura.fracao || 0) * 100) + "% do giro). A foto entra assim mesmo, com o pedaço que faltou em preto.", "erro");
ja(gb.dataURI);
} }
]);
eb.aoProgresso(function (gb) {
var hb = document.getElementById("t360-cap-txt");
var ib = document.getElementById("t360-cap-barra");
if (hb) hb.textContent = gb.texto || "";
if (ib) ib.style.width = Math.round((gb.cobertura && gb.cobertura.fracao || 0) * 100) + "%";
});
eb.iniciar({ janela: a, doc: document }).then(function (gb) {
if (!gb || !gb.ok) {
UI.fecharModal();
UI.toast((gb && gb.motivo) || "Não consegui abrir a câmera.", "erro");
return;
}
var hb = document.getElementById("t360-cap-palco");
var ib = eb.video && eb.video();
if (hb && ib) {
ib.style.cssText = "position:relative;left:0;width:100%;height:auto;opacity:1;display:block";
hb.appendChild(ib);
}
var jb = document.getElementById("t360-cap-txt");
if (jb) jb.textContent = "Gire devagar no lugar, sem andar. Os quadros são tirados sozinhos.";
})["catch"](function (gb) {
UI.fecharModal();
UI.toast("Falha ao abrir a câmera: " + ((gb && gb.message) || gb), "erro");
});
},
"t360-excluir-tour": function () {
var db = i();
var eb = m();
if (!eb) return;
var fb = db.resumo(eb);
var gb = o(eb);
var hb = !!(db.estaPublicado && db.estaPublicado(eb) && gb && gb.portalUser);
if (hb && !F()) {
UI.toast("Esta visita está no ar para o cliente, e recolher do Portal é do gestor — a mesma régua de publicar. Peça a quem responde pela obra para despublicar antes. Nada foi excluído.", "erro");
return;
}
if (!window.confirm("Excluir a visita \"" + (eb.titulo || "") + "\"?\n\n"
+ (hb ? "ESTA VISITA ESTÁ NO AR PARA O CLIENTE. Ao confirmar, o Portal desta obra é reenviado sem ela.\n\n" : "")
+ fb.pontos + " estação(ões) e " + fb.comFoto + " foto(s) vão junto. Não pode ser desfeito.")) return;
var ib = [];
Util.arr(eb.pontos).forEach(function (kb) {
if (!kb) return;
if (kb.foto) ib.push(kb.foto);
if (kb.projecao && kb.projecao.foto) ib.push(kb.projecao.foto);
});
if (eb.planta && eb.planta.foto) ib.push(eb.planta.foto);
Store.excluir(e(), d, eb.id);
b._t360Tour = ""; b._t360Pid = "";
function jb() {
if (!ib.length) return;
try { if (typeof Fotos !== "undefined") Fotos.apagarSemDono(ib); } catch (kb) {}
}
if (!hb || !b._republicarPortal) {
jb();
UI.toast("Visita excluída.", "ok");
App.render();
return;
}
UI.toast("Visita excluída aqui. Reenviando o Portal do cliente…", "ok");
b._republicarPortal(gb, function (kb) {
if (kb && (kb.ok || kb.semPortal)) {
jb();
UI.toast("Visita excluída e retirada da tela do cliente.", "ok");
} else {
UI.toast("A visita foi excluída aqui, mas o Portal NÃO foi atualizado"
+ (kb && kb.erro ? " (" + kb.erro + ")" : "")
+ " — o cliente ainda a vê. Abra Obras › Portal do cliente e reenvie.", "erro");
}
App.render();
});
},
"t360-ver": function (db) {
b._t360Pid = db.pid || "";
b._t360Modo = "girar";
b._t360Cliques = []; b._t360Medida = null; b._t360ParPid = "";
Ua();
App.render();
},
"t360-ir-ponto": function (db) {
ya(db && db.pid);
},
"t360-telacheia": function () {
var db = j();
var eb = document.getElementById("t360-host");
if (db && typeof db.telaCheia === "function") {
var fb = null;
try { fb = db.telaCheia(); } catch (hb) { fb = null; }
if (fb && typeof fb.then === "function") {
fb.then(function (hb) {
if (hb && hb.ok === false) { UI.toast(hb.motivo || "Não consegui abrir a tela cheia.", "erro"); return; }
Ba();
});
}
return;
}
if (!eb) { UI.toast("Abra uma estação antes: a tela cheia é do visualizador.", "erro"); return; }
var gb = eb.requestFullscreen || eb.webkitRequestFullscreen || eb.msRequestFullscreen;
if (!gb) {
UI.toast("Este navegador não abre a tela cheia por botão (é o caso do Safari no iPhone). Gire o aparelho para deitado: o palco ocupa a tela toda.", "erro");
return;
}
try {
var fb = gb.call(eb);
if (fb && fb.then) fb.then(function () { Ba(); });
if (fb && fb["catch"]) fb["catch"](function (hb) {
UI.toast("Não consegui abrir em tela cheia: " + ((hb && hb.message) || hb), "erro");
});
} catch (hb) {
UI.toast("Não consegui abrir em tela cheia: " + ((hb && hb.message) || hb), "erro");
}
},
"t360-minimapa": function () {
b._t360Mini = !b._t360Mini;
if (xa()) { La(); return; }
App.render();
},
"t360-fechar-visualizador": function () {
qa();
b._t360Pid = ""; b._t360ParPid = "";
b._t360Cliques = []; b._t360Medida = null;
Ua();
App.render();
},
"t360-ponto-sel": function (db) {
if (!db || db.value === undefined) return;
b._t360Pid = db.value ? String(db.value) : b._t360Pid;
b._t360Cliques = []; b._t360Medida = null; b._t360ParPid = "";
Ua();
App.render();
},
"t360-modo": function (db) {
b._t360Modo = db.modo || "girar";
b._t360Cliques = []; b._t360Medida = null;
Ua();
if (b._t360Modo !== "comparar") b._t360ParPid = "";
App.render();
},
"t360-tipo-medida": function (db) {
b._t360TipoMedida = (db && db.value === "altura") ? "altura" : "chao";
b._t360Cliques = []; b._t360Medida = null;
App.render();
},
"t360-limpar-medida": function () {
b._t360Cliques = []; b._t360Medida = null;
App.render();
},
"t360-salvar-medida": function () {
var db = i();
var eb = m(), fb = n(eb);
var gb = b._t360Medida;
if (!fb || !gb || !gb.ok || b._t360Cliques.length < 2) return;
if (db.medidasDoPonto(fb).length >= db.MAX_MEDIDAS) {
UI.toast("Esta estação já tem " + db.MAX_MEDIDAS + " medidas — o limite do módulo.", "erro"); return;
}
var hb = Store.obter(e(), d, eb.id);
var ib = hb ? db.pontoDe(hb, fb.pid) : null;
if (!ib) { UI.toast("Esta estação não existe mais.", "erro"); return; }
var jb = document.getElementById("t360-med-cli");
ib.medidas = Util.arr(ib.medidas);
ib.medidas.push({
mid: "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
tipo: b._t360TipoMedida === "altura" ? "altura" : "chao",
a: { yaw: b._t360Cliques[0].yaw, pitch: b._t360Cliques[0].pitch },
b: { yaw: b._t360Cliques[1].yaw, pitch: b._t360Cliques[1].pitch },
alturaCam: Util.num(ib.alturaCam),
rotulo: c.v("t360-med-rotulo"),
autor: G().autor,
em: Util.agoraISO(),
paraCliente: !!(jb && jb.checked)
});
E(hb);
b._t360Cliques = []; b._t360Medida = null;
UI.toast("Medida guardada.", "ok");
App.render();
},
"t360-calibrar": function () {
var db = i();
var eb = m(), fb = n(eb);
if (!fb || b._t360Cliques.length < 2) {
UI.toast("Marque antes os dois pontos de algo cuja distância você conhece.", "erro"); return;
}
var gb = '<p>Os dois pontos que você marcou estão sobre algo de medida conhecida. Diga quanto ele mede de verdade.</p>'
+ '<div class="row">' + c.campo("Distância real, em metros *", c.inp("t360-cal-m", "")) + "</div>"
+ '<p class="muted">A altura calculada vale só para as fotos tiradas nesta mesma altura.</p>';
UI.modal("Calibrar pela distância conhecida", gb, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Calcular a altura da câmera", classe: "primary", onClick: function () {
var hb = Util.num(c.v("t360-cal-m"));
var ib = db.alturaPorReferencia(b._t360Cliques[0].corr, b._t360Cliques[1].corr, hb);
if (!ib.ok) { UI.toast(ib.motivo, "erro"); return; }
var jb = Store.obter(e(), d, eb.id);
var kb = jb ? db.pontoDe(jb, fb.pid) : null;
if (!kb) { UI.toast("Esta estação não existe mais.", "erro"); UI.fecharModal(); return; }
kb.alturaCam = ib.alturaCam;
E(jb);
b._t360Medida = null;
UI.fecharModal();
UI.toast(ib.nota, "ok");
App.render();
} }
]);
},
"t360-excluir-medida": function (db) {
var eb = i();
var fb = m();
if (!fb || !db || !db.mid) return;
var gb = db.pid || (n(fb) || {}).pid;
var hb = Store.obter(e(), d, fb.id);
var ib = hb ? eb.pontoDe(hb, gb) : null;
if (!ib) return;
var jb = v(hb, gb, db.mid);
if (!jb) return;
var kb = eb.recalcular(jb, ib);
var lb = kb.ok
? (jb.tipo === "area" ? g(kb.area) + " m²" : g(kb.metros) + " m")
: "(o motor não consegue reler esta medida)";
if (!window.confirm("Excluir esta medida?\n\n"
+ Z(jb.tipo) + (jb.rotulo ? " — " + jb.rotulo : "") + ": " + lb + "\n\n"
+ (jb.paraCliente ? "Ela está marcada para o Portal: o cliente deixa de vê-la assim que a visita for reenviada.\n" : "")
+ "Os cliques que a originaram vão junto — não dá para desfazer.")) return;
ib.medidas = Util.arr(ib.medidas).filter(function (mb) { return mb.mid !== db.mid; });
ib.areas = Util.arr(ib.areas).filter(function (mb) { return mb.mid !== db.mid; });
E(hb);
UI.toast("Medida excluída.", "ok");
App.render();
},
"t360-excluir-coment": function (db) {
var eb = i();
var fb = m();
if (!fb || !db || !db.hid) return;
var gb = db.pid || (n(fb) || {}).pid;
var hb = Store.obter(e(), d, fb.id);
var ib = hb ? eb.pontoDe(hb, gb) : null;
if (!ib) return;
var jb = u(hb, gb, db.hid);
if (!jb) return;
var kb = !!(eb.ehPendencia && eb.ehPendencia(jb));
if (!window.confirm("Excluir este apontamento?\n\n"
+ $(jb.tipo) + ": " + (jb.texto || "") + "\n\n"
+ (kb ? "É uma PENDÊNCIA: apagar não é o mesmo que resolver — a ligação com as aparições anteriores dela se perde, e o histórico \"está assim desde…\" recomeça do zero. Para encerrar, use \"Resolvida\".\n\n" : "")
+ (jb.paraCliente ? "Está marcado para o Portal: o cliente deixa de vê-lo assim que a visita for reenviada.\n" : "")
+ "A posição dele na foto vai junto — não dá para desfazer.")) return;
ib.hotspots = Util.arr(ib.hotspots).filter(function (lb) { return lb.hid !== db.hid; });
E(hb);
UI.toast("Apontamento excluído.", "ok");
App.render();
},
"t360-editar-coment": function (db) {
var eb = i();
var fb = m();
if (!fb || !db || !db.hid) return;
var gb = db.pid || (n(fb) || {}).pid;
var hb = u(fb, gb, db.hid);
if (!hb) { UI.toast("Este apontamento não existe mais nesta visita.", "erro"); return; }
var ib = [["comentario", "Comentário"], ["atencao", "Atenção"], ["pendencia", "Pendência"], ["aprovado", "Aprovado"]];
var jb = '<div class="row">'
+ c.campo("Tipo", '<select id="t360-h-tipo">' + ib.map(function (kb) {
return '<option value="' + kb[0] + '"' + ((hb.tipo || "comentario") === kb[0] ? " selected" : "") + ">" + kb[1] + "</option>";
}).join("") + "</select>")
+ "</div>"
+ '<div class="field"><label>O que você viu aqui</label>'
+ '<textarea id="t360-h-texto" rows="4" style="width:100%">' + f(hb.texto || "") + "</textarea></div>"
+ Xa(hb)
+ '<label style="display:inline-flex;align-items:center;gap:6px">'
+ '<input type="checkbox" id="t360-h-cli"' + (hb.paraCliente ? " checked" : "") + "> Mostrar para o cliente no Portal</label>"
+ (String(fb.estado) === "publicado"
? '<p class="muted" style="margin:10px 0 0">Esta visita está publicada: o que você mudar aqui é reenviado ao Portal do cliente ao salvar.</p>'
: "")
+ '<p class="muted" style="margin:6px 0 0">A posição do ponto na foto não muda por aqui — para movê-la, apague e marque de novo no lugar certo.</p>';
UI.modal("Editar apontamento", jb, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var kb = c.v("t360-h-texto");
if (!kb) { UI.toast("O comentário não pode ficar vazio. Para tirá-lo da foto, use Excluir.", "erro"); return; }
var lb = Store.obter(e(), d, fb.id);
var mb = u(lb, gb, db.hid);
if (!mb) { UI.toast("Este apontamento não existe mais.", "erro"); UI.fecharModal(); return; }
var nb = c.v("t360-h-tipo") || "comentario";
var ob = !!(eb.ehPendencia && eb.ehPendencia(mb));
var pb = !!(eb.ehPendencia && eb.ehPendencia({ tipo: nb }));
var qb = document.getElementById("t360-h-cli");
mb.tipo = nb;
mb.texto = kb;
mb.paraCliente = !!(qb && qb.checked);
if (pb) {
var rb = Za(nb);
mb.responsavel = rb.responsavel;
mb.prazo = rb.prazo;
if (!ob) mb.status = "aberta";
} else if (ob) {
mb.status = "";
mb.responsavel = "";
mb.prazo = "";
mb.resolvidoEm = "";
mb.resolvidoPor = "";
}
E(lb);
UI.fecharModal();
UI.toast("Apontamento atualizado.", "ok");
App.render();
} }
]);
Ya();
},
"t360-editar-medida": function (db) {
var eb = i();
var fb = m();
if (!fb || !db || !db.mid) return;
var gb = db.pid || (n(fb) || {}).pid;
var hb = eb.pontoDe(fb, gb);
var ib = v(fb, gb, db.mid);
if (!ib || !hb) { UI.toast("Esta medida não existe mais nesta visita.", "erro"); return; }
var jb = eb.recalcular(ib, hb);
var kb = jb.ok
? (ib.tipo === "area"
? g(jb.area) + " m² (±" + h(jb.erroEstimadoPct) + "%) · perímetro " + g(jb.perimetro) + " m"
: g(jb.metros) + " m (±" + h(jb.erroEstimadoPct) + "%)")
: jb.motivo;
var lb = "<p><b>" + f(Z(ib.tipo)) + ":</b> " + f(kb) + "</p>"
+ '<div class="row">' + c.campo("Rótulo (o que é esta medida)", c.inp("t360-em-rotulo", ib.rotulo || "", "Ex.: vão da esquadria")) + "</div>"
+ '<label style="display:inline-flex;align-items:center;gap:6px">'
+ '<input type="checkbox" id="t360-em-cli"' + (ib.paraCliente ? " checked" : "") + "> Mostrar para o cliente no Portal</label>"
+ '<p class="muted" style="margin:10px 0 0">O valor não se edita: ele é recalculado a partir dos pontos marcados na foto e da altura da câmera desta estação ('
+ g(hb.alturaCam) + " m). Para mudar o número, corrija a altura da estação ou meça de novo.</p>";
UI.modal("Editar medida", lb, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var mb = Store.obter(e(), d, fb.id);
var nb = v(mb, gb, db.mid);
if (!nb) { UI.toast("Esta medida não existe mais.", "erro"); UI.fecharModal(); return; }
var ob = document.getElementById("t360-em-cli");
nb.rotulo = c.v("t360-em-rotulo");
nb.paraCliente = !!(ob && ob.checked);
E(mb);
UI.fecharModal();
UI.toast("Medida atualizada.", "ok");
App.render();
} }
]);
},
"t360-editar-tour": function () {
var db = i();
var eb = m();
if (!eb) return;
var fb = c.lista("obras");
var gb = (String(eb.estado) === "publicado");
var hb = '<div class="row">'
+ c.campo("Obra *", '<select id="t360-ed-obra">' + c.optsRec(fb, "nome", eb.obraId, "— escolha a obra —") + "</select>")
+ c.campo("Data da visita *", c.inp("t360-ed-data", eb.data, "", "date"))
+ "</div>"
+ '<div class="row">' + c.campo("Título", c.inp("t360-ed-titulo", eb.titulo || "")) + "</div>"
+ '<p class="muted">A <b>data</b> é o que ordena as visitas: ela decide qual foto é o "antes" e qual é o "depois" no comparativo, '
+ "e qual visita conta como a atual no painel de pendências. Se a foto é de outro dia, é aqui que se acerta.</p>"
+ (gb
? H("Esta visita está no ar",
"<p>Ela já está no Portal do cliente. Ao salvar, o Portal desta obra é reenviado com o que você mudar. "
+ "<b>Trocar a obra</b> tira a visita do Portal do cliente atual e a leva para o da obra nova — as duas telas mudam.</p>")
: "");
UI.modal("Editar a visita", hb, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var ib = c.v("t360-ed-obra");
var jb = c.v("t360-ed-data");
if (!ib) { UI.toast("Escolha a obra: toda visita pertence a uma obra.", "erro"); return; }
if (!/^\d{4}-\d{2}-\d{2}$/.test(jb)) { UI.toast("Informe a data da visita.", "erro"); return; }
var kb = Store.obter(e(), d, eb.id) || eb;
var lb = String(kb.obraId || "");
var mb = (String(kb.estado) === "publicado");
kb.obraId = ib;
var nb = Store.obter(e(), "obras", ib);
if (nb) kb.obraNome = nb.nome || "";
kb.data = jb;
kb.titulo = c.v("t360-ed-titulo") || kb.titulo;
if (!E(kb)) return;
UI.fecharModal();
if (mb && lb && lb !== String(ib)) {
var ob = Store.obter(e(), "obras", lb);
if (ob && ob.portalUser && b._republicarPortal) {
UI.toast("Retirando a visita do Portal da obra anterior…", "ok");
b._republicarPortal(ob, function (pb) {
if (pb && (pb.ok || pb.semPortal)) return;
UI.toast("A visita mudou de obra aqui, mas o Portal da obra ANTERIOR não foi atualizado ("
+ ((pb && pb.erro) || "falha") + ") — o cliente daquela obra AINDA VÊ esta visita. Republique aquela obra com internet.", "erro");
});
}
}
UI.toast("Visita atualizada.", "ok");
App.render();
} }
]);
},
"t360-area-fechar": function () {
var db = b._t360AreaCliques;
if (db.length < 3) { UI.toast("Marque pelo menos três cantos do piso para fechar uma área.", "erro"); return; }
Va();
b._t360AreaFechada = !!(b._t360Area && b._t360Area.ok);
App.render();
},
"t360-area-desfazer": function () {
b._t360AreaCliques = Util.arr(b._t360AreaCliques).slice(0, -1);
b._t360AreaFechada = false;
Va();
App.render();
},
"t360-area-limpar": function () {
Ua();
App.render();
},
"t360-area-salvar": function () {
var db = i();
var eb = m(), fb = n(eb);
var gb = b._t360Area;
if (!fb || !gb || !gb.ok || !b._t360AreaCliques.length) return;
if (db.medidasDoPonto(fb).length >= db.MAX_MEDIDAS) {
UI.toast("Esta estação já tem " + db.MAX_MEDIDAS + " medidas — o limite do módulo. Apague uma antes.", "erro");
return;
}
var hb = Store.obter(e(), d, eb.id);
var ib = hb ? db.pontoDe(hb, fb.pid) : null;
if (!ib) { UI.toast("Esta estação não existe mais.", "erro"); return; }
var jb = document.getElementById("t360-area-cli");
var kb = Util.arr(b._t360AreaCliques).map(function (lb) {
return { yaw: Util.num(lb.yaw), pitch: Util.num(lb.pitch) };
});
ib.areas = Util.arr(ib.areas);
ib.areas.push({
mid: "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
tipo: "area",
cantos: kb,
alturaCam: Util.num(ib.alturaCam),
rotulo: c.v("t360-area-rotulo"),
autor: G().autor,
em: Util.agoraISO(),
paraCliente: !!(jb && jb.checked)
});
E(hb);
Ua();
UI.toast("Área guardada nas medidas desta estação: " + g(gb.area) + " m² (±" + h(gb.erroEstimadoPct) + "%).", "ok");
App.render();
},
"t360-nivel": function (db) {
if (!db || db.value === undefined) return;
b._t360Nivel = db.value ? String(db.value) : "";
App.render();
},
"t360-ligar": function () {
var db = i();
var eb = m(), fb = n(eb);
if (!fb) return;
var gb = c.v("t360-ligar-sel");
if (!gb) { UI.toast("Escolha a estação para onde esta passagem leva.", "erro"); return; }
var hb = Store.obter(e(), d, eb.id);
var ib = hb ? db.pontoDe(hb, fb.pid) : null;
var jb = hb ? db.pontoDe(hb, gb) : null;
if (!ib || !jb) { UI.toast("Uma das estações não existe mais.", "erro"); return; }
var kb = db.ligarVizinhos(ib, jb, null);
if (!kb.ok) { UI.toast(kb.motivo || "Não consegui ligar estas duas estações.", "erro"); return; }
E(hb);
UI.toast("Ligadas nos dois sentidos. Agora gire até ver a passagem e clique em \"Fixar a seta aqui\".", "ok");
App.render();
},
"t360-desligar": function (db) {
var eb = i();
var fb = m(), gb = n(fb);
if (!gb || !db || !db.pid) return;
var hb = Store.obter(e(), d, fb.id);
var ib = hb ? eb.pontoDe(hb, gb.pid) : null;
var jb = hb ? eb.pontoDe(hb, db.pid) : null;
if (!ib || !jb) return;
eb.desligarVizinhos(ib, jb);
E(hb);
UI.toast("Passagem desligada — nos dois sentidos.", "ok");
App.render();
},
"t360-fixar-seta": function (db) {
var eb = i();
var fb = j();
var gb = m(), hb = n(gb);
if (!hb || !db || !db.pid) return;
if (!fb || !fb.montado || !fb.montado() || !fb.pose) {
UI.toast("O visualizador não está aberto — o rumo da seta é a direção que você está vendo na foto.", "erro");
return;
}
var ib = fb.pose();
var jb = Store.obter(e(), d, gb.id);
var kb = jb ? eb.pontoDe(jb, hb.pid) : null;
var lb = jb ? eb.pontoDe(jb, db.pid) : null;
if (!kb || !lb) { UI.toast("Uma das estações não existe mais.", "erro"); return; }
var mb = eb.ligarVizinhos(kb, lb, ib.yaw);
if (!mb.ok) { UI.toast(mb.motivo || "Não consegui fixar a seta.", "erro"); return; }
E(jb);
UI.toast("Seta fixada nesta direção. Na estação de lá, a de volta nasceu no rumo oposto — confira e ajuste por lá.", "ok");
App.render();
},
"t360-planta-anexar": function () {
var db = m();
if (!db) return;
var eb = a.Tour360Cap;
if (eb && typeof eb.abrirSeletor === "function") {
var fb = eb.abrirSeletor({ captura: false }, function (hb) {
if (!hb) return;
ha(hb, function (ib) { if (ib) ia(db, ib, hb.name || ""); });
});
if (fb && fb.ok) return;
}
var gb = document.getElementById("t360-planta-in");
if (!gb) { UI.toast("Não achei o seletor de imagem nesta tela.", "erro"); return; }
gb.value = "";
gb.click();
},
"t360-planta-bim": function () {
var db = m();
if (!db) return;
var eb = a.BIM;
if (!eb || typeof eb.plantaBaixa !== "function") {
UI.toast(T(), "erro"); return;
}
var fb = null;
try { fb = eb.plantaBaixa(); } catch (gb) { fb = null; }
if (!fb || !fb.url) {
UI.toast("O BIM não devolveu planta agora. Abra o módulo BIM, carregue o modelo desta obra, ligue a ferramenta Planta e escolha a altura do corte — depois volte aqui.", "erro");
return;
}
ia(db, fb.url, "Planta do modelo" + (fb.escala ? " 1:" + fb.escala : ""));
},
"t360-planta-remover": function () {
var db = m();
if (!db || !db.planta || !db.planta.foto) return;
if (!window.confirm("Remover a planta baixa desta visita?\n\n"
+ "O minimapa some do visualizador e do Portal do cliente.\n"
+ "Os pinos das estações continuam gravados: anexando outra imagem COM O MESMO ENQUADRAMENTO, eles voltam ao lugar. "
+ "Com outro enquadramento, é preciso reposicionar.")) return;
var eb = Store.obter(e(), d, db.id) || db;
var fb = eb.planta && eb.planta.foto;
eb.planta = null;
if (!E(eb)) return;
if (fb) { try { if (typeof Fotos !== "undefined") Fotos.apagarSemDono([fb]); } catch (gb) {} }
Ia = ""; Ha = "";
UI.toast("Planta removida.", "ok");
App.render();
},
"t360-posicionar-sel": function (db) {
if (!db || db.value === undefined) return;
b._t360PosPid = db.value ? String(db.value) : "";
App.render();
},
"t360-tirar-pino": function (db) {
var eb = i();
var fb = m();
if (!fb || !db || !db.pid) return;
var gb = Store.obter(e(), d, fb.id);
var hb = gb ? eb.pontoDe(gb, db.pid) : null;
if (!hb) return;
hb.planta = null;
E(gb);
UI.toast("Pino retirado. As setas desta estação que não tinham rumo fixado deixam de aparecer.", "ok");
App.render();
},
"t360-comparar-tour": function (db) {
b._t360Comparar = (db && db.value) ? String(db.value) : "";
b._t360ParPid = "";
App.render();
},
"t360-comparar-par": function (db) {
b._t360ParPid = db.pid || "";
App.render();
},
"t360-fechar-comparativo": function () {
b._t360ParPid = "";
App.render();
},
"t360-ancorar": function () {
var db = i();
var eb = m(), fb = n(eb);
if (!fb) return;
if (typeof a.BIM === "undefined" || !a.BIM.cameraAtual) {
UI.toast(T(), "erro"); return;
}
var gb = a.BIM.cameraAtual();
if (!gb) {
UI.toast("Abra o BIM, carregue o modelo da obra e leve a câmera até onde a foto foi tirada. Depois volte aqui.", "erro");
return;
}
var hb = j();
var ib = (hb && hb.pose) ? hb.pose() : { yaw: 0 };
var jb = db.ancorar(gb, ib.yaw);
if (!jb.ok) { UI.toast(jb.motivo, "erro"); return; }
var kb = Store.obter(e(), d, eb.id);
var lb = kb ? db.pontoDe(kb, fb.pid) : null;
if (!lb) return;
jb.ancora.em = Util.agoraISO();
lb.ancora = jb.ancora;
E(kb);
UI.toast("Estação ancorada no modelo, apontando para o rumo que você está vendo na foto.", "ok");
App.render();
},
"t360-vista-bim": function () {
var db = i();
var eb = m(), fb = n(eb);
if (!fb) return;
var gb = j();
var hb = (gb && gb.pose) ? gb.pose() : { yaw: 0, pitch: 0, fov: 75 };
var ib = db.vistaDoPonto(fb, hb.yaw, hb.pitch, { fov: hb.fov });
if (!ib.ok) { UI.toast(ib.motivo, "erro"); return; }
if (typeof a.BIM === "undefined" || !a.BIM.aplicarVista) {
UI.toast(T(), "erro"); return;
}
var jb = a.BIM.aplicarVista({ camera: ib.camera });
if (!jb || !jb.ok) {
UI.toast("O BIM ainda não está montado nesta sessão: abra o módulo BIM e carregue o modelo da obra, depois repita.", "erro");
return;
}
qa();
if (typeof App !== "undefined" && App.irPara) App.irPara("bim");
},
"t360-retratar-bim": function () {
var db = i();
var eb = m(), fb = n(eb);
if (!fb) return;
var gb = a.BIM;
if (!gb || !gb.aplicarVista || !gb.desenharQuadro) {
UI.toast(T(), "erro"); return;
}
var hb = j();
var ib = (hb && hb.pose) ? hb.pose() : { yaw: 0, pitch: 0, fov: 75 };
var jb = db.vistaDoPonto(fb, ib.yaw, ib.pitch, { fov: ib.fov });
if (!jb.ok) { UI.toast(jb.motivo, "erro"); return; }
var kb = gb.aplicarVista({ camera: jb.camera });
if (!kb || !kb.ok) {
UI.toast("O BIM ainda não está montado nesta sessão: abra o módulo BIM, carregue o modelo da obra e repita.", "erro");
return;
}
var lb = null;
try { lb = gb.desenharQuadro(); } catch (nb) {}
if (!lb || !lb.toDataURL) { UI.toast("Não consegui capturar a imagem do modelo.", "erro"); return; }
var mb = lb.toDataURL("image/png");
if (typeof Fotos === "undefined" || !Fotos.guardar) { UI.toast("O módulo de fotos não carregou.", "erro"); return; }
Fotos.guardar(mb, "Projeto — " + (fb.nome || "estação"), { larguraMax: 2048, qualidade: 0.9 }).then(function (nb) {
var ob = Store.obter(e(), d, eb.id) || eb;
var pb = db.pontoDe(ob, fb.pid);
if (!pb) return;
var qb = pb.projecao && pb.projecao.foto;
pb.projecao = { foto: nb, yaw: ib.yaw, pitch: ib.pitch, fov: ib.fov, em: Util.agoraISO() };
if (!E(ob)) return;
if (qb) { try { if (Fotos.apagar) Fotos.apagar([qb]); } catch (rb) {} }
UI.toast("Retrato do projeto guardado.", "ok");
(App.renderFundo || App.render).call(App);
});
},
"t360-vista-projeto": function () {
var db = m(), eb = n(db);
var fb = j();
if (!eb || !eb.projecao || !fb || !fb.olharPara) return;
fb.olharPara(eb.projecao.yaw, eb.projecao.pitch, eb.projecao.fov);
ab();
}
});
var _a = null, $a = "";
function ab() {
var db = j();
if (!db || !db.montado || !db.montado() || !db.sobrepor) return;
var eb = m(), fb = n(eb);
var gb = document.getElementById("t360-op-aviso");
if (!fb || !fb.projecao || !fb.projecao.foto || b._t360Modo !== "projetado") { db.sobrepor(null); return; }
if (!_a || $a !== fb.pid) { db.sobrepor(null); return; }
var hb = i();
var ib = db.pose();
var jb = hb.poseProxima(ib, fb.projecao, 4);
if (!jb.ok) {
db.sobrepor(null);
if (gb) gb.textContent = jb.motivo;
return;
}
if (gb) gb.textContent = "";
db.sobrepor(_a, b._t360Opacidade == null ? 0.5 : b._t360Opacidade);
}
b._t360PintarSobreposicao = ab;
function bb(db, eb) {
var fb = i();
var gb = !eb;
var hb = eb || fb.novoPonto("Ponto " + (Util.arr(db.pontos).length + 1), {});
var ib = '<div class="row">'
+ c.campo("Nome da estação *", c.inp("t360-p-nome", hb.nome))
+ c.campo("Nível / pavimento", c.inp("t360-p-nivel", hb.nivel))
+ "</div>"
+ '<div class="row">'
+ c.campo("Altura da câmera (m) *", c.inp("t360-p-alt", hb.alturaCam))
+ c.campo("Correção de norte (°)", c.inp("t360-p-norte", hb.nortear))
+ c.campo("Correção de horizonte (°)", c.inp("t360-p-hor", hb.horizonte))
+ "</div>"
+ '<p class="muted">A <b>altura da câmera</b> é o que transforma ângulo em metro: se ela estiver errada, toda '
+ "medida desta estação erra na mesma proporção. 1,60 m é o padrão de quem segura o celular na frente do rosto; "
+ "com tripé ou bastão, meça.</p>"
+ '<p class="muted">A <b>correção de norte</b> gira a origem da foto para o mesmo rumo em todas as visitas — '
+ "é ela que faz a cortina do comparativo abrir na mesma parede em agosto e em setembro. A <b>correção de "
+ "horizonte</b> nivela a foto tirada torta.</p>";
UI.modal(gb ? "Nova estação" : "Editar estação", ib, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var jb = c.v("t360-p-nome");
if (!jb) { UI.toast("Dê um nome à estação — é por ele que você a acha no tour.", "erro"); return; }
var kb = Util.num(c.v("t360-p-alt"));
if (!(kb > 0)) { UI.toast("Informe a altura da câmera: sem ela não dá para medir nada nesta estação.", "erro"); return; }
var lb = Store.obter(e(), d, db.id) || db;
var mb = gb ? fb.novoPonto(jb, {}) : fb.pontoDe(lb, hb.pid);
if (!mb) { UI.toast("Esta estação não existe mais.", "erro"); UI.fecharModal(); return; }
mb.nome = jb;
mb.nivel = c.v("t360-p-nivel");
mb.alturaCam = kb;
var nb = (typeof fb.renortear === "function")
? fb.renortear(mb, Util.num(c.v("t360-p-norte")), Util.num(c.v("t360-p-hor")))
: null;
if (!nb) { mb.nortear = Util.num(c.v("t360-p-norte")); mb.horizonte = Util.num(c.v("t360-p-hor")); }
if (gb) {
lb.pontos = Util.arr(lb.pontos);
lb.pontos.push(mb);
}
E(lb);
b._t360Carregado = "";
UI.fecharModal();
if (nb && nb.movidos) {
UI.toast(nb.movidos + " apontamento(s) herdado(s) de outra foto foram girados junto com o norte — confira se ainda apontam para o lugar certo.", "ok");
}
App.render();
} }
]);
}
b.registrarWire("tour360", function () {
["t360-foto-in", "t360-foto-imp"].forEach(function (lb) {
var mb = document.getElementById(lb);
if (!mb) return;
mb.onchange = function () {
var nb = (mb.files || [])[0];
mb.value = "";
if (!nb) return;
ma(nb, ja);
};
});
var db = document.getElementById("t360-planta-in");
if (db) {
db.onchange = function () {
var lb = (db.files || [])[0];
db.value = "";
if (!lb) return;
var mb = m();
if (!mb) return;
ha(lb, function (nb) { if (nb) ia(mb, nb, lb.name || ""); });
};
}
var eb = document.getElementById("t360-planta-quadro");
if (eb) {
var fb = document.getElementById("t360-planta-img");
var gb = m();
if (fb && gb) {
Ka(gb, function (lb) {
var mb = document.getElementById("t360-planta-img");
var nb = document.getElementById("t360-planta-quadro");
if (!mb || !nb) return;
if (lb) { mb.src = lb; return; }
nb.style.cursor = "default";
nb.innerHTML = "";
var ob = document.createElement("div");
ob.className = "muted";
ob.style.cssText = "line-height:1.45;padding:10px 2px";
ob.textContent = "A imagem desta planta não está neste aparelho. Se ela foi anexada em outro computador, espere a sincronização; se não vier, anexe a imagem de novo por aqui.";
nb.appendChild(ob);
});
}
eb.onclick = function (lb) {
var mb = document.getElementById("t360-planta-img");
if (!mb || !mb.getAttribute("src")) {
UI.toast("A imagem da planta não está neste aparelho — sem ela não dá para marcar posição nenhuma.", "erro");
return;
}
var nb = this.getBoundingClientRect();
if (!nb.width || !nb.height) return;
var ob = (lb.clientX - nb.left) / nb.width;
var pb = (lb.clientY - nb.top) / nb.height;
if (ob < 0 || pb < 0 || ob > 1 || pb > 1) return;
if (!b._t360PosPid) {
UI.toast("Escolha antes, na lista acima, qual estação você está posicionando.", "erro");
return;
}
var qb = m();
if (!qb) return;
var rb = Store.obter(e(), d, qb.id) || qb;
var sb = i().pontoDe(rb, b._t360PosPid);
if (!sb) { UI.toast("Esta estação não existe mais.", "erro"); return; }
sb.planta = { x: Math.round(ob * 1000) / 1000, y: Math.round(pb * 1000) / 1000 };
if (!E(rb)) return;
UI.toast("\"" + (sb.nome || "") + "\" posicionada na planta.", "ok");
App.render();
};
}
var hb = document.querySelectorAll("[data-t360foto]");
if (hb && hb.length) {
var ib = m();
if (ib && typeof Fotos !== "undefined" && Fotos.dataURI) {
Array.prototype.forEach.call(hb, function (lb) {
var mb = i().pontoDe(ib, lb.getAttribute("data-t360foto"));
if (!mb || !mb.foto) return;
Fotos.dataURI(mb.foto).then(function (nb) {
if (!nb || !lb.parentNode) return;
var ob = document.createElement("img");
ob.src = nb;
ob.alt = "";
ob.style.cssText = "width:96px;height:48px;object-fit:cover;border-radius:6px;display:block";
lb.innerHTML = "";
lb.appendChild(ob);
});
});
}
}
var jb = document.getElementById("t360-cortina");
if (jb) {
jb.oninput = function () {
var lb = Util.num(this.value) / 100;
b._t360Cortina = lb;
var mb = j();
if (mb && mb.cortina) mb.cortina(lb);
};
}
var kb = document.getElementById("t360-op");
if (kb) {
kb.oninput = function () {
b._t360Opacidade = Util.num(this.value) / 100;
ab();
};
}
(function () {
var lb = m(), mb = n(lb);
if (!mb || !mb.projecao || !mb.projecao.foto) { _a = null; $a = ""; return; }
if ($a === mb.pid && _a) return;
if (typeof Fotos === "undefined" || !Fotos.dataURI) return;
Fotos.dataURI(mb.projecao.foto).then(function (nb) {
if (!nb) return;
var ob = new Image();
ob.onload = function () { _a = ob; $a = mb.pid; ab(); };
ob.src = nb;
});
})();
ta();
La();
Ba();
});
if (!b._t360SaidaLigada) {
b._t360SaidaLigada = true;
var cb = b.afterRender;
b.afterRender = function (db) {
if (db !== "tour360") { try { qa(); } catch (eb) {} }
if (typeof cb === "function") return cb.apply(this, arguments);
};
}
})(typeof window !== "undefined" ? window : this);
