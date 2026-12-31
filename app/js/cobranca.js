/*RA:14a1622f1900d65fc48253beb410c05a:9c4f572ca083aab555f463cb78b5c7b2*/
(function (a) {
"use strict";
var b = "orcapro:cobranca";
var c = "cobranca-aviso";
var d = 60000;
var e = d / 2;
var f = 15;
function g() { return new Date().getTime(); }
function h(k) { return (k < 10 ? "0" : "") + k; }
function i(k, l, m) {
var n = document.createElement(k);
if (l) {
for (var o in l) {
if (!Object.prototype.hasOwnProperty.call(l, o)) continue;
if (o === "className") n.className = l[o]; else n.setAttribute(o, l[o]);
}
}
if (m != null) n.textContent = String(m);
return n;
}
var j = {
REF_LEN: 16,
brl: function (k) {
var l = Math.round((Number(k) || 0) * 100), m = l < 0;
if (m) l = -l;
var n = String(Math.floor(l / 100)), o = String(l % 100);
if (o.length < 2) o = "0" + o;
n = n.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (m ? "-" : "") + "R$ " + n + "," + o;
},
dataBR: function (k) {
var l = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(k || ""));
return l ? l[3] + "/" + l[2] + "/" + l[1] : "";
},
_dh: function (k) {
var l = new Date(Number(k) || 0);
return { data: h(l.getDate()) + "/" + h(l.getMonth() + 1) + "/" + l.getFullYear(), hora: h(l.getHours()) + "h" + h(l.getMinutes()) };
},
urlSegura: function (k) { k = String(k || ""); return /^https:\/\/([a-z0-9-]+\.)*asaas\.com\//i.test(k) ? k : ""; },
_numeroDe: function (k) { var l = /Parcela\s+(\d+)/i.exec(String(k || "")); return l ? l[1] : ""; },
_juntar: function (k) { return k.length <= 1 ? k.join("") : k.slice(0, -1).join(", ") + " e " + k[k.length - 1]; },
_textoEquipe: function (k) {
var l = k.estado === "suspensa", m = k.prazoEm ? this._dh(k.prazoEm) : null;
var n = "Os dados ficam preservados e o acesso volta automaticamente quando o pagamento for regularizado.";
var o, p;
if (l) o = "LICENÇA DA EQUIPE SUSPENSA POR PAGAMENTO EM ATRASO";
else if (m) o = "ATENÇÃO: LICENÇA DA EQUIPE SERÁ SUSPENSA EM " + m.data + " ÀS " + m.hora;
else o = "ATENÇÃO: LICENÇA DA EQUIPE COM PAGAMENTO EM ATRASO";
if (l) p = (m ? "Desde " + m.data + " às " + m.hora + ", o" : "O") + " sistema não salva nem exporta neste acesso. " + n;
else if (m) p = "Sem a regularização até a data acima, o sistema para de salvar e exportar neste acesso. " + n;
else p = "Sem a regularização, o sistema pode parar de salvar e exportar neste acesso. " + n;
return {
titulo: o,
saudacao: "",
intro: "A licença de equipe a que este acesso pertence tem pagamento em atraso com quem a contratou.",
linhas: [],
total: "",
consequencia: p,
instrucao: "Para regularizar, fale com quem contratou a licença da sua equipe.",
assinatura: "RA Engenharia — Setor Financeiro"
};
},
texto: function (k) {
k = k || {};
if (k.equipe) return this._textoEquipe(k);
var l = this, m = k.estado === "suspensa";
var n = (k.parcelas || []).map(function (u) { return l._numeroDe(u.rotulo); }).filter(Boolean);
var o = k.produto ? "da licença " + k.produto : "da sua licença do OrçaPRO";
var p = k.prazoEm ? this._dh(k.prazoEm) : null;
var q, r, s;
if (m) q = "LICENÇA SUSPENSA POR FALTA DE PAGAMENTO";
else if (p) q = "ATENÇÃO: LICENÇA SERÁ SUSPENSA EM " + p.data + " ÀS " + p.hora;
else q = "ATENÇÃO: PARCELAS EM ATRASO — LICENÇA SUJEITA A SUSPENSÃO";
if (n.length > 1) r = "As parcelas " + this._juntar(n) + " " + o + " estão vencidas e não foram pagas:";
else if (n.length === 1) r = "A parcela " + n[0] + " " + o + " está vencida e não foi paga:";
else r = "Há parcelas " + o + " vencidas e não pagas:";
var t = "Os dados ficam preservados e o acesso volta automaticamente quando o pagamento compensar.";
if (m) s = (p ? "Desde " + p.data + " às " + p.hora + ", o" : "O") + " sistema não salva nem exporta em nenhum computador da empresa. " + t;
else if (p) s = "Sem a regularização até a data acima, o sistema para de salvar e exportar em todos os computadores da empresa. " + t;
else s = "Sem a regularização em até " + (Number(k.horas) || 24) + " horas, o sistema para de salvar e exportar em todos os computadores da empresa. " + t;
return {
titulo: q,
saudacao: k.empresa ? String(k.empresa) + "," : "",
intro: r,
linhas: (k.parcelas || []).map(function (u) {
return String(u.rotulo || "Parcela") + " — " + l.brl(u.valor) + " — venceu em " + l.dataBR(u.venc);
}),
total: "Total vencido: " + this.brl(k.totalVencido),
consequencia: s,
instrucao: k.respondido ? "Sua resposta já chegou ao setor financeiro." : "Informe abaixo o motivo do atraso ou a data prevista de pagamento.",
assinatura: "RA Engenharia — Setor Financeiro"
};
},
aplicar: function (k, l, m, n) {
var o = {}, p;
if (k && k.chaveRef === m) { for (p in k) { if (Object.prototype.hasOwnProperty.call(k, p)) o[p] = k[p]; } }
o.chaveRef = m;
if (!l || l.ok !== true || l.v !== 1) return o;
o.aviso = l.aviso || null;
o.suspensa = !!(l.aviso && l.aviso.estado === "suspensa");
o.atualizadoEm = n;
return o;
},
deveExibir: function (k, l, m, n) {
if (!l || !l.id) return false;
if (l.equipe) return !!n;
k = k || {};
var o = !!l.respondido || k.respondidoId === l.id;
if (o) return !!(n && l.estado === "suspensa");
if (n) return true;
var p = (k.exibidoId === l.id) ? (Number(k.ultimaExibicao) || 0) : 0;
return m - p >= (Number(l.repetirMin) || 5) * 60000 - e;
},
_ler: function () { try { return JSON.parse(localStorage.getItem(b) || "null"); } catch (k) { return null; } },
_gravar: function (k) { try { localStorage.setItem(b, JSON.stringify(k)); } catch (l) {} },
_chave: function () {
if (typeof Licenca === "undefined") return "";
try { var k = Licenca.status(); if (!k || k.trial) return ""; } catch (l) { return ""; }
return Licenca.chave ? String(Licenca.chave() || "") : "";
},
_post: function (k, l) {
var m = (typeof Licenca !== "undefined" && Licenca._servidor) ? Licenca._servidor() : "";
if (!m || typeof fetch === "undefined") return Promise.reject(new Error("sem servidor"));
return fetch(m + k, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(l) })
.then(function (n) { return n.json(); });
},
consultar: function (k) {
var l = this, m = this._chave();
if (!m || this._consultando) return;
var n = g(), o = m.slice(-this.REF_LEN);
var p = this._ler() || {};
if (p.chaveRef !== o) p = { chaveRef: o };
var q = typeof document !== "undefined" && document.hidden;
var r = ((p.aviso && Number(p.aviso.repetirMin)) || 5) * 60000;
var s = !q && (!!k || n - (Number(p.ultimaExibicao) || 0) >= r - e);
this._consultando = true; this._ultimaConsulta = n;
this._post("/api/licenca/aviso", { licenca: m, deviceId: Licenca.deviceId(), exibindo: s })
.then(function (t) {
l._consultando = false;
var u = l.aplicar(l._ler(), t, o, g());
l._gravar(u);
if (u.aviso) { if (s && l.deveExibir(u, u.aviso, g(), k)) l.mostrar(u.aviso); }
else if (t && t.ok === true) l.fechar();
}, function () { l._consultando = false; });
},
iniciar: function () {
if (this._ligado || typeof window === "undefined" || !this._chave()) return;
this._ligado = true;
var k = this;
this.consultar(true);
this._timer = setInterval(function () { k._tick(); }, d);
try { document.addEventListener("visibilitychange", function () { if (!document.hidden) k._tick(); }); } catch (l) {}
},
_tick: function () {
if (typeof document !== "undefined" && document.hidden) return;
var k = this._ler() || {};
var l = k.aviso ? ((Number(k.aviso.repetirMin)) || 5) : f;
if (g() - (this._ultimaConsulta || 0) >= l * 60000) this.consultar(false);
},
mostrarAgora: function () {
var k = this._ler() || {};
if (k.aviso) { this.mostrar(k.aviso); return true; }
return false;
},
responder: function (k, l, m) {
var n = this, o = this._chave();
if (!o) { m({ ok: false, erro: "Licença não encontrada neste aparelho." }); return; }
var p = "";
try { var q = (typeof Auth !== "undefined" && Auth.usuario) ? Auth.usuario() : null; p = q ? String(q.nome || q.email || "") : ""; } catch (r) {}
this._post("/api/licenca/aviso/resposta", { licenca: o, deviceId: Licenca.deviceId(), avisoId: k.id, texto: l, usuario: p })
.then(function (r) {
if (r && r.ok) {
var s = n._ler() || {};
s.respondidoId = k.id;
if (s.aviso && s.aviso.id === k.id) s.aviso.respondido = true;
n._gravar(s);
}
m(r || { ok: false, erro: "Resposta inesperada do servidor." });
}, function () {
m({ ok: false, erro: "Sem conexão com o servidor. Verifique a internet e tente de novo — o texto continua aqui." });
});
},
fechar: function () {
if (this._contador) { clearInterval(this._contador); this._contador = null; }
var k = (typeof document !== "undefined") ? document.getElementById(c) : null;
if (k && k.parentNode) k.parentNode.removeChild(k);
},
_css: function () {
if (document.getElementById("cobranca-css")) return;
var k = i("style", { id: "cobranca-css" });
k.textContent =
"#cobranca-aviso{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;background:rgba(8,15,25,.72);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif}" +
"#cobranca-aviso .cob-card{background:#fff;color:#1f2937;width:100%;max-width:580px;max-height:100%;overflow:auto;box-sizing:border-box;border-radius:12px;border-top:6px solid #b91c1c;box-shadow:0 20px 60px rgba(0,0,0,.45);padding:22px 24px 16px;outline:none}" +
"#cobranca-aviso .cob-card.suspensa{border-top-color:#7f1d1d}" +
"#cobranca-aviso h2{margin:0 0 14px;font-size:17px;line-height:1.35;font-weight:600;color:#b91c1c;letter-spacing:.2px}" +
"#cobranca-aviso .cob-card.suspensa h2{color:#7f1d1d}" +
"#cobranca-aviso .cob-corpo p{margin:0 0 10px;font-size:14px;line-height:1.5}" +
"#cobranca-aviso .cob-saud{font-weight:600}" +
"#cobranca-aviso .cob-parcelas{margin:0 0 8px;padding-left:20px;font-size:14px;line-height:1.65}" +
"#cobranca-aviso .cob-total{font-weight:600;font-size:15px}" +
"#cobranca-aviso .cob-pagar{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 14px}" +
"#cobranca-aviso .cob-btn{display:inline-flex;align-items:center;justify-content:center;min-height:38px;padding:8px 16px;border-radius:8px;font-size:14px;font-weight:600;border:1px solid transparent;cursor:pointer;text-decoration:none;font-family:inherit;box-sizing:border-box}" +
"#cobranca-aviso .cob-btn-pagar{background:#15803d;color:#fff}" +
"#cobranca-aviso .cob-btn-enviar{background:#1d4ed8;color:#fff}" +
"#cobranca-aviso .cob-btn-enviar[disabled]{background:#9ca3af;cursor:not-allowed}" +
"#cobranca-aviso .cob-btn-fechar{background:#fff;color:#374151;border-color:#d1d5db}" +
"#cobranca-aviso .cob-btn:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}" +
"#cobranca-aviso .cob-lbl{display:block;font-size:13.5px;font-weight:600;margin:4px 0 6px;color:#374151}" +
"#cobranca-aviso textarea{width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;font:inherit;font-size:14px;resize:vertical;min-height:70px;color:#111827;background:#fff}" +
"#cobranca-aviso .cob-resp{display:flex;align-items:center;gap:10px;margin:8px 0 4px;flex-wrap:wrap}" +
"#cobranca-aviso .cob-status{font-size:13px;color:#4b5563}" +
"#cobranca-aviso .cob-status.ok{color:#15803d}#cobranca-aviso .cob-status.erro{color:#b91c1c}" +
"#cobranca-aviso .cob-rodape{display:flex;align-items:center;gap:12px;flex-wrap:wrap;border-top:1px solid #e5e7eb;margin-top:14px;padding-top:12px}" +
"#cobranca-aviso .cob-assin{font-size:12.5px;color:#6b7280;flex:1;min-width:180px}" +
"#cobranca-aviso .cob-contador{font-size:12.5px;color:#6b7280}";
document.head.appendChild(k);
},
_assinatura: function (k) {
var l = this;
try {
return JSON.stringify([String(k.id || ""), String(k.estado || ""), this.texto(k),
(k.parcelas || []).map(function (m) { return l.urlSegura(m && m.url); })]);
} catch (m) { return "sem-assinatura-" + g(); }
},
mostrar: function (k) {
if (!k || typeof document === "undefined" || !document.body) return;
var l = this;
var m = document.getElementById(c), n = document.getElementById("cob-motivo");
var o = !!(m && n && !n.readOnly &&
(String(n.value || "").trim() || document.activeElement === n));
var p = !!(m && m.getAttribute("data-id") === String(k.id));
var q = this._assinatura(k);
var r = !!(m && m.getAttribute("data-enviando"));
if (p && (r || (o && m.getAttribute("data-assin") === q))) {
var s = this._ler() || {};
s.exibidoId = k.id; s.ultimaExibicao = g();
this._gravar(s);
return;
}
var t = (o && p) ? String(n.value || "") : "";
var u = !!(n && document.activeElement === n);
var v = this.texto(k);
this.fechar();
this._css();
var w = !!k.respondido || ((this._ler() || {}).respondidoId === k.id);
var x = i("div", { id: c, role: "alertdialog", "aria-modal": "true", "aria-labelledby": "cob-titulo", "aria-describedby": "cob-corpo",
"data-id": String(k.id || ""), "data-estado": String(k.estado || ""), "data-assin": q });
var y = i("div", { className: "cob-card" + (k.estado === "suspensa" ? " suspensa" : ""), tabindex: "-1" });
y.appendChild(i("h2", { id: "cob-titulo" }, v.titulo));
var z = i("div", { id: "cob-corpo", className: "cob-corpo" });
if (v.saudacao) z.appendChild(i("p", { className: "cob-saud" }, v.saudacao));
z.appendChild(i("p", null, v.intro));
if (v.linhas.length) {
var A = i("ul", { className: "cob-parcelas" });
v.linhas.forEach(function (N) { A.appendChild(i("li", null, N)); });
z.appendChild(A);
}
if (v.total) z.appendChild(i("p", { className: "cob-total" }, v.total));
z.appendChild(i("p", null, v.consequencia));
y.appendChild(z);
var B = i("div", { className: "cob-pagar" });
(k.parcelas || []).forEach(function (N) {
var O = l.urlSegura(N.url);
if (!O) return;
B.appendChild(i("a", { href: O, target: "_blank", rel: "noopener noreferrer", className: "cob-btn cob-btn-pagar" }, "Pagar parcela " + l._numeroDe(N.rotulo)));
});
if (B.childNodes.length) y.appendChild(B);
var C = null;
if (!w && !k.equipe) {
y.appendChild(i("label", { "for": "cob-motivo", className: "cob-lbl" }, v.instrucao));
C = i("textarea", { id: "cob-motivo", maxlength: "1000", rows: "3", placeholder: "Ex.: pagamento previsto para o dia 15; ou: já pagamos no dia 10." });
y.appendChild(C);
var D = i("div", { className: "cob-resp" });
var E = i("button", { type: "button", className: "cob-btn cob-btn-enviar", disabled: "disabled" }, "Enviar resposta");
var F = i("span", { className: "cob-status", "aria-live": "polite" }, "");
D.appendChild(E); D.appendChild(F);
y.appendChild(D);
C.addEventListener("input", function () {
if (C.readOnly) return;
if (String(C.value || "").trim().length >= 10) E.removeAttribute("disabled"); else E.setAttribute("disabled", "disabled");
});
if (t) { C.value = t; if (t.trim().length >= 10) E.removeAttribute("disabled"); }
E.addEventListener("click", function () {
var N = String(C.value || "").trim();
if (N.length < 10) return;
E.setAttribute("disabled", "disabled");
F.className = "cob-status"; F.textContent = "Enviando…";
x.setAttribute("data-enviando", "1");
C.setAttribute("readonly", "readonly");
l.responder(k, N, function (O) {
if (!x.parentNode) return;
x.removeAttribute("data-enviando");
if (O && (O.ok || O.encerrada)) {
F.className = "cob-status ok";
F.textContent = O.ok ? "Resposta enviada ao setor financeiro. Obrigado." : (O.erro || "");
C.setAttribute("readonly", "readonly");
setTimeout(function () { if (x.parentNode) l.fechar(); }, 2500);
return;
}
F.className = "cob-status erro"; F.textContent = (O && O.erro) || "Não foi possível enviar.";
C.removeAttribute("readonly");
E.removeAttribute("disabled");
});
});
} else {
y.appendChild(i("p", { className: "cob-lbl" }, v.instrucao));
}
var G = i("div", { className: "cob-rodape" });
var H = i("span", { className: "cob-contador", "aria-live": "off" }, "");
var I = i("button", { type: "button", className: "cob-btn cob-btn-fechar" }, "Fechar");
I.style.display = "none";
I.addEventListener("click", function () { l.fechar(); });
G.appendChild(i("span", { className: "cob-assin" }, v.assinatura));
G.appendChild(H); G.appendChild(I);
y.appendChild(G);
x.appendChild(y);
document.body.appendChild(x);
try { y.focus(); } catch (N) {}
if ((t || u) && C) { try { C.focus(); } catch (N) {} }
var J = this._ler() || {};
J.exibidoId = k.id; J.ultimaExibicao = g();
this._gravar(J);
var K = g() + Math.max(5, Number(k.segundos) || 30) * 1000;
var L = function () {
if (x.getAttribute("data-enviando")) return true;
return !!(C && !C.readOnly && (String(C.value || "").trim() || document.activeElement === C));
};
var M = function () {
var N = Math.ceil((K - g()) / 1000);
if (N > 0) { H.textContent = "Esta mensagem fecha em " + N + " s"; return; }
if (l._contador) { clearInterval(l._contador); l._contador = null; }
I.style.display = "";
if (L()) { H.textContent = "Termine a resposta e envie, ou feche."; return; }
l.fechar();
};
M();
this._contador = setInterval(M, 1000);
}
};
a.Cobranca = j;
if (typeof module !== "undefined" && module.exports) { module.exports = j; }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
