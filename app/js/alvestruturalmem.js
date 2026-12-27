/* =====================================================================
 * alvestruturalmem.js — MEMORIAL DE CÁLCULO da alvenaria estrutural (motor PURO, ES5, Node-testável; 24/12/2026).
 *   AlvEstruturalMem.gerar(entrada, resultado, opcoes) → { ok, html, titulo, pendencias }
 *     entrada e resultado = os do js/alvestrutural.js (AlvEstrutural.calcular). O memorial NÃO refaz conta: escreve os números do resultado dentro das
 *     fórmulas, para quem assina conferir à mão. opcoes: { obra: {nome, endereco, cidade, proprietario}, responsavel: {nome, titulo, registro, empresa}, documento: {numero, revisao, data} }
 * Dado que falta sai como [pendente], em vermelho. Cada valor de norma cita a origem; a resistência da alvenaria foi conferida na NBR 16868-1:2020 em cópia de
 * consulta, sem exemplar licenciado, e o memorial diz isso na primeira página.
 * Teste: node tools/test-alvestruturalmem.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return typeof v === "number" && isFinite(v) ? v.toFixed(c == null ? 2 : c).replace(".", ",") : '<span class="ph">[pendente]</span>'; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }
  function dois(n) { return ("0" + n).slice(-2); }
  function hoje() { var d = new Date(); return dois(d.getDate()) + "/" + dois(d.getMonth() + 1) + "/" + d.getFullYear(); }
  var CSS = "@page{size:A4;margin:16mm 14mm 18mm;@bottom-left{content:\"Memorial de cálculo: alvenaria estrutural\";font:8pt Arial;color:#4C5C72}@bottom-right{content:\"Página \" counter(page) \" de \" counter(pages);font:8pt Arial;color:#4C5C72}}body{font:11px/1.5 Arial,Helvetica,sans-serif;color:#0D1420;margin:0 auto;padding:22px 26px;max-width:960px}h1{font-size:20px;margin:0}h2{font-size:14.5px;margin:22px 0 6px;padding-bottom:3px;border-bottom:1.5px solid #14233B}h3{font-size:12px;margin:14px 0 4px}h2,h3{break-after:avoid;page-break-after:avoid}" +
    "table{border-collapse:collapse;width:100%;margin:5px 0 10px;page-break-inside:auto}tr{page-break-inside:avoid}th,td{border:1px solid #C9D3DF;padding:3px 6px;text-align:left;vertical-align:top}th{background:#EDF2F8;font-weight:bold}td.n,th.n{text-align:right;white-space:nowrap}" +
    ".cab{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #14233B;padding-bottom:8px;margin-bottom:10px}.muda{color:#4C5C72}.ph{color:#b3261e;font-weight:bold}.eq{font-family:Cambria,Georgia,serif;font-size:12.5px;background:#F6F8FB;padding:5px 9px;margin:3px 0;border-left:2px solid #1463C7}" +
    ".av{border:1px solid #D9B36A;background:#FFF9EC;padding:7px 11px;margin:8px 0}.er{border:1px solid #D98A84;background:#FDF1F0;padding:7px 11px;margin:8px 0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}.bar{margin:0 0 12px}@media print{.bar{display:none}body{padding:0;max-width:none}}.sig{margin-top:46px;width:320px;border-top:1px solid #0D1420;padding-top:4px}";
  function faixaRev(E) { var v = arr(E.paredes).map(function (p) { return Number(p.revest) || 0; }), a = Math.min.apply(null, v), b = Math.max.apply(null, v); return b - a < 0.005 ? f(a, 2) : "de " + f(a, 2) + " a " + f(b, 2); }
  function tab(cab, linhas, nums) {
    nums = nums || [];
    return "<table><thead><tr>" + cab.map(function (c, i) { return "<th" + (nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</th>"; }).join("") + "</tr></thead><tbody>" +
      linhas.map(function (l) { return "<tr>" + l.map(function (c, i) { return "<td" + (nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
  }
  function eq(t) { return '<div class="eq">' + t + "</div>"; }
  var MAT = { concreto: "bloco vazado de concreto", ceramico: "bloco cerâmico estrutural de paredes vazadas", ceramico_macica: "bloco cerâmico estrutural de paredes maciças" };

  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  /* os desenhos saem no tamanho da escala escrita neles, lado a lado enquanto cabem na folha */
  function figuras(l) { return '<div style="font-size:0;margin:4px 0 10px">' + l.map(function (q) { return '<figure style="display:inline-block;vertical-align:top;max-width:100%;margin:0 4mm 2mm 0;font-size:11px;break-inside:avoid;page-break-inside:avoid">' + (q.t ? "<figcaption><b>" + esc(q.t) + "</b></figcaption>" : "") + q.s + "</figure>"; }).join("") + "</div>"; }
  /* a viga de concreto que entrou no lugar da canaleta: a conta por extenso, e por que a canaleta não serve */
  function vigaConc(v, pav, np) {
    var g = v.viga, T = g.tramo, P = T.trechos.positivo, z = T.cisalhamento.esq, F = T.els && T.els.flecha, W = T.els && T.els.fissuracao, K = g.contato, c = v.canaleta || {};
    return "<h3>Viga de concreto sobre o vão de " + f(v.vao, 2) + " m, parede " + esc(v.nome) + (np > 1 ? ", " + pav : "") + "</h3><p>" +
      (c.MdLimite && c.Md > c.MdLimite ? "Verga de canaleta não serve aqui: o momento de cálculo é " + f(c.Md, 1) + " kN·m e o graute com o bloco chega a " + f(c.MdLimite, 1) + " kN·m antes de esmagar. Mais ferro não muda esse limite, só altura; e a altura que falta não cabe entre o vão e a laje. " : c.ok === false && c.motivo ? "Verga de canaleta não serve aqui: " + esc(c.motivo) + ". " : "") +
      "Viga de " + f(g.t * 100, 0) + " x " + f(g.h * 100, 0) + " cm, concreto fck " + f(g.fck, 0) + " MPa, cobrimento " + f(g.v.cob, 1) + " cm, com " + f(g.ap * 100, 0) + " cm apoiados em cada lado do vão (" + f(g.comprimento, 2) + " m de ponta a ponta).</p>" +
      eq("Vão de cálculo, com a reação no meio do contato: ℓ<sub>ef</sub> = ℓ<sub>0</sub> + c = " + f(g.a, 2) + " + " + f(K.comprimento, 2) + " = " + f(g.Lef, 2) + " m") +
      eq("M<sub>d</sub> = " + f(g.Md, 1) + " kN·m; V<sub>d</sub> = " + f(g.Vd, 1) + " kN; linha neutra x = " + f(P.flexao.x, 1) + " cm, x/d = " + f(P.flexao.xd, 2) + " ≤ 0,45") +
      eq("A<sub>s</sub> = " + f(P.AsCalc, 2) + " cm²; mínimo " + f(P.AsMin, 2) + " cm²; adotado " + esc(g.barras.texto) + " = " + f(P.barras.AsEf, 2) + " cm²; M<sub>Rd</sub> = " + f(P.Mrd / 100, 1) + " kN·m") +
      eq("Cortante: V<sub>Sd</sub> = " + f(z.Vsd, 1) + " kN ≤ V<sub>Rd2</sub> = " + f(z.VRd2, 1) + " kN; V<sub>c</sub> = " + f(z.Vc, 1) + " kN; A<sub>sw</sub>/s pedido " + f(z.AswS, 2) + " cm²/m; adotado " + esc(g.estribo.texto)) +
      (F ? eq("Flecha total: " + f(F.at * 10, 1) + " mm ≤ " + f(F.limite * 10, 1) + " mm") : "") + (W && W.wk != null ? eq("Abertura de fissura: " + f(W.wk, 2) + " mm ≤ " + f(W.limite, 1) + " mm") : "") +
      eq("Apoio na parede: σ = V<sub>d</sub>/(t·c) + N<sub>d</sub>/(t·apoio) = " + f(K.reacao, 1) + " / (" + f(g.t, 2) + " × " + f(K.comprimento, 2) + ") + " + f(K.sobre, 1) + " / (" + f(g.t, 2) + " × " + f(g.ap, 2) + ") = " + f(K.sigma, 2) + " MPa ≤ " + f(K.fd, 2) + " MPa" + (K.graute ? ", com os furos do apoio grauteados do chão até a viga" : ", bloco sem graute") + ". N<sub>d</sub> é o que desce sobre o apoio: a viga, a parede, a laje e o que o arco tira do vão") ;
  }

  function gerar(E, R, o) {
    o = o || {}; if (!E || !R || !arr(R.trechos).length) return { ok: false, motivo: "Calcule a alvenaria antes de gerar o memorial.", pendencias: [] };
    var ob = o.obra || {}, rt = o.responsavel || {}, dc = o.documento || {}, h = [], pend = [];
    var PV = R.pavimentos, V = R.vento, mat = R.material, conc = mat === "concreto";
    var GA = R.gamas, USOS = { residencial: "residencial", escritorio: "escritório", loja: "loja", deposito: "depósito" };
    function nomePav(i) { return esc((PV[i] || {}).nome || i + 1); }
    h.push('<div class="bar"><button onclick="window.print()">Imprimir ou salvar em PDF</button></div><div class="cab"><div><h1>Memorial de cálculo: alvenaria estrutural</h1><div class="muda">' + esc(MAT[mat]) + ", " + PV.length + (PV.length > 1 ? " pavimentos" : " pavimento") + '</div></div><div class="muda" style="text-align:right">' +
      ph(dc.numero, "nº do documento") + "<br>Revisão " + esc(dc.revisao || "00") + "<br>" + esc(dc.data || hoje()) + "</div></div>");
    h.push(tab(["Obra", "Local", "Proprietário", "Responsável técnico"], [[ph(ob.nome || E.obra, "obra"), ph([ob.endereco, ob.cidade].filter(Boolean).join(", "), "endereço"), ph(ob.proprietario, "proprietário"), ph([rt.nome, rt.titulo, rt.registro].filter(Boolean).join(", "), "responsável e registro")]]));
    if (R.erros.length) h.push('<div class="er"><b>O cálculo não fecha.</b> Resolver antes de usar este memorial:<ul>' + R.erros.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>");
    h.push('<div class="av"><b>Origem dos valores de resistência.</b> Norma: ' + esc(R.fonte.norma) + ". Aqui: " + esc(R.fonte.situacao) + "</div>");

    /* 1 resumo */
    h.push("<h2>1. Resultado</h2>");
    h.push(tab(["Pavimento", "Bloco f<sub>bk</sub> (MPa)", "Prisma oco f<sub>pk</sub> (MPa)", "Prisma cheio f<sub>pk</sub>* (MPa)", "Argamassa f<sub>a</sub> (MPa)", "Graute f<sub>gk</sub> (MPa)", "f<sub>pk</sub> pedido (MPa)", "Aproveitamento"],
      PV.slice().reverse().map(function (p) { var c = p.bloco; return [esc(p.nome) + (p.fixado ? " (bloco fixado pelo projetista)" : ""), "<b>" + f(c.fbk, 0) + "</b>", f(c.fpk, 1), f(c.fpkG, 1), f(c.fa, 0), f(c.fgk, 0), f(p.fpkReq, 2), f(p.usoMax * 100, 0) + "%"]; }), [1, 2, 3, 4, 5, 6, 7]));
    h.push("<p>O ensaio de prisma na obra é que confirma f<sub>pk</sub>. A tabela dá o bloco, a argamassa e o graute com que se espera chegar a ele (" + (conc ? "Tabela F.1 da NBR 16868-1, bloco de 14 x 39 cm" : "Tabela F.1 da NBR 16868-1, bloco de 14 x 29 cm") + ").</p>");
    var comG = R.trechos.filter(function (k) { return k.graute; }), comT = R.trechos.filter(function (k) { return k.tracao.As > 0; });
    h.push("<ul><li>" + (comG.length ? "Trechos com todos os furos grauteados: " + comG.map(function (k) { return esc(k.nome) + " (" + nomePav(k.pav) + ")"; }).join(", ") + "." : "Nenhum trecho precisa de graute em todos os furos para a compressão.") + "</li><li>" +
      (comT.length ? "Trechos com armadura de tração nas pontas (vento): " + comT.map(function (k) { return esc(k.nome) + " (" + nomePav(k.pav) + "), " + (k.tracao.barras ? k.tracao.barras.texto : f(k.tracao.As, 2) + " cm²") + " em cada ponta"; }).join("; ") + "." : "Nenhum trecho precisa de armadura de tração: a junta resiste.") + "</li></ul>");

    /* 2 dados */
    h.push("<h2>2. Dados de entrada</h2>");
    h.push(tab(["Pavimento", "Altura da parede (m)", "Laje (cm)", "Área de laje (m²)", "Permanente da laje (kN/m²)", "Uso (kN/m²)"], E.pavimentos.map(function (p, i) {
      var L = arr(E.lajes).filter(function (l) { return l.pav === i; }); function un(k) { var s = {}; L.forEach(function (l) { s[f(l[k], 2)] = 1; }); return Object.keys(s).join(" e ") || "sem laje"; }
      var A = 0; L.forEach(function (l) { var s = 0, c = l.contorno; for (var a = 0, b = c.length - 1; a < c.length; b = a++) s += (c[b].x + c[a].x) * (c[b].z - c[a].z); A += Math.abs(s) / 2; });
      return [esc(p.nome), f(p.altura, 2), f((p.espLaje || 0) * 100, 0), f(A, 2), un("g"), un("q")]; }), [1, 2, 3, 4, 5]));
    h.push("<ul><li>Peso da alvenaria: γ = " + f(R.gama, 0) + " kN/m³ (NBR 6120:2019, Tabela 1), mais o revestimento de cada parede (" + faixaRev(E) + " kN/m²) e o graute que sempre existe: um furo cheio a cada " + f(R.pesoGraute.furoACada, 2) + " m (" + f(R.pesoGraute.parede, 2) + " kN/m²) e a canaleta do respaldo (" + f(R.pesoGraute.cinta, 2) + " kN/m). Trecho com todos os furos cheios entra com o peso do graute.</li><li>Uso: " + (USOS[R.uso] || esc(R.uso)) + ", NBR 6120:2019, Tabela 10; ψ<sub>0</sub> = " + f(R.psi0, 1) + ".</li><li>Coeficientes das ações: permanente " + f(GA.g, 2) + ", variável " + f(GA.q, 2) + ", permanente favorável " + f(GA.favoravel, 1) + " (edificação tipo " + GA.tipo + ": carga de uso " + (GA.tipo === 1 ? "acima de" : "até") + " 5 kN/m²).</li><li>Laje " +
      (arr(E.lajes).some(function (l) { return l.tipo === "unidirecional"; }) ? "unidirecional: a carga vai para as duas paredes que a nervura encontra" + (R.laje.continua ? "; viga contínua com o vão vizinho de cada lado (vãos iguais: 5/8 na parede do meio). Cada parede foi conferida também com a vigota só apoiada, e ficou o pior dos dois" : "; vigota só apoiada, metade para cada lado") : "maciça: cada ponto da laje vai para a parede estrutural mais próxima (linhas de 45°" + (R.laje.continua ? "; 60° a partir da parede sobre a qual a laje continua, NBR 6118, 14.7.6.1" : "") + ")") + ".</li>" + (R.vedacao > 0 ? "<li>Paredes de vedação sobre as lajes: " + f(R.vedacao, 1) + " kN, levados para as paredes que apoiam a laje.</li>" : "") + "<li>Cargas nas paredes: " + (R.distribuicao === "grupos" ? "grupos de paredes sem interação (trechos amarrados dividem a carga; nada passa por cima de vão)" : "paredes isoladas") +
      ".</li><li>Assentamento: argamassa " + (R.parcial ? "só nas paredes longitudinais do bloco (resistência × 0,80)" : "em toda a face do bloco") + ", junta de 10 mm.</li></ul>");

    /* 3 vento */
    h.push("<h2>3. Ações horizontais</h2>");
    if (V.ativo) h.push("<p>Vento (NBR 6123): V<sub>0</sub> = " + f(V.v0, 0) + " m/s, S<sub>1</sub> = " + f(V.s1, 2) + ", categoria " + esc(V.categoria) + ", classe " + esc(V.classe) + ", S<sub>3</sub> = " + f(V.s3, 2) + ", coeficiente de arrasto adotado C<sub>a</sub> = " + f(V.ca, 2) + ". q = 0,613·V<sub>k</sub>²/1000. Excentricidade de " + f(V.excentricidade * 100, 1) + "% da largura da fachada, para os dois lados (NBR 6123:2023, 6.1.4, " + (V.vizinhanca ? "com" : "sem") + " efeito de vizinhança)." + (E.platibanda > 0 ? " Platibanda de " + f(E.platibanda, 2) + " m: S<sub>2</sub> do último pavimento no topo dela, e a força dela age a meia altura, acima da laje." : "") + "</p>");
    else { h.push('<p class="ph">[vento não considerado: informe V0 e a categoria do terreno]</p>'); pend.push("Vento não considerado."); }
    h.push(eq("Desaprumo: θ<sub>a</sub> = 1/(100√H) ≤ 1/(40H) = " + f(V.theta * 1000, 2) + " × 10⁻³ rad, com H = " + f(V.H, 2) + " m; F<sub>d</sub> = ΔP·θ<sub>a</sub> em cada pavimento"));
    V.direcoes.forEach(function (d, id) {
      if (!V.ativo && id) return; if (V.ativo) h.push("<h3>Vento na direção " + esc(d.rot) + ": fachada de " + f(d.largura, 2) + " m, classe " + esc(d.classe) + "</h3>");
      h.push(tab(["Pavimento", "z (m)", "S<sub>2</sub>", "V<sub>k</sub> (m/s)", "q (kN/m²)", "Força do vento (kN)", "Excentricidade (m)", "Peso do pavimento (kN)", "Desaprumo (kN)"], V.niveis.slice().reverse().map(function (n) { var v = n.dir[id]; return [nomePav(n.pav), f(n.z, 2), V.ativo ? f(v.s2, 3) : "0", f(v.vk, 1), f(v.q, 3), f(v.F, 1), V.ativo ? "± " + f(v.e, 2) : "0", f(n.peso, 1), f(n.desaprumo, 2)]; }), [1, 2, 3, 4, 5, 6, 7, 8]));
    });
    h.push("<p>A laje é o diafragma: a força de cada pavimento, com a torção, se reparte entre as paredes pela inércia de cada trecho com as abas (até 6 vezes a espessura de cada lado, e a mesa até 1/3 da altura da parede). O efeito de pórtico das vergas não é contado, o que é a favor da segurança.</p>");

    /* 4 as contas por extenso: a parede mais solicitada de cada pavimento */
    h.push("<h2>4. Verificação por extenso: a parede mais solicitada de cada pavimento</h2>");
    PV.forEach(function (p) {
      var l = R.trechos.filter(function (k) { return k.pav === p.pav; }), k = l.slice().sort(function (a, b) { return b.fpkReq - a.fpkReq; })[0]; if (!k) return;
      var g = k.verif.slice().sort(function (a, b) { return b.fpk - a.fpk; })[0], A = k.t * k.L, fp = k.pilar ? 0.9 : 1, fx = k.verif.filter(function (v) { return v.nome !== "Compressão"; }).sort(function (a, b) { return b.fpk - a.fpk; })[0], cp = k.verif[0];
      h.push("<h3>" + esc(p.nome) + ": parede " + esc(k.nome) + ", trecho de " + f(k.s0, 2) + " a " + f(k.s1, 2) + " m</h3>");
      h.push(eq("Seção: t = " + f(k.t * 100, 0) + " cm, L = " + f(k.L, 2) + " m, A = " + f(A, 4) + " m². Carga no grupo: G = " + f(k.G, 1) + " kN, Q = " + f(k.Q, 1) + " kN (" + f(k.g + k.q, 1) + " kN/m)" + (k.Gc > k.G + 1e-6 || k.Qc > k.Q + 1e-6 ? "; a que chega na própria parede é maior e é a usada na compressão: G = " + f(k.Gc, 1) + " kN, Q = " + f(k.Qc, 1) + " kN" : "") + (k.Gt < k.G - 1e-6 ? ". A que chega na própria parede é menor: na tração e no cisalhamento usa-se G<sub>mín</sub> = " + f(k.Gt, 1) + " kN" : ". G<sub>mín</sub> = " + f(k.Gt, 1) + " kN") + (k.hipotese === "apoiada" ? ". Hipótese que governa: vigota só apoiada" : "")));
      h.push(eq("Esbeltez: λ = h<sub>e</sub>/t = " + f(k.H, 2) + "/" + f(k.t, 2) + " = " + f(k.lambda, 1) + (k.lambda <= 24 + 1e-9 ? " ≤ 24" : (k.gm > 2.5 ? " (de 24 a 30, casa térrea)" : ' <span class="ph">&gt; 24</span>')) + "; R = 1 − (λ/40)³ = " + f(k.R, 3) + (k.pilar ? "; comprimento até 5t: pilar, × 0,9" : "") + (k.nota ? "; " + esc(k.nota) : "")));
      h.push(eq("Compressão: N<sub>d</sub> = " + f(GA.g, 2) + "·G + " + f(GA.q, 2) + "·Q = " + f(k.Nd, 1) + " kN; f<sub>d</sub> ≥ N<sub>d</sub>/(A·R" + (k.pilar ? "·0,9" : "") + ") = " + f(k.Nd, 1) + "/(" + f(A, 4) + " × " + f(k.R * fp, 3) + " × 1000) = " + f(cp.fd, 3) + " MPa"));
      if (fx) h.push(eq((V.ativo ? "Com vento e desaprumo (direção " + esc(fx.dados.direcao) + ", " + (fx.dados.principal === "vento" ? "vento principal: N<sub>d</sub> com ψ<sub>0</sub>·Q" : "uso principal: vento × 0,6") + ")" : "Com o desaprumo (direção " + esc(fx.dados.direcao) + ")") + ": N<sub>d</sub> = " + f(fx.dados.Nd, 1) + " kN, M<sub>d</sub> = " + f(fx.dados.Md, 1) + " kN·m, W = " + f(fx.dados.W, 4) + " m³, K = " + f(fx.dados.K, 2) + "; N<sub>d</sub>/(A·R) + M<sub>d</sub>/(W·K) → f<sub>d</sub> ≥ " + f(fx.fd, 3) + " MPa"));
      h.push(eq("f<sub>k</sub> = f<sub>d</sub>·γ<sub>m</sub> = " + f(g.fd, 3) + " × " + f(k.gm, 1) + " = " + f(g.fk, 3) + " MPa; f<sub>pk</sub> ≥ f<sub>k</sub>/0,7" + (R.parcial ? "/0,8" : "") + " = <b>" + f(g.fpk, 2) + " MPa</b>. Bloco de " + f(p.bloco.fbk, 0) + " MPa dá f<sub>pk</sub> = " + f(p.bloco.fpk, 1) + " MPa" + (k.graute ? "; não basta: com todos os furos cheios, " + f(p.bloco.fpkG, 1) + " MPa" : "") + "."));
      h.push(eq("Cisalhamento: τ<sub>vd</sub> = V<sub>d</sub>/" + (k.corte.dUtil ? "(b·d) = " + f(k.corte.V, 1) + "/(" + f(k.t, 2) + " × " + f(k.corte.dUtil, 2) + " × 1000) = " : "A = ") + f(k.corte.tau, 3) + " MPa; σ = 0,9·G<sub>mín</sub>/A = 0,9 × " + f(k.Gt, 1) + "/(" + f(A, 4) + " × 1000) = " + f(k.corte.sigma, 3) + " MPa; f<sub>vk</sub> = " + f(k.corte.fvk, 3) + "; f<sub>vd</sub> = f<sub>vk</sub>/" + f(k.gm, 1) + " = " + f(k.corte.fvd, 3) + " MPa " + (k.corte.uso <= 1 ? "≥ τ<sub>vd</sub>" : '<span class="ph">&lt; τ<sub>vd</sub></span>')));
      h.push(eq("Tração na ponta: M<sub>d</sub>/W − 0,9·G<sub>mín</sub>/A = " + f(k.tracao.Md, 1) + "/(" + f(k.tracao.W, 4) + " × 1000) − " + f(k.tracao.sn, 3) + " = " + f(k.tracao.sigma, 3) + " MPa " + (k.tracao.As > 0 ? "&gt; f<sub>td</sub> = " + f(k.tracao.ftd, 3) + ": armar. F<sub>t</sub> = " + f(k.tracao.Ft, 1) + " kN" + (k.tracao.Ft2 > 0 ? " (dos quais " + f(k.tracao.Ft2, 1) + " kN da 2ª ordem, λ &gt; 16)" : "") + ", A<sub>s</sub> = F<sub>t</sub>/(0,5·f<sub>yd</sub>) = " + f(k.tracao.AsCalc, 2) + " cm², mínimo " + (k.pilar ? "de pilar armado, 0,30% da seção, metade por ponta = " + f(k.tracao.AsMin, 2) + " cm² → " : "0,10% = " + f(k.tracao.AsMin, 2) + " cm², dispensado se o ferro resiste a 1,4·M<sub>d</sub> (" + f(k.tracao.As14, 2) + " cm²) → ") + (k.tracao.barras ? k.tracao.barras.texto + (k.tracao.barras.furos > 1 ? " (" + k.tracao.barras.textoFuro + " por furo, a partir da ponta" + (k.tracao.barras.need > k.tracao.As + 0.005 ? "; pelo braço menor, " + f(k.tracao.barras.need, 2) + " cm²" : "") + ")" : "") + (k.furo ? "; por furo, até 8% dos " + f(k.furo.a, 0) + " cm² de graute, contando a emenda" : "") + (k.tracao.estribo ? "; estribo " + k.tracao.estribo : "") : "não cabe") : "≤ f<sub>td</sub> = " + f(k.tracao.ftd, 3) + " MPa: a junta resiste, sem armadura")));
    });

    /* 5 todas */
    h.push("<h2>5. Todas as paredes</h2>");
    PV.slice().reverse().forEach(function (p) {
      h.push("<h3>" + esc(p.nome) + "</h3>" + tab(["Parede", "Trecho (m)", "L (m)", "G (kN/m)", "Q (kN/m)", "λ", "R", "f<sub>pk</sub> pedido", "Governa", "Uso do prisma", "Cisalh.", "Tração", "Resultado"],
        R.trechos.filter(function (k) { return k.pav === p.pav; }).map(function (k) { return [esc(k.nome), f(k.s0, 2) + " a " + f(k.s1, 2), f(k.L, 2), f(k.g, 1), f(k.q, 1), f(k.lambda, 1), f(k.R, 3), f(k.fpkReq, 2), esc(k.governa), f((k.graute ? k.usoG : k.uso) * 100, 0) + "%", f(k.corte.uso * 100, 0) + "%", k.tracao.As > 0 ? (k.tracao.barras ? k.tracao.barras.texto + " por ponta" : f(k.tracao.As, 1) + " cm²") : "sem ferro",
          k.ok ? (k.graute ? "passa, com todos os furos grauteados" : "passa") : '<span class="ph">' + k.motivos.map(esc).join("; ") + "</span>"]; }), [2, 3, 4, 5, 6, 7, 9, 10]));
    });

    /* 6 vergas */
    h.push("<h2>6. Vergas</h2>");
    if (R.vergas.length) h.push("<p>Viga de canaletas grauteadas, biapoiada; vão efetivo = vão + a altura da verga, até 30 cm. A carga entra na posição real: laje, parede de cima e carga concentrada. A parede de cima só conta pelo triângulo de 45° quando é cheia sobre o vão inteiro e passa 30 cm de cada lado; trecho que termina dentro do vão entra com tudo o que traz. x de M<sub>d</sub> = 0,8·b·x·f<sub>d</sub>·(d − 0,4x) ≤ 0,45d; A<sub>s</sub> = M<sub>d</sub>/(f<sub>yd</sub>·z), mínimo 0,15% de b·h (viga-parede: braço de 2/3 da altura e mínimo 0,10% de b·d, com a compressão conferida pelo mesmo limite de x). Com duas fiadas ou mais, estribo mínimo de 0,07% a 0,14% de b·s, conforme o graute. Ferro ancorado no apoio por 12.7.3: reto, ou com dobra de 90° onde o apoio é curto. Flecha final com a seção fissurada, a carga frequente e o dobro da inicial (9.2.4); limite de 10.3.1: L/500 e 10 mm.</p>" +
      tab(["Parede", "Pavimento", "Vão (m)", "Carga média (kN/m)", "Fiadas de canaleta", "M<sub>d</sub> (kN·m)", "A<sub>s</sub> (cm²)", "Ferro", "V<sub>d</sub> (kN)", "Estribo", "Apoio (cm)", "Flecha / limite (mm)", "Resultado"], R.vergas.map(function (v) {
        return [esc(v.nome), nomePav(v.pav), f(v.vao, 2), f(v.g + v.q, 1), v.tipo === "concreto" ? "viga de concreto " + f(v.viga.t * 100, 0) + " x " + f(v.h * 100, 0) : v.fiadas, f(v.Md, 2), v.tipo === "concreto" ? f(v.viga.tramo.trechos.positivo.AsReq, 2) : v.As == null ? "" : f(v.As, 2), (v.barras ? v.barras.texto : "") + (v.tipo !== "concreto" && v.ancoragem && v.ancoragem.dobra ? ", com dobra" : "") + (v.pele && v.pele.n ? " e " + v.pele.n + "φ10 no meio" : ""), f(v.Vd, 1), v.estribo ? v.estribo.texto + " cm" : "dispensado", f(v.apoio * 100, 0), v.tipo !== "concreto" && v.flecha && v.flecha.lim ? (v.flecha.ok ? "" : '<span class="ph">') + f(v.flecha.w * 1000, 1) + " / " + f(v.flecha.lim * 1000, 1) + (v.flecha.ok ? "" : "</span>") : "-", v.ok ? "passa" + (v.vigaParede ? " (viga-parede)" : "") + (v.cargaLocal ? "; tem carga concentrada" : "") : '<span class="ph">' + esc(v.motivo || "não passa") + "</span>"]; }), [2, 3, 4, 5, 6, 8, 10]));
    else h.push("<p>Não há vão com verga.</p>");
    var AX = dep("AlvArmacao", "./alvarmacao.js"), CX = dep("AlvCaderno", "./alvcaderno.js"), MT = o.montagem && o.montagem.ok ? o.montagem : null, VX = [], H2 = { tab: tab, eq: eq, f: f, esc: esc };
    try { VX = AX && MT ? AX.vergas(MT) : []; } catch (e) { VX = []; }
    R.vergas.filter(function (v) { return v.tipo === "concreto" && v.viga && v.viga.ok; }).forEach(function (v) { h.push(vigaConc(v, nomePav(v.pav), PV.length)); });
    if (VX.length) h.push("<h3>Armação das vergas</h3><p>Uma peça de cada tipo, em centímetros. VC é viga de concreto, VG é verga de canaleta e CV é contraverga. O caderno de montagem traz as mesmas marcas nas elevações.</p>" + figuras(VX.map(function (q) { return { t: q.nome + ", " + q.titulo.toLowerCase() + ": " + q.vezes + (q.vezes > 1 ? " peças, " : " peça, ") + q.onde.join(", "), s: AX.svg(q) }; })) + AX.tabela(AX.elemVergas(VX), H2));

    /* 7 base */
    h.push("<h2>7. Carga na base, para a fundação</h2>" + tab(["Parede", "L (m)", "Permanente (kN/m)", "Variável (kN/m)", "Total (kN/m)", "Momento do vento e do desaprumo (kN·m)"], R.base.map(function (b) { return [esc(b.nome), f(b.L, 2), f(b.G, 1), f(b.Q, 1), "<b>" + f(b.total, 1) + "</b>", f(b.M, 1)]; }), [1, 2, 3, 4, 5]));
    h.push("<p>Valores característicos, sem coeficiente de ponderação." + (o.fundacao && o.fundacao.quant ? " O peso da fundação entra no item 7.1." : " Somar o peso do baldrame e da sapata no projeto de fundações.") + "</p>");
    var q = R.equilibrio; h.push(eq("Conferência: entrou G + Q = " + f(q.aplicadoG + q.aplicadoQ, 1) + " kN; chegou à base " + f(q.baseG + q.baseQ, 1) + " kN; diferença " + f(Math.abs(q.dif), 3) + " kN"));

    var FU = o.fundacao && o.fundacao.quant ? o.fundacao : null; if (FU) { var FX = global.AlvFundacaoMem || (typeof require === "function" ? require("./alvfundacaomem.js") : null); if (FX) { var DT = null; if (AX && CX && CX.detalheFund) { try { DT = CX.detalheFund(MT || { pavs: [] }, FU, []); } catch (e) { DT = null; } } h.push(FX.html(FU, { tab: tab, eq: eq, f: f, esc: esc, det: DT && DT.ok ? DT : null, arm: AX, figuras: figuras })); } if (!FU.ok) pend.push("A fundação não passa."); }

    if (o.laje && o.laje.ok) { var LM = global.AlvLajeMem || (typeof require === "function" ? require("./alvlajemem.js") : null); if (LM) h.push(LM.html(o.laje, { tab: tab, eq: eq, f: f, esc: esc })); if (!o.laje.passa) pend.push("A laje tem painel a resolver."); }
    if (o.fogo && o.fogo.linhas) { var FG = global.AlvFogo || (typeof require === "function" ? require("./alvfogo.js") : null); if (FG) h.push(FG.html(o.fogo, { tab: tab, esc: esc })); if (!o.fogo.ok) pend.push("A resistência ao fogo tem parede a resolver."); }
    /* 8 limites */
    h.push("<h2>8. O que conferir e o que este cálculo não verifica</h2>");
    if (R.avisos.length || arr(o.avisosModelo).length) h.push('<div class="av"><ul>' + arr(o.avisosModelo).concat(R.avisos).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>");
    h.push("<p>Não verificado aqui: " + R.naoVerificado.filter(function (t) { return (!FU || !/^fundação/.test(t)) && (!(o.fogo && o.fogo.linhas) || !/^incêndio/.test(t)); }).map(esc).join("; ") + ".</p>");
    h.push("<ul><li>Não abrir canaleta nem rasgo horizontal em parede estrutural. Tubo de água e esgoto passa em parede de vedação ou shaft; eletroduto passa na vertical, pelos furos.</li><li>Onde o septo do bloco de cima não assenta sobre o de baixo, a norma manda calcular com argamassa parcial (6.2.2.3): conferir a família escolhida.</li><li>Ferro da alvenaria: diâmetro máximo de 25 mm, ou 6,3 mm dentro da junta de argamassa, e no máximo 8% da área do furo, contando a emenda. Cobrimento de graute de pelo menos 15 mm.</li><li>Controle: ensaio de bloco, argamassa, graute e prisma antes e durante a obra.</li></ul>");
    /* 9 os mesmos números em cores (js/alvmapa.js); a do deslocamento traz a conta e o limite */
    var MP = global.AlvMapa || (typeof require === "function" ? (function () { try { return require("./alvmapa.js"); } catch (e) { return null; } })() : null), nr = 9;
    if (MP && R.trechos.length) {
      var pd = V.ativo ? MP.piorDesloc(E, R) : null, figs = MP.MODOS.filter(function (m) { return !m.vento || V.ativo; }).map(function (m) { var mp = MP.mapa(E, R, { modo: m.id, op: m.id === "deslocamento" && pd ? "c" + pd.caso : "", malha: 0.6 }); return mp.ok ? '<figure style="margin:0;break-inside:avoid;page-break-inside:avoid"><figcaption><b>' + esc(mp.titulo) + "</b></figcaption>" + MP.svg(mp, { w: 460, h: 300 }) + '<div style="font-size:10px">' + mp.notas.map(esc).join(" ") + "</div></figure>" : ""; }).join("");
      h.push("<h2>9. Resultados em cores</h2>"); nr = 10;
      function mm(v) { return f(v * 1000, v < 0.001 ? 3 : 2); }
      if (pd) { h.push(eq("Deslocamento no topo com o vento frequente (ψ<sub>1</sub> = 0,30): " + mm(pd.max) + " mm; limite H/1700 = " + mm(pd.limite) + " mm") + eq("Entre pavimentos: " + mm(pd.entre) + " mm; limite H<sub>i</sub>/850 = " + mm(pd.hEntre / 850) + " mm")); h.push("<p>Flexão (M/EI) e corte (1,2·V/GA) das paredes, laje rígida no plano dela, seção sem fissura, E = " + pd.pav[0].coef + "·f<sub>pk</sub>. Limites da NBR 16868-1:2020, 10.3.3. " + (pd.passa ? "Passa." : '<span class="ph">Não passa.</span>') + "</p>"); if (!pd.passa) pend.push("Deslocamento do vento acima do limite."); }
      h.push('<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px 18px">' + figs + "</div>");
    }
    h.push("<h2>" + nr + ". Referências</h2><ul><li>ABNT NBR 16868-1:2020, Alvenaria estrutural: projeto (conferida em cópia de consulta; o responsável técnico confere no exemplar dele).</li><li>ABNT NBR 6120:2019, Ações para o cálculo de estruturas de edificações.</li><li>ABNT NBR 6118, Projeto de estruturas de concreto (repartição da carga da laje).</li><li>ABNT NBR 6123:2023, Forças devidas ao vento em edificações.</li><li>ABNT NBR 8681:2003, Ações e segurança nas estruturas.</li><li>" + (conc ? "ABNT NBR 6136, Blocos vazados de concreto simples para alvenaria." : "ABNT NBR 15270, Componentes cerâmicos: blocos e tijolos para alvenaria.") +
      "</li><li>BASTOS, P. S. S. Alvenaria estrutural. Bauru: UNESP, 2021.</li><li>" + (conc ? "PARSEKIAN, G. A.; MEDEIROS, W. A. Parâmetros de projeto de alvenaria estrutural com blocos de concreto. São Carlos, 2021." : "PARSEKIAN, G. A.; SOARES, M. M. Alvenaria estrutural em blocos cerâmicos. São Paulo, 2010.") + "</li></ul>");
    h.push('<div class="sig">' + ph(rt.nome, "responsável técnico") + "<br>" + ph([rt.titulo, rt.registro].filter(Boolean).join(", "), "título e registro") + "</div>");
    if (!rt.nome) pend.push("Responsável técnico não informado."); if (!ob.nome && !E.obra) pend.push("Nome da obra não informado.");
    var titulo = "Memorial de cálculo, alvenaria estrutural" + (ob.nome || E.obra ? ", " + (ob.nome || E.obra) : "");
    return { ok: true, titulo: titulo, pendencias: pend.concat(R.erros), html: '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + esc(titulo) + "</title><style>" + CSS + "</style></head><body>" + h.join("\n") + "</body></html>" };
  }
  var AlvEstruturalMem = { gerar: gerar, T: { CSS: CSS, f: f, eq: eq, tab: tab, esc: esc, ph: ph, hoje: hoje } };   /* T: o papel do memorial, o mesmo na contenção (js/alvarrimomem.js) */
  global.AlvEstruturalMem = AlvEstruturalMem;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvEstruturalMem;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
