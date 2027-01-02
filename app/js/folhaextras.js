/*RA:ae901b2d597afd9af527e1d52f062cfa:3e0e109cc1332803e4b75e2a5df79131*/
(function (a) {
"use strict";
function b(A) { return A == null ? "" : String(A); }
function c(A, B) { var C = Number(String(A == null ? "" : A).replace(",", ".")); return isFinite(C) && b(A).trim() !== "" ? C : B; }
function d(A) { return Array.isArray(A) ? A : []; }
function e(A) { return JSON.parse(JSON.stringify(A)); }
function f(A) { return b(A).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g() { return a.Prancha || (typeof require === "function" ? require("./prancha.js") : null); }
function h(A) {
var B = b(A).trim().replace(/\s+/g, ""), C = /^(?:1[:\/])?(\d+(?:[.,]\d+)?)$/.exec(B); if (!C) return null;
var D = Math.round(Number(C[1].replace(",", "."))); return D >= 1 && D <= 5000 ? D : null;
}
var i = 60, j = 8000;
function k(A) {
var B = b(A).replace(/\r\n?/g, "\n").split("\n");
while (B.length && !B[B.length - 1].trim()) B.pop();
return B;
}
function l(A, B, C, D, E) {
var F = b(D).replace(/\r\n?/g, "\n"), G = b(C).trim().slice(0, 80);
if (!k(F).length) return { ok: false, motivo: "Escreva o texto das notas." };
if (F.length > j) return { ok: false, motivo: "O texto passou de " + j + " letras." };
if (!G) return { ok: false, motivo: "Dê um nome para guardar as notas." };
var H = e(A || {}); if (!H[B] && Object.keys(H).length >= i) return { ok: false, motivo: "Já há " + i + " notas guardadas: apague alguma." };
H[B] = { nome: G, texto: F, em: E || 0 };
return { ok: true, mapa: H };
}
function m(A, B) {
B = B || {};
var C = b(B.prefixo).slice(0, 24), D = Math.round(c(B.inicio, 1)), E = Math.max(1, Math.min(4, Math.round(c(B.digitos, 2)))), F = 0, G = 0, H = 0;
if (!(D >= 0 && D <= 9999)) D = 1;
function I(K) { var L = String(K); while (L.length < E) L = "0" + L; return L; }
var J = d(A).map(function (K) {
if (!K || K.guardada) return K;
if (K.imagemInteira) { H++; return K; }
var L = e(K); L.numero = B.limpar ? "" : C + I(D + F); F++;
if (L.numero !== b(K.numero)) G++;
return L;
});
return { folhas: J, mudadas: G, fora: H };
}
var n = [96, 150, 200, 300], o = 64e6, p = 16000;
function q(A, B) {
var C = c(B, 150); C = Math.max(36, Math.min(600, C));
var D = C / 25.4, E = A.w * D, F = A.h * D, G = 1;
if (E * F > o) G = Math.sqrt(o / (E * F));
if (Math.max(E, F) * G > p) G = p / Math.max(E, F);
return { w: Math.max(1, Math.floor(E * G + 1e-6)), h: Math.max(1, Math.floor(F * G + 1e-6)), dpi: Math.floor(C * G + 1e-6), pedido: C };
}
function r(A, B, C, D) {
var E = b(A).replace(/data-im="([^"]+)"/g, function (F, G) { var H = B && B[G]; return H ? "href=\"" + f(H) + "\"" : F; });
return E.replace(/^<svg\b([^>]*)>/, function (F, G) {
G = G.replace(/\s(width|height)="[^"]*"/g, "");
return "<svg" + G + " width=\"" + C + "\" height=\"" + D + "\" font-family=\"Helvetica, Arial, sans-serif\">";
});
}
function s(A) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(A); else if (a.UI && a.UI.status) a.UI.status(A); } catch (B) {} }
function t(A, B) { try { if (a.UI && a.UI.toast) a.UI.toast(A, B || "aviso"); } catch (C) {} s(A); }
function u(A) { var B = {}; [].forEach.call(A.querySelectorAll("[data-pv-campo]"), function (C) { B[C.getAttribute("data-pv-campo")] = C.type === "checkbox" ? C.checked : C.value; }); return B; }
function v(A, B, C) { if (!a.UI || !a.UI.modal) return false; a.UI.modal(A, B, C); return true; }
function w() { a.UI.fecharModal(); }
function x() { return { texto: "Cancelar", classe: "ghost", onClick: w }; }
var y = {
chaveNotas: function () { var A = ""; try { A = a.Auth && a.Auth.usuarioAtual ? (a.Auth.usuarioAtual() || {}).id : (a.Auth && a.Auth._usuario || {}).id; } catch (B) {} return "orcapro:bim:folha-notas:" + (A || "local"); },
lerNotas: function () { try { var A = JSON.parse(a.localStorage.getItem(this.chaveNotas()) || "{}"); return A && typeof A === "object" ? A : {}; } catch (B) { return {}; } },
gravarNotas: function (A) { try { a.localStorage.setItem(this.chaveNotas(), JSON.stringify(A)); return true; } catch (B) { t("Não consegui guardar as notas (armazenamento cheio?)."); return false; } },
_por: function (A, B, C) {
var D = A.achar(B); if (!D) return false;
var E = C(0, 0, D); E = E ? g().bloco(E) : null; if (!E) return false;
var F = a.FolhaEditar.lugarLivre(D.folha.blocos, D.geo.area, E.w, E.h); E.x = F.x; E.y = F.y;
var G = e(D.folha); G.blocos.push(E); A.gravarFolha(D, G);
A._sel = { id: B, ix: G.blocos.length - 1, ixs: [G.blocos.length - 1] }; A.pintar(B); A._pintarProps();
return true;
},
porNotas: function (A, B, C) {
var D = k(C); if (!D.length) { t("Escreva o texto das notas."); return false; }
var E = this._por(A, B, function (F, G) { return A._refazerTexto(g().blocoTexto(D, F, G, 2.5), D, 2.5); });
if (E) s("Notas na folha: arraste para o lugar; dois cliques para corrigir.");
return E;
},
notas: function (A, B) {
var C = this, D = this.lerNotas(), E = Object.keys(D);
var F = '<option value="">(nova)</option>' + E.map(function (K) { return '<option value="' + f(K) + '">' + f(D[K].nome) + "</option>"; }).join("");
var G = '<div data-pv-notas="1"><label style="display:block;font-size:12.5px">Notas guardadas neste computador<br><select data-pv-nota-sel="1" style="width:100%">' + F + "</select></label>" +
'<label style="display:block;font-size:12.5px;margin-top:8px">Texto (uma linha do papel por linha; aceita #obra, #folha, #data…)<br><textarea data-pv-campo="texto" rows="12" style="width:100%;white-space:pre" wrap="off"></textarea></label>' +
'<label style="display:block;font-size:12.5px;margin-top:8px">Nome para guardar<br><input data-pv-campo="nome" maxlength="80" style="width:100%"></label></div>';
function H() { var K = document.querySelector("[data-pv-notas]"), L = K.querySelector("[data-pv-nota-sel]"), M = u(K); M.id = L.value; return M; }
var I = v("Notas gerais", G, [x(),
{ texto: "Apagar guardada", classe: "ghost", onClick: function () { var K = H(), L = C.lerNotas(); if (!L[K.id]) { t("Escolha a nota guardada que quer apagar."); return; } if (!a.confirm("Apagar a nota \"" + L[K.id].nome + "\"? As folhas que já a usam não mudam.")) return; delete L[K.id]; C.gravarNotas(L); w(); C.notas(A, B); } },
{ texto: "Guardar", classe: "ghost", onClick: function () { var K = H(), L = l(C.lerNotas(), K.id || "n" + Date.now().toString(36), K.nome, K.texto, Date.now()); if (!L.ok) { t(L.motivo); return; } if (C.gravarNotas(L.mapa)) { w(); s("Notas guardadas: " + b(K.nome).trim() + "."); C.notas(A, B); } } },
{ texto: "Pôr na folha", classe: "primary", onClick: function () { var K = H(); if (!k(K.texto).length) { t("Escreva o texto das notas."); return; } w(); C.porNotas(A, B, K.texto); } }]);
if (!I) return false;
var J = document.querySelector("[data-pv-notas]");
if (J) J.querySelector("[data-pv-nota-sel]").onchange = function () { var K = C.lerNotas()[this.value]; J.querySelector("[data-pv-campo=texto]").value = K ? K.texto : ""; J.querySelector("[data-pv-campo=nome]").value = K ? K.nome : ""; };
return true;
},
porLegenda: function (A, B, C, D) {
var E = a.FolhaBiblioteca; if (!E) return false;
var F = this._por(A, B, function (G, H) { return E.legenda(C, D, G, H); });
if (F) s("Legenda na folha: arraste para o lugar; o tamanho muda em Propriedades."); else t("Marque pelo menos um item da legenda.");
return F;
},
legenda: function (A, B) {
var C = this, D = a.FolhaBiblioteca; if (!D) return false;
var E = this._legenda || ["linhaAF", "linhaES", "linhaVE", "rg", "ponto"];
var F = '<div data-pv-legenda="1"><label style="display:block;font-size:12.5px">Título<br><input data-pv-campo="tit" value="LEGENDA" style="width:100%"></label>' +
'<div style="max-height:46vh;overflow:auto;margin-top:8px;columns:2 220px">' + D.SIMBOLOS.map(function (G) { return '<label style="display:block;font-size:12.5px;break-inside:avoid;padding:2px 0"><input type="checkbox" data-pv-leg="' + f(G[0]) + '"' + (E.indexOf(G[0]) >= 0 ? " checked" : "") + "> " + f(G[1]) + "</label>"; }).join("") + "</div></div>";
return v("Legenda na folha", F, [x(), { texto: "Pôr na folha", classe: "primary", onClick: function () {
var G = document.querySelector("[data-pv-legenda]"), H = G.querySelector("[data-pv-campo=tit]").value;
var I = [].filter.call(G.querySelectorAll("[data-pv-leg]"), function (J) { return J.checked; }).map(function (J) { return J.getAttribute("data-pv-leg"); });
if (!I.length) { t("Marque pelo menos um item da legenda."); return; }
C._legenda = I; w(); C.porLegenda(A, B, I, H);
} }]);
},
formatoPersonalizado: function (A, B) {
var C = A.achar(B); if (!C) return false;
if (C.folha.imagemInteira) { t("Esta folha é uma imagem gerada do modelo: o papel é o dela."); return false; }
var D = C.geo.papel;
var E = function (F, G, H) { return '<label style="display:inline-block;width:47%;margin:4px 1%;font-size:12.5px">' + G + '<br><input data-pv-campo="' + F + '" value="' + H + '" inputmode="numeric" style="width:100%"></label>'; };
return v("Formato personalizado", '<div data-pv-formato="1">' + E("w", "Largura (mm)", D.w) + E("h", "Altura (mm)", D.h) + '<p class="muted" style="font-size:12px;margin:6px 1% 0">De 150 a 5000 mm. O carimbo e as margens continuam os do modelo.</p></div>', [x(), { texto: "Aplicar", classe: "primary", onClick: function () {
var F = u(document.querySelector("[data-pv-formato]")), G = g().idFormato(c(F.w, 0), c(F.h, 0));
if (!G) { t("Largura e altura de 150 a 5000 mm."); return; }
w(); A.trocarPapel(B, { formato: G, orientacao: "paisagem" }); A._pintarProps();
} }]);
},
margensParams: function (A) {
var B = A.pr.margens || {}, C = A.pr.carimbo && A.pr.carimbo.modelo === "RA";
return [
{ id: "m:esquerda", rotulo: "Margem esquerda (mm)", tipo: "texto", valor: B.esquerda !== undefined ? String(B.esquerda).replace(".", ",") : "", dica: "Vazio = " + (C ? 20 : 25) },
{ id: "m:demais", rotulo: "Margem nas outras (mm)", tipo: "texto", valor: B.demais !== undefined ? String(B.demais).replace(".", ",") : "", dica: "Vazio = 10" }
];
},
mudarMargens: function (A, B, C, D) {
var E = A.achar(B); if (!E || (C !== "esquerda" && C !== "demais")) return false;
var F = b(D).trim(), G = c(F, null);
if (F && (G === null || G < 0 || G > 100)) { t("Margem de 0 a 100 mm (vazio = a do modelo)."); return false; }
var H = g().normalizar(E.reg), I = e(H.margens || {});
if (F) I[C] = G; else delete I[C];
var J = g().margensNorm(I); if (J) H.margens = J; else delete H.margens;
H.id = E.reg.id; H.obraId = E.reg.obraId; H.criadoEm = E.reg.criadoEm;
if (!A.salvarRegistro(H)) return false;
A._repintarTodas();
var K = g().conferir(H);
if (!K.ok) t(K.fora.length + " vista(s) ficaram fora da área de desenho com a margem nova: arraste para dentro.");
return true;
},
normaParams: function (A, B, C) {
var D = a.FolhaNorma, E = D.dados(), F = B.geo.norma, G = this, H = [];
if (B.folha.imagemInteira) return [{ id: "nota", rotulo: "Folha gerada do modelo", valor: "o quadro e o carimbo são os do próprio desenho", leitura: true }];
if (!F) return [
{ id: "atual", rotulo: "Padrão desta obra", valor: "Anterior (margens e carimbo de antes)", leitura: true },
{ id: "atualizar", rotulo: "NBR 16752 e 16861", tipo: "botao", rotuloBotao: "Atualizar para a norma nova", fn: function () { G.atualizarNorma(A, C); } }];
var I = D.conferir(B.geo), J = I.itens.filter(function (Q) { return !Q.ok; }), K = E.tipos[F.tipo].assinatura, L = A.empresaDados();
H.push({ tipo: "desenho", html: D.miniatura(B.geo) + '<div data-fn-conferencia="' + (I.ok ? "ok" : "ruim") + '" style="font-size:11.5px;padding:3px 2px' + (I.ok ? "" : ";color:#b3261e;font-weight:600") + '">' + f(I.ok ? "Conferido: painéis fecham com o papel e a dobra não corta o carimbo." : J.map(function (Q) { return Q.texto; }).join(". ")) + "</div>" });
var M = this._cortadosDoCarimbo(A, B); if (M) H.push({ id: "cortados", rotulo: "Não coube no carimbo", valor: M, leitura: true, dica: "O texto saiu cortado com reticências. Encurte para ele aparecer inteiro." });
var N = this._letrasEmCima(A, B); if (N) H.push({ id: "letras", rotulo: "Texto em cima de texto", valor: N, leitura: true, dica: "Nesta escala não achei lugar livre para todos os nomes. Arraste um deles na vista, ou use uma escala maior." });
H.push({ id: "dobrada", rotulo: "Folha dobrada", tipo: "botao", rotuloBotao: "Ver dobrada", fn: function () { G.verDobrada(A, C); } });
H.push({ id: "n:tipo", rotulo: "Tipo de folha", tipo: "lista", valor: F.tipo, opcoes: E.ordemTipos.map(function (Q) { return { id: Q, rotulo: E.tipos[Q].nome }; }) });
var O = a.Desenho2D && a.Desenho2D.PAREDES_FOLHA, P = !!(A.comoNaTela && A.comoNaTela());
if (O) H.push({ id: "n:parede", rotulo: "Parede cortada", tipo: "lista", valor: F.parede || "cinza", opcoes: Object.keys(O).filter(function (Q) { return Q.indexOf(":") < 0; }).map(function (Q) { return { id: Q, rotulo: Q === "cinza" && P ? "Como na tela (branca, traço preto)" : O[Q].rotulo }; }) });
H.push({ id: "n:dobra", rotulo: "Marcas de dobra", tipo: "sim-nao", valor: F.dobra });
if (F.dobra) {
H.push({ id: "n:perfil", rotulo: "Perfil de dobra", tipo: "lista", valor: F.perfil, opcoes: ["B", "A"].map(function (Q) { return { id: Q, rotulo: E.dobra.perfis[Q].nome }; }) });
H.push({ id: "n:guia", rotulo: "Guia completa (só na tela)", tipo: "sim-nao", valor: F.guia === true });
}
[["centro", "Marcas de centro"], ["malha", "Malha (letras e números)"], ["corte", "Marcas de corte"], ["escala", "Escala de 100 mm"]].forEach(function (Q) { H.push({ id: "n:" + Q[0], rotulo: Q[1], tipo: "sim-nao", valor: F[Q[0]] }); });
if (K === "bloqueada") H.push({ id: "assinatura", rotulo: "Assinatura NativBIM", valor: "Bloqueada neste tipo de folha", leitura: true, dica: E.tipos[F.tipo].motivo });
else H.push({ id: "n:assinatura", rotulo: "Assinatura NativBIM", tipo: "sim-nao", valor: D.assinaturaLigada(F, D.marcaPropria()) });
if (E.tipos[F.tipo].qr) {
H.push({ id: "n:qr", rotulo: "QR code", tipo: "lista", valor: F.qr.destino, opcoes: [{ id: "", rotulo: "Sem QR code" }].concat(Object.keys(E.qr.destinos).map(function (Q) { return { id: Q, rotulo: E.qr.destinos[Q] }; })) });
if (F.qr.destino && !D.endereco(F, L)) H.push({ id: "qrvazio", rotulo: "", valor: F.qr.destino === "modelo3d" ? "Sem o endereço do modelo 3D: não imprime" : "Campo vazio em Empresa: não imprime", leitura: true });
} else H.push({ id: "qrnao", rotulo: "QR code", valor: "Não vai neste tipo de folha", leitura: true });
H.push({ id: "voltar", rotulo: "Padrão anterior", tipo: "botao", rotuloBotao: "Voltar ao padrão anterior", fn: function () { G._gravarNorma(A, C, function (Q) { Q.ativa = false; }, "Folhas no padrão anterior. As escolhas da norma nova ficam guardadas."); } });
return H;
},
_cortadosDoCarimbo: function (A, B) {
if (!B.pr.carimbo || B.pr.carimbo.modelo !== "RA") return "";
var C = d(B.pr.carimbo.logos).length; try { if (!C && a.Empresa && a.Empresa.logo && a.Empresa.logo()) C = 1; } catch (F) {}
var D = { obra: "Obra", proprietario: "Proprietário", contratante: "Contratante", local: "Local", conteudo: "Conteúdo", codigo: "Código", data: "Data", escala: "Escala", folha: "Folha", empresa: "Nome da empresa", cnpj: "CNPJ", endereco: "Endereço da empresa", contato: "Contato da empresa", rt: "Responsável técnico", "rt-registro": "Registro", aviso: "Aviso de propriedade", livre: "Disciplina, fase ou ART" }, E = {};
d(g().carimboRA(B.pr, B.folha, A.projeto(), A.empresaDados(), B.geo, { logos: C }).cortados).forEach(function (F) { E[D[F] || (/^rev/.test(F) ? "Revisões" : F)] = 1; });
return Object.keys(E).join(", ");
},
_letrasEmCima: function (A, B) {
var C = []; d(B.folha.blocos).forEach(function (D) {
if (!D || D.tipo !== "viewport") return;
var E = null; try { E = A.desenhoVp(D); } catch (G) {}
var F = d(E && E.letraRestou); if (!F.length) return;
C.push((D.tituloVista || D.vistaId) + ": " + F.slice(0, 3).map(function (G) { return G[0] + " e " + G[1]; }).join("; ") + (F.length > 3 ? " e mais " + (F.length - 3) : ""));
});
return C.join(". ");
},
_gravarNorma: function (A, B, C, D) {
var E = A.achar(B); if (!E) return false;
var F = g().normalizar(E.reg), G = F.norma; if (!G) return false;
C(G); F.norma = a.FolhaNorma.normalizar(G);
F.id = E.reg.id; F.obraId = E.reg.obraId; F.criadoEm = E.reg.criadoEm;
if (!A.salvarRegistro(F)) return false;
A.normaMudou(); A._pintarProps();
var H = g().conferir(F);
if (!H.ok) t(H.fora.length + " vista(s) ficaram fora da área de desenho: arraste para dentro."); else if (D) t(D, "ok");
return true;
},
mudarNorma: function (A, B, C, D) {
var E = this, F = a.FolhaNorma, G = D === true || D === "true";
if (C === "qr" && D === "modelo3d") {
s("Procurando o modelo 3D publicado desta obra…");
return Promise.resolve(A._portalPublicado ? A._portalPublicado() : null).then(null, function () { return null; }).then(function (H) {
var I = H && (H.urlPv || H.urlQr || H.url);
if (!I) { t("O modelo 3D desta obra ainda não está publicado. Publique a placa da obra e escolha de novo."); A._pintarProps(); return false; }
return E._gravarNorma(A, B, function (J) { J.qr = { destino: "modelo3d", url: I }; });
});
}
return this._gravarNorma(A, B, function (H) {
if (C === "tipo" || C === "perfil" || C === "parede") H[C] = D;
else if (C === "qr") H.qr = { destino: D };
else if (C === "guia" || C === "assinatura" || F.LIGA.indexOf(C) >= 0) H[C] = G;
});
},
atualizarNorma: function (A, B) {
var C = A.achar(B); if (!C) return false;
var D = a.FolhaNorma.atualizar(C.reg); if (!D.mudou) return false;
var E = D.fora.slice(0, 8).map(function (G) { return "<li>Folha " + f(G.folha) + ": " + f(G.titulo) + "</li>"; }).join("");
var F = '<p style="margin:0 0 6px">Todas as folhas montadas deste conjunto passam a ter margem de 20 mm à esquerda e 10 nas outras, carimbo de 180 mm, marcas de dobra e malha. As vistas ficam no lugar; só a que passaria da borda é puxada para dentro. Letra menor que 2,5 mm sobe para 2,5: em vista muito cheia, os textos podem se encostar.</p>' +
(E ? '<p style="margin:0 0 4px"><b>Não cabem na área nova e ficam presas no canto:</b></p><ul style="margin:0 0 6px">' + E + (D.fora.length > 8 ? "<li>e mais " + (D.fora.length - 8) + "</li>" : "") + "</ul>" : "") + '<p class="muted" style="font-size:12px;margin:0">Ctrl+Z desfaz tudo de uma vez.</p>';
return v("Atualizar para a norma nova", F, [x(), { texto: "Atualizar", classe: "primary", onClick: function () {
w(); var G = A.achar(B), H = G && a.FolhaNorma.atualizar(G.reg); if (!H || !H.mudou) return;
H.pr.id = G.reg.id; H.pr.obraId = G.reg.obraId; H.pr.criadoEm = G.reg.criadoEm;
if (!A.salvarRegistro(H.pr)) return;
A.normaMudou(); A._pintarProps(); t("Folhas na norma nova. Ctrl+Z desfaz.", "ok");
} }]);
},
verDobrada: function (A, B) {
var C = A.achar(B), D = a.FolhaNorma; if (!C || !C.geo.norma) return false;
var E = this._svgDaFolha(A, C), F = b(E.svg).replace(/^<svg\b[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/data-im="([^"]+)"/g, function (J, K) { var L = E.imagens && E.imagens[K]; return L ? 'href="' + f(L) + '"' : J; });
var G = D.conferir(C.geo), H = C.geo.norma;
var I = '<div data-fn-dobrada="1" style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 300px"><b>Aberta</b>' + D.miniatura(C.geo) + '<ul style="margin:8px 0 0;padding-left:18px;font-size:12.5px">' +
G.itens.map(function (J) { return '<li style="' + (J.ok ? "" : "color:#b3261e;font-weight:600") + '">' + f(J.texto) + "</li>"; }).join("") + '</ul><p class="muted" style="font-size:12px;margin:8px 0 0">Primeiro as dobras verticais, da direita para a esquerda; depois as horizontais. Perfil: ' + f(D.dados().dobra.perfis[H.perfil].nome) + '.</p></div>' +
'<div style="flex:1 1 260px"><b>Dobrada</b>' + D.svgDobrada(C.geo.papel, H.perfil, F, "fnd") + "</div></div>";
return v("Folha dobrada", I, [{ texto: "Fechar", classe: "primary", onClick: w }]);
},
_svgDaFolha: function (A, B) {
var C = a.FolhaPdf, D = a.HidPranchasEditUI, E = b(B.folha.imagemInteira).replace(/^hidsvg:/, "");
var F = !d(B.folha.blocos).some(function (J) { return J.tipo === "viewport" || J.tipo === "vista" || J.tipo === "imagem" || (J.tipo === "desenho" && J.forma === "imagem"); });
if (D && D.svgAtual && /^hidsvg:/.test(B.folha.imagemInteira || "") && F) {
var G = D.svgAtual(E);
if (G && G.indexOf("data-im=") < 0) return { svg: C.comBlocos ? C.comBlocos(G, B.folha.blocos) : G, imagens: {} };
}
var H = A.recursos(B, false); H.projeto = A.projeto();
var I = C.svgDaFolha(a.PranchaUI, B.pr, B.folha, H, B.geo, null, null);
return { svg: I.svg, imagens: I.imagens };
},
_desenhar: function (A, B, C) {
return new Promise(function (D, E) {
var F = URL.createObjectURL(new Blob([A], { type: "image/svg+xml;charset=utf-8" })), G = new a.Image();
var H = function () { try { URL.revokeObjectURL(F); } catch (I) {} };
G.onload = function () {
try {
var I = document.createElement("canvas"); I.width = B; I.height = C;
var J = I.getContext("2d"); J.fillStyle = "#fff"; J.fillRect(0, 0, B, C); J.drawImage(G, 0, 0, B, C);
var K = I.toDataURL("image/png"), L = a.atob(K.slice(K.indexOf(",") + 1)), M = new Uint8Array(L.length), N;
for (N = 0; N < L.length; N++) M[N] = L.charCodeAt(N);
I.width = I.height = 1; H(); D(M);
} catch (O) { H(); E(O); }
};
G.onerror = function () { H(); E(new Error("o navegador não conseguiu desenhar a folha")); };
G.src = F;
});
},
png: function (A, B, C) {
var D = this, E = A.achar(B); if (!E) return Promise.resolve(null);
if (!a.FolhaPdf) { t("O módulo de PDF não carregou.", "erro"); return Promise.resolve(null); }
var F = q(E.geo.papel, C), G = g().nomeArquivo(E.pr, E.folha, A.projeto(), "png");
s("Gerando a imagem da folha...");
return Promise.resolve(A._prepararMapaFolhas([B])).then(null, function () { return null; })
.then(function () { return Promise.all([Promise.resolve(A._garantir3d([A.achar(B)])), A._garantirImagens([A.achar(B)])]); })
.then(function () { var H = D._svgDaFolha(A, A.achar(B)); return D._desenhar(r(H.svg, H.imagens, F.w, F.h), F.w, F.h); })
.then(function (H) {
if (A._baixar(G, H, "image/png") === false) return null;
t("Imagem da folha: " + G + " (" + F.w + " × " + F.h + " pontos, " + F.dpi + " dpi)." + (F.dpi < F.pedido ? " O papel é grande: a resolução desceu de " + F.pedido + " para " + F.dpi + " dpi." : ""), "ok");
return { nome: G, w: F.w, h: F.h, dpi: F.dpi, tamanho: H.length };
})["catch"](function (H) { t("Não consegui gerar a imagem: " + (H && H.message || H), "erro"); return null; });
},
exportarPng: function (A, B) {
var C = this, D = A.achar(B); if (!D) return false;
var E = n.map(function (F) { var G = q(D.geo.papel, F); return '<option value="' + F + '"' + (F === 150 ? " selected" : "") + ">" + F + " dpi (" + G.w + " × " + G.h + " pontos" + (G.dpi < F ? "; fica em " + G.dpi + " dpi" : "") + ")</option>"; }).join("");
return v("Exportar PNG", '<div data-pv-png="1"><label style="display:block;font-size:12.5px">Resolução<br><select data-pv-campo="dpi" style="width:100%">' + E + "</select></label></div>", [x(), { texto: "Gerar imagem", classe: "primary", onClick: function () { var F = u(document.querySelector("[data-pv-png]")); w(); C.png(A, B, +F.dpi); } }]);
},
aplicarNumeros: function (A, B, C) {
var D = A.achar(B); if (!D) return false;
var E = g().normalizar(D.reg), F = m(E.folhas, C);
if (!F.mudadas) { t(F.fora ? "Só há folhas geradas do modelo neste conjunto: o número delas está no próprio desenho." : "Os números já são esses."); return false; }
E.folhas = F.folhas; E.id = D.reg.id; E.obraId = D.reg.obraId; E.criadoEm = D.reg.criadoEm;
if (!A.salvarRegistro(E)) return false;
A._repintarTodas(); A._renomearAbas(); A._pintarProps();
t(F.mudadas + " folha(s) renumerada(s)." + (F.fora ? " " + F.fora + " folha(s) gerada(s) do modelo ficaram como estão." : "") + " Ctrl+Z desfaz.", "ok");
return true;
},
renumerar: function (A, B) {
var C = this, D = A.achar(B); if (!D) return false;
var E = (D.pr.carimbo && D.pr.carimbo.codigo) || "";
var F = function (I, J, K, L) { return '<label style="display:inline-block;width:' + L + ';margin:4px 1%;font-size:12.5px">' + J + '<br><input data-pv-campo="' + I + '" value="' + f(K) + '" style="width:100%"></label>'; };
var G = '<div data-pv-renumerar="1">' + F("prefixo", "Prefixo", E ? E + "-" : "", "46%") + F("inicio", "Começa em", 1, "24%") + F("digitos", "Algarismos", 2, "24%") +
'<p class="muted" style="font-size:12px;margin:6px 1% 0">Numera na ordem do conjunto as folhas montadas à mão. Folha gerada do modelo fica como está.</p></div>';
function H() { return u(document.querySelector("[data-pv-renumerar]")); }
return v("Renumerar folhas", G, [x(),
{ texto: "Voltar ao automático", classe: "ghost", onClick: function () { w(); C.aplicarNumeros(A, B, { limpar: true }); } },
{ texto: "Renumerar", classe: "primary", onClick: function () { var I = H(); w(); C.aplicarNumeros(A, B, I); } }]);
},
comando: function (A, B, C) {
if (C === "renumerar") return this.renumerar(A, B);
if (C === "notas") return this.notas(A, B);
if (C === "legenda") return this.legenda(A, B);
if (C === "png") return this.exportarPng(A, B);
if (C === "formato") return this.formatoPersonalizado(A, B);
return false;
}
};
var z = { renumerar: m, lerEscala: h, salvarNota: l, linhasDaNota: k, tamanhoPng: q, svgParaImagem: r, DPIS: n, TETO_NOTAS: i, TETO_PIXELS: o, UI: y };
a.FolhaExtras = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
