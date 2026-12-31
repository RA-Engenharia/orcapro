/*RA:22f02799d13c6270c56953bb90ea3676:58d603e093bd94636f6fcce3aa1fe23c*/
(function (a) {
"use strict";
var b = null, c = { fonte: "anexo", ids: null, idsNome: "", eap: false, res: null, rodando: false };
var d = 150;
function e() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function f(u) { return Util.esc(String(u == null ? "" : u)); }
function g(u) { return document.getElementById(u) || (window.__bimPop && window.__bimPop.document && window.__bimPop.document.getElementById(u)); }
var h = {
ok: ["Atendida", "var(--verde)"], falhou: ["Falta", "var(--vermelho)"], atencao: ["Atenção", "var(--amarelo)"],
"nao-conferida": ["Não conferida", "var(--amarelo)"]
};
function i(u) {
b = u || b;
var v = g("ids-corpo"); if (!v) return;
var w = '<div style="display:flex;flex-direction:column;gap:8px">' +
'<label style="display:flex;gap:6px;align-items:flex-start"><input type="radio" name="ids-fonte" value="anexo"' + (c.fonte === "anexo" ? " checked" : "") + '> <span><b>Anexo Nacional BIM</b> <span class="muted">· requisitos de modelo. Em consulta pública, sem valor normativo.</span></span></label>' +
(c.fonte === "anexo" ? '<label style="display:flex;gap:6px;align-items:flex-start;margin-left:20px"><input type="checkbox" id="ids-eap"' + (c.eap ? " checked" : "") + '> <span class="muted">A contratação inclui quantitativos, orçamento ou planejamento (pede a propriedade CodigoEAP)</span></label>' : "") +
'<label style="display:flex;gap:6px;align-items:flex-start"><input type="radio" name="ids-fonte" value="arquivo"' + (c.fonte === "arquivo" ? " checked" : "") + '> <span><b>Arquivo IDS</b> <span class="muted">· o que o contratante pede' + (c.ids ? ": " + f(c.idsNome) + " (" + c.ids.specs.length + " especificações)" : "") + "</span></span></label>" +
'<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn sm" id="ids-abrir">Abrir arquivo .ids</button>' +
'<button type="button" class="btn sm primary" id="ids-rodar"' + (c.rodando ? " disabled" : "") + ">" + (c.rodando ? "Conferindo…" : "Conferir o modelo") + "</button></div></div>";
w += c.res ? j() : '<p class="muted" style="font-size:12.5px;margin:10px 0 0">Confere os modelos IFC abertos e o que foi modelado aqui, peça por peça, e diz o que falta. Nada é alterado no modelo.</p>';
v.innerHTML = w;
k(v);
}
function j() {
var u = c.res, v = '<div style="margin-top:12px;border-top:1px solid var(--linha);padding-top:10px">';
v += "<p style=\"margin:0 0 6px\"><b>" + f(u.titulo) + "</b></p>";
u.avisos.forEach(function (w) { v += '<p style="margin:0 0 6px;color:var(--amarelo)">' + f(w) + "</p>"; });
if (!u.modelos.length) return v + "</div>";
v += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"><button type="button" class="btn sm" id="ids-csv">Planilha (CSV)</button><button type="button" class="btn sm" id="ids-bcf" title="Um assunto por especificação não atendida, com as peças marcadas">Apontamentos (BCF)</button></div>';
u.modelos.forEach(function (w, x) {
var y = w.res.resumo;
v += '<h4 style="margin:10px 0 4px">' + f(w.nome) + "</h4>" +
'<p class="muted" style="margin:0 0 6px">' + y.ok + " atendida(s), " + y.falhou + " com falta" + (y.atencao ? ", " + y.atencao + " com atenção" : "") + (y.naoConferida ? ", " + y.naoConferida + " não conferida(s)" : "") + (y.vazias ? ", " + y.vazias + " sem nenhuma peça para conferir" : "") + "</p>";
w.res.specs.forEach(function (z, A) {
var B = z.vazia ? ["Nada a conferir", "var(--texto-fraco, gray)"] : (h[z.status] || h.falhou);
var C = z.falhas.length ? z.falhas.length + " de " + z.aplicaveis + " peça(s)" : (z.status === "ok" && !z.vazia ? z.aplicaveis + " conferida(s)" : "");
v += '<details style="border:1px solid var(--linha);border-radius:8px;padding:6px 8px;margin-bottom:6px"><summary style="cursor:pointer"><b style="color:' + B[1] + '">' + B[0] + "</b> · " + f(z.nome) + (C ? ' <span class="muted">· ' + C + "</span>" : "") + "</summary>";
if (z.motivo) v += '<p style="margin:6px 0 0">' + f(z.motivo) + "</p>";
if (z.descricao) v += '<p class="muted" style="margin:6px 0 0">' + f(z.descricao) + "</p>";
if (z.instrucoes) v += '<p class="muted" style="margin:6px 0 0">' + f(z.instrucoes) + "</p>";
z.falhas.slice(0, d).forEach(function (D, E) {
v += '<button type="button" data-ids-peca="' + x + "," + A + "," + E + '" style="display:block;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--linha);padding:5px 0;cursor:pointer;color:inherit;font:inherit">' +
"<b>" + f(D.nome || "(sem nome)") + '</b> <span class="muted">' + f(D.classe) + "</span><br>" + f(D.motivos.join("; ")) + "</button>";
});
if (z.falhas.length > d) v += '<p class="muted" style="margin:6px 0 0">Mais ' + (z.falhas.length - d) + " na planilha.</p>";
v += "</details>";
});
});
if (u.naoConferidos) {
v += '<details style="margin-top:8px"><summary style="cursor:pointer" class="muted">O que este programa NÃO confere</summary><ul style="margin:6px 0 0;padding-left:18px">' +
u.naoConferidos.map(function (w) { return "<li class=\"muted\">" + f(w) + "</li>"; }).join("") + "</ul></details>";
}
return v + "</div>";
}
function k(u) {
u.onclick = function (v) {
var w = v.target;
if (w.closest("#ids-abrir")) return l();
if (w.closest("#ids-rodar")) return n();
if (w.closest("#ids-csv")) return r();
if (w.closest("#ids-bcf")) return t();
var x = w.closest("[data-ids-peca]");
if (x) return p(x.getAttribute("data-ids-peca").split(","));
};
u.onchange = function (v) {
var w = v.target;
if (w.name === "ids-fonte") { c.fonte = w.value; c.res = null; i(); if (c.fonte === "arquivo" && !c.ids) l(); }
else if (w.id === "ids-eap") { c.eap = !!w.checked; c.res = null; i(); }
};
}
function l() {
b._opEscolherArquivo(".ids,.xml", function (u) {
u.text().then(function (v) {
var w = Ids.lerIds(v);
if (!w.ok) { UI.toast("Não abri o IDS: " + w.erro + ".", "aviso", 7000); return; }
c.ids = w; c.idsNome = w.titulo || u.name; c.fonte = "arquivo"; c.res = null; i();
}, function (v) { UI.toast("Não consegui ler o arquivo: " + (v && v.message ? v.message : v), "erro"); });
});
}
function m() {
var u = window.BIM, v = [], w = [];
((u && u.bytesModelos && u.bytesModelos()) || []).forEach(function (A) { v.push({ nome: A.nome, bytes: A.bytes }); });
((u && u.modelosSemArquivo && u.modelosSemArquivo()) || []).forEach(function (A) { w.push("\"" + A.nome + "\" ficou de fora: abra o arquivo IFC de novo para conferir."); });
var x = !!(u && u.editarOps && u.ifcSaida && u.editarOps().length);
if (!x) return Promise.resolve({ lista: v, avisos: w });
var y = b._bimSel ? Store.obter(e(), "obras", b._bimSel) : null, z = b._opMeta();
return u.ifcSaida({ niveis: b._nivLer().map(function (A) { return { id: A.id, nome: A.nome, elevacao: Number(A.elevacao) }; }), projeto: (y && y.nome) || "Projeto OrçaPRO",
semente: "obra:" + (b._bimSel || "geral"), autor: z.autor, versaoApp: (typeof CONFIG !== "undefined" && CONFIG.versao) || "", esquema: "IFC4X3" }).then(function (A) {
if (A && A.ok) {
var B = {};
((A.resumo && A.resumo.elementos) || []).forEach(function (C) { B[C.guid] = C.chave; });
v.push({ nome: "Modelado no OrçaPRO (como sai no IFC 4.3)", bytes: BimBcf.paraBytes(A.texto), chaves: B });
} else if (A && A.erro && !/nada modelado/.test(A.erro)) w.push("O modelado ficou de fora: " + A.erro + ".");
return { lista: v, avisos: w };
}, function (A) { w.push("O modelado ficou de fora: " + (A && A.message ? A.message : A) + "."); return { lista: v, avisos: w }; });
}
function n() {
if (c.rodando) return;
if (c.fonte === "arquivo" && !c.ids) { l(); return; }
if (!window.Ids) { UI.toast("A checagem não carregou. Feche e abra o BIM.", "erro"); return; }
c.rodando = true; c.res = null; i();
setTimeout(function () {
m().then(function (u) {
var v = { titulo: c.fonte === "anexo" ? Ids.ANEXO_TITULO : "IDS: " + c.idsNome, modelos: [], avisos: u.avisos, naoConferidos: null };
u.lista.forEach(function (w) {
try {
var x = Ids.modelo(w.bytes);
if (!x.ok) { v.avisos.push("\"" + w.nome + "\" não foi conferido: " + x.erro + "."); return; }
var y = c.fonte === "anexo" ? Ids.anexo(x, { eap: c.eap }) : Ids.conferir(x, c.ids);
if (y.naoConferidos) v.naoConferidos = y.naoConferidos;
v.modelos.push({ nome: w.nome, res: y, chaves: w.chaves || null });
} catch (z) { v.avisos.push("\"" + w.nome + "\" não foi conferido: " + (z && z.message ? z.message : z) + "."); }
});
if (!u.lista.length) v.avisos.push("Nenhum modelo para conferir: abra um IFC ou modele algo.");
c.res = v; c.rodando = false; i();
}).then(null, function (u) { c.rodando = false; i(); UI.toast("A checagem parou: " + (u && u.message ? u.message : u), "erro"); });
}, 60);
}
function o(u, v) {
if (u.chaves) return u.chaves[v] != null ? "edit:" + u.chaves[v] : null;
var w = (window.BIM && BIM.elementos) || [], x, y = null;
for (x = 0; x < w.length; x++) {
if (w[x].globalId !== v) continue;
if (w[x].arquivo === u.nome) return w[x].uid;
y = y || w[x].uid;
}
return y;
}
function p(u) {
var v = c.res && c.res.modelos[+u[0]], w = v && v.res.specs[+u[1]] && v.res.specs[+u[1]].falhas[+u[2]];
if (!w) return;
var x = o(v, w.guid);
var y = x ? BIM.selecionar([x], "trocar") : [];
if (x && y && y.length) { if (BIM.enquadrarUids) BIM.enquadrarUids([x]); }
else UI.toast("\"" + (w.nome || w.classe) + "\" não aparece no 3D (terreno, projeto, pavimento e ambiente não são peças desenhadas).", "aviso", 6000);
}
function q(u) {
var v = b._bimSel ? Store.obter(e(), "obras", b._bimSel) : null;
var w = String((v && v.nome) || "modelo").replace(/[\\\/:*?"<>|]+/g, "-");
return w + "-requisitos." + u;
}
function r() {
if (!c.res) return;
var u = { specs: [] };
c.res.modelos.forEach(function (v) { v.res.specs.forEach(function (w) { u.specs.push({ nome: v.nome + " — " + w.nome, status: w.status, motivo: w.motivo, falhas: w.falhas }); }); });
b._opBaixar(q("csv"), Ids.csv(u), "text/csv;charset=utf-8");
}
function s() {
var u = [], v = new Date().toISOString(), w = b._opMeta().autor || "OrçaPRO";
c.res.modelos.forEach(function (x) {
x.res.specs.forEach(function (y) {
if (y.status !== "falhou" && y.status !== "atencao") return;
var z = y.falhas.slice(0, 40).map(function (A) { return A.classe + " " + (A.nome || "(sem nome)") + " [" + A.guid + "]: " + A.motivos.join("; "); });
if (y.falhas.length > 40) z.push("… e mais " + (y.falhas.length - 40) + " peça(s): ver a planilha.");
u.push({ id: "ids:" + x.nome + ":" + y.nome, nome: y.nome + " — " + x.nome, autor: w, criadoEm: v,
camera: null, visibilidade: { isolados: y.falhas.map(function (A) { return A.guid; }).filter(Boolean), ocultos: [] },
comentarios: [{ autor: w, em: v, texto: c.res.titulo + "\n" + (y.motivo ? y.motivo + "\n" : "") + z.join("\n") }] });
});
});
return u;
}
function t() {
if (!c.res) return;
var u = BimBcf.exportar(s(), null);
if (!u.ok) { UI.toast("Nada a apontar: não há especificação com falta.", "aviso"); return; }
if (b._opBaixar(q("bcfzip"), u.bytes, "application/octet-stream")) UI.toast("BCF gravado com " + u.topicos + " assunto(s). Sem foto e sem ponto de vista de câmera: as peças vão marcadas pelo GlobalId.", "ok", 7000);
}
a.IdsUI = { pintar: i, _estado: c, _topicos: s };
if (typeof module !== "undefined" && module.exports) module.exports = a.IdsUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
