/*RA:9e124642549da3b04229922946f9dea9:ac936d6ca05a3bd059dddf615ad79d86*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
if (typeof a.PropTpl === "undefined") return;
var b = a.Gestao;
var c = b.ui;
var d = a.PropTpl;
var e = "prop_modelos";
function f() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function g(s) { return Util.esc(s == null ? "" : String(s)); }
function h(s) { return String(s == null ? "" : s).trim(); }
var i = 2400;
var j = 0.9;
function k() { return c.lista(e); }
function l(s) { try { return Store.obter(f(), e, s); } catch (t) { return null; } }
function m(s) { return Store.salvar(f(), e, s); }
b.propModelosSemearTipos = function () {
var s = "orcapro:orcguia:semeados:v1:" + String(f() || ""), t = {};
try { t = JSON.parse(localStorage.getItem(s) || "{}") || {}; } catch (w) { t = {}; }
var u = {};
k().forEach(function (w) { if (w.base) u[w.base] = 1; });
var v = 0;
d.FABRICA.forEach(function (w) {
if (!w.tipoCliente || u[w.id] || t[w.id]) return;
var x = d.deFabrica(w.id);
x.id = "";
if (m(x)) { v++; t[w.id] = 1; }
});
try { localStorage.setItem(s, JSON.stringify(t)); } catch (w) {}
return v;
};
b._propModelosSoTipos = function (s) {
var t = {};
d.FABRICA.forEach(function (u) { if (u.tipoCliente) t[u.id] = 1; });
return (s || []).every(function (u) { return !!(u && u.base && t[u.base]); });
};
b.propModelosSemear = function () {
var s = {};
k().forEach(function (u) { if (u.base) s[u.base] = 1; });
var t = 0;
d.FABRICA.forEach(function (u) {
if (s[u.id]) return;
var v = d.deFabrica(u.id);
v.id = "";
if (m(v)) t++;
});
return t;
};
b.renderPropModelos = function () {
var s = this;
var t = k();
if (b._propModelosSoTipos(t)) {
this.propModelosSemear();
t = k();
}
var u = c.lista("clientes");
function v(y) {
var z = u.filter(function (A) { return A.id === y; })[0];
return z ? z.nome : "";
}
var w = Modulo.cab({ icone: "grade", titulo: "Modelos de Proposta",
sub: t.length + (t.length === 1 ? " modelo" : " modelos") + " · páginas, fotos, cor e fonte da proposta",
acoes: [
'<button class="btn" data-gacao="propmod-agente" title="Responder um roteiro e deixar a IA montar a estrutura do seu modelo">'
+ (typeof Icones !== "undefined" ? Icones.get("ia", 15) : "") + "Montar com a IA</button>",
'<button class="btn" data-gacao="propmod-importar" title="Abrir um modelo que veio de outra conta (arquivo .json)">'
+ (typeof Icones !== "undefined" ? Icones.get("importar", 15) : "") + "Trazer de um arquivo</button>",
'<button class="btn" data-gacao="propmod-fabrica" title="Volta a pôr na lista os modelos que vêm com o sistema (os seus não mudam)">'
+ (typeof Icones !== "undefined" ? Icones.get("baixar", 15) : "") + "Trazer os modelos de fábrica</button>"
],
primariaHtml: '<button class="btn primary" data-gacao="propmod-novo">+ Novo modelo</button>' });
var x = "";
x += '<table class="tbl"><thead><tr><th>Modelo</th><th>Formato</th><th class="num">Páginas</th>'
+ '<th class="num">Fotos</th><th>Para</th><th></th></tr></thead><tbody>';
t.forEach(function (y) {
var z = d.modelo(y);
var A = d.slots(z);
var B = A.filter(function (D) { return !!D.ref; }).length;
var C = d.validar(z).length;
x += "<tr>"
+ '<td style="cursor:pointer" data-gacao="propmod-abrir" data-id="' + g(y.id) + '"><b>' + g(z.nome) + "</b>"
+ (z.padrao ? ' <span class="g-pill" style="background:#16a34a22;color:#16a34a;font-weight:700;font-size:10.5px">padrão</span>' : "")
+ (C ? ' <span class="g-pill" style="background:#dc262622;color:#dc2626;font-weight:700;font-size:10.5px">incompleto</span>' : "")
+ (z.descricao ? '<div class="muted" style="font-size:12px">' + g(z.descricao) + "</div>" : "")
+ "</td>"
+ "<td>" + (z.estilo.formato === "vertical" ? "Vertical (celular)" : "A4") + "</td>"
+ '<td class="num">' + z.paginas.length + "</td>"
+ '<td class="num" style="white-space:nowrap">' + B + " / " + A.length + "</td>"
+ "<td>" + (z.paraCliente ? g(v(z.paraCliente) || "cliente removido") : '<span class="muted">todos</span>') + "</td>"
+ '<td style="text-align:right;white-space:nowrap">'
+ '<button class="btn sm" data-gacao="propmod-duplicar" data-id="' + g(y.id) + '" title="Duplicar">'
+ (typeof Icones !== "undefined" ? Icones.get("copiar", 15) : "cópia") + "</button> "
+ '<button class="btn sm" data-gacao="propmod-abrir" data-id="' + g(y.id) + '">Editar</button>'
+ "</td></tr>";
});
w += Modulo.secao({ corpoHtml: x + "</tbody></table>" });
w += '<div id="propmod-editor" style="display:none;margin-top:16px"></div>';
return w;
};
b._propModAbrir = function (s) {
var t = l(s); if (!t) return;
this._propModId = s;
this._propModAba = this._propModAba || "paginas";
this._propModRender();
var u = document.getElementById("propmod-editor");
if (u && u.scrollIntoView) u.scrollIntoView({ behavior: "smooth", block: "start" });
};
b._propModRender = function () {
var s = document.getElementById("propmod-editor"); if (!s) return;
var t = l(this._propModId); if (!t) { s.style.display = "none"; return; }
var u = d.modelo(t);
var v = this;
var w = [["paginas", "Páginas"], ["fotos", "Fotos"], ["estilo", "Cor e letra"], ["previa", "Prévia"]];
var x = '<div class="card" style="padding:14px">'
+ '<div class="flex between" style="align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">'
+ '<h3 style="margin:0">' + g(u.nome) + "</h3>"
+ '<div class="flex" style="gap:6px">'
+ '<button class="btn sm" data-gacao="propmod-renomear">Renomear</button>'
+ '<button class="btn sm" data-gacao="propmod-ia" title="Escrever o que mudar e deixar a IA criar um modelo novo a partir deste">'
+ (typeof Icones !== "undefined" ? Icones.get("ia", 15) : "") + " Ajustar com a IA</button>"
+ '<button class="btn sm" data-gacao="propmod-padrao">' + (u.padrao ? "Deixar de ser o padrão" : "Usar como padrão") + "</button>"
+ '<button class="btn sm" data-gacao="propmod-exportar" title="Salvar este modelo num arquivo, com as fotos dentro, para usar em outra conta">'
+ (typeof Icones !== "undefined" ? Icones.get("salvar", 15) : "") + " Levar para outra conta</button>"
+ '<button class="btn sm ghost" data-gacao="propmod-excluir">Excluir</button>'
+ '<button class="btn sm ghost" data-gacao="propmod-fechar">Fechar</button>'
+ "</div></div>";
var y = d.validar(u);
if (y.length) {
x += '<div class="card" style="background:#fef2f2;border-color:#fecaca;color:#991b1b;padding:10px;margin-bottom:10px">'
+ y.map(function (A) { return "<div>" + g(A) + "</div>"; }).join("") + "</div>";
}
var z = d.avisos(u);
if (z.length) {
x += '<div class="card" style="background:#fffbeb;border-color:#fde68a;color:#92400e;padding:10px;margin-bottom:10px;font-size:13px">'
+ z.map(function (A) { return "<div>" + g(A) + "</div>"; }).join("") + "</div>";
}
x += '<div class="tabs" style="margin-bottom:12px">' + w.map(function (A) {
return '<div class="tab' + (v._propModAba === A[0] ? " on" : "") + '" data-gacao="propmod-aba" data-aba="' + A[0] + '">' + A[1] + "</div>";
}).join("") + "</div>";
if (this._propModAba === "paginas") x += this._propModPaginas(u);
else if (this._propModAba === "fotos") x += this._propModFotos(u);
else if (this._propModAba === "estilo") x += this._propModEstilo(u);
else x += this._propModPrevia(u);
s.innerHTML = x + "</div>";
s.style.display = "";
this._propModWire();
};
b._propModPaginas = function (s) {
var t = '<p class="muted" style="margin:0 0 10px">A proposta sai nesta ordem. Cada página é um bloco pronto — '
+ "clique para abrir os campos dela.</p>";
t += '<div style="display:flex;flex-direction:column;gap:8px">';
s.paginas.forEach(function (u, v) {
var w = d.bloco(u.tipo);
var x = (b._propModPgAberta === u.id);
t += '<div class="card" style="padding:10px">'
+ '<div class="flex between" style="align-items:center;gap:8px;flex-wrap:wrap">'
+ '<div style="cursor:pointer;flex:1;min-width:180px" data-gacao="propmod-pg-abrir" data-pg="' + g(u.id) + '">'
+ '<b style="font-size:13.5px">' + (v + 1) + ". " + g(w.nome) + "</b>"
+ '<div class="muted" style="font-size:12px">' + g(w.resumo) + "</div></div>"
+ '<div class="flex" style="gap:4px">'
+ '<button class="btn sm" data-gacao="propmod-pg-sobe" data-pg="' + g(u.id) + '"' + (v === 0 ? " disabled" : "") + ' title="Subir">↑</button>'
+ '<button class="btn sm" data-gacao="propmod-pg-desce" data-pg="' + g(u.id) + '"' + (v === s.paginas.length - 1 ? " disabled" : "") + ' title="Descer">↓</button>'
+ '<button class="btn sm ghost" data-gacao="propmod-pg-remove" data-pg="' + g(u.id) + '" title="Remover">×</button>'
+ "</div></div>";
if (x) {
t += '<div style="margin-top:10px;border-top:1px solid var(--linha);padding-top:10px">';
w.campos.forEach(function (y) {
var z = u[y.id];
var A = "pmc-" + u.id + "-" + y.id;
if (y.tipo === "sim_nao") {
t += '<label style="display:flex;gap:7px;align-items:center;margin-bottom:8px;font-size:13px">'
+ '<input type="checkbox" id="' + A + '" data-pmc="' + g(u.id) + '" data-campo="' + g(y.id) + '"' + (z ? " checked" : "") + ">"
+ g(y.nome) + "</label>";
} else if (y.tipo === "lista") {
t += c.campo(y.nome, '<select id="' + A + '" data-pmc="' + g(u.id) + '" data-campo="' + g(y.id) + '">'
+ (y.opcoes || []).map(function (B) {
return '<option value="' + g(B[0]) + '"' + (String(z) === String(B[0]) ? " selected" : "") + ">" + g(B[1]) + "</option>";
}).join("") + "</select>");
} else if (y.tipo === "multi") {
t += c.campo(y.nome, '<textarea id="' + A + '" data-pmc="' + g(u.id) + '" data-campo="' + g(y.id)
+ '" rows="4" placeholder="' + g(y.dica || "") + '">' + g(z) + "</textarea>");
} else {
t += c.campo(y.nome, '<input id="' + A + '" data-pmc="' + g(u.id) + '" data-campo="' + g(y.id)
+ '" value="' + g(z) + '" placeholder="' + g(y.dica || "") + '">');
}
});
t += b._propModTipografia(u);
t += b._propModFormas(u);
t += "</div>";
}
t += "</div>";
});
t += "</div>";
t += '<div style="margin-top:12px"><label style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--texto-fraco)">Acrescentar página</label>'
+ '<div class="flex" style="gap:6px;flex-wrap:wrap;margin-top:6px">'
+ d.BLOCOS.map(function (u) {
return '<button class="btn sm" data-gacao="propmod-pg-add" data-tipo="' + g(u.tipo) + '" title="' + g(u.resumo) + '">+ ' + g(u.nome) + "</button>";
}).join("") + "</div></div>";
return t;
};
b._propModFotos = function (s) {
var t = d.slots(s);
if (!t.length) return '<p class="muted">Nenhuma página deste modelo usa foto. Acrescente uma Capa, um Quem somos ou uma Galeria.</p>';
var u = '<p class="muted" style="margin:0 0 12px;max-width:74ch">'
+ "Cada espaço tem um <b>número fixo</b>. A <i>Imagem 1</i> é a Imagem 1 para sempre: no dia em que "
+ "você quiser outra capa, troque só a Imagem 1 e o resto fica como está. Suba na maior qualidade "
+ "que tiver — o sistema reduz para o tamanho de impressão sozinho.</p>";
u += '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px">';
t.forEach(function (v) {
var w = !!(v.ref && (v.ref.id || v.ref.remoto || v.ref.d));
u += '<div class="card" style="padding:10px">'
+ '<div style="font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--texto-fraco);margin-bottom:2px">'
+ g(v.rotulo) + "</div>"
+ '<div class="muted" style="font-size:11.5px;margin-bottom:8px">' + g(v.onde) + "</div>"
+ '<div class="pm-thumb" data-slot="' + v.numero + '" style="height:110px;border:1px dashed var(--linha);border-radius:4px;'
+ 'display:flex;align-items:center;justify-content:center;overflow:hidden;background:var(--fundo-2);margin-bottom:8px">'
+ (w ? '<span class="muted" style="font-size:11px">carregando…</span>'
: '<span class="muted" style="font-size:11px">sem foto</span>')
+ "</div>"
+ '<div class="flex" style="gap:5px">'
+ '<button class="btn sm primary" data-gacao="propmod-foto-por" data-slot="' + v.numero + '" style="flex:1">'
+ (w ? "Trocar" : "Escolher") + "</button>"
+ (w ? '<button class="btn sm" data-gacao="propmod-cortar" data-n="' + v.numero
+ '" title="Escolher o que aparece da foto neste lugar">Cortar</button>' : "")
+ (v.original ? '<button class="btn sm ghost" data-gacao="propmod-corte-desfazer" data-n="' + v.numero
+ '" title="Voltar para a foto como ela veio">↺</button>' : "")
+ (w ? '<button class="btn sm ghost" data-gacao="propmod-foto-tira" data-slot="' + v.numero + '" title="Tirar a foto">×</button>' : "")
+ "</div>"
+ (v.proporcao ? '<div class="muted" style="font-size:11px;margin-top:6px">Esta imagem é desenhada em '
+ (v.proporcao >= 1 ? "faixa larga" : "retrato") + " (" + v.proporcao.toFixed(2) + ":1)</div>" : "")
+ "</div>";
});
u += "</div>";
u += '<input type="file" id="pm-arquivo" accept="image/*" style="display:none">';
return u;
};
b._propModEstilo = function (s) {
var t = s.estilo;
function u(y, z, A) {
return '<div style="flex:1;min-width:150px"><label style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--texto-fraco);display:block;margin-bottom:4px">'
+ g(z) + "</label>"
+ '<input type="color" id="' + y + '" data-pme="' + y.replace("pme-", "") + '" value="' + g(A)
+ '" style="width:100%;height:34px;padding:2px;border:1px solid var(--linha);border-radius:4px;background:none"></div>';
}
var v = '<div class="flex" style="gap:10px;flex-wrap:wrap;margin-bottom:14px">'
+ u("pme-corTitulo", "Títulos e tabela", t.corTitulo)
+ u("pme-corTexto", "Texto", t.corTexto)
+ u("pme-corDestaque", "Destaque", t.corDestaque)
+ u("pme-corDestaque2", "2º destaque (curvas e botões)", t.corDestaque2 || t.corDestaque)
+ u("pme-corFundoEscuro", "Fundo das páginas escuras", t.corFundoEscuro)
+ "</div>";
v += '<div class="row">'
+ c.campo("Formato do papel", c.sel("pme-formato", c.opts([["a4", "A4 — para imprimir e assinar"], ["vertical", "Vertical — formato de celular, para mandar no WhatsApp"]], t.formato)))
+ c.campo("Textura de fundo", c.sel("pme-textura", c.opts(d.TEXTURAS.map(function (y) { return [y.id, y.nome]; }), t.textura)))
+ "</div>"
+ '<div class="row">'
+ c.campo("Traços da marca", c.sel("pme-ornamento", c.opts([["", "Sem ornamento"], ["curvas", "Curvas — traços nas capas e nos cantos das páginas"]], t.ornamento)))
+ c.campo("Rodapé das páginas", c.sel("pme-rodape", c.opts([["", "Sem rodapé"], ["contatos", "Contatos da empresa (links clicáveis no PDF)"], ["nome", "Nome da empresa (como o documento padrão do sistema)"]], t.rodape)))
+ c.campo("Páginas internas", c.sel("pme-fundoInternas", c.opts([["", "Escopo e condições em página escura"], ["claro", "Todas as páginas internas claras"]], t.fundoInternas)))
+ c.campo("Carimbo de vencida", c.sel("pme-marcaDagua", c.opts([
["", "Nunca carimbar"],
["auto", "Carimbar VENCIDA quando a validade passar"]], t.marcaDagua)))
+ c.campo("Logo nas páginas escuras", c.sel("pme-logoEscuro", c.opts([
["", "Como ele é (logo claro)"],
["clarear", "Deixar branco (logo escuro — o mais comum)"],
["pastilha", "Sobre uma pastilha branca (mantém as cores)"]], t.logoEscuro)))
+ "</div>"
+ '<p class="muted" style="margin:-4px 0 0;font-size:12px">Capa, "quem somos" e encerramento têm fundo escuro: '
+ "um logo azul-marinho desaparece neles sem dar erro nenhum.</p>"
+ '<div class="row" style="margin-top:10px">'
+ c.campo("Marca d'água nas páginas internas", c.sel("pme-marcaDaguaEmpresa", c.opts([
["", "Sem marca d'água"],
["nome", "Nome da empresa atravessado, apagado (segue ⚙ Empresa › Documentos)"]], t.marcaDaguaEmpresa)))
+ c.campo("Numeração das seções", c.sel("pme-numerarSecoes", c.opts([
["", "Títulos sem número"],
["sim", "Numerar: 1. Apresentação, 2. Escopo…"]], t.numerarSecoes)))
+ "</div>";
v += '<label style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--texto-fraco)">Letra</label>'
+ '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;margin-top:6px">';
d.FONTES.forEach(function (y) {
var z = t.fonte === y.id;
v += '<div class="card" data-gacao="propmod-fonte" data-fonte="' + g(y.id) + '" style="padding:10px;cursor:pointer;'
+ (z ? "border-color:var(--acento);box-shadow:0 0 0 1px var(--acento)" : "") + '">'
+ '<div style="font-family:' + y.titulo + ';font-size:22px;font-weight:700;line-height:1.1;margin-bottom:4px">' + g(y.exemplo) + "</div>"
+ '<div style="font-family:' + y.texto + ';font-size:12px;color:var(--texto-fraco)">' + g(y.nome) + "</div>"
+ "</div>";
});
v += "</div>";
v += '<p class="muted" style="margin-top:14px;font-size:12.5px;max-width:70ch">'
+ (typeof Icones !== "undefined" ? Icones.get("lampada", 14) : "")
+ " As letras são as que já existem no computador e no celular. É de propósito: a proposta costuma "
+ "ser impressa na frente do cliente, e uma fonte baixada da internet que não carrega troca o "
+ "desenho inteiro sem avisar.</p>";
var w = "";
try { w = (typeof Empresa !== "undefined" && Empresa.logo && Empresa.logo()) || ""; } catch (y) {}
v += '<div style="margin-top:16px;border-top:1px solid var(--linha);padding-top:12px">'
+ '<label style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--texto-fraco)">Logo</label>'
+ '<div class="flex" style="gap:12px;align-items:center;margin-top:6px;flex-wrap:wrap">'
+ '<div style="min-width:150px;min-height:56px;display:flex;align-items:center;justify-content:center;border:1px solid var(--linha);border-radius:6px;padding:6px;background:#fff">'
+ (s.logo
? '<img src="' + g(s.logo) + '" alt="logo do modelo" style="max-height:44px;max-width:180px;object-fit:contain">'
: (w
? '<img src="' + g(w) + '" alt="logo da empresa" style="max-height:44px;max-width:180px;object-fit:contain">'
: '<span class="muted" style="font-size:12px">sem logo</span>'))
+ "</div>"
+ '<div style="flex:1;min-width:220px">'
+ '<button class="btn sm" data-gacao="propmod-logo">' + (typeof Icones !== "undefined" ? Icones.get("importar", 15) : "") + " Enviar um logo para este modelo</button>"
+ (s.logo ? ' <button class="btn sm ghost" data-gacao="propmod-logo-remover">Voltar a usar o do ⚙ Empresa</button>' : "")
+ (s.logo && s.logo !== w
? ' <button class="btn sm ghost" data-gacao="propmod-logo-empresa">' + (typeof Icones !== "undefined" ? Icones.get("salvar", 15) : "")
+ " Usar também em ⚙ Empresa</button>"
: "")
+ '<p class="muted" style="margin:6px 0 0;font-size:12px">'
+ (s.logo
? "Este modelo usa um <b>logo próprio</b> — o de ⚙ Empresa é ignorado aqui. Ele viaja dentro do arquivo quando você levar o modelo para outra conta."
: (w
? "Usando o logo de <b>⚙ Empresa</b>. Envie um aqui só se este modelo tiver de sair com outra marca, ou se você for mandá-lo para outra conta."
: "Nenhum logo cadastrado: a capa sai com <b>[LOGO]</b>. Envie o logo em ⚙ Empresa (vale para todos os documentos) ou aqui, só para este modelo."))
+ "</p></div></div></div>";
var x = c.lista("clientes");
v += '<div style="margin-top:14px">'
+ c.campo("Usar este modelo para", c.sel("pme-cliente",
c.optsRec(x, "nome", s.paraCliente, "— todos os clientes —")))
+ '<p class="muted" style="margin:-6px 0 0;font-size:12px">Escolhendo um cliente, este modelo passa a ser o sugerido nas propostas dele.</p></div>';
v += '<div style="margin-top:14px"><button class="btn primary" data-gacao="propmod-estilo-salvar">Salvar</button></div>';
return v;
};
b._propModPrevia = function (s) {
return '<p class="muted" style="margin:0 0 10px;max-width:74ch">'
+ "A prévia usa uma proposta de mentira, só para você ver o desenho. Os preços de verdade entram "
+ "quando a proposta real for gerada.</p>"
+ '<div class="flex" style="gap:8px;margin-bottom:12px">'
+ '<button class="btn sm primary" data-gacao="propmod-imprimir">'
+ (typeof Icones !== "undefined" ? Icones.get("imprimir", 15) : "") + " Abrir para imprimir</button>"
+ '<button class="btn sm" data-gacao="propmod-word" title="Baixar esta prévia em Word (.docx) para ver como o modelo fica no Word">'
+ (typeof Icones !== "undefined" ? Icones.get("baixar", 15) : "") + " Baixar em Word</button></div>"
+ '<div id="pm-previa" style="border:1px solid var(--linha);border-radius:6px;overflow:auto;max-height:600px;background:#8a8a8a;padding:14px">'
+ '<div class="muted" style="color:#fff">montando…</div></div>';
};
b._propModDadosDemo = function (s) {
var t = (typeof Empresa !== "undefined" && Empresa.dados) ? Empresa.dados() : {};
var u = {
empresa: (function () {
var z = {}; Object.keys(t).forEach(function (A) { z[A] = h(t[A]); });
z.nome = z.nome || "Sua Empresa"; return z;
})(),
links: { planilha: "https://exemplo.invalido/proposta.xlsx" },
cronograma: {
meses: 4, total: 22300, totaisMes: [5575, 5575, 5575, 5575], acumPct: [25, 50, 75, 100],
etapas: [
{ codigo: "1.0", nome: "Etapa de exemplo A", total: 13600, meses: [5575, 5575, 2450, 0], pcts: [41, 41, 18, 0] },
{ codigo: "2.0", nome: "Etapa de exemplo B", total: 8700, meses: [0, 0, 3125, 5575], pcts: [0, 0, 36, 64] }
]
},
logoHTML: (typeof Empresa !== "undefined" && Empresa.logoHTML) ? Empresa.logoHTML(120) : "",
cliente: "Cliente Exemplo",
data: (function () { var z = new Date(); return z.getFullYear() + "-" + ("0" + (z.getMonth() + 1)).slice(-2) + "-" + ("0" + z.getDate()).slice(-2); })(),
validade: { texto: "Esta proposta é válida por 30 dias." },
blocos: {
madeira: [
{ descricao: "Item de exemplo em madeira", unidade: "m²", qtd: 40, unitario: 250, total: 10000 },
{ descricao: "Segundo item de exemplo", unidade: "m²", qtd: 18, unitario: 200, total: 3600 }
],
mo: [{ descricao: "Mão de obra de exemplo", unidade: "m²", qtd: 58, unitario: 150, total: 8700 }],
totalMadeira: 13600, totalMO: 8700, total: 22300
},
comercial: {
condicoesPagamento: "50% na assinatura | 50% na entrega",
prazoExecucao: "30 dias úteis a partir da aprovação",
garantia: "5 anos contra defeito de fabricação e montagem"
},
imagens: {}
};
var v = false;
try {
var w = s ? d.modelo(s) : null;
v = !!(w && w.paginas.some(function (z) {
return /^(capa_classica|apresentacao|escopo_etapas|incluso|premissas|comercial|responsabilidades|bdi)$/.test(z.tipo)
|| (z.tipo === "investimento" && z.nivel) || (z.tipo === "cronograma" && (z.modo === "completo" || z.modo === "gantt"));
}));
} catch (z) { v = false; }
if (v) {
u.obraNome = "Obra de exemplo";
u.numero = "0001/26";
u.referencia = { bases: "SINAPI 09/2026 (UF de exemplo)", nBases: 1, regime: "desonerado", bdiPct: 25 };
u.bdi = (typeof Bdi !== "undefined" && Bdi.composicaoDoOrcamento)
? (function () { var z = { bdi: { modeloId: "padrao", params: Bdi.paramsDoModelo("padrao") } }; z.bdi.percentual = Bdi.calcular(z.bdi.params); var A = Bdi.composicaoDoOrcamento(z); A.formula = Bdi.FORMULA_TCU; return A; })()
: { percentual: 25, parcelas: [], formula: "" };
u.textos = {
marcaDagua: (typeof Empresa !== "undefined" && Empresa.marcaDaguaTexto) ? Empresa.marcaDaguaTexto() : u.empresa.nome,
credito: (typeof Empresa !== "undefined" && Empresa.creditoTexto) ? Empresa.creditoTexto() : "",
rodape: u.empresa.nome
};
u.comercial.incluso = "Mão de obra e materiais de exemplo\nLimpeza final da obra";
u.comercial.excluso = "Projetos e aprovações\nLigações definitivas de água e energia";
u.comercial.premissas = "Condições normais de trabalho e acesso à obra;\nFornecimento de água e energia pelo contratante.";
u.comercial.metodologia = "Execução por etapas com medição mensal e acompanhamento técnico.";
u.comercial.respContratada = "Execução dos serviços conforme escopo e normas técnicas;\nResponsável técnico com ART/RRT.";
u.comercial.respContratante = "Liberação da obra e acessos;\nAprovação de projetos e licenças.";
u.comercial.validadeProposta = "30 dias";
u.blocos = {
grupos: [
{ codigo: "1", nome: "Etapa de exemplo A", total: 13600, peso: 61, qtdItens: 2, linhas: [
{ descricao: "Item de exemplo 1", unidade: "m²", qtd: 40, unitario: 250, total: 10000 },
{ descricao: "Item de exemplo 2", unidade: "m²", qtd: 18, unitario: 200, total: 3600 }] },
{ codigo: "2", nome: "Etapa de exemplo B", total: 8700, peso: 39, qtdItens: 1, linhas: [
{ descricao: "Item de exemplo 3", unidade: "m²", qtd: 58, unitario: 150, total: 8700 }] }
],
opcionais: [], total: 22300, totalOpcional: 0, totalComOpcionais: 22300
};
u.cronograma.execucao = {
totalDias: 44, totalSemanas: 11, inicio: "01/02/2027", fim: "02/04/2027", diasUteisSemana: 5,
etapas: [
{ codigo: "1", nome: "Etapa de exemplo A", frente: "Estrutura", duracao: 26, marco: false, inicio: "01/02/2027", fim: "08/03/2027", posPct: 0, largPct: 58 },
{ codigo: "2", nome: "Etapa de exemplo B", frente: "Acabamento", duracao: 18, marco: false, inicio: "09/03/2027", fim: "02/04/2027", posPct: 58, largPct: 42 }
],
desembolso: { lista: [
{ rotulo: "fev/27", valor: 10000, pct: 45, acumPct: 45 }, { rotulo: "mar/27", valor: 10000, pct: 45, acumPct: 90 },
{ rotulo: "abr/27", valor: 2300, pct: 10, acumPct: 100 }], total: 22300 },
notaPrazos: "Prazos em dias úteis (5 dias por semana), contados a partir da liberação da obra, com os feriados nacionais descontados."
};
try {
if (w && w.paginas.some(function (z) { return z.tipo === "cronograma" && z.modo === "gantt"; })) u.cronograma.ganttHtml = b._ganttDemoSvg();
if (w && w.paginas.some(function (z) { return z.tipo === "investimento" && z.nivel === "composicoes"; })) {
var x = u.blocos.grupos[0].linhas[0], y = u.blocos.grupos[1].linhas[0];
x.codigo = "00001";
x.insumos = [
{ codigo: "00011", descricao: "Material de exemplo", unidade: "m²", categoria: "MAT", coef: 1.05, qtd: 42, unitario: 160, total: 6720 },
{ codigo: "00012", descricao: "Oficial de exemplo", unidade: "h", categoria: "MO", coef: 0.5, qtd: 20, unitario: 164, total: 3280 }];
y.codigo = "00003";
y.insumos = [{ codigo: "00031", descricao: "Ajudante de exemplo", unidade: "h", categoria: "MO", coef: 1, qtd: 58, unitario: 150, total: 8700 }];
u.blocos.temComposicoes = true;
}
} catch (z) {}
}
return u;
};
b._propModImagens = function (s, t) {
var u = d.slots(s);
var v = {};
var w = u.filter(function (y) { return !!y.ref; });
if (!w.length || typeof Fotos === "undefined") { t(v); return; }
var x = 0;
w.forEach(function (y) {
var z = function (B) {
if (B) v[String(y.numero)] = { dataURI: B };
if (++x === w.length) t(v);
};
try {
var A = Fotos.dataURI(y.ref);
if (A && A.then) A.then(z)["catch"](function () { z(""); });
else z(A || "");
} catch (B) { z(""); }
});
};
b._propModTipografia = function (s) {
var t = d.tipografia(s.tipografia);
var u = g(s.id);
function v(z, A, B) {
return '<select data-pmt="' + u + '" data-tcampo="' + z + '">'
+ B.map(function (C) {
return '<option value="' + g(C[0]) + '"' + (String(A) === String(C[0]) ? " selected" : "") + ">"
+ g(C[1]) + "</option>";
}).join("") + "</select>";
}
function w(z, A, B, C, D, E) {
return '<div class="flex" style="gap:8px;align-items:center">'
+ '<input type="range" data-pmt="' + u + '" data-tcampo="' + z + '" min="' + B + '" max="' + C
+ '" step="' + D + '" value="' + A + '" style="flex:1">'
+ '<span class="muted" style="font-size:12px;min-width:52px;text-align:right" data-tval="' + u + ":" + z + '">'
+ A + g(E) + "</span></div>";
}
var x = [["", "como o modelo desenha"]];
var y = [["", "como o modelo desenha"]];
d.ALINHAMENTOS.forEach(function (z) {
y.push([z.id, z.nome]);
if (!z.soTexto) x.push([z.id, z.nome]);
});
return '<details style="margin-top:10px">'
+ '<summary class="muted" style="cursor:pointer;font-size:12.5px">Tipografia desta página</summary>'
+ '<div class="row" style="margin-top:8px">'
+ c.campo("Alinhamento do título", v("alinhaTitulo", t.alinhaTitulo, x))
+ c.campo("Alinhamento do texto", v("alinhaTexto", t.alinhaTexto, y))
+ "</div>"
+ '<div class="row">'
+ c.campo("Tamanho do título", w("escalaTitulo", t.escalaTitulo, 60, 180, 5, "%"))
+ c.campo("Tamanho do texto", w("escalaTexto", t.escalaTexto, 70, 160, 5, "%"))
+ "</div>"
+ '<div class="row">'
+ c.campo("Espaço entre linhas", w("entrelinha", t.entrelinha, 80, 200, 5, "%"))
+ c.campo("Espaço entre letras", w("espacoLetra", t.espacoLetra, -5, 40, 1, ""))
+ "</div>"
+ '<label class="flex" style="gap:8px;align-items:center;margin-top:4px;font-size:13px">'
+ '<input type="checkbox" data-pmt="' + u + '" data-tcampo="caixaAltaTitulo"'
+ (t.caixaAltaTitulo ? " checked" : "") + "> Título em MAIÚSCULAS</label>"
+ '<p class="muted" style="font-size:11.5px;margin:6px 0 0">"Justificado" vale só para o texto: '
+ "justificar um título de duas palavras abre um vão enorme entre elas.</p>"
+ "</details>";
};
b.PROPMOD_ROTEIRO = [
{ id: "ramo", nome: "O que a sua empresa faz", obrigatorio: true, multi: false,
dica: "Ex.: carpintaria de deck e forro em madeira" },
{ id: "oQueVende", nome: "O que esta proposta costuma vender", obrigatorio: true, multi: true,
dica: "Ex.: deck de cumaru instalado, forro ripado, caibro aparente — com a instalação" },
{ id: "paraQuem", nome: "Para quem você manda a proposta", multi: false,
dica: "Ex.: arquitetos, construtoras, cliente final de alto padrão" },
{ id: "tom", nome: "Que cara o documento deve ter", multi: false, tipo: "opcoes",
opcoes: ["Sóbrio e técnico", "Marcante e visual", "Equilibrado"] },
{ id: "naoPodeFaltar", nome: "O que NÃO pode faltar no documento", multi: true,
dica: "Ex.: as fotos de obras prontas, a explicação de como escolhemos a madeira, a garantia" },
{ id: "diferenciais", nome: "Por que o cliente escolhe vocês", multi: true,
dica: "Escreva só o que é verdade — o que você escrever aqui vai para o papel" },
{ id: "quantasFotos", nome: "Quantas fotos boas você tem para usar", multi: false, tipo: "opcoes",
opcoes: ["Nenhuma por enquanto", "1 ou 2", "3 a 5", "Mais de 5"] },
{ id: "formato", nome: "Onde o cliente vai ler", multi: false, tipo: "opcoes",
opcoes: ["Impresso / PDF em A4", "No celular (vertical)"] }
];
b._propModAgente = function () {
var s = b.PROPMOD_ROTEIRO.map(function (t) {
var u = "pmr-" + t.id;
var v;
if (t.tipo === "opcoes") {
v = '<select id="' + u + '">' + t.opcoes.map(function (w) {
return '<option value="' + g(w) + '">' + g(w) + "</option>";
}).join("") + "</select>";
} else if (t.multi) {
v = '<textarea id="' + u + '" rows="3" placeholder="' + g(t.dica || "") + '"></textarea>';
} else {
v = '<input id="' + u + '" placeholder="' + g(t.dica || "") + '">';
}
return c.campo(t.nome + (t.obrigatorio ? " *" : ""), v);
}).join("");
UI.modal("Montar o modelo com a IA",
'<p class="muted" style="margin:0 0 10px">Responda o que souber. A IA monta a <b>estrutura</b> do documento — '
+ "quais páginas, em que ordem, com que textos — e depois te entrega a lista do que anexar em cada lugar.</p>"
+ '<div class="card" style="background:#fffbeb;border-color:#fde68a;color:#92400e;padding:9px;margin-bottom:10px;font-size:12.5px">'
+ "A IA <b>não inventa fato sobre a sua empresa</b>. O que você não escrever aqui aparece no documento como "
+ "<b>[preencher: …]</b>, para você completar — em vez de virar uma afirmação que ninguém fez."
+ "<br>Sem internet ou sem licença da IA, o modelo é montado <b>aqui mesmo</b>, pelas suas respostas: "
+ "você vê a estrutura e confirma antes de qualquer coisa ser criada."
+ "</div>"
+ s
+ '<p class="muted" style="font-size:12px;margin:8px 0 0">Preço, prazo e forma de pagamento não são perguntados: '
+ "eles vêm do orçamento, prontos, na hora de gerar a proposta.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Montar estrutura", classe: "primary", onClick: function () { b._propModAgenteEnviar(); } }]);
};
var n = 60000;
b._propModAgenteEnviar = function () {
var s = {}, t = [];
b.PROPMOD_ROTEIRO.forEach(function (z) {
var A = document.getElementById("pmr-" + z.id);
var B = A ? String(A.value || "").trim() : "";
if (z.obrigatorio && !B) t.push(z.nome);
if (B) s[z.id] = B;
});
if (t.length) { UI.toast("Falta responder: " + t.join(" · "), "erro"); return; }
var u;
try { u = d.montarDoRoteiro(s); }
catch (z) { UI.toast("Não consegui montar a estrutura: " + (z && z.message ? z.message : z), "erro"); return; }
var v = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041";
var w = (b._pmAgReq = (b._pmAgReq || 0) + 1);
UI.fecharModal();
UI.toast("Montando a estrutura do seu modelo…", "ok");
var x = (typeof AbortController !== "undefined") ? new AbortController() : null;
var y = setTimeout(function () { try { if (x) x.abort(); } catch (z) {} }, n);
fetch(v + "/ia/modelo-proposta", {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") },
body: JSON.stringify({ roteiro: s }),
signal: x ? x.signal : undefined
}).then(function (z) {
if (z.status === 403 || z.status === 401) return { __motivo: "a IA é do plano licenciado" };
if (!z.ok) return { __motivo: "o servidor da IA respondeu " + z.status };
return z.json()["catch"](function () { return { __motivo: "a resposta da IA não era JSON" }; });
})
.then(function (z) {
clearTimeout(y);
if (w !== b._pmAgReq) return;
if (z && z.__motivo) { b._propModAgenteConfirmar(u, "roteiro", { motivo: z.__motivo }); return; }
if (!z || !z.ok || !z.resultado) {
b._propModAgenteConfirmar(u, "roteiro", { motivo: z && z.error ? z.error : "a IA não devolveu uma estrutura" });
return;
}
var A = d.doAgente(z.resultado);
if (!A.ok) { b._propModAgenteConfirmar(u, "roteiro", { motivo: "a estrutura da IA não passou na conferência (" + A.erro + ")" }); return; }
b._propModAgenteConfirmar(A.modelo, "ia", { descartadas: A.descartadas, costurou: A.investimentoCosturado });
})
["catch"](function (z) {
clearTimeout(y);
if (w !== b._pmAgReq) return;
var A = (z && z.name === "AbortError") ? "a IA passou de " + Math.round(n / 1000) + " segundos sem responder"
: "não consegui falar com a IA" + (z && z.message ? " (" + z.message + ")" : "");
b._propModAgenteConfirmar(u, "roteiro", { motivo: A });
});
};
b._propModAgenteConfirmar = function (s, t, u) {
u = u || {};
var v = s.paginas.map(function (y, z) {
var A = d.bloco(y.tipo);
var B = h(y.titulo) || h(y.frase) || (A ? A.nome : y.tipo);
return "<li><b>" + g(B) + '</b> <span class="muted">· ' + g(A ? A.nome : y.tipo) + "</span></li>";
}).join("");
var w = (t === "ia")
? '<div class="card" style="background:#ecfdf5;border-color:#a7f3d0;color:#065f46;padding:9px;font-size:12.5px">A <b>IA</b> montou esta estrutura a partir das suas respostas.</div>'
: '<div class="card" style="background:#fffbeb;border-color:#fde68a;color:#92400e;padding:9px;font-size:12.5px">'
+ "Montei a estrutura <b>aqui no seu computador</b>, pelas suas respostas — "
+ (u.motivo ? g(u.motivo) : "a IA não respondeu") + ". "
+ "O documento sai completo do mesmo jeito; os textos ficam mais secos que os da IA, e você ajusta na aba Páginas.</div>";
var x = "";
if (u.descartadas && u.descartadas.length) {
x += '<p class="muted" style="font-size:12px;margin:8px 0 0">A IA propôs ' + u.descartadas.length
+ " página(s) que este sistema não sabe desenhar (" + g(u.descartadas.join(", ")) + "). Foram deixadas de fora.</p>";
}
if (u.costurou) {
x += '<p class="muted" style="font-size:12px;margin:6px 0 0">A página de <b>Investimento</b> foi acrescentada: é ela que leva os preços do orçamento.</p>';
}
UI.modal("Confere a estrutura antes de criar",
w
+ '<p style="margin:10px 0 4px"><b>' + g(s.nome) + "</b> · " + s.paginas.length + " páginas · "
+ (s.estilo.formato === "vertical" ? "vertical (celular)" : "A4") + "</p>"
+ '<ol style="margin:0 0 0 18px;font-size:13px;line-height:1.7">' + v + "</ol>"
+ x
+ '<p class="muted" style="font-size:12px;margin-top:10px">Nada é gravado até você criar. Depois, tudo é editável: '
+ "textos na aba <b>Páginas</b>, fotos na aba <b>Fotos</b>, cores e logo em <b>Cor e letra</b>.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar modelo", classe: "primary", onClick: function () { UI.fecharModal(); b._propModAgenteAplicar(s); } }]);
};
b._propModAgenteAplicar = function (s) {
var t = k().map(function (x) { return d.modelo(x).nome; });
var u = d.modelo(s);
u.nome = d.nomeLivre(u.nome, t);
u.id = "";
var v = d.validar(u);
if (v.length) { UI.toast(v[0], "erro"); return; }
var w = m(u);
if (!w) { UI.toast("Não consegui gravar o modelo (armazenamento cheio?).", "erro"); return; }
b._propModId = w.id;
App.render();
b._propModAnexos(w.id, []);
};
b._propModAnexos = function (s, t) {
var u = l(s); if (!u) return;
var v = d.modelo(u);
var w = d.slots(v) || [];
var x = { capa: 1, sobre: 1, encerramento: 1 };
var y = v.estilo.ornamento === "curvas";
var z = w.filter(function (D) { return !D.ref && D.desenha && !(y && x[D.paginaTipo]); });
var A = [];
v.paginas.forEach(function (D) {
Object.keys(D).forEach(function (E) {
var F = D[E];
if (typeof F !== "string") return;
var G = /\[preencher:([^\]]*)\]/g, H;
while ((H = G.exec(F))) A.push({ pagina: D.tipo, oque: String(H[1] || "").trim() });
});
});
var B = "";
z.forEach(function (D) {
B += '<li><b>Foto</b> — ' + g(D.onde || ("imagem " + D.numero)) + "</li>";
});
A.forEach(function (D) {
B += "<li><b>Texto</b> — " + g(D.oque || "completar") + ' <span class="muted">(página ' + g(D.pagina) + ")</span></li>";
});
(t || []).forEach(function (D) {
var E = String((D && D.oque) || "").trim();
if (!E) return;
if (/foto|imagem|logo/i.test(E) || A.length) return;
B += "<li>" + g(E) + (D.onde ? ' <span class="muted">(' + g(D.onde) + ")</span>" : "") + "</li>";
});
var C = false;
try { C = !!(typeof Empresa !== "undefined" && Empresa.logo && Empresa.logo()); } catch (D) {}
if (!C) B += '<li><b>Logo da empresa</b> — em ⚙ Empresa; sem ele a capa sai com [LOGO]</li>';
UI.modal("Estrutura pronta — agora anexe cada coisa",
'<p>O modelo <b>' + g(v.nome) + "</b> foi criado com <b>" + v.paginas.length + "</b> páginas.</p>"
+ (B
? '<p class="muted" style="margin:8px 0 4px">Falta isto para ele ficar completo:</p>'
+ '<ul style="margin:0 0 0 18px;font-size:13px;line-height:1.7">' + B + "</ul>"
: '<p class="muted">Não falta nada: todas as fotos já estão no lugar e nenhum texto ficou pendente.</p>')
+ '<p class="muted" style="font-size:12.5px;margin-top:10px">As fotos ficam na aba <b>Fotos</b> do modelo; '
+ "os textos, na aba <b>Páginas</b>. A <b>Prévia</b> mostra como está ficando.</p>",
[{ texto: "Ver o modelo", classe: "primary", onClick: function () { UI.fecharModal(); b._propModAbrir(s); } }]);
};
var o = 90000;
b._propModIA = function () {
var s = l(this._propModId); if (!s) { UI.toast("Abra um modelo primeiro.", "erro"); return; }
var t = d.modelo(s);
UI.modal("Ajustar “" + g(t.nome) + "” com a IA",
'<p class="muted" style="margin:0 0 10px">Escreva o que você quer diferente neste modelo. A IA cria um <b>modelo novo</b> '
+ "a partir dele — este continua como está.</p>"
+ c.campo("O que mudar", '<textarea id="pm-ia-pedido" rows="5" placeholder="Ex.: tire a frase sobre a base de preços SINAPI; mostre o cronograma resumido; '
+ 'no resumo financeiro mostre só o total de cada etapa; mude as cores para verde escuro; acrescente uma página de garantias com o texto…"></textarea>')
+ '<div class="card" style="background:#fffbeb;border-color:#fde68a;color:#92400e;padding:9px;margin-top:4px;font-size:12.5px">'
+ "A IA <b>não inventa fato sobre a sua empresa</b> nem escreve preço, prazo ou pagamento — isso vem do orçamento na hora de gerar. "
+ "Antes de gravar, você vê a lista exata do que mudou.</div>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Pedir à IA", classe: "primary", onClick: function () { b._propModIAEnviar(); } }]);
setTimeout(function () { var u = document.getElementById("pm-ia-pedido"); if (u) u.focus(); }, 50);
};
b._propModIAEnviar = function () {
var s = l(this._propModId); if (!s) return;
var t = d.modelo(s);
var u = h(c.v("pm-ia-pedido"));
if (u.length < 5) { UI.toast("Escreva o que você quer mudar no modelo.", "erro"); return; }
if (u.length > 1500) { UI.toast("O pedido ficou longo demais (" + u.length + " caracteres; o máximo é 1500). Divida em dois.", "erro"); return; }
var v = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041";
var w = (b._pmIaReq = (b._pmIaReq || 0) + 1);
var x = this._propModId;
UI.fecharModal();
UI.toast("Pedindo o ajuste à IA… isso leva até um minuto.", "ok");
var y = (typeof AbortController !== "undefined") ? new AbortController() : null;
var z = setTimeout(function () { try { if (y) y.abort(); } catch (C) {} }, o);
var A = { pedido: u, modelo: d.paraIA(t), catalogo: d.catalogoParaIA() };
function B(C) {
UI.modal("A IA não ajustou o modelo",
"<p>" + g(C) + "</p>"
+ '<p class="muted" style="font-size:12.5px">O modelo não mudou. Você pode fazer o ajuste à mão: textos e opções na aba <b>Páginas</b>, '
+ "cores e letra em <b>Cor e letra</b>.</p>",
[{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
}
fetch(v + "/ia/modelo-proposta/ajustar", {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") },
body: JSON.stringify(A),
signal: y ? y.signal : undefined
}).then(function (C) {
if (C.status === 404) return { __motivo: "o servidor da IA ainda não tem o ajuste de modelo — peça a atualização do servidor da RA" };
if (C.status === 403 || C.status === 401) return { __motivo: "o ajuste pela IA é do plano licenciado — ative a licença do OrçaPRO" };
if (C.status === 429) return C.json().then(function (D) {
return { __motivo: (D && D.error) ? D.error : "limite de pedidos à IA atingido — tente mais tarde" };
})["catch"](function () { return { __motivo: "limite de pedidos à IA atingido — tente mais tarde" }; });
if (C.status === 413) return { __motivo: "o modelo ficou grande demais para o servidor de IA — tire páginas ou textos longos e tente de novo" };
if (!C.ok) return C.json().then(function (D) {
return { __motivo: (D && D.error) ? D.error : ("o servidor da IA respondeu " + C.status) };
})["catch"](function () { return { __motivo: "o servidor da IA respondeu " + C.status }; });
return C.json()["catch"](function () { return { __motivo: "a resposta da IA não era JSON" }; });
})
.then(function (C) {
clearTimeout(z);
if (w !== b._pmIaReq) return;
if (C && C.__motivo) { B(C.__motivo); return; }
if (!C || !C.ok || !C.resultado) { B(C && C.error ? C.error : "a IA não devolveu um modelo"); return; }
var D = d.ajustadoPelaIA(t, C.resultado);
if (!D.ok) { B("a resposta da IA não passou na conferência: " + D.erro); return; }
b._propModIAConfirmar(x, t, D, C.resultado, u);
})
["catch"](function (C) {
clearTimeout(z);
if (w !== b._pmIaReq) return;
B((C && C.name === "AbortError") ? "a IA passou de " + Math.round(o / 1000) + " segundos sem responder"
: "não consegui falar com o servidor da IA" + (C && C.message ? " (" + C.message + ")" : ""));
});
};
b._propModIAConfirmar = function (s, t, u, v, w) {
var x = u.modelo;
var y = u.mudancas || [];
var z = Array.isArray(v.resumo) ? v.resumo.filter(function (C) { return typeof C === "string" && C.trim(); }).slice(0, 12) : [];
var A = Array.isArray(v.perguntas) ? v.perguntas.filter(function (C) { return typeof C === "string" && C.trim(); }).slice(0, 3) : [];
var B = '<p class="muted" style="margin:0 0 8px;font-size:12.5px">Seu pedido: <i>' + g(w.length > 160 ? w.slice(0, 157) + "…" : w) + "</i></p>";
if (!y.length) {
B += '<div class="card" style="background:#fffbeb;border-color:#fde68a;color:#92400e;padding:9px;font-size:12.5px">'
+ "A IA respondeu, mas <b>nada mudou</b> em relação ao modelo atual. Reformule o pedido com o nome da página e o que trocar.</div>";
} else {
B += '<p style="margin:0 0 4px"><b>' + y.length + (y.length === 1 ? " mudança" : " mudanças") + "</b> em relação a “" + g(t.nome) + "”:</p>"
+ '<ul style="margin:0 0 0 18px;font-size:13px;line-height:1.6;max-height:260px;overflow:auto">'
+ y.map(function (C) { return "<li>" + g(C) + "</li>"; }).join("") + "</ul>";
}
if (u.descartadas && u.descartadas.length) {
B += '<p class="muted" style="font-size:12px;margin:8px 0 0">A IA propôs ' + u.descartadas.length + " página(s) que este sistema não sabe desenhar ("
+ g(u.descartadas.join(", ")) + "). Foram deixadas de fora.</p>";
}
if (u.investimentoCosturado) {
B += '<p class="muted" style="font-size:12px;margin:6px 0 0">A página de <b>Investimento</b> foi mantida: é ela que leva os preços do orçamento.</p>';
}
if (z.length) {
B += '<details style="margin-top:8px"><summary class="muted" style="cursor:pointer;font-size:12.5px">O que a IA disse que fez</summary>'
+ '<ul style="margin:4px 0 0 18px;font-size:12.5px">' + z.map(function (C) { return "<li>" + g(C) + "</li>"; }).join("") + "</ul></details>";
}
if (A.length) {
B += '<div class="card" style="background:#eff6ff;border-color:#bfdbfe;color:#1e3a8a;padding:9px;margin-top:8px;font-size:12.5px"><b>A IA ficou em dúvida:</b><ul style="margin:4px 0 0 18px">'
+ A.map(function (C) { return "<li>" + g(C) + "</li>"; }).join("") + "</ul>Você pode criar assim mesmo e ajustar na aba Páginas, ou pedir de novo com a resposta.</div>";
}
B += c.campo("Nome do modelo novo", '<input id="pm-ia-nome" value="' + g(x.nome === t.nome ? t.nome + " (ajustado)" : x.nome) + '">')
+ '<p class="muted" style="font-size:12px;margin:-4px 0 0">O modelo “' + g(t.nome) + "” continua como está. Fotos, logo e tipografia vêm junto para o novo.</p>";
UI.modal("Confira o que a IA mudou",
B,
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Pedir de novo", classe: "ghost", onClick: function () { UI.fecharModal(); b._propModId = s; b._propModIA(); } },
{ texto: y.length ? "Criar modelo novo" : "Criar assim mesmo", classe: "primary", onClick: function () {
var C = h(c.v("pm-ia-nome"));
UI.fecharModal();
b._propModIAAplicar(x, C);
} }]);
};
b._propModIAAplicar = function (s, t) {
var u = k().map(function (y) { return d.modelo(y).nome; });
var v = d.modelo(s);
v.nome = d.nomeLivre(t || v.nome, u);
v.id = ""; v.padrao = false; v.base = "";
var w = d.validar(v);
if (w.length) { UI.toast(w[0], "erro"); return; }
var x = m(v);
if (!x) { UI.toast("Não consegui gravar o modelo (armazenamento cheio?).", "erro"); return; }
b._propModId = x.id;
b._propModAba = "previa";
App.render();
setTimeout(function () { b._propModAbrir(x.id); }, 60);
UI.toast("Modelo “" + v.nome + "” criado pela IA. Confira a prévia.", "ok");
};
var p = 900;
var q = 260 * 1024;
b._propModLogoEnviar = function () {
var s = b._propModId;
if (!l(s)) { UI.toast("Abra um modelo primeiro.", "erro"); return; }
var t = document.createElement("input");
t.type = "file";
t.accept = "image/png,image/jpeg,image/webp,image/svg+xml";
t.onchange = function () {
var u = t.files && t.files[0]; if (!u) return;
var v = new FileReader();
v.onerror = function () { UI.toast("Não consegui ler a imagem.", "erro"); };
v.onload = function () { b._propModLogoAplicar(s, String(v.result)); };
v.readAsDataURL(u);
};
t.click();
};
b._propModLogoAplicar = function (s, t) {
var u = new Image();
u.onerror = function () { UI.toast("Este arquivo não abriu como imagem.", "erro"); };
u.onload = function () {
var v = u.naturalWidth || u.width || p;
var w = u.naturalHeight || u.height || Math.round(p / 3);
function x(A) {
var B = Math.min(1, A / v);
var C = document.createElement("canvas");
C.width = Math.max(1, Math.round(v * B));
C.height = Math.max(1, Math.round(w * B));
var D = C.getContext("2d");
D.drawImage(u, 0, 0, C.width, C.height);
return C.toDataURL("image/png");
}
var y = "";
try { y = x(p); } catch (A) { UI.toast("Não consegui converter a imagem: " + (A.message || A), "erro"); return; }
if (y.length > q) { try { y = x(500); } catch (A) {} }
if (!d.logoValido(y)) { UI.toast("A conversão do logo falhou neste navegador.", "erro"); return; }
if (y.length > q) {
UI.toast("Este logo ficou grande demais (" + Math.round(y.length / 1024) + " KB) mesmo reduzido. "
+ "Use uma imagem com menos detalhe ou fundo transparente.", "erro");
return;
}
var z = l(s); if (!z) return;
z.logo = y;
if (!m(z)) { UI.toast("Não consegui gravar (armazenamento cheio?).", "erro"); return; }
b._propModRender();
UI.toast("Logo deste modelo atualizado (" + Math.round(y.length / 1024) + " KB).", "ok");
};
u.src = t;
};
var r = 2400;
b._propModCortar = function (s) {
var t = l(this._propModId); if (!t) return;
var u = d.modelo(t);
var v = (d.slots(u) || []).filter(function (y) { return String(y.numero) === String(s); })[0];
if (!v) { UI.toast("Slot não encontrado.", "erro"); return; }
var w = v.original || v.ref;
if (!w) { UI.toast("Escolha uma imagem para este lugar antes de cortar.", "erro"); return; }
if (typeof Fotos === "undefined") { UI.toast("O guardador de fotos não carregou.", "erro"); return; }
var x = Number(v.proporcao) || 1;
UI.toast("Abrindo a imagem…", "ok");
Promise.resolve(Fotos.dataURI(w)).then(function (y) {
if (!y) { UI.toast("Não consegui ler a imagem original.", "erro"); return; }
b._propModCorteAbrir(s, y, x, v.onde);
})["catch"](function () { UI.toast("Não consegui ler a imagem original.", "erro"); });
};
b._propModCorteAbrir = function (s, t, u, v) {
var w = 520;
var x = Math.round(w / u);
if (x > 420) { x = 420; w = Math.round(x * u); }
UI.modal("Cortar a imagem — " + g(v || ""),
'<p class="muted" style="margin:0 0 8px">Arraste a foto para escolher o que aparece, e use o controle para aproximar. '
+ "<b>O que estiver dentro da moldura é o que sai no documento.</b></p>"
+ '<div id="pmc-palco" style="position:relative;width:' + w + "px;height:" + x + "px;margin:0 auto;"
+ 'overflow:hidden;background:#111;border-radius:6px;cursor:grab;touch-action:none">'
+ '<img id="pmc-img" src="' + g(t) + '" style="position:absolute;transform-origin:0 0;user-select:none;pointer-events:none">'
+ "</div>"
+ '<div class="flex" style="gap:10px;align-items:center;margin-top:10px">'
+ '<span class="muted" style="font-size:12px">Aproximar</span>'
+ '<input type="range" id="pmc-zoom" min="100" max="400" step="1" value="100" style="flex:1">'
+ '<button class="btn sm ghost" id="pmc-centro">Centralizar</button></div>'
+ '<p class="muted" style="font-size:12px;margin:8px 0 0">A imagem original fica guardada: você pode cortar de novo quando quiser, '
+ "sem perder qualidade.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Cortar e usar", classe: "primary", onClick: function () { b._propModCorteAplicar(s); } }]);
var y = document.getElementById("pmc-palco");
var z = document.getElementById("pmc-img");
var A = document.getElementById("pmc-zoom");
var B = b._pmCorte = { x: 0, y: 0, z: 1, base: 1, natW: 0, natH: 0, palcoW: w, palcoH: x, numero: s };
function C() {
var J = B.natW * B.base * B.z, K = B.natH * B.base * B.z;
if (B.x > 0) B.x = 0;
if (B.y > 0) B.y = 0;
if (B.x < B.palcoW - J) B.x = B.palcoW - J;
if (B.y < B.palcoH - K) B.y = B.palcoH - K;
}
function D() {
C();
z.style.transform = "translate(" + B.x + "px," + B.y + "px) scale(" + (B.base * B.z) + ")";
}
function E() {
var J = B.natW * B.base * B.z, K = B.natH * B.base * B.z;
B.x = (B.palcoW - J) / 2; B.y = (B.palcoH - K) / 2;
D();
}
z.onload = function () {
B.natW = z.naturalWidth; B.natH = z.naturalHeight;
B.base = Math.max(B.palcoW / B.natW, B.palcoH / B.natH);
z.style.width = B.natW + "px"; z.style.height = B.natH + "px";
E();
};
if (z.complete && z.naturalWidth) z.onload();
var F = false, G = 0, H = 0;
y.addEventListener("pointerdown", function (J) {
F = true; G = J.clientX; H = J.clientY;
y.style.cursor = "grabbing";
try { y.setPointerCapture(J.pointerId); } catch (K) {}
});
y.addEventListener("pointermove", function (J) {
if (!F) return;
B.x += J.clientX - G; B.y += J.clientY - H;
G = J.clientX; H = J.clientY;
D();
});
function I() { F = false; y.style.cursor = "grab"; }
y.addEventListener("pointerup", I);
y.addEventListener("pointercancel", I);
A.addEventListener("input", function () {
var J = B.z;
B.z = Number(A.value) / 100;
var K = B.palcoW / 2, L = B.palcoH / 2;
B.x = K - (K - B.x) * (B.z / J);
B.y = L - (L - B.y) * (B.z / J);
D();
});
document.getElementById("pmc-centro").onclick = function () { E(); };
};
b._propModCorteAplicar = function (s) {
var t = b._pmCorte;
var u = document.getElementById("pmc-img");
if (!t || !u || !t.natW) { UI.toast("A imagem ainda não carregou.", "erro"); return; }
var v = t.base * t.z;
var w = -t.x / v, x = -t.y / v;
var y = t.palcoW / v, z = t.palcoH / v;
w = Math.max(0, Math.min(t.natW - 1, w));
x = Math.max(0, Math.min(t.natH - 1, x));
y = Math.max(1, Math.min(t.natW - w, y));
z = Math.max(1, Math.min(t.natH - x, z));
var A = y / z;
var B = y, C = z;
if (Math.max(B, C) > r) {
if (B >= C) { B = r; C = Math.round(r / A); }
else { C = r; B = Math.round(r * A); }
}
var D = document.createElement("canvas");
D.width = Math.max(1, Math.round(B)); D.height = Math.max(1, Math.round(C));
var E = D.getContext("2d");
E.imageSmoothingQuality = "high";
E.drawImage(u, w, x, y, z, 0, 0, D.width, D.height);
var F;
try { F = D.toDataURL("image/jpeg", 0.92); }
catch (I) { UI.toast("Não consegui cortar esta imagem.", "erro"); return; }
var G = b, H = G._propModId;
UI.fecharModal();
UI.toast("Guardando o corte…", "ok");
Fotos.guardar(F, "Modelo de proposta (cortada)", { larguraMax: r, qualidade: 0.92 })
.then(function (I) {
var J = l(H); if (!J) return;
var K = d.modelo(J);
var L = J.imagensOrig || {};
if (!L[String(s)]) L[String(s)] = K.imagens[String(s)] || null;
var M = J.imagens || {};
M[String(s)] = I;
J.imagens = M; J.imagensOrig = L;
if (!m(J)) { UI.toast("Não consegui gravar (armazenamento cheio?).", "erro"); return; }
G._propModRender();
UI.toast("Imagem " + s + " cortada.", "ok");
})["catch"](function () { UI.toast("Não consegui guardar a imagem cortada.", "erro"); });
};
b._propModCorteDesfazer = function (s) {
var t = l(this._propModId); if (!t) return;
var u = (t.imagensOrig || {})[String(s)];
if (!u) { UI.toast("Esta imagem não foi cortada.", "erro"); return; }
var v = t.imagens || {};
v[String(s)] = u;
var w = t.imagensOrig || {};
delete w[String(s)];
t.imagens = v; t.imagensOrig = w;
if (!m(t)) { UI.toast("Não consegui gravar.", "erro"); return; }
this._propModRender();
UI.toast("Imagem " + s + " voltou ao original.", "ok");
};
b._propModFormas = function (s) {
var t = d.formasDoBloco(s.tipo);
if (!t.regua && !t.marcador) return "";
var u = d.formas(s.formas);
var v = g(s.id);
function w(y, z, A) {
return '<select data-pmf="' + v + '" data-fcampo="' + y + '">'
+ A.map(function (B) {
return '<option value="' + g(B.id) + '"' + (B.id === z ? " selected" : "") + ">"
+ g(B.nome) + "</option>";
}).join("") + "</select>";
}
var x = "";
if (t.regua) {
x += '<div class="row" style="margin-top:8px">'
+ c.campo("Linha sob o título", w("regua", u.regua, d.REGUAS))
+ c.campo("Largura da linha", w("reguaLargura", u.reguaLargura, d.LARGURAS_REGUA))
+ "</div>"
+ '<div class="row">'
+ c.campo("Cor da linha", w("reguaCor", u.reguaCor, d.CORES_ELEMENTO))
+ (t.marcador ? c.campo("Marcador dos itens da lista", w("marcador", u.marcador, d.MARCADORES)) : "")
+ "</div>";
} else if (t.marcador) {
x += '<div class="row" style="margin-top:8px">'
+ c.campo("Marcador dos itens da lista", w("marcador", u.marcador, d.MARCADORES))
+ "</div>";
}
if (t.marcador) {
x += '<p class="muted" style="font-size:11.5px;margin:6px 0 0">O marcador vale para a lista do escopo. '
+ "Numa proposta, <b>✓</b> diz que aquilo está incluído — a bolinha não diz nada.</p>";
}
return '<details style="margin-top:6px">'
+ '<summary class="muted" style="cursor:pointer;font-size:12.5px">'
+ (t.marcador ? "Linhas e símbolos desta página" : "Linha do título desta página")
+ "</summary>" + x + "</details>";
};
b._propModWire = function () {
var s = this;
var t = document.getElementById("propmod-editor"); if (!t) return;
var u = l(this._propModId); if (!u) return;
var v = d.modelo(u);
var w = t.querySelectorAll("[data-pmt]");
for (var x = 0; x < w.length; x++) {
(function (D) {
var E = (D.type === "range") ? "input" : "change";
D.addEventListener(E, function () {
var F = D.getAttribute("data-pmt"), G = D.getAttribute("data-tcampo");
var H = (D.type === "checkbox") ? D.checked
: (D.type === "range" ? Number(D.value) : D.value);
var I = t.querySelector('[data-tval="' + F + ":" + G + '"]');
if (I) I.textContent = H + (G === "espacoLetra" ? "" : "%");
var J = l(s._propModId); if (!J) return;
var K = d.modelo(J);
K.paginas.forEach(function (L) {
if (L.id !== F) return;
L.tipografia = L.tipografia || {};
L.tipografia[G] = H;
});
J.paginas = K.paginas;
if (!m(J)) { UI.toast("Não consegui gravar.", "erro"); return; }
if (s._propModAba === "previa") s._propModRender();
});
})(w[x]);
}
var y = t.querySelectorAll("[data-pmf]");
for (var z = 0; z < y.length; z++) {
(function (D) {
D.addEventListener("change", function () {
var E = D.getAttribute("data-pmf"), F = D.getAttribute("data-fcampo");
var G = l(s._propModId); if (!G) return;
var H = d.modelo(G);
H.paginas.forEach(function (I) {
if (I.id !== E) return;
I.formas = I.formas || {};
I.formas[F] = D.value;
});
G.paginas = H.paginas;
if (!m(G)) { UI.toast("Não consegui gravar.", "erro"); return; }
if (s._propModAba === "previa") s._propModRender();
});
})(y[z]);
}
var A = t.querySelectorAll("[data-pmc]");
for (var B = 0; B < A.length; B++) {
(function (D) {
var E = (D.type === "checkbox" || D.tagName === "SELECT") ? "change" : "blur";
D.addEventListener(E, function () {
var F = D.getAttribute("data-pmc"), G = D.getAttribute("data-campo");
var H = l(s._propModId); if (!H) return;
var I = d.modelo(H);
I.paginas.forEach(function (J) {
if (J.id !== F) return;
J[G] = (D.type === "checkbox") ? !!D.checked : D.value;
});
H.paginas = I.paginas;
m(H);
});
})(A[B]);
}
if (this._propModAba === "fotos") {
this._propModImagens(v, function (D) {
var E = t.querySelectorAll(".pm-thumb");
for (var F = 0; F < E.length; F++) {
var G = E[F].getAttribute("data-slot");
var H = D[G];
if (H && H.dataURI) {
E[F].innerHTML = '<img src="' + g(H.dataURI) + '" style="width:100%;height:100%;object-fit:cover" alt="">';
} else if (E[F].textContent.indexOf("carregando") > -1) {
E[F].innerHTML = '<span class="muted" style="font-size:11px">foto não encontrada neste aparelho</span>';
}
}
});
}
if (this._propModAba === "previa") {
var C = document.getElementById("pm-previa");
this._propModImagens(v, function (D) {
var E = s._propModDadosDemo(v);
E.imagens = D;
if (!C) return;
C.innerHTML = "<style>" + d.css() + '</style><div style="transform:scale(.52);transform-origin:top left;width:192%">'
+ d.html(v, E) + "</div>";
});
}
};
b._ganttParaPng = function (s, t) {
var u = /<div class="tp-gantt">([\s\S]*?)<\/div>/g, v = [], w;
while ((w = u.exec(s))) v.push(w[1]);
if (!v.length || typeof document === "undefined" || typeof Image === "undefined") { t(s); return; }
var x = {}, y = v.length, z = false;
function A() {
if (z) return;
z = true;
t(s.replace(/<div class="tp-gantt">([\s\S]*?)<\/div>/g, function (C, D) {
return x[D] ? '<div class="tp-gantt"><img src="' + x[D] + '" alt="Cronograma" style="width:100%"></div>' : C;
}));
}
function B(C) {
try {
var D = C.replace(/&nbsp;/g, "&#160;").replace(/font-family:inherit/g, "font-family:Arial,Helvetica,sans-serif");
if (!/xmlns=/.test(D.slice(0, 300))) D = D.replace(/^\s*<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
var E = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(D), F = E ? parseFloat(E[1]) : 1000, G = E ? parseFloat(E[2]) : 300;
var H = new Image();
H.onload = function () {
try {
var I = 2, J = document.createElement("canvas");
J.width = Math.round(F * I); J.height = Math.round(G * I);
var K = J.getContext("2d");
K.fillStyle = "#fff"; K.fillRect(0, 0, J.width, J.height);
K.drawImage(H, 0, 0, J.width, J.height);
x[C] = J.toDataURL("image/png");
} catch (L) {}
if (--y === 0) A();
};
H.onerror = function () { if (--y === 0) A(); };
H.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(D);
} catch (I) { if (--y === 0) A(); }
}
v.forEach(B);
setTimeout(A, 4000);
};
b._ganttDemoSvg = function () {
var s = '<svg class="gantt gantt-exec" viewBox="0 0 1000 190" style="width:100%;display:block;background:#fff;font-family:inherit">';
var t = ["fev/27", "mar/27", "abr/27", "mai/27"], u = 250, v = (1000 - u) / 4;
s += '<line x1="' + u + '" y1="0" x2="' + u + '" y2="190" stroke="#cbd5e1"/>';
t.forEach(function (x, y) {
var z = u + y * v;
s += '<line x1="' + z + '" y1="0" x2="' + z + '" y2="190" stroke="#cbd5e1"/><text x="' + (z + 6) + '" y="14" font-size="11" fill="#334155">' + x + "</text>";
for (var A = 1; A < 4; A++) s += '<line x1="' + (z + A * v / 4) + '" y1="30" x2="' + (z + A * v / 4) + '" y2="190" stroke="#eef2f7"/>';
});
var w = [["1 Etapa de exemplo A", 0, 2.2, true], ["1.1 Serviço de exemplo", 0, 1.2, false], ["1.2 Outro serviço", 1.1, 1.1, false], ["2 Etapa de exemplo B", 2.1, 1.8, true], ["2.1 Serviço de exemplo", 2.1, 1.8, false]];
w.forEach(function (x, y) {
var z = 34 + y * 30, A = u + x[1] * v, B = x[2] * v;
s += '<text x="8" y="' + (z + 14) + '" font-size="11" fill="#0f172a"' + (x[3] ? ' font-weight="600"' : "") + ">" + x[0] + "</text>";
s += x[3] ? '<rect x="' + A + '" y="' + (z + 8) + '" width="' + B + '" height="5" fill="#0f172a"/>'
: '<rect x="' + A + '" y="' + (z + 4) + '" width="' + B + '" height="14" rx="3" fill="#2563eb" opacity=".85"/>';
s += '<text x="' + (A + B + 4) + '" y="' + (z + 15) + '" font-size="10" fill="#475569">' + Math.round(x[2] * 22) + "d</text>";
});
return s + "</svg>";
};
b.docxBaixar = function (s, t) {
if (typeof Docx === "undefined") { UI.toast("A saída em Word não está disponível nesta versão.", "erro"); return false; }
t = t || {};
if (!t.criador) { try { t.criador = (typeof Empresa !== "undefined" && Empresa.excelCreator) ? Empresa.excelCreator() : ""; } catch (v) { t.criador = ""; } }
if (!t.data) { try { t.data = Util.agoraISO(); } catch (v) {} }
if (!t.aplicativo) t.aplicativo = (typeof CONFIG !== "undefined" && CONFIG.marca && CONFIG.marca.nome) || "OrçaPRO";
var u;
try { u = Docx.deHtml(s, t); }
catch (v) { UI.toast("Não consegui montar o Word: " + (v && v.message ? v.message : v), "erro"); return false; }
Util.baixar(Docx.nomeArquivo(t.titulo || "Proposta"), u.bytes, Docx.MIME);
UI.toast("Word baixado: " + Docx.nomeArquivo(t.titulo || "Proposta") + (u.avisos && u.avisos.length ? " — " + u.avisos[0] : "") + ".", "ok");
return true;
};
b.propModOpcoesDocx = function (s, t) {
var u = d.fonte(s.estilo.fonte);
return {
titulo: h(t && t.tituloDoc) || ("Proposta — " + s.nome),
corTitulo: s.estilo.corTitulo, corTexto: s.estilo.corTexto,
corDestaque: s.estilo.corDestaque2 || s.estilo.corDestaque, corFundoEscuro: s.estilo.corFundoEscuro,
fonteTitulo: u.titulo, fonteTexto: u.texto, formato: s.estilo.formato
};
};
b.propModImprimir = function (s, t, u, v) {
var w = d.modelo(s);
var x = d.validar(w);
if (x.length) { UI.toast(x[0], "erro"); return false; }
var y = d.html(w, t);
var z = (typeof u === "function") ? u(y) : d.auditar(y, []);
if (z && z.length) {
var A = z[0];
var B = (typeof A === "string") ? A
: (A.tipo === "palavra" ? 'a expressão "' + A.achado + '"' : (A.achado + " — " + (A.motivo || "")));
UI.modal("Proposta bloqueada",
"<p>O documento levaria informação que o cliente não pode ver:</p>"
+ '<ul style="margin:0 0 0 18px"><li>' + g(B) + "</li>"
+ (z.length > 1 ? "<li>e mais " + (z.length - 1) + "</li>" : "")
+ '</ul><p class="muted">Nada foi aberto. Avise o suporte.</p>',
[{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return false;
}
if (v && v.word) {
var C = b.propModOpcoesDocx(w, t);
b._ganttParaPng(y, function (J) { b.docxBaixar(J, C); });
return true;
}
var D = window.open("", "_blank");
if (!D) { UI.toast("O navegador bloqueou a janela. Libere a abertura de janelas para este endereço.", "erro"); return false; }
var E = "", F = "";
try { E = new URL("css/fontes.css", location.href).href; } catch (J) { E = "css/fontes.css"; }
try { F = new URL("css/fontes-proposta.css", location.href).href; } catch (J) { F = "css/fontes-proposta.css"; }
D.document.write('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">'
+ "<title>" + g(h(t && t.tituloDoc) || "Proposta") + "</title>"
+ '<link rel="stylesheet" href="' + E + '">'
+ '<link rel="stylesheet" href="' + F + '">'
+ "<style>body{margin:0}" + d.css(w.estilo.formato) + "</style></head><body>" + y + "</body></html>");
D.document.close();
var G = function () { try { D.focus(); D.print(); } catch (J) {} };
var H = false;
var I = function () { if (H) return; H = true; G(); };
try {
if (D.document.fonts && D.document.fonts.ready && D.document.fonts.ready.then) {
D.document.fonts.ready.then(function () { setTimeout(I, 120); });
}
} catch (J) {}
setTimeout(I, 1200);
return true;
};
b.registrarAcoes("propmodelos", {
"propmod-exportar": function () {
var s = b;
var t = l(s._propModId);
if (!t) { UI.toast("Abra um modelo primeiro.", "erro"); return; }
var u = d.modelo(t);
var v = d.validar(u);
if (v.length) { UI.toast(v[0], "erro"); return; }
UI.toast("Preparando o arquivo…", "ok");
s._propModImagens(u, function (w) {
var x = {};
Object.keys(w || {}).forEach(function (H) {
if (w[H] && w[H].dataURI) x[H] = w[H].dataURI;
});
var y = d.paraArquivo(u, x);
y.exportadoEm = Util.agoraISO();
var z = d.slots(u) || [];
var A = z.filter(function (H) { return !!H.ref; }).length;
var B = Object.keys(y.imagens).length;
var C = JSON.stringify(y, null, 2);
var D = new Blob([C], { type: "application/json" });
var E = URL.createObjectURL(D);
var F = document.createElement("a");
F.href = E;
F.download = "modelo-de-proposta-" + String(u.nome).replace(/[^\w\-]+/g, "-").toLowerCase() + ".json";
document.body.appendChild(F); F.click(); document.body.removeChild(F);
setTimeout(function () { URL.revokeObjectURL(E); }, 1500);
var G = Math.round(C.length / 1024);
if (B < A) {
UI.toast("Arquivo salvo (" + G + " KB), mas " + (A - B) + " de " + A
+ " foto(s) não pôde(ram) ser lida(s) — elas vão faltar na outra conta.", "aviso");
} else {
UI.toast("Modelo salvo em arquivo (" + G + " KB, " + B + " foto(s) dentro).", "ok");
}
});
},
"propmod-logo": function () { b._propModLogoEnviar(); },
"propmod-logo-empresa": function () {
var s = l(b._propModId); if (!s) return;
var t = d.modelo(s).logo;
if (!t) { UI.toast("Este modelo não tem logo próprio.", "erro"); return; }
if (typeof Empresa === "undefined" || !Empresa.salvarLogo) { UI.toast("Não consegui abrir os dados da empresa.", "erro"); return; }
var u = "";
try { u = Empresa.logo() || ""; } catch (w) {}
if (u === t) { UI.toast("O ⚙ Empresa já usa este mesmo logo.", "ok"); return; }
function v() {
try { Empresa.salvarLogo(t); } catch (w) { UI.toast("Não consegui gravar: " + (w.message || w), "erro"); return; }
b._propModRender();
UI.toast("Logo copiado para ⚙ Empresa — agora vale também no laudo, nos relatórios e na proposta padrão.", "ok");
}
if (!u) { v(); return; }
UI.modal("Trocar o logo da empresa?",
'<p>O ⚙ Empresa já tem um logo, e ele aparece em <b>todos</b> os documentos da conta '
+ "(laudo, relatórios, Excel e a proposta padrão).</p>"
+ '<div class="flex" style="gap:14px;align-items:center;margin:10px 0">'
+ '<div style="text-align:center"><div class="muted" style="font-size:11px;margin-bottom:4px">HOJE</div>'
+ '<img src="' + g(u) + '" style="max-height:52px;max-width:150px;object-fit:contain;border:1px solid var(--linha);border-radius:6px;padding:4px;background:#fff"></div>'
+ '<div style="font-size:20px;color:var(--texto-fraco)">→</div>'
+ '<div style="text-align:center"><div class="muted" style="font-size:11px;margin-bottom:4px">DESTE MODELO</div>'
+ '<img src="' + g(t) + '" style="max-height:52px;max-width:150px;object-fit:contain;border:1px solid var(--linha);border-radius:6px;padding:4px;background:#fff"></div>'
+ "</div>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Trocar", classe: "primary", onClick: function () { UI.fecharModal(); v(); } }]);
},
"propmod-logo-remover": function () {
var s = l(b._propModId); if (!s) return;
delete s.logo;
if (!m(s)) { UI.toast("Não consegui gravar.", "erro"); return; }
b._propModRender();
UI.toast("Este modelo voltou a usar o logo de ⚙ Empresa.", "ok");
},
"propmod-cortar": function (s) { b._propModCortar(s.n); },
"propmod-corte-desfazer": function (s) { b._propModCorteDesfazer(s.n); },
"propmod-agente": function () { b._propModAgente(); },
"propmod-ia": function () { b._propModIA(); },
"propmod-importar": function () {
var s = document.createElement("input");
s.type = "file"; s.accept = ".json,application/json";
s.onchange = function () {
var t = s.files && s.files[0]; if (!t) return;
var u = new FileReader();
u.onerror = function () { UI.toast("Não consegui ler o arquivo.", "erro"); };
u.onload = function () {
var v;
try { v = JSON.parse(String(u.result)); }
catch (x) { UI.toast("Esse arquivo não é um .json válido.", "erro"); return; }
var w = d.doArquivo(v);
if (!w.ok) { UI.toast(w.erro, "erro"); return; }
b._propModConfirmarImport(w);
};
u.readAsText(t);
};
s.click();
},
"propmod-novo": function () {
UI.modal("Novo modelo de proposta",
'<p class="muted">Comece de um dos modelos prontos e ajuste o que quiser.</p>'
+ d.FABRICA.map(function (s) {
return '<label style="display:flex;gap:9px;align-items:flex-start;padding:9px;border:1px solid var(--linha);border-radius:5px;margin-bottom:7px;cursor:pointer">'
+ '<input type="radio" name="pmf" value="' + g(s.id) + '"' + (s.id === "tpl-vertical-foto" ? " checked" : "") + ' style="margin-top:3px">'
+ "<span><b>" + g(s.nome) + "</b><br><span class=\"muted\" style=\"font-size:12.5px\">" + g(s.descricao) + "</span></span></label>";
}).join("")
+ c.campo("Nome do novo modelo", '<input id="pm-nome" placeholder="Ex.: Proposta padrão 2026">'),
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar", classe: "primary", onClick: function () {
var s = document.querySelector('input[name="pmf"]:checked');
var t = s ? s.value : "tpl-vertical-foto";
var u = d.deFabrica(t);
if (!u) { UI.toast("Modelo de origem não encontrado.", "erro"); return; }
u.id = "";
u.nome = h(c.v("pm-nome")) || u.nome;
var v = m(u);
UI.fecharModal(); App.render();
if (v && v.id) setTimeout(function () { b._propModAbrir(v.id); }, 60);
} }
]);
},
"propmod-fabrica": function () {
var s = b.propModelosSemear();
App.render();
UI.toast(s ? (s + " modelo(s) de fábrica trazido(s).") : "Os modelos de fábrica já estão aqui.", s ? "ok" : "aviso");
},
"propmod-abrir": function (s) { b._propModAbrir(s.id); },
"propmod-fechar": function () { b._propModId = ""; var s = document.getElementById("propmod-editor"); if (s) { s.style.display = "none"; s.innerHTML = ""; } },
"propmod-aba": function (s) { b._propModAba = s.aba || "paginas"; b._propModRender(); },
"propmod-pg-abrir": function (s) { b._propModPgAberta = (b._propModPgAberta === s.pg) ? "" : s.pg; b._propModRender(); },
"propmod-duplicar": function (s) {
var t = l(s.id); if (!t) return;
var u = d.modelo(t);
u.id = ""; u.padrao = false;
u.nome = u.nome + " (cópia)";
var v = m(u);
App.render();
if (v && v.id) setTimeout(function () { b._propModAbrir(v.id); }, 60);
UI.toast("Modelo duplicado — as fotos vieram junto.", "ok");
},
"propmod-renomear": function () {
var s = l(b._propModId); if (!s) return;
UI.modal("Renomear modelo",
c.campo("Nome", '<input id="pm-rn" value="' + g(s.nome || "") + '">')
+ c.campo("Descrição (opcional)", '<input id="pm-rd" value="' + g(s.descricao || "") + '" placeholder="Para que serve este modelo">'),
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var t = h(c.v("pm-rn"));
if (!t) { UI.toast("O modelo precisa de um nome.", "erro"); return; }
s.nome = t; s.descricao = h(c.v("pm-rd"));
m(s); UI.fecharModal(); App.render();
setTimeout(function () { b._propModAbrir(s.id); }, 60);
} }
]);
},
"propmod-padrao": function () {
var s = l(b._propModId); if (!s) return;
var t = !s.padrao;
if (t) {
k().forEach(function (u) { if (u.padrao && u.id !== s.id) { u.padrao = false; m(u); } });
}
s.padrao = t; m(s);
b._propModRender(); App.render();
UI.toast(t ? "Este passou a ser o modelo padrão." : "Sem modelo padrão agora.", "ok");
},
"propmod-excluir": function () {
var s = l(b._propModId); if (!s) return;
UI.modal("Excluir modelo",
"<p>Excluir <b>" + g(s.nome) + "</b>?</p>"
+ '<p class="muted">As propostas já geradas não mudam — o documento delas já foi feito. '
+ "As fotos continuam guardadas e podem ser usadas em outro modelo.</p>",
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Excluir", classe: "primary", onClick: function () {
Store.excluir(f(), e, s.id);
b._propModId = ""; UI.fecharModal(); App.render();
UI.toast("Modelo excluído.", "ok");
} }
]);
},
"propmod-pg-add": function (s) {
var t = l(b._propModId); if (!t) return;
var u = d.bloco(s.tipo); if (!u) return;
var v = d.modelo(t);
var w = { id: "pg" + (Date.now() % 100000), tipo: u.tipo };
var x = d.modelo(t);
x.paginas.push(w);
x = d.modelo(x);
t.imagens = d.remapear(v, x);
t.paginas = x.paginas;
m(t);
b._propModPgAberta = w.id;
b._propModRender();
},
"propmod-pg-remove": function (s) {
var t = l(b._propModId); if (!t) return;
var u = d.modelo(t);
var v = d.modelo(t);
v.paginas = v.paginas.filter(function (w) { return w.id !== s.pg; });
t.imagens = d.remapear(u, v);
t.paginas = v.paginas;
m(t); b._propModRender();
},
"propmod-pg-sobe": function (s) { b._propModMover(s.pg, -1); },
"propmod-pg-desce": function (s) { b._propModMover(s.pg, 1); },
"propmod-foto-por": function (s) {
var t = document.getElementById("pm-arquivo"); if (!t) return;
b._propModSlot = s.slot;
t.value = "";
t.onchange = function () { b._propModRecebeFoto(t.files && t.files[0]); };
t.click();
},
"propmod-foto-tira": function (s) {
var t = l(b._propModId); if (!t) return;
var u = t.imagens || {};
delete u[String(s.slot)];
t.imagens = u; m(t); b._propModRender();
UI.toast("Foto tirada do modelo.", "ok");
},
"propmod-fonte": function (s) {
var t = l(b._propModId); if (!t) return;
t.estilo = d.modelo(t).estilo;
t.estilo.fonte = s.fonte;
m(t); b._propModRender();
},
"propmod-estilo-salvar": function () {
var s = l(b._propModId); if (!s) return;
var t = d.modelo(s).estilo;
["corTitulo", "corTexto", "corDestaque", "corDestaque2", "corFundoEscuro"].forEach(function (w) {
var x = document.getElementById("pme-" + w);
if (x && x.value) t[w] = x.value;
});
var u = c.v("pme-formato"); if (u) t.formato = u;
var v = document.getElementById("pme-textura"); t.textura = v ? v.value : t.textura;
["ornamento", "rodape", "fundoInternas", "logoEscuro", "marcaDagua", "marcaDaguaEmpresa", "numerarSecoes"].forEach(function (w) {
var x = document.getElementById("pme-" + w);
if (x) t[w] = x.value;
});
s.estilo = t;
s.paraCliente = c.v("pme-cliente") || "";
m(s); b._propModRender(); App.render();
UI.toast("Salvo.", "ok");
},
"propmod-imprimir": function () {
var s = l(b._propModId); if (!s) return;
var t = d.modelo(s);
b._propModImagens(t, function (u) {
var v = b._propModDadosDemo(t);
v.imagens = u;
v.tituloDoc = "Prévia — " + t.nome;
b.propModImprimir(t, v, null);
});
},
"propmod-word": function () {
var s = l(b._propModId); if (!s) return;
var t = d.modelo(s);
b._propModImagens(t, function (u) {
var v = b._propModDadosDemo(t);
v.imagens = u;
v.tituloDoc = "Prévia — " + t.nome;
b.propModImprimir(t, v, null, { word: true });
});
}
});
b._propModMover = function (s, t) {
var u = l(this._propModId); if (!u) return;
var v = d.modelo(u);
var w = d.modelo(u).paginas;
var x = -1;
w.forEach(function (B, C) { if (B.id === s) x = C; });
var y = x + t;
if (x < 0 || y < 0 || y >= w.length) return;
var z = w[x]; w[x] = w[y]; w[y] = z;
var A = d.modelo({ paginas: w, estilo: u.estilo, imagens: u.imagens, nome: u.nome });
u.imagens = d.remapear(v, A);
u.paginas = w;
m(u); this._propModRender();
};
b._propModRecebeFoto = function (s) {
if (!s) return;
var t = this;
if (typeof Fotos === "undefined") { UI.toast("O guardador de fotos não carregou.", "erro"); return; }
var u = new FileReader();
u.onload = function () {
UI.toast("Preparando a imagem…", "ok");
Fotos.guardar(String(u.result), "Modelo de proposta", { larguraMax: i, qualidade: j })
.then(function (v) {
var w = l(t._propModId); if (!w) return;
var x = w.imagens || {};
x[String(t._propModSlot)] = v;
w.imagens = x;
if (!m(w)) { UI.toast("Não consegui gravar (armazenamento cheio).", "erro"); return; }
t._propModRender();
UI.toast("Imagem " + t._propModSlot + " atualizada.", "ok");
})["catch"](function () { UI.toast("Não consegui ler essa imagem.", "erro"); });
};
u.onerror = function () { UI.toast("Não consegui ler o arquivo.", "erro"); };
u.readAsDataURL(s);
};
b._propModConfirmarImport = function (s) {
var t = k().map(function (w) { return d.modelo(w).nome; });
var u = d.nomeLivre(s.modelo.nome, t);
var v = s.nSlots - s.nFotos;
UI.modal("Trazer este modelo?",
'<div class="card" style="padding:10px 12px"><b>' + g(u) + "</b>"
+ (s.modelo.descricao ? '<div class="muted" style="font-size:12.5px">' + g(s.modelo.descricao) + "</div>" : "")
+ '<div class="muted" style="font-size:12.5px;margin-top:4px">' + s.modelo.paginas.length + " página(s) · "
+ s.nFotos + " de " + s.nSlots + " foto(s)"
+ (s.temLogo ? " · com o <b>logo</b> dentro" : "") + "</div></div>"
+ (function () {
if (!s.temLogo) return "";
var w = false;
try { w = !!(typeof Empresa !== "undefined" && Empresa.logo && Empresa.logo()); } catch (x) { }
if (w) return "";
return '<label style="display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:12.5px;cursor:pointer">'
+ '<input type="checkbox" id="propmod-imp-logo" checked style="margin-top:3px">'
+ "<span>Usar este logo também em <b>⚙ Empresa</b> — sua conta ainda não tem um, e é ele que sai no laudo, "
+ "nos relatórios e na proposta padrão.</span></label>";
})()
+ (u !== s.modelo.nome
? '<p class="muted" style="font-size:12.5px;margin-top:8px">Já existe um modelo chamado "'
+ g(s.modelo.nome) + '", então este entra como "' + g(u) + '". Nada do que você tem é alterado.</p>'
: '<p class="muted" style="font-size:12.5px;margin-top:8px">Ele entra como um modelo novo — nada do que você tem é alterado.</p>')
+ (v > 0
? '<div class="card" style="background:#fffbeb;border-color:#fde68a;color:#92400e;padding:9px;margin-top:8px;font-size:12.5px">'
+ v + " slot(s) de foto vêm vazios neste arquivo. Você escolhe as imagens depois, na aba Fotos.</div>"
: ""),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Trazer modelo", classe: "primary", onClick: function () {
var w = document.getElementById("propmod-imp-logo");
var x = !!(w && w.checked);
UI.fecharModal();
if (x && s.modelo && s.modelo.logo) {
try { if (typeof Empresa !== "undefined" && Empresa.salvarLogo) Empresa.salvarLogo(s.modelo.logo); } catch (y) {}
}
b._propModGravarImport(s, u);
} }]);
};
b._propModGravarImport = function (s, t) {
var u = d.modelo({
nome: t, descricao: s.modelo.descricao,
estilo: s.modelo.estilo, paginas: s.modelo.paginas,
logo: s.modelo.logo
});
u.id = "";
var v = Object.keys(s.imagens || {});
if (!v.length || typeof Fotos === "undefined") {
var w = m(u);
if (!w) { UI.toast("Não consegui gravar (armazenamento cheio?).", "erro"); return; }
UI.toast('Modelo "' + t + '" trazido.', "ok");
App.render();
return;
}
UI.toast("Guardando as fotos do modelo…", "ok");
var x = {}, y = 0, z = 0;
v.forEach(function (A) {
Fotos.guardar(s.imagens[A], "Modelo de proposta", { larguraMax: i, qualidade: j })
.then(function (B) { x[A] = B; })
["catch"](function () { z++; })
.then(function () {
if (++y < v.length) return;
u.imagens = x;
if (!m(u)) { UI.toast("Não consegui gravar (armazenamento cheio?).", "erro"); return; }
if (z) UI.toast('Modelo "' + t + '" trazido, mas ' + z + " foto(s) não couberam.", "aviso");
else UI.toast('Modelo "' + t + '" trazido, com ' + v.length + " foto(s).", "ok");
(App.renderFundo || App.render).call(App);
});
});
};
b.propModeloPara = function (s) {
var t = k();
if (!t.length) return null;
var u = t.filter(function (w) { return w.paraCliente && w.paraCliente === s; })[0];
if (u) return u;
var v = t.filter(function (w) { return w.padrao; })[0];
return v || t[0];
};
b.registrarWire("propmodelos", function () { });
})(typeof window !== "undefined" ? window : this);
