/* =====================================================================
 * hidpranchasui.js — "GERAR PRANCHAS" do hidrossanitário: UM lugar, UM clique (fiação fina sobre js/hidpranchas.js).
 * Pedido do Rogério (18/10/2026): "capricha nas pranchas, nas configurações de gerar os desenhos: tem que ser bem
 * prático para a gente gerar".
 *
 *   HidPranchasUI.abrir(ctx)    a tela: disciplinas/sistemas, folha (A0–A4 ou automática), escala (automática ou fixa),
 *                               prefixo da numeração (HID-01…), revisão, conjuntos (plantas, cortes, isométricos,
 *                               perspectivas 3D por ambiente, esquema, detalhes, quadro), ambientes da perspectiva e a
 *                               vista, nível da planta, QR do portal; o carimbo RA vem do cadastro da empresa e da obra.
 *                               A configuração fica MEMORIZADA por obra (localStorage orcapro:hid:pranchas:<obra>).
 *   HidPranchasUI.gerar(ctx, cfg)  gera, baixa o PDF vetorial e o DXF (todas as folhas com carimbo) e abre as folhas
 *                               nas ABAS DE FOLHA do BIM (registro "Pranchas do hidrossanitário", origem "hidro").
 *   HidPranchasUI.abrir3dAmbiente(amb)  a PRÉVIA 3D do ambiente na modelagem: caixa de corte justa no cômodo, vista
 *                               Instalações (arquitetura translúcida), câmera isométrica.
 *   ctx = { resultado, modelo: { estado, avaliarFam }, pavimentos, empresa, obra, logo, obraKey }
 *
 * Sem DOM nos cálculos: a montagem da configuração (configDaTela, chave, ambientesDoCtx) é pura e testada em Node.
 * Teste: node tools/test-hid-pranchas-gerar.js · e2e: node tools/e2e-hid-pranchas.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function HP() { return dep("HidPranchas", "./hidpranchas.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }

  var CHAVE = "orcapro:hid:pranchas:";
  var NOME_SIS = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto e ventilação", pluvial: "Águas pluviais", incendio: "Incêndio", industrial: "Fluidos / gás", gas: "Gás GLP (abrigo e rede embutida)", tratamento: "Tratamento" };
  var ESCALAS = ["auto", "20", "25", "50", "75", "100", "125"];   // hid:ok escalas de desenho oferecidas na tela (as mesmas do K2.escalas)
  var ULTIMO = { r: null, ctx: null };
  /* ETAPA 3: as fotos do 3D da geração (parte cara) ficam guardadas na SESSÃO: regerar para aplicar o ajuste de UMA vista só refaz a foto cuja entrada mudou.
     O botão "Gerar pranchas" (e o Gerar documentos) começam do zero — o modelo pode ter mudado desde a última vez. */
  var CACHE_FOTOS = {};
  function limparCacheFotos() { Object.keys(CACHE_FOTOS).forEach(function (k) { delete CACHE_FOTOS[k]; }); }

  /* ------------------------------------------------------------ puro */
  function chave(obraKey) { return CHAVE + (txt(obraKey) || "geral"); }
  function lerMemoria(obraKey, ls) {
    var L = ls || (global.localStorage || null), v = null;
    try { v = L ? JSON.parse(L.getItem(chave(obraKey)) || "null") : null; } catch (e) { v = null; }
    /* ⚠ 17/12/2026 (PDF 11 do Rogério, gerado na 1.2.562): "Registro de Chuveiro Cromado 20 mm - TIGRE" continuou no isométrico. Até a 1.2.561 a caixa
       "nome do produto" nascia MARCADA e a memória da obra gravou chamadaProduto = true sem ninguém escolher; a 1.2.562 mudou o padrão para desligado,
       mas a memória velha seguia valendo. Só conta o true gravado DEPOIS da mudança (marca vChamada = 2, posta pelo gravarMemoria). */
    if (v && v.chamadaProduto === true && v.vChamada !== 2) delete v.chamadaProduto;
    /* ⚠ 17/12/2026 (PDF 13 do Rogério, o 3º seguido SEM PLANTA): "Plantas" desmarcado ficou gravado na memória da obra e o aviso da 1.2.563 passou
       batido. A planta é a folha principal do projeto (a referência começa por ela): a escolha antiga não vale mais — só a gravada com vConj = 3. */
    if (v && v.conjuntos && v.conjuntos.plantas === false && v.vConj !== 3) delete v.conjuntos.plantas;
    /* ⚠ 27/12/2026: o cálculo no isométrico nascia MARCADO, e toda obra já gerada tem mostrarCalculo = true gravado sem ninguém ter escolhido: mudar só o
       padrão deixaria a prancha velha igual. Vale o true gravado DEPOIS da mudança (marca vCalc = 1). */
    if (v && v.mostrarCalculo === true && v.vCalc !== 1) delete v.mostrarCalculo;
    return HP().normalizarConfig(v || {});
  }
  function gravarMemoria(obraKey, cfg, ls) {
    var L = ls || (global.localStorage || null);
    try { if (L) { var n = HP().normalizarConfig(cfg); n.vChamada = 2; n.vConj = 3; n.vCalc = 1; L.setItem(chave(obraKey), JSON.stringify(n)); } return true; } catch (e) { return false; }
  }
  /* os sistemas que o cálculo trouxe (a tela só oferece o que existe) */
  function sistemasDoResultado(r) {
    var S = (r && r.sistemas) || {}, out = ["agua_fria", "esgoto"];
    ["agua_quente", "pluvial", "incendio", "industrial", "gas", "tratamento"].forEach(function (k) { if (S[k]) out.push(k); });
    return out;
  }
  /* ⚠ AS CHAMADAS DE DETALHE das PLANTAS (16/12/2026, pedido do Rogério): o retângulo que a pessoa puxou na planta (Vista > Chamada de detalhe)
     vira o detalhe da prancha, na ordem em que foi feito. Sem nenhuma, os ambientes automáticos de sempre. Chamada de corte/elevação não entra
     (o retângulo dela não está em x/z da planta). */
  function chamadasDoModelo() {
    var M = global.BimModeloVista, P2 = global.Bim2D, out = [];
    try { if (!M || !M.ativo || !M.ativo() || !M.estado) return out; } catch (e0) { return out; }
    var vs = (M.estado() || {}).vistas || {};
    Object.keys(vs).forEach(function (k) {
      var v = vs[k], d = null; if (!v || v.tipo !== "chamada" || !v.ret) return;
      try { d = P2 && P2.def ? P2.def(k) : null; } catch (e1) { d = null; }
      if (!d || d.tipo !== "planta") return;
      out.push({ id: k, nome: v.nome, numero: v.numero, ret: v.ret, nivelCota: d.nivel && isFinite(+d.nivel.y) ? +d.nivel.y : null, sistemas: arr(v.hidSistemas) });
    });
    return out;
  }
  function chamadasDe(ctx) { return ctx && ctx.chamadas !== undefined ? arr(ctx.chamadas) : chamadasDoModelo(); }
  function ambientesDoCtx(ctx) {
    var P = HP(); if (!P || !ctx || !ctx.modelo) return [];
    var ch = chamadasDe(ctx);
    if (ch.length && P.ambientesDeChamadas) { try { var L = P.ambientesDeChamadas(ch, ctx.modelo.estado); if (L.length) return L; } catch (eC) {} }
    try { return P.ambientesAuto(ctx.modelo.estado, arr(ctx.pavimentos)); } catch (e) { return []; }
  }
  /* o objeto de opções do HidPranchas.gerar: a configuração + o CARIMBO (empresa, RT, obra) */
  /* os ÍCONES das peças (img/hid-pecas: a imagem da peça gerada da geometria do modelo) para o QUADRO DE MATERIAIS: WebP → JPEG em
     fundo branco (o PDF leva JPEG). Carrega uma vez, quando a tela abre; até chegar, o quadro usa o ícone vetorial. */
  /* willReadFrequently: a tela é desenhada na memória e não na placa de vídeo. São ~300 fotos e cada toDataURL esperava a placa: até 1 s por foto em PC sem placa (26/12/2026) */
  var ICONES_J = {}, icCarregando = null;
  function precarregarIcones() {
    var HPc = global.HidPecas, d = global.document; if (icCarregando || !HPc || !HPc.carregarIcones || !HPc.icones || !d) return icCarregando;
    icCarregando = HPc.carregarIcones(HPc.icones(), 256, null, true).then(function (mapa) {   /* cru: o canvas abaixo já converte para JPEG; passar antes por PNG dobrava a espera */
      return Promise.all(Object.keys(mapa || {}).map(function (nome) {
        return new Promise(function (res) {
          var im = new global.Image(); im.onload = function () {
            try { var cv = d.createElement("canvas"), L = /--ft$/.test(nome) ? 256 : 128; cv.width = L; cv.height = L; var x = cv.getContext("2d", { willReadFrequently: true }); x.fillStyle = "#ffffff"; x.fillRect(0, 0, L, L); x.drawImage(im, 0, 0, L, L);
              var url = cv.toDataURL("image/jpeg", 0.9); ICONES_J[nome] = { url: url, jpeg: global.atob(url.replace(/^data:image\/jpeg;base64,/, "")), pxW: L, pxH: L }; } catch (e) { /* ícone fica vetorial */ }
            res();
          }; im.onerror = function () { res(); }; im.src = mapa[nome];
        });
      }));
    }).catch(function () { return null; }).then(carregarFiguras);
    return icCarregando;
  }
  /* as FIGURAS do detalhe das caixas (img/hid-detalhes: a foto e o desenho do fabricante), no tamanho delas. Faltou o arquivo → o painel sai com o desenho vetorial */
  function carregarFiguras() {
    var d = global.document, HP = global.HidPranchas; if (!d || !HP || !HP.FIGURAS) return Promise.resolve(null);
    return Promise.all(HP.FIGURAS.map(function (nome) {
      if (ICONES_J["fig:" + nome]) return null;
      return new Promise(function (res) {
        var im = new global.Image(); im.onerror = function () { res(); }; im.onload = function () {
          try { var cv = d.createElement("canvas"); cv.width = im.naturalWidth; cv.height = im.naturalHeight; var x = cv.getContext("2d", { willReadFrequently: true }); x.fillStyle = "#ffffff"; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(im, 0, 0);
            var url = cv.toDataURL("image/jpeg", 0.88); ICONES_J["fig:" + nome] = { url: url, jpeg: global.atob(url.replace(/^data:image\/jpeg;base64,/, "")), pxW: cv.width, pxH: cv.height }; } catch (e) { /* fica o vetorial */ }
          res();
        }; im.src = "img/" + (nome.indexOf("/") >= 0 ? "" : "hid-detalhes/") + nome + ".jpg";
      });
    })).then(function () { return ICONES_J; });
  }
  var SIS_CH = [["agua_fria", "AF"], ["agua_quente", "AQ"], ["esgoto", "ES"], ["pluvial", "AP"]];
  function sisChamada(a, sis) {
    var L = arr(a.sistemas);
    return SIS_CH.filter(function (s) { return sis.indexOf(s[0]) >= 0; }).map(function (s) {
      return '<label title="Mostrar ' + s[1] + ' neste detalhe" style="font-size:11px"><input type="checkbox" data-hpr-chsis="' + esc(a.chamada) + '" value="' + s[0] + '"' + marcado(!L.length || L.indexOf(s[0]) >= 0) + '>' + s[1] + '</label>';
    }).join(" ");
  }
  /* grava na chamada (vista do BIM) os sistemas marcados; todos marcados = vazio (mostra tudo, inclusive sistema que surgir depois) */
  function gravarSisChamada(raiz, idCh) {
    var M = global.BimModeloVista; if (!M || !M.estado) return false;
    var v = (M.estado().vistas || {})[idCh]; if (!v) return false;
    var cx = [].slice.call(raiz.querySelectorAll('[data-hpr-chsis]')).filter(function (e) { return e.getAttribute("data-hpr-chsis") === idCh; });
    var marc = cx.filter(function (e) { return e.checked; }).map(function (e) { return e.value; });
    if (!marc.length) { cx.forEach(function (e) { e.checked = true; }); marc = cx.map(function (e) { return e.value; }); }   /* detalhe sem sistema nenhum não existe: volta a mostrar todos */
    if (marc.length === cx.length) delete v.hidSistemas; else v.hidSistemas = marc;
    try { if (M.gravar) M.gravar(); } catch (eG) {}
    return true;
  }
  function opcoesDe(ctx, cfg) {
    var em = (ctx && ctx.empresa) || {}, ob = (ctx && ctx.obra) || {}, c = HP().normalizarConfig(cfg);
    return { pavimentos: arr(ctx && ctx.pavimentos), formato: c.formato, escala: c.escala, prefixo: c.prefixo, revisao: c.revisao, descricaoRevisao: c.descricaoRevisao,
             sistemas: c.sistemas, conjuntos: c.conjuntos, isoFormato: c.isoFormato, nivelPlanta: c.nivelPlanta, arquitetura: c.arquitetura, mostrarCalculo: c.mostrarCalculo, cotaFundo: c.cotaFundo, etiquetasTela: c.etiquetasTela, chamadaProduto: c.chamadaProduto, qr: c.qr, portal: c.portal, perspectiva: c.perspectiva, contexto: c.contexto, mosaico: c.mosaico,
             empresa: em.nome ? em : "", responsavel: txt(em.responsavel), registro: txt(em.crea), tituloProfissional: txt(em.titulo),
             obra: txt(ob.nome), proprietario: txt(ob.clienteNome), contratante: txt(ob.clienteNome), local: txt(ob.local || ob.endereco), logo: (ctx && ctx.logo) || null,
             ambientes: arr(ctx && ctx.ambientes).length ? ctx.ambientes : (chamadasDe(ctx).length ? ambientesDoCtx(ctx) : undefined),   /* as chamadas de detalhe da planta mandam; sem elas, o gerador faz os automáticos */
             /* 14/11/2026: perspectiva e isométrico = FOTO da cena do BIM (a peça como está na tela), não um desenho refeito */
             foto3d: global.BIM && global.BIM.fotoIso ? function (o) { return global.BIM.fotoIso(o); } : undefined, icones: ICONES_J,
             /* ETAPA 3: o ajuste manual por vista (js/hidpranchasedit.js) vale em TODA geração (a tela, o Gerar documentos, o regerar da edição) */
             ajustes: global.HidPranchasEdit ? global.HidPranchasEdit.ler(ctx && ctx.obraKey) : undefined, cacheFotos: CACHE_FOTOS };
  }
  /* o registro das folhas no BIM (Store bim_pranchas): as folhas prontas entram como IMAGEM INTEIRA (a folha gerada fora,
     com carimbo); o desenho em si fica só na sessão (refeito pelo Gerar — a folha nunca guarda uma cópia velha) */
  function mesclarRegistro(r, existente, obraId, o) {
    o = o || {};
    /* o papel de CADA folha: o que a pessoa desenha é em mm do papel dela, e os isométricos podem sair num formato diferente das plantas */
    var folhas = r.folhas.map(function (f, i) { return { id: "hid-" + f.id, n: i + 1, conteudo: f.numero + " - " + f.titulo, escala: f.escala, blocos: [], imagemInteira: "hidsvg:" + f.id, formato: f.formato }; });
    var reg = { nome: o.nome || "Pranchas do hidrossanitário", origem: o.origem || "hidro", formato: r.folhas[0] ? r.folhas[0].formato : "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, folhas: folhas };
    if (existente && existente.id) { reg.id = existente.id; reg.criadoEm = existente.criadoEm; }
    reg.obraId = txt(obraId);
    /* ⚠ o desenho à mão e as folhas da pessoa passam para o registro novo (js/prancha.js manterDesenho). mesclar = a folha avulsa (perspectiva de UM ambiente):
       as outras folhas do conjunto ficam como estão */
    return PRN().manterDesenho(reg, existente, { parcial: !!o.mesclar });
  }
  function registroFolhas(r, existente, obraId, o) { return mesclarRegistro(r, existente, obraId, o).reg; }
  function PRN() { return global.Prancha || require("./prancha.js"); }
  function FPD() { return global.FolhaPdf || (typeof require === "function" ? require("./folhapdf.js") : null); }
  /* o registro que já existe no BIM para esta geração (null = nunca gerou) */
  function registroSalvo(ctx, o) {
    var BF = global.BimFolhaUI, org = (o && o.origem) || "hidro", regs = [];
    if (!BF || !BF.registros) return null;
    try { regs = arr(BF.registros()); } catch (e) { regs = []; }
    return regs.filter(function (x) { return x && x.origem === org; })[0] || null;   /* BF.registros() já é só o da obra aberta */
  }
  /* o mesmo r, com o que a pessoa desenhou dentro do SVG de cada folha (só para o que sai em arquivo: a aba de folha desenha por cima da imagem) */
  function comDesenho(r, ctx, o) {
    var ex = registroSalvo(ctx, o), FP = FPD(); if (!ex || !FP || !FP.comBlocos) return r;
    var reg = registroFolhas(r, ex, txt(ex.obraId), o), por = {};
    arr(reg.folhas).forEach(function (f) { if (arr(f.blocos).length && f.imagemInteira) por[f.imagemInteira] = f.blocos; });
    if (!Object.keys(por).length) return r;
    var r2 = {}; Object.keys(r).forEach(function (k) { r2[k] = r[k]; });
    r2.folhas = r.folhas.map(function (f) {
      var bl = por["hidsvg:" + f.id]; if (!bl) return f;
      var q = {}; Object.keys(f).forEach(function (k) { q[k] = f[k]; }); q.svg = FP.comBlocos(f.svg, bl); return q;
    });
    return r2;
  }
  function dataUrlSvg(svg) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); }

  /* ------------------------------------------------------------ tela */
  function marcado(v) { return v ? " checked" : ""; }
  /* ⚠ 25/12/2026 (casa de referência: 6 desconectores longe da ventilação): o erro de cálculo não sai escrito na prancha (decisão do RT), então ele é avisado AQUI, antes de gerar.
     Antes só aparecia depois, na pergunta de exportar. Gerar continua livre: o desenho não muda e a decisão é do calculista. */
  function errosCalculoHtml(r) {
    var e = arr(r && r.avisos).filter(function (a) { return a && a.gravidade === "erro"; });
    if (!e.length) return "";
    return '<div data-hpr="errocalc" role="alert" style="grid-column:1/-1;border:1px solid var(--vermelho);border-radius:var(--raio-sm);padding:8px"><b style="color:var(--vermelho)">Antes de gerar, conferir ' + e.length + (e.length > 1 ? " erros" : " erro") + ' de cálculo</b> <span class="muted">(não saem escritos nas pranchas)</span>' +
      '<ul style="margin:6px 0 0;padding-left:18px;max-height:140px;overflow:auto">' + e.map(function (a) { return "<li>" + esc(a.texto) + "</li>"; }).join("") + "</ul></div>";
  }
  /* o que falta confirmar no projeto: saiu das pranchas (26/12/2026) e é aqui que a pessoa vê, antes de gerar; o memorial também lista */
  function confirmarHtml(r) {
    var P = HP(), L = P && P.listaConfirmar ? P.listaConfirmar(r) : [];
    if (!L.length) return "";
    return '<div data-hpr="confirmar" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><b>' + L.length + (L.length > 1 ? " itens a confirmar" : " item a confirmar") + ' no projeto</b> <span class="muted">(não saem escritos nas pranchas; constam no memorial)</span>' +
      '<ul style="margin:6px 0 0;padding-left:18px;max-height:140px;overflow:auto">' + L.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
  }
  function html(ctx, cfg) {
    var P = HP(), sis = sistemasDoResultado(ctx.resultado), ambs = ambientesDoCtx(ctx), em = ctx.empresa || {}, ob = ctx.obra || {};
    var h = '<div data-hpr="tela" data-modal-largo="1" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;font-size:13px">';
    h += errosCalculoHtml(ctx.resultado);
    h += confirmarHtml(ctx.resultado);
    h += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Disciplinas e sistemas</b></legend>' +
      sis.map(function (s) { return '<label style="display:block"><input type="checkbox" data-hpr-sis="' + s + '"' + marcado(!cfg.sistemas.length || cfg.sistemas.indexOf(s) >= 0) + "> " + esc(NOME_SIS[s] || s) + "</label>"; }).join("") + "</fieldset>";
    h += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Folha e escala</b></legend>' +
      '<label>Folha <select data-hpr="formato">' + P.FORMATOS.map(function (f) { return '<option value="' + f + '"' + (cfg.formato === f ? " selected" : "") + ">" + (f === "AUTO" ? "Automática (a menor que cabe)" : f) + "</option>"; }).join("") + "</select></label><br>" +
      '<label>Escala da planta <select data-hpr="escala">' + ESCALAS.map(function (e) { return '<option value="' + e + '"' + (String(cfg.escala) === e ? " selected" : "") + ">" + (e === "auto" ? "Automática (a maior que cabe)" : "1:" + e) + "</option>"; }).join("") + '</select></label> <span data-hpr="escdica" class="muted" style="font-size:11px"></span><br>' +
      '<label>Planta <select data-hpr="nivel"><option value="medio"' + (cfg.nivelPlanta !== "baixo" ? " selected" : "") + '>Médio (tubo cheio, conexão cinza)</option><option value="baixo"' + (cfg.nivelPlanta === "baixo" ? " selected" : "") + ">Baixo (linha única)</option></select></label><br>" +
      '<label><input type="checkbox" data-hpr="arq"' + marcado(cfg.arquitetura) + "> Arquitetura em meio-tom</label><br>" +
      '<label><input type="checkbox" data-hpr="calc"' + marcado(cfg.mostrarCalculo === true) + "> Vista de cálculo: escrever pressões e UHC no isométrico (na de montagem o cálculo fica na tabela)</label><br>" +
      '<label><input type="checkbox" data-hpr="cf"' + marcado(cfg.cotaFundo !== false) + "> Cota de fundo (CF) nas caixas e pontas do esgoto, relativa ao piso acabado</label><br>" +
      '<label><input type="checkbox" data-hpr="etqtela"' + marcado(cfg.etiquetasTela !== false) + "> Usar na planta as etiquetas de tubo postas na planta da tela (texto e lugar)</label><br>" +
      '<label><input type="checkbox" data-hpr="produto"' + marcado(cfg.chamadaProduto === true) + "> Chamada com o nome do produto nos registros (fabricante e descrição do catálogo)</label></fieldset>";
    h += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Numeração e revisão</b></legend>' +
      '<label>Prefixo <input data-hpr="prefixo" value="' + esc(cfg.prefixo) + '" size="6"></label> <span class="muted">→ ' + esc(cfg.prefixo) + "-01, " + esc(cfg.prefixo) + "-02…</span><br>" +
      '<label>Revisão <input data-hpr="revisao" value="' + esc(cfg.revisao) + '" size="4"></label><br>' +
      '<label>Descrição <input data-hpr="descrev" value="' + esc(cfg.descricaoRevisao) + '" style="width:100%"></label></fieldset>';
    h += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>O que gerar</b></legend>' +
      P.CONJUNTOS.map(function (k) { return '<label style="display:block"><input type="checkbox" data-hpr-cj="' + k + '"' + marcado(cfg.conjuntos[k] !== false) + "> " + esc(P.ROTULO_CONJUNTO[k]) + "</label>"; }).join("") +
      '<label style="display:block;margin-top:6px">Folha dos isométricos (prancha única) <select data-hpr="isoformato">' + P.K2.isos.formatos.map(function (f) { return '<option value="' + f + '"' + (cfg.isoFormato === f ? " selected" : "") + ">" + f + "</option>"; }).join("") + "</select></label>" +
      '<label>Parede, piso e louça <select data-hpr="contexto" title="Só linhas: a arquitetura e o contexto saem em arestas cinza bem claro, sem preenchimento — o tubo e a conexão ficam sempre por cima. Meio-tom: o preenchimento cinza translúcido de antes.">' + [["linhas", "Só linhas (padrão)"], ["translucido", "Meio-tom translúcido"]].map(function (v) { return '<option value="' + v[0] + '"' + (cfg.contexto === v[0] ? " selected" : "") + ">" + v[1] + "</option>"; }).join("") + "</select></label></fieldset>";
    var deCh = ambs.length && ambs[0].chamada;
    h += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>' + (deCh ? "Detalhes (chamadas da planta, na ordem)" : "Perspectiva 3D por ambiente") + '</b></legend>' +
      (deCh ? '<p class="muted" style="font-size:11px;margin:0 0 4px">Cada chamada de detalhe que você puxou na planta vira um detalhe, na ordem em que foi feita. Desmarque o sistema que o detalhe não deve mostrar.</p>' : '') +
      (ambs.length ? ambs.map(function (a) { return '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><label style="flex:1"><input type="checkbox" data-hpr-amb="' + esc(a.nome) + '"' + marcado(!cfg.perspectiva.ambientes.length || cfg.perspectiva.ambientes.indexOf(a.nome) >= 0) + "> " + (a.chamada ? esc(a.numero) + " · " : "") + esc(a.nome) + '</label>' + (a.chamada ? sisChamada(a, sis) : '') + '<button class="btn sm ghost" data-hpr-3d="' + esc(a.id) + '" title="Prévia: abre o 3D só deste ambiente (caixa de corte e arquitetura translúcida)">3D do ambiente</button></div>'; }).join("")
        : '<p class="muted">Nenhum ambiente com aparelho no modelo.</p>') +
      '<label>Vista <select data-hpr="vista" title="Automática: o sistema escolhe, entre SE, SO, NE e NO, a câmera com menos tubo oculto em cada ambiente">' + ["AUTO", "SE", "SO", "NO", "NE"].map(function (v) { return '<option value="' + v + '"' + ((v === "AUTO" ? cfg.perspectiva.auto : (!cfg.perspectiva.auto && cfg.perspectiva.vista === v)) ? " selected" : "") + ">" + (v === "AUTO" ? "Automática (menor oclusão)" : v) + "</option>"; }).join("") + "</select></label></fieldset>";
    h += '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px"><legend><b>Carimbo e saída</b></legend>' +
      '<div class="muted" style="font-size:12px">Carimbo RA com o cadastro da empresa e da obra:<br>' + esc(em.nome || "(empresa sem nome no cadastro)") + " · RT " + esc(em.responsavel || "—") + " " + esc(em.crea || "") + "<br>Obra: " + esc(ob.nome || "—") + "</div>" +
      '<label>QR do portal da obra (link) <input data-hpr="qr" value="' + esc(cfg.qr) + '" style="width:100%" placeholder="vazio = sem QR"></label>' +
      '<label style="display:block"><input type="checkbox" data-hpr-out="pdf" checked> PDF vetorial</label><label style="display:block"><input type="checkbox" data-hpr-out="dxf" checked> DXF com carimbo (abre no CAD e salva em DWG)</label>' +
      '<label style="display:block"><input type="checkbox" data-hpr-out="abas" checked> Abrir nas abas de folha do BIM</label>' +
      '<label style="display:block"><input type="checkbox" data-hpr-out="zip"> <b>Pasta .zip com o projeto completo</b><br><span class="muted" style="font-size:11.5px">pranchas, memorial de cálculo, memorial descritivo, manual, planilhas e orçamento</span></label>' +
      /* 16/11/2026: o CAD único (DXF) e o DWG com uma viewport por vista na escala (data-bloco/data-escala das folhas) — js/bimcadui.js só fornece o HTML, a sonda e a geração */
      (global.BimCadUI && global.BimCadUI.opcoesHtml ? global.BimCadUI.opcoesHtml("bcad") : "") + '</fieldset>';
    return h + '</div><div data-hpr="msg" class="muted" style="margin-top:8px;font-size:12.5px"></div>';
  }
  /* lê a tela → configuração (puro sobre um "leitor" de elementos; no navegador é o document) */
  function configDaTela(raiz, base) {
    var c = clone(base), q = function (s) { return raiz.querySelector(s); }, qa = function (s) { return Array.prototype.slice.call(raiz.querySelectorAll(s)); };
    var sis = qa("[data-hpr-sis]"), marc = sis.filter(function (e) { return e.checked; }).map(function (e) { return e.getAttribute("data-hpr-sis"); });
    c.sistemas = marc.length === sis.length ? [] : marc;
    if (q('[data-hpr="formato"]')) c.formato = q('[data-hpr="formato"]').value;
    if (q('[data-hpr="escala"]')) c.escala = q('[data-hpr="escala"]').value;
    if (q('[data-hpr="isoformato"]')) c.isoFormato = q('[data-hpr="isoformato"]').value;
    if (q('[data-hpr="nivel"]')) c.nivelPlanta = q('[data-hpr="nivel"]').value;
    if (q('[data-hpr="arq"]')) c.arquitetura = !!q('[data-hpr="arq"]').checked;
    if (q('[data-hpr="calc"]')) c.mostrarCalculo = !!q('[data-hpr="calc"]').checked;
    if (q('[data-hpr="cf"]')) c.cotaFundo = !!q('[data-hpr="cf"]').checked;
    if (q('[data-hpr="etqtela"]')) c.etiquetasTela = !!q('[data-hpr="etqtela"]').checked;
    if (q('[data-hpr="produto"]')) c.chamadaProduto = !!q('[data-hpr="produto"]').checked;
    if (q('[data-hpr="prefixo"]')) c.prefixo = q('[data-hpr="prefixo"]').value;
    if (q('[data-hpr="revisao"]')) c.revisao = q('[data-hpr="revisao"]').value;
    if (q('[data-hpr="descrev"]')) c.descricaoRevisao = q('[data-hpr="descrev"]').value;
    if (q('[data-hpr="qr"]')) c.qr = q('[data-hpr="qr"]').value;
    c.conjuntos = c.conjuntos || {}; qa("[data-hpr-cj]").forEach(function (e) { c.conjuntos[e.getAttribute("data-hpr-cj")] = !!e.checked; });
    var am = qa("[data-hpr-amb]"), amM = am.filter(function (e) { return e.checked; }).map(function (e) { return e.getAttribute("data-hpr-amb"); });
    var vSel = q('[data-hpr="vista"]') ? q('[data-hpr="vista"]').value : "AUTO";
    c.contexto = q('[data-hpr="contexto"]') ? q('[data-hpr="contexto"]').value : "linhas";
    c.perspectiva = { vista: vSel, auto: vSel === "AUTO", ambientes: amM.length === am.length ? [] : amM };
    return HP().normalizarConfig(c);
  }
  function baixar(nome, dados, mime) {
    /* teste de 1 hora (js/testemodulo.js): entregável em teste sai com a marca; módulo vencido não sai */
    if (global.TesteModulo && TesteModulo.marcarArquivo) { var wT = TesteModulo.marcarArquivo(nome, dados, mime, "modela:hidraulica"); if (!wT) return false; nome = wT.nome; dados = wT.dados; }
    var d = global.document; if (!d) return false;
    try { var bl = new Blob([dados], { type: mime }), u = URL.createObjectURL(bl), a = d.createElement("a"); a.href = u; a.download = nome; d.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); return true; } catch (e) { return false; }   // hid:ok 5 s até soltar a URL do arquivo
  }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }

  /* ------------------------------------------------------------ gerar */
  function gerar(ctx, cfg, saida) {
    var P = HP(); saida = saida || { pdf: true, dxf: true, abas: true };
    if (!P) return { ok: false, avisos: ["js/hidpranchas.js não carregou."] };
    if (!ctx || !ctx.resultado) return { ok: false, avisos: ["Dimensione primeiro: sem resultado não há o que apresentar."] };
    if (!saida.manterCache) limparCacheFotos();
    var c = P.normalizarConfig(cfg), r = P.gerar(ctx.resultado, ctx.modelo, opcoesDe(ctx, c));
    return entregar(ctx, c, r, saida);
  }
  /* ⚠ O BOTÃO usa este (16/12/2026, o Rogério: "tem que mostrar a porcentagem, senão o cliente acha que travou"): a MESMA geração do gerar(), em passos
     (HidPranchas.gerarPassos: uma folha por vez, a tela respira entre elas). aoProgresso(fração 0–1, texto). Devolve uma Promise com o mesmo r do gerar(). */
  function gerarComBarra(ctx, cfg, saida, aoProgresso) {
    var P = HP(); saida = saida || { pdf: true, dxf: true, abas: true };
    if (!P) return Promise.resolve({ ok: false, avisos: ["js/hidpranchas.js não carregou."] });
    if (!ctx || !ctx.resultado) return Promise.resolve({ ok: false, avisos: ["Dimensione primeiro: sem resultado não há o que apresentar."] });
    if (!saida.manterCache) limparCacheFotos();
    var c = P.normalizarConfig(cfg);
    if (!P.gerarPassos) return Promise.resolve(entregar(ctx, c, P.gerar(ctx.resultado, ctx.modelo, opcoesDe(ctx, c)), saida));
    /* as figuras das caixas antes da 1ª folha: quem gera logo depois de abrir a tela não pode ficar com o desenho de reserva */
    /* o quadro de materiais leva a FOTO de cada peça: gerar logo ao abrir a janela saía com a figura vetorial, porque as fotos ainda estavam chegando */
    return Promise.all([precarregarIcones(), carregarFiguras()]).then(null, function () {}).then(function () { return P.gerarPassos(ctx.resultado, ctx.modelo, opcoesDe(ctx, c), aoProgresso); }).then(function (r) {
      if (typeof aoProgresso === "function") { try { aoProgresso(P.K2.passos.fim, "Gravando o PDF e o DXF"); } catch (e) {} }
      return new Promise(function (ok) { setTimeout(function () { ok(entregar(ctx, c, r, saida)); }, 0); });
    });
  }
  function entregar(ctx, c, r, saida) {
    var P = HP();
    if (!r || !r.ok) { ULTIMO.r = r; ULTIMO.ctx = ctx; return r || { ok: false, avisos: [] }; }
    /* ⚠ o que a pessoa desenhou nas folhas não é apagado, mas se alguma sai, muda de escala ou de papel ela decide ANTES: cancelar não grava nem baixa nada */
    if (saida.abas) {
      var exD = registroSalvo(ctx, saida.registro);
      var txD = exD ? PRN().textoAvisosDesenho(mesclarRegistro(r, exD, txt(exD.obraId), saida.registro).avisos) : "";
      if (txD) {
        var okD = true; try { okD = typeof global.confirm === "function" ? !!global.confirm(txD) : true; } catch (eD) { okD = true; }
        if (!okD) return { ok: false, cancelado: true, folhas: [], avisos: ["Geração cancelada: as folhas ficaram como estavam."] };
      }
    }
    ULTIMO.r = r; ULTIMO.ctx = ctx;
    gravarMemoria(ctx.obraKey, c);
    var nome = (r.prefixo || "HID") + "-" + (r.revisao || "R00") + " projeto hidrossanitario";
    r.arquivos = [];
    /* 17/11/2026: o auditor da folha é gate. Não liberado (folha reprovada ou erro de cálculo pendente) = pergunta antes de entregar o PDF/DXF "para obra" */
    var audR = r.auditoria || {}, nRep = audR.reprovadas || 0;
    if (r.liberado === false && (saida.pdf || saida.dxf || saida.zip)) {
      var errNL = arr(r.avisos).filter(function (a) { return /^Erro de cálculo: /.test(a); }), txNL = "Conferir antes de emitir:" + (errNL.length ? "\n- " + errNL.length + " erro(s) de cálculo pendente(s)" : "") + (nRep ? "\n- " + nRep + " folha(s) com pendência no auditor" : "") + "\n\nIsso não sai escrito nas pranchas. Exportar o PDF/DXF?";
      /* 17/12/2026: o PDF 11 saiu sem planta porque "Plantas" estava desmarcado na memória da obra, e nada avisou */
      var avP = arr(r.avisos).filter(function (a0) { return /Plantas desmarcadas/.test(a0); })[0]; if (avP) txNL += "\n\nAtenção: " + avP;
      var okExp = true; try { okExp = typeof global.confirm === "function" ? !!global.confirm(txNL) : true; } catch (eC) { okExp = true; }
      if (!okExp) { saida = { pdf: false, dxf: false, abas: saida.abas, registro: saida.registro }; r.exportacaoRecusada = true; }
    }
    var rm = (saida.pdf || saida.dxf || saida.zip) ? comDesenho(r, ctx, saida.registro) : r;
    /* ZIP marcado: o PDF (sempre, o manual aponta para ele) e o DXF vão DENTRO do pacote, em vez de baixar soltos; quem fecha o pacote é o js/hiddocumentosui.js */
    if (saida.zip) {
      r.paraZip = []; var pz = P.exportar(rm, "pdf"); if (pz) r.paraZip.push({ nome: "projeto-hidrossanitario.pdf", dados: pz, mime: "application/pdf", tipo: "pranchas" });
      if (saida.dxf) { var dz = P.exportar(rm, "dxf"); if (dz) r.paraZip.push({ nome: "projeto-hidrossanitario.dxf", dados: dz, mime: "application/dxf", tipo: "pranchas" }); }
      saida = { pdf: false, dxf: false, abas: saida.abas, registro: saida.registro };
    }
    if (saida.pdf) { var pdf = P.exportar(rm, "pdf"); if (pdf && baixar(nome + ".pdf", pdf, "application/pdf")) r.arquivos.push(nome + ".pdf"); }
    if (saida.dxf) { var dxf = P.exportar(rm, "dxf"); if (dxf && baixar(nome + ".dxf", dxf, "application/dxf")) r.arquivos.push(nome + ".dxf"); }
    if (saida.abas) r.abas = abrirNasAbas(r, ctx, saida.registro);
    return r;
  }
  /* 15/11/2026: UMA fonte só para "gerar as folhas": o Gerar documentos (hiddocumentosui.js) chama aqui e leva as MESMAS opções do botão de
     pranchas do BIM (foto do modelo, ícones, configuração memorizada da obra). Sem efeito colateral: não baixa, não grava, não abre aba. */
  function montar(ctx, cfg) {
    var P = HP(); if (!P) return { ok: false, folhas: [], avisos: ["js/hidpranchas.js não carregou."] };
    if (!ctx || !ctx.resultado) return { ok: false, folhas: [], avisos: ["Dimensione primeiro: sem resultado não há o que apresentar."] };
    var base = lerMemoria(ctx.obraKey), c; Object.keys(cfg || {}).forEach(function (k) { base[k] = cfg[k]; }); c = P.normalizarConfig(base);
    limparCacheFotos();
    var r = P.gerar(ctx.resultado, ctx.modelo, opcoesDe(ctx, c));
    return r && r.ok ? comDesenho(r, ctx) : r;
  }
  /* as folhas nas ABAS DE FOLHA do BIM: um registro só por obra (o Gerar de novo SUBSTITUI as folhas — idempotente) */
  function abrirNasAbas(r, ctx, o) {
    o = o || {};
    var BF = global.BimFolhaUI; if (!BF || !BF.salvarRegistro || !global.Store) return null;
    var exist = registroSalvo(ctx, o);
    var salvo = BF.salvarRegistro(registroFolhas(r, exist, ctx && ctx.obraId != null ? ctx.obraId : (ctx && ctx.obraKey), o));   /* a obra do BIM (o registro só aparece na obra dele) */
    if (!salvo) return null;
    BF._imagensExternas = BF._imagensExternas || {};
    r.folhas.forEach(function (f) { BF._imagensExternas["hidsvg:" + f.id] = dataUrlSvg(f.svg); });
    var id = BF.idFolha(salvo.id, "hid-" + r.folhas[0].id);
    /* ETAPA 3: o desenho AUTOMÁTICO de cada folha fica guardado no projeto (IndexedDB, por obra): a folha reabre depois de recarregar o app e o ajuste manual
       (viewport, rótulos, camadas) se aplica por cima dele sem refazer nada. Só o conjunto principal (a perspectiva avulsa de um ambiente não substitui o conjunto). */
    if ((!o.origem || o.origem === "hidro") && !o.mesclar && global.HidPranchasEditUI) { try { global.HidPranchasEditUI.registrar(r, txt(ctx && ctx.obraKey) || "geral"); } catch (eR) { /* sem a edição: a folha segue como imagem */ } }
    try { if (!o.semAbrir && BF.ativo && BF.ativo()) BF.abrir(id); } catch (e) { /* sem a casca do BIM: fica no registro */ }
    return { registro: salvo.id, primeira: id, folhas: r.folhas.length };
  }

  /* ETAPA 3: refaz a geração com o ajuste manual atual (o da edição de folha), SEM baixar nada e SEM tirar o foco da aba; o cache de fotos faz refazer só o que mudou.
     Contexto: o que está aberto agora (modelo e resultado vivos); sem Dimensionar depois de recarregar o app devolve null (o ajuste fica guardado e entra na próxima geração). */
  function regerar() {
    var ctx = null; try { ctx = ctxAtual(); } catch (e) { ctx = null; }
    /* ⚠ 17/12/2026 (o Rogério: "cliquei no SO e não acontece mais nada; antes acontecia"): o resultado do cálculo só vive na SESSÃO. Depois de o app reiniciar
       (atualização para a 1.2.567, ou recarregar), as folhas reabrem do registro mas o HidCalcUI.estado.resultado está vazio — o regerar desistia e o recado
       "dimensione de novo" ficava no rodapé do painel, fora da vista. Com o modelo aberto, refaz o cálculo sozinho (modo automático: não mexe no projeto). */
    if ((!ctx || !ctx.resultado) && ctx && ctx.modelo && global.HidCalcUI && global.HidCalcUI.dimensionar) { try { if (global.HidCalcUI.dimensionar(true)) ctx = ctxAtual(); } catch (eD) { /* segue sem */ } }
    if (!ctx || !ctx.resultado || !ctx.modelo) ctx = ULTIMO.ctx;
    if (!ctx || !ctx.resultado || !ctx.modelo) return null;
    if (obraMudou(ctx)) return null;   /* a geração guardada é de outra obra */
    /* a folha leva a nota do DN e substitui as que estavam: passa pela mesma trava/aceite da emissão; sem aceite, nada é gravado */
    var CU = global.HidCalcUI, tv = CU && CU.travaDn ? CU.travaDn() : null;
    if (tv && tv.bloqueia) return { ok: false, bloqueado: true, texto: tv.texto, avisos: [tv.texto] };
    var r = null; try { r = gerar(ctx, lerMemoria(ctx.obraKey), { pdf: false, dxf: false, abas: true, manterCache: true, registro: { semAbrir: true } }); } catch (e2) { r = null; }
    return r && (r.ok || r.cancelado) ? r : null;
  }

  /* ------------------------------------------------------------ prévia 3D do ambiente na modelagem */
  function abrir3dAmbiente(amb, ctx, o) {
    o = o || {};
    var B = global.BIM; if (!amb || !B) return false;
    var pv = arr(ctx && ctx.pavimentos)[0] || { cota: 0 }, base = isFinite(+amb.base) ? +amb.base : (+pv.cota || 0), Kp = HP().K2;
    try { if (global.Gestao && global.Gestao._bimVxAtivar) global.Gestao._bimVxAtivar("3d"); } catch (eA) { /* sem abas */ }
    var y0 = base - Kp.perspFundo, y1 = base + Kp.perspAltura;
    /* a altura da caixa acompanha a rede do cômodo (o esgoto no rebaixo, o ramal no forro) */
    try { arr(ctx.modelo.estado.instalacoes.trechos).forEach(function (t) { [t.p1, t.p2].forEach(function (p) { if (p.x >= amb.x0 && p.x <= amb.x1 && p.z >= amb.z0 && p.z <= amb.z1) { y0 = Math.min(y0, p.y - Kp.perspFundo); y1 = Math.max(y1, Math.min(p.y, base + Kp.perspAlturaMax)); } }); }); } catch (e0) { /* sem rede */ }
    var min = [amb.x0, y0, amb.z0], max = [amb.x1, y1, amb.z1];
    try { if (B.vistaInstalacoes) B.vistaInstalacoes(true); } catch (e) { /* sem a vista Instalações */ }
    var ok = false;
    try { ok = B.caixaCorteEm ? B.caixaCorteEm(min, max, HP().K2.iso3d) : false; } catch (e2) { ok = false; }
    if (ok && o.salvar !== false) salvarVista3d(amb, min, max, ctx);
    toast(ok ? "3D do ambiente " + amb.nome + ": caixa de corte no cômodo, arquitetura translúcida" + (o.salvar !== false ? " — salvo no Navegador como “3D — " + amb.nome + "”." : ".") : "Não consegui abrir o 3D do ambiente (a vista 3D ainda não abriu).", ok ? "ok" : "aviso");
    return ok;
  }
  /* o "3D — <ambiente>" fica no Navegador de projeto (Pontos de vista): um registro por ambiente (abrir de novo SUBSTITUI);
     a câmera isométrica e a CAIXA DE CORTE do cômodo (hid3d) — reabrir pelo Navegador refaz a caixa (reabrir3d) */
  function salvarVista3d(amb, min, max, ctx) {
    var St = global.Store, BV = global.BimVista, G = global.Gestao; if (!St || !BV) return null;
    var eid = null; try { eid = global.Auth && global.Auth.empresaId ? global.Auth.empresaId() : null; } catch (e) { eid = null; }
    var obra = ctx && ctx.obraId != null ? ctx.obraId : (G ? G._bimSel || "" : ""), c = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
    var dd = Math.sqrt(Math.pow(max[0] - min[0], 2) + Math.pow(max[1] - min[1], 2) + Math.pow(max[2] - min[2], 2));
    var v = BV.vista({ obraId: obra, nome: "3D — " + amb.nome, criadoEm: new Date().toISOString(), completa: false, camera: { pos: [c[0] + dd, c[1] + dd, c[2] + dd], alvo: c, up: [0, 1, 0], fov: HP().K2.fov3d } });
    if (!v) return null;
    var exist = []; try { exist = arr(St.listar(eid, "bim_vistas")).filter(function (x) { return x && x.hid3d && x.hid3d.ambiente === amb.id && String(x.obraId || "") === String(obra || ""); }); } catch (e2) { exist = []; }
    if (exist[0]) v.id = exist[0].id;
    v.hid3d = { ambiente: amb.id, nome: amb.nome, min: min, max: max };
    var salvo = null; try { salvo = St.salvar(eid, "bim_vistas", v); } catch (e3) { salvo = null; }
    try { if (G && G._bimVistaRender) G._bimVistaRender(); if (G && G._nivArvore) G._nivArvore(); } catch (e4) { /* sem navegador */ }
    return salvo;
  }
  function reabrir3d(v) {
    var B = global.BIM, h = v && v.hid3d; if (!B || !h) return false;
    try { if (global.Gestao && global.Gestao._bimVxAtivar) global.Gestao._bimVxAtivar("3d"); } catch (e) { /* sem abas */ }
    try { if (B.vistaInstalacoes) B.vistaInstalacoes(true); } catch (e2) { /* sem a vista Instalações */ }
    var ok = false; try { ok = B.caixaCorteEm ? B.caixaCorteEm(h.min, h.max, HP().K2.iso3d) : false; } catch (e3) { ok = false; }
    toast(ok ? "3D — " + h.nome + ": a caixa de corte do cômodo de volta." : "Não consegui reabrir o 3D do ambiente.", ok ? "ok" : "aviso");
    return ok;
  }
  /* o AMBIENTE do BIM (o cômodo desenhado) pelo id: a caixa pelo contorno calculado e a base */
  function ambienteBim(fid) {
    var B = global.BIM, st = null; try { st = B && B.editarEstado ? B.editarEstado() : null; } catch (e) { st = null; }
    var est = st && st.estado, id = txt(fid).replace(/^edit:/, ""), a = arr(est && est.ambientes).filter(function (x) { return x && x.id === id; })[0];
    var ct = a && a.calc ? arr(a.calc.contorno) : []; if (!a || ct.length < HP().K2.minContorno) return null;
    var xs = ct.map(function (q) { return +q.x; }), zs = ct.map(function (q) { return +q.z; });
    return { id: "bim:" + a.id, ambienteBim: a.id, nome: txt(a.nome || "Ambiente").toUpperCase(), x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), z0: Math.min.apply(null, zs), z1: Math.max.apply(null, zs),
             base: a.calc && isFinite(+a.calc.base) ? +a.calc.base : null };
  }
  /* o contexto da tela a partir do que está aberto (para a ação do ambiente, fora da tela Gerar pranchas) */
  function ctxAtual() {
    var B = global.BIM, st = null; try { st = B && B.editarEstado ? B.editarEstado() : null; } catch (e) { st = null; }
    var em = {}, ob = {}, logo = null, G = global.Gestao, pavs = [];
    try { if (global.Empresa && global.Empresa.dados) em = global.Empresa.dados() || {}; if (global.Empresa && global.Empresa.logo) logo = global.Empresa.logo(); } catch (e1) {}
    try { if (G && G._bimSel && global.Store && global.Auth) ob = global.Store.obter(global.Auth.empresaId(), "obras", G._bimSel) || {}; } catch (e2) {}
    try { arr(global.BimEdit && global.BimEdit.niveisAtuais ? global.BimEdit.niveisAtuais() : []).forEach(function (n) { if (n && isFinite(n.elevacao) && !/terreno|funda|sondag|cobertura|telhado/i.test(n.nome || "")) pavs.push({ nome: n.nome || "Nível", cota: n.elevacao }); }); } catch (e3) {}
    var R = global.HidCalcUI && global.HidCalcUI.estado ? global.HidCalcUI.estado.resultado : null;
    if (R && global.HidCalcUI.resultadoDocumentos) R = global.HidCalcUI.resultadoDocumentos();   /* a folha leva o DN do desenho (conferência), nunca o calculado */
    return { resultado: R, modelo: st ? { estado: st.estado, avaliarFam: B.familiaAvaliar } : null, pavimentos: pavs, empresa: em, obra: ob, logo: logo,
             obraKey: String((G && G._bimSel) || "geral"), obraId: String((G && G._bimSel) || "") };
  }
  /* o contexto guardado (tela aberta, 3D do ambiente) → o mesmo com o cálculo e o modelo DE AGORA: cada arquivo sai de uma versão só */
  function obraMudou(ctx) { var G = global.Gestao; return String((ctx && ctx.obraId) || "") !== String((G && G._bimSel) || ""); }
  var MSG_OBRA = "A obra aberta mudou desde o pedido: pedido cancelado, nada foi salvo. Abra a obra certa e peça de novo.";
  /* mesma obra: o contexto INTEIRO é lido de novo (pavimentos, obra, carimbo, cálculo e modelo). Obra trocada → null */
  function ctxFresco(ctx) {
    var C = global.HidCalcUI;
    if (!ctx) return ctx;
    if (obraMudou(ctx)) { toast(MSG_OBRA, "aviso"); return null; }
    if (!C || !C.resultadoDocumentos || !C.estado || !C.estado.resultado) return ctx;
    var agora = ctxAtual();
    if (!agora.resultado) return ctx;
    var cx = {}, k; for (k in ctx) if (Object.prototype.hasOwnProperty.call(ctx, k)) cx[k] = ctx[k];
    for (k in agora) if (Object.prototype.hasOwnProperty.call(agora, k) && (k !== "modelo" || agora.modelo)) cx[k] = agora[k];
    return cx;
  }
  /* "Para a prancha": a perspectiva SÓ deste ambiente, numa folha do registro "Perspectivas do hidrossanitário" */
  function paraPrancha(amb, ctx) {
    ctx = ctx || ctxAtual();
    if (obraMudou(ctx)) { toast(MSG_OBRA, "aviso"); return null; }
    if (!ctx.resultado) { toast("Dimensione primeiro (Instalações › Dimensionar): a perspectiva leva os DN do cálculo.", "aviso"); return null; }
    var tvH = global.HidCalcUI && global.HidCalcUI.travaDn ? global.HidCalcUI.travaDn() : null;   /* #87: DN do modelo ≠ calculado → nada sai */
    if (tvH && tvH.bloqueia) { if (!(global.HidCalcUI.porta && global.HidCalcUI.porta(function () { paraPrancha(amb, ctx); }, "levar a perspectiva para a prancha"))) toast(tvH.texto, "aviso"); return null; }
    ctx = ctxFresco(ctx);
    if (amb.ambienteBim && global.BIM && global.BIM.editarEstado) {   /* o ambiente é reachado pelo id: nome e contorno de agora */
      var ambAgora = ambienteBim(amb.ambienteBim);
      if (!ambAgora) { toast("O ambiente " + amb.nome + " não existe mais no modelo: nada foi salvo.", "aviso"); return null; }
      amb = ambAgora;
    }
    var c = lerMemoria(ctx.obraKey), cj = {};
    HP().CONJUNTOS.forEach(function (k) { cj[k] = k === "perspectivas"; });
    c.conjuntos = cj; c.perspectiva = { vista: c.perspectiva.vista, ambientes: [amb.nome] };
    var cx = {}; for (var k in ctx) if (Object.prototype.hasOwnProperty.call(ctx, k)) cx[k] = ctx[k];
    cx.ambientes = [amb];
    var r = HP().gerar(ctx.resultado, ctx.modelo, opcoesDe(cx, c));
    if (!r || !r.ok) { toast("A perspectiva não saiu: " + arr(r && r.avisos).join(" "), "aviso"); return r; }
    r.folhas = r.folhas.filter(function (f) { return f.tipo === "perspectiva"; });
    r.folhas.forEach(function (f) { f.id = "persp-" + amb.id; });
    if (!r.folhas.length) { toast("Sem tubulação neste ambiente para a perspectiva.", "aviso"); return r; }
    r.abas = abrirNasAbas(r, cx, { origem: "hidro-perspectiva", nome: "Perspectivas do hidrossanitário", mesclar: true });
    toast("Perspectiva de " + amb.nome + " na folha (aba de folha do BIM).", "ok");
    return r;
  }
  /* PERFIL LONGITUDINAL (28/12/2026, js/hidperfil.js): riscou o caminho, a folha abre. Não pede o Dimensionar: o tubo do modelo já traz DN e cota, e a proposta não tem tubo nenhum; com cálculo
     aberto, o caimento mínimo e o DN são os dele. A3 e A4 não comportam a planta mais o perfil em escala de obra: sai em A2 */
  function perfilDesenho(refId) {
    var P = HP(), ctx = ctxAtual(), c, cj = {}, r; if (!P || !ctx.modelo) return null;
    c = lerMemoria(ctx.obraKey); P.CONJUNTOS.forEach(function (k) { cj[k] = k === "analista"; }); c.conjuntos = cj; if (!/^A[0-2]$/.test(txt(c.formato))) c.formato = "A2";
    c.prefixo = "PL"; var op = opcoesDe(ctx, c); op.soPerfil = refId;
    try { r = P.gerar(ctx.resultado || { ok: true, sistemas: {} }, ctx.modelo, op); } catch (e) { toast("A folha do perfil não saiu: " + (e && e.message || e), "erro"); return null; }
    var pre = "perfil-" + refId; r.folhas = arr(r.folhas).filter(function (f) { return f.id === pre || f.id.indexOf(pre + "-") === 0; });
    r.ctx = ctx; return r;
  }
  function perfilNaFolha(refId) {
    var r = perfilDesenho(refId), ctx = r && r.ctx; if (!r) return null;
    if (!r.folhas.length) { toast("A folha do perfil não saiu: " + arr(r.avisos).join(" "), "aviso"); return r; }
    r.abas = abrirNasAbas(r, ctx, { origem: "hidro-perfil", nome: "Perfis longitudinais", mesclar: true });
    return r;
  }
  /* a seção "Hidrossanitário" nas Propriedades do AMBIENTE selecionado (clique na planta, no corte ou no 3D) */
  function secaoAmbiente(fid) {
    var a = ambienteBim(fid); if (!a) return [];
    return [{ nome: "Hidrossanitário", params: [
      { id: "hid-3d-amb", rotulo: "3D do ambiente", tipo: "botao", rotuloBotao: "Abrir 3D do ambiente", fn: function () { abrir3dAmbiente(a, ctxAtual(), { salvar: true }); } },
      { id: "hid-3d-prancha", rotulo: "Perspectiva", tipo: "botao", rotuloBotao: "Para a prancha", fn: function () { paraPrancha(a); } },
      /* HIDRO-3D: as VISTAS salvas no sistema (a prancha só as coloca) */
      { id: "hid-vista-iso", rotulo: "Vista", tipo: "botao", rotuloBotao: "Isométrico do ambiente", fn: function () { if (global.HidVistaIsoUI) global.HidVistaIsoUI.isometrico(a, ctxAtual()); } },
      { id: "hid-vista-planta", rotulo: "Vista", tipo: "botao", rotuloBotao: "Planta do ambiente", fn: function () { if (global.HidVistaIsoUI) global.HidVistaIsoUI.planta(a, ctxAtual()); } }] }];
  }

  /* fecha o .zip com os documentos; se algum documento não puder sair, as pranchas não se perdem: baixam soltas, com o motivo na tela */
  function pacoteZip(r, c) {
    var D = global.HidDocumentosUI, soltas = function (m) { arr(r.paraZip).forEach(function (a) { baixar(a.nome, a.dados, a.mime); }); toast("O .zip não saiu: " + m + ". As pranchas foram baixadas sem ele.", "aviso"); return null; };
    if (!D || !D.pacote) return Promise.resolve(soltas("a tela de documentos não carregou"));
    return D.pacote({ rev: c.revisao || "R00", descricao: c.descricaoRevisao || "", portal: /^https:\/\/\S+$/i.test(txt(c.qr)) ? c.qr : "", pranchasProntas: { folhas: r.folhas, arquivos: r.paraZip } }).then(function (u) {
      if (!u.zip) return soltas("o navegador não deixou baixar");
      r.arquivos.push(u.zip); r.zip = u; toast("Pasta .zip pronta com " + u.arquivos.length + " arquivos" + (u.avisos.length ? ". Atenção: " + u.avisos.slice(0, 2).join("; ") : "") + ".", u.avisos.length ? "aviso" : "ok"); return u;   // hid:ok os dois primeiros avisos cabem no recado
    }, function (e) { return soltas(e && e.message ? e.message : String(e)); });
  }
  var EM_CURSO = false;   /* uma geração de pranchas por vez (gerarComBarra) */
  /* ⚠ 28/12/2026 (projeto real: a escala em 1:20, guardada de outra vez, e a folha saindo com metade vazia): escala fixa deixando a planta menor do que o Automático daria
     é dito ao lado do campo, com a troca em um clique. Pura: devolve o HTML da linha, "" quando não há o que avisar */
  function dicaEscala(fixa, auto) {
    var f = Number(fixa), a = Number(auto); if (!(f > 0) || !(a > 0) || !(a < f)) return "";
    return "Automática sairia 1:" + a + ' e ocuparia a folha. <a href="#" data-hpr="escauto">Usar Automática</a>';
  }
  var VEZ_ESC = 0;
  /* roda o preparo do motor (alguns segundos): só com escala fixa escolhida, depois de a tela aparecer, e nunca durante uma geração (o estado do motor é um só) */
  function conferirEscala(el, ctx, cfg) {
    var sel = el.querySelector('[data-hpr="escala"]'), dica = el.querySelector('[data-hpr="escdica"]'); if (!sel || !dica) return;
    var P = HP(), vez = ++VEZ_ESC; dica.innerHTML = "";
    if (sel.value === "auto" || !P || !P.escalaAutomatica || !ctx || !ctx.resultado) return;
    dica.textContent = "Conferindo a escala automática…";
    setTimeout(function () {
      if (vez !== VEZ_ESC || EM_CURSO || !el.parentNode) return;
      var auto = null; try { auto = P.escalaAutomatica(ctx.resultado, ctx.modelo, opcoesDe(ctx, configDaTela(el.parentNode, cfg))); } catch (e) { auto = null; }
      dica.innerHTML = dicaEscala(sel.value, auto);
    }, 60);
  }
  function abrir(ctx) {
    try { precarregarIcones(); } catch (eI) { /* sem ícone: vetorial */ }
    var U = global.UI; if (!U || !U.modal) return false;
    var cfg = lerMemoria(ctx.obraKey);
    U.modal("Gerar pranchas — hidrossanitário", html(ctx, cfg), [
      { texto: "Cancelar", classe: "ghost", onClick: function () { U.fecharModal(); } },
      { texto: "Padrão", onClick: function () { gravarMemoria(ctx.obraKey, HP().configPadrao()); U.fecharModal(); abrir(ctx); } },
      { texto: "Gerar com pasta .zip", onClick: function () { var z = global.document.querySelector('[data-hpr-out="zip"]'); if (z) z.checked = true; return gerarDaTela(); } },   /* a caixa do .zip fica no fim da tela, fora da vista: o botão é o atalho dela */
      { texto: "Gerar pranchas", classe: "primary", onClick: function () { return gerarDaTela(); } }
    ]);
    function gerarDaTela() {
        var raiz = global.document.querySelector('[data-hpr="tela"]').parentNode, c = configDaTela(raiz, cfg), msg = raiz.querySelector('[data-hpr="msg"]');
        var sa = {}; Array.prototype.forEach.call(raiz.querySelectorAll("[data-hpr-out]"), function (e) { sa[e.getAttribute("data-hpr-out")] = !!e.checked; });
        var BCU = global.BimCadUI, qCad = BCU && BCU.lerQ ? BCU.lerQ(raiz) : null, r0 = ULTIMO ? ULTIMO.r : null;   /* opções do CAD/DWG lidas ANTES + a geração anterior (nunca reaproveitada) */
        /* o modelo pode ter mudado desde que a tela abriu: a trava confere de novo e a geração lê o cálculo de agora */
        if (obraMudou(ctx)) { U.fecharModal(); toast(MSG_OBRA, "aviso"); return; }
        var CU = global.HidCalcUI, tvG = CU && CU.travaDn ? CU.travaDn() : null;
        if (tvG && tvG.bloqueia) { U.fecharModal(); if (!(CU.porta && CU.porta(function () { var cxP = ctxFresco(ctx); if (cxP) abrir(cxP); }, "gerar as pranchas"))) toast(tvG.texto, "aviso"); return; }
        var ctxG = ctxFresco(ctx);
        VEZ_ESC++;   /* a conferência da escala que estiver na fila não roda */
        if (EM_CURSO) return;   /* o clique duplo não começa uma segunda geração por cima da primeira (o estado do motor é um só) */
        EM_CURSO = true;
        var bar = null; try { if (U.progresso && msg) bar = U.progresso(msg, { titulo: "Gerando as pranchas", etapas: [{ id: "g", peso: 1, rotulo: "Pranchas" }] }); } catch (eB) { bar = null; }
        var pr = function (f, t) { if (bar) bar.etapa("g", f, t); else if (msg) msg.textContent = t + " · " + Math.round(f * 100) + "%"; };
        var fimErro = function (e) { EM_CURSO = false; var t = "Não gerou: " + (e && e.message ? e.message : String(e)); if (bar) bar.erro(t); else if (msg) msg.textContent = t; };
        return gerarComBarra(ctxG, c, sa, pr).then(function (r) {
          if (!sa.zip || !r || !r.ok || !r.paraZip) return r;
          pr(1, "Montando o .zip: memoriais, planilhas e orçamento");
          return pacoteZip(r, c).then(function () { return r; });
        }).then(function (r) { EM_CURSO = false; if (bar) bar.fim(); depois(r); }, fimErro);
        function depois(r) {
        if (qCad && (qCad.cad || qCad.dwg)) { try { BCU.aposGerarHidro(qCad, r0, HidPranchasUI); } catch (eCad) { toast("O CAD não saiu: " + (eCad && eCad.message || eCad), "aviso"); } }
        if (!r || !r.ok) { if (msg) msg.textContent = "Não gerou: " + arr(r && r.avisos).join(" "); return; }
        U.fecharModal();
        var v = r.verificacao || {};
        toast(r.folhas.length + " folha(s) geradas · sobreposição: texto×texto " + v.sobreposicoes + ", rótulo×tubo " + v.rotuloTubo + ", rótulo×cota " + v.rotuloCota + (arr(r.avisos).length ? " · " + r.avisos.length + " aviso(s)" : "") + (arr(r.confirmar).length ? " · " + r.confirmar.length + " item(ns) a confirmar (ver Gerar pranchas ou o memorial)" : "") + ((r.auditoria && r.auditoria.reprovadas) ? " · " + r.auditoria.reprovadas + " folha(s) reprovada(s) pelo auditor" : "") + (r.liberado === false ? " · conferir antes de emitir" : ""), (v.sobreposicoes || v.rotuloTubo || v.rotuloCota || r.liberado === false) ? "aviso" : "ok");
        }
    }
    var el = global.document.querySelector('[data-hpr="tela"]');
    try { if (el && global.BimCadUI && global.BimCadUI.ligar) { var xd = el.parentNode.querySelector('[data-hpr-out="dxf"]'); if (xd) xd.checked = false; global.BimCadUI.ligar(el.parentNode, "bcad"); } } catch (eLg) { /* sem a sonda do DWG: as opções ficam como vieram */ }
    if (el) el.addEventListener("change", function (e) { var c = e.target, n0 = c && c.getAttribute ? c.getAttribute("data-hpr") : ""; if (n0 === "escala" || n0 === "formato" || (c && c.getAttribute && c.getAttribute("data-hpr-cj"))) conferirEscala(el, ctx, cfg); });
    if (el) conferirEscala(el, ctx, cfg);
    if (el) el.onclick = function (e) {
      var au = e.target.closest ? e.target.closest('[data-hpr="escauto"]') : null;
      if (au) { e.preventDefault(); el.querySelector('[data-hpr="escala"]').value = "auto"; conferirEscala(el, ctx, cfg); return; }
      var b = e.target.closest ? e.target.closest("[data-hpr-3d]") : null; if (!b) return;
      var id = b.getAttribute("data-hpr-3d"), a = ambientesDoCtx(ctx).filter(function (x) { return x.id === id; })[0];
      if (a) abrir3dAmbiente(a, ctx);
    };
    if (el) el.addEventListener("change", function (e) { var c = e.target; if (c && c.getAttribute && c.getAttribute("data-hpr-chsis")) gravarSisChamada(el, c.getAttribute("data-hpr-chsis")); });
    return true;
  }

  var HidPranchasUI = { perfilNaFolha: perfilNaFolha, perfilDesenho: perfilDesenho, carregarFiguras: carregarFiguras, precarregarIcones: precarregarIcones, abrir: abrir, gerar: gerar, gerarComBarra: gerarComBarra, montar: montar, comDesenho: comDesenho, errosCalculoHtml: errosCalculoHtml, regerar: regerar, abrir3dAmbiente: abrir3dAmbiente, reabrir3d: reabrir3d, secaoAmbiente: secaoAmbiente, paraPrancha: paraPrancha, ultimo: function () { return ULTIMO; },
    _int: { dicaEscala: dicaEscala, cacheFotos: function () { return CACHE_FOTOS; }, nIcones: function () { return Object.keys(ICONES_J).length; }, ambienteBim: ambienteBim, ctxAtual: ctxAtual, chamadasDoModelo: chamadasDoModelo, ambientesDoCtx: ambientesDoCtx, opcoesDe: opcoesDe, sisChamada: sisChamada, gravarSisChamada: gravarSisChamada, salvarVista3d: salvarVista3d, chave: chave, lerMemoria: lerMemoria, gravarMemoria: gravarMemoria, opcoesDe: opcoesDe, registroFolhas: registroFolhas, sistemasDoResultado: sistemasDoResultado, ambientesDoCtx: ambientesDoCtx, configDaTela: configDaTela, html: html, dataUrlSvg: dataUrlSvg } };
  global.HidPranchasUI = HidPranchasUI;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPranchasUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
