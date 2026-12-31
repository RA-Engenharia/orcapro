/*RA:7f40b5e02abfc71884acfa2e60f54d47:44a8aca2c2e8e427e8cab5b38ad55e11*/
(function (a) {
"use strict";
function b(o) {
if (typeof o === "number") return isFinite(o) ? o : 0;
if (o == null) return 0;
var p = String(o).trim();
if (!p) return 0;
p = p.replace(/[^0-9.,\-]/g, "");
if (!p) return 0;
var q = p.indexOf(",") > -1, r = p.indexOf(".") > -1;
if (q && r) {
if (p.lastIndexOf(",") > p.lastIndexOf(".")) p = p.replace(/\./g, "").replace(",", ".");
else p = p.replace(/,/g, "");
} else if (q) {
p = (p.match(/,/g) || []).length > 1 ? p.replace(/,/g, "") : p.replace(",", ".");
} else if (r && (p.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(p)) p = p.replace(/\./g, "");
else { var s = p.lastIndexOf("."); p = p.slice(0, s).replace(/\./g, "") + "." + p.slice(s + 1); }
} else if (r && /^-?\d{1,3}(\.\d{3})+$/.test(p) && !/^-?0\./.test(p)) {
p = p.replace(/\./g, "");
}
var t = parseFloat(p);
return isFinite(t) ? t : 0;
}
function c(o) { return String(o == null ? "" : o).trim(); }
function d(o) { return (o < 10 ? "0" : "") + o; }
function e(o, p) {
var q = p === undefined ? 1 : p;
var r = Math.round(b(o) * Math.pow(10, q)) / Math.pow(10, q);
return String(r).replace(".", ",");
}
function f(o) {
var p = String(o || "").slice(0, 10).split("-");
return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : "";
}
function g(o) {
var p = String(o || "").slice(0, 10).split("-");
if (p.length !== 3) return "";
var q = new Date(+p[0], (+p[1]) - 1, +p[2]);
if (!isFinite(q.getTime())) return "";
q.setDate(q.getDate() - ((q.getDay() + 6) % 7));
return q.getFullYear() + "-" + d(q.getMonth() + 1) + "-" + d(q.getDate());
}
function h(o, p) {
var q = String(o || "").slice(0, 10).split("-");
if (q.length !== 3) return "";
var r = new Date(+q[0], (+q[1]) - 1, +q[2]);
r.setDate(r.getDate() + p);
return r.getFullYear() + "-" + d(r.getMonth() + 1) + "-" + d(r.getDate());
}
function i(o, p) {
var q = g(p);
if (!c(o) || !q) return "";
return "sem|" + c(o) + "|" + q;
}
function j(o, p) {
var q = p || {};
if (!o) return { pode: true, motivo: "" };
if (q.forcar === true) return { pode: true, motivo: "liberado-manualmente", jaEm: o.em || "" };
if (o.estado === "enviado") {
return { pode: false, motivo: "ja-enviado", jaEm: o.em || "",
explicacao: "O aviso desta semana para esta obra já foi enviado em " + (f(o.em) || "data desconhecida") + "." };
}
if (o.estado === "tentado") {
return { pode: false, motivo: "tentativa-anterior", jaEm: o.em || "",
explicacao: "Houve uma tentativa de envio em " + (f(o.em) || "data desconhecida") +
" que não confirmou. Confira se o cliente recebeu antes de mandar de novo — reenviar em laço é o defeito que já mandou milhares de mensagens repetidas aqui." };
}
return { pode: true, motivo: "" };
}
function k(o, p, q) {
return { chave: o, em: p || "", canal: c(q), estado: "tentado" };
}
function l(o, p) {
var q = o || {};
return { chave: q.chave || "", em: p || q.em || "", canal: q.canal || "", estado: "enviado" };
}
function m(o) {
o = o || {};
var p = g(o.semana) || c(o.semana);
var q = h(p, 6);
var r = b(o.pctDepois) - b(o.pctAntes);
var s = [];
s.push("*" + (c(o.obra) || "Sua obra") + "*");
s.push("Resumo de " + f(p) + " a " + f(q));
s.push("");
if (r > 0.05) {
s.push("📈 A obra avançou *" + e(r, 1) + "%* nesta semana.");
s.push("Total concluído: *" + e(o.pctDepois, 1) + "%* do previsto.");
} else if (b(o.diarios) > 0) {
s.push("📋 Esta semana não houve avanço medido em serviços com quantidade prevista.");
s.push("Total concluído segue em *" + e(o.pctDepois, 1) + "%* do previsto.");
} else {
s.push("📋 Nenhum diário foi registrado nesta semana.");
}
s.push("");
var t = [];
if (b(o.diarios)) t.push(b(o.diarios) + " diário(s) publicado(s)");
if (b(o.fotos)) t.push(b(o.fotos) + " foto(s)");
if (t.length) { s.push("🗂️ " + t.join(" · ")); s.push(""); }
var u = (o.servicos || []).slice(0, 5);
if (u.length) {
s.push("*O que foi executado:*");
u.forEach(function (v) {
s.push("• " + c(v.descricao) + (b(v.qtd) ? " — " + e(v.qtd, 2) + " " + c(v.unidade) : ""));
});
if ((o.servicos || []).length > u.length) {
s.push("• …e mais " + ((o.servicos || []).length - u.length) + " serviço(s) — veja no portal.");
}
s.push("");
}
if (b(o.paralisacoes)) {
s.push("⛔ " + b(o.paralisacoes) + " dia(s) com serviço paralisado.");
}
if (b(o.ocorrencias)) {
s.push("⚠️ " + b(o.ocorrencias) + " ocorrência(s) registrada(s) — detalhes no diário.");
}
if (b(o.paralisacoes) || b(o.ocorrencias)) s.push("");
if (o.previsao && o.previsao.ok && o.previsao.dataProvavel) {
s.push("🎯 Projeção de término: *" + f(o.previsao.dataProvavel) + "*" +
(o.previsao.situacao === "atrasada" ? " (acima do prazo contratado)" : "") + ".");
s.push("_Projeção pelo ritmo atual, não é compromisso de prazo._");
s.push("");
}
if (c(o.link)) {
s.push("👉 Acompanhe tudo no portal:");
s.push(c(o.link));
}
return {
chave: i(o.obraId, p),
semana: p, semanaFim: q,
avanco: Math.round(r * 10) / 10,
texto: s.join("\n").replace(/\n{3,}/g, "\n\n").trim(),
vazio: !b(o.diarios) && r <= 0.05 && !b(o.ocorrencias) && !b(o.paralisacoes)
};
}
var n = {
chaveAviso: i, podeEnviar: j,
marcarTentativa: k, marcarEnviado: l,
segundaDe: g, resumo: m
};
a.ResumoCliente = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
