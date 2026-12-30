/* =====================================================================
 * pranchaui.js — o HTML da FOLHA para imprimir (sem estado, sem DOM vivo)
 *
 *   folha(prancha, folha, recursos) → a folha em milímetros (moldura,
 *                                    blocos, coluna e carimbo)
 *   documento(prancha, recursos)    → o documento inteiro com @page no
 *                                    tamanho do papel, pronto para o
 *                                    "Imprimir → Salvar como PDF"
 *
 * `recursos` já vem resolvido pela tela (a foto de cada vista, as imagens
 * do IndexedDB, o logo da empresa): aqui nada é assíncrono.
 * ===================================================================== */
(function (global) {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mm(v) { return (+v).toFixed(2) + 'mm'; }
  function abs(x, y, w, h, extra) { return 'position:absolute;left:' + mm(x) + ';top:' + mm(y) + ';width:' + mm(w) + ';height:' + mm(h) + ';' + (extra || ''); }

  /* ---------------------------------------------------------- CARIMBO RA
   * O modelo "RA" (js/prancha.js carimboRA: o gabarito 180 × 115 do
   * escritório, no fator do formato) em SVG: as mesmas primitivas que o DXF
   * desenha. Os campos ligados a parâmetro levam data-pr-param (o editor e
   * as e2e leem). Logos: os DA PRANCHA, senão o da conta. */
  var COR_DESTAQUE = '#00406A';
  var COR_CAMADA = { 'RA-CARIMBO-ROTULO': '#444', 'RA-CARIMBO-DESTAQUE': COR_DESTAQUE };
  function carimboRA(pr, fl, g, rec) {
    var PR = global.Prancha, c = pr.carimbo || {}, k = g.carimbo;
    var daPrancha = (c.logos || []).map(function (ch) { return rec.imagens && rec.imagens[ch]; }).filter(function (s) { return !!s; });
    var logos = daPrancha.length ? daPrancha : (rec.logo ? [rec.logo] : []);
    var L = PR.carimboRA(pr, fl, rec.projeto, rec.empresa, g, { logos: logos.length }), cam = PR.CAMADAS_CARIMBO_RA, A = PR.ALT_MAIUSCULA, s = [];
    function n(v) { return Math.round(v * 1000) / 1000; }
    function pena(c0) { return n((cam[c0] || [0, 0.18])[1]); }
    s.push('<rect x="0" y="0" width="' + n(L.w) + '" height="' + n(L.h) + '" fill="#fff"/>');
    L.logos.forEach(function (b, i) { s.push('<image href="' + esc(logos[i]) + '" x="' + n(b.x) + '" y="' + n(b.y) + '" width="' + n(b.w) + '" height="' + n(b.h) + '" preserveAspectRatio="xMidYMid meet"/>'); });
    L.retangulos.forEach(function (r) { s.push('<rect x="' + n(r.x) + '" y="' + n(r.y) + '" width="' + n(r.w) + '" height="' + n(r.h) + '" fill="none" stroke="#111" stroke-width="' + pena(r.camada) + '"/>'); });
    L.linhas.forEach(function (l) { s.push('<line x1="' + n(l.x1) + '" y1="' + n(l.y1) + '" x2="' + n(l.x2) + '" y2="' + n(l.y2) + '" stroke="' + (l.camada === 'RA-CARIMBO-DESTAQUE' ? COR_DESTAQUE : '#111') + '" stroke-width="' + pena(l.camada) + '"/>'); });
    L.textos.forEach(function (t) {
      s.push('<text x="' + n(t.x) + '" y="' + n(t.y) + '" font-size="' + n(t.h / A) + '" text-anchor="' + (t.al === 'C' ? 'middle' : 'start') + '" fill="' + (COR_CAMADA[t.camada] || '#111') + '"' +
        (t.negrito ? ' font-weight="bold"' : '') + (t.param ? ' data-pr-param="' + t.param + '"' : '') + (t.campo ? ' data-cr="' + t.campo + '"' : '') + '>' + esc(t.s) + '</text>');
    });
    /* EDITOR da folha: zonas de clique dos campos editáveis (transparentes; o PDF não leva) */
    if (rec.editor) (L.zonas || []).forEach(function (z) { s.push('<rect data-pv-cr="' + z.campo + '" x="' + n(z.x) + '" y="' + n(z.y) + '" width="' + n(z.w) + '" height="' + n(z.h) + '" fill="#1a6cb5" fill-opacity="0" style="cursor:text"><title>' + (/^(obra|proprietario|local|contratante)$/.test(z.campo) ? 'Clique para editar — vale para todas as folhas deste conjunto' : 'Clique para editar — só esta folha') + '</title></rect>'); });
    return '<div data-pr-carimbo="RA" style="' + abs(k.x, k.y, k.w, k.h, 'background:#fff') + '"><svg xmlns="http://www.w3.org/2000/svg" width="' + mm(L.w) + '" height="' + mm(L.h) + '" viewBox="0 0 ' + n(L.w) + ' ' + n(L.h) + '" style="display:block;overflow:visible;white-space:pre;font-family:Arial,Helvetica,sans-serif">' + s.join('') + '</svg></div>';
  }

  function carimbo(pr, fl, g, rec) {
    if (global.Prancha && global.Prancha.modeloCarimbo && global.Prancha.modeloCarimbo(pr) === 'RA' && global.Prancha.carimboRA) return carimboRA(pr, fl, g, rec || {});
    var c = (global.Prancha && global.Prancha.carimboResolvido ? global.Prancha.carimboResolvido(pr) : pr.carimbo) || {}, k = g.carimbo, total = (pr.folhas || []).length;   /* #campo livre resolvido (js/prancha.js autotexto) */
    /* sem os dados na prancha, os do cadastro da conta (rec.empresa = Empresa.dados()) */
    var E = (rec && rec.empresa) || {}, cResp = c.responsavel || E.responsavel || '';
    var cReg = c.registro || (global.Prancha && global.Prancha.fmtRegistro ? global.Prancha.fmtRegistro(E.crea, c.titulo || E.titulo) : '');
    /* P8 — CARIMBO PARAMETRIZADO: os rótulos leem os parâmetros da folha (js/prancha.js
       parametrosFolha, nomes em PT-BR). Sem parâmetro preenchido, sai o carimbo de antes. */
    var PR = global.Prancha, pm = (PR && PR.mapaParametros) ? PR.mapaParametros(pr, fl, rec.projeto) : null;
    var revP = (PR && PR.revisoesNaFolha && rec.projeto) ? PR.revisoesNaFolha(fl, rec.projeto).map(function (r) { return [r.numero, r.descricao, r.data]; }) : [];
    var revs = (revP.length ? revP : (c.revisoes || [])).slice(-3).map(function (r) {
      return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>';
    }).join('');
    var fs = Math.max(5.2, Math.min(7.4, k.w / 30));
    /* ⚠ os logos DA PRANCHA vêm antes do logo da conta: a prancha que a RA assina, aberta na conta da
       construtora, sairia só com o logo da construtora — e o nome de quem projetou sumia do carimbo */
    var logos = (c.logos || []).map(function (ch) { return rec.imagens && rec.imagens[ch]; }).filter(function (s) { return !!s; });
    if (!logos.length && rec.logo) logos = [rec.logo];
    var faixaLogo = logos.length ? logos.map(function (s) { return '<img src="' + esc(s) + '" style="max-height:' + mm(k.h * 0.15) + ';max-width:' + mm(k.w * 0.9 / logos.length) + '">'; }).join('')
      : '<b>' + esc(c.empresa || E.nome || '') + '</b>';
    return '<div style="' + abs(k.x, k.y, k.w, k.h, 'border-top:0.35mm solid #111;font-size:' + fs + 'pt;display:flex;flex-direction:column;background:#fff') + '">' +
      (revs ? '<table style="border-collapse:collapse;width:100%"><tr><th style="border:0.2mm solid #111;width:10%">REV</th><th style="border:0.2mm solid #111">DESCRIÇÃO</th><th style="border:0.2mm solid #111;width:18%">DATA</th></tr>' +
        revs.replace(/<td>/g, '<td style="border:0.2mm solid #111;padding:0.4mm 1mm">') + '</table>' : '') +
      '<div style="display:flex;align-items:center;justify-content:center;gap:4mm;flex:0 0 ' + mm(k.h * 0.18) + ';border-bottom:0.2mm solid #111">' +
        faixaLogo + '</div>' +
      '<div style="padding:0.8mm 1mm;border-bottom:0.2mm solid #111;text-align:center;font-weight:bold;color:#00406A">' + esc(c.obra || pr.nome) + '</div>' +
      '<div style="padding:0.6mm 1mm;border-bottom:0.2mm solid #111"><span style="font-size:0.8em;color:#444">CONTEÚDO DA PRANCHA</span><div style="text-align:center;font-weight:bold" data-pr-param="SHEET_NAME">' + esc(fl.conteudo || pr.nome) + '</div></div>' +
      '<div style="padding:0.6mm 1mm;border-bottom:0.2mm solid #111;flex:1"><span style="font-size:0.8em;color:#444">RESPONSÁVEL TÉCNICO</span><div>' + esc(cResp) + (cReg ? ' — ' + esc(cReg) : '') + '</div>' +
        (c.contratante ? '<span style="font-size:0.8em;color:#444">CONTRATANTE</span><div>' + esc(c.contratante) + '</div>' : '') +
        (c.proprietario ? '<span style="font-size:0.8em;color:#444">PROPRIETÁRIO</span><div>' + esc(c.proprietario) + '</div>' : '') +
        (c.local ? '<span style="font-size:0.8em;color:#444">LOCAL</span><div>' + esc(c.local) + '</div>' : '') + '</div>' +
      responsaveis(fl, pm) +
      '<div style="display:flex;border-top:0"><div style="flex:1;padding:0.5mm 1mm;border-right:0.2mm solid #111"><span style="font-size:0.8em;color:#444">DATA</span><div data-pr-param="SHEET_ISSUE_DATE">' + esc(pm ? pm.SHEET_ISSUE_DATE : c.data) + '</div></div>' +
        '<div style="flex:1;padding:0.5mm 1mm;border-right:0.2mm solid #111"><span style="font-size:0.8em;color:#444">ESCALA</span><div data-pr-param="SHEET_SCALE">' + esc(pm ? pm.SHEET_SCALE : fl.escala) + '</div></div>' +
        '<div style="flex:2;padding:0.5mm 1mm;border-right:0.2mm solid #111"><span style="font-size:0.8em;color:#444">COD.</span><div data-pr-param="SHEET_NUMBER">' + esc(fl.numero || ((c.codigo || '') + (c.codigo ? '-' + ('0' + fl.n).slice(-2) : ''))) + '</div></div>' +
        '<div style="flex:1.2;padding:0.5mm 1mm;text-align:center"><span style="font-size:0.8em;color:#444">FOLHA</span><div style="font-size:1.9em">' + ('0' + fl.n).slice(-2) + '<span style="font-size:0.55em">/' + ('0' + total).slice(-2) + '</span></div></div></div>' +
      '</div>';
  }

  /* P8: Projetado / Desenhado / Verificado / Aprovado por (só quando a folha tem algum preenchido) */
  function responsaveis(fl, pm) {
    if (!pm || !(fl.projetadoPor || fl.desenhadoPor || fl.verificadoPor || fl.aprovadoPor)) return '';
    return '<div style="display:flex;border-bottom:0.2mm solid #111">' + [["PROJETO", "SHEET_DESIGNED_BY"], ["DESENHO", "SHEET_DRAWN_BY"], ["VERIFICAÇÃO", "SHEET_CHECKED_BY"], ["APROVAÇÃO", "SHEET_APPROVED_BY"]].map(function (q, i) {
      return '<div style="flex:1;padding:0.4mm 1mm;' + (i < 3 ? 'border-right:0.2mm solid #111' : '') + '"><span style="font-size:0.8em;color:#444">' + q[0] + '</span><div data-pr-param="' + q[1] + '">' + esc(pm[q[1]]) + '</div></div>';
    }).join('') + '</div>';
  }

  /* ---------------------------------------------------------- P8: VIEWPORT
   * A vista 2D em ESCALA: o SVG vetorial do js/desenho2d.js com a viewBox
   * em metros e o quadro em milímetros de papel (w = largura × 1000 / escala).
   * As penas de tela (px, non-scaling-stroke) viram mm de papel (NBR 8403,
   * Prancha.PENAS_PAPEL) — a mesma espessura do DXF.
   * vp = { svg, vb:{x,y,w,h}, pena, penasPx (Desenho2D.PENAS[pena]) } */
  var ESTILO_PAPEL = '.pv-vp .d2-papel{fill:#fff}.pv-vp .d2-corte{stroke:#111;stroke-linejoin:miter}.pv-vp .d2-vista{stroke:#2b2b2b;fill:none;stroke-linecap:round}' +
    '.pv-vp .d2-cota line,.pv-vp .d2-eixo,.pv-vp .d2-nivel-l,.pv-vp .d2-tit-l,.pv-vp .d2-chao-l,.pv-vp .d2-chao-t{stroke:#111}' +
    '.pv-vp .d2-cota-tx,.pv-vp .d2-nivel-tx,.pv-vp .d2-tit-tx,.pv-vp .d2-tit-esc,.pv-vp .d2-marca-tx,.pv-vp .d2-amb-tx,.pv-vp .d2-amb-leg-tit,.pv-vp .d2-amb-leg-tx{fill:#111;font-family:Arial,Helvetica,sans-serif}' +
    '.pv-vp .d2-tit-tx,.pv-vp .d2-marca-tx,.pv-vp .d2-amb-nome{font-weight:bold}.pv-vp .d2-cota-pt,.pv-vp .d2-marca-seta,.pv-vp .d2-nivel-tri{fill:#111}' +
    '.pv-vp .d2-norte-c{fill:#fff;stroke:#111}.pv-vp .d2-norte-p{fill:#111;stroke:#111}.pv-vp .d2-norte-tx{fill:#111;font-family:Arial,Helvetica,sans-serif;font-weight:bold}.pv-vp .d2-marca-circ{fill:#fff;stroke:#111}.pv-vp pattern line{stroke:#111}.pv-vp .d2-cad-l{stroke:#9aa3ad;fill:none}.pv-vp .d2-cad-tx{fill:#9aa3ad}' +
    '.pv-vp .d2-amb-alvo{fill:none;stroke:none}.pv-vp .d2-amb-sep{stroke:#2b2b2b}.pv-vp .d2-amb-cor{stroke:none}.pv-vp .d2-amb-leg-cor{stroke:#111}.pv-vp .d2-amb-sel-l{display:none}' +
    /* ACIMA DO CORTE (js/desenho2d.js Acima): projeção tracejada em preto, como o resto do desenho; quem separa é o traço */
    '.pv-vp .d2-acima-l{stroke:#111;fill:none}.pv-vp .d2-acima-tx{fill:#111;font-family:Arial,Helvetica,sans-serif}.pv-vp .d2-acima-cz .d2-acima-tx{fill:#6b7178}' +
    /* TARJA PRETA NO PDF (15/11/2026). Roteiro do defeito: o PDF em lote abre numa JANELA NOVA que só tem este <style>; as classes que o app pinta com o css/ da tela
       (paginação de piso: recorte e bolha; o aviso "REPAGINAR") ficavam SEM regra e o <path> sem fill sai PRETO no SVG — um bloco preto cobrindo o texto. Cada classe de
       forma sem fill do js/desenho2d.js precisa de regra aqui (tools/test-folha-sem-tarja.js confere), e o que escapar das classes d2-pag-* vira SEM preenchimento, nunca preto (a regra geral por tag foi tirada: apagava o preenchimento das setas e marcas de corte). */
    '.pv-vp .d2-pag-rec{fill:none;stroke:none}.pv-vp .d2-pag-bol{fill:none;stroke:none}.pv-vp .d2-pag-pc{stroke:#6b7682;stroke-linejoin:miter;fill:none}.pv-vp .d2-pag-rev{stroke:#1a6cb5;fill:none}' +
    '.pv-vp .d2-pag-velha .d2-pag-pc,.pv-vp .d2-pag-velha .d2-pag-rev{stroke:#b42318}.pv-vp .d2-pag-aviso{fill:#b42318;font-family:Arial,Helvetica,sans-serif;font-weight:600}' +
    ':where(.pv-vp [class*="d2-pag-"]:not([fill])){fill:none}' +
    /* COTAS SEM LINHA DE CHAMADA NO PDF (16/11/2026). Roteiro do defeito: as cotas por referência (P7, js/bimanot.js: classes a7-l, a7-marca, a7-cheio, a7-tx…), os identificadores (d2-ident-*) e
       as chamadas de elevação/corte (d2-p6-*) têm a tinta no css/ do app (bimanot.css, bimtabela.css, bim-revit.css) — e a folha só carregava as regras acima. Sem regra o <line> fica sem
       `stroke` (invisível no PDF): sobrava o texto e o tick de <path fill>, sem linha de cota nem de chamada. Regra nova aqui para cada classe de traço; tools/test-folhapdf.js confere
       que nenhum traço do SVG da folha fica sem estilo (nSemEstilo = 0). As cores vêm de `style` da peça (cor da cota) e vencem estas. */
    '.pv-vp .a7-l,.pv-vp .a7-marca,.pv-vp .a7-hach{stroke:#111;fill:none}.pv-vp .a7-l{stroke-linecap:butt}' +
    '.pv-vp .a7-tx{fill:#111;font-family:Arial,Helvetica,sans-serif}.pv-vp .a7-cheio,.pv-vp .a7-hach-p,.pv-vp .a7-solido{fill:#111}.pv-vp .a7-solido{stroke:none}' +
    '.pv-vp .a7-cinza{fill:#cfd3d8;stroke:none}.pv-vp .a7-fundo{fill:#fff}.pv-vp .a7-borda,.pv-vp .a7-trava{stroke:#111}.pv-vp .a7-trava{fill:none}' +
    '.pv-vp .a7-nuvem-l{stroke:#111;fill:none;stroke-linejoin:round}.pv-vp .a7-nuvem-tag{stroke:#111}.pv-vp .a7-mascara{fill:#fff;stroke:none}.pv-vp .a7-semtraco,.pv-vp .a7-invisivel{stroke:none}' +
    '.pv-vp .d2-ident-tx{fill:#111;font-family:Arial,Helvetica,sans-serif;font-weight:bold}.pv-vp .d2-ident-moldura{fill:#fff;stroke:#111}.pv-vp .d2-ident-alvo{fill:none;stroke:none}.pv-vp .d2-ident-ch{stroke:#111;fill:none}.pv-vp .d2-ident-pt{fill:#111;stroke:none}' +
    '.pv-vp .d2-p6-chamada-l,.pv-vp .d2-p6-recorte{stroke:#111;fill:none}.pv-vp .d2-p6-l{fill:none;stroke-linecap:round}';
  function penaMm(px, vp) {
    var r = vp.penasPx || {}, P = global.Prancha, t = vp.penasMm || (P && P.PENAS_PAPEL && P.PENAS_PAPEL[vp.pena]) || {};
    for (var k in r) if (r.hasOwnProperty(k) && Math.abs(+r[k] - px) < 1e-6 && t[k] != null) return t[k];
    return px * 0.2;   /* derivada (vínculo CAD, instalações): a mesma proporção */
  }
  function viewportSvg(vp, b) {
    var esc0 = +b.escala || 50, vb = b.recorte ? { x: b.recorte.x0, y: b.recorte.y0, w: b.recorte.x1 - b.recorte.x0, h: b.recorte.y1 - b.recorte.y0 } : vp.vb;
    var idp = 'd2-hach-' + String(b.vistaId).replace(/[^\w-]/g, '_');
    return idsDaVista(String(vp.svg || ''), idp + (b.escalaPropria ? '-' + b.escala : ''))
      .replace(/^<svg[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" class="pv-vp" width="100%" height="100%" viewBox="' + vb.x + ' ' + vb.y + ' ' + vb.w + ' ' + vb.h + '" preserveAspectRatio="xMidYMid meet" style="display:block;overflow:hidden"><style>' + ESTILO_PAPEL + '</style>')
      /* P6: a linha do estilo de objeto traz a pena de papel em `data-mm` (já com o fator de
         "Espessura das linhas", js/desenho2d.js FATOR_PENA) — vale ela, não o px de tela */
      .replace(/(data-mm="([\d.]+)"[^>]*?)?stroke-width="([\d.]+)" vector-effect="non-scaling-stroke"/g, function (m, pre, dmm, px) {
        var mmP = dmm != null && dmm !== '' && isFinite(+dmm) && +dmm > 0 ? +dmm : penaMm(+px, vp);
        return (pre || '') + 'stroke-width="' + (Math.round(mmP * esc0 / 1000 * 1e6) / 1e6) + '"';
      })
      /* TRACEJADO (js/desenho2d.js tracoAttr): o traço de TELA é em px; no papel volta o traço do desenho
         (mm × escala, guardado em data-traco) — o mesmo texto de antes, byte a byte */
      .replace(/stroke-dasharray="[^"]*" data-traco="([^"]*)"/g, 'stroke-dasharray="$1"');
  }
  /* ⚠ ID ÚNICO POR VISTA NA FOLHA (hachura, brita, padrões do quadro de madeira, recorte): a aba aberta continua na página,
     escondida, com os MESMOS ids — o navegador usava o dela e a folha saía sem preenchimento. Vale para toda vista. */
  function idsDaVista(s, idp) {
    var ids = {}, re = /<(?:pattern|clipPath|marker|mask|linearGradient|radialGradient)\b[^>]*?\sid="([^"]+)"/g, m;
    while ((m = re.exec(s))) ids[m[1]] = m[1].indexOf('d2-hach') === 0 ? m[1].replace('d2-hach', idp) : idp + '-' + m[1];
    return s.replace(/(\sid="|url\(#|href="#)([^")]+)(?=[")])/g, function (t, pre, id) { return ids.hasOwnProperty(id) ? pre + ids[id] : t; })
      .replace(/d2-hach/g, function (t, pos, tudo) { return tudo.substr(pos, idp.length) === idp ? t : idp; });
  }
  /* MODELO DE VISTA PRONTO: o título embaixo da vista no jeito do modelo (js/bimvisual.js tituloFolha), em mm a partir de (x0, y0). null = o título de sempre. A tela e o PDF chamam esta mesma função */
  function tituloDoModelo(b, vp, norma, x0, y0, papelFolha) {
    var BV = global.BimVisual, p = vp && vp.papel; if (!BV || !p || !p.visual || !BV.existe(p.visual)) return null;
    var V = BV.ler(p.visual, p.tipo), F = global.SvgPdf, h = 3.53;
    var T = BV.tituloFolha(V, { num: b.numeroDetalhe, nome: b.tituloVista, esc: vp.tipo === '3d' ? 'SEM ESCALA (VISTA 3D)' : 'ESCALA 1:' + b.escala, hNome: h, hEsc: norma ? 3.58 : 2.47,
      papelBranco: String(papelFolha || '#fff').toLowerCase() !== String(V.papel).toLowerCase(), larg: F && F.largura ? function (s, c) { return F.largura(s, c, true); } : null });
    return { svg: BV.svgMm(T.pecas, function (x, y) { return [x0 + x, y0 + y]; }), w: T.w, h: T.h };
  }
  /* o título de vista: número de detalhe no círculo, nome sublinhado e a escala */
  function tituloVista(b, vp, norma, papelFolha) {
    if (b.mostrarTitulo === false) return '';
    var tm = tituloDoModelo(b, vp, norma, 0, 0, papelFolha);
    if (tm) return '<div data-pv-titulo="1" style="position:absolute;left:0;top:' + mm(b.h + 1.5) + ';white-space:nowrap"><svg xmlns="http://www.w3.org/2000/svg" width="' + mm(tm.w) + '" height="' + mm(tm.h) + '" viewBox="0 0 ' + Math.round(tm.w * 100) / 100 + ' ' + tm.h + '" style="display:block;overflow:visible;font-family:Arial,Helvetica,sans-serif">' + tm.svg + '</svg></div>';
    return '<div data-pv-titulo="1" style="position:absolute;left:0;top:' + mm(b.h + 1.5) + ';display:flex;align-items:center;gap:2mm;white-space:nowrap">' +
      '<svg width="8mm" height="8mm" viewBox="0 0 8 8" style="flex:0 0 8mm"><circle cx="4" cy="4" r="3.8" fill="none" stroke="#111" stroke-width="0.25"/>' +
      '<text x="4" y="' + (norma ? '5.28" font-size="3.58' : '5.1" font-size="3.1') + '" text-anchor="middle" font-weight="bold" font-family="Arial" fill="#111" data-pv-num="1">' + esc(b.numeroDetalhe) + '</text></svg>' +
      '<div><div data-pv-nome="1" style="font-weight:bold;font-size:10pt;border-bottom:0.5mm solid #111;padding-right:8mm">' + esc(String(b.tituloVista || '').toUpperCase()) + '</div>' +
      '<div data-pv-escala="1" style="font-size:' + (norma ? '10pt;line-height:1' : '7pt') + ';margin-top:0.4mm">' + (vp && vp.tipo === '3d' ? 'SEM ESCALA (VISTA 3D)' : 'ESC 1:' + esc(b.escala)) + '</div></div></div>';
  }

  /* NORMA NOVA (js/folhanorma.js): dobras, malha, centro, escala, assinatura e QR, numa camada por baixo dos blocos. '' sem a norma */
  function margemNorma(pr, fl, g, rec) {
    var F = global.FolhaNorma; if (!F || !g.norma) return '';
    var P = g.papel, el = F.elementos(pr, fl, g, { empresa: rec.empresa }), Ve = rec.modeloEscuro, qr = el.qr, s; if (Ve) el.qr = null;   /* papel escuro: a margem muda de cor, o QR não */
    s = F.svg(el, { editor: !!rec.editor }); if (Ve) s = global.BimVisual.vestirFolha(s, Ve) + (qr && !qr.noCarimbo ? F.svgQr(qr) : '');
    return '<svg data-pv-norma="1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + P.w + ' ' + P.h + '" style="' + abs(0, 0, P.w, P.h, 'display:block;pointer-events:none;font-family:Arial,Helvetica,sans-serif') + '">' +
      s + '</svg>';
  }

  /* o quadro na norma nova: traço de 1,0 ou 0,7 com o EIXO na borda da área útil, por cima do carimbo (o fundo branco dele comia metade do traço) */
  function quadroNorma(g) {
    var M = g.moldura, q = g.linhaQuadro;
    return '<div data-pv-quadro="1" style="' + abs(M.x - q / 2, M.y - q / 2, M.w + q, M.h + q, 'box-sizing:border-box;border:' + q + 'mm solid #111;pointer-events:none') + '"></div>';
  }
  /* o QR do carimbo compacto vai por CIMA dele (o carimbo tem fundo branco e tapava o desenho da camada de baixo) */
  function qrNoCarimbo(g, rec) {
    var F = global.FolhaNorma, q = F && g.qr && g.qr.noCarimbo ? F.qrDaFolha(g, rec.empresa) : null; if (!q) return '';
    return '<svg data-pv-qr="1" xmlns="http://www.w3.org/2000/svg" viewBox="' + [q.x, q.y, q.tam, q.tam].join(' ') + '" style="' + abs(q.x, q.y, q.tam, q.tam, 'display:block;pointer-events:none') + '">' + F.svgQr(q) + '</svg>';
  }

  function coluna(pr, g) {
    /* carimbo no pé: as notas do conjunto vão para a faixa à esquerda dele (senão sumiam da folha) */
    if (g.semColuna && g.notas && (pr.coluna || []).length) g = { coluna: g.notas, carimbo: { h: -2 }, letraNotas: g.letraNotas };
    var k = g.coluna, altura = k.h - g.carimbo.h - 2;
    if (g.semColuna || altura < 6) return '';   /* folha em pé no modelo RA: sem coluna (o carimbo fica no pé) */
    var fs = g.letraNotas || Math.max(5.6, Math.min(7.6, k.w / 28));
    var h = (pr.coluna || []).map(function (s) {
      return '<div style="padding:1.6mm 2.5mm 0.6mm"><div style="font-weight:bold;text-decoration:underline;margin-bottom:0.8mm">' + esc(s.titulo) + '</div><ul style="margin:0;padding-left:3mm">' +
        s.itens.map(function (i) { return '<li style="margin:0 0 0.5mm">' + esc(i) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    return '<div style="' + abs(k.x, k.y, k.w, altura, 'border-left:0.35mm solid #111;font-size:' + fs + 'pt;line-height:1.28;overflow:hidden') + '">' + h + '</div>';
  }

  /* o quadradinho da legenda (9 x 4 mm): contorno na cor, preenchimento, hachura (linhas a 45° / cruzadas) e tracejado */
  function amostraSvg(a) {
    if (!a) return '';
    var cor = esc(a.cor || '#000000'), s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 4" width="' + mm(9) + '" height="' + mm(4) + '" style="display:block">' +
      '<rect x="0.2" y="0.2" width="8.6" height="3.6" fill="' + esc(a.fill || 'none') + '" stroke="' + cor + '" stroke-width="0.3"' + (a.tracejado ? ' stroke-dasharray="1.2 0.8"' : '') + '/>';
    if (a.hachura) {
      var i, d = '';
      for (i = -4; i <= 9; i += 1.4) d += 'M' + i + ' 4L' + (i + 4) + ' 0';
      if (a.hachura === 'drywall') for (i = -4; i <= 9; i += 1.4) d += 'M' + i + ' 0L' + (i + 4) + ' 4';
      s += '<path d="' + d + '" stroke="' + cor + '" stroke-width="0.18" fill="none"/>';
    }
    return s + '</svg>';
  }

  /* ⚠ larguras das colunas de um bloco tabela, a MESMA conta da tela, do PDF e das alças do editor (bimfolhaui):
     se cada um medir de um jeito, a alça de puxar fica fora da linha que a pessoa vê */
  function colunasDe(b, norma) {
    var PRt = global.Prancha, SPt = global.SvgPdf, wa = b && b.amostras ? Math.min(11, b.w * 0.4) : 0;
    var medT = SPt && SPt.largura ? function (x, fs, ng) { return SPt.largura(String(x), fs, !!ng); } : null, FLt = norma && global.FolhaLetra;
    if (FLt && PRt && PRt.colunasTabela) { var tb = FLt.tabela(b, b.w - wa, PRt.colunasTabela, medT); return { wa: wa, medir: medT, cws: tb.cws, tab: tb }; }   /* norma nova: letra de 2,5 mm e a célula quebra em linhas */
    return { wa: wa, medir: medT, cws: PRt && PRt.colunasTabela ? PRt.colunasTabela(b, b.w - wa, medT) : null };
  }
  /* a tabela na norma nova: as linhas já vêm quebradas do motor (js/folhaletra.js), com a altura de cada uma, a mesma do PDF e do CAD */
  function tabelaNorma(cd, am) {
    var T = cd.tab, li = -1;
    return '<table data-pv-tabela="1" style="border-collapse:collapse;font-size:' + mm(T.corpo) + ';line-height:' + mm(T.passo) + ';width:100%;table-layout:fixed"><colgroup>' +
      (am ? '<col style="width:' + mm(cd.wa) + '">' : '') + T.cws.map(function (w) { return '<col style="width:' + mm(w) + '">'; }).join('') + '</colgroup>' + T.linhas.map(function (l) {
        var tg = l.cab ? 'th' : 'td', cel = 'border:0.2mm solid ' + (l.cab ? '#333;background:#eef2f5' : '#999') + ';padding:0 0.8mm;height:' + mm(l.h) + ';box-sizing:border-box;overflow:hidden;white-space:nowrap;'; if (!l.cab) li++;
        return '<tr>' + (am ? '<' + tg + ' style="' + cel + '">' + (l.cab ? '' : amostraSvg(am[li])) + '</' + tg + '>' : '') + l.cels.map(function (c) { return '<' + tg + ' style="' + cel + 'text-align:' + (am && !l.cab ? 'left' : 'center') + '">' + c.map(esc).join('<br>') + '</' + tg + '>'; }).join('') + '</tr>';
      }).join('') + '</table>';
  }
  /* papel escuro (modeloEscuro): texto, tabela, cota e desenho da pessoa mudam de tinta. A vista não: ela já vem na cor do modelo, e só o título dela passa por aqui */
  function naTinta(h, rec) { return h && rec && rec.modeloEscuro ? global.BimVisual.vestirHtml(h, rec.modeloEscuro) : h; }
  function blocoHtml(b, rec, i) { var h = blocoHtml0(b, rec, i); return b.tipo === 'viewport' ? h : naTinta(h, rec); }
  function blocoHtml0(b, rec, i) {
    var t = '', chapa = rec && rec.modeloEscuro ? ';background:white' : '';   /* ⚠ `white` por extenso: a troca de tinta só mexe em cor #hex, e o logo de fundo transparente precisa do branco atrás */
    /* B3: desenho na folha — o MESMO SVG (mm) do PDF vetorial (js/folhadesenho.js), na caixa do bloco; a linha de altura zero deixa o traço vazar (overflow visível) */
    if (b.tipo === 'desenho') {
      var FDh = global.FolhaDesenho; if (!FDh) return '';
      var svgD = FDh.svg(b, { x: b.x, y: b.y, editor: !!rec.editor, numeroRev: FDh.numeroRev(b, rec.projeto), imagem: function (bb, x, y, w, h) {
        var im = rec.imagens && rec.imagens[bb.chave];
        return im ? (chapa ? '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="white"/>' : '') + '<image href="' + esc(im) + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid meet"/>'
                  : '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#b3261e" stroke-width="0.3" stroke-dasharray="2 1"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2) + '" font-size="2.6" text-anchor="middle" fill="#b3261e">imagem não está neste computador</text>';
      } });
      if (rec.letraNorma && global.FolhaLetra) svgD = global.FolhaLetra.piso(svgD, 1).svg;   /* norma nova: a cota e o texto do desenho à mão também com 2,5 mm ou mais */
      return '<div data-pv-bloco="' + i + '" data-pv-tipo="desenho" data-pv-forma="' + esc(b.forma) + '"' + (b.pts || b.forma === 'elipse' || b.forma === 'poligono' ? ' data-pv-pontos="1"' : '') + ' style="' + abs(b.x, b.y, b.w, b.h) + '"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (b.w || 0.01) + ' ' + (b.h || 0.01) + '" width="' + mm(b.w || 0.01) + '" height="' + mm(b.h || 0.01) + '" style="position:absolute;left:0;top:0;overflow:visible">' + svgD + '</svg></div>';
    }
    if (b.tipo === 'viewport') {
      /* a cópia com escala própria tem o desenho DELA (anotação na escala da cópia) */
      var vp = rec.viewports && ((b.escalaPropria && rec.viewports[b.vistaId + '@' + b.escala]) || rec.viewports[b.vistaId]);
      t = vp ? viewportSvg(vp, b)
             : naTinta('<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;border:0.3mm dashed #b3261e;color:#b3261e;font-size:9pt;text-align:center">vista "' + esc(b.tituloVista) + '" sem desenho (abra o modelo da obra)</div>', rec);
      /* B5: vista GIRADA — o desenho vai numa caixa de lado (w e h trocados) girada em volta do centro do quadro; o título fica embaixo do quadro, sem girar */
      if (b.rot) { var imp = b.rot === 90 || b.rot === 270; t = '<div style="position:absolute;left:50%;top:50%;width:' + mm(imp ? b.h : b.w) + ';height:' + mm(imp ? b.w : b.h) + ';transform:translate(-50%,-50%) rotate(' + b.rot + 'deg)">' + t + '</div>'; }
      return '<div data-pv-bloco="' + i + '" data-pv-vp="' + esc(b.vistaId) + '"' + (b.fixa ? ' data-pv-fixa="1"' : '') + ' style="' + abs(b.x, b.y, b.w, b.h) + '">' + t + naTinta(tituloVista(b, vp, rec.letraNorma, rec.papelFolha), rec) + (b.fixa && rec.editor ? '<div data-pv-pino="1" title="Vista fixada (alfinete): não arrasta. Solte para mover." style="position:absolute;right:-1mm;top:-1mm;width:5mm;height:5mm;border-radius:50%;background:#1a6cb5;color:#fff;font-size:3.4mm;line-height:5mm;text-align:center;pointer-events:none">&#128204;</div>' : '') + '</div>';
    }
    if (b.tipo === 'vista') {
      var src = rec.vistas && rec.vistas[b.vistaId || b.origemVista];
      t = src ? '<img src="' + esc(src) + '" style="width:100%;height:100%;object-fit:contain' + chapa + '">'
              : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;border:0.3mm dashed #b3261e;color:#b3261e;font-size:9pt;text-align:center">vista "' + esc(b.titulo) + '" não encontrada nesta obra</div>';
    } else if (b.tipo === 'imagem') {
      var im = rec.imagens && rec.imagens[b.chave];
      t = im ? '<img src="' + esc(im) + '" style="width:100%;height:100%;object-fit:contain' + chapa + '">'
             : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;border:0.3mm dashed #b3261e;color:#b3261e;font-size:9pt">imagem não está neste computador</div>';
    } else if (b.tipo === 'texto') {
      var fsT = rec.letraNorma ? mm(Math.max(2.5, +b.alt || 0) / 0.716) : b.alt > 0 ? mm(b.alt / 0.716) : '8pt';   /* `alt` = altura da maiúscula em mm (como o texto do CAD) */
      /* texto formatado (folha manual): cor, itálico, alinhamento, fonte e os campos #obra, #folha… resolvidos na hora */
      var est = (b.cor ? ';color:' + b.cor : '') + (b.italico ? ';font-style:italic' : '') + (b.fonte === 'mono' ? ';font-family:\'Courier New\',Courier,monospace' : '');
      /* ⚠ centro e direita ancoram no MESMO ponto do PDF mesmo quando a linha passa da caixa (text-align do navegador não faz isso) */
      var anc = b.alinh ? ' style="width:max-content;margin-left:' + (b.alinh === 'centro' ? '50%;transform:translateX(-50%)' : '100%;transform:translateX(-100%)') + '"' : '';
      var PRx = global.Prancha;
      t = '<div data-pv-texto="1" style="font-size:' + fsT + ';line-height:1.3;white-space:pre' + (b.negrito ? ';font-weight:bold' : '') + est + '">' + (b.linhas || []).map(function (l) { if (l && rec.campos && PRx && PRx.autotexto) l = PRx.autotexto(l, rec.campos); return '<div' + anc + '>' + (l ? esc(l) : '&#160;') + '</div>'; }).join('') + '</div>';
    } else if (b.tipo === 'tabela') {
      var am = b.amostras || null;   /* a legenda da prancha: um quadradinho (svg) antes do texto de cada linha */
      /* ⚠ AS MESMAS LARGURAS DO PDF (17/12/2026): Prancha.colunasTabela (o texto de cada coluna, ou o que a pessoa puxou no
         editor) com tabela de largura FIXA — a tabela automática do navegador mostrava certo na tela e o PDF estourava. A letra
         que não cabe diminui (Prancha.fonteQueCabe), como no PDF. */
      var PRt = global.Prancha, cd = colunasDe(b, rec.letraNorma), wa = cd.wa, medT = cd.medir, cws = cd.cws;
      var fsc = function (c, j, ng) { var f = cws && PRt.fonteQueCabe ? PRt.fonteQueCabe(c, cws[j], 2.4, medT, ng) : 2.4; return 'font-size:' + (Math.round(f / 0.3528 * 100) / 100) + 'pt;'; };
      var cel = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
      if (cd.tab) t = tabelaNorma(cd, am); else
      t = '<table data-pv-tabela="1" style="border-collapse:collapse;font-size:6.8pt;width:100%;table-layout:fixed">' +
        (cws ? '<colgroup>' + (am ? '<col style="width:' + mm(wa) + '">' : '') + cws.map(function (w) { return '<col style="width:' + mm(w) + '">'; }).join('') + '</colgroup>' : '') + '<tr>' +
        (am ? '<th style="border:0.2mm solid #333;background:#eef2f5;padding:0.3mm 0.8mm"></th>' : '') + (b.cabecalho || []).map(function (h, j) { return '<th style="border:0.2mm solid #333;background:#eef2f5;padding:0.3mm 0.8mm;' + cel + fsc(h, j, true) + '">' + esc(h) + '</th>'; }).join('') + '</tr>' +
        (b.linhas || []).map(function (l, li) { return '<tr>' + (am ? '<td style="border:0.2mm solid #999;padding:0.3mm 0.8mm;width:11mm">' + amostraSvg(am[li]) + '</td>' : '') + l.map(function (c, j) { return '<td style="border:0.2mm solid #999;padding:0.3mm 0.8mm;' + cel + fsc(c, j, false) + (am ? 'text-align:left' : 'text-align:center') + '">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    }
    var tit = b.titulo ? '<div style="position:absolute;left:0;top:' + mm((cd && cd.tab ? Math.max(b.h, cd.tab.linhas.reduce(function (s, l) { return s + l.h; }, 0)) : b.h) + 1) + ';font-size:10pt;white-space:nowrap">' + esc(b.titulo) +
      (b.subtitulo ? '<div style="font-size:' + (rec.letraNorma ? '10pt' : '7pt') + '">' + esc(b.subtitulo) + '</div>' : '') + '</div>' : '';
    return '<div data-pv-bloco="' + i + '" data-pv-tipo="' + b.tipo + '" style="' + abs(b.x, b.y, b.w, b.h) + '">' + t + tit + '</div>';
  }

  /* P8: o EIXO GUIA (o "Eixo guia"): só na tela do editor, nunca na impressão */
  function eixoGuia(fl, g, rec) {
    var P = global.Prancha; if (!rec.editor || !fl.eixoGuia || !P || !P.eixoGuiaLinhas) return '';
    var L = P.eixoGuiaLinhas(fl, g), a = g.area;
    return '<div data-pv-eixo="1" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none">' +
      L.xs.map(function (x) { return '<div style="' + abs(x, a.y, 0.0001, a.h, 'border-left:0.25mm dashed rgba(26,108,181,.45)') + '"></div>'; }).join('') +
      L.ys.map(function (y) { return '<div style="' + abs(a.x, y, a.w, 0.0001, 'border-top:0.25mm dashed rgba(26,108,181,.45)') + '"></div>'; }).join('') + '</div>';
  }

  /* MODELO DE VISTA PRONTO (js/bimvisual.js): a folha inteira veste o papel do modelo quando TODAS as vistas dela pedem o mesmo. Sem modelo devolve branco e a folha sai como sempre.
     PAPEL ESCURO (planta azul, noturno; 30/12/2026): até aqui a folha montada à mão ficava branca com o desenho azul no meio, e a folha gerada saía azul inteira. Agora as duas são iguais:
     quem desenha a folha passa margem, notas, títulos, texto e tabela pelo modeloEscuro() abaixo. ⚠ Carimbo e QR continuam em fundo branco: o logo e a assinatura são feitos para papel
     branco, e QR de cor invertida o celular não lê */
  function papelDaFolha(fl, rec) {
    var cor = null, vis = null, ok = true, v = (rec && rec.viewports) || {}, BV = global.BimVisual;
    (fl.blocos || []).forEach(function (b) {
      if (b.tipo !== 'viewport') return; var vp = (b.escalaPropria && v[b.vistaId + '@' + b.escala]) || v[b.vistaId]; if (!vp || vp.tipo === '3d') return;
      var c = vp.papel && vp.papel.cor; if (!c || (cor && cor !== c)) { ok = false; return; } cor = c; vis = vp.papel;
    });
    if (!ok || !cor || !/^#[0-9a-f]{6}$/i.test(cor)) return '#fff';
    var r = parseInt(cor.substr(1, 2), 16), g = parseInt(cor.substr(3, 2), 16), a = parseInt(cor.substr(5, 2), 16);
    if (0.3 * r + 0.59 * g + 0.11 * a > 200) return cor;
    return vis && vis.visual && BV && BV.vestirHtml && BV.existe(vis.visual) && BV.ler(vis.visual, vis.tipo).inverte ? cor : '#fff';
  }
  /* a ficha do modelo quando a folha tem papel escuro; null = folha clara, nada muda de cor */
  function modeloEscuro(fl, rec) {
    var BV = global.BimVisual, cor = papelDaFolha(fl, rec), v = (rec && rec.viewports) || {}, V = null; if (cor === '#fff' || !BV || !BV.vestirHtml) return null;
    (fl.blocos || []).some(function (b) {
      var vp = b.tipo === 'viewport' && ((b.escalaPropria && v[b.vistaId + '@' + b.escala]) || v[b.vistaId]), p = vp && vp.tipo !== '3d' && vp.papel;
      if (p && BV.existe(p.visual)) V = BV.ler(p.visual, p.tipo); return !!V;
    });
    return V && V.inverte ? V : null;
  }
  function folha(pr, fl, rec, geo) {
    rec = rec || {};
    /* campos automáticos do texto DESTA folha (número, escala, revisão mudam de folha para folha) */
    if (global.Prancha && global.Prancha.camposDoTexto) rec.campos = global.Prancha.camposDoTexto(pr, fl, rec.projeto, rec.empresa);
    var g = geo, P = g.papel, M = g.moldura, corpo;
    rec.papelFolha = papelDaFolha(fl, rec);
    var Ve = rec.modeloEscuro = fl.imagemInteira ? null : modeloEscuro(fl, rec), vz = function (h) { return Ve ? global.BimVisual.vestirHtml(h, Ve) : h; };
    rec.letraNorma = !!g.norma;   /* norma nova: nada do que a folha escreve sai com menos de 2,5 mm */
    if (fl.imagemInteira && rec.imagens && rec.imagens[fl.imagemInteira]) {
      // a folha já pronta (ex.: a prancha oficial gerada fora): a imagem inteira, sem moldura por cima
      corpo = '<img src="' + esc(rec.imagens[fl.imagemInteira]) + '" style="position:absolute;left:0;top:0;width:' + mm(P.w) + ';height:' + mm(P.h) + '">';
      /* ⚠ o que a pessoa escreveu ou desenhou vai POR CIMA da imagem (antes a folha gerada ficava só com a imagem: o botão Texto
         gravava e nada aparecia). `data-pv-mao`: fica acima da camada de ajuste do hidro (css/bim-revit.css) */
      corpo += (fl.blocos || []).map(function (b, i) { return blocoHtml(b, rec, i).replace(/^<div /, '<div data-pv-mao="1" '); }).join('');
    } else {
      corpo = (g.norma ? margemNorma(pr, fl, g, rec) : vz('<div style="' + abs(M.x, M.y, M.w, M.h, 'border:0.5mm solid #111') + '"></div>')) +
        (fl.blocos || []).map(function (b, i) { return blocoHtml(b, rec, i); }).join('') + vz(coluna(pr, g)) + carimbo(pr, fl, g, rec) + (g.norma ? qrNoCarimbo(g, rec) + vz(quadroNorma(g)) : '') +
        (Ve ? eixoGuia(fl, g, rec).replace(/rgba\(26,108,181,/g, 'rgba(255,255,255,') : eixoGuia(fl, g, rec));
    }
    return '<div class="folha" style="position:relative;width:' + mm(P.w) + ';height:' + mm(P.h) + ';overflow:hidden;page-break-after:always;break-after:page;background:' + rec.papelFolha + ';font-family:Arial,Helvetica,sans-serif;color:#111">' + corpo + '</div>';
  }

  function documento0(pr, rec, geo) {
    var P = geo.papel, PRn = typeof window !== 'undefined' ? window.Prancha : (typeof global !== 'undefined' ? global.Prancha : null), paginas = {};
    /* B2: cada folha no PAPEL DELA — uma `@page` nomeada por tamanho (Chrome/WebView2); folha sem papel próprio usa a do conjunto */
    var corpo = (pr.folhas || []).map(function (f) {
      var gf = (PRn && PRn.geometriaDe && (f.formato || f.orientacao)) ? PRn.geometriaDe(pr, f) : geo, Pf = gf.papel, nome = 'p' + Pf.w + 'x' + Pf.h;
      if (Pf.w !== P.w || Pf.h !== P.h) paginas[nome] = '@page ' + nome + '{size:' + Pf.w + 'mm ' + Pf.h + 'mm;margin:0}';
      var h = folha(pr, f, rec, gf);
      return (Pf.w !== P.w || Pf.h !== P.h) ? h.replace('<div class="folha" style="', '<div class="folha" style="page:' + nome + ';') : h;
    }).join('');
    return '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + esc(pr.nome) + '</title><style>@page{size:' + P.w + 'mm ' + P.h + 'mm;margin:0}' + Object.keys(paginas).map(function (k) { return paginas[k]; }).join('') +
      'html,body{margin:0;padding:0;background:#fff}.folha:last-child{page-break-after:auto;break-after:auto}' +
      '@media screen{body{background:#666}.folha{margin:10px auto;box-shadow:0 2px 12px rgba(0,0,0,.4)}}</style></head><body>' + corpo + '</body></html>';
  }

  /* P8: rec.titulo = o nome automático do arquivo (o "Salvar como PDF" usa o título) */
  function documento(pr, rec, geo) {
    var h = documento0(pr, rec, geo);
    if (rec && rec.titulo) h = h.replace('<title>' + esc(pr.nome) + '</title>', '<title>' + esc(rec.titulo) + '</title>');
    return h;
  }

  var PranchaUI = { colunasDe: colunasDe, blocoHtml: blocoHtml, folha: folha, documento: documento, viewportSvg: viewportSvg, papelDaFolha: papelDaFolha, modeloEscuro: modeloEscuro, tituloVista: tituloVista, tituloDoModelo: tituloDoModelo, ESTILO_PAPEL: ESTILO_PAPEL, carimboRA: carimboRA, COR_DESTAQUE: COR_DESTAQUE };
  global.PranchaUI = PranchaUI;
  if (typeof module !== 'undefined' && module.exports) module.exports = PranchaUI;
})(typeof window !== 'undefined' ? window : this);
