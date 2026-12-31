/*RA:0f391f004ddd3226910a1a6e39173891:84c974475e055693e3cf98196cd60852*/
(function (a) {
"use strict";
function b(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (t) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[t]; }); }
function c(s, t, u) { try { if (a.UI && UI.toast) UI.toast(s, t || "info", u); } catch (v) {} }
function d(s) { try { return a.Icones && Icones.get ? Icones.get(s, 15) : ""; } catch (t) { return ""; } }
function e() { return a.IAFamilia; }
function f(s) { return String(s || "").toLowerCase().normalize ? String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : String(s || "").toLowerCase(); }
var g = "Ilustração gerada por IA — não é projeto executivo";
var h = "bim_renders", i = "iarender:", j = "iarender:min:";
var k = [["16:9", 16 / 9], ["21:9", 21 / 9], ["3:2", 3 / 2], ["4:3", 4 / 3], ["5:4", 5 / 4], ["1:1", 1], ["4:5", 4 / 5], ["3:4", 3 / 4], ["2:3", 2 / 3], ["9:16", 9 / 16]];
var l = 1280, m = 4;
var n = "https://api.polyhaven.com", o = 30 * 1024 * 1024;
var p = {
mesa: ["table"], mesinha: ["table", "coffee"], escrivaninha: ["desk"], cadeira: ["chair"], poltrona: ["armchair", "chair"], sofa: ["sofa", "couch"],
banco: ["bench", "stool"], banqueta: ["stool"], cama: ["bed"], estante: ["shelf", "bookshelf"], prateleira: ["shelf"], armario: ["cabinet", "wardrobe"],
gaveteiro: ["drawer", "cabinet"], comoda: ["drawer", "dresser"], luminaria: ["lamp", "light"], lampada: ["lamp", "bulb"], abajur: ["lamp"], lustre: ["chandelier", "lamp"],
planta: ["plant"], plantas: ["plant"], vaso: ["vase", "pot", "potted"], arvore: ["tree"], arbusto: ["shrub", "bush"], grama: ["grass"], flor: ["flower"], flores: ["flower"],
palmeira: ["palm"], pedra: ["rock", "stone"], pedras: ["rock"], tapete: ["rug", "carpet"], quadro: ["frame", "painting"], espelho: ["mirror"], relogio: ["clock"],
livro: ["book"], livros: ["book"], caixa: ["box", "crate"], barril: ["barrel"], balde: ["bucket"], ferramenta: ["tool"], escada: ["ladder", "stairs"],
bicicleta: ["bicycle", "bike"], carro: ["car"], lixeira: ["bin", "trash"], cesto: ["basket"], garrafa: ["bottle"], prato: ["plate", "dish"], copo: ["glass", "cup"],
madeira: ["wood", "wooden"], metal: ["metal"], ferro: ["iron", "metal"], vidro: ["glass"], couro: ["leather"], tecido: ["fabric"], jardim: ["garden"], externo: ["outdoor"],
jantar: ["dining"], cozinha: ["kitchen"], escritorio: ["office"], banheiro: ["bathroom"], sala: ["living"], rustico: ["rustic"], antigo: ["vintage", "old"], moderno: ["modern"],
redondo: ["round"], redonda: ["round"], lateral: ["side"], centro: ["coffee"]
};
var q = { de: 1, da: 1, do: 1, das: 1, dos: 1, para: 1, com: 1, em: 1, e: 1, a: 1, o: 1, um: 1, uma: 1, lugares: 1, lugar: 1 };
var r = {
MARCA: g, ENT: h,
_rasc: null, _ctx: null, _phCache: null,
proporcaoDe: function (s, t) {
var u = (s > 0 && t > 0) ? s / t : 16 / 9, v = k[0], w = Infinity;
k.forEach(function (x) { var y = Math.abs(Math.log(u / x[1])); if (y < w) { w = y; v = x; } });
return { nome: v[0], razao: v[1] };
},
termos: function (s) {
var t = [];
f(s).split(/[^a-z0-9]+/).forEach(function (u) {
if (!u || q[u] || /^\d+$/.test(u)) return;
(p[u] || (u.length > 2 ? [u] : [])).forEach(function (v) { if (t.indexOf(v) < 0) t.push(v); });
});
return t;
},
pontuar: function (s, t) {
var u = f(s.name), v = (s.tags || []).map(f), w = (s.categories || []).map(f), x = f(s.description), y = 0, z = 0;
t.forEach(function (A) {
var B = 0;
if (u.indexOf(A) >= 0) B += 5;
if (v.indexOf(A) >= 0) B += 3; else if (v.some(function (C) { return C.indexOf(A) >= 0; })) B += 1;
if (w.indexOf(A) >= 0) B += 2;
if (x.indexOf(A) >= 0) B += 1;
if (B) z++;
y += B;
});
return z ? y + z * 4 : 0;
},
buscarEm: function (s, t, u) {
var v = this.termos(t), w = this, x = [];
if (!v.length) return [];
Object.keys(s || {}).forEach(function (y) {
var z = s[y]; if (!z || z.type !== 2) return;
var A = w.pontuar(z, v); if (A > 0) x.push({ id: y, nome: z.name || y, nota: A, miniatura: z.thumbnail_url || "", dimensoes: z.dimensions || null, poligonos: z.polycount || 0, autores: Object.keys(z.authors || {}) });
});
x.sort(function (y, z) { return z.nota - y.nota || String(y.nome).localeCompare(String(z.nome)); });
return x.slice(0, u || 12);
},
montarCorpo: function (s, t) {
var u = (s.objetos || []).filter(function (w) { return w.destino === "render" && String(w.descricao || "").trim(); });
var v = (s.objetos || []).filter(function (w) { return w.destino === "render" && w.imagem; }).slice(0, m)
.map(function (w) { return { imagem: w.imagem, descricao: String(w.descricao || "").trim() }; });
return { vista: t.vista, linhas: s.linhas !== false ? (t.linhas || "") : "", prompt: String(s.escopo || "").trim(),
referencias: v, objetos: u.map(function (w) { return String(w.descricao).trim(); }), proporcao: t.proporcao };
},
pendentesNoModelo: function (s) { return (s.objetos || []).filter(function (t) { return t.destino !== "render" && !t.colocado; }); },
textoMarca: function (s) {
var t = s && s.criadoEm ? new Date(s.criadoEm) : new Date();
return g + " · " + (s && s.modelo ? s.modelo + " · " : "") + t.toLocaleDateString("pt-BR") + " · OrçaPRO";
},
capturar: function () {
var s = a.BIM;
if (!s || !s.desenharQuadroEm) return { ok: false, erro: "O visualizador 3D não está aberto." };
var t = null; try { t = s.desenharQuadro ? s.desenharQuadro() : null; } catch (B) { t = null; }
var u = this.proporcaoDe(t && t.width, t && t.height);
var v = l, w = Math.round(l / u.razao);
var x = s.desenharQuadroEm("#dfe7ef", v, w);
if (!x || !x.width) return { ok: false, erro: "Não consegui capturar a vista 3D." };
var y = x.toDataURL("image/jpeg", 0.9), z = "";
try { var A = s.quadroLinhas ? s.quadroLinhas(v, w) : null; if (A && A.width) z = A.toDataURL("image/jpeg", 0.92); } catch (B) { z = ""; }
return { ok: true, vista: y, linhas: z, proporcao: u.nome, largura: v, altura: w };
},
_eid: function () { try { return (this._ctx && this._ctx.empresaId) ? this._ctx.empresaId() : Auth.empresaId(); } catch (s) { return ""; } },
lista: function (s) {
var t = []; try { t = Store.listar(this._eid(), h) || []; } catch (u) { t = []; }
return t.filter(function (u) { return !s || u.obraId === s; }).sort(function (u, v) { return String(v.criadoEm).localeCompare(String(u.criadoEm)); });
},
_miniatura: function (s) {
return new Promise(function (t) {
try {
var u = new Image();
u.onload = function () { try { var v = Math.min(1, 360 / u.width), w = document.createElement("canvas"); w.width = Math.round(u.width * v); w.height = Math.round(u.height * v); w.getContext("2d").drawImage(u, 0, 0, w.width, w.height); t({ min: w.toDataURL("image/jpeg", 0.8), w: u.width, h: u.height }); } catch (x) { t({ min: "", w: 0, h: 0 }); } };
u.onerror = function () { t({ min: "", w: 0, h: 0 }); };
u.src = s;
} catch (v) { t({ min: "", w: 0, h: 0 }); }
});
},
salvar: function (s, t) {
var u = this, v = "data:" + (s.imagem.mime || "image/jpeg") + ";base64," + s.imagem.data;
var w = "ren" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
return this._miniatura(v).then(function (x) {
var y = typeof Idb !== "undefined" && Idb.disponivel && Idb.disponivel();
var z = y ? Promise.all([Idb.set(i + w, v), x.min ? Idb.set(j + w, x.min) : Promise.resolve()]) : Promise.reject(new Error("sem IndexedDB"));
return z.then(function () {
var A = { id: w, obraId: t.obraId || "", prompt: String(t.prompt || "").slice(0, 2000), objetos: t.objetos || [], refs: t.refs || 0,
autor: t.autor || "", modelo: s.modelo || "", provedor: s.provider || "gemini", criadoEm: new Date().toISOString(),
mime: s.imagem.mime || "image/jpeg", largura: x.w, altura: x.h, bytes: Math.round(s.imagem.data.length * 3 / 4), ia: true, marca: g };
var B = false; try { B = !!Store.salvar(u._eid(), h, A); } catch (C) { B = false; }
if (!B) { try { Idb.del(i + w); Idb.del(j + w); } catch (C) {} return { ok: false, erro: "Não consegui registrar o render na galeria (armazenamento cheio?)." }; }
return { ok: true, reg: A, dataUrl: v };
}, function () {
u._soNaSessao = u._soNaSessao || {};
u._soNaSessao[w] = v;
return { ok: false, semIdb: true, reg: { id: w, obraId: t.obraId || "", prompt: t.prompt, modelo: s.modelo, criadoEm: new Date().toISOString(), autor: t.autor || "", ia: true, marca: g }, dataUrl: v };
});
});
},
imagem: function (s) {
if (this._soNaSessao && this._soNaSessao[s]) return Promise.resolve(this._soNaSessao[s]);
if (typeof Idb === "undefined" || !Idb.disponivel()) return Promise.resolve(null);
return Idb.get(i + s)["catch"](function () { return null; });
},
excluir: function (s) {
try { Store.excluir(this._eid(), h, s); } catch (t) {}
try { if (typeof Idb !== "undefined" && Idb.disponivel()) { Idb.del(i + s); Idb.del(j + s); } } catch (t) {}
},
pngComMarca: function (s, t) {
var u = this;
return new Promise(function (v, w) {
var x = new Image();
x.onload = function () {
try {
var y = Math.max(30, Math.round(x.height * 0.05)), z = document.createElement("canvas");
z.width = x.width; z.height = x.height + y;
var A = z.getContext("2d");
A.drawImage(x, 0, 0);
A.fillStyle = "#0b1a2b"; A.fillRect(0, x.height, z.width, y);
A.fillStyle = "#fbbf24"; A.font = "bold " + Math.round(y * 0.42) + "px Segoe UI, Arial";
A.textBaseline = "middle"; A.fillText(u.textoMarca(t), Math.round(y * 0.4), x.height + y / 2);
if (z.toBlob) z.toBlob(function (B) { B ? v(B) : w(new Error("PNG vazio")); }, "image/png");
else v(z.toDataURL("image/png"));
} catch (B) { w(B); }
};
x.onerror = function () { w(new Error("imagem ilegível")); };
x.src = s;
});
},
baixar: function (s) {
var t = this;
return this.imagem(s.id).then(function (u) {
if (!u) { c("A imagem deste render não está neste aparelho (ela fica só no aparelho que gerou).", "aviso"); return false; }
return t.pngComMarca(u, s).then(function (v) {
var w = typeof v === "string" ? v : URL.createObjectURL(v), x = document.createElement("a");
x.href = w; x.download = "render-ia-" + String(s.criadoEm || "").slice(0, 10) + "-" + s.id + ".png";
document.body.appendChild(x); x.click(); x.remove();
if (typeof v !== "string") setTimeout(function () { URL.revokeObjectURL(w); }, 5000);
t._ultimoDownload = { nome: x.download, tipo: typeof v === "string" ? "image/png" : v.type, bytes: typeof v === "string" ? v.length : v.size };
return true;
});
})["catch"](function (u) { c("Não consegui gerar o PNG: " + (u && u.message || u), "erro"); return false; });
},
phLista: function () {
var s = this;
if (this._phCache) return Promise.resolve(this._phCache);
return fetch(n + "/assets?t=models").then(function (t) { if (!t.ok) throw new Error("Poly Haven respondeu " + t.status); return t.json(); })
.then(function (t) { s._phCache = t || {}; return s._phCache; });
},
phBuscar: function (s) { var t = this; return this.phLista().then(function (u) { return t.buscarEm(u, s, 12); }); },
_b64: function (s) {
var t = new Uint8Array(s), u = "", v = 0x8000;
for (var w = 0; w < t.length; w += v) u += String.fromCharCode.apply(null, t.subarray(w, w + v));
return btoa(u);
},
phGltf: function (s, t) {
var u = this;
return fetch(n + "/files/" + encodeURIComponent(s)).then(function (v) { if (!v.ok) throw new Error("Poly Haven respondeu " + v.status); return v.json(); }).then(function (v) {
var w = v && v.gltf, x = null, y = [t || "1k", "1k", "2k", "4k"];
for (var z = 0; z < y.length && !x; z++) if (w && w[y[z]] && w[y[z]].gltf) x = w[y[z]].gltf;
if (!x || !x.url) throw new Error("esta peça não tem glTF na Poly Haven");
var A = x.include || {}, B = (x.size || 0);
Object.keys(A).forEach(function (C) { B += A[C].size || 0; });
if (B > o) throw new Error("a peça tem " + Math.round(B / 1048576) + " MB — grande demais para o modelo");
return fetch(x.url).then(function (C) { if (!C.ok) throw new Error("glTF não baixou (" + C.status + ")"); return C.text(); }).then(function (C) {
var D = JSON.parse(C), E = [];
function F(G, H) {
var I = G && G.uri; if (!I || /^data:/.test(I)) return;
var J = A[I] || A[decodeURIComponent(I)]; if (!J || !J.url) throw new Error("arquivo " + I + " não veio na lista da Poly Haven");
var K = /\.png$/i.test(I) ? "image/png" : (/\.jpe?g$/i.test(I) ? "image/jpeg" : H);
E.push(fetch(J.url).then(function (L) { if (!L.ok) throw new Error(I + " não baixou"); return L.arrayBuffer(); }).then(function (L) { G.uri = "data:" + K + ";base64," + u._b64(L); }));
}
(D.buffers || []).forEach(function (G) { F(G, "application/octet-stream"); });
(D.images || []).forEach(function (G) { F(G, "image/jpeg"); });
return Promise.all(E).then(function () { return JSON.stringify(D); });
});
});
},
phImportar: function (s) {
var t = a.BIM, u = this;
if (!t || !t.importarMalha) return Promise.resolve({ ok: false, erro: "O visualizador 3D não está aberto." });
var v = [0, 0, 0];
try {
var w = t.estadoVista ? t.estadoVista() : null, x = t.pavimentos2d ? t.pavimentos2d().caixa : null;
if (w && w.camera && w.camera.alvo) v = [w.camera.alvo[0], x ? x.min[1] : w.camera.alvo[1], w.camera.alvo[2]];
} catch (y) {}
return this.phGltf(s.id, "1k").then(function (y) {
return t.importarMalha(s.nome + " - Poly Haven (CC0).gltf", y, { unidade: "m", posicao: v, manterCamera: true, disciplina: "arquitetura" });
}).then(function (y) { if (y && y.ok) u._ultimaPeca = { id: s.id, mid: y.mid, posicao: v }; return y; }, function (y) { return { ok: false, erro: String(y && y.message || y) }; });
},
abrir: function (s) {
var t = this;
this._ctx = s || this._ctx || {};
if (!a.UI || !UI.modal) return;
var u = this.capturar();
if (!u.ok) { c(u.erro, "erro"); return; }
this._cap = u;
var v = this._rasc = this._rasc || { escopo: "", objetos: [], linhas: true };
var w = '<div class="iar" data-ia="render">' +
'<div style="position:relative;margin-bottom:8px"><img id="iar-prev" src="' + u.vista + '" alt="Vista atual" style="width:100%;max-height:220px;object-fit:contain;border-radius:8px;background:#dfe7ef">' +
'<span style="position:absolute;left:8px;bottom:8px;background:rgba(11,26,43,.8);color:#fff;font-size:11px;padding:2px 8px;border-radius:10px">Vista atual · ' + b(u.proporcao) + "</span></div>" +
'<p class="muted" style="margin:0 0 6px;font-size:12px">A IA mantém o enquadramento, as paredes e as aberturas desta vista e troca as cores do BIM por materiais, luz e entorno. Ajuste a câmera antes de abrir, se quiser outro ângulo.</p>' +
'<div class="field"><label>Escopo do render</label><textarea id="iar-escopo" rows="3" maxlength="2000" placeholder="Ex.: fim de tarde, paisagismo tropical, mesa de madeira maciça para 6 lugares, piso de porcelanato claro">' + b(v.escopo) + "</textarea></div>" +
'<label style="display:flex;gap:6px;align-items:center;font-size:12px"><input type="checkbox" id="iar-linhas"' + (v.linhas !== false ? " checked" : "") + "> Mandar também a vista em linhas (guia da forma)</label>" +
'<div style="margin-top:10px"><b style="font-size:12.5px">Objetos e referências</b> <small class="muted">(até ' + m + ")</small></div>" +
'<div id="iar-objs"></div>' +
'<button class="btn sm" data-iar="add-obj">+ Objeto</button>' +
'<p class="muted" style="font-size:11px;margin:6px 0 0"><b>Só no render</b>: vai no pedido à IA (a foto vira referência). <b>No modelo</b>: entra no BIM antes — modelo 3D livre (CC0) da Poly Haven ou família por IA.</p>' +
'<div id="iar-cota" class="muted" style="font-size:11.5px;margin-top:6px"></div>' +
'<div id="iar-msg" style="margin-top:6px"></div>' +
'<p style="font-size:11px;margin:8px 0 0;color:#b45309">' + b(g) + ".</p></div>";
var x = [
{ texto: "Fechar", classe: "ghost", onClick: function () { t._lerForm(); UI.fecharModal(); } },
{ texto: "Galeria da obra", onClick: function () { t._lerForm(); t.galeria(t._ctx); } }
];
if (a.IAAcabamento) x.push({ texto: "Acabamento com IA", onClick: function () { t._lerForm(); IAAcabamento.abrir(t._ctx); } });
x.push({ texto: "Renderizar", classe: "primary", onClick: function () { t._renderizar(this); } });
UI.modal(d("camera") + " Renderizar com IA", w, x);
this._pintarObjetos();
var y = e();
if (y) y.cota().then(function (z) { var A = document.getElementById("iar-cota"); if (A) A.textContent = y.textoCota(z, "render"); });
},
_lerForm: function () {
var s = this._rasc; if (!s) return;
var t = document.getElementById("iar-escopo"); if (t) s.escopo = t.value;
var u = document.getElementById("iar-linhas"); if (u) s.linhas = !!u.checked;
Array.prototype.forEach.call(document.querySelectorAll("#iar-objs .iar-obj"), function (v) {
var w = s.objetos[+v.getAttribute("data-i")]; if (!w) return;
var x = v.querySelector('[data-iar="desc"]'), y = v.querySelector('[data-iar="destino"]');
if (x) w.descricao = x.value; if (y) w.destino = y.value;
});
},
_pintarObjetos: function () {
var s = this, t = this._rasc, u = document.getElementById("iar-objs");
if (!t || !u) return;
var v = { render: "Só no render", polyhaven: "No modelo: Poly Haven (CC0)", familia: "No modelo: família por IA" };
u.innerHTML = t.objetos.map(function (x, y) {
return '<div class="iar-obj" data-i="' + y + '" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:4px 0;padding:6px;border:1px solid #cbd5e1;border-radius:8px">' +
(x.imagem ? '<img src="' + b(x.imagem) + '" alt="" style="width:52px;height:40px;object-fit:cover;border-radius:6px">' : "") +
'<input data-iar="desc" placeholder="ex.: mesa de madeira maciça 6 lugares" value="' + b(x.descricao || "") + '" style="flex:1;min-width:160px">' +
'<select data-iar="destino"' + (x.colocado ? " disabled" : "") + ">" + Object.keys(v).map(function (z) { return '<option value="' + z + '"' + (z === x.destino ? " selected" : "") + ">" + v[z] + "</option>"; }).join("") + "</select>" +
'<label class="btn sm" style="position:relative;overflow:hidden">Foto<input type="file" accept="image/png,image/jpeg,image/webp" data-iar="foto" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label>' +
(x.destino !== "render" ? (x.colocado ? '<span class="iar-ok" style="font-size:11.5px;color:#15803d">No modelo: ' + b(x.colocado.nome || "") + "</span>" : '<button class="btn sm primary" data-iar="colocar">Colocar no modelo</button>') : "") +
'<button class="btn sm ghost" data-iar="tirar" title="Tirar">Tirar</button></div>';
}).join("");
u.onchange = function (x) {
var y = x.target, z = y.closest && y.closest(".iar-obj"); if (!z) return;
var A = t.objetos[+z.getAttribute("data-i")]; if (!A) return;
if (y.getAttribute("data-iar") === "destino") { s._lerForm(); s._pintarObjetos(); }
if (y.getAttribute("data-iar") === "foto" && y.files && y.files[0] && e()) {
e().lerArquivo(y.files[0]).then(function (B) { return e().reduzir(B, 1024); }).then(function (B) { if (B) { s._lerForm(); A.imagem = B; s._pintarObjetos(); } });
}
};
var w = document.querySelector('[data-iar="add-obj"]');
if (w) w.onclick = function () {
s._lerForm();
if (t.objetos.length >= m) { c("No máximo " + m + " objetos por render.", "aviso"); return; }
t.objetos.push({ descricao: "", destino: "render", imagem: "", colocado: null }); s._pintarObjetos();
};
u.onclick = function (x) {
var y = x.target.closest ? x.target.closest("[data-iar]") : null; if (!y) return;
var z = y.getAttribute("data-iar"), A = y.closest(".iar-obj"), B = A ? +A.getAttribute("data-i") : -1;
if (z === "tirar") { s._lerForm(); t.objetos.splice(B, 1); s._pintarObjetos(); }
else if (z === "colocar") { s._lerForm(); s._colocar(t.objetos[B]); }
};
},
_msg: function (s) { var t = document.getElementById("iar-msg"); if (t) t.innerHTML = s; },
_colocar: function (s) {
var t = this;
if (!s) return;
if (!String(s.descricao || "").trim()) { this._msg('<div class="fe-erro">Escreva o que é o objeto antes de colocar no modelo.</div>'); return; }
if (s.destino === "polyhaven") { this.escolherPolyhaven(s); return; }
var u = e(); if (!u) { c("A família por IA não carregou.", "erro"); return; }
u.abrir({ pedidoInicial: s.descricao, imagensIniciais: s.imagem ? [{ dados: s.imagem, papel: "foto" }] : [],
abrirEditor: this._ctx.abrirEditor,
aoGerar: function (v) { s.colocado = { fonte: "familia-ia", famId: v.id, nome: v.nome }; c("Coloque a família no modelo pelo editor (Colocar no modelo) e volte a Renderizar com IA.", "info", 6000); } });
},
escolherPolyhaven: function (s) {
var t = this;
UI.modal(d("buscar") + " Modelo 3D livre (CC0) — Poly Haven", '<div data-ia="polyhaven">' +
'<div style="display:flex;gap:6px"><input id="iar-ph-q" value="' + b(s.descricao) + '" style="flex:1"><button class="btn sm primary" data-iar="ph-buscar">Buscar</button></div>' +
'<p class="muted" style="font-size:11.5px;margin:6px 0">Modelos da <b>Poly Haven</b>, licença <b>CC0</b> (domínio público, uso comercial livre). A peça entra no ponto que a vista olha, no chão do modelo, com "Poly Haven (CC0)" no nome.</p>' +
'<div id="iar-ph-res" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px"></div><div id="iar-ph-msg"></div></div>', [
{ texto: "Voltar ao render", classe: "ghost", onClick: function () { t.abrir(t._ctx); } }
]);
function u() {
var w = String((document.getElementById("iar-ph-q") || {}).value || "");
var x = document.getElementById("iar-ph-res"), y = document.getElementById("iar-ph-msg");
if (x) x.innerHTML = '<p class="muted">Buscando na Poly Haven…</p>';
t.phBuscar(w).then(function (z) {
t._phUltima = z;
if (!x) return;
if (!z.length) { x.innerHTML = '<p class="muted">Nada na Poly Haven para "' + b(w) + '". Tente uma palavra só (mesa, cadeira, vaso, planta) ou use a família por IA.</p>'; return; }
x.innerHTML = z.map(function (A, B) {
var C = A.dimensoes ? (A.dimensoes.map(function (D) { return (D / 1000).toFixed(2).replace(".", ","); }).join(" × ") + " m") : "";
return '<div class="iar-ph" data-i="' + B + '" style="border:1px solid #cbd5e1;border-radius:8px;padding:6px;font-size:11.5px">' +
(A.miniatura ? '<img src="' + b(A.miniatura) + '" alt="" style="width:100%;height:96px;object-fit:contain;background:#f1f5f9;border-radius:6px">' : "") +
"<b>" + b(A.nome) + '</b><br><span class="muted">' + b(C) + " · CC0 · Poly Haven</span><br>" +
'<button class="btn sm primary" data-iar="ph-importar" style="margin-top:4px">Importar</button></div>';
}).join("");
})["catch"](function (z) { if (x) x.innerHTML = ""; if (y) y.innerHTML = '<div class="fe-erro">Não consegui falar com a Poly Haven (' + b(z && z.message || z) + ").</div>"; });
}
var v = document.querySelector('[data-ia="polyhaven"]');
if (v) v.onclick = function (w) {
var x = w.target.closest ? w.target.closest("[data-iar]") : null; if (!x) return;
if (x.getAttribute("data-iar") === "ph-buscar") u();
if (x.getAttribute("data-iar") === "ph-importar") {
var y = (t._phUltima || [])[+x.closest(".iar-ph").getAttribute("data-i")]; if (!y) return;
x.disabled = true; x.textContent = "Baixando…";
t.phImportar(y).then(function (z) {
if (!z || !z.ok) { x.disabled = false; x.textContent = "Importar"; var A = document.getElementById("iar-ph-msg"); if (A) A.innerHTML = '<div class="fe-erro">Não importei: ' + b(z && z.erro || "erro") + "</div>"; return; }
s.colocado = { fonte: "polyhaven", id: y.id, nome: y.nome, mid: z.mid };
c("\"" + y.nome + "\" entrou no modelo (Poly Haven, CC0).", "ok", 5000);
t.abrir(t._ctx);
});
}
};
u();
},
_renderizar: function (s) {
var t = this, u = this._rasc, v = this._ctx || {};
if (!u || this._enviando) return;
this._lerForm();
if (String(u.escopo || "").trim().length < 3) { this._msg('<div class="fe-erro">Escreva o escopo do render (luz, paisagismo, materiais, objetos).</div>'); return; }
var w = this.pendentesNoModelo(u);
if (w.length) { this._msg('<div class="fe-erro">"' + b(w[0].descricao || "objeto") + '" está marcado para entrar no modelo: clique Colocar no modelo ou troque para Só no render.</div>'); return; }
var x = this.capturar();
if (!x.ok) { this._msg('<div class="fe-erro">' + b(x.erro) + "</div>"); return; }
var y = this.montarCorpo(u, x), z = e();
if (!z) { c("O módulo de IA não carregou.", "erro"); return; }
this._enviando = true; if (s) s.disabled = true;
this._msg('<div class="muted">Renderizando com IA… pode levar até 2 minutos.</div>');
z.post("/ia/render", y, 120000).then(function (A) {
t._enviando = false; if (s) s.disabled = false;
if (A.status !== 200 || !A.j || !A.j.ok || !A.j.imagem || !A.j.imagem.data) { t._msg('<div class="fe-erro">' + b(z.recado(A, "o render por IA")) + "</div>"); return; }
return t.salvar(A.j, { obraId: v.obraId || "", prompt: y.prompt, objetos: y.objetos, refs: y.referencias.length, autor: v.autor || "" }).then(function (B) {
if (B.semIdb) c("Este navegador não guarda imagens (janela anônima?): o render aparece agora e dá para baixar, mas não fica na galeria.", "aviso", 7000);
else if (!B.ok) { t._msg('<div class="fe-erro">' + b(B.erro) + "</div>"); return; }
u.escopo = y.prompt;
t.mostrar(B.reg, B.dataUrl, A.j.cota);
});
});
},
mostrar: function (s, t, u) {
var v = this;
UI.modal(d("camera") + " Render por IA", '<div data-ia="resultado" data-modal-largo="1">' +
'<div style="text-align:center"><div style="position:relative;display:inline-block;max-width:100%"><img id="iar-img" src="' + b(t) + '" alt="Render por IA" style="display:block;max-width:100%;max-height:58vh;border-radius:8px">' +
'<span class="iar-marca" style="position:absolute;left:0;right:0;bottom:0;background:rgba(11,26,43,.82);color:#fbbf24;font-size:12px;font-weight:600;padding:6px 10px;border-radius:0 0 8px 8px;text-align:left">' + b(g) + "</span></div></div>" +
'<p style="font-size:12px;margin:8px 0 0"><b>Escopo:</b> ' + b(s.prompt || "") + "</p>" +
'<p class="muted" style="font-size:11.5px;margin:4px 0 0">' + b(new Date(s.criadoEm).toLocaleString("pt-BR")) + " · " + b(s.autor || "") + " · modelo de IA: " + b(s.modelo || "") +
(u ? " · " + b(u.usado + " de " + u.teto + " renders no mês") : "") + "</p></div>", [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Galeria da obra", onClick: function () { v.galeria(v._ctx); } },
{ texto: "Outro render", onClick: function () { v.abrir(v._ctx); } },
{ texto: "Baixar PNG", classe: "primary", onClick: function () { v.baixar(s); } }
]);
},
galeria: function (s) {
var t = this;
this._ctx = s || this._ctx || {};
var u = this.lista(this._ctx.obraId || "");
var v = '<div data-ia="galeria">' + (u.length ? '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px">' + u.map(function (x) {
return '<div class="iar-card" data-id="' + b(x.id) + '" style="border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;font-size:11.5px">' +
'<div style="position:relative;background:#e2e8f0;height:110px"><img data-min="' + b(x.id) + '" alt="" style="width:100%;height:110px;object-fit:cover">' +
'<span class="iar-marca" style="position:absolute;left:0;right:0;bottom:0;background:rgba(11,26,43,.82);color:#fbbf24;font-size:10px;padding:2px 6px">Gerada por IA — não é projeto executivo</span></div>' +
'<div style="padding:6px"><div style="max-height:32px;overflow:hidden">' + b(x.prompt || "") + '</div><div class="muted">' + b(new Date(x.criadoEm).toLocaleDateString("pt-BR")) + " · " + b(x.autor || "") + " · " + b(x.modelo || "") + "</div>" +
'<div style="display:flex;gap:4px;margin-top:4px"><button class="btn sm" data-iar="ver">Ver</button><button class="btn sm" data-iar="baixar">PNG</button><button class="btn sm ghost" data-iar="excluir">Excluir</button></div></div></div>';
}).join("") + "</div>" : '<p class="muted">Nenhum render desta obra ainda. Abra a vista que quer e use Renderizar com IA.</p>') +
'<p class="muted" style="font-size:11px;margin:8px 0 0">As imagens ficam neste aparelho; a lista guarda o escopo, a data, o autor e o modelo de IA de cada uma.</p></div>';
UI.modal(d("camera") + " Galeria de renders da obra", v, [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Novo render", classe: "primary", onClick: function () { t.abrir(t._ctx); } }
]);
u.forEach(function (x) {
if (typeof Idb === "undefined" || !Idb.disponivel()) return;
Idb.get(j + x.id).then(function (y) { var z = document.querySelector('img[data-min="' + x.id + '"]'); if (z && y) z.src = y; })["catch"](function () {});
});
var w = document.querySelector('[data-ia="galeria"]');
if (w) w.onclick = function (x) {
var y = x.target.closest ? x.target.closest("[data-iar]") : null; if (!y) return;
var z = y.closest(".iar-card").getAttribute("data-id"), A = u.filter(function (C) { return C.id === z; })[0]; if (!A) return;
var B = y.getAttribute("data-iar");
if (B === "baixar") t.baixar(A);
else if (B === "ver") t.imagem(z).then(function (C) { if (C) t.mostrar(A, C); else c("A imagem deste render não está neste aparelho.", "aviso"); });
else if (B === "excluir" && a.confirm("Excluir este render da galeria?")) { t.excluir(z); t.galeria(t._ctx); }
};
}
};
a.IARender = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
