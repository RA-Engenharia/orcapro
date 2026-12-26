/* =====================================================================
 * paredepaginacao.js — A PRANCHA DE PAGINAÇÃO DA PAREDE: a elevação numerada que o pedreiro e o montador leem.
 *
 * Motor PURO (Node-testável, ES5): recebe o resultado do assentamento (js/alvassentamento.js `paginar`) ou do
 * quadro seco (js/paredeseca.js `gerar`/`paraParede`) e devolve SVG + tabela + o documento para imprimir/PDF.
 * Não calcula nada de novo: desenha o que o motor já decidiu — a mesma peça que o 3D assenta e que o
 * quantitativo conta. Por isso a soma da tabela TEM de bater com as peças do motor (o teste cobra).
 *
 * Pedido do Rogério (29/11/2026): "paginações de alvenaria estrutural… bloco cerâmico também… chapas do drywall
 * paginadas para extrair quantitativo". 30/11: "faça tudo que ficou faltando".
 *
 * O QUE SAI
 *   · ALVENARIA: a elevação com cada peça numerada pelo TIPO (mesma peça, mesmo corte = mesmo número), as fiadas
 *     contadas da base, os vãos, vergas e contravergas; a tabela Nº · peça · medida · função · quantidade · insumo.
 *   · PAREDE SECA: uma elevação por CAMADA DE CHAPA (face de fora e de dentro — a de dentro desenhada como quem
 *     está do lado de dentro), os eixos dos montantes por trás, cada chapa numerada pela medida (recortada em L
 *     tem número próprio); a tabela das chapas e o resumo do quadro.
 *
 * Teste: node tools/test-paredepaginacao.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : (d == null ? 0 : d); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { var x = num(v).toFixed(c == null ? 2 : c); return x.replace(".", ","); }
  function cm(m) { var v = Math.round(num(m) * 1000) / 10; return (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(v)).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function AU() { return global.AlvUnidades || null; }

  var PAPEL = { inteiro: "inteiro", meio: "meio bloco", "amarracao-l": "amarração em L", "amarracao-t": "amarração em T", "canaleta-u": "canaleta (verga/cinta)",
                "meia-canaleta": "meia canaleta", "canaleta-j": "canaleta J", compensador: "compensador" };
  /* cor clara por grupo da unidade (a mesma família de cor do 3D, para o papel) */
  var COR = { ceramico_vedacao: "#ecd3c3", ceramico_vedacao_v: "#ecd3c3", ceramico_estrutural: "#e6c8b6", tijolo_macico: "#ebcdb9", concreto: "#dedcd7",
              concreto_celular: "#f3f1ec", gesso: "#f7f6f2", solo_cimento: "#e5cdb7", vidro: "#e3f0f2", cobogo_ceramico: "#ecd3c3", cobogo_concreto: "#dcdad6" };

  /* ================================================================ ALVENARIA */
  /* os TIPOS de peça (mesma unidade, mesma medida, mesmo papel = mesmo número), na ordem: inteiro, meio, os demais, cortes */
  function tiposAlvenaria(res) {
    var U = AU(), mapa = {}, lista = [];
    arr(res && res.pecas).forEach(function (p, i) {
      var k = p.u + "|" + Math.round(num(p.c) * 1000) + "|" + Math.round(num(p.a) * 1000) + "|" + (p.papel || "inteiro") + "|" + (p.corte ? 1 : 0);
      var t = mapa[k];
      if (!t) {
        var u = U ? U.unidade(p.u) : null;
        t = mapa[k] = { chave: k, u: p.u, nome: u ? u.nome : p.u, c: num(p.c), a: num(p.a), l: num(p.l), papel: p.papel || "inteiro", corte: !!p.corte, qtd: 0,
                        sinapi: u && u.sinapi ? u.sinapi : null, sinapiUn: u && u.sinapiUn ? u.sinapiUn : null, grupo: u ? u.grupo : "", pecas: [] };
        lista.push(t);
      }
      t.qtd++; t.pecas.push(i);
    });
    function peso(t) { return t.corte ? 3 : (t.papel === "inteiro" ? 0 : (t.papel === "meio" ? 1 : 2)); }
    lista.sort(function (x, y) { return peso(x) - peso(y) || y.qtd - x.qtd || y.c - x.c; });
    lista.forEach(function (t, i) { t.n = i + 1; });
    var porPeca = {}; lista.forEach(function (t) { t.pecas.forEach(function (i) { porPeca[i] = t.n; }); });
    return { tipos: lista, porPeca: porPeca };
  }

  function svgAlvenaria(res, opts) {
    opts = opts || {};
    var L = num(res.L), H = num(res.H); if (!(L > 0 && H > 0)) return "";
    var W = num(opts.largura, 1000), mg = 46, s = (W - 2 * mg) / L, Hpx = H * s + 2 * mg + 10;
    function X(x) { return r1(mg + x * s); } function Y(y) { return r1(mg + (H - y) * s); }
    var T = tiposAlvenaria(res), out = [];
    out.push('<svg xmlns="http://www.w3.org/2000/svg" class="pp-elev" viewBox="0 0 ' + W + " " + r1(Hpx) + '" width="100%" font-family="Arial, Helvetica, sans-serif">');
    out.push('<defs><pattern id="pp-corte" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9a8f86" stroke-width="1"/></pattern></defs>');
    /* a parede (o fundo é a argamassa: a junta aparece entre as peças) */
    out.push('<rect x="' + X(0) + '" y="' + Y(H) + '" width="' + r1(L * s) + '" height="' + r1(H * s) + '" fill="#cfc8bd" stroke="#222" stroke-width="1.4"/>');
    var fs = Math.max(6, Math.min(13, r1(Math.min(0.19, num(res.modulo && res.modulo.v, 0.2)) * s * 0.42)));
    arr(res.pecas).forEach(function (p, i) {
      var t = T.tipos[T.porPeca[i] - 1], x0 = X(p.x), y0 = Y(p.y + p.a), w = r1(p.c * s), h = r1(p.a * s);
      out.push('<rect class="pp-peca" data-n="' + T.porPeca[i] + '" x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="' + (COR[t.grupo] || "#ecd3c3") + '" stroke="#5b524b" stroke-width="0.6"/>');
      /* a mesma cor por papel da planta (js/alvplanta.js CORES), por cima da cor do material */
      var AP = global.AlvPlanta, papel = AP ? AP.tipoDe(p) : "inteiro", cp = AP && papel !== "inteiro" ? AP.CORES[papel] : null;
      if (cp) out.push('<rect class="pp-papel" data-papel="' + papel + '" x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="' + cp.cor + '" fill-opacity="' + cp.op + '"/>');
      /* canaleta J: o traço é a aba baixa, onde a laje apoia */
      var uj = p.papel === "canaleta-j" && AU() ? AU().unidade(p.u) : null;
      if (uj) { var ya = Y(p.y + (uj.aBaixo || uj.a - 0.05)); out.push('<line class="pp-aba-j" x1="' + x0 + '" y1="' + ya + '" x2="' + r1(x0 + w) + '" y2="' + ya + '" stroke="#7a0f3c" stroke-width="1.6" stroke-dasharray="6 3"/>'); }
      if (p.corte) out.push('<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="url(#pp-corte)" opacity="0.55"/>');
      if (w > fs * 0.9 && h > fs * 0.9) out.push('<text class="pp-num" x="' + r1(x0 + w / 2) + '" y="' + r1(y0 + h / 2 + fs * 0.36) + '" font-size="' + fs + '" text-anchor="middle" fill="#2a2420">' + T.porPeca[i] + "</text>");
    });
    /* vergas e contravergas pré-moldadas ou moldadas (a de canaleta já é peça numerada) */
    arr(res.vergas).forEach(function (v) {
      if (v.modo === "canaleta") return;
      out.push('<rect class="pp-verga" x="' + X(v.x0) + '" y="' + Y(v.y1) + '" width="' + r1((v.x1 - v.x0) * s) + '" height="' + r1((v.y1 - v.y0) * s) + '" fill="#b9b4ac" stroke="#333" stroke-width="0.8"/>');
      out.push('<text x="' + r1(X((v.x0 + v.x1) / 2)) + '" y="' + r1(Y((v.y0 + v.y1) / 2) + 4) + '" font-size="10" text-anchor="middle" fill="#111">' + esc(v.tipo === "contraverga" ? "contraverga" : "verga") + (v.modo ? " " + esc(v.modo) : "") + "</text>");
    });
    /* vãos */
    arr(opts.vaos).forEach(function (v) {
      var x0 = X(v.x0), y0 = Y(v.y1), w = r1((v.x1 - v.x0) * s), h = r1((v.y1 - v.y0) * s);
      out.push('<g class="pp-vao"><rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="#fff" stroke="#222" stroke-width="1"/>' +
               '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + r1(x0 + w) + '" y2="' + r1(y0 + h) + '" stroke="#aaa" stroke-width="0.6"/><line x1="' + r1(x0 + w) + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + r1(y0 + h) + '" stroke="#aaa" stroke-width="0.6"/>' +
               '<text x="' + r1(x0 + w / 2) + '" y="' + r1(y0 + h / 2) + '" font-size="11" text-anchor="middle" fill="#222">' + esc((v.tipo === "porta" ? "PORTA " : "JANELA ") + cm(v.x1 - v.x0) + " × " + cm(v.y1 - v.y0)) + "</text></g>");
    });
    /* fiadas contadas da base (à esquerda) */
    arr(res.fiadas).forEach(function (f, i) {
      if (i % (res.fiadas.length > 24 ? 2 : 1)) return;
      out.push('<text class="pp-fiada" x="' + (mg - 6) + '" y="' + r1(Y(f.y + f.a / 2) + 3.5) + '" font-size="9" text-anchor="end" fill="#555">' + (i + 1) + "</text>");
    });
    out.push('<text x="' + (mg - 6) + '" y="' + (mg - 8) + '" font-size="9" text-anchor="end" fill="#555">fiada</text>');
    /* cotas: comprimento embaixo, altura à direita */
    var yc = r1(Y(0) + 22), xc = r1(X(L) + 22);
    out.push('<g class="pp-cota" stroke="#222" stroke-width="0.8"><line x1="' + X(0) + '" y1="' + yc + '" x2="' + X(L) + '" y2="' + yc + '"/><line x1="' + X(0) + '" y1="' + (yc - 5) + '" x2="' + X(0) + '" y2="' + (yc + 5) + '"/><line x1="' + X(L) + '" y1="' + (yc - 5) + '" x2="' + X(L) + '" y2="' + (yc + 5) + '"/>' +
             '<line x1="' + xc + '" y1="' + Y(0) + '" x2="' + xc + '" y2="' + Y(H) + '"/><line x1="' + (xc - 5) + '" y1="' + Y(0) + '" x2="' + (xc + 5) + '" y2="' + Y(0) + '"/><line x1="' + (xc - 5) + '" y1="' + Y(H) + '" x2="' + (xc + 5) + '" y2="' + Y(H) + '"/></g>');
    out.push('<text x="' + r1(X(L / 2)) + '" y="' + (yc - 4) + '" font-size="11" text-anchor="middle">' + cm(L) + " cm</text>");
    out.push('<text x="' + (xc + 4) + '" y="' + r1(Y(H / 2)) + '" font-size="11" transform="rotate(-90 ' + (xc + 4) + " " + r1(Y(H / 2)) + ')" text-anchor="middle">' + cm(H) + " cm</text>");
    out.push("</svg>");
    return out.join("");
  }

  function tabelaAlvenaria(res) {
    var T = tiposAlvenaria(res), linhas = T.tipos.map(function (t) {
      return { n: t.n, peca: t.nome, medida: cm(t.c) + " × " + cm(t.a) + " (esp. " + cm(t.l) + ")", papel: (PAPEL[t.papel] || t.papel) + (t.corte ? " · cortada" : ""), qtd: t.qtd,
               sinapi: t.sinapi ? t.sinapi + (t.sinapiUn ? " (insumo por " + t.sinapiUn + ", não por peça)" : "") : "—" };
    });
    var total = linhas.reduce(function (s, l) { return s + l.qtd; }, 0);
    return { linhas: linhas, total: total, vergas: arr(res.vergas).map(function (v) { return { tipo: v.tipo, modo: v.modo, comp: num(v.x1) - num(v.x0) }; }) };
  }

  /* ================================================================ PAREDE SECA */
  function tiposChapas(cc) {
    var mapa = {}, lista = [], por = [];
    arr(cc.lista).forEach(function (rc, i) {
      var w = Math.round((rc.u1 - rc.u0) * 1000), h = Math.round((rc.y1 - rc.y0) * 1000), rec = rc.pol ? 1 : 0;
      var k = w + "|" + h + "|" + rec, t = mapa[k];
      if (!t) { t = mapa[k] = { w: w / 1000, h: h / 1000, recortada: !!rec, inteira: !!rc.inteira, qtd: 0, idx: [] }; lista.push(t); }
      t.qtd++; t.idx.push(i);
    });
    lista.sort(function (x, y) { return (x.recortada - y.recortada) || (y.inteira - x.inteira) || y.qtd - x.qtd || y.w - x.w; });
    lista.forEach(function (t, i) { t.n = i + 1; t.idx.forEach(function (j) { por[j] = t.n; }); });
    return { tipos: lista, porChapa: por };
  }

  function svgSeca(r, cc, rotChapa, opts) {
    opts = opts || {};
    var L = num(r.L), H = num(r.H); if (!(L > 0 && H > 0)) return "";
    /* ⚠ revisão 30/11 (M2): o u da parede cresce para a DIREITA de quem olha do lado +w (a face "dentro"; com inverterFaces, a "fora").
       Quem olha a OUTRA face vê o u crescer para a esquerda — essa é a desenhada espelhada. */
    var inv = !!(r.parede && r.parede.inverterFaces), esp = (cc.face === "fora") !== inv;
    var W = num(opts.largura, 1000), mg = 46, s = (W - 2 * mg) / L, Hpx = H * s + 2 * mg + 10;
    function X(u) { return r1(mg + (esp ? L - u : u) * s); } function Y(y) { return r1(mg + (H - y) * s); }
    var T = tiposChapas(cc), out = [];
    out.push('<svg xmlns="http://www.w3.org/2000/svg" class="pp-elev" viewBox="0 0 ' + W + " " + r1(Hpx) + '" width="100%" font-family="Arial, Helvetica, sans-serif">');
    out.push('<rect x="' + X(esp ? L : 0) + '" y="' + Y(H) + '" width="' + r1(L * s) + '" height="' + r1(H * s) + '" fill="#fafafa" stroke="#222" stroke-width="1.4"/>');
    var cor = /_ru_/.test(cc.chapa) ? "#d9ecd9" : /_rf_/.test(cc.chapa) ? "#f6dade" : /cimenticia/.test(cc.chapa) ? "#e3e3e0" : /osb/.test(cc.chapa) ? "#efdcbc" : "#f1f0ec";
    arr(cc.lista).forEach(function (rc, i) {
      var n = T.porChapa[i], pts = rc.pol ? rc.pol : [[rc.u0, rc.y0], [rc.u1, rc.y0], [rc.u1, rc.y1], [rc.u0, rc.y1]];
      out.push('<polygon class="pp-chapa" data-n="' + n + '" points="' + pts.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" ") + '" fill="' + cor + '" stroke="#444" stroke-width="0.9"/>');
      var cxu = (rc.u0 + rc.u1) / 2, cy = (rc.y0 + rc.y1) / 2;
      if (rc.pol) { var sx = 0, sy = 0; pts.forEach(function (p) { sx += p[0]; sy += p[1]; }); cxu = sx / pts.length; cy = sy / pts.length; }
      out.push('<text class="pp-num" x="' + X(cxu) + '" y="' + r1(Y(cy) + 5) + '" font-size="14" text-anchor="middle" fill="#222">' + n + "</text>");
    });
    /* eixos dos montantes por trás (a junta cai sobre eles) */
    arr(r.perfis).forEach(function (q) {
      if (/^guia|verga|contraverga/.test(q.tipo)) return;
      var u = (q.u0 + q.u1) / 2;
      out.push('<line class="pp-montante" x1="' + X(u) + '" y1="' + Y(num(q.y1, H)) + '" x2="' + X(u) + '" y2="' + Y(num(q.y0, 0)) + '" stroke="#7a8794" stroke-width="0.7" stroke-dasharray="5 3"/>');
    });
    arr(r.vaos).forEach(function (v) {
      var xa = Math.min(X(v.x0), X(v.x1)), w = r1((v.x1 - v.x0) * s), h = r1((v.y1 - v.y0) * s), y0 = Y(v.y1);
      out.push('<g class="pp-vao"><rect x="' + xa + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="#fff" stroke="#222" stroke-width="1"/><text x="' + r1(xa + w / 2) + '" y="' + r1(y0 + h / 2) + '" font-size="11" text-anchor="middle">' +
               esc((num(v.y0) < 0.05 ? "PORTA " : "JANELA ") + cm(v.x1 - v.x0) + " × " + cm(v.y1 - v.y0)) + "</text></g>");
    });
    var yc = r1(Y(0) + 22);
    out.push('<line x1="' + mg + '" y1="' + yc + '" x2="' + r1(mg + L * s) + '" y2="' + yc + '" stroke="#222" stroke-width="0.8"/><text x="' + r1(mg + L * s / 2) + '" y="' + (yc - 4) + '" font-size="11" text-anchor="middle">' + cm(L) + " cm · " + esc(rotChapa) + (cc.face === "dentro" ? " · vista de dentro" : " · vista de fora") + "</text>");
    out.push("</svg>");
    return out.join("");
  }

  /* ================================================================ O DOCUMENTO */
  function tabelaHtml(cab, linhas) {
    return '<table class="pp-tab"><thead><tr>' + cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
           linhas.map(function (l) { return "<tr>" + l.map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
  }
  function documento(d) {
    d = d || {};
    var blocos = [], titulo = "Paginação da parede " + (d.paredeNome || d.paredeId || "");
    if (d.alvenaria && d.alvenaria.ok) {
      var R = d.alvenaria, tb = tabelaAlvenaria(R);
      blocos.push("<section><h2>Elevação — " + esc(R.rotulo || R.familia) + " · junta " + cm(R.junta) + " cm · vista do lado " + (d.vistaAlv === "fora" ? "de fora" : "de dentro") + "</h2>" + svgAlvenaria(R, { vaos: d.vaos }) +
        tabelaHtml(["Nº", "Peça", "Medida c × a (cm)", "Função", "Quantidade", "Insumo SINAPI"], tb.linhas.map(function (l) { return [l.n, l.peca, l.medida, l.papel, l.qtd, l.sinapi]; }).concat([["", "TOTAL DE PEÇAS", "", "", tb.total, ""]])) +
        (tb.vergas.length ? tabelaHtml(["Elemento", "Execução", "Comprimento (m)"], tb.vergas.map(function (v) { return [v.tipo, v.modo || "", br(v.comp)]; })) : "") +
        '<p class="pp-obs">Área bruta ' + br(R.areaBruta) + " m² · vãos " + br(R.areaVaos) + " m² · líquida " + br(R.areaLiquida) + " m² · argamassa de assentamento " + br(R.argamassaM3, 3) + " m³" +
        (num(R.grauteM3) > 0 ? " · graute " + br(R.grauteM3, 3) + " m³" : "") + ". Peças hachuradas = cortadas na obra. Fiadas contadas a partir da base.</p>" +
        (arr(R.avisos).length ? '<p class="pp-av">' + arr(R.avisos).map(esc).join("<br>") + "</p>" : "") + "</section>");
    }
    if (d.seca && d.seca.ok) {
      var S = d.seca, CH = d.chapas || {};
      Object.keys(S.chapas || {}).forEach(function (ix) {
        var cc = S.chapas[ix], ch = CH[cc.chapa] || {}, rot = ch.rotulo || cc.chapa, T = tiposChapas(cc);
        blocos.push("<section><h2>Face " + (cc.face === "fora" ? "de fora" : "de dentro") + " — " + esc(rot) + "</h2>" + svgSeca(S, cc, rot) +
          tabelaHtml(["Nº", "Chapa", "Largura × altura (cm)", "Situação", "Quantidade"], T.tipos.map(function (t) { return [t.n, rot, cm(t.w) + " × " + cm(t.h), t.recortada ? "recortada (vão)" : (t.inteira ? "inteira" : "cortada"), t.qtd]; })) + "</section>");
      });
      var Q = S.quant;
      if (Q) blocos.push("<section><h2>Quadro</h2>" + tabelaHtml(["Item", "Quantidade"], [
        [Q.montante.perfil + " (montantes)", Q.montante.pecas + " peças · " + br(Q.montante.metros) + " m · " + Q.montante.barras + " barras"],
        [Q.guia.perfil + " (guias, vergas)", br(Q.guia.metros) + " m · " + Q.guia.barras + " barras"],
        ["Parafusos chapa/perfil 25 · 35 · metal/metal", Q.parafusos.chapaPerfil25 + " · " + Q.parafusos.chapaPerfil35 + " · " + Q.parafusos.metalMetal],
        ["Massa de junta · fita", br(Q.massaJuntaKg) + " kg · " + br(Q.fitaM) + " m"],
        ["Composição SINAPI", Q.sinapi || Q.sinapiObs]
      ]) + '<p class="pp-obs">Linhas tracejadas = eixo dos montantes (toda junta vertical cai sobre um). Face de dentro desenhada como vista de dentro.</p>' +
        (arr(S.avisos).length ? '<p class="pp-av">' + arr(S.avisos).map(esc).join("<br>") + "</p>" : "") + "</section>");
    }
    if (!blocos.length) blocos.push('<p class="pp-av">Esta parede não tem paginação: ' + esc(d.motivo || "ela não é de alvenaria assentada nem de chapas.") + "</p>");
    var css = "@page{size:A4 landscape;margin:12mm}body{font:12px Arial,Helvetica,sans-serif;color:#111;margin:0 auto;max-width:1100px;padding:10px}" +
              "header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #111;padding-bottom:6px;margin-bottom:10px}h1{font-size:18px;margin:0}" +
              "h2{font-size:14px;margin:14px 0 6px}section{page-break-inside:avoid;break-inside:avoid;margin-bottom:16px}.pp-tab{border-collapse:collapse;width:100%;margin-top:6px}" +
              ".pp-tab th,.pp-tab td{border:1px solid #999;padding:3px 6px;text-align:left}.pp-tab th{background:#eee}.pp-obs{color:#444}.pp-av{color:#8a4b00}" +
              "@media print{.pp-bar{display:none}}.pp-bar{margin:8px 0}";
    return "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + esc(titulo) + "</title><style>" + css + "</style></head><body>" +
           "<header><div><h1>" + esc(titulo) + "</h1><div>" + esc(d.tipoRotulo || "") + "</div></div><div>" + esc(d.obra || "") + (d.data ? " · " + esc(d.data) : "") + "</div></header>" +
           '<div class="pp-bar"><button onclick="window.print()">Imprimir / salvar PDF</button></div>' + blocos.join("") +
           '<p class="pp-obs">Gerado pelo OrçaPRO a partir do modelo: as peças são as mesmas do 3D e do quantitativo. Conferir as medidas da obra antes de cortar.</p></body></html>';
  }

  var ParedePaginacao = { tiposAlvenaria: tiposAlvenaria, svgAlvenaria: svgAlvenaria, tabelaAlvenaria: tabelaAlvenaria, tiposChapas: tiposChapas, svgSeca: svgSeca, documento: documento };
  global.ParedePaginacao = ParedePaginacao;
  if (typeof module !== "undefined" && module.exports) module.exports = ParedePaginacao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
