/* alvfogoui.js — a aba "Fogo" da janela Alvenaria estrutural (27/12/2026, pedido do Rogério: "opção de parede resistente ao fogo").
 * Só fiação: as tabelas e a conta estão em js/alvfogo.js; os tipos de parede resistentes ao fogo, em js/alvtipos.js.
 *   AlvFogoUI.montar(z, { E, r, caixas(), f, gravar(f), trocar(lista, tipoId), ver(id, planta), sel() })   f = os campos guardados na obra
 *   AlvFogoUI.resultado(E, r, caixas, f) → o resultado para o memorial, ou null se a aba nunca foi usada */
(function (global) {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function ler(s) { var t = String(s == null ? "" : s).trim().replace(/\s/g, ""); if (!t) return null; if (t.indexOf(",") >= 0) t = t.replace(/\./g, "").replace(",", "."); var n = Number(t); return isFinite(n) ? n : NaN; }
  var COR = { atende: "#1f7a3a", isenta: "#7b8794", naoatende: "#c0392b", semensaio: "#c77700", semtempo: "#7b8794" };
  var USO = { residencial: "A", escritorio: "D", loja: "C", deposito: "J2" };
  /* os campos digitados viram número; o que está errado é dito, e a conta não sai com ele */
  function campos(f, uso) {
    var o = { papel: {}, estado: f.estado || "MG", divisao: f.divisao || USO[uso] || "A", subsolo: f.subsolo || "", nSub: f.nSub || 1, garagem: Array.isArray(f.garagem) ? f.garagem : [] }, er = [], k, L = { altura: [0, 400, "Altura da edificação"], area: [1, 1000000, "Área total construída"], digitado: [15, 360, "Tempo exigido"] };
    for (k in L) { var v = ler(f[k]); if (v == null) { o[k] = null; continue; } if (isNaN(v) || v < L[k][0] || v > L[k][1]) { er.push(L[k][2] + ": use de " + L[k][0] + " a " + L[k][1] + "."); o[k] = null; } else o[k] = v; }
    for (k in f.papel || {}) o.papel[k] = f.papel[k]; var T = global.AlvFogo.ESTADOS[o.estado]; if (T && !T.linhas.some(function (l) { return l[0] === o.divisao; })) o.divisao = o.estado === "GO" && o.divisao === "GA" ? "G" : ""; /* ⚠ nunca trocar sozinho para o primeiro da lista: garagem aberta virava residencial e caía de 120 para 30 min */ o.erros = er; return o;
  }
  function calcular(E, r, caixas, f, uso) { var c = campos(f || {}, uso), R = global.AlvFogo.avaliar(E, r, caixas, c); R.nomesPav = arr(r && r.pavimentos).map(function (p) { return p.nome; }); if (c.erros.length) { R.ok = false; R.falta = c.erros.join(" "); } return R; }

  /* planta de um pavimento com cada parede na cor do resultado */
  function planta(E, R, pav, caixas) {
    var L = [], S = {}, C = {}; R.linhas.forEach(function (l) { S[l.id] = l; }); arr(caixas).forEach(function (c) { C[c.id] = c; });
    arr(E.paredes).forEach(function (p) { if (p.pav === pav) L.push({ a: p.a, b: p.b, t: p.t, l: S[p.id] }); });
    R.linhas.forEach(function (l) { if (l.estrutural || l.pav !== pav || !C[l.id]) return; var c = C[l.id], a = Number(c.rotY) || 0, m = c.comprimento / 2, x = Math.cos(a) * m, z = -Math.sin(a) * m; L.push({ a: { x: c.cx - x, z: c.cz - z }, b: { x: c.cx + x, z: c.cz + z }, t: c.espessura, l: l }); });
    if (!L.length) return ""; var x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; L.forEach(function (w) { [w.a, w.b].forEach(function (p) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }); });
    var W = 760, mg = 34, k = Math.min((W - 2 * mg) / Math.max(0.5, x1 - x0), (400 - 2 * mg) / Math.max(0.5, z1 - z0)), H = Math.round((z1 - z0) * k + 2 * mg), ox = (W - (x1 - x0) * k) / 2; function X(v) { return (ox + (v - x0) * k).toFixed(1); } function Z(v) { return (mg + (v - z0) * k).toFixed(1); }
    var h = L.map(function (w) { return '<line x1="' + X(w.a.x) + '" y1="' + Z(w.a.z) + '" x2="' + X(w.b.x) + '" y2="' + Z(w.b.z) + '" stroke="' + COR[w.l.situacao] + '" stroke-width="' + Math.max(6, w.t * k).toFixed(1) + '"><title>' + esc(w.l.nome + ": " + global.AlvFogo.SITUACAO[w.l.situacao]) + "</title></line>"; });
    L.forEach(function (w) { h.push('<text x="' + X((w.a.x + w.b.x) / 2) + '" y="' + Z((w.a.z + w.b.z) / 2) + '" dy="4" font-size="12" font-weight="700" text-anchor="middle" fill="#14233B" stroke="#fff" stroke-width="3.5" paint-order="stroke">' + esc(w.l.nome) + (w.l.trf ? ": " + w.l.trf + " min" : "") + "</text>"); });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="Planta com a resistência ao fogo de cada parede" font-family="Arial,Helvetica,sans-serif"><rect width="' + W + '" height="' + H + '" fill="#fff"/>' + h.join("") + "</svg>";
  }

  var UIF = {
    CSS: ".afg-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px 14px;margin:0 0 12px}.afg-f label{display:grid;gap:3px;align-content:end;font-size:12.5px}.afg-f .inp{width:100%;min-width:0}.afg-g{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;margin:0 0 12px;font-size:12.5px}.afg-g label{display:inline-flex;gap:5px;align-items:center}.afg-l{display:flex;flex-wrap:wrap;gap:4px 16px;margin:6px 0 12px;font-size:12.5px}.afg-l i{display:inline-block;width:12px;height:12px;border-radius:2px;margin-right:6px;vertical-align:-1px}.afg-d{border:1px solid var(--borda,#ccd);border-radius:8px;overflow:hidden;background:#fff}.afg-t select.inp{min-width:150px;font-size:12px;padding:3px 6px}.afg-s{font-weight:600}",
    calcular: calcular, campos: campos, planta: planta,
    resultado: function (E, r, caixas, f, uso) { return f && f.usado && global.AlvFogo ? calcular(E, r, caixas, f, uso) : null; },
    _pav: 0,
    montar: function (z, o) {
      var self = this, F = global.AlvFogo, f = o.f || {}, h, R; if (!z || !F) return; if (!f.usado) { f.usado = true; o.gravar(f); } if (!f.papel) f.papel = {};
      function pinta(foco) {
        var c = campos(f, o.uso), P = arr(o.r.pavimentos), T = F.ESTADOS[c.estado], cx = arr(o.caixas()); R = calcular(o.E, o.r, cx, f, o.uso); self._R = R; if (self._pav >= P.length) self._pav = 0;
        function sel(k, rot, l, v) { return "<label><span>" + rot + '</span><select class="inp" data-afg-c="' + k + '">' + l.map(function (q) { return '<option value="' + esc(q[0]) + '"' + (String(q[0]) === String(v) ? " selected" : "") + ">" + esc(q[1]) + "</option>"; }).join("") + "</select></label>"; }
        function cp(k, rot, ph) { return "<label><span>" + rot + '</span><input class="inp" inputmode="decimal" data-afg-c="' + k + '" value="' + esc(f[k] == null ? "" : f[k]) + '" placeholder="' + esc(ph) + '"></label>'; }
        h = '<div class="afg-f">' + sel("estado", "Tabela dos Bombeiros", Object.keys(F.ESTADOS).map(function (k) { return [k, F.ESTADOS[k].nome]; }).concat([["OUTRO", "Outro estado: digitar o tempo"]]), c.estado);
        if (T) h += sel("divisao", "Uso da edificação", (c.divisao ? [] : [["", "Escolha o uso"]]).concat(T.linhas.map(function (l) { return [l[0], l[1]]; })), c.divisao) + cp("altura", c.estado === "MG" ? "Altura, da saída ao piso do último pavimento (m)" : "Altura, do piso mais baixo ao último (m)", br(F.alturaDe(o.E))) + cp("area", "Área total construída (m²)", "para ver a isenção") + sel("subsolo", "Subsolo no modelo", [["", "Não tem"], ["raso", "Até 10 m de profundidade"], ["fundo", "Mais de 10 m de profundidade"]], c.subsolo) + (c.subsolo ? sel("nSub", "Pavimentos no subsolo", P.map(function (p, i) { return [i + 1, i + 1]; }), c.nSub) : ""); else h += cp("digitado", "Tempo exigido (min)", "ex.: 60");
        h += "</div>";
        if (T) h += '<div class="afg-g" role="group" aria-label="Pavimentos com garagem"><span>Garagem em:</span>' + P.map(function (p, i) { return [String(i), p.nome]; }).concat([["fora", "pavimento fora do modelo"]]).map(function (q) { return '<label><input type="checkbox" data-afg-g="' + q[0] + '"' + (c.garagem.indexOf(q[0]) >= 0 ? " checked" : "") + "> " + esc(q[1]) + "</label>"; }).join("") + "</div>";
        if (R.falta) { z.innerHTML = h + '<div class="st av" data-afg="situacao"><b>' + esc(R.falta) + "</b></div>"; volta(foco); return; }
        var q = R.conta, g = R.exigencias.comum; h += '<div class="st' + (R.ok ? "" : q.naoatende || q.semensaio ? " ruim" : " av") + '" data-afg="situacao"><b>' + (g.consultar ? "" : g.isento ? "Paredes estruturais isentas. " : "Tempo exigido: " + R.trrf + " min. ") + (R.ok ? "Todas as paredes atendem." : [[q.naoatende, "não atende", "não atendem"], [q.semensaio, "sem ensaio", "sem ensaio"], [q.semtempo, "sem tempo definido", "sem tempo definido"]].filter(function (x) { return x[0]; }).map(function (x) { return x[0] + " " + (x[0] > 1 ? "paredes " + x[2] : "parede " + x[1]); }).join(", ") + ".") + "</b><div>" + esc(g.texto) + " Fonte: " + esc(R.fonte) + ".</div></div>";
        /* a troca: só o tipo que resolve a parede, com a carga e o bloco dela */
        var S = {}, ordem = []; R.linhas.forEach(function (l) { if (l.situacao !== "naoatende" && l.situacao !== "semensaio") return; F.solucoes(l, global.AlvTipos).forEach(function (t) { if (!S[t.id]) { S[t.id] = { t: t, l: [], fbk: {}, fm: 0 }; ordem.push(t.id); } S[t.id].l.push(l.id); if (t.fbk) { S[t.id].fbk[l.pav] = Math.max(S[t.id].fbk[l.pav] || 0, t.fbk); S[t.id].fm = Math.max(S[t.id].fm, t.fbk); } }); });
        if (ordem.length) h += "<h4>Trocar pela parede resistente ao fogo</h4>" + '<div class="rs">' + ordem.map(function (k) { return '<button type="button" class="btn sm" data-afg-ac="trocar:' + esc(k) + '">' + esc((ordem.some(function (q) { return S[q].t.rotulo.split(" · ")[0] !== S[ordem[0]].t.rotulo.split(" · ")[0]; }) ? S[k].t.rotulo.split(" · ")[0] + ", " : "") + S[k].t.rotulo.split(" · ").slice(1).join(" · ")) + (S[k].fm ? ", com bloco de " + S[k].fm + " MPa" : "") + " (" + S[k].l.length + (S[k].l.length > 1 ? " paredes" : " parede") + ")</button>"; }).join("") + "</div>"; self._S = S;
        var semS = R.linhas.filter(function (l) { return (l.situacao === "naoatende" || l.situacao === "semensaio") && !F.solucoes(l, global.AlvTipos).length; }); if (semS.length) h += '<p class="muted">Sem parede ensaiada que resolva: ' + esc(semS.slice(0, 12).map(function (l) { return l.nome; }).join(", ")) + (semS.length > 12 ? " e mais " + (semS.length - 12) : "") + ". Peça ao fabricante do bloco o relatório de ensaio com carga.</p>";
        h += '<div class="mp-t"><b>' + esc((P[self._pav] || {}).nome || "") + '</b><span class="mp-ss">' + (P.length > 1 ? '<label class="mp-s"><span>Pavimento</span><select class="inp" data-afg-v="pav">' + P.map(function (p, i) { return '<option value="' + i + '"' + (i === self._pav ? " selected" : "") + ">" + esc(p.nome) + "</option>"; }).join("") + "</select></label>" : "") + '</span></div><div class="afg-d" data-afg="planta">' + planta(o.E, R, self._pav, cx) + '</div><div class="afg-l">' + [["atende", "Atende"], ["naoatende", "Não atende"], ["semensaio", "Sem ensaio com carga"], ["isenta", "Isenta"]].map(function (x) { return '<span><i style="background:' + COR[x[0]] + '"></i>' + x[1] + "</span>"; }).join("") + "</div>";
        h += '<h4>Paredes</h4><p class="muted" style="margin:-4px 0 6px">Diga o que cada parede faz no incêndio: escada e isolamento de risco pedem 120 min; entre apartamentos, 60 min. Parede de vedação: selecione no desenho e use o botão embaixo da lista.</p><div class="rol afg-t"><table class="tbl" data-afg="paredes"><thead><tr><th>Parede</th><th>Pavimento</th><th>Função no incêndio</th><th class="n">Carga (kN/m)</th><th class="n">Exigido</th><th class="n">Aguenta</th><th>Resultado</th></tr></thead><tbody>' +
          R.linhas.map(function (l) { return '<tr data-afg-p="' + esc(l.id) + '"><td><button type="button" class="btn sm" data-afg-ac="ver:' + esc(l.id) + '" title="Mostra esta parede no 3D">' + esc(l.nome) + "</button></td><td>" + esc((P[l.pav] || {}).nome || "") + '</td><td><select class="inp" data-afg-papel="' + esc(l.id) + '" aria-label="Função da parede ' + esc(l.nome) + ' no incêndio">' + F.PAPEIS.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === l.papel ? " selected" : "") + ">" + esc(!l.estrutural && p[0] === "comum" ? "Nenhuma: tirar da lista" : p[1]) + "</option>"; }).join("") + '</select></td><td class="n">' + (l.estrutural ? br(l.carga, 1) : "-") + '</td><td class="n">' + (l.situacao === "isenta" ? "isenta" : l.exigido == null ? "-" : l.exigido + " min") + '</td><td class="n">' + (l.trf ? l.trf + " min" : "-") + '</td><td><span class="afg-s" style="color:' + COR[l.situacao] + '">' + esc(F.SITUACAO[l.situacao]) + "</span>" + (l.motivo ? "<br>" + esc(l.motivo) : "") + (l.situacao === "atende" && l.ensaio ? '<br><span class="muted">' + esc(l.ensaio.rev + ". " + l.ensaio.fonte) + "</span>" : "") + "</td></tr>"; }).join("") + "</tbody></table></div>" +
          '<div class="rs"><button type="button" class="btn sm" data-afg-ac="somar">Incluir as paredes selecionadas no desenho</button></div>';
        h += '<h4>Conferir</h4><div class="st av"><ul>' + R.avisos.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul></div>"; z.innerHTML = h; volta(foco);
      }
      function volta(s) { if (!s) return; var e = z.querySelector(s); if (e) e.focus({ preventScroll: true }); }
      z.onchange = function (ev) {
        var e = ev.target, k; if (!e || !e.getAttribute) return; if (e.hasAttribute("data-afg-v")) { self._pav = +e.value || 0; pinta('[data-afg-v="pav"]'); return; }
        if ((k = e.getAttribute("data-afg-c"))) { f[k] = e.value; o.gravar(f); pinta('[data-afg-c="' + k + '"]'); return; }
        if ((k = e.getAttribute("data-afg-g"))) { f.garagem = arr(f.garagem).filter(function (x) { return x !== k; }); if (e.checked) f.garagem.push(k); o.gravar(f); pinta('[data-afg-g="' + k + '"]'); return; }
        if ((k = e.getAttribute("data-afg-papel"))) { if (e.value === "comum") delete f.papel[k]; else f.papel[k] = e.value; o.gravar(f); pinta('[data-afg-papel="' + k + '"]'); }
      };
      z.onclick = function (ev) {
        var e = ev.target && ev.target.closest ? ev.target.closest("[data-afg-ac]") : null, a, i; if (!e) return; a = e.getAttribute("data-afg-ac"); i = a.indexOf(":");
        if (a === "somar") { var n = 0; arr(o.sel()).forEach(function (id) { if (!f.papel[id] && !R.linhas.some(function (l) { return l.id === String(id); })) { f.papel[id] = "compart"; n++; } }); if (n) { o.gravar(f); pinta(); } else o.aviso("Selecione no desenho uma parede de vedação e clique de novo."); return; }
        if (a.slice(0, i) === "ver") { o.ver(a.slice(i + 1)); return; } if (a.slice(0, i) === "trocar" && self._S[a.slice(i + 1)]) o.trocar(self._S[a.slice(i + 1)].l, a.slice(i + 1), self._S[a.slice(i + 1)].t.rotulo, self._S[a.slice(i + 1)].fbk);
      };
      pinta();
    }
  };
  global.AlvFogoUI = UIF; if (typeof module !== "undefined" && module.exports) module.exports = UIF;
})(typeof window !== "undefined" ? window : globalThis);
