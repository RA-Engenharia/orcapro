/* =====================================================================
 * prancha.js — PRANCHAS do projeto (motor puro, sem tela)
 *
 * Uma prancha é um conjunto de FOLHAS (A0…A4, em milímetros) com o carimbo
 * da empresa e blocos posicionados: vistas do modelo (pontos de vista, com
 * as cotas), imagens (o desenho de detalhe, a perspectiva), textos (notas,
 * especificações) e tabelas.
 *
 * O desenho da folha segue o padrão de prancha de projeto: margem de 25 mm
 * à esquerda (encadernação), 10 mm nas outras, uma COLUNA à direita com
 * especificações e o CARIMBO embaixo dela.
 *
 * ⚠ A vista entra por REFERÊNCIA ao ponto de vista (id), não como foto
 *   congelada: regravou a vista, a prancha sai com a vista nova. Quem
 *   fotografa a vista é a tela, na hora de imprimir.
 * ===================================================================== */
(function (global) {
  'use strict';
  var FORMATOS = { A0: [1189, 841], A1: [841, 594], A2: [594, 420], A3: [420, 297], A4: [297, 210] };
  var MARG_E = 25, MARG = 10;
  /* FORMATO LIVRE (folha manual): "P1189x594" = largura × altura em mm — o alongado e o personalizado. O limite é só o de um
     papel que se consiga imprimir (150 a 5000 mm por lado); o carimbo e as margens continuam os do modelo. */
  var LADO_MIN = 150, LADO_MAX = 5000;
  var FORMATOS_LIVRES = [['P1189x594', 'Alongado 1189 × 594 (altura do A1)'], ['P1682x594', 'Alongado 1682 × 594 (altura do A1)'], ['P1189x420', 'Alongado 1189 × 420 (altura do A2)'], ['P841x420', 'Alongado 841 × 420 (altura do A2)'],
    ['P1189x297', 'Alongado 1189 × 297 (altura do A3)'], ['P841x297', 'Alongado 841 × 297 (altura do A3)'], ['P594x297', 'Alongado 594 × 297 (altura do A3)']];
  /* A FOLHA NAS NORMAS NOVAS (28/12/2026): margens, dobras, malha e carimbo de 180 mm em js/folhanorma.js. Só vale no conjunto que tem o campo `norma`;
     ⚠ sem ele a geometria é a de sempre, ao milímetro: é o que faz o projeto antigo abrir igual */
  function FN() { return global.FolhaNorma || (typeof require === 'function' ? (function () { try { return require('./folhanorma.js'); } catch (e) { return null; } })() : null); }

  function txt(v) { return v == null ? '' : String(v); }
  function num(v, d) { var n = +v; return isFinite(n) ? n : d; }
  function arr(a) { return Array.isArray(a) ? a : []; }

  function dimensoes(formato) {
    if (FORMATOS[formato] && Object.prototype.hasOwnProperty.call(FORMATOS, formato)) return FORMATOS[formato];
    var m = /^P(\d{3,4})x(\d{3,4})$/.exec(txt(formato)); if (!m) return null;
    var w = +m[1], h = +m[2]; return w >= LADO_MIN && w <= LADO_MAX && h >= LADO_MIN && h <= LADO_MAX ? [w, h] : null;
  }
  function formatoValido(formato) { return !!dimensoes(formato); }
  function idFormato(largura, altura) { var id = 'P' + Math.round(num(largura, 0)) + 'x' + Math.round(num(altura, 0)); return dimensoes(id) ? id : null; }
  function rotuloFormato(formato) { if (FORMATOS[formato]) return formato; var d = dimensoes(formato); return d ? d[0] + ' × ' + d[1] + ' mm' : ''; }
  /* MARGENS do conjunto (mm): só o que a pessoa mudou; o que falta vale a do modelo de carimbo. 0 a 100 mm */
  function margensNorm(mg) {
    var o = {}, k = ['esquerda', 'demais'], i;
    for (i = 0; i < k.length; i++) { var v = mg ? mg[k[i]] : null; if (v !== null && v !== undefined && v !== '' && isFinite(+v) && +v >= 0 && +v <= 100) o[k[i]] = Math.round(+v * 10) / 10; }
    return o.esquerda !== undefined || o.demais !== undefined ? o : null;
  }
  /* tamanho do papel (paisagem por padrão; A4 retrato quando pedido) */
  function papel(formato, orientacao) {
    var f = dimensoes(formato) || FORMATOS.A1;
    return orientacao === 'retrato' ? { w: f[1], h: f[0] } : { w: f[0], h: f[1] };
  }
  /* a coluna da direita: 205 mm no A1 (a do calculista), proporcional nos outros.
     modelo = o MODELO DE CARIMBO da prancha ('RA' tem a geometria própria, abaixo) */
  function geometria(formato, orientacao, modelo, margens, norma) {
    var fn = norma ? FN() : null, nn = fn ? fn.normalizar(norma) : null;
    if (nn && nn.ativa) {
      var tcN = modelo === 'RA' && orientacao !== 'retrato' ? carimboConta() : null, pN = papel(formato, orientacao), mN = margensNorm(margens) || {}, dN = fn.dados().margens;
      /* o carimbo que o escritório trouxe continua o dele: a norma só muda a margem e o que vai nela */
      if (tcN) return fn.decorar(QC().geometria(tcN, pN, mN.esquerda !== undefined ? mN.esquerda : dN.esquerda, mN.demais !== undefined ? mN.demais : dN.demais), nn);
      return fn.geometria({ papel: pN, modelo: modelo, margens: mN, norma: nn });
    }
    if (modelo === 'RA') return geometriaRA(formato, orientacao, margens);
    var p = papel(formato, orientacao), mg = margensNorm(margens) || {};
    var MARG_E = mg.esquerda !== undefined ? mg.esquerda : 25, MARG = mg.demais !== undefined ? mg.demais : 10;
    var col = Math.round(Math.min(205, Math.max(70, p.w * 0.244)));
    var carH = Math.round(Math.min(150, Math.max(58, p.h * 0.25)));
    return {
      papel: p, colW: col,
      moldura: { x: MARG_E, y: MARG, w: p.w - MARG_E - MARG, h: p.h - 2 * MARG },
      area: { x: MARG_E + 3, y: MARG + 3, w: p.w - MARG_E - MARG - col - 6, h: p.h - 2 * MARG - 6 },
      coluna: { x: p.w - MARG - col, y: MARG, w: col, h: p.h - 2 * MARG },
      carimbo: { x: p.w - MARG - col, y: p.h - MARG - carH, w: col, h: carH }
    };
  }

  /* =====================================================================
   * MODELO DE CARIMBO "RA" (09/10/2026)
   *
   * O gabarito é o carimbo da RA dos desenhos do CYPE e do motor de prancha
   * da RA (Padrao RA - CYPE/carimbo_ra.py → carimbo_RA_180x115.dxf, campos
   * preenchidos pelo pos_dwg_ra.py): 180 × 115 mm, origem no canto inferior
   * esquerdo, sete faixas — de baixo para cima: DATA | ESCALA | CÓDIGO DO
   * DESENHO | FOLHA · CONTEÚDO DA PRANCHA · OBRA / PROPRIETÁRIO / LOCAL ·
   * RESPONSÁVEL TÉCNICO | CONTRATANTE / PROPRIETÁRIO (assinaturas) · logo +
   * dados da empresa · aviso de propriedade · revisões (REV, DESCRIÇÃO, DATA,
   * EXEC, VER, APROV). As medidas abaixo são as do gabarito, em mm, y para
   * CIMA como no DXF; quem desenha converte.
   *
   * ⚠ O MODELO É SÓ O DESENHO. Nome, CNPJ, endereço, contato, responsável e
   *   registro vêm do cadastro da conta (⚙ Empresa) ou da própria prancha —
   *   nunca daqui. Na conta de um cliente, o mesmo carimbo sai com os dados e
   *   o logo DELE (test-prancha-carimbo-ra.js reprova dado de empresa no código).
   * ⚠ O carimbo não muda com o Padrão de detalhamento (v2 TQS: "só o carimbo
   *   nosso não precisa mexer").
   * Fator por formato: 180 × 115 cabe do A0 ao A2; no A3 e no A4 o carimbo
   * inteiro encolhe (texto e linhas juntos, a pena não) para a área de
   * desenho não ficar menor que a coluna.
   * Margens do Padrão RA (prancha.margens_mm): 20 mm à esquerda, 10 nas outras.
   * ===================================================================== */
  var CARIMBO_RA = { w: 180, h: 115, fator: { A0: 1, A1: 1, A2: 1, A3: 0.75, A4: 0.6 }, margens: { esquerda: 20, demais: 10 } };
  var MODELOS_CARIMBO = [{ id: 'RA', nome: 'RA (padrão do escritório)' }, { id: 'simples', nome: 'Simples' }];
  function r2(v) { return Math.round(v * 100) / 100; }
  function modeloCarimbo(pr) { return pr && pr.carimbo && pr.carimbo.modelo === 'RA' ? 'RA' : 'simples'; }
  /* CARIMBO DA CONTA (17/12/2026): o escritório que trouxe o próprio carimbo
     (importado da folha do QiBuilder pelo js/qibcarimbo.js) tem o modelo
     gravado no cadastro da empresa. Com ele, toda folha de carimbo "RA" sai com
     o desenho DELE, pelas mesmas primitivas — tela, PDF e DXF sem mudar.
     ⚠ Sem modelo gravado (a conta da RA e todas as outras) nada aqui muda.
     ⚠ Em RETRATO continua o RA: o modelo é uma coluna da altura da folha e não
       cabe no pé. `usarCarimboConta(t)` fixa o modelo (testes); null = sem. */
  var CARIMBO_CONTA_FIXO;
  function QC() { return global.QibCarimbo || (typeof require === 'function' ? (function () { try { return require('./qibcarimbo.js'); } catch (e) { return null; } })() : null); }
  function carimboConta() {
    var q = QC(), t = null;
    if (!q) return null;
    if (CARIMBO_CONTA_FIXO !== undefined) t = CARIMBO_CONTA_FIXO;
    else { try { t = global.Empresa && global.Empresa.carimboConta ? global.Empresa.carimboConta() : null; } catch (e) { t = null; } }
    return t ? q.validar(t) : null;
  }
  function usarCarimboConta(t) { CARIMBO_CONTA_FIXO = t; }
  /* no formato livre o carimbo encolhe pelo LADO MENOR do papel (os mesmos três degraus do A) */
  function fatorCarimbo(f, p) { if (CARIMBO_RA.fator[f]) return CARIMBO_RA.fator[f]; var menor = Math.min(p.w, p.h); return menor >= 420 ? 1 : menor >= 297 ? 0.75 : 0.6; }
  function geometriaRA(formato, orientacao, margens) {
    var f = formatoValido(formato) ? formato : 'A1', p = papel(f, orientacao), mg = margensNorm(margens) || {};
    var me = mg.esquerda !== undefined ? mg.esquerda : CARIMBO_RA.margens.esquerda, m = mg.demais !== undefined ? mg.demais : CARIMBO_RA.margens.demais;
    var tc = orientacao !== 'retrato' ? carimboConta() : null;
    if (tc) return QC().geometria(tc, p, me, m);
    var k = fatorCarimbo(f, p), W = r2(CARIMBO_RA.w * k), H = r2(CARIMBO_RA.h * k);
    var mold = { x: me, y: m, w: p.w - me - m, h: p.h - 2 * m }, car = { x: r2(p.w - m - W), y: r2(p.h - m - H), w: W, h: H, k: k };
    /* em pé não há coluna: o carimbo fica no pé, à direita, e a área de desenho é o que sobra acima dele */
    if (orientacao === 'retrato') return { papel: p, colW: W, modelo: 'RA', semColuna: true, moldura: mold, carimbo: car,
      area: { x: me + 3, y: m + 3, w: mold.w - 6, h: r2(mold.h - H - 6) }, coluna: { x: car.x, y: car.y, w: W, h: H } };
    return { papel: p, colW: W, modelo: 'RA', moldura: mold, carimbo: car,
      area: { x: me + 3, y: m + 3, w: r2(mold.w - W - 6), h: mold.h - 6 }, coluna: { x: car.x, y: m, w: W, h: mold.h } };
  }
    /* B2: FORMATO E ORIENTAÇÃO POR FOLHA. A folha pode trazer `formato` e/ou `orientacao` PRÓPRIOS (só gravados quando diferem do conjunto); sem eles vale o do conjunto,
     exatamente como antes. → { formato, orientacao } */
  function formatoDaFolha(pr, folha) {
    pr = pr || {}; folha = folha || {};
    return { formato: formatoValido(folha.formato) ? folha.formato : (formatoValido(pr.formato) ? pr.formato : 'A1'),
             orientacao: (folha.orientacao === 'retrato' || folha.orientacao === 'paisagem') ? folha.orientacao : (pr.orientacao === 'retrato' ? 'retrato' : 'paisagem') };
  }
  /* a geometria da prancha (com o modelo de carimbo dela); com `folha`, a do papel DELA */
  function geometriaDe(pr, folha) { pr = pr || {}; var fo = formatoDaFolha(pr, folha); return geometria(fo.formato, fo.orientacao, modeloCarimbo(pr), pr.margens, pr.norma); }

  /* P8: 'viewport' = a vista 2D EM ESCALA (vetor do js/desenho2d.js) */
  var TIPOS_BLOCO = ['vista', 'imagem', 'texto', 'tabela', 'viewport', 'desenho'];
  /* B3: o desenho na folha (linha, retângulo, círculo, imagem/logo, norte, escala gráfica, nuvem) é do js/folhadesenho.js */
  function FD() { return global.FolhaDesenho || (typeof require === 'function' ? (function () { try { return require('./folhadesenho.js'); } catch (e) { return null; } })() : null); }
  /* ⚠ todo bloco guarda o cadeado (`fixa`) e o grupo (`grp`) da edição manual; sem eles aqui, salvar e reabrir os perdia */
  function bloco(b) {
    var o = blocoDados(b);
    if (o && b && b.fixa === true) o.fixa = true;
    if (o && b && b.grp) o.grp = txt(b.grp).slice(0, 24);
    return o;
  }
  function blocoDados(b) {
    b = b || {};
    var t = TIPOS_BLOCO.indexOf(b.tipo) >= 0 ? b.tipo : null;
    if (!t) return null;
    if (t === 'desenho') { var fd = FD(); return fd ? fd.normalizar(b) : null; }
    var o = { tipo: t, x: num(b.x, 0), y: num(b.y, 0), w: Math.max(5, num(b.w, 50)), h: Math.max(5, num(b.h, 40)),
              titulo: txt(b.titulo), subtitulo: txt(b.subtitulo) };
    if (t === 'viewport') return viewport(b, o);
    if (t === 'vista') { o.vistaId = txt(b.vistaId); o.origemVista = txt(b.origemVista); if (!o.vistaId && !o.origemVista) return null; }
    if (t === 'imagem') { o.chave = txt(b.chave); if (!o.chave) return null; }
    /* texto livre da folha (edição manual, 14/11/2026): `alt` = altura da letra em mm de papel (0 = o 8 pt de antes) */
    if (t === 'texto') { o.linhas = arr(b.linhas).map(txt); var al0 = num(b.alt, 0); if (al0 > 0) o.alt = Math.max(1, Math.min(20, al0)); if (b.negrito) o.negrito = true;
      /* folha manual: cor, itálico, alinhamento e fonte de máquina (só entram quando usados: o texto antigo não muda) */
      if (/^#[0-9a-fA-F]{6}$/.test(txt(b.cor))) o.cor = txt(b.cor).toLowerCase(); if (b.italico === true) o.italico = true;
      if (b.alinh === 'centro' || b.alinh === 'direita') o.alinh = b.alinh; if (b.fonte === 'mono') o.fonte = 'mono'; }
    if (t === 'tabela') { o.cabecalho = arr(b.cabecalho).map(txt); o.linhas = arr(b.linhas).map(function (l) { return arr(l).map(txt); }); }
    /* COLUNAS DA TABELA (17/12/2026): a largura de cada coluna que a pessoa puxou no editor, em FRAÇÃO da largura da tabela
       (soma 1). Sem elas, cada coluna é proporcional ao texto dela (colunasTabela) — antes eram todas iguais e o nome
       longo da telha saía por cima da coluna vizinha no PDF. */
    if (t === 'tabela' && arr(b.colunas).length) {
      var fr = arr(b.colunas).slice(0, 40).map(function (v) { return Math.max(0, num(v, 0)); }), sf = fr.reduce(function (s, v) { return s + v; }, 0);
      if (sf > 0) o.colunas = fr.map(function (v) { return Math.round(Math.max(0.02, v / sf) * 10000) / 10000; });
    }
    /* AMOSTRAS (prancha Construir e Demolir, 19/11/2026): uma por linha — o quadradinho da legenda ao lado do texto (cor, preenchimento, hachura, tracejado). Sem elas, a tabela é a de sempre. */
    if (t === 'tabela' && arr(b.amostras).length) {
      o.amostras = arr(b.amostras).slice(0, 40).map(function (a) {
        a = a || {};
        var h = txt(a.hachura); if (['diagonal', 'azul', 'drywall'].indexOf(h) < 0) h = '';
        return { cor: /^#[0-9a-fA-F]{6}$/.test(txt(a.cor)) ? txt(a.cor) : '#000000', fill: /^#[0-9a-fA-F]{6}$/.test(txt(a.fill)) ? txt(a.fill) : 'none', hachura: h, tracejado: a.tracejado === true };
      });
    }
    return o;
  }

  /* a ligação da folha pronta com o modelo (lista branca: só números e os poucos textos; o motor é o js/pranchaviva.js) */
  var PV_CAMPOS_NUM = ['w', 'h', 'dpi', 'cota_corte', 'cota_piso'];
  function pvDaFolha(p) {
    if (!p || typeof p !== 'object') return null;
    var m = arr(p.m);
    if (m.length !== 3 || !m.every(function (l) { return arr(l).length === 3 && l.every(function (x) { return isFinite(+x); }); })) return null;
    var o = { m: m.map(function (l) { return l.map(Number); }) };
    PV_CAMPOS_NUM.forEach(function (k) { if (p[k] != null && isFinite(+p[k])) o[k] = +p[k]; });
    if (!(o.w > 0 && o.h > 0 && o.dpi > 0)) return null;
    var pm = arr(p.papel_mm); if (pm.length === 2 && +pm[0] > 0 && +pm[1] > 0) o.papel_mm = [+pm[0], +pm[1]];
    if (/^(planta|corte|fachada)$/.test(txt(p.tipo))) o.tipo = txt(p.tipo);
    var d = p.eixos && arr(p.eixos.d_olhar); if (d && d.length === 3 && d.every(function (x) { return isFinite(+x); })) o.eixos = { d_olhar: d.map(Number) };
    o.titulo = txt(p.titulo).slice(0, 120); o.pavimento = txt(p.pavimento).slice(0, 80);
    o.ambientes = arr(p.ambientes).slice(0, 400).filter(function (a) { return a && arr(a.xy).length >= 2 && isFinite(+a.xy[0]) && isFinite(+a.xy[1]); })
      .map(function (a) { return { nome: txt(a.nome).slice(0, 80), area: num(a.area, 0), xy: [+a.xy[0], +a.xy[1]] }; });
    return o;
  }

  /* PDF INTERATIVO (camadas, 16/11/2026): config do conjunto de folhas — { ativo, incluir:{id:false}, desligadas:[ids], variantes:{cotas:"cor"|"preta", parede:"parede-…"} }.
     O padrão (ligado, todas as camadas, ligadas) NÃO é gravado: devolve null e o normalizar nem cria o campo (registros antigos ficam iguais). */
  function pdfCamadasNorm(c) {
    if (!c || typeof c !== 'object') return null;
    var o = { ativo: c.ativo !== false, incluir: {}, desligadas: [], variantes: {} }, ok = /^[a-z][a-z-]{0,30}$/;
    Object.keys(c.incluir || {}).forEach(function (k) { if (ok.test(k) && c.incluir[k] === false) o.incluir[k] = false; });
    arr(c.desligadas).forEach(function (k) { if (ok.test(String(k)) && o.desligadas.indexOf(String(k)) < 0) o.desligadas.push(String(k)); });
    var v = c.variantes || {};
    if (v.cotas === 'cor' || v.cotas === 'preta') o.variantes.cotas = v.cotas;
    if (ok.test(String(v.parede || '')) && /^parede-/.test(v.parede)) o.variantes.parede = v.parede;
    if (o.ativo && !Object.keys(o.incluir).length && !o.desligadas.length && !Object.keys(o.variantes).length) return null;
    return o;
  }
  function pdfCamadasDe(pr) { return pdfCamadasNorm(pr && pr.pdfCamadas) || { ativo: true, incluir: {}, desligadas: [], variantes: {} }; }
  /* ⚠ ID REPETIDO: o hidro gerado antes desta correção (e a casa de referência pronta) gravou "hidro-ambientes-2" em duas
     folhas. A aba procura a folha pelo id e ficava com a ÚLTIMA: o que a pessoa escrevia numa ia para a outra, sem aviso.
     A repetida ganha "-p2", o mesmo sufixo do gerador. Sem repetição devolve a MESMA lista. */
  function idsUnicos(folhas) {
    var usados = {}, mudou = false;
    var out = arr(folhas).map(function (f) {
      var base = txt(f && f.id); if (!base) return f;
      var id = base, k = 2; while (usados[id]) id = base + '-p' + (k++);
      usados[id] = 1;
      if (id === base) return f;
      var c = {}; Object.keys(f).forEach(function (x) { c[x] = f[x]; }); c.id = id; mudou = true; return c;
    });
    return mudou ? out : folhas;
  }
  function normalizar(pr) {
    pr = pr || {};
    var formato = formatoValido(pr.formato) ? pr.formato : 'A1';
    var orient = pr.orientacao === 'retrato' ? 'retrato' : 'paisagem';
    var c = pr.carimbo || {};
    var folhas = arr(pr.folhas).map(function (f, i) {
      f = f || {};
      var o = { id: txt(f.id) || ('f' + (i + 1)), n: num(f.n, i + 1), conteudo: txt(f.conteudo), escala: txt(f.escala) || 'indicada',
               blocos: arr(f.blocos).map(bloco).filter(function (b) { return !!b; }), imagemInteira: txt(f.imagemInteira),
               auto: txt(f.auto) };   /* auto = a chave do "Gerar pranchas" (gerarJogo): gerar de novo atualiza esta folha */
      if (f.cdDe) o.cdDe = txt(f.cdDe).slice(0, 60);   /* CONSTRUIR E DEMOLIR: a folha de origem desta cópia */
      /* DESENHO À MÃO NA FOLHA GERADA (manterDesenho): o título e o conteúdo do gerador na última geração, e a folha "GUARDADO"
         de um desenho cuja folha saiu. ⚠ Sem isto o primeiro salvar apagava a ligação e o gerar de novo perdia o rumo. */
      if (f.gerTit) o.gerTit = txt(f.gerTit);
      if (f.gerAss) o.gerAss = txt(f.gerAss);
      if (f.guardada) o.guardada = txt(f.guardada).slice(0, 80);
      paramsFolha(f, o);   /* P8: os parâmetros da folha */
      /* B2: papel próprio da folha — só vai para o registro quando difere do conjunto (folha antiga abre igual) */
      if (formatoValido(f.formato) && f.formato !== formato) o.formato = f.formato;
      if ((f.orientacao === 'retrato' || f.orientacao === 'paisagem') && f.orientacao !== orient) o.orientacao = f.orientacao;
      /* PRANCHA VIVA (js/pranchaviva.js): a folha pronta que veio com a MATRIZ pixel → IFC do gerador (pranchas.json).
         ⚠ Sem isto o normalizar jogava a matriz fora no primeiro salvar e a folha deixava de abrir no 3D. */
      var pv = pvDaFolha(f.pv); if (pv) o.pv = pv;
      return o;
    });
    folhas = idsUnicos(folhas);
    var pdfCam = pdfCamadasNorm(pr.pdfCamadas), res0 = {
      id: txt(pr.id), obraId: txt(pr.obraId), nome: txt(pr.nome) || 'Prancha', formato: formato, orientacao: orient,
      origem: txt(pr.origem), origemId: txt(pr.origemId), criadoEm: txt(pr.criadoEm),
      carimbo: { empresa: txt(c.empresa), responsavel: txt(c.responsavel), registro: txt(c.registro), contratante: txt(c.contratante),
                 obra: txt(c.obra), proprietario: txt(c.proprietario), projeto: txt(c.projeto), local: txt(c.local),
                 codigo: txt(c.codigo), data: txt(c.data), revisoes: arr(c.revisoes).map(function (r) { return arr(r).map(txt); }),
                 /* os LOGOS da prancha (chaves de imagem no IndexedDB): quem projeta e quem executa. Sem
                    eles vale o logo da conta — que na conta da construtora é o DELA, não o de quem assina */
                 logos: arr(c.logos).map(txt).filter(function (k) { return !!k; }).slice(0, 3),
                 /* o MODELO de carimbo ('RA' ou 'simples', o de antes) e os dados da empresa PRÓPRIOS da prancha
                    (vazios = os do cadastro da conta, lidos na hora de desenhar) */
                 modelo: c.modelo === 'RA' ? 'RA' : 'simples', titulo: txt(c.titulo), cnpj: txt(c.cnpj), endereco: txt(c.endereco), contato: txt(c.contato) },
      coluna: arr(pr.coluna).map(function (s) { return { titulo: txt(s && s.titulo), itens: arr(s && s.itens).map(txt) }; }),
      folhas: folhas, pdf: pr.pdf && pr.pdf.chave ? { chave: txt(pr.pdf.chave), nome: txt(pr.pdf.nome) } : null
    };
    if (pdfCam) res0.pdfCamadas = pdfCam;
    var mgs = margensNorm(pr.margens); if (mgs) res0.margens = mgs;   /* só entra quando a pessoa mudou */
    var nrm = pr.norma && FN() ? FN().normalizar(pr.norma) : null; if (nrm) res0.norma = nrm;   /* só entra quando existe: ⚠ nunca ligar aqui, o registro antigo mudaria de desenho ao ser salvo */
    var cl = camposLivres(c); if (cl.length) res0.carimbo.campos = cl;   /* #CAMPO LIVRE: só entra no registro quando existe (prancha antiga normaliza igual) */
    return res0;
  }

  /* B2: TROCA O PAPEL DE UMA FOLHA (formato e/ou orientação). O carimbo acompanha (a geometria é recalculada pelo papel novo); cada bloco que cabe na área útil
     nova FICA onde está (em mm, como a referência) e o que passa da borda é puxado para dentro; o bloco MAIOR que a área útil fica preso no canto superior esquerdo e vai em `fora`.
     o = { formato?, orientacao? } → { ok, folha (nova), mudou, fora: [{ ix, titulo, tipo }], area, de, para } — a folha recebida não é alterada. */
  function trocarPapelFolha(pr, folha, o) {
    pr = normalizar(pr); o = o || {};
    var ant = formatoDaFolha(pr, folha);
    var F = formatoValido(o.formato) ? o.formato : ant.formato, pediu = o.orientacao === 'retrato' || o.orientacao === 'paisagem', O = pediu ? o.orientacao : ant.orientacao;
    /* na norma nova o A4 nasce em pé; saindo do A4, a folha volta a ficar como o conjunto */
    if (!pediu && F !== ant.formato && FN() && FN().ativa(pr)) O = F === 'A4' ? 'retrato' : ant.formato === 'A4' ? pr.orientacao : O;
    if (F === ant.formato && O === ant.orientacao) return { ok: true, folha: folha, mudou: false, fora: [], de: ant, para: ant };
    var f = JSON.parse(JSON.stringify(folha));
    if (F !== pr.formato) f.formato = F; else delete f.formato;
    if (O !== pr.orientacao) f.orientacao = O; else delete f.orientacao;
    var a = geometriaDe(pr, f).area, fora = encaixarBlocos(f, a);
    return { ok: true, folha: f, mudou: true, fora: fora, area: a, de: ant, para: { formato: F, orientacao: O } };
  }
  /* cada bloco que cabe na área fica onde está; o que passa da borda é puxado para dentro; o maior que a área fica preso no canto e volta na lista */
  function encaixarBlocos(f, a) {
    var fora = [];
    arr(f.blocos).forEach(function (b, ix) {
      var hTit = b.tipo === 'viewport' && b.mostrarTitulo !== false ? TITULO_VISTA_H : 0, hh = b.h + hTit;
      if (b.w > a.w + 0.5 || hh > a.h + 0.5) {   /* não cabe nem sozinho: preso no canto, avisado */
        b.x = a.x; b.y = a.y; fora.push({ ix: ix, tipo: b.tipo, titulo: txt(b.tituloVista || b.titulo || (b.linhas && b.linhas[0]) || b.tipo) });
      } else { b.x = Math.max(a.x, Math.min(b.x, a.x + a.w - b.w)); b.y = Math.max(a.y, Math.min(b.y, a.y + a.h - hh)); }
    });
    return fora;
  }

  /* =====================================================================
   * DESENHO À MÃO NA FOLHA GERADA (25/12/2026, pedido do Rogério: "o que foi escrito ou desenhado à mão deve aparecer na folha
   * gerada e continuar lá ao gerar de novo; se não der para manter algum item, avise antes de gerar em vez de apagar").
   * Roteiro do defeito: cada "Gerar pranchas" montava o registro do zero, com `blocos: []` em toda folha, e gravava por cima — o
   * texto e as linhas da pessoa sumiam sem aviso (as folhas criadas por ela dentro do conjunto também).
   *
   *   manterDesenho(novo, antigo, o) → { reg, avisos }    puro: não altera o que recebe. o = { parcial } (geração de só parte do
   *                                    conjunto: a folha antiga que não veio de novo fica como está)
   *   textoAvisosDesenho(avisos)     → o texto da pergunta antes de gerar ('' quando não há o que dizer)
   *
   * ⚠ NADA com desenho é apagado: a folha que sai do projeto vira uma folha "GUARDADO" no fim do conjunto, e volta para a folha
   * dela se ela for gerada de novo. O casamento é por id E título; o id sozinho não vale, porque os geradores numeram por posição
   * ("planta-2" passa a ser outro pavimento quando entra um antes) e o desenho iria para a folha errada em silêncio.
   * ===================================================================== */
  function tituloGerado(f) { return txt(f && (f.gerTit || f.conteudo)).replace(/^\s*\S*\d\S*\s+-\s+/, '').replace(/\s+/g, ' ').trim().toUpperCase(); }
  function tituloSemPagina(t) { return t.replace(/\s*\(\d+\s*\/\s*\d+\)/g, ''); }
  function lugarDaPlanta(t) { var i = t.lastIndexOf(' - '); return /^PLANTAS?\b/.test(t) && i > 0 ? t.slice(i + 3) : ''; }
  function copia(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  /* gerada = veio do gerador (imagem inteira, id "disciplina-…"); a cópia feita pela pessoa tem id "f…" sem hífen (ou `cdDe`) */
  function ehGerada(f) { return !!(f && !f.guardada && !f.cdDe && f.imagemInteira && String(f.id).indexOf('-') >= 0); }
  var PARAMS_MANTIDOS = ['numero', 'desenhadoPor', 'projetadoPor', 'verificadoPor', 'aprovadoPor', 'dataEmissao', 'eixoGuia'];
  /* o papel encolheu ou mudou: o bloco que passaria da borda é puxado para dentro (nunca cortado) */
  function prenderNoPapel(blocos, papel) {
    blocos.forEach(function (b) {
      b.x = Math.max(0, Math.min(num(b.x, 0), Math.max(0, papel.w - num(b.w, 0))));
      b.y = Math.max(0, Math.min(num(b.y, 0), Math.max(0, papel.h - num(b.h, 0))));
    });
  }
  function manterDesenho(novo, antigo, o) {
    o = o || {};
    var reg = copia(novo), avisos = [], ant = antigo ? copia(antigo) : null;
    var novas = arr(reg.folhas);
    novas.forEach(function (f) { f.blocos = arr(f.blocos); f.gerTit = txt(f.conteudo); });
    if (!ant) return { reg: reg, avisos: avisos };
    if (ant.margens && !reg.margens) reg.margens = ant.margens;   /* a margem que a pessoa pôs no conjunto não se perde ao gerar de novo */
    if (ant.norma) reg.norma = ant.norma; else delete reg.norma;   /* idem a norma da folha: gerar de novo não liga nem desliga */
    var velhas = arr(ant.folhas), geradas = velhas.filter(ehGerada), guardadas = velhas.filter(function (f) { return f && f.guardada; });
    var par = [], usada = [], outroNome = [];   /* par[i da nova] = [antigas]; usada[i da antiga]; outroNome = casadas pelo pavimento */
    function livre(f) { return usada.indexOf(velhas.indexOf(f)) < 0; }
    function casar(f, i) { usada.push(velhas.indexOf(f)); (par[i] = par[i] || []).push(f); }
    function passo(lista, serve, unico) {
      lista.forEach(function (f) {
        if (!livre(f)) return;
        var c = [];
        novas.forEach(function (n, i) { if (!par[i] && serve(f, n)) c.push(i); });
        if (!c.length || (unico && c.length > 1)) return;
        /* 2 antigas com o mesmo título e 1 nova: adivinhar qual é a dela poria o desenho na folha errada */
        if (unico && lista.filter(function (g) { return livre(g) && serve(g, novas[c[0]]); }).length > 1) return;
        casar(f, c[0]);
      });
    }
    var idDe = function (f) { return f.guardada || f.id; };
    passo(geradas, function (f, n) { return n.id === idDe(f) && tituloGerado(n) === tituloGerado(f); });
    passo(geradas, function (f, n) { return tituloGerado(n) === tituloGerado(f); }, true);
    passo(geradas, function (f, n) { return n.id === idDe(f) && tituloSemPagina(tituloGerado(n)) === tituloSemPagina(tituloGerado(f)); });
    /* o título da planta lista o que ela tem ("… E CORTES DAS PAREDES HIDRÁULICAS - TÉRREO") e muda quando entra ou sai um conjunto: sobrando UMA planta
       antiga e UMA nova do mesmo pavimento, é a mesma folha — e o aviso diz que o conteúdo mudou */
    var antesDoLugar = usada.length;
    passo(geradas, function (f, n) { var a = lugarDaPlanta(tituloGerado(f)); return !!a && a === lugarDaPlanta(tituloGerado(n)); }, true);
    usada.slice(antesDoLugar).forEach(function (iv) { outroNome.push(velhas[iv]); });
    /* o desenho guardado volta para a folha dele, depois das geradas (a nova pode já ter par) */
    guardadas.forEach(function (g) {
      var c = [], mesmo = [];
      novas.forEach(function (n, i) { if (tituloGerado(n) === tituloGerado(g)) { c.push(i); if (n.id === g.guardada) mesmo.push(i); } });
      var i = mesmo.length ? mesmo[0] : (c.length === 1 ? c[0] : -1);
      if (i >= 0) casar(g, i);
    });
    var papelDe = function (pr, f) { var fo = formatoDaFolha(pr, f); return { nome: fo.formato + (fo.orientacao === 'retrato' ? ' retrato' : ''), papel: geometria(fo.formato, fo.orientacao, 'RA').papel }; };
    novas.forEach(function (n, i) {
      arr(par[i]).forEach(function (f) {
        var blocos = arr(f.blocos);
        if (!f.guardada) {
          PARAMS_MANTIDOS.forEach(function (k) { if (f[k]) n[k] = f[k]; });
          if (arr(f.revisoes).length) n.revisoes = f.revisoes;
          if (f.apareceNaLista === false) n.apareceNaLista = false;
          if (f.gerTit && f.conteudo && f.conteudo !== f.gerTit) n.conteudo = f.conteudo;   /* nome que a pessoa digitou */
        }
        if (!blocos.length) return;
        var p0 = papelDe(ant, f), p1 = papelDe(reg, n), nb = copia(blocos);
        if (txt(f.escala) && txt(n.escala) && f.escala !== n.escala) avisos.push({ tipo: 'escala', folha: n.gerTit, n: nb.length, de: f.escala, para: n.escala });
        if (p0.nome !== p1.nome) { avisos.push({ tipo: 'papel', folha: n.gerTit, n: nb.length, de: p0.nome, para: p1.nome }); prenderNoPapel(nb, p1.papel); }
        if (outroNome.indexOf(f) >= 0 || (f.gerAss && n.gerAss && f.gerAss !== n.gerAss)) avisos.push({ tipo: 'conteudo', folha: n.gerTit, n: nb.length });
        n.blocos = n.blocos.concat(nb);
      });
    });
    /* o resto do conjunto antigo, na ordem em que estava: as folhas da pessoa, os guardados e o que saiu */
    var ids = {}, extras = [];
    novas.forEach(function (n) { ids[n.id] = 1; });
    var idLivre = function (base) { var id = base, j = 2; while (ids[id]) id = base + '-' + (j++); ids[id] = 1; return id; };
    var nomeAntigo = function (f) { return txt(f.gerTit || f.conteudo); };
    /* ⚠ PAPEL DA FOLHA MANTIDA: igual ao do conjunto, ela não guardava papel nenhum; o conjunto gerado passava de A1 para A3, a folha
       da pessoa virava A3 junto e o desenho ficava fora do papel, sem aviso. Cada folha que fica leva o papel que tinha */
    var comPapel = function (f, pr) { var fo = formatoDaFolha(pr, f); f.formato = fo.formato; f.orientacao = fo.orientacao; };
    velhas.forEach(function (f, iv) {
      if (!f || usada.indexOf(iv) >= 0) return;
      if (ehGerada(f)) {
        if (o.parcial && !ids[f.id]) { ids[f.id] = 1; comPapel(f, ant); extras.push(f); return; }
        if (!arr(f.blocos).length) return;   /* folha gerada sem nada da pessoa: o gerador a refaz quando voltar */
        var fo = formatoDaFolha(ant, f);
        extras.push({ id: idLivre('guardada-' + f.id), guardada: f.id, gerTit: nomeAntigo(f), conteudo: 'GUARDADO (folha que saiu): ' + nomeAntigo(f), escala: f.escala,
                      formato: fo.formato, orientacao: fo.orientacao, blocos: f.blocos, imagemInteira: '' });
        avisos.push({ tipo: 'some', folha: nomeAntigo(f), n: f.blocos.length });
        return;
      }
      if (f.guardada && !arr(f.blocos).length) return;
      var alvo = null;
      if (!f.guardada && f.imagemInteira) {
        /* cópia de folha gerada: acompanha a folha de origem; a chave da imagem é por posição e pode passar a ser de OUTRA folha */
        var origem = geradas.filter(function (g) { return g.imagemInteira === f.imagemInteira; });
        if (origem.length === 1) novas.forEach(function (n, i) { if (arr(par[i]).indexOf(origem[0]) >= 0) alvo = n; });
        if (!alvo && f.gerTit) { var mt = novas.filter(function (n) { return tituloGerado(n) === tituloGerado({ gerTit: f.gerTit }); }); if (mt.length === 1) alvo = mt[0]; }
        if (alvo) f.imagemInteira = alvo.imagemInteira;
        else if (!o.parcial) { f.imagemInteira = ''; avisos.push({ tipo: 'copia', folha: txt(f.conteudo), n: arr(f.blocos).length }); }
      }
      if (!alvo || !f.imagemInteira) comPapel(f, ant);
      else {   /* a cópia mostra a imagem da folha de origem: o papel acompanha a imagem, e o desenho é puxado para dentro com aviso */
        var q0 = papelDe(ant, f), q1 = papelDe(reg, alvo);
        if (q0.nome !== q1.nome && arr(f.blocos).length) { avisos.push({ tipo: 'papel', folha: txt(f.conteudo), n: f.blocos.length, de: q0.nome, para: q1.nome }); prenderNoPapel(f.blocos, q1.papel); }
        f.formato = formatoDaFolha(reg, alvo).formato; f.orientacao = formatoDaFolha(reg, alvo).orientacao;
      }
      f.id = idLivre(f.id); extras.push(f);
    });
    reg.folhas = novas.concat(extras);
    reg.folhas.forEach(function (f, i) { f.n = i + 1; });
    /* o que a pessoa digitou no conjunto (carimbo, notas, camadas do PDF) também fica */
    var ca = ant.carimbo || {}, cn = reg.carimbo = reg.carimbo || {};
    Object.keys(ca).forEach(function (k) { var v = ca[k]; if (v != null && v !== '' && !(Array.isArray(v) && !v.length)) cn[k] = v; });
    if (arr(ant.coluna).length && !arr(reg.coluna).length) reg.coluna = ant.coluna;
    if (ant.pdfCamadas) reg.pdfCamadas = ant.pdfCamadas;
    return { reg: reg, avisos: avisos };
  }
  /* `depois` = a folha já se refez sozinha (vista de estrutura, casa de referência): o recado informa, não pergunta */
  function textoAvisosDesenho(avisos, depois) {
    if (!arr(avisos).length) return '';
    var itens = function (n) { return n + (n === 1 ? ' item seu' : ' itens seus'); };
    var L = avisos.slice(0, 12).map(function (a) {
      var f = '"' + a.folha + '"';
      if (a.tipo === 'some') return '- ' + f + ' não sai nesta geração: ' + itens(a.n) + (a.n === 1 ? ' vai' : ' vão') + ' para uma folha "GUARDADO" no fim do conjunto, sem o desenho de fundo.';
      if (a.tipo === 'escala') return '- ' + f + ': a escala muda de ' + a.de + ' para ' + a.para + '; ' + itens(a.n) + (a.n === 1 ? ' fica no mesmo lugar do papel e pode' : ' ficam no mesmo lugar do papel e podem') + ' não apontar para o mesmo ponto.';
      if (a.tipo === 'papel') return '- ' + f + ': o papel muda de ' + a.de + ' para ' + a.para + '; confira a posição de ' + itens(a.n) + '.';
      if (a.tipo === 'copia') return '- A cópia ' + f + ' mostrava uma folha que não sai nesta geração: fica sem o desenho de fundo.';
      return '- ' + f + ': o conteúdo da folha mudou; confira a posição de ' + itens(a.n) + '.';
    });
    if (avisos.length > 12) L.push('- e mais ' + (avisos.length - 12) + '.');
    if (depois) return 'O que você desenhou ou escreveu nas folhas foi mantido; confira:\n' + L.join('\n');
    return 'O que você desenhou ou escreveu nas folhas não é apagado, mas confira antes de gerar:\n' + L.join('\n') + '\n\nGerar mesmo assim? (Cancelar deixa tudo como está.)';
  }

  /* B4: MOVER uma folha para cima/baixo no conjunto: a ordem do array é a do Navegador, do PDF em lote e do DXF/CAD, e o número (n e o `numero` digitado) acompanha a posição —
     a Lista de folhas ordena por número, então quem sobe leva o número de quem desce. → { pr (novo), de, para } | null (já está na ponta) */
  function moverFolhaNoConjunto(pr, i, dir) {
    var n = JSON.parse(JSON.stringify(normalizar(pr))), j = i + (dir < 0 ? -1 : 1);
    if (i < 0 || i >= n.folhas.length || j < 0 || j >= n.folhas.length) return null;
    var x = n.folhas[i], y = n.folhas[j], tn = x.n, tnum = x.numero;
    x.n = y.n; x.numero = y.numero; y.n = tn; y.numero = tnum;
    n.folhas[i] = y; n.folhas[j] = x;
    return { pr: n, de: i, para: j };
  }

  /* o que está fora da área de desenho (bloco que invade o carimbo sai
     cortado na impressão sem ninguém perceber na tela) */
  function conferir(pr) {
    var p = normalizar(pr), fora = [];
    p.folhas.forEach(function (f) {
      var a = geometriaDe(p, f).area;
      f.blocos.forEach(function (b, i) {
        if (b.x < a.x - 0.5 || b.y < a.y - 0.5 || b.x + b.w > a.x + a.w + 0.5 || b.y + b.h > a.y + a.h + 0.5) fora.push({ folha: f.n, bloco: i, titulo: b.titulo });
        /* P8: o título da vista (abaixo do quadro) também tem de caber */
        else if (b.tipo === 'viewport' && b.mostrarTitulo && b.y + b.h + TITULO_VISTA_H > a.y + a.h + 0.5) fora.push({ folha: f.n, bloco: i, titulo: b.tituloVista });
      });
    });
    return { ok: !fora.length, fora: fora };
  }

  /* grade automática para n vistas numa área: escolhe colunas × linhas que
     deixam as células mais perto de 16:10 (a proporção do visualizador) */
  function grade(n, area, opts) {
    opts = opts || {};
    var titH = num(opts.titulo, 12), gap = num(opts.espaco, 6), alvo = num(opts.proporcao, 1.6);
    var melhor = null;
    for (var c = 1; c <= n; c++) {
      var l = Math.ceil(n / c);
      var cw = (area.w - (c - 1) * gap) / c, ch = (area.h - (l - 1) * gap) / l - titH;
      if (cw <= 10 || ch <= 10) continue;
      var r = cw / ch, pena = Math.abs(Math.log(r / alvo)) + (c * l - n) * 0.05;
      if (!melhor || pena < melhor.pena) melhor = { c: c, l: l, cw: cw, ch: ch, pena: pena };
    }
    if (!melhor) return [];
    var out = [];
    for (var i = 0; i < n; i++) {
      var col = i % melhor.c, lin = Math.floor(i / melhor.c);
      out.push({ x: area.x + col * (melhor.cw + gap), y: area.y + lin * (melhor.ch + titH + gap), w: melhor.cw, h: melhor.ch, tituloY: area.y + lin * (melhor.ch + titH + gap) + melhor.ch + 2 });
    }
    return out;
  }

  /* prancha nova a partir de pontos de vista: até `porFolha` vistas por folha */
  function deVistas(o) {
    o = o || {};
    var formato = formatoValido(o.formato) ? o.formato : 'A1', orient = o.orientacao === 'retrato' ? 'retrato' : 'paisagem';
    var g = geometria(formato, orient, o.carimbo && o.carimbo.modelo === 'RA' ? 'RA' : 'simples', null, o.norma), vs = arr(o.vistas), porFolha = Math.max(1, num(o.porFolha, formato === 'A1' || formato === 'A0' ? 6 : (formato === 'A2' ? 4 : 2)));
    var folhas = [];
    for (var i = 0; i < vs.length; i += porFolha) {
      var parte = vs.slice(i, i + porFolha), celulas = grade(parte.length, g.area, { titulo: 12 });
      folhas.push({ n: folhas.length + 1, conteudo: txt(o.conteudo) || txt(o.nome), escala: 'sem escala', blocos: parte.map(function (v, k) {
        var cl = celulas[k];
        return { tipo: 'vista', vistaId: txt(v.id), origemVista: txt(v.origemId), x: cl.x, y: cl.y, w: cl.w, h: cl.h, titulo: txt(v.nome), subtitulo: txt(v.descricao) };
      }) });
    }
    return normalizar({ nome: o.nome, formato: formato, orientacao: orient, carimbo: o.carimbo, coluna: o.coluna, folhas: folhas, origem: 'vistas', norma: o.norma });
  }

  /* =====================================================================
   * P8 — VISTA EM ESCALA, PARÂMETROS DA FOLHA, LISTAS E REVISÕES
   * (plano do BIM §3.6; nomes PT-BR dos parâmetros em convenção de mercado
   * — inventário de parâmetros, elementos.prancha)
   * ===================================================================== */

  /* penas de PAPEL (mm, na série da NBR 16861:2020, que substituiu a NBR 8403) por jogo da vista: as mesmas no PDF e no DXF
     (js/bimdxf.js lê daqui; o teste confere a cópia dele) */
  var PENAS_PAPEL = {
    fina:   { corte: 0.35, vista: 0.13, cota: 0.13, marca: 0.13 },
    media:  { corte: 0.50, vista: 0.18, cota: 0.18, marca: 0.18 },
    grossa: { corte: 0.70, vista: 0.25, cota: 0.25, marca: 0.25 }
  };
  var TITULO_VISTA_H = 12;   /* mm abaixo do quadro: o título da vista (círculo, nome, escala) */

  /* o bloco viewport: { vistaId, x, y, w, h (mm), escala (1:N da vista), recorte
     (caixa em METROS do desenho, ou null = a vista inteira), numeroDetalhe,
     tituloVista, mostrarTitulo } */
  function viewport(b, o) {
    o.vistaId = txt(b.vistaId); if (!o.vistaId) return null;
    o.escala = Math.max(1, Math.round(num(b.escala, 50)));
    var r = b.recorte;
    o.recorte = (r && isFinite(+r.x0) && isFinite(+r.y0) && isFinite(+r.x1) && isFinite(+r.y1) && +r.x1 > +r.x0 && +r.y1 > +r.y0)
      ? { x0: +r.x0, y0: +r.y0, x1: +r.x1, y1: +r.y1 } : null;
    o.numeroDetalhe = txt(b.numeroDetalhe);
    o.tituloVista = txt(b.tituloVista);
    o.mostrarTitulo = b.mostrarTitulo !== false;
    /* escala PRÓPRIA desta cópia (clicou no 1:50 do título e trocou): a folha não segue mais a escala da vista */
    if (b.escalaPropria) o.escalaPropria = true;
    /* B5: GIRO na folha (90/180/270, sentido horário) e ALFINETE (fixa: não arrasta, Delete pede confirmação) */
    var rt = ((Math.round(num(b.rot, 0)) % 360) + 360) % 360; if (rt === 90 || rt === 180 || rt === 270) o.rot = rt;
    if (b.fixa === true) o.fixa = true;
    if (b.convencao === 'construirDemolir' || b.convencao === 'reforma') o.convencao = b.convencao;   /* a planta desta cópia sai na convenção Construir e Demolir (js/bimconstruirdemolir.js), sem mudar a vista */
    if (b.semInst === 'arquitetura' || b.semInst === 'estrutural') o.semInst = b.semInst;   /* a folha gerada SEM a instalação (js/bimfolhaui.js): fica no viewport, não na vista */
    o.titulo = ''; o.subtitulo = '';   /* o título do viewport é o "título de vista", não o rótulo dos outros blocos */
    return o;
  }

  /* parâmetros da folha (instância, grupo "Dados de identidade") */
  function paramsFolha(f, o) {
    o.numero = txt(f.numero);                     /* SHEET_NUMBER — vazio = código-nn do carimbo */
    o.desenhadoPor = txt(f.desenhadoPor);         /* SHEET_DRAWN_BY "Desenhadas por" */
    o.projetadoPor = txt(f.projetadoPor);         /* SHEET_DESIGNED_BY */
    o.verificadoPor = txt(f.verificadoPor);       /* SHEET_CHECKED_BY */
    o.aprovadoPor = txt(f.aprovadoPor);           /* SHEET_APPROVED_BY */
    o.dataEmissao = txt(f.dataEmissao);           /* SHEET_ISSUE_DATE — vazio = data do carimbo */
    o.apareceNaLista = f.apareceNaLista !== false;   /* SHEET_SCHEDULED */
    o.revisoes = arr(f.revisoes).map(txt).filter(function (x) { return !!x; });   /* SHEET_REVISIONS_ON_SHEET (ids) */
    var eg = f.eixoGuia;                          /* SHEET_GUIDE_GRID */
    o.eixoGuia = eg && num(eg.espaco, 0) >= 5 ? { espaco: Math.min(200, num(eg.espaco, 25)) } : null;
    return o;
  }

  /* -------------------------------------------- revisões do projeto
   * projeto.revisoes[] = { id, numero, data, descricao, emitidoPor, emitidoPara, emitida }
   * (o formato da P7 — anotação/nuvem de revisão liga pelo id). A ORDEM da
   * lista é a sequência do projeto (a "Revisão atual" é a última da folha). */
  function revisao(r, i) {
    r = r || {};
    return { id: txt(r.id) || ('rev' + (i + 1)), numero: txt(r.numero) || ('R' + ('0' + i).slice(-2)), data: txt(r.data), descricao: txt(r.descricao),
             emitidoPor: txt(r.emitidoPor), emitidoPara: txt(r.emitidoPara), emitida: !!r.emitida };
  }
  function revisoesProjeto(projeto) { return arr(projeto && projeto.revisoes).map(revisao); }
  function revisoesNaFolha(folha, projeto) {
    var ids = arr(folha && folha.revisoes).map(txt);
    /* B3: a nuvem de revisão desenhada na folha liga a folha à revisão (entra na tabela de revisões do carimbo) */
    var fdr = FD(); if (fdr && folha) fdr.revisoesDasNuvens(folha.blocos).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
    return revisoesProjeto(projeto).filter(function (r) { return ids.indexOf(r.id) >= 0; });
  }
  function revisaoAtual(folha, projeto) { var l = revisoesNaFolha(folha, projeto); return l.length ? l[l.length - 1] : null; }

  /* -------------------------------------------- número, escala, nome */
  function dois(n) { return ('0' + n).slice(-2); }
  function numeroFolha(pr, folha) {
    if (folha && folha.numero) return folha.numero;
    var c = (pr && pr.carimbo) || {};
    return (c.codigo ? c.codigo + '-' : '') + dois(folha ? folha.n : 1);
  }
  /* Escala da folha (SHEET_SCALE): a da única escala dos viewports; várias = "Como indicada" */
  function escalaFolha(folha) {
    var esc = {}, n = 0;
    arr(folha && folha.blocos).forEach(function (b) { if (b && b.tipo === 'viewport') { if (!esc[b.escala]) n++; esc[b.escala] = 1; } });
    if (n === 1) return '1:' + Object.keys(esc)[0];
    if (n > 1) return 'Como indicada';
    return (folha && folha.escala) || 'indicada';
  }
  function limpaArq(s) { return String(s || '').replace(/[\\\/:*?"<>|]+/g, '-').replace(/\s+/g, ' ').trim(); }
  /* nome automático do arquivo: "<número> - <nome da folha> - <revisão>.pdf" */
  function nomeArquivo(pr, folha, projeto, ext) {
    var ra = revisaoAtual(folha, projeto), partes = [numeroFolha(pr, folha), folha.conteudo || pr.nome || 'Folha'];
    if (ra) partes.push(ra.numero);
    return limpaArq(partes.join(' - ')).slice(0, 150) + '.' + (ext || 'pdf');
  }
  function nomeArquivoLote(pr, folhas, ext) {
    var c = (pr && pr.carimbo) || {}, fs = arr(folhas);
    var faixa = fs.length > 1 ? 'folhas ' + dois(fs[0].n) + ' a ' + dois(fs[fs.length - 1].n) : 'folha ' + dois(fs.length ? fs[0].n : 1);
    return limpaArq([c.codigo || '', pr.nome || 'Pranchas', faixa].filter(function (x) { return !!x; }).join(' - ')) + '.' + (ext || 'pdf');
  }

  /* -------------------------------------------- parâmetros da folha
   * a lista de parâmetros, na ordem usual, com o código BuiltInParameter (ponte com o
   * inventário e o teste de paridade). `leitura` = calculado. O CARIMBO lê
   * daqui (rótulos ligados a parâmetros): mudou o parâmetro, mudou o carimbo. */
  function parametrosFolha(pr, folha, projeto) {
    var c = (pr && pr.carimbo) || {}, g = geometriaDe(pr, folha), ra = revisaoAtual(folha, projeto);
    var revs = revisoesNaFolha(folha, projeto).map(function (r) { return r.numero; }).join(', ');
    return [
      { bip: 'SHEET_NAME', nome: 'Nome da folha', valor: folha.conteudo || pr.nome || '', campo: 'conteudo' },
      { bip: 'SHEET_NUMBER', nome: 'Número da folha', valor: numeroFolha(pr, folha), campo: 'numero' },
      { bip: 'SHEET_ISSUE_DATE', nome: 'Data de emissão da folha', valor: folha.dataEmissao || c.data || '', campo: 'dataEmissao' },
      { bip: 'SHEET_DESIGNED_BY', nome: 'Projetado por', valor: folha.projetadoPor || [c.responsavel, c.registro].filter(function (x) { return !!x; }).join(' - '), campo: 'projetadoPor' },
      { bip: 'SHEET_DRAWN_BY', nome: 'Desenhadas por', valor: folha.desenhadoPor, campo: 'desenhadoPor' },
      { bip: 'SHEET_CHECKED_BY', nome: 'Verificado por', valor: folha.verificadoPor, campo: 'verificadoPor' },
      { bip: 'SHEET_APPROVED_BY', nome: 'Aprovado por', valor: folha.aprovadoPor, campo: 'aprovadoPor' },
      { bip: 'SHEET_SCHEDULED', nome: 'Aparece na lista de folhas', valor: folha.apareceNaLista !== false, campo: 'apareceNaLista', simnao: true },
      { bip: 'SHEET_REVISIONS_ON_SHEET', nome: 'Revisões na folha', valor: revs, campo: 'revisoes' },
      { bip: 'SHEET_CURRENT_REVISION', nome: 'Revisão atual', valor: ra ? ra.numero : '', leitura: true },
      { bip: 'SHEET_CURRENT_REVISION_DATE', nome: 'Data da revisão atual', valor: ra ? ra.data : '', leitura: true },
      { bip: 'SHEET_CURRENT_REVISION_DESCRIPTION', nome: 'Descrição da revisão atual', valor: ra ? ra.descricao : '', leitura: true },
      { bip: 'SHEET_CURRENT_REVISION_ISSUED', nome: 'Revisão atual emitida', valor: ra ? ra.emitida : false, leitura: true, simnao: true },
      { bip: 'SHEET_CURRENT_REVISION_ISSUED_BY', nome: 'Revisão atual emitida por', valor: ra ? ra.emitidoPor : '', leitura: true },
      { bip: 'SHEET_CURRENT_REVISION_ISSUED_TO', nome: 'Revisão atual emitida para', valor: ra ? ra.emitidoPara : '', leitura: true },
      { bip: 'SHEET_SCALE', nome: 'Escala', valor: escalaFolha(folha), leitura: true },
      { bip: 'SHEET_WIDTH', nome: 'Largura da folha', valor: g.papel.w, leitura: true },
      { bip: 'SHEET_HEIGHT', nome: 'Altura da folha', valor: g.papel.h, leitura: true },
      { bip: 'SHEET_GUIDE_GRID', nome: 'Eixo guia', valor: folha.eixoGuia ? folha.eixoGuia.espaco + ' mm' : '<Nenhum>', campo: 'eixoGuia' }
    ];
  }
  function mapaParametros(pr, folha, projeto) {
    var m = {}; parametrosFolha(pr, folha, projeto).forEach(function (p) { m[p.bip] = p.valor; }); return m;
  }

  /* -------------------------------------------- carimbo RA: os dados
   * Cada campo do gabarito → de onde vem. Prancha primeiro (a prancha que um
   * escritório assina continua com os dados dele quando aberta na conta da
   * construtora), depois o cadastro da conta (`empresa` = Empresa.dados():
   * nome, cnpj, titulo, responsavel, crea, endereco, cidade, email, telefone,
   * contato). Os campos da FOLHA são os parâmetros (mapaParametros): mudou o
   * parâmetro, mudou o carimbo. */
  function tituloCurto(t) {
    var s = txt(t).trim();
    return s.replace(/^engenheir[oa]\s+/i, 'Eng. ').replace(/^arquitet[oa]\s+e\s+urbanista$/i, 'Arq. e Urb.').replace(/^arquitet[oa]$/i, 'Arq.').replace(/^t[eé]cnic[oa]\s+em\s+/i, 'Téc. ');
  }
  /* "1234567" → "CREA nº 1234567" (CAU para arquiteto, CFT para técnico); já com a sigla, fica como veio */
  function fmtRegistro(v, titulo) {
    var s = txt(v).trim(); if (!s) return '';
    if (/^(crea|cau|cft|crt)\b/i.test(s)) return s;
    return (/arquitet/i.test(titulo) ? 'CAU' : (/t[eé]cnic/i.test(titulo) ? 'CFT' : 'CREA')) + ' nº ' + s;
  }
  function juntar(lista, sep) { return lista.map(function (x) { return txt(x).trim(); }).filter(function (x) { return !!x; }).join(sep); }
  /* -------------------------------------------- AUTOTEXTO: o #campo livre (Fase 3, 17/12/2026)
   * O campo de texto automático do projeto: o conjunto de folhas guarda campos do usuário
   * (carimbo.campos = [{ nome: "ART", valor: "1234" }], até 20) e QUALQUER texto do carimbo pode citar #ART, #Lote…
   * Também valem os do próprio carimbo: #obra, #local, #proprietario, #contratante, #codigo, #data, #escala, #folha,
   * #conteudo, #empresa, #responsavel, #registro. Maiúscula e acento não importam (#Proprietário = #proprietario).
   * ⚠ O #nome que não existe FICA escrito como está: a pessoa vê na folha que faltou definir — some­-lo calado
   *   imprimiria um carimbo com um buraco que ninguém percebe. O valor guardado continua com o #nome (o clique
   *   para editar mostra o texto cru), só o desenho troca. */
  var ACENTO = { 'á': 'a', 'à': 'a', 'â': 'a', 'ã': 'a', 'ä': 'a', 'é': 'e', 'ê': 'e', 'è': 'e', 'ë': 'e', 'í': 'i', 'ì': 'i', 'î': 'i', 'ï': 'i',
                 'ó': 'o', 'ò': 'o', 'ô': 'o', 'õ': 'o', 'ö': 'o', 'ú': 'u', 'ù': 'u', 'û': 'u', 'ü': 'u', 'ç': 'c', 'ñ': 'n' };
  function chaveCampo(s) {
    return txt(s).replace(/^#+/, '').trim().toLowerCase().replace(/[áàâãäéêèëíìîïóòôõöúùûüçñ]/g, function (ch) { return ACENTO[ch]; })
      .replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '');
  }
  function camposLivres(c) {
    var vistos = {}, out = [];
    arr(c && c.campos).forEach(function (f) {
      if (!f || out.length >= 20) return;
      var nome = txt(f.nome).replace(/^#+/, '').replace(/\s+/g, ' ').trim().slice(0, 40), k = chaveCampo(nome);
      if (!k || vistos[k]) return; vistos[k] = 1;
      out.push({ nome: nome, valor: txt(f.valor).slice(0, 200) });
    });
    return out;
  }
  var RX_AUTO = /#([A-Za-z0-9_\u00C0-\u00FF]+)/g;
  function autotexto(s, mapa) {
    var t = txt(s); if (t.indexOf('#') < 0 || !mapa) return t;
    return t.replace(RX_AUTO, function (todo, nome) { var k = chaveCampo(nome); return Object.prototype.hasOwnProperty.call(mapa, k) ? txt(mapa[k]) : todo; });
  }
  function mapaCampos(c) { var m = {}; camposLivres(c).forEach(function (f) { m[chaveCampo(f.nome)] = f.valor; }); return m; }
  /* o que se digita no campo único das Propriedades: "ART = 1234; Lote = 12" (ponto e vírgula ou linha entre campos) */
  function lerCamposTexto(s) {
    return camposLivres({ campos: txt(s).split(/[;\n]+/).map(function (p) {
      var i = p.search(/[=:]/); if (i < 0) return null;
      return { nome: p.slice(0, i), valor: p.slice(i + 1).trim() };
    }) });
  }
  function camposTexto(c) { return camposLivres(c).map(function (f) { return f.nome + ' = ' + f.valor; }).join('; '); }
  /* o carimbo do CONJUNTO com o autotexto aplicado (o carimbo simples na tela e no DXF lê daqui) */
  var CAMPOS_AUTO = ['obra', 'proprietario', 'contratante', 'local', 'codigo', 'data', 'projeto'];
  function carimboResolvido(pr) {
    var c = (pr && pr.carimbo) || {}, m = mapaCampos(c), base = {}, out = {}, k;
    CAMPOS_AUTO.forEach(function (f) { base[f] = autotexto(c[f], m); });
    for (k in base) if (!Object.prototype.hasOwnProperty.call(m, k)) m[k] = base[k];
    for (k in c) if (Object.prototype.hasOwnProperty.call(c, k)) out[k] = c[k];
    CAMPOS_AUTO.forEach(function (f) { if (c[f] != null) out[f] = autotexto(c[f], m); });
    return out;
  }
  function dadosCarimbo(pr, folha, projeto, empresa) {
    pr = pr || {}; folha = folha || {};
    var c = pr.carimbo || {}, E = empresa || {}, pm = mapaParametros(pr, folha, projeto);
    var titulo = c.titulo || E.titulo || '', resp = c.responsavel || E.responsavel || '', reg = c.registro || fmtRegistro(E.crea, titulo);
    var empresaNome = c.empresa || E.nome || '';
    var rt = resp ? juntar([tituloCurto(titulo), resp], ' ') + (reg ? ' — ' + reg : '') : reg;
    /* revisões: as do PROJETO marcadas na folha (as 3 últimas, a mais antiga em cima); a última é a ATUAL e
       leva EXEC/VER/APROV dos parâmetros da folha. Sem revisão: a linha "00 EMISSÃO INICIAL" do gabarito */
    var revP = revisoesNaFolha(folha, projeto), linhas;
    function atual(r) { return { rev: r.rev, desc: r.desc, data: r.data, exec: pm.SHEET_DRAWN_BY || r.exec || '', ver: pm.SHEET_CHECKED_BY || '', aprov: pm.SHEET_APPROVED_BY || '', atual: true }; }
    if (revP.length) linhas = revP.slice(-3).map(function (r) { return { rev: r.numero, desc: r.descricao, data: r.data, exec: r.emitidoPor, ver: '', aprov: '' }; });
    else if (arr(c.revisoes).length) linhas = arr(c.revisoes).slice(-3).map(function (r) { return { rev: txt(r[0]), desc: txt(r[1]), data: txt(r[2]), exec: '', ver: '', aprov: '' }; });
    else linhas = [{ rev: '00', desc: 'EMISSÃO INICIAL', data: pm.SHEET_ISSUE_DATE || '', exec: '', ver: '', aprov: '' }];
    linhas[linhas.length - 1] = atual(linhas[linhas.length - 1]);
    var r0 = {
      empresa: empresaNome, cnpj: c.cnpj || E.cnpj || '', titulo: titulo, responsavel: resp, registro: reg, rt: rt,
      endereco: c.endereco || juntar([E.endereco, E.cidade], ' — '),
      contato: c.contato || juntar([E.email, E.telefone], '   |   ') || txt(E.contato),
      aviso: 'AS INFORMAÇÕES DESTE DOCUMENTO SÃO PROPRIEDADE ' + (empresaNome ? 'DA ' + empresaNome.toUpperCase() : 'DO AUTOR DO PROJETO') +
             ' E DO CONTRATANTE; É PROIBIDA A UTILIZAÇÃO FORA DA FINALIDADE DESTA OBRA.',
      obra: c.obra, proprietario: c.proprietario, contratante: c.contratante || c.proprietario || '', local: c.local,
      conteudo: pm.SHEET_NAME, data: pm.SHEET_ISSUE_DATE, escala: pm.SHEET_SCALE, codigo: pm.SHEET_NUMBER,
      folha: dois(folha.n || 1) + '/' + dois(arr(pr.folhas).length || 1), revisoes: linhas
    };
    return aplicarAutotexto(r0, c);
  }
  /* CAMPOS AUTOMÁTICOS do texto livre da folha: #obra, #folha, #escala, #data, #revisao… e os campos da pessoa */
  var CAMPOS_TEXTO = [['obra', 'Obra'], ['proprietario', 'Proprietário'], ['contratante', 'Contratante'], ['local', 'Local'], ['conteudo', 'Nome da folha'], ['numero', 'Número da folha'],
    ['folha', 'Folha (n/total)'], ['escala', 'Escala'], ['data', 'Data'], ['revisao', 'Revisão atual'], ['empresa', 'Empresa'], ['responsavel', 'Responsável técnico'], ['registro', 'Registro']];
  function camposDoTexto(pr, folha, projeto, empresa) {
    var d = dadosCarimbo(pr, folha, projeto, empresa), m = {}, c = (pr && pr.carimbo) || {}, livres = mapaCampos(c), k;
    CAMPOS_TEXTO.forEach(function (q) { var v = q[0] === 'numero' ? d.codigo : q[0] === 'revisao' ? (d.revisoes.length ? d.revisoes[d.revisoes.length - 1].rev : '') : d[q[0]]; m[q[0]] = txt(v); });
    m.codigo = m.numero; m.nome_da_folha = m.conteudo;
    for (k in livres) if (Object.prototype.hasOwnProperty.call(livres, k)) m[k] = livres[k];
    return m;
  }
  /* #campo nos textos do carimbo RA: primeiro os campos do usuário, depois os do próprio carimbo (já resolvidos) */
  function aplicarAutotexto(d, c) {
    var m = mapaCampos(c), base = {}, k, CAMPOS_D = ['obra', 'proprietario', 'contratante', 'local', 'conteudo', 'codigo', 'data'];
    CAMPOS_D.concat(['escala', 'folha', 'empresa', 'responsavel', 'registro']).forEach(function (f) { base[f] = autotexto(d[f], m); });
    base.numero = base.codigo; base.nome_da_folha = base.conteudo;
    for (k in base) if (!Object.prototype.hasOwnProperty.call(m, k)) m[k] = base[k];
    CAMPOS_D.forEach(function (f) { if (d[f] != null) d[f] = autotexto(d[f], m); });
    d.revisoes = arr(d.revisoes).map(function (r) { if (r && r.desc) r.desc = autotexto(r.desc, m); return r; });
    d.campos = camposLivres(c);
    return d;
  }

  /* -------------------------------------------- carimbo RA: o desenho
   * As primitivas do carimbo em mm DO PAPEL, relativas ao canto superior
   * esquerdo do carimbo (y para baixo), já no fator do formato. A tela/PDF
   * (js/pranchaui.js, SVG) e o DXF (js/bimdxf.js) desenham DAQUI — o mesmo
   * carimbo nos dois. Texto: `h` = altura da maiúscula (a altura do TEXT do
   * CAD); `al` E/C; y = linha de base; texto comprido encolhe para caber na
   * célula (`cabe`), nunca é cortado.
   * opts.logos = quantos logos há (0 = os dados da empresa ocupam a faixa). */
  var CAMADAS_CARIMBO_RA = {   /* as layers do gabarito: [cor ACI, pena em mm] */
    'RA-CARIMBO-MOLDURA': [7, 0.50], 'RA-CARIMBO-LINHA': [8, 0.18], 'RA-CARIMBO-TEXTO': [7, 0.18],
    'RA-CARIMBO-ROTULO': [8, 0.13], 'RA-CARIMBO-LOGO': [5, 0], 'RA-CARIMBO-DESTAQUE': [5, 0.35]
  };
  var ALT_MAIUSCULA = 0.716;   /* Arial: altura da maiúscula / corpo — texto do CAD (maiúscula) → corpo do SVG */
  var LOGO_RA = { x: 4, y: 65, w: 30.58, h: 25 };   /* a caixa do logo no gabarito (o logo vetorizado mede 30,58 × 25) */
  /* LARGURA DO TEXTO EM ARIAL (a letra do carimbo na tela, no PDF e no DXF — estilo RA-ARIAL): avanço de
     cada caractere em milésimos do corpo (Arial; negrito +8 %; acento = a letra sem acento; o que não está
     na tabela vale 0,6 do corpo, a conta antiga). Até 14/10/2026 a conta era 0,6 do corpo para TODA letra:
     em texto todo em maiúsculas (o aviso de propriedade, nome de empresa) ela erra para menos, e um nome de
     empresa comprido faria o aviso passar da caixa do carimbo sem encolher. h = altura da MAIÚSCULA. */
  var ARIAL = (function () {
    /* ASCII 32..126, na ordem */
    var w = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
      1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
      333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
    var t = {};
    for (var i = 0; i < w.length; i++) t[String.fromCharCode(32 + i)] = w[i];
    t['º'] = 365; t['ª'] = 370; t['°'] = 400; t['×'] = 584; t['²'] = 333; t['³'] = 333; t['—'] = 1000; t['–'] = 556; t['·'] = 278; t['≥'] = 549; t['≤'] = 549; t['Ø'] = 778; t['ø'] = 611; t['φ'] = 600;
    return t;
  })();
  var SEM_ACENTO = { 'Á': 'A', 'À': 'A', 'Â': 'A', 'Ã': 'A', 'Ä': 'A', 'É': 'E', 'È': 'E', 'Ê': 'E', 'Ë': 'E', 'Í': 'I', 'Ì': 'I', 'Î': 'I', 'Ï': 'I', 'Ó': 'O', 'Ò': 'O', 'Ô': 'O', 'Õ': 'O', 'Ö': 'O',
    'Ú': 'U', 'Ù': 'U', 'Û': 'U', 'Ü': 'U', 'Ç': 'C', 'Ñ': 'N', 'á': 'a', 'à': 'a', 'â': 'a', 'ã': 'a', 'ä': 'a', 'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e', 'í': 'i', 'ì': 'i', 'î': 'i', 'ï': 'i',
    'ó': 'o', 'ò': 'o', 'ô': 'o', 'õ': 'o', 'ö': 'o', 'ú': 'u', 'ù': 'u', 'û': 'u', 'ü': 'u', 'ç': 'c', 'ñ': 'n' };
  function largTexto(s, h, negrito) {
    s = txt(s); var w = 0;
    for (var i = 0; i < s.length; i++) { var c = s.charAt(i), v = ARIAL[SEM_ACENTO[c] || c]; w += v != null ? v : 600; }
    return w / 1000 * (h / ALT_MAIUSCULA) * (negrito ? 1.08 : 1);
  }
  function cabe(s, h, wmax, negrito) { var w = largTexto(s, h, negrito); return (wmax > 0 && w > wmax) ? Math.max(0.5, Math.floor(h * wmax / w * 100) / 100) : h; }
  function nomeDoRt(pr, empresa) { var c = (pr && pr.carimbo) || {}, E = empresa || {}; return juntar([tituloCurto(c.titulo || E.titulo), c.responsavel || E.responsavel], ' '); }
  function carimboRA(pr, folha, projeto, empresa, geo, opts) {
    opts = opts || {};
    var g = geo || geometriaDe(pr, folha), car = g.carimbo, k = car.k || car.w / CARIMBO_RA.w, H0 = CARIMBO_RA.h, W0 = CARIMBO_RA.w;
    var tc = g.modeloConta ? carimboConta() : null;
    if (tc) {
      var dc = dadosCarimbo(pr, folha, projeto, empresa), cc = (pr && pr.carimbo) || {};
      dc.pavimento = txt(cc.pavimento || (folha && folha.pavimento) || '');
      dc.projeto = txt(cc.projeto || (pr && pr.disciplina) || '');
      return QC().desenhar(tc, dc, car);
    }
    if (g.norma && FN()) {   /* norma nova: os carimbos de letra legível (o cheio; no A3 e no A4, o compacto, que não encolhe) */
      var cv = mapaCampos((pr && pr.carimbo) || {}), acha = function (l) { for (var q = 0; q < l.length; q++) if (cv[l[q]]) return cv[l[q]]; return ''; };
      return FN().carimbo({ compacto: g.compacto, d: dadosCarimbo(pr, folha, projeto, empresa), car: car, logos: opts.logos, cabe: cabe, largTexto: largTexto, qr: !!FN().qrDaFolha(g, empresa), nomeRt: nomeDoRt(pr, empresa),
        campos: { art: acha(['art', 'rrt', 'art_rrt', 'trt']), fase: acha(['fase', 'etapa']), disciplina: acha(['disciplina']) || txt(pr && pr.carimbo && pr.carimbo.projeto) } });
    }
    var d = dadosCarimbo(pr, folha, projeto, empresa), out = { x: car.x, y: car.y, w: car.w, h: car.h, k: k, retangulos: [], linhas: [], textos: [], logos: [], zonas: [], dados: d };
    function X(x) { return r2(x * k); }
    function Yt(y) { return r2((H0 - y) * k); }
    function ln(x1, y1, x2, y2, cam) { out.linhas.push({ x1: X(x1), y1: Yt(y1), x2: X(x2), y2: Yt(y2), camada: cam || 'RA-CARIMBO-LINHA' }); }
    function tx(s, x, y, h, o) {
      o = o || {}; s = txt(s);
      if (!s && !o.param) return;
      out.textos.push({ s: s, x: X(x), y: Yt(y), h: r2(cabe(s, h, o.wmax || 0, o.negrito) * k), al: o.al || 'E', camada: o.camada || 'RA-CARIMBO-TEXTO',
                        negrito: !!o.negrito, destaque: !!o.destaque, param: o.param || '', campo: o.campo || '' });
    }
    function rot(s, x, ytopo) { tx(s, x + 1, ytopo - 2.4, 1.6, { camada: 'RA-CARIMBO-ROTULO', campo: 'rotulo' }); }
    /* valor alinhado pelo MEIO (como o pos_dwg_ra.py escreve): linha de base = meio − h/2 */
    function val(s, x, ymeio, h, o) { o = o || {}; tx(s, x, ymeio - h / 2, h, o); }
    out.retangulos.push({ x: 0, y: 0, w: X(W0), h: X(H0), camada: 'RA-CARIMBO-MOLDURA' });
    /* faixa 1 (0–14): DATA | ESCALA | CÓDIGO DO DESENHO | FOLHA */
    [28, 56, 140].forEach(function (x) { ln(x, 0, x, 14); });
    ln(0, 14, W0, 14, 'RA-CARIMBO-MOLDURA');
    rot('DATA', 0, 14); rot('ESCALA', 28, 14); rot('CÓDIGO DO DESENHO', 56, 14); rot('FOLHA', 140, 14);
    val(d.data, 14, 5.5, 2.5, { al: 'C', wmax: 26, param: 'SHEET_ISSUE_DATE', campo: 'data' });
    val(d.escala, 42, 5.5, 2.5, { al: 'C', wmax: 26, param: 'SHEET_SCALE', campo: 'escala' });
    val(d.codigo, 98, 5.5, 2.5, { al: 'C', wmax: 80, param: 'SHEET_NUMBER', campo: 'codigo' });
    val(d.folha, 160, 5.0, 4.5, { al: 'C', wmax: 38, campo: 'folha' });
    /* faixa 2 (14–26): CONTEÚDO DA PRANCHA */
    ln(0, 26, W0, 26);
    rot('CONTEÚDO DA PRANCHA', 0, 26);
    val(d.conteudo, 90, 18.5, 3.0, { al: 'C', wmax: 174, param: 'SHEET_NAME', campo: 'conteudo' });
    /* faixa 3 (26–47): OBRA / PROPRIETÁRIO / LOCAL */
    ln(0, 33, W0, 33); ln(0, 40, W0, 40); ln(0, 47, W0, 47, 'RA-CARIMBO-MOLDURA');
    rot('LOCAL', 0, 33); rot('PROPRIETÁRIO', 0, 40); rot('OBRA', 0, 47);
    val(d.obra, 3, 42.2, 1.9, { wmax: 174, campo: 'obra' });
    val(d.proprietario, 3, 35.2, 1.9, { wmax: 174, campo: 'proprietario' });
    val(d.local, 3, 28.2, 1.9, { wmax: 174, campo: 'local' });
    /* faixa 4 (47–63): assinaturas — responsável técnico | contratante */
    ln(90, 47, 90, 63); ln(0, 63, W0, 63);
    rot('RESPONSÁVEL TÉCNICO', 0, 63); rot('CONTRATANTE / PROPRIETÁRIO', 90, 63);
    ln(8, 52.5, 82, 52.5, 'RA-CARIMBO-ROTULO'); ln(98, 52.5, 172, 52.5, 'RA-CARIMBO-ROTULO');
    tx(d.rt, 45, 49.2, 1.9, { al: 'C', wmax: 86, campo: 'rt' });
    val(d.contratante, 135, 49.2, 1.4, { al: 'C', wmax: 86, campo: 'contratante' });
    /* faixa 5 (63–92): logo(s) + dados da empresa */
    ln(0, 92, W0, 92);
    var nl = Math.max(0, Math.min(3, Math.round(num(opts.logos, 0)))), xi = 4;
    for (var i = 0; i < nl; i++) out.logos.push({ x: X(LOGO_RA.x + i * (LOGO_RA.w + 3)), y: Yt(LOGO_RA.y + LOGO_RA.h), w: X(LOGO_RA.w), h: X(LOGO_RA.h) });
    if (nl) { xi = LOGO_RA.x + nl * LOGO_RA.w + (nl - 1) * 3 + 5; ln(xi - 2.5, 66, xi - 2.5, 89, 'RA-CARIMBO-DESTAQUE'); }
    var wd = W0 - xi - 2;
    tx(d.empresa ? d.empresa.toUpperCase() : '', xi, 83.3, 4.0, { camada: 'RA-CARIMBO-DESTAQUE', negrito: true, destaque: true, wmax: wd, campo: 'empresa' });
    tx(d.cnpj ? 'CNPJ ' + d.cnpj : '', xi, 78.2, 2.2, { wmax: wd, campo: 'cnpj' });
    tx(d.endereco, xi, 74.6, 2.0, { wmax: wd, campo: 'endereco' });
    tx(d.contato, xi, 71.0, 2.0, { wmax: wd, campo: 'contato' });
    /* faixa 6 (92–96): aviso de propriedade */
    ln(0, 96, W0, 96);
    tx(d.aviso, 90, 93.4, 1.45, { al: 'C', camada: 'RA-CARIMBO-ROTULO', wmax: 176, campo: 'aviso' });
    /* faixa 7 (96–115): revisões — cabeçalho + 3 linhas */
    [100.5, 105.25, 110].forEach(function (y) { ln(0, y, W0, y); });
    var COLS = [[0, 'REV'], [10, 'DESCRIÇÃO'], [122, 'DATA'], [141, 'EXEC'], [154, 'VER'], [167, 'APROV']], lim = COLS.map(function (q) { return q[0]; }).concat([W0]);
    COLS.slice(1).forEach(function (q) { ln(q[0], 96, q[0], 115); });
    /* zonas de clique (só o editor da folha usa; PDF e DXF não desenham): o campo inteiro, mesmo vazio */
    function zona(campo, x0, y0, x1, y1) { out.zonas.push({ campo: campo, x: X(x0), y: Yt(y1), w: X(x1 - x0), h: X(y1 - y0) }); }
    zona('data', 0, 0, 28, 11.5); zona('codigo', 56, 0, 140, 11.5); zona('conteudo', 0, 14, W0, 23.5);
    zona('local', 0, 26, W0, 30.8); zona('proprietario', 0, 33, W0, 37.8); zona('obra', 0, 40, W0, 44.8); zona('contratante', 90, 47, W0, 52.4);
    COLS.forEach(function (q, j) { tx(q[1], (q[0] + lim[j + 1]) / 2, 111.6, 1.8, { al: 'C', camada: 'RA-CARIMBO-ROTULO', negrito: true, campo: 'rotulo' }); });
    [106.6, 101.85, 97.1].forEach(function (y, j) {
      var r = d.revisoes[j]; if (!r) return;
      var p = r.atual ? function (bip) { return bip; } : function () { return ''; };
      tx(r.rev, 5, y, 1.9, { al: 'C', wmax: 9, campo: 'rev' });
      tx(r.desc, 12, y, 1.9, { wmax: 108, campo: 'rev-desc' });
      tx(r.data, 131.5, y, 1.9, { al: 'C', wmax: 17, campo: 'rev-data' });
      tx(r.exec, 147.5, y, 1.9, { al: 'C', wmax: 12, param: p('SHEET_DRAWN_BY'), campo: 'rev-exec' });
      tx(r.ver, 160.5, y, 1.9, { al: 'C', wmax: 12, param: p('SHEET_CHECKED_BY'), campo: 'rev-ver' });
      tx(r.aprov, 173.5, y, 1.9, { al: 'C', wmax: 12, param: p('SHEET_APPROVED_BY'), campo: 'rev-aprov' });
    });
    return out;
  }

  /* -------------------------------------------- viewport na folha */
  function proximoNumeroDetalhe(folha) {
    var usados = {}; arr(folha && folha.blocos).forEach(function (b) { if (b && b.tipo === 'viewport' && b.numeroDetalhe) usados[b.numeroDetalhe] = 1; });
    for (var i = 1; i < 1000; i++) if (!usados[String(i)]) return String(i);
    return '';
  }
  /* uma vista só pode estar numa folha (uma planta ou corte entra em uma folha só) */
  function vistaEmFolha(pranchas, vistaId) {
    var achou = null;
    arr(pranchas).forEach(function (pr) { arr(pr && pr.folhas).forEach(function (f) { arr(f && f.blocos).forEach(function (b) {
      if (!achou && b && b.tipo === 'viewport' && b.vistaId === vistaId) achou = { prancha: pr, folha: f, bloco: b };
    }); }); });
    return achou;
  }
  /* ---------------------------------------- edição manual da folha (14/11/2026)
   * Puras: recebem o bloco e devolvem um bloco NOVO. `caixa` = a caixa do desenho da vista (m). */
  var ESCALAS_VISTA = [1, 2, 5, 10, 20, 25, 50, 75, 100, 125, 200, 250, 500, 1000];
  function vbDe(b, caixa) { return b.recorte ? { x: b.recorte.x0, y: b.recorte.y0, w: b.recorte.x1 - b.recorte.x0, h: b.recorte.y1 - b.recorte.y0 } : { x: num(caixa && caixa.x, 0), y: num(caixa && caixa.y, 0), w: num(caixa && caixa.w, 1), h: num(caixa && caixa.h, 1) }; }
  /* troca a escala de UMA cópia: o quadro muda de tamanho em volta do mesmo centro; o recorte (em metros) fica */
  function escalaViewport(b, caixa, escala) {
    var e = Math.round(num(escala, 0)); if (!(e >= 1 && e <= 5000)) return null;
    var n = JSON.parse(JSON.stringify(b)), t = tamanhoViewportGirado(caixa || { w: 1, h: 1 }, e, b.recorte, b.rot), cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    n.escala = e; n.escalaPropria = true; n.w = t.w; n.h = t.h; n.x = Math.round((cx - t.w / 2) * 10) / 10; n.y = Math.round((cy - t.h / 2) * 10) / 10;
    return n;
  }
  /* TROCAR A VISTA de uma cópia que já está na folha: fica o lugar (o centro do quadro), o número do detalhe, o giro e o alfinete.
     ⚠ o que era da vista VELHA sai: o recorte está nas coordenadas dela (mostraria um pedaço sem sentido da nova), a escala própria foi escolhida
     para o tamanho dela, e o título e os filtros da folha gerada (semInst, convencao) também. o = { vistaId, nome, escala, propria, caixa (m), area (mm) } */
  function trocarVistaViewport(folha, ix, o) {
    var b = folha && arr(folha.blocos)[ix];
    if (!b || b.tipo !== 'viewport' || !o || !o.vistaId) return null;
    var e = Math.max(1, Math.round(num(o.escala, 50))), t = tamanhoViewportGirado(o.caixa || { w: 1, h: 1 }, e, null, b.rot);
    var x = b.x + b.w / 2 - t.w / 2, y = b.y + b.h / 2 - t.h / 2, a = o.area;
    /* a vista nova maior que a velha não pode cair em cima do carimbo: entra na área de desenho, título incluído */
    if (a) { x = Math.max(a.x, Math.min(x, a.x + a.w - t.w)); y = Math.max(a.y, Math.min(y, a.y + a.h - t.h - TITULO_VISTA_H)); }
    var n = JSON.parse(JSON.stringify(b));
    delete n.recorte; delete n.escalaPropria; delete n.semInst; delete n.convencao;
    n.vistaId = String(o.vistaId); n.tituloVista = String(o.nome || ''); n.escala = e; if (o.propria) n.escalaPropria = true;
    n.w = t.w; n.h = t.h; n.x = Math.round(x * 10) / 10; n.y = Math.round(y * 10) / 10;
    var nova = JSON.parse(JSON.stringify(folha)); nova.blocos[ix] = bloco(n);
    return { ok: true, folha: nova, bloco: nova.blocos[ix] };
  }
  /* "vista ativada": arrastar o desenho DENTRO do quadro (dx, dy em mm de papel) desloca o recorte; o quadro fica parado */
  function deslocarRecorte(b, caixa, dxMm, dyMm) {
    var n = JSON.parse(JSON.stringify(b)), v = vbDe(b, caixa), k = (+b.escala || 50) / 1000;
    var dd = desfazerGiro(b.rot || 0, num(dxMm, 0), num(dyMm, 0));
    var mx = -dd[0] * k, my = -dd[1] * k;
    n.recorte = { x0: v.x + mx, y0: v.y + my, x1: v.x + v.w + mx, y1: v.y + v.h + my };
    return n;
  }
  /* puxar o canto do quadro: o quadro (mm) cresce/encolhe e o recorte acompanha na escala da cópia */
  function redimensionarViewport(b, caixa, wMm, hMm) {
    var n = JSON.parse(JSON.stringify(b)), v = vbDe(b, caixa), k = (+b.escala || 50) / 1000;
    var w = Math.max(10, num(wMm, b.w)), h = Math.max(10, num(hMm, b.h));
    n.w = Math.round(w * 10) / 10; n.h = Math.round(h * 10) / 10;
    var uw = rotImpar(b) ? n.h : n.w, uh = rotImpar(b) ? n.w : n.h;   /* o recorte é do DESENHO (sem giro): lado de cada eixo */
    n.recorte = { x0: v.x, y0: v.y, x1: v.x + uw * k, y1: v.y + uh * k };
    return n;
  }
  /* texto livre: o quadro do texto pelo conteúdo (a letra em mm; Arial ≈ 0,62 da altura por caractere) */
  function blocoTexto(linhas, x, y, alt) {
    var L = arr(linhas).map(txt), a = Math.max(1, Math.min(20, num(alt, 2.5))), maior = 1;
    L.forEach(function (l) { maior = Math.max(maior, l.length); });
    return bloco({ tipo: 'texto', x: x, y: y, w: Math.max(8, maior * a * 0.62 + 2), h: Math.max(a * 1.6, L.length * a * 1.35 + 1), linhas: L, alt: a });
  }
  /* o campo do carimbo RA que se edita clicando nele: onde mora o valor */
  var CAMPOS_CARIMBO_FOLHA = { data: 'dataEmissao', codigo: 'numero', conteudo: 'conteudo' };
  var CAMPOS_CARIMBO_CONJ = { obra: 1, proprietario: 1, local: 1, contratante: 1 };

  function ajustarEixo(v, espaco, origem) { if (!(espaco > 0)) return v; return origem + Math.round((v - origem) / espaco) * espaco; }
  /* linhas do eixo guia (só na tela, não imprime) dentro da área de desenho */
  function eixoGuiaLinhas(folha, geo) {
    if (!folha || !folha.eixoGuia) return { xs: [], ys: [] };
    var a = geo.area, e = folha.eixoGuia.espaco, xs = [], ys = [], v;
    for (v = a.x; v <= a.x + a.w + 1e-6; v += e) xs.push(Math.round(v * 100) / 100);
    for (v = a.y; v <= a.y + a.h + 1e-6; v += e) ys.push(Math.round(v * 100) / 100);
    return { xs: xs, ys: ys };
  }
  /* tamanho do quadro no papel: a caixa do desenho (m) × 1000 / escala */
  function tamanhoViewport(caixaM, escala, recorte) {
    var w = recorte ? recorte.x1 - recorte.x0 : caixaM.w, h = recorte ? recorte.y1 - recorte.y0 : caixaM.h;
    return { w: Math.max(5, w * 1000 / escala), h: Math.max(5, h * 1000 / escala) };
  }
  /* B5: vista girada de lado troca largura e altura do quadro */
  function tamanhoViewportGirado(caixaM, escala, recorte, rot) { var t = tamanhoViewport(caixaM, escala, recorte); return rot === 90 || rot === 270 ? { w: t.h, h: t.w } : t; }
  /* B5: o giro do quadro. `rot` guarda 0/90/180/270 (horário); w/h do bloco são os do PAPEL (já trocados quando de lado). */
  function rotImpar(b) { return b && (b.rot === 90 || b.rot === 270); }
  /* gira a cópia (delta = +90 horário, -90 anti-horário): o quadro troca largura/altura em volta do MESMO centro */
  function girarViewport(b, delta) {
    var n = JSON.parse(JSON.stringify(b)), d = Math.round(num(delta, 90) / 90) * 90, r = (((n.rot || 0) + d) % 360 + 360) % 360, cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    if (Math.abs(d / 90) % 2 === 1) { n.w = b.h; n.h = b.w; }
    if (r) n.rot = r; else delete n.rot;
    n.x = Math.round((cx - n.w / 2) * 10) / 10; n.y = Math.round((cy - n.h / 2) * 10) / 10;
    return n;
  }
  /* centraliza o quadro (com o título embaixo, se tiver) na área de desenho da folha */
  function centralizarBloco(b, geo) {
    var a = geo.area, n = JSON.parse(JSON.stringify(b)), hh = n.h + (n.tipo === 'viewport' && n.mostrarTitulo !== false ? TITULO_VISTA_H : 0);
    n.x = Math.round((a.x + (a.w - n.w) / 2) * 10) / 10; n.y = Math.round((a.y + (a.h - hh) / 2) * 10) / 10;
    return n;
  }
  /* vetor do PAPEL (dx, dy) → vetor do DESENHO (u, v), desfazendo o giro (para arrastar o recorte numa vista girada) */
  function desfazerGiro(rot, dx, dy) { return rot === 90 ? [dy, -dx] : rot === 180 ? [-dx, -dy] : rot === 270 ? [-dy, dx] : [dx, dy]; }
  /* coloca a vista na folha. o = { vistaId, nome, escala, caixa:{w,h} (m), cx, cy (mm,
     o CENTRO onde soltou; sem eles, o centro da área) }. Devolve { ok, folha (nova),
     bloco, aviso } — a folha recebida não é alterada. */
  function colocarViewport(pr, folha, o, pranchas) {
    pr = normalizar(pr);
    var g = geometriaDe(pr, folha), a = g.area;
    if (!o || !o.vistaId) return { ok: false, erro: 'Vista sem identificação.' };
    /* `repetir` (a folha montada à mão, 14/11/2026): a MESMA vista entra mais de uma vez — cada cópia com escala e
       recorte próprios. O Gerar pranchas continua com uma vista por folha (não passa `repetir`) */
    var ja = o.repetir ? null : vistaEmFolha(pranchas || [pr], o.vistaId);
    if (ja) return { ok: false, erro: 'A vista "' + (o.nome || o.vistaId) + '" já está na folha ' + numeroFolha(ja.prancha, ja.folha) + ' (uma vista entra em uma folha só). Duplique a vista para usar em outra folha.' };
    var esc = Math.max(1, Math.round(num(o.escala, 50))), t = tamanhoViewport(o.caixa || { w: 1, h: 1 }, esc, null);
    var cx = isFinite(+o.cx) ? +o.cx : a.x + a.w / 2, cy = isFinite(+o.cy) ? +o.cy : a.y + (a.h - TITULO_VISTA_H) / 2;
    var x = cx - t.w / 2, y = cy - t.h / 2;
    if (folha.eixoGuia) { x = ajustarEixo(x, folha.eixoGuia.espaco, a.x); y = ajustarEixo(y, folha.eixoGuia.espaco, a.y); }
    var aviso = '';
    if (t.w > a.w || t.h + TITULO_VISTA_H > a.h) aviso = 'A vista em 1:' + esc + ' (' + Math.round(t.w) + ' × ' + Math.round(t.h) + ' mm) não cabe na área de desenho desta folha. Troque a escala da vista ou use uma folha maior.';
    x = Math.max(a.x, Math.min(x, a.x + a.w - t.w)); y = Math.max(a.y, Math.min(y, a.y + a.h - t.h - TITULO_VISTA_H));
    var b = bloco({ tipo: 'viewport', vistaId: o.vistaId, x: x, y: y, w: t.w, h: t.h, escala: esc, numeroDetalhe: proximoNumeroDetalhe(folha), tituloVista: o.nome || '' });
    var nova = JSON.parse(JSON.stringify(folha)); nova.blocos = arr(nova.blocos).concat([b]);
    return { ok: true, folha: nova, bloco: b, aviso: aviso };
  }

  /* =====================================================================
   * GERAR PRANCHAS — o jogo do modelo num clique (motor)
   *
   * Uma folha por planta (de cada nível, por disciplina); os cortes e as
   * elevações de cada disciplina juntos, em quantas folhas precisar. Cada
   * vista na escala do Padrão RA (planta e corte 1:50) — ou na maior que
   * couber no formato —, centralizada na área de desenho (nunca sobre o
   * carimbo), com o título de vista; folhas numeradas em sequência
   * (código-nn) e com nome automático.
   *
   * IDEMPOTENTE: a folha gerada leva `auto` (a chave do grupo); gerar de novo
   * ATUALIZA as mesmas folhas (mesmo id, mesmos parâmetros — desenhado por,
   * revisões…), não duplica. Folha feita à mão não é tocada, e a vista que já
   * está numa folha feita à mão fica fora (uma vista entra numa folha só).
   *
   * o = { formato, orientacao, base (o registro "Folhas do projeto" ou null),
   *       modelo ('RA' força o modelo de carimbo), carimbo (o de um registro novo),
   *       vistas: [{ id, nome, tipo: 'planta'|'corte'|'elevacao', disciplina,
   *                  ordem (plantas: a ordem do nível), caixa: { w, h } (m),
   *                  escala (a do padrão), fixa (escala travada) }],
   *       outras: as outras pranchas da obra, folga (0–1: parte da área que a
   *       escala pode ocupar; a tela usa < 1 na 1ª passada) }
   * → { ok, prancha, escalas: { vistaId: N }, criadas, atualizadas, puladas: [{ id, nome, motivo }], conferir }
   * ===================================================================== */
  var ESCALAS_FOLHA = [20, 25, 50, 75, 100, 125, 200, 500];
  var ORDEM_DISC = ['arquitetura', 'estrutural', 'hidraulica', 'eletrica', 'mecanica', 'coordenacao'];
  var NOME_DISC = { arquitetura: '', estrutural: 'Estrutural', hidraulica: 'Hidráulica', eletrica: 'Elétrica', mecanica: 'Mecânica', coordenacao: 'Coordenação' };
  var ORDEM_TIPO = { planta: 0, corte: 1, elevacao: 2 };
  var ESPACO_VISTAS = 15;   /* Padrão RA: respiro mínimo de 15 mm entre desenhos */
  function idDe(chave, usados) {
    var h = 5381, s = String(chave);
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    var id = 'g' + h.toString(36), n = 2;
    while (usados[id]) id = 'g' + h.toString(36) + '-' + (n++);
    usados[id] = 1;
    return id;
  }
  /* a menor escala (maior desenho) a partir da do padrão que cabe na área */
  function escolherEscala(caixa, base, fixa, area, folga) {
    var lista = fixa ? [base] : [base].concat(ESCALAS_FOLHA.filter(function (e) { return e > base; }));
    for (var i = 0; i < lista.length; i++) {
      var t = tamanhoViewport(caixa, lista[i], null);
      if (t.w <= area.w * folga + 1e-6 && t.h + TITULO_VISTA_H <= area.h * folga + 1e-6) return lista[i];
    }
    return 0;
  }
  /* prateleiras: itens [{ w, hT (com o título) }] → folhas [{ linhas: [{ itens, w, h }], h }] */
  function empacotar(itens, area) {
    var folhas = [], fl = { linhas: [], h: 0 }, ln = null;
    function gap() { return fl.linhas.length ? ESPACO_VISTAS : 0; }
    function fechaLinha() { if (ln && ln.itens.length) { fl.h += gap() + ln.h; fl.linhas.push(ln); } ln = null; }
    itens.forEach(function (it) {
      if (ln && (ln.w + ESPACO_VISTAS + it.w > area.w || fl.h + gap() + Math.max(ln.h, it.hT) > area.h)) fechaLinha();
      if (!ln) {
        if (fl.linhas.length && fl.h + ESPACO_VISTAS + it.hT > area.h) { folhas.push(fl); fl = { linhas: [], h: 0 }; }
        ln = { itens: [], w: 0, h: 0 };
      }
      ln.w += (ln.itens.length ? ESPACO_VISTAS : 0) + it.w; ln.h = Math.max(ln.h, it.hT); ln.itens.push(it);
    });
    fechaLinha();
    if (fl.linhas.length) folhas.push(fl);
    /* centraliza o conjunto na área (cada linha centrada na largura) */
    return folhas.map(function (f) {
      var pos = [], y = area.y + (area.h - f.h) / 2;
      f.linhas.forEach(function (l, i) {
        if (i) y += ESPACO_VISTAS;
        var x = area.x + (area.w - l.w) / 2;
        l.itens.forEach(function (it) { pos.push({ it: it, x: x, y: y }); x += it.w + ESPACO_VISTAS; });
        y += l.h;
      });
      return pos;
    });
  }
  function gerarJogo(o) {
    o = o || {};
    var formato = formatoValido(o.formato) ? o.formato : 'A1', orient = o.orientacao === 'retrato' ? 'retrato' : 'paisagem';
    var folga = Math.max(0.3, Math.min(1, num(o.folga, 1)));
    var base = normalizar(o.base || { nome: 'Folhas do projeto', origem: 'folhas', carimbo: o.carimbo || { modelo: 'RA' }, folhas: [] });
    if (!o.base) base.origem = 'folhas';
    if (o.modelo === 'RA' || o.modelo === 'simples') base.carimbo.modelo = o.modelo;
    base.formato = formato; base.orientacao = orient;
    var g = geometriaDe(base), a = g.area, res = { ok: true, prancha: null, escalas: {}, criadas: 0, atualizadas: 0, puladas: [] };
    /* vistas que já estão numa folha feita à mão (desta prancha ou de outra) */
    var mao = {};
    arr(o.outras).forEach(function (p0) {
      var p = normalizar(p0); if (base.id && p.id === base.id) return;
      p.folhas.forEach(function (f) { f.blocos.forEach(function (b) { if (b.tipo === 'viewport') mao[b.vistaId] = numeroFolha(p, f); }); });
    });
    base.folhas.forEach(function (f) { if (!f.auto) f.blocos.forEach(function (b) { if (b.tipo === 'viewport') mao[b.vistaId] = numeroFolha(base, f); }); });
    function ordDisc(d) { var i = ORDEM_DISC.indexOf(d || 'arquitetura'); return i < 0 ? 99 : i; }
    var vs = arr(o.vistas).filter(function (v) { return v && ORDEM_TIPO[v.tipo] != null; }).slice().sort(function (x, y) {
      return (ordDisc(x.disciplina) - ordDisc(y.disciplina)) || (ORDEM_TIPO[x.tipo] - ORDEM_TIPO[y.tipo]) || (num(x.ordem, 0) - num(y.ordem, 0)) || natural(x.nome, y.nome);
    });
    var grupos = {}, ordemG = [];
    function grupo(chave, rotulo) { if (!grupos[chave]) { grupos[chave] = { chave: chave, rotulo: rotulo, itens: [] }; ordemG.push(chave); } return grupos[chave]; }
    vs.forEach(function (v) {
      var id = txt(v.id), nome = txt(v.nome) || id; if (!id) return;
      if (mao[id]) { res.puladas.push({ id: id, nome: nome, motivo: 'já está na folha ' + mao[id] + ' (uma vista entra numa folha só)' }); return; }
      var cx = v.caixa || {};
      if (!(+cx.w > 0 && +cx.h > 0)) { res.puladas.push({ id: id, nome: nome, motivo: 'sem desenho (abra o modelo da obra)' }); return; }
      var pad = Math.max(1, Math.round(num(v.escala, 50))), esc = escolherEscala({ w: +cx.w, h: +cx.h }, pad, !!v.fixa, a, folga);
      if (!esc) { res.puladas.push({ id: id, nome: nome, motivo: v.fixa ? 'em 1:' + pad + ' (escala travada pelo modelo de vista) não cabe no ' + formato : 'não cabe no ' + formato + ' nem em 1:' + ESCALAS_FOLHA[ESCALAS_FOLHA.length - 1] }); return; }
      res.escalas[id] = esc;
      var t = tamanhoViewport({ w: +cx.w, h: +cx.h }, esc, null), disc = ordDisc(v.disciplina) < 99 ? (v.disciplina || 'arquitetura') : 'arquitetura';
      var it = { v: v, id: id, nome: nome, esc: esc, w: t.w, h: t.h, hT: t.h + TITULO_VISTA_H };
      if (v.tipo === 'planta') grupo('v:' + id, nome).itens.push(it);
      else grupo('g:' + disc + ':' + v.tipo, (NOME_DISC[disc] ? NOME_DISC[disc] + ' — ' : '') + (v.tipo === 'elevacao' ? 'Elevações' : 'Cortes')).itens.push(it);
    });
    var porAuto = {}, usados = {};
    base.folhas.forEach(function (f) { usados[f.id] = 1; if (f.auto) porAuto[f.auto] = f; });
    var geradas = [], tocadas = {};
    ordemG.forEach(function (ch) {
      var gr = grupos[ch], partes = empacotar(gr.itens, a);
      partes.forEach(function (pos, i) {
        var chave = ch + (i ? ':' + (i + 1) : ''), ex = porAuto[chave];
        var f = ex ? JSON.parse(JSON.stringify(ex)) : { id: idDe(chave, usados), conteudo: gr.rotulo + (partes.length > 1 ? ' ' + (i + 1) + '/' + partes.length : ''), escala: 'indicada' };
        var antes = {}; arr(ex && ex.blocos).forEach(function (b) { if (b.tipo === 'viewport') antes[b.vistaId] = b; });
        f.auto = chave;
        f.blocos = pos.map(function (p, j) {
          var b0 = antes[p.it.id];
          return bloco({ tipo: 'viewport', vistaId: p.it.id, x: r2(p.x), y: r2(p.y), w: p.it.w, h: p.it.h, escala: p.it.esc,
                         numeroDetalhe: b0 && b0.numeroDetalhe ? b0.numeroDetalhe : String(j + 1), tituloVista: b0 && b0.tituloVista ? b0.tituloVista : p.it.nome,
                         mostrarTitulo: b0 ? b0.mostrarTitulo !== false : true });
        });
        if (ex) res.atualizadas++; else res.criadas++;
        tocadas[f.id] = 1; geradas.push(f);
      });
    });
    var todas = geradas.concat(base.folhas.filter(function (f) { return !tocadas[f.id]; }));
    todas.forEach(function (f, i) { f.n = i + 1; });
    base.folhas = todas;
    res.prancha = normalizar(base);
    res.conferir = conferir(res.prancha);
    return res;
  }

  /* ESCOLHA AUTOMÁTICA DO FORMATO (23/10/2026): o menor formato (A3 → A2 → A1 → A0) em que TODAS as vistas cabem numa escala
   * legível (a série padrão 1:50, 1:75, 1:100… até `escalaMax`, 1:100 por padrão). Nenhum cabe: o formato com menos vistas
   * de fora e, empatando, a menor escala — e o aviso diz que ficou apertado. Roteiro do defeito: o IFC do SketchUp media
   * 355 × 163 m (terreno) e tudo "não cabia no A1 nem em 1:500"; com a casa medida (js/pranchaviva.js caixaEdificacao) o
   * mesmo gerador, fixo em A1, já resolve — mas o prédio grande ou a escala travada pedem o formato maior, e a pessoa quer
   * saber qual foi escolhido e por quê.
   * o = o do gerarJogo (+ formatos:['A3','A2','A1','A0'], escalaMax:100) → { ok, formato, resultado (o do gerarJogo), tentativas, aviso } */
  function gerarJogoAuto(o) {
    o = o || {};
    var lista = arr(o.formatos).filter(function (f) { return FORMATOS[f]; });
    if (!lista.length) lista = ['A3', 'A2', 'A1', 'A0'];
    var legivel = Math.max(25, num(o.escalaMax, 100)), tent = [], escolhida = null;
    lista.forEach(function (f) {
      var o2 = {}; Object.keys(o).forEach(function (k) { o2[k] = o[k]; }); o2.formato = f;
      var r = gerarJogo(o2), maxEsc = 0, ids = Object.keys(r.escalas);
      ids.forEach(function (id) { if (r.escalas[id] > maxEsc) maxEsc = r.escalas[id]; });
      var t = { formato: f, puladas: r.puladas.length, escalaMax: maxEsc, vistas: ids.length, resultado: r };
      tent.push(t);
      if (!escolhida && !t.puladas && t.vistas && maxEsc <= legivel) escolhida = t;
    });
    var apertado = false;
    if (!escolhida) {
      apertado = true;
      escolhida = tent.slice().sort(function (a, b) { return (a.puladas - b.puladas) || (a.escalaMax - b.escalaMax) || (lista.indexOf(a.formato) - lista.indexOf(b.formato)); })[0];
    }
    var aviso = 'Formato ' + escolhida.formato + ' escolhido' + (escolhida.escalaMax ? ' (a vista mais apertada ficou em 1:' + escolhida.escalaMax + ')' : '') +
      (apertado ? (escolhida.puladas ? ': nem no maior formato tudo coube — ' + escolhida.puladas + ' vista(s) ficaram de fora' : ': coube só em escala menor que 1:' + legivel + ' — confira a legibilidade') : ': o menor onde tudo cabe em 1:' + legivel + ' ou melhor') + '.';
    return { ok: true, formato: escolhida.formato, resultado: escolhida.resultado, tentativas: tent.map(function (t) { return { formato: t.formato, puladas: t.puladas, escalaMax: t.escalaMax }; }), apertado: apertado, aviso: aviso };
  }

  /* -------------------------------------------- listas (tabelas) */
  function natural(a, b) { return String(a).localeCompare(String(b), 'pt-BR', { numeric: true }); }
  /* Lista de folhas (tabela da categoria Folhas): só as que "Aparecem na lista" */
  function listaFolhas(pranchas, projeto) {
    var linhas = [];
    arr(pranchas).forEach(function (p0) {
      var pr = normalizar(p0);
      pr.folhas.forEach(function (f) {
        if (f.apareceNaLista === false) return;
        var m = mapaParametros(pr, f, projeto);
        linhas.push([m.SHEET_NUMBER, m.SHEET_NAME, m.SHEET_CURRENT_REVISION, m.SHEET_ISSUE_DATE, m.SHEET_DRAWN_BY]);
      });
    });
    linhas.sort(function (a, b) { return natural(a[0], b[0]); });
    return { titulo: 'LISTA DE FOLHAS', cabecalho: ['Número da folha', 'Nome da folha', 'Revisão atual', 'Data de emissão da folha', 'Desenhadas por'], linhas: linhas };
  }
  /* Lista de vistas: vistas = [{ id, nome, tipo, escala }] */
  function listaVistas(vistas, pranchas) {
    var linhas = arr(vistas).map(function (v) {
      var em = vistaEmFolha(arr(pranchas).map(normalizar), v.id);
      return [txt(v.nome), txt(v.tipo), v.escala ? '1:' + v.escala : '', em ? numeroFolha(em.prancha, em.folha) : '', em ? (em.folha.conteudo || em.prancha.nome) : '', em ? em.bloco.numeroDetalhe : ''];
    });
    linhas.sort(function (a, b) { return natural(a[0], b[0]); });
    return { titulo: 'LISTA DE VISTAS', cabecalho: ['Nome da vista', 'Tipo', 'Escala', 'Número da folha', 'Nome da folha', 'Número de detalhe'], linhas: linhas };
  }
  /* Revisões/emissões do projeto, com as folhas onde cada uma aparece */
  function tabelaRevisoes(projeto, pranchas) {
    var revs = revisoesProjeto(projeto);
    var linhas = revs.map(function (r) {
      var fs = [];
      arr(pranchas).forEach(function (p0) { var pr = normalizar(p0); pr.folhas.forEach(function (f) { if (f.revisoes.indexOf(r.id) >= 0) fs.push(numeroFolha(pr, f)); }); });
      return [r.numero, r.data, r.descricao, r.emitidoPor, r.emitida ? 'Sim' : 'Não', fs.sort(natural).join(', ')];
    });
    return { titulo: 'REVISÕES DO PROJETO', cabecalho: ['Número', 'Data', 'Descrição', 'Emitido por', 'Emitida', 'Folhas'], linhas: linhas };
  }
  /* uma lista vira bloco 'tabela' da folha (5 mm por linha) */
  function blocoDeLista(tab, x, y, w) {
    return bloco({ tipo: 'tabela', x: x, y: y, w: w || 180, h: Math.max(10, (tab.linhas.length + 1) * 5), titulo: tab.titulo, cabecalho: tab.cabecalho, linhas: tab.linhas });
  }

  /* ------------------------------------------------ tabela da folha: larguras das colunas e a fonte que cabe
   * Uma regra só para a TELA (js/pranchaui.js) e o PDF (js/folhapdf.js): o que se vê é o que sai impresso.
   *   colunasTabela(b, wDisp, medir) → [mm] somando wDisp: as frações gravadas (b.colunas) ou, sem elas,
   *     o texto mais largo de cada coluna + folga, esticado/encolhido na proporção.
   *   fonteQueCabe(texto, cw, fs, medir, negrito) → o tamanho que cabe na célula (nunca menos que 45 % do normal):
   *     o texto NUNCA sai da coluna.
   * `medir(texto, fs, negrito)` = largura em mm (o SvgPdf.largura); sem ele, a média do Arial (0,55 × fs por letra). */
  function medirPadrao(t, fs) { return String(t == null ? '' : t).length * fs * 0.55; }
  function colunasTabela(b, wDisp, medir) {
    medir = medir || medirPadrao;
    var cab = arr(b && b.cabecalho), lin = arr(b && b.linhas), nc = Math.max(cab.length, (lin[0] || []).length, 1), W = Math.max(1, num(wDisp, 1));
    var fr = arr(b && b.colunas);
    if (fr.length === nc) { var sf = fr.reduce(function (s, v) { return s + Math.max(0, num(v, 0)); }, 0); if (sf > 0) return fr.map(function (v) { return W * Math.max(0, num(v, 0)) / sf; }); }
    var nec = [];
    for (var j = 0; j < nc; j++) {
      var m = cab[j] != null ? medir(cab[j], 2.4, true) : 0;
      lin.forEach(function (l) { if (l && l[j] != null) m = Math.max(m, medir(l[j], 2.4, false)); });
      nec.push(Math.max(6, m + 1.6));
    }
    var tot = nec.reduce(function (s, v) { return s + v; }, 0);
    return nec.map(function (v) { return W * v / tot; });
  }
  function fonteQueCabe(t, cw, fs, medir, negrito) {
    medir = medir || medirPadrao;
    var w = medir(t, fs, negrito), livre = Math.max(0.5, cw - 1.2);
    return w <= livre ? fs : Math.max(fs * 0.45, fs * livre / w);
  }

  var Prancha = { dimensoes: dimensoes, formatoValido: formatoValido, idFormato: idFormato, rotuloFormato: rotuloFormato, margensNorm: margensNorm, FORMATOS_LIVRES: FORMATOS_LIVRES, camposDoTexto: camposDoTexto, CAMPOS_TEXTO: CAMPOS_TEXTO, FORMATOS: FORMATOS, colunasTabela: colunasTabela, fonteQueCabe: fonteQueCabe, papel: papel, geometria: geometria, normalizar: normalizar, bloco: bloco, conferir: conferir, grade: grade, deVistas: deVistas,
    /* P8 */
    PENAS_PAPEL: PENAS_PAPEL, TITULO_VISTA_H: TITULO_VISTA_H, revisao: revisao, revisoesProjeto: revisoesProjeto, revisoesNaFolha: revisoesNaFolha,
    revisaoAtual: revisaoAtual, numeroFolha: numeroFolha, escalaFolha: escalaFolha, nomeArquivo: nomeArquivo, nomeArquivoLote: nomeArquivoLote,
    parametrosFolha: parametrosFolha, mapaParametros: mapaParametros, proximoNumeroDetalhe: proximoNumeroDetalhe, vistaEmFolha: vistaEmFolha,
    ajustarEixo: ajustarEixo, eixoGuiaLinhas: eixoGuiaLinhas, tamanhoViewport: tamanhoViewport, colocarViewport: colocarViewport,
    ESCALAS_VISTA: ESCALAS_VISTA, escalaViewport: escalaViewport, trocarVistaViewport: trocarVistaViewport, deslocarRecorte: deslocarRecorte, redimensionarViewport: redimensionarViewport, blocoTexto: blocoTexto,
    pdfCamadasNorm: pdfCamadasNorm, pdfCamadasDe: pdfCamadasDe,
    CAMPOS_CARIMBO_FOLHA: CAMPOS_CARIMBO_FOLHA, CAMPOS_CARIMBO_CONJ: CAMPOS_CARIMBO_CONJ,
    listaFolhas: listaFolhas, listaVistas: listaVistas, tabelaRevisoes: tabelaRevisoes, blocoDeLista: blocoDeLista,
    /* modelo de carimbo RA e o Gerar pranchas (09/10/2026) */
    CARIMBO_RA: CARIMBO_RA, MODELOS_CARIMBO: MODELOS_CARIMBO, carimboConta: carimboConta, usarCarimboConta: usarCarimboConta, CAMADAS_CARIMBO_RA: CAMADAS_CARIMBO_RA, ALT_MAIUSCULA: ALT_MAIUSCULA, ESCALAS_FOLHA: ESCALAS_FOLHA,
    girarViewport: girarViewport, moverFolhaNoConjunto: moverFolhaNoConjunto, tamanhoViewportGirado: tamanhoViewportGirado, centralizarBloco: centralizarBloco, desfazerGiro: desfazerGiro, modeloCarimbo: modeloCarimbo, geometriaDe: geometriaDe, formatoDaFolha: formatoDaFolha, trocarPapelFolha: trocarPapelFolha, encaixarBlocos: encaixarBlocos, dadosCarimbo: dadosCarimbo, carimboRA: carimboRA, autotexto: autotexto, chaveCampo: chaveCampo, camposLivres: camposLivres,
    lerCamposTexto: lerCamposTexto, camposTexto: camposTexto, carimboResolvido: carimboResolvido, tituloCurto: tituloCurto, fmtRegistro: fmtRegistro, cabe: cabe, largTexto: largTexto,
    escolherEscala: escolherEscala, empacotar: empacotar, gerarJogo: gerarJogo, gerarJogoAuto: gerarJogoAuto,
    manterDesenho: manterDesenho, textoAvisosDesenho: textoAvisosDesenho, idsUnicos: idsUnicos };
  global.Prancha = Prancha;
  if (typeof module !== 'undefined' && module.exports) module.exports = Prancha;
})(typeof window !== 'undefined' ? window : this);
