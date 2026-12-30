/* =====================================================================
 * biminstui.js — a TELA das instalações do modelador (fase B5)
 *
 * O motor é o js/biminst.js (puro). Aqui: a aba "Instalações" da fita (só
 * com a prévia `?previa=modelador`, js/bimprevia.js), o traçado no 3D (o
 * js/bim.js chama clique() com o ponto do plano de trabalho), as malhas
 * (o js/bim.js chama malhas() no replay), as Propriedades da ferramenta e
 * do trecho selecionado, e o painel "Instalações" (quantitativo por
 * sistema, material e DN com a composição SINAPI de cada linha).
 *
 * Tudo o que nasce aqui é uma OP do editor (trecho, peça, instAlterar): o
 * Desfazer, o salvar com a obra e o orçamento do modelo vêm de graça.
 * ===================================================================== */
(function (global) {
  "use strict";

  function BI() { return global.BimInst; }
  function B() { return global.BIM; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n, c) { var U = global.Util; return U && U.fmtNum ? U.fmtNum(n, c == null ? 2 : c) : String(Math.round(Number(n || 0) * 100) / 100).replace(".", ","); }
  function num(v, d) { var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function status(t) { try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} }
  /* o sistema da ferramenta escoa por gravidade (esgoto, pluvial) */
  function arrL(a) { return Array.isArray(a) ? a : []; }
  function S0g(c) { var I = BI(); return !!(c && I && I.SISTEMAS[c.sistema] && I.SISTEMAS[c.sistema].gravidade); }
  function toast(t, k) { try { if (global.UI && UI.toast) UI.toast(t, k || "info"); } catch (e) {} }

  /* cota inicial padrão (m, a partir do nível): água a 60 cm (sub-ramal na
     parede), esgoto e pluvial 30–40 cm abaixo do piso, ventilação, eletroduto
     e duto no alto (laje/forro). Só o ponto de partida — o usuário muda. */
  var COTA_PADRAO = { agua_fria: 0.60, agua_quente: 0.60, esgoto: -0.30, ventilacao: 2.50, pluvial: -0.40, eletrica: 2.75, ar: 2.60, bandeja: 2.70 };   /* P12: eletrocalha no alto */

  /* =====================================================================
   * P12 — INSTALAÇÕES II na tela (plano do BIM §4 P12)
   *   A) Acessório de tubo (registro/válvula): ferramenta "Acessório de tubo"
   *      — clique no tubo e ele é DIVIDIDO (op `acessorio`, js/biminst.js);
   *      tomada, interruptor, luminária e quadro: famílias RA com conector.
   *      Tubos/eletrodutos/eletrocalhas PARALELOS: Propriedades do trecho.
   *   B) Eletrocalha (ferramenta de traçado), Verificar sistemas, Mostrar
   *      desconexões, nome e numeração de sistema (Propriedades do trecho).
   *   C) Legenda de tubulação por sistema e DN (na planta 2D, ligável) e a
   *      tabela de peças MEP (local; a da P5 a substitui) com .xlsx.
   * Tudo só com a prévia `?previa=modelador`; tudo vira op (desfaz/refaz).
   * ===================================================================== */
  function P12(U) {
    var FAMS_AC = ["ra-registro-gaveta", "ra-registro-esfera", "ra-registro-pressao", "ra-valvula-retencao"];
    U.FAMS_ACESSORIO = FAMS_AC;
    U._p12 = { acFam: "ra-registro-gaveta", acTipo: "", n: 1, esp: 0.15, lado: 1 };
    function famRA(id) { try { return global.FamiliasRA ? global.FamiliasRA.obter(id, true) : null; } catch (e) { return null; } }
    /* LOTE 3-5 (revisão 13/11): tipo `legado` (fora do conjunto enxuto, js/hidfamilias.js enxugar) sai da lista — menos o tipo ATUAL da peça,
       que continua aparecendo (projeto salvo com ele abre e mostra o tipo certo) */
    function tiposDe(famId, atual) {
      var f = famRA(famId), out = f ? f.tipos.filter(function (t) { return !t.legado || t.id === atual; }).map(function (t) { return { id: t.id, rotulo: t.nome }; }) : [];
      /* PENDÊNCIAS FINAIS (18/10/2026), só com a prévia hidro: os tipos do motor que a família do master não lista — o registro de
         gaveta de PVC soldável (opcional, sem SINAPI) e a retenção de PVC (pressurização) */
      var Pv = global.BimPrevia, I = BI(), A = I && I.ACESSORIOS && I.ACESSORIO_DA_FAM ? I.ACESSORIOS[I.ACESSORIO_DA_FAM[famId]] : null;
      if (A && Pv && Pv.hidro && Pv.hidro()) Object.keys(A.variantes).forEach(function (v) { if (!out.some(function (t) { return t.id === v; })) out.push({ id: v, rotulo: A.variantes[v].rot.charAt(0).toUpperCase() + A.variantes[v].rot.slice(1) + (A.variantes[v].semSinapi ? " — sem SINAPI (referência de mercado)" : "") }); });
      return out;
    }
    function famAvalTela() { var b = B(); return b && b.familiaAvaliar ? function (f, t, i) { return b.familiaAvaliar(f, t, i); } : null; }
    function ro(id, rot, v, motivo) { return { id: id, rotulo: rot, leitura: true, valor: v == null || v === "" ? "—" : v, motivo: motivo }; }
    function reconstruir() { var b = B(); try { if (b && b.editarReconstruir) b.editarReconstruir(); } catch (e) {} }

    U.legendaLigada = function () { return !!U._legenda; };

    /* ------------------------------------------------ a fita (gancho P12 em js/gestao.js) */
    U.registrarP12 = function (reg, G) {
      U._G = G || U._G;
      var R = global.BimRibbon; if (!U.ativo() || !R || !reg) return false;
      R.acrescentar("instalacoes", "Instalações", "Acessórios e dispositivos", [
        { id: "hid-perfil", rotulo: "Perfil\nlongitudinal", icone: "regua", grande: true, dica: "Risque o caminho na planta, clicando os pontos (Enter termina): sai a folha com a planta do caminho, o perfil em escala com caixas, caimento, profundidade e cotas, e os quadros. Passando por cima do tubo, lê o projeto; em lugar sem tubo, sai como proposta." },
        { id: "ele-perfil", rotulo: "Perfil\nelétrico", icone: "regua", grande: true, dica: "Linha elétrica enterrada: risque o caminho na planta (Enter termina). Abre o perfil com as caixas de passagem, o eletroduto, os circuitos, a profundidade e os cruzamentos, conferidos pela NBR 5410. A folha sai nas pranchas elétricas." },
        { id: "linha-ref", rotulo: "Linha de\nreferência", icone: "eixo", grande: true, tipo: "alterna", dica: "Linha tracejada de referência (RP): puxe a linha primeiro; depois, com o Tubo, clique no aparelho e no destino — o tubo segue a linha (1ª opção da prévia). Vale para esgoto e água; não entra em orçamento." },
        { id: "acessorio-tubo", rotulo: "Acessório\nde tubo", icone: "alvo", grande: true, tipo: "alterna", dica: "Registro de gaveta, de esfera, de pressão ou válvula de retenção: clique NO TUBO — ele é dividido e o registro entra no quantitativo com o código SINAPI do mapa (ou pendente)." },
        { id: "dispositivo-eletrico", rotulo: "Tomada e\ninterruptor", icone: "ima", grande: true, dica: "Tomada 2P+T e interruptor (famílias RA com o ponto de ligação do eletroduto). Altura de montagem em Propriedades; a faixa SINAPI (baixa, média, alta) sai dela." },
        { id: "luminaria-mep", rotulo: "Luminária", icone: "estrela", grande: true, dica: "Luminária de teto (plafon LED, spot PAR20, painel 60×60) nos tipos que a SINAPI orça; o eletroduto chega por cima." },
        { id: "quadro-eletrico", rotulo: "Quadro de\ndistribuição", icone: "grade", grande: true, dica: "Quadro de distribuição (PVC de embutir, QDL de PVC ou aço com barramento), com o ponto de entrada do eletroduto." },
        { id: "eletrocalha", rotulo: "Eletrocalha", icone: "regua", grande: true, tipo: "alterna", dica: "Bandeja de cabos (eletrocalha lisa ou perfurada): largura 50 a 800 mm, altura 50 mm, orçada em metro (a emenda já está na composição); curva e tê horizontais 90° e redução saem sozinhos." }
      ]);
      R.acrescentar("instalacoes", "Instalações", "Sistemas", [
        { id: "verificar-sistemas", rotulo: "Verificar\nsistemas", icone: "checklist", grande: true, dica: "Pontas soltas, pontos de aparelho sem tubo, sistemas diferentes se tocando e inclinação abaixo da mínima (NBR 8160/10844) — numa lista, com o lugar de cada um." },
        { id: "desconexoes", rotulo: "Mostrar\ndesconexões", icone: "olho", grande: true, tipo: "alterna", dica: "Marca no 3D, em vermelho, cada ponta de tubo e cada ponto de ligação que ficou sem ligação." },
        { id: "legenda-mep", rotulo: "Legenda de\ntubulação", icone: "lista", grande: true, tipo: "alterna", dica: "Legenda por sistema e DN na planta baixa (cor do sistema, abreviatura e os diâmetros usados)." },
        { id: "tabela-mep", rotulo: "Tabela de\npeças", icone: "tabela", grande: true, dica: "Tabela de peças das instalações (tubos, conexões, acessórios, dispositivos): sistema, tamanho, comprimento e código SINAPI — e o .xlsx." }
      ]);
      ["acessorio-tubo", "eletrocalha", "desconexoes", "legenda-mep", "linha-ref"].forEach(function (k) { if (R._EXCLUSIVOS && R._EXCLUSIVOS.indexOf(k) < 0 && (k === "acessorio-tubo" || k === "eletrocalha" || k === "linha-ref")) R._EXCLUSIVOS.push(k); });
      reg["linha-ref"] = function (e) { if (e && e.ligado === false) { var b = B(); if (b && b.editarArmar) b.editarArmar(null); U.cfg = null; return true; } return U.armar("linha-ref"); };   /* F3 */
      reg["hid-perfil"] = function () { return U.armar("linha-ref", { perfil: true }); };   /* PERFIL LONGITUDINAL (js/hidperfil.js): risca com a mesma ferramenta da linha de referência */
      /* os motores do perfil (HidPerfil, a projeção) moram no grupo "hidro", carregado sob demanda: sem esperar, o projeto só elétrico não tirava o perfil */
      reg["ele-perfil"] = function () {
        var arma = function () { U.armar("linha-ref", { perfil: true, eletrico: true }); }, Cg = global.Carregar;
        if (global.HidPerfil) { arma(); return true; }
        if (!Cg || !Cg.grupo) { toast("O motor do perfil não carregou.", "erro"); return false; }
        Cg.grupo("hidro").then(arma, function () { toast("Não consegui carregar o motor do perfil (sem internet?). Tente de novo.", "erro"); }); return true;
      };
      reg["componentes"] = function (e) { if (!global.HidComponentesUI) return false; return HidComponentesUI.alternar(e, U._G); };   /* frente 3: o painel Componentes */
      reg["acessorio-tubo"] = function (e) { if (e && e.ligado === false) { var b = B(); if (b && b.editarArmar) b.editarArmar(null); U.cfg = null; return true; } return U.armar("acessorio", { famId: U._p12.acFam, tipoId: U._p12.acTipo }); };
      reg["eletrocalha"] = function (e) { if (e && e.ligado === false) { var b = B(); if (b && b.editarArmar) b.editarArmar(null); U.cfg = null; return true; } return U.armar("eletrocalha"); };
      reg["dispositivo-eletrico"] = function () { return U.colocarFamilia("ra-tomada", "t10"); };
      reg["luminaria-mep"] = function () { return U.colocarFamilia("ra-luminaria", "pq18e"); };
      reg["quadro-eletrico"] = function () { return U.colocarFamilia(global.FamiliasRA && FamiliasRA.obter("ele-quadro", true) ? "ele-quadro" : "ra-quadro-distribuicao", global.FamiliasRA && FamiliasRA.obter("ele-quadro", true) ? "pvc-12" : "pvc6"); };   // eletrica-v2 L6: o quadro novo (dispositivos montados pelo projeto); sem ele, o antigo
      reg["verificar-sistemas"] = function () { U.verificarSistemas(); return true; };
      reg["desconexoes"] = function (e) { U.alternarDesconexoes(!(e && e.ligado === false)); return true; };
      reg["legenda-mep"] = function (e) { U.legendaPlanta(!(e && e.ligado === false)); return true; };
      reg["tabela-mep"] = function () { U._tabela = true; U.abrirPainel(); return true; };
      return true;
    };

    /* ------------------------------------------------ ACESSÓRIO NO TUBO */
    /* face a face = a distância entre os dois conectores da família avaliada no DN do tubo */
    U.comprimentoAcessorio = function (famAval, famId, tipoId, dn) {
      var I = BI(), av = typeof famAval === "function" ? famAval(famId, tipoId, { DN: dn }) : null;
      if (!av || !av.conectores || av.conectores.length < 2) return I.ACESSORIO_PADRAO;
      var a = av.conectores[0], b = av.conectores[1], L = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z));
      return r4(Math.min(I.ACESSORIO_MAX, Math.max(I.ACESSORIO_MIN, L)));
    };
    /* a op que põe o acessório no ponto do trecho mais perto de `p` (em planta). Puro: estado e ops na mão. */
    U.opAcessorio = function (estado, famAval, trechoId, p, famId, tipoId, ops) {
      var I = BI(), A = I.ACESSORIOS[I.ACESSORIO_DA_FAM[famId]];
      if (!A) return { ok: false, motivo: "Família de acessório desconhecida: " + famId + "." };
      var t = ((estado && estado.instalacoes && estado.instalacoes.trechos) || []).filter(function (x) { return x.id === trechoId; })[0];
      if (!t) return { ok: false, motivo: "Escolha um tubo (clique em cima dele)." };
      var M = I.MATERIAIS[t.material] || {};
      if (A.sistemas.indexOf(t.sistema) < 0 || M.secao || M.flexivel) return { ok: false, motivo: A.nome + " é de tubo de água (fria ou quente): este trecho é de " + I.SISTEMAS[t.sistema].nome.toLowerCase() + "." };
      var L = U.comprimentoAcessorio(famAval, famId, tipoId, t.dn), Lt = t.comprimento;
      var folga = L / 2 + I.TOL + 0.005;
      if (Lt < 2 * folga) return { ok: false, motivo: "O trecho " + t.id + " (" + fmt(Lt, 3) + " m) é curto demais para o " + A.nome.toLowerCase() + " (" + fmt(L, 3) + " m de face a face)." };
      var tt = 0.5;
      if (!t.vertical && p) {
        var dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, L2 = dx * dx + dz * dz;
        if (L2 > 0) tt = ((p.x - t.p1.x) * dx + (p.z - t.p1.z) * dz) / L2;
      }
      tt = Math.max(folga / Lt, Math.min(1 - folga / Lt, tt));
      var q = { x: r6(t.p1.x + (t.p2.x - t.p1.x) * tt), y: r6(t.p1.y + (t.p2.y - t.p1.y) * tt), z: r6(t.p1.z + (t.p2.z - t.p1.z) * tt) };
      var tipos = tiposDe(famId, tipoId), tipo = tipoId && tipos.some(function (x) { return x.id === tipoId; }) ? tipoId : (I.varianteAuto && global.BimPrevia && BimPrevia.hidro && BimPrevia.hidro() ? I.varianteAuto(I.ACESSORIO_DA_FAM[famId], t) : (tipos[0] ? tipos[0].id : Object.keys(A.variantes)[0]));   /* pendências finais: com a prévia hidro, o tipo pelo lugar (embutido/aparente) */
      var o = { op: "acessorio", id: U._proxId("ac", ops), famId: famId, tipoId: tipo, trecho: t.id, novoId: U._proxId("t", ops), x: q.x, y: q.y, z: q.z, comprimento: L };
      return { ok: true, op: o, trecho: t, comprimento: L };
    };
    /* o tubo de água mais perto do clique, em planta (até 25 cm) */
    U._tuboPerto = function (estado, p) {
      var I = BI(), melhor = null, dm = 0.25;
      ((estado && estado.instalacoes && estado.instalacoes.trechos) || []).forEach(function (t) {
        if (I.SISTEMAS[t.sistema].grupo !== "agua") return;
        var dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, L2 = dx * dx + dz * dz, d;
        if (L2 < 1e-9) d = Math.sqrt((p.x - t.p1.x) * (p.x - t.p1.x) + (p.z - t.p1.z) * (p.z - t.p1.z));
        else { var u = Math.max(0, Math.min(1, ((p.x - t.p1.x) * dx + (p.z - t.p1.z) * dz) / L2)), qx = t.p1.x + dx * u, qz = t.p1.z + dz * u; d = Math.sqrt((p.x - qx) * (p.x - qx) + (p.z - qz) * (p.z - qz)); }
        if (d < dm) { dm = d; melhor = t; }
      });
      return melhor;
    };
    U.cliqueAcessorio = function (ctx, p) {
      var c = U.cfg, ed = ctx.edit, est = ed.estado;
      if (!p) { ctx.hint("Não achei o ponto — clique em cima do tubo."); return; }
      var t = U._tuboPerto(est, p);
      if (!t) { ctx.hint("Clique EM CIMA de um tubo de água fria ou quente (a até 25 cm dele, em planta)."); return; }
      var r = U.opAcessorio(est, ctx.famAval, t.id, p, c.famId, c.tipoId, ed.ops);
      if (!r.ok) { ctx.hint(r.motivo); return; }
      ctx.op(r.op);
      ctx.hint(BI().ACESSORIOS[BI().ACESSORIO_DA_FAM[c.famId]].nome + " no trecho " + t.id + " (DN " + t.dn + ", " + fmt(r.comprimento, 3) + " m de face a face): o tubo foi dividido em " + t.id + " e " + r.op.novoId + ". Clique em outro tubo, ou Esc.");
      ctx.marcar();
    };
    U.colocarAcessorioNoMeio = function (trechoId, famId, tipoId) {
      var b = B(), est = b && b.editarEstado ? b.editarEstado() : null; if (!est) return { ok: false, motivo: "O 3D ainda não abriu." };
      var r = U.opAcessorio(est.estado, famAvalTela(), trechoId, null, famId, tipoId, b.editarOps ? b.editarOps() : []);
      if (!r.ok) { status(r.motivo); toast(r.motivo, "aviso"); return r; }
      b.instOp(r.op); status("Registro colocado: o trecho " + trechoId + " virou " + trechoId + " e " + r.op.novoId + ".");
      return r;
    };
    U.dicaAcessorio = function () {
      var c = U.cfg, I = BI(), A = I.ACESSORIOS[I.ACESSORIO_DA_FAM[c.famId]];
      return (A ? A.nome : "Acessório") + ": clique EM CIMA de um tubo de água — ele é dividido e o acessório entra com o código SINAPI do mapa (ou pendente). Esc encerra.";
    };
    U.esquemaAcessorio = function () {
      var c = U.cfg, I = BI(), self = U;
      var fams = FAMS_AC.map(function (id) { var f = famRA(id); return { id: id, rotulo: f ? f.nome : id }; });
      var tipos = tiposDe(c.famId, c.tipoId);
      return { icone: "link", semEditarTipo: true, titulo: "Acessório de tubo",
        secoes: [{ nome: "Acessório", params: [
          { id: "i:famId", rotulo: "Família", tipo: "lista", valor: c.famId, opcoes: fams },
          { id: "i:tipoId", rotulo: "Tipo", tipo: "lista", valor: c.tipoId || (tipos[0] && tipos[0].id), opcoes: tipos },
          { id: "i:cota", rotulo: "Cota do plano de clique (do nível)", unidade: "m", tipo: "numero", passo: "0.05", valor: c.cota },
          ro("i:ac-regra", "Como entra", "divide o tubo", "O tubo some debaixo do corpo do acessório e as duas metades ficam ligadas nas faces dele. Desfazer devolve o tubo inteiro; apagar o registro emenda.") ] },
          { nome: "Orçamento", params: [ro("i:ac-sinapi", "SINAPI", "pelo mapa", "Latão e bronze são roscáveis: o DN do tubo vira a bitola de rosca pela ABNT NBR 5648 (PVC soldável). Outro material, ou sem composição: pendente com o motivo. Os adaptadores soldável × rosca não são deduzidos.")] }],
        onMudar: function (id, valor) { self.mudarCfg(id, valor); if (id === "i:famId" || id === "i:tipoId") { U._p12.acFam = self.cfg.famId; U._p12.acTipo = self.cfg.tipoId; } return self.esquemaFerramenta(); } };
    };

    /* ------------------------------------------------ CONEXÃO MANUAL (frente 3, 27/10/2026)
     * O botão Inserir de uma conexão no painel Componentes arma este modo: o projetista clica num NÓ da rede e a conexão escolhida fica
     * gravada como peça FORÇADA daquele nó (pecaIni/pecaFim do trecho — HidComponentes.opsForcar). A regra de honrar ou não é do motor
     * (BimInst.decidir): serve ao nó → entra; não serve → fica a automática e o aviso diz por quê. */
    U.armarConexaoManual = function (tipo, material) {
      var I = BI(), b = B(), H = global.HidComponentes;
      if (!I || !b || !b.editarArmar || !H) { toast("O visualizador 3D ainda não abriu.", "aviso"); return false; }
      if (!I.PECAS_LINHA || !global.HidPortas || !global.HidPortas.info(tipo)) { toast("Conexão desconhecida: " + tipo + ".", "aviso"); return false; }
      return U.armar("conexao-manual", { tipo: tipo, material: material || "" });
    };
    U.dicaConexaoManual = function () {
      var c = U.cfg, I = BI();
      return "Conexão manual — " + I.nomeConexao(c.tipoConexao, c.matConexao) + ": clique NUM NÓ da rede (onde dois ou mais tubos se encontram). A escolha fica gravada no nó; se não servir (bocas, ângulo ou DN fora do catálogo) o OrçaPRO mantém a automática e avisa o porquê. Esc encerra.";
    };
    U.esquemaConexaoManual = function () {
      var c = U.cfg, I = BI();
      return { icone: "link", semEditarTipo: true, titulo: "Conexão manual",
        secoes: [{ nome: "Conexão", params: [ro("i:cm-tipo", "Peça", I.nomeConexao(c.tipoConexao, c.matConexao)),
          ro("i:cm-mat", "Material do catálogo", (I.MATERIAIS[c.matConexao] || {}).nome || "—", "O DN é o dos tubos do nó; a peça precisa existir nesse DN no catálogo do material."),
          ro("i:cm-como", "Como entra", "grava no nó", "Clique num nó: a peça fica FORÇADA ali. Na Propriedade do nó, \"Voltar ao automático\" desfaz. Ctrl+Z também.")] }] };
    };
    U.cliqueConexaoManual = function (ctx, p) {
      var c = U.cfg, I = BI(), H = global.HidComponentes, ed = ctx.edit, est = ed.estado;
      if (!H || !c) return;
      if (!p) { ctx.hint("Não achei o ponto — clique em cima de um nó da rede."); return; }
      var R = null; try { R = I.rede(est, ctx.famAval); } catch (e) { R = null; }
      var no = H.noEm(R, p);
      if (!no) { ctx.hint("Clique EM CIMA de um nó (onde dois ou mais tubos se encontram, a até 25 cm em planta)."); return; }
      var r = H.opsForcar(est, no, c.tipoConexao);
      if (!r.ok) { ctx.hint(r.motivo); return; }
      ctx.op(r.op);
      var msg = I.nomeConexao(c.tipoConexao, no.material) + " gravada no nó " + no.id + ".";
      try {
        var R2 = I.rede(ctx.edit.estado, ctx.famAval), no2 = H.noEm(R2, no, 0.05), avs = (R2.avisos || []).filter(function (a) { return a.x != null && Math.abs(a.x - no.x) < 0.05 && Math.abs(a.z - no.z) < 0.05 && Math.abs(a.y - no.y) < 0.05; });
        if (no2 && no2.tipo === c.tipoConexao) msg = I.nomeConexao(c.tipoConexao, no.material) + " aplicada no nó " + no.id + ".";
        else if (avs.length) msg = avs[avs.length - 1].texto;
      } catch (e2) {}
      ctx.hint(msg + " Clique em outro nó, ou Esc.");
      ctx.marcar();
    };
    /* o que a Propriedade do nó mostra e faz: "Voltar ao automático" apaga a escolha (um Ctrl+Z desfaz) */
    U.voltarAoAutomatico = function (cxId) {
      var b = B(), I = BI(), H = global.HidComponentes, est = b && b.editarEstado ? b.editarEstado() : null;
      if (!est || !H) return { ok: false, motivo: "O 3D ainda não abriu." };
      var R = U._ultimaRede, no = R && R.conexoes ? R.conexoes.filter(function (x) { return x.id === cxId; })[0] : null;
      if (!no) return { ok: false, motivo: "Não achei o nó." };
      var r = H.opsAutomatico(est.estado, no);
      if (!r.ok) { status(r.motivo); return r; }
      b.instOp(r.op); status("Nó " + cxId + ": voltou à conexão automática.");
      return r;
    };

    /* ------------------------------------------------ Propriedades: acessório e trecho */
    U.propsAcessorio = function (uid, a) {
      var I = BI(), b = B(), est = b.editarEstado(), self = U;
      var sp = I.sinapiDe(I.itemAcessorio(a)), S = I.sistemas(est.estado, b.familiaAvaliar), c = S.de(a.trecho) || S.de(a.novoId);
      var sec = [{ nome: "Identidade", params: [ro("p12:fam", "Família", a.nome), { id: "p12:tipo", rotulo: "Tipo", tipo: "lista", valor: a.variante, opcoes: tiposDe(a.famId, a.variante) },
          ro("p12:sis", "Sistema", I.SISTEMAS[a.sistema].nome), ro("p12:nsis", "Nome do sistema", c ? c.codigo + " — " + c.nome : "—"),
          ro("p12:dn", "DN do tubo", String(a.dn)), ro("p12:ff", "Face a face", fmt(a.comprimento, 3) + " m"), ro("p12:tr", "Trechos", [a.trecho, a.novoId].filter(Boolean).join(" | "), "O tubo foi dividido aqui; apagar o acessório emenda.")] },
        { nome: "Orçamento (SINAPI pelo mapa)", params: sp.status === "ok"
          ? [ro("io:cod", "Composição", sp.codigo + " (" + sp.unidade + ")"), ro("io:desc", "Descrição", sp.descricao, sp.descricao)]
          : [ro("io:pend", "Situação", "pendente", sp.motivo)] },
        { nome: "Ações", params: [{ id: "p12:apagar", rotulo: "Acessório", tipo: "botao", rotuloBotao: "Apagar (emenda o tubo)", fn: function () { b.instOp({ op: "apagar", id: a.id }); } }] }];
      return { daPeca: true, uid: uid, semEditarTipo: true, icone: "link", titulo: a.nome + " (" + a.id + ")", secoes: sec, motivoLeitura: a.avisos.join(" "),
        onMudar: function (pid, valor) { self.mudarP12(uid, pid, valor); return self.props(uid); } };
    };
    U.secoesTrechoP12 = function (t) {
      var I = BI(), b = B(), est = b.editarEstado(), S = I.sistemas(est.estado, b.familiaAvaliar), c = S.de(t.id), out = [], st = U._p12, self = U;
      out.push({ nome: "Sistema", params: [ro("p12:codSis", "Número do sistema", c ? c.codigo : "—", "Trechos ligados (nó, peça ou acessório no meio) são um sistema, numerado por tipo na ordem do modelo."),
        { id: "p12:nomeSis", rotulo: "Nome do sistema", tipo: "texto", valor: c ? c.nome : "" }] });
      var M = I.MATERIAIS[t.material] || {};
      if (I.SISTEMAS[t.sistema].grupo === "agua" && !M.secao && !M.flexivel) out.push({ nome: "Acessório neste tubo", params: [
        { id: "p12:acFam", rotulo: "Família", tipo: "lista", valor: st.acFam, opcoes: FAMS_AC.map(function (id) { var f = famRA(id); return { id: id, rotulo: f ? f.nome : id }; }) },
        { id: "p12:acTipo", rotulo: "Tipo", tipo: "lista", valor: st.acTipo || (tiposDe(st.acFam)[0] || {}).id, opcoes: tiposDe(st.acFam, st.acTipo) },
        { id: "p12:acColocar", rotulo: "No meio do trecho", tipo: "botao", rotuloBotao: "Colocar (divide o tubo)", fn: function () { self.colocarAcessorioNoMeio(t.id, st.acFam, st.acTipo); } }] });
      if (!t.vertical) out.push({ nome: "Paralelos", params: [
        { id: "p12:n", rotulo: "Quantos", tipo: "numero", passo: "1", valor: st.n },
        { id: "p12:esp", rotulo: "Espaçamento (eixo a eixo)", unidade: "m", tipo: "numero", passo: "0.05", valor: st.esp },
        { id: "p12:lado", rotulo: "Lado", tipo: "lista", valor: String(st.lado), opcoes: [{ id: "1", rotulo: "Esquerda do traço" }, { id: "-1", rotulo: "Direita do traço" }] },
        { id: "p12:parCriar", rotulo: "A linha inteira deste trecho", tipo: "botao", rotuloBotao: "Criar paralelos", fn: function () { self.criarParalelos(t.id); } }] });
      return out;
    };
    U.mudarP12 = function (uid, pid, valor) {
      var b = B(), id = String(uid).replace(/^edit:/, ""), k = String(pid).replace(/^p12:/, ""), st = U._p12;
      if (k === "nomeSis") return b.instOp({ op: "instSistema", id: id, nome: String(valor == null ? "" : valor).trim() });
      if (k === "tipo") return b.instOp({ op: "instAlterar", id: id, tipoId: String(valor) });
      if (k === "acFam") { st.acFam = String(valor); st.acTipo = ""; return true; }
      if (k === "acTipo") { st.acTipo = String(valor); return true; }
      if (k === "n") { var n = Math.round(num(valor, 1)); if (n >= 1 && n <= 10) st.n = n; return true; }
      if (k === "esp") { var e = num(valor, 0.15); if (e >= 0.02 && e <= 3) st.esp = e; return true; }
      if (k === "lado") { st.lado = Number(valor) < 0 ? -1 : 1; return true; }
      return false;
    };
    /* PARALELOS: as cópias da linha num LOTE (um Ctrl+Z desfaz todas); os joelhos saem sozinhos */
    U.opsParalelos = function (estado, trechoId, o, ops) {
      var I = BI(), r = I.paralelos(estado, trechoId, o); if (!r.ok) return r;
      var por = {}; estado.instalacoes.trechos.forEach(function (t) { por[t.id] = t; });
      var novas = [], todas = (ops || []).slice();
      r.copias.forEach(function (copia) {
        copia.forEach(function (s) {
          var t = por[s.de], M = I.MATERIAIS[t.material] || {};
          var x = { op: "trecho", id: U._proxId("t", todas), sistema: t.sistema, material: t.material, p1: s.p1, p2: s.p2 };
          if (M.secao === "retangular") { x.larg = t.larg; x.alt = t.alt; if (t.bitola) x.bitola = t.bitola; if (t.iso) x.iso = t.iso; } else x.dn = t.dn;
          ["pn", "classe", "cabo"].forEach(function (k2) { if (t[k2]) x[k2] = t[k2]; });
          if (t.iso && !M.secao) x.iso = t.iso;
          if (!t.aplicacaoAuto) x.aplicacao = t.aplicacao;
          novas.push(x); todas.push(x);
        });
      });
      return { ok: true, ops: novas, lote: { op: "lote", id: "paralelos-" + trechoId + "-" + novas.length + "-" + (todas.length), origem: "instalacoes", pedido: "Paralelos de " + trechoId + " (" + r.copias.length + " × " + r.cadeia.length + " trecho(s))", ops: novas }, cadeia: r.cadeia, avisos: r.avisos };
    };
    U.criarParalelos = function (trechoId) {
      var b = B(), est = b && b.editarEstado ? b.editarEstado() : null; if (!est) return false;
      var st = U._p12, r = U.opsParalelos(est.estado, trechoId, { n: st.n, espacamento: st.esp, lado: st.lado }, b.editarOps ? b.editarOps() : []);
      if (!r.ok) { status(r.motivo); toast(r.motivo, "aviso"); return false; }
      b.editarLote(r.lote);
      status(r.ops.length + " trecho(s) paralelo(s) a " + r.cadeia.join(", ") + (r.avisos.length ? " — " + r.avisos.join("; ") : "") + ". Ctrl+Z desfaz tudo.");
      return true;
    };

    /* ------------------------------------------------ 3D: o corpo do acessório e as desconexões */
    var VERMELHO = "#E0262B";
    U.malhasP12 = function (R, famAval, THREE) {
      var I = BI(), out = [], self = U;
      (R.acessorios || []).forEach(function (a) {
        var av = typeof famAval === "function" ? famAval(a.famId, a.variante, { DN: a.dn }) : null, cor = I.SISTEMAS[a.sistema].cor, ms = [];
        var u = new THREE.Vector3(a.dir.x, a.dir.y, a.dir.z).normalize(), ref = Math.abs(u.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
        var v = ref.clone().sub(u.clone().multiplyScalar(u.dot(ref))).normalize(), w = new THREE.Vector3().crossVectors(u, v);
        var Mx = new THREE.Matrix4().makeBasis(u, v, w).setPosition(a.centro.x, a.centro.y, a.centro.z);
        ((av && av.solidos) || []).forEach(function (s) {
          var m;
          if (s.forma === "caixa") { m = new THREE.Mesh(new THREE.BoxGeometry(s.dx, s.dy, s.dz), self._mat(THREE, cor)); m.position.set(s.x, s.y + s.dy / 2, s.z); }
          else if (s.forma === "cilindro") {
            m = new THREE.Mesh(new THREE.CylinderGeometry(s.raio, s.raio, s.altura, 18), self._mat(THREE, cor));
            if (s.eixo === "x") { m.rotation.z = -Math.PI / 2; m.position.set(s.x + s.altura / 2, s.y, s.z); }
            else if (s.eixo === "z") { m.rotation.x = Math.PI / 2; m.position.set(s.x, s.y, s.z + s.altura / 2); }
            else m.position.set(s.x, s.y + s.altura / 2, s.z);
          } else return;
          m.updateMatrix(); m.applyMatrix4(Mx); ms.push(m);
        });
        /* QUALIDADE VISUAL 1: corpo, castelo e volante/canopla paramétricos (js/biminstgeo.js) no lugar das caixas e cilindros
           da família — o face a face continua o da família (a.comprimento, medido nos conectores dela) */
        if (self._nivelFeito === "baixo" && global.BimInstNivel) ms = self._linhaMalhas(THREE, a.id, null);   /* NÍVEL Baixo: o símbolo de válvula */
        else if (global.HidGeo) {
          try {
            var V0 = I.ACESSORIOS[a.acessorio].variantes[a.variante] || {}, rg = global.HidGeo.registro({ centro: a.centro, dir: a.dir, comprimento: a.comprimento, dn: a.dn, material: a.material, variante: a.variante, acessorio: a.acessorio, varMaterial: V0.material, base: a.base }, { lod: self._lod, frente: global.BimInstColocar ? global.BimInstColocar.frenteAcessorio(a) : null });   /* COLOCAÇÃO: o giro do volante (Espaço) */
            ms = rg.partes.map(function (pt) {
              if (pt.papel === "marca") { var mmA = self.modoCor === "sistema" ? null : self._matMarca(THREE, pt); if (!mmA) return null; var mgA = self._malhaG(THREE, pt.malha, mmA); mgA.userData.semIfc = true; return mgA; }   /* FAMÍLIAS R2: a gravação da marca no registro */
              return self._malhaG(THREE, pt.malha, self._matRegistro(THREE, a.material, a.sistema, pt.acab || pt.papel));
            }).filter(Boolean);
          } catch (eRg) { ms = []; }
        }
        if (!ms.length && self._nivelFeito !== "baixo") {   /* a família não está na biblioteca deste aparelho: o corpo no eixo, honesto */
          var mc = new THREE.Mesh(new THREE.CylinderGeometry(Math.max(a.dn / 1000, 0.015), Math.max(a.dn / 1000, 0.015), a.comprimento, 16), self._mat(THREE, cor));
          mc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), u); mc.position.set(a.centro.x, a.centro.y, a.centro.z); ms.push(mc);
        }
        var sp = I.sinapiDe(I.itemAcessorio(a));
        ms.forEach(function (mm) { mm.userData.instPapel = "acessorio"; mm.userData.instNivel = self._nivelFeito; mm.userData.corProduto = true; });   /* o registro mantém a cor do PRODUTO em qualquer modo (bim.js matBase não o pinta com a cor do sistema) */
        out.push({ id: a.id, ifc: "IFCVALVE", malhas: ms, disciplina: "hidraulica", codigo: sp.codigo || null, nome: a.nome + " · DN " + a.dn + " (" + a.id + ")", qto: { contagem: 1 } });
      });
      if (U._desc) {
        /* QUALIDADE VISUAL 1: a ESFERA vermelha de 12 cm virou um ANEL fino em volta da ponta (marcador discreto), só com a
           vista "problemas" ligada; o aviso continua no painel com Corrigir / Mostrar no 3D. Uma malha por marca (a e2e conta). */
        var G = global.HidGeo, porT = {}; (R.trechos || []).forEach(function (t) { porT[t.id] = t; });
        var marcar = function (p, id, dir, raio) {
          var m;
          if (G) { var mk = G.marcador([p.x, p.y, p.z], dir, raio || 0.01, { lod: self._lod }); m = self._malhaG(THREE, mk.partes[0].malha, self._matAp(THREE, G.aparencia(null, null, "marcador"))); }
          else { m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), self._mat(THREE, VERMELHO)); m.position.set(p.x, p.y, p.z); }
          m.userData.desconexao = true; out.push({ id: id, malhas: [m], marcador: true, desconexao: true });
        };
        R.pontasLivres.forEach(function (p) {
          var t = porT[p.trecho], dir = null;
          if (t) { var a1 = Math.hypot(t.p1.x - p.x, t.p1.y - p.y, t.p1.z - p.z) < 0.03, q0 = a1 ? t.p1 : t.p2, q1 = a1 ? t.p2 : t.p1; dir = [q1.x - q0.x, q1.y - q0.y, q1.z - q0.z]; }
          marcar(p, p.trecho, dir, t && G ? G.cotasTubo(t.material, t.dn).de / 2000 : 0.01);
        });
        (R.conectoresMarcar || R.conectoresLivres).forEach(function (k) { marcar(k, k.famInst, [0, 1, 0], (k.dn || 20) / 2000); });   /* QUALIDADE VISUAL 2: só sistema já traçado */
      }
      return out;
    };

    /* ------------------------------------------------ VERIFICAR, DESCONEXÕES, LEGENDA, TABELA */
    U.verificarSistemas = function () {
      var b = B(), est = b && b.editarEstado ? b.editarEstado() : null; if (!est || !BI()) return null;
      U._verif = BI().verificar(est.estado, b.familiaAvaliar);
      U._crit = U.criterios(est.estado, b.familiaAvaliar);
      U._achados = U.achadosCorr(est);   /* N23: cada achado com o seu Corrigir (js/hidcriterios.js HidCorrigir) */
      U.abrirPainel();
      var r = U._verif, cr = U._crit;
      status((r.total ? "Verificar sistemas: " + r.total + " item(ns) — " + r.erros + " erro(s). A lista está no painel Instalações." : "Verificar sistemas: nada a corrigir (" + r.sistemas.length + " sistema(s)).") +
        (cr && cr.trechos ? " Qualidade do traçado: " + cr.nota + "/100 (" + cr.conceito + ")" + (cr.apontamentos.length ? ", " + cr.apontamentos.length + " apontamento(s) de projetista." : ".") : ""));
      return r;
    };
    /* CRITÉRIO DE PROJETISTA (18/10/2026, js/hidcriterios.js): o auditor de TODO o traçado — automático ou à mão — roda no
       Verificar sistemas e depois do Traçar automaticamente; cada apontamento tem o porquê (regra e fonte), Mostrar no 3D e Corrigir */
    U.criterios = function (estado, avaliarFam, extra) {
      var HCr = global.HidCriterios; if (!HCr || !estado) return null;
      try { return HCr.auditar(HCr.doEstado(estado, avaliarFam, extra)); } catch (e) { return null; }
    };
    U.critMostrar = function (i) {
      var a = U._crit && U._crit.apontamentos[i], b = B(); if (!a || !b) return false;
      var uids = a.ids.concat(a.obstaculo ? [a.obstaculo] : []).map(function (id) { return "edit:" + id; });
      try { if (global.Gestao && global.Gestao._bimVxAtivar) global.Gestao._bimVxAtivar("3d"); } catch (e0) {}
      try { if (b.selecionar) b.selecionar(uids); } catch (e1) {}
      try { if (b.enquadrarUids) b.enquadrarUids(uids); } catch (e2) {}
      status(a.titulo + ": " + a.texto);
      return true;
    };
    /* ⚠ N23 (25/10/2026) — CORRIGIR O TRAÇADO FEITO À MÃO: os achados do Verificar e do critério de projetista com a correção que
       mantém a intenção (js/hidcriterios.js HidCorrigir); a correção abre a prévia (js/hidkitui.js corrigirAchado: Enter aplica num
       lote, um Ctrl+Z desfaz) e "Corrigir tudo neste ambiente" junta as do cômodo */
    U.achadosCorr = function (est) {
      var HC = global.HidCorrigir, b = B(); if (!HC || !est || !b) return null;
      try { return HC.achados({ estado: est.estado, avaliarFam: b.familiaAvaliar, ops: b.editarOps ? b.editarOps() : [] }); } catch (e) { return null; }
    };
    function arrN(a) { return Array.isArray(a) ? a : []; }   /* N23: este escopo não tem o arr() */
    U._achadoDe = function (origem, k) { var pre = origem + k + ":"; return arrN(U._achados).filter(function (a) { return String(a.chave).indexOf(pre) === 0; })[0] || null; };
    U._botaoCorrigir = function (origem, k) {
      var a = U._achadoDe(origem, k); if (!a || !a.correcao || a.correcao.tipo === "rt") return "";
      return ' <button class="btn sm" data-inst="ach-corrigir" data-k="' + esc(a.chave) + '" title="' + esc(a.correcao.texto || "") + '">Corrigir</button>';
    };
    U._htmlAmbientesCorrigir = function () {
      var HC = global.HidCorrigir, b = B(), est = b && b.editarEstado ? b.editarEstado() : null; if (!HC || !est || !arrN(U._achados).length) return "";
      var ctx = { estado: est.estado, avaliarFam: b.familiaAvaliar }, h = "";
      arrN(est.estado.ambientes).forEach(function (am) {
        var n = arrN(U._achados).filter(function (a) { return a.correcao && /^(inclinacao|ponta|bitola|luva|passante|misturador|cruzamento)$/.test(a.correcao.tipo) && HC._int.noAmbiente(ctx, a, am); }).length;
        if (n) h += ' <button class="btn sm" data-inst="amb-corrigir" data-id="' + esc(am.id) + '" title="Corrige, um por um, o que se corrige sozinho neste cômodo (prévia antes; um Ctrl+Z desfaz)">Corrigir tudo neste ambiente: ' + esc(am.nome || am.id) + " (" + n + ")</button>";
      });
      return h ? '<div data-inst="amb-corrigir-lista" style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0">' + h + "</div>" : "";
    };
    U.corrigirAchado = function (chave) {
      var K = global.HidKitUI, a = arrN(U._achados).filter(function (x) { return x.chave === chave; })[0];
      if (!a || !K || !K.corrigirAchado) { status("Corrigir: rode o Verificar sistemas de novo (o modelo mudou)."); return null; }
      return K.corrigirAchado(a);
    };
    U.critCorrigir = function (i) {
      var a = U._crit && U._crit.apontamentos[i], K = global.HidKitUI, c = a && a.corrigir; if (!a || !c) return false;
      if (c.tipo === "rt") { status("Decisão do RT/estrutural: " + c.texto + " — " + a.texto); return false; }
      /* N23: com o motor de correção, a mesma prévia do Corrigir (a luva, o passante, as ops do achado; refazer pelo Traçar) */
      /* casa pela REGRA e pelos ids (a posição na lista muda quando o modelo muda) */
      var idsA = arrN(a.ids).map(String).join(","), aC = arrN(U._achados).filter(function (x) { return x.origem === "criterio" && x.regra === a.regra && x.ids.join(",") === idsA; })[0] || null;
      if (aC && aC.correcao && K && K.corrigirAchado) { K.corrigirAchado(aC); return true; }
      if (c.tipo === "juntar" && c.ids.length === 2) return U.critJuntar(c.ids[0], c.ids[1]);
      /* FRENTE H6: o Corrigir do aparelho a gás (NBR 13103) — as ops do achado num lote (Ctrl+Z desfaz) e a lista refeita */
      if (c.tipo === "ops" && Array.isArray(c.ops) && c.ops.length) {
        var bO = B(), okO = false; try { okO = !!(bO && bO.editarLote && bO.editarLote({ op: "lote", id: "hidgas-" + String(new Date().getTime()), origem: "hidcrit", ops: JSON.parse(JSON.stringify(c.ops)) })); } catch (eO) { okO = false; }
        status(okO ? "Corrigido: " + c.texto + " (Ctrl+Z desfaz)." : "O editor recusou a correção (" + c.texto + ").");
        if (okO) { try { var c4 = bO.editarEstado ? bO.editarEstado() : null; if (c4) U._crit = U.criterios(c4.estado, bO.familiaAvaliar); } catch (eC) {} reconstruir(); }
        return okO;
      }
      /* refazer: o traçado do(s) aparelho(s) servido(s) por aquele trecho, pelo motor que já obedece às regras (prévia + Aplicar) */
      if (K && K.tracarAuto && arrN(c.aparelhos).length) { K.tracarAuto({ uids: c.aparelhos.map(function (id) { return "edit:" + id; }), todos: true }); return true; }
      status("Corrigir: " + a.titulo + " — o trecho não está ligado a um aparelho; ajuste à mão (" + c.texto + ").");
      return false;
    };
    /* luva desnecessária: os dois trechos viram um (mesmo id do primeiro), num lote só (Ctrl+Z desfaz) */
    U.critJuntar = function (ida, idb) {
      var b = B(), est = b && b.editarEstado ? b.editarEstado() : null; if (!est) return false;
      var T = arrN(est.estado.instalacoes && est.estado.instalacoes.trechos), ta = T.filter(function (t) { return t.id === ida; })[0], tb = T.filter(function (t) { return t.id === idb; })[0];
      if (!ta || !tb) return false;
      function dd(p, q) { return Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z); }
      var ends = [[ta.p1, tb.p2], [tb.p1, ta.p2]].sort(function (u, v) { return dd(v[0], v[1]) - dd(u[0], u[1]); })[0];
      var op = { op: "trecho", id: ida, sistema: ta.sistema, material: ta.material, dn: ta.dn, p1: ends[0], p2: ends[1] };
      if (ta.cabo) op.cabo = ta.cabo;
      var ok = false; try { ok = b.editarLote({ op: "lote", id: "hidcrit-" + String(new Date().getTime()), origem: "hidcrit", ops: [{ op: "apagar", id: ida }, { op: "apagar", id: idb }, op] }); } catch (e) { ok = false; }
      status(ok ? "Trechos " + ida + " e " + idb + " juntados (Ctrl+Z desfaz)." : "O editor recusou juntar " + ida + " e " + idb + ".");
      if (ok) U.verificarSistemas();
      return ok;
    };
    U.alternarDesconexoes = function (on) { U._desc = !!on; reconstruir(); var R = U._ultimaRede; if (on && R) status((R.pontasLivres.length + (R.conectoresMarcar || R.conectoresLivres).length) + " desconexão(ões) marcada(s) em vermelho."); };
    /* ------------------------------------------------ VISTA INSTALAÇÕES (QUALIDADE VISUAL 2)
     * A arquitetura em cinza translúcido (js/bim.js, BIM.vistaInstalacoes) para ver a água dentro da parede e o esgoto
     * sob o piso. AUTOMÁTICA: liga ao entrar na aba Instalações e desliga ao sair — até a pessoa usar o botão
     * "Instalações" da barra da vista; daí vale a escolha dela (manual) nesta sessão. */
    U.vistaInst = { manual: null };
    U.aoTrocarAba = function (aba) {
      var b = B(); if (!U.ativo() || !U._barraHidro() || !b || !b.vistaInstalacoes || U.vistaInst.manual != null) return false;   /* P8: a vista Instalações automática só com a prévia hidro */
      var dentro = aba === "instalacoes" || aba === "eletrica";   /* 14/11/2026: a Elétrica tem aba própria e também trabalha com a arquitetura translúcida */
      b.vistaInstalacoes(dentro); U._pintarBotaoVista(); U._corDaVista(dentro); return true;
    };
    /* PADRÃO DE APRESENTAÇÃO DE INSTALAÇÕES (js/biminstpadrao.js): a vista Instalações nasce com a cor por SISTEMA do
       padrão (água fria, esgoto, ventilação… cada um com a sua) — é o que o projetista lê na hora; fora dela fica a cor do
       MATERIAL (como a peça é na obra). O botão "Cores" troca a qualquer momento e, usado, a escolha da pessoa vale na sessão. */
    U._corDaVista = function (on) {
      var P = global.BimInstPadrao, m = P && P.modoCorPadrao ? P.modoCorPadrao() : null;
      if (!m || U._modoCorManual) return false;
      var alvo = on ? m : "material";
      if (U.modoCor !== alvo) U.alternarModoCor(alvo);
      return true;
    };
    /* FILTROS DE AVISO do padrão (tubo sem inclinação, ponta solta, ponto sem tubo…): pinta na cor do filtro o que o
       Verificar sistemas acusou; desliga e volta ao normal */
    U.filtrosAviso = function (on) {
      var b = B(), P = global.BimInstPadrao, est = b && b.editarEstado ? b.editarEstado() : null;
      if (!on || !P || !est || !BI()) { U._avisos = null; U._corVerif = null; reconstruir(); return null; }
      var v = BI().verificar(est.estado, b.familiaAvaliar), m = P.mapaAvisos(v.itens, BI().rede(est.estado, b.familiaAvaliar).trechos);
      U._avisos = m; U._corVerif = m.mapa; reconstruir();
      var n = Object.keys(m.mapa).length;
      status(n ? "Filtros de aviso: " + n + " peça(s) pintada(s) — " + Object.keys(m.porFiltro).map(function (k) { return P.filtro(k).nome + " " + m.porFiltro[k]; }).join("; ") + "." : "Filtros de aviso: nada a apontar.");
      return m;
    };
    U.alternarVistaInst = function (on) {
      var b = B(); if (!b || !b.vistaInstalacoes) return false;
      var v = on == null ? !b.vistaInstalacoes() : !!on;
      b.vistaInstalacoes(v); U.vistaInst.manual = v; U._pintarBotaoVista(); U._corDaVista(v);
      status(v ? "Vista Instalações: arquitetura em cinza translúcido — tubos dentro da parede e sob o piso à vista." : "Vista Instalações desligada: arquitetura opaca.");
      return v;
    };
    /* VER ATRAVÉS DO IFC (06/11/2026, IFC de arquitetura de cliente): com um IFC de arquitetura aberto como referência, a vista Instalações deixa o
       IFC INTEIRO em cinza translúcido (js/bim.js instVistaFundo) — o botão do painel tem esse nome, que é o que a pessoa procura.
       Depois do Traçar automaticamente com o IFC, a vista liga sozinha (sem isso a rede nasce dentro da parede, do piso e do
       terreno do IFC, e "não dá para ver as peças") — salvo se a pessoa desligou a vista à mão nesta sessão. */
    U._ifcRef = function () { var b = B(); try { return !!(b && b.ifcReferenciaAberto && b.ifcReferenciaAberto()); } catch (e) { return false; } };
    U.aposTracarIfc = function () {
      var b = B(); if (!U._ifcRef() || !b || !b.vistaInstalacoes || U.vistaInst.manual === false) return false;
      if (!b.vistaInstalacoes()) { b.vistaInstalacoes(true); U._pintarBotaoVista(); U._corDaVista(true); }
      try { U.renderPainel(); } catch (eR) {}   /* o botão "Ver através do IFC: ligado" diz o que aconteceu; a barra de status fica com o resumo do traçado */
      return true;
    };
    U._pintarBotaoVista = function () {
      try { var b = B(), on = !!(b && b.vistaInstalacoes && b.vistaInstalacoes()); document.querySelectorAll('[data-rv-vb="vista-inst"]').forEach(function (e) { e.setAttribute("aria-pressed", on ? "true" : "false"); }); } catch (e) {}
    };
    /* o botão da barra de baixo da vista (js/bimshell.js), ao lado do "Cores" */
    /* JUNÇÃO 18/10/2026: os botões da barra de baixo que só servem às instalações do hidro (Vista Instalações, Nível de
       detalhe) aparecem SÓ com a prévia ?previa=hidro — sem ela a barra fica como no master (e2e-cara-nova, J4) */
    U._barraHidro = function () { try { return !!(global.BimPrevia && BimPrevia.hidro && BimPrevia.hidro()); } catch (e) { return false; } };
    U.botaoBarra = function (el, ico) {
      if (!U.ativo() || !U._barraHidro()) return null;
      var bt = el("button", "rv-vb"), b = B();
      bt.type = "button"; bt.setAttribute("data-rv-vb", "vista-inst");
      bt.setAttribute("aria-pressed", b && b.vistaInstalacoes && b.vistaInstalacoes() ? "true" : "false");
      bt.setAttribute("aria-label", "Vista Instalações"); bt.title = "Vista Instalações: paredes, pisos e lajes em cinza translúcido para ver os tubos dentro deles";
      bt.innerHTML = ico("camadas", 14);   /* só o ícone: a barra é estreita (o nome está no title) */
      bt.onclick = function () { U.alternarVistaInst(); };
      return bt;
    };
    U.legendaPlanta = function (on) {
      U._legenda = !!on;
      try { var D = global.Bim2D; if (D && D.plantasAbertas) D.plantasAbertas().forEach(function (id) { D.atualizar(id); }); } catch (e) {}
      if (on) status("Legenda de tubulação ligada nas plantas baixas (por sistema e DN).");
    };
    U.tabela = function () { var b = B(), est = b && b.editarEstado ? b.editarEstado() : null; return est && BI() ? BI().tabelaPecas(est.estado, b.familiaAvaliar) : null; };
    /* a conferência do DN mora no grupo "hidro", carregado sob demanda: com rede no modelo, carrega ANTES de emitir. Sem rede, nada trava.
       → true = parei aqui (vou chamar `seguir` depois de carregar, ou aviso a falha e a emissão fica pendente) */
    U.esperaConferencia = function (est, seguir) {
      var tem = ((est && est.instalacoes && est.instalacoes.trechos) || []).some(function (t) { return t && /^(agua_fria|agua_quente|esgoto|ventilacao|pluvial|industrial|incendio)$/.test(String(t.sistema)); });
      function pronto() { return !!(global.HidCalcUI && global.HidCalcUI.travaDn && global.HidDimensionar && global.HidDnCoerente); }
      if (!tem || pronto()) return false;
      function falhou() { toast("Não consegui carregar a conferência dos diâmetros: nada foi emitido. Recarregue a página e tente de novo.", "erro"); }
      var Cg = global.Carregar; if (!Cg || !Cg.grupo) { falhou(); return true; }
      Cg.grupo("hidro").then(function () { if (pronto()) seguir(); else falhou(); }, falhou);
      return true;
    };
    U.baixarXlsx = function () {
      var b0 = B(), e0 = b0 && b0.editarEstado ? b0.editarEstado() : null;
      if (U.esperaConferencia(e0 && e0.estado, function () { U.baixarXlsx(); })) return false;
      var tvH = global.HidCalcUI && global.HidCalcUI.travaDn ? global.HidCalcUI.travaDn() : null;   /* #87: a tabela leva o DN do modelo; só trava quando há hidro */
      if (tvH && tvH.bloqueia) { if (!(global.HidCalcUI.porta && global.HidCalcUI.porta(function () { U.baixarXlsx(); }, "baixar a tabela de peças"))) toast(tvH.texto, "aviso"); return false; }
      var T = U.tabela(); if (!T || !T.linhas.length) { toast("Nada modelado nas instalações.", "aviso"); return false; }
      var X = global.ExcelOrc; if (!X || !X.ensureExcelJS) { toast("O gerador de planilha não carregou.", "erro"); return false; }
      X.ensureExcelJS(function () {
        /* a tabela é lida DEPOIS da espera, com a trava conferida de novo: uma versão só */
        var e1 = b0 && b0.editarEstado ? b0.editarEstado() : null;
        if (U.esperaConferencia(e1 && e1.estado, function () { U.baixarXlsx(); })) return;   /* a rede pode ter entrado durante a espera */
        var tv2 = global.HidCalcUI && global.HidCalcUI.travaDn ? global.HidCalcUI.travaDn() : null;
        if (tv2 && tv2.bloqueia) { U.baixarXlsx(); return; }
        T = U.tabela(); if (!T || !T.linhas.length) return;
        var wb = new global.ExcelJS.Workbook(), ws = wb.addWorksheet("Peças MEP");
        ws.addRow(["Tabela de peças das instalações — OrçaPRO (modelo)"]); ws.getRow(1).font = { bold: true, size: 13 };
        var cab = ws.addRow(T.colunas);
        cab.eachCell(function (c) { c.font = { bold: true, color: { argb: "FFFFFFFF" } }; c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F2740" } }; c.alignment = { vertical: "middle", horizontal: "center", wrapText: true }; });
        T.linhas.forEach(function (l, i) {
          var r = ws.addRow([l.categoria, l.tipo, l.sistema, l.nomeSistema, l.tamanho, l.comprimento, l.quantidade, l.unidade, l.codigo || "pendente", l.situacao]);
          r.getCell(6).numFmt = "#,##0.000"; r.getCell(7).numFmt = "#,##0.000";
          if (i % 2) r.eachCell(function (c) { c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEFF3F8" } }; });
        });
        [26, 44, 22, 26, 12, 16, 12, 9, 14, 11].forEach(function (w, i) { ws.getColumn(i + 1).width = w; });
        ws.views = [{ state: "frozen", ySplit: 2 }];
        wb.xlsx.writeBuffer().then(function (buf) {
          var blob = new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), a = document.createElement("a");
          a.href = URL.createObjectURL(blob); a.download = "tabela-pecas-instalacoes.xlsx"; document.body.appendChild(a); a.click();
          setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        });
      });
      return true;
    };
    function corQ(c) { return '<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:' + c + ';margin-right:5px"></span>'; }
    function spH(sp) { return sp.status === "ok" ? '<span title="' + esc(sp.descricao) + '">' + esc(sp.codigo) + "</span>" : '<span class="muted" title="' + esc(sp.motivo) + '">pendente</span>'; }
    U.htmlP12 = function (est, q) {
      var I = BI(), b = B(), h = "";
      if (q.acessorios && q.acessorios.length) {
        h += '<b>Acessórios de tubo</b><table class="tbl" data-inst="acessorios" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Acessório</th><th>Tipo</th><th>DN</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
        q.acessorios.forEach(function (g) { h += "<tr><td>" + corQ(I.SISTEMAS[g.sistema].cor) + esc(g.nome) + "</td><td>" + esc(I.ACESSORIOS[g.acessorio].variantes[g.variante].rot) + "</td><td>" + g.dn + (g.dnSinapi && !/^DN/.test(g.dnSinapi) && g.dnSinapi !== String(g.dn) ? " (" + esc(g.dnSinapi) + "\")" : "") + "</td><td>" + g.n + "</td><td>" + spH(g.sinapi) + "</td></tr>"; });
        h += "</tbody></table>";
      }
      if (q.dispositivos && q.dispositivos.length) {
        h += '<b>Dispositivos elétricos, luminárias e quadros</b><table class="tbl" data-inst="dispositivos" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Item</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
        /* a placa orçada por parcelas (mista / intermediário de vários módulos): todos os códigos, com a quantidade de cada um */
        q.dispositivos.forEach(function (g) { var cps = Array.isArray(g.composicoes) && g.composicoes.length ? g.composicoes : null; h += "<tr><td>" + esc(g.rotulo) + "</td><td>" + (g.aDefinir ? "a definir" : g.quantidade != null ? fmt(g.quantidade, 2) + " " + esc(g.unidade || "un") : g.n) + "</td><td>" + (cps ? cps.map(function (cp) { return spH(cp) + " × " + (g.n * (cp.qtd != null ? cp.qtd : 1)); }).join(" + ") : spH(g.sinapi)) + "</td></tr>"; });
        h += "</tbody></table>";
      }
      var S = I.sistemas(est.estado, b.familiaAvaliar);
      if (S.lista.length) {
        h += '<b>Sistemas</b><table class="tbl" data-inst="sistemas" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Nº</th><th>Nome</th><th>Trechos</th><th>Metros</th></tr></thead><tbody>';
        S.lista.forEach(function (c) { h += "<tr><td>" + corQ(I.SISTEMAS[c.sistema].cor) + esc(c.codigo) + "</td><td>" + esc(c.nome) + "</td><td>" + c.trechos.length + "</td><td>" + fmt(c.metros, 2) + "</td></tr>"; });
        h += "</tbody></table>";
      }
      if (U._verif) {
        var r = U._verif;
        h += '<div data-inst="verificacao" style="font-size:12px;margin:4px 0 10px"><b>Verificar sistemas</b> — ' + (r.total ? r.total + " item(ns), " + r.erros + " erro(s)" : "nada a corrigir") +
          '<ul style="margin:4px 0;padding-left:18px">' + r.itens.slice(0, 60).map(function (i, k) {
            return '<li data-inst-verif="' + esc(i.tipo) + '" style="color:' + (i.gravidade === "erro" ? "var(--vermelho,#b91c1c)" : "var(--amarelo,#b45309)") + '"><b>' + esc(i.rotuloTipo) + ":</b> " + esc(i.texto) +
              (i.ids.length ? ' <button class="btn sm" data-inst="p12-ir" data-id="' + esc(i.ids[0]) + '" title="Mostrar no 3D">ver</button>' : "") + U._botaoCorrigir("v", k) + "</li>";
          }).join("") + "</ul>" + U._htmlAmbientesCorrigir() + "</div>";
      }
      if (U._crit && U._crit.trechos) {
        var Q = U._crit, corG = { dura: "var(--vermelho,#b91c1c)", alerta: "var(--amarelo,#b45309)", sugestao: "var(--texto2,#475569)" }, rotG = { dura: "PROIBIDO", alerta: "Alerta", sugestao: "Sugestão" };
        h += '<div data-inst="criterios" style="font-size:12px;margin:4px 0 10px"><b>Critério de projetista</b> — <span data-inst-nota="' + Q.nota + '">qualidade do traçado <b>' + Q.nota + '/100</b> (' + esc(Q.conceito) + ")</span>" +
          (Q.apontamentos.length ? "" : " · nada que um projetista estranharia") + '<ul style="margin:4px 0;padding-left:18px">' + Q.apontamentos.slice(0, 60).map(function (a, i) {
            return '<li data-inst-crit="' + esc(a.regra) + '" style="color:' + corG[a.gravidade] + ';margin-bottom:3px"><b>' + rotG[a.gravidade] + " · " + esc(a.titulo) + ":</b> " + esc(a.texto) +
              ' <button class="btn sm" data-inst="crit-ver" data-n="' + i + '" title="Mostrar no 3D">Mostrar no 3D</button>' +
              (a.corrigir ? ' <button class="btn sm" data-inst="crit-corrigir" data-n="' + i + '" title="' + esc(a.corrigir.texto || "") + '">' + (a.corrigir.tipo === "rt" ? "Decisão do RT" : "Corrigir") + "</button>" : "") +
              '<details style="color:var(--texto2,#475569)"><summary>Por quê</summary>' + esc(a.porque) + ' <i>Fonte: ' + esc(a.fonte) + "</i></details></li>";
          }).join("") + "</ul></div>";
      }
      var L = I.legenda(est.estado);
      if (L.length) {
        h += '<b>Legenda de tubulação</b><div data-inst="legenda" style="font-size:12px;margin:4px 0 10px">' + L.map(function (g) {
          return '<div><span style="display:inline-block;width:22px;height:3px;background:' + g.cor + ';vertical-align:middle;margin-right:6px"></span><b>' + esc(g.abrev) + "</b> — " + esc(g.nome) + ": " + esc(g.tamanhos.join(", ")) + " (" + fmt(g.metros, 2) + " m)</div>";
        }).join("") + "</div>";
      }
      if (U._tabela) {
        var T = I.tabelaPecas(est.estado, b.familiaAvaliar);
        h += '<b>Tabela de peças</b><div style="max-height:320px;overflow:auto;margin:4px 0 10px"><table class="tbl" data-inst="tabela-pecas" style="font-size:11.5px"><thead><tr>' + T.colunas.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          T.linhas.map(function (l) { return '<tr data-id="' + esc(l.id) + '"><td>' + esc(l.categoria) + "</td><td>" + esc(l.tipo) + "</td><td>" + esc(l.sistema) + "</td><td>" + esc(l.nomeSistema) + "</td><td>" + esc(l.tamanho) + "</td><td>" + (l.comprimento != null ? fmt(l.comprimento, 3) : "") + "</td><td>" + (l.quantidade != null ? fmt(l.quantidade, 3) : "") + "</td><td>" + esc(l.unidade) + "</td><td" + (l.motivo ? ' title="' + esc(l.motivo) + '"' : "") + ">" + esc(l.codigo || "pendente") + "</td><td>" + esc(l.situacao) + "</td></tr>"; }).join("") +
          "</tbody></table></div>";
      }
      var vIfc = U._ifcRef() ? !!(b && b.vistaInstalacoes && b.vistaInstalacoes()) : null;
      h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0">' +
        (vIfc != null ? '<button class="btn sm' + (vIfc ? " primary" : "") + '" data-inst="p12-ver-ifc" aria-pressed="' + (vIfc ? "true" : "false") + '" title="Deixa o IFC aberto (paredes, pisos, terreno, louças e móveis dele) em cinza translúcido para ver os tubos e as conexões por dentro">' + (vIfc ? "Ver através do IFC: ligado" : "Ver através do IFC") + "</button>" : "") +
        '<button class="btn sm" data-inst="p12-verificar">Verificar sistemas</button><button class="btn sm" data-inst="p12-desc">' + (U._desc ? "Ocultar desconexões" : "Mostrar desconexões") + '</button>' +
        (global.EletIlumUI ? '<button class="btn sm" data-inst="p12-ilum" title="Ponto de luz, interruptores, eletroduto e fiação da iluminação do ambiente">Ligação da iluminação</button>' : "") +
        '<button class="btn sm" data-inst="p12-legenda">' + (U._legenda ? "Tirar a legenda da planta" : "Legenda na planta") + '</button><button class="btn sm" data-inst="p12-tabela">' + (U._tabela ? "Fechar a tabela" : "Tabela de peças") + "</button>" +
        (U._tabela ? '<button class="btn sm primary" data-inst="p12-xlsx">Baixar .xlsx</button>' : "") +
        /* QUALIDADE VISUAL 1: a peça aparece com a cor do MATERIAL (PVC marrom, branco, cinza, cobre…); a cor do
           SISTEMA virou modo de vista (filtro), não a única aparência */
        /* P8: "Cores" e "Filtros de aviso" são do desenho novo das instalações — só com a prévia hidro */
        (U._barraHidro() ? '<button class="btn sm" data-inst="p12-cores" title="Alterna entre a cor real do material e a cor convencional de cada sistema">' + (U.modoCor === "sistema" ? "Cores: por sistema" : "Cores: do material") + "</button>" : "") +
        (U._barraHidro() && global.BimInstPadrao && global.BimInstPadrao.pronto() ? '<button class="btn sm" data-inst="p12-avisos" title="Pinta na cor do filtro de aviso o tubo sem inclinação, a ponta solta e o ponto sem tubo">' + (U._avisos ? "Tirar filtros de aviso" : "Filtros de aviso") + "</button>" : "") + "</div>";
      return h;
    };
    U.cliquePainelP12 = function (a, bt) {
      if (a === "p12-verificar") { U.verificarSistemas(); return true; }
      if (a === "p12-ver-ifc") { U.alternarVistaInst(); U.renderPainel(); return true; }
      if (a === "p12-ilum") { if (global.EletIlumUI) global.EletIlumUI.abrir(); return true; }
      if (a === "crit-ver") { U.critMostrar(Number(bt.getAttribute("data-n"))); return true; }
      if (a === "crit-corrigir") { U.critCorrigir(Number(bt.getAttribute("data-n"))); return true; }
      if (a === "ach-corrigir") { U.corrigirAchado(bt.getAttribute("data-k")); return true; }
      if (a === "amb-corrigir") { var Kc = global.HidKitUI; if (Kc && Kc.corrigirAmbiente) Kc.corrigirAmbiente(bt.getAttribute("data-id")); return true; }
      if (a === "p12-desc") { U.alternarDesconexoes(!U._desc); U.renderPainel(); return true; }
      if (a === "p12-cores") { U._modoCorManual = true; U.alternarModoCor(U.modoCor === "sistema" ? "material" : "sistema"); U.renderPainel(); return true; }
      if (a === "p12-avisos") { U.filtrosAviso(!U._avisos); U.renderPainel(); return true; }
      if (a === "p12-legenda") { U.legendaPlanta(!U._legenda); U.renderPainel(); return true; }
      if (a === "p12-tabela") { U._tabela = !U._tabela; U.renderPainel(); return true; }
      if (a === "p12-xlsx") { U.baixarXlsx(); return true; }
      if (a === "p12-ir") { var id = bt.getAttribute("data-id"), b = B(); try { if (b && b.enquadrarUids) b.enquadrarUids(["edit:" + id]); if (global.BimShell) global.BimShell.pintarProps(U.props("edit:" + id)); } catch (e) {} return true; }
      return false;
    };
    /* o que a paleta do registro (js/bimpropsui.js, P1-C) mostra embaixo, numa peça de instalação: as seções da B5 + P12 */
    U.extrasPaleta = function (uid) { var p = U.props(uid); return p ? p.secoes : []; };
    U.mudarExtra = function (uid, pid, valor) { var p = U.props(uid); if (p && typeof p.onMudar === "function") p.onMudar(pid, valor); };
  }

  /* =====================================================================
   * NÍVEL DE DETALHE (17/10/2026) — Baixo / Médio / Alto, PROPRIEDADE DA VISTA.
   * Pedido do Rogério: o controle da barra da vista de um software BIM de mercado, com o menu Baixo / Médio / Alto
   * ("as pranchas ficam bem bonitinhas na planta baixa e ela fica fácil de modelar"). O motor é o
   * js/biminstnivel.js (puro); aqui: o botão da barra de baixo (ao lado do estilo visual), o menu, o estado de
   * cada vista e a troca que REFAZ SÓ AS MALHAS DAS INSTALAÇÕES (BIM.instNivelRefazer), sem recarregar a cena.
   *   · vista 3D: o nível de cada vista 3D (id da aba, ou o ponto de vista dela) vai em Bim2D.estado().nivel3d —
   *     o mesmo estado que viaja com a obra (.opbim). Padrão: Alto.
   *   · vista 2D (planta, corte): o nível é o campo nivelDetalhe da vista do js/bimmodelovista.js (também no
   *     modelo de vista); o menu da barra muda o da vista ativa por lá. Padrão: Médio.
   * ⚠ A cena 3D é UMA (as abas 3D desenham a mesma cena): ao ativar uma aba 3D, a cena passa ao nível dela; duas
   *   vistas 3D lado a lado mostram o nível da última ativada.
   * ===================================================================== */
  function NIVEL(U) {
    function NV() { return global.BimInstNivel || null; }
    function G() { return global.Gestao || null; }
    U._nivelFeito = null;   /* o nível com que as malhas da cena foram construídas (malhas()) */
    U._ult3d = "3d";
    /* a vista ativa: { id, tipo: "3d" | "2d" | "folha" } */
    U._vistaAtiva = function () {
      var g = G(), id = "3d", v = null;
      try { var st = g && g._bimVxEst ? g._bimVxEst() : null; id = (st && st.ativa) || "3d"; v = g && g._bimVxAchar ? g._bimVxAchar(id) : null; } catch (e) { id = "3d"; }
      return { id: id, tipo: v && (v.tipo === "2d" || v.tipo === "folha") ? v.tipo : (v && v.tipo === "delim" ? "folha" : "3d"), pv: v && v.pvId ? v.pvId : null };   /* delimitar o revestimento: como a folha, não tem nível de detalhe próprio */
    };
    function chave3d(id) {
      var g = G(), v = null; try { v = g && g._bimVxAchar ? g._bimVxAchar(id) : null; } catch (e) { v = null; }
      return v && v.pvId ? "pv:" + v.pvId : String(id || "3d");
    }
    function mapa3d(criar) {
      var D = global.Bim2D; if (!D || !D.estado) return U._nivelMem || (U._nivelMem = {});
      var e = D.estado(); if (!e.nivel3d || typeof e.nivel3d !== "object" || Array.isArray(e.nivel3d)) { if (!criar) return {}; e.nivel3d = {}; }
      return e.nivel3d;
    }
    U.nivelDaVista3d = function (id) { var N = NV(), v = mapa3d(false)[chave3d(id)]; return N ? N.norm(v, N.padraoVista("3d")) : "alto"; };
    /* o nível da CENA: o da vista 3D ativa (com uma planta na frente, o da última 3D) */
    U.nivelCena = function () {
      var a = U._vistaAtiva(); if (a.tipo === "3d") U._ult3d = a.id;
      return U.nivelDaVista3d(U._ult3d);
    };
    /* o nível da vista 2D (P6) — null quando a vista não é da P6 */
    U.nivelDaVista2d = function (id) {
      var M = global.BimModeloVista; if (!M || !M.ativo || !M.ativo()) return null;
      try { var v = M.estado().vistas[id]; return v ? M.efetivo(v, M.estado()).nivelDetalhe : M.vistaPadrao(/^d2c-/.test(String(id)) ? "corte" : "planta").nivelDetalhe; } catch (e) { return null; }
    };
    U.nivelAtivo = function () { var a = U._vistaAtiva(); if (a.tipo === "2d") { var n2 = U.nivelDaVista2d(a.id); if (n2) return n2; } return U.nivelCena(); };
    /* troca o nível da vista 3D `id` e refaz só as instalações da cena (se a vista é a da cena) */
    U.definirNivel3d = function (id, nivel) {
      var N = NV(); if (!N || !N.NIVEIS[nivel]) return false;
      mapa3d(true)[chave3d(id)] = nivel;
      try { if (global.Bim2D && global.Bim2D._gravar) global.Bim2D._gravar(); } catch (e) {}
      U.aplicarNivelCena();
      U._pintarBotaoNivel();
      status("Nível de detalhe da vista: " + N.NIVEIS[nivel] + " — " + N.DICAS[nivel] + ".");
      return true;
    };
    /* a cena acompanha o nível da vista 3D (ao trocar o nível ou ativar outra aba 3D) */
    U.aplicarNivelCena = function () {
      if (!U._barraHidro()) return false;   /* P8: sem a prévia hidro não há nível de detalhe (o desenho é o do master) */
      var alvo = U.nivelCena(), b = B();
      if (U._nivelFeito === alvo || !b) return false;
      var r = null;
      try { r = b.instNivelRefazer ? b.instNivelRefazer() : null; } catch (e) { r = null; }
      if (!r || !r.ok) { try { if (b.editarReconstruir) b.editarReconstruir(); } catch (e2) {} }
      try { global.dispatchEvent(new CustomEvent("bim:nivel-detalhe", { detail: { nivel: alvo } })); } catch (e3) {}
      return true;
    };
    U.aoAtivarVista = function () { U.aplicarNivelCena(); U._pintarBotaoNivel(); };
    /* o menu e as Propriedades mudam O DA VISTA ATIVA: 2D pela P6, 3D aqui */
    U.definirNivelAtivo = function (nivel) {
      var a = U._vistaAtiva(), N = NV(); if (!N || !N.NIVEIS[nivel]) return false;
      if (a.tipo === "2d" && U.nivelDaVista2d(a.id)) {
        try { if (global.Bim2D && global.Bim2D._mudar) global.Bim2D._mudar(a.id, "p6:nd", nivel); } catch (e) {}
        U._pintarBotaoNivel();
        status("Nível de detalhe da vista: " + N.NIVEIS[nivel] + " — " + N.DICAS[nivel] + ".");
        try { if (global.BimShell && global.BimShell.repintarVista) global.BimShell.repintarVista(); } catch (e2) {}
        return true;
      }
      return U.definirNivel3d(a.id, nivel);
    };
    /* ícone do nível (o quadrado vazio, meio preenchido e cheio do menu) */
    /* o ícone do nível (pedido do Rogério, 17/10/2026: "igual ao do software de referência"): o quadradinho de fundo
       claro e borda escura cuja HACHURA adensa com o nível — vazio (Baixo), xadrez largo (Médio), xadrez miúdo (Alto) */
    U.iconeNivel = function (nivel, tam) {
      tam = tam || 14;
      var h = '<svg width="' + tam + '" height="' + tam + '" viewBox="0 0 14 14" aria-hidden="true" focusable="false" data-ico-nivel="' + nivel + '">' +
              '<rect x="1.5" y="1.5" width="11" height="11" fill="#fdfdfd" stroke="#3a3d42" stroke-width="1"/>', q = "", i, j;
      if (nivel === "medio") { for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) if ((i + j) % 2 === 0) q += '<rect x="' + (2 + i * 3.333).toFixed(2) + '" y="' + (2 + j * 3.333).toFixed(2) + '" width="3.33" height="3.33" fill="#6b7076"/>'; }
      if (nivel === "alto") { for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) if ((i + j) % 2 === 0) q += '<rect x="' + (2 + i * 2) + '" y="' + (2 + j * 2) + '" width="2" height="2" fill="#3a3d42"/>'; }
      return h + q + "</svg>";
    };
    /* o MENU compacto da referência: caixa de fundo claro com borda, três linhas (ícone + nome), o atual marcado */
    U._cssMenuNivel = function () {
      if (document.getElementById("rv-css-nivel")) return;
      var st = document.createElement("style"); st.id = "rv-css-nivel";
      st.textContent = ".rv-menu-nivel{position:fixed;z-index:10050;background:#f5f6f7;border:1px solid #8f959c;box-shadow:2px 2px 4px rgba(0,0,0,.22);padding:2px;min-width:92px;font:12px/1.25 'Segoe UI',Arial,sans-serif;color:#1b1d20}" +
        ".rv-menu-nivel button{display:flex;align-items:center;gap:7px;width:100%;height:22px;border:1px solid transparent;background:none;padding:0 12px 0 5px;cursor:pointer;color:inherit;font:inherit;text-align:left;border-radius:0}" +
        ".rv-menu-nivel button:hover,.rv-menu-nivel button:focus-visible{background:#dbe9f7;border-color:#9cc3ea;outline:none}" +
        ".rv-menu-nivel button[aria-checked=true]{background:#cfe3f6;border-color:#7fb0e2}" +
        ".rv-menu-nivel .rv-mn-ico{display:inline-flex;width:16px;height:16px;align-items:center;justify-content:center}";
      document.head.appendChild(st);
    };
    U._pintarBotaoNivel = function () {
      try {
        var N = NV(); if (!N) return;
        var n = U.nivelAtivo();
        document.querySelectorAll('[data-rv-vb="nivel-detalhe"]').forEach(function (e) {
          e.innerHTML = U.iconeNivel(n, 14); e.setAttribute("data-nivel", n);
          e.title = "Nível de detalhe: " + N.NIVEIS[n] + " (" + N.DICAS[n].toLowerCase() + ")"; e.setAttribute("aria-label", "Nível de detalhe: " + N.NIVEIS[n]);
        });
      } catch (e) {}
    };
    /* o botão da barra de baixo (js/bimshell.js), logo depois do estilo visual */
    U.botaoNivel = function (el) {
      if (!U.ativo() || !NV() || !U._barraHidro()) return null;
      var bt = el("button", "rv-vb");
      bt.type = "button"; bt.setAttribute("data-rv-vb", "nivel-detalhe"); bt.setAttribute("aria-haspopup", "menu");
      bt.onclick = function () { U.menuNivel(bt); };
      setTimeout(function () { U._pintarBotaoNivel(); }, 0);
      bt.innerHTML = U.iconeNivel("alto", 14);
      return bt;
    };
    U._fecharMenuNivel = function () {
      if (U._menuNivel && U._menuNivel.parentNode) U._menuNivel.parentNode.removeChild(U._menuNivel);
      U._menuNivel = null;
      if (U._menuFora) { document.removeEventListener("pointerdown", U._menuFora, true); U._menuFora = null; }
    };
    U.menuNivel = function (ancora) {
      var N = NV(); if (!N) return false;
      if (U._menuNivel) { U._fecharMenuNivel(); return false; }
      U._cssMenuNivel();
      var atual = U.nivelAtivo(), m = document.createElement("div");
      m.className = "rv-menu-nivel"; m.setAttribute("role", "menu"); m.setAttribute("aria-label", "Nível de detalhe");
      var h = "";
      N.ORDEM.forEach(function (k) {
        h += '<button type="button" role="menuitemradio" aria-checked="' + (k === atual ? "true" : "false") + '" data-nivel="' + k + '" title="' + esc(N.DICAS[k]) + '">' +
             '<span class="rv-mn-ico">' + U.iconeNivel(k, 14) + '</span><span class="rv-mn-tx">' + esc(N.NIVEIS[k]) + "</span></button>";
      });
      m.innerHTML = h;
      document.body.appendChild(m);
      var r = ancora && ancora.getBoundingClientRect ? ancora.getBoundingClientRect() : { left: 80, bottom: 80, top: 80 };
      var mr = m.getBoundingClientRect(), W = global.innerWidth || 1200, H = global.innerHeight || 800;
      var top = r.top - mr.height - 4; if (top < 6) top = Math.min(H - mr.height - 6, r.bottom + 4);   /* a barra é embaixo: o menu abre para CIMA, como no print */
      m.style.position = "fixed"; m.style.left = Math.max(6, Math.min(r.left, W - mr.width - 6)) + "px"; m.style.top = top + "px";
      Array.prototype.forEach.call(m.querySelectorAll("button[data-nivel]"), function (b) {
        b.onclick = function () { var k = b.getAttribute("data-nivel"); U._fecharMenuNivel(); U.definirNivelAtivo(k); try { if (ancora) ancora.focus(); } catch (e) {} };
      });
      m.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") { ev.preventDefault(); U._fecharMenuNivel(); try { if (ancora) ancora.focus(); } catch (e) {} return; }
        if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
          ev.preventDefault();
          var bs = Array.prototype.slice.call(m.querySelectorAll("button")), i = bs.indexOf(document.activeElement);
          i = ev.key === "ArrowDown" ? (i + 1) % bs.length : (i - 1 + bs.length) % bs.length; try { bs[i].focus(); } catch (e) {}
        }
      });
      U._menuNivel = m;
      U._menuFora = function (ev) { if (U._menuNivel && !U._menuNivel.contains(ev.target) && ev.target !== ancora && !(ancora && ancora.contains(ev.target))) U._fecharMenuNivel(); };
      document.addEventListener("pointerdown", U._menuFora, true);
      var foco = m.querySelector('button[aria-checked="true"]') || m.querySelector("button");
      try { if (foco) foco.focus(); } catch (e) {}
      return true;
    };
    /* ATALHO (opcional): Alt+1 / Alt+2 / Alt+3 = Baixo / Médio / Alto na vista ativa — fora de campo de texto */
    U._atalhoNivel = function (ev) {
      if (!ev || !ev.altKey || ev.ctrlKey || ev.metaKey || !U.ativo() || !NV()) return;
      var k = ({ "1": "baixo", "2": "medio", "3": "alto" })[ev.key]; if (!k) return;
      var t = ev.target, tag = t && t.tagName ? t.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (t && t.isContentEditable)) return;
      if (!document.querySelector('[data-rv-vb="nivel-detalhe"]')) return;   /* só com o BIM aberto */
      ev.preventDefault(); U.definirNivelAtivo(k);
    };
    try { if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", U._atalhoNivel); } catch (e) {}
    /* a linha "Nível de detalhe" de Propriedades › Gráficos da vista 3D (js/gestao.js _bimPropsVista) */
    U.paramNivel3d = function (id) {
      var N = NV(); if (!N || !U.ativo()) return null;
      return { id: "nd3d", rotulo: "Nível de detalhe", tipo: "lista", valor: U.nivelDaVista3d(id), opcoes: N.ORDEM.map(function (k) { return { id: k, rotulo: N.NIVEIS[k] }; }) };
    };
  }

  var BimInstUI = {
    cfg: null,

    /* ------------------------------------------------ prévia e fita */
    ativo: function () { try { return !!(global.BimPrevia && BimPrevia.modelador()); } catch (e) { return false; } },
    /* a fita nova (B1) traz tubo/conexão/aparelho/eletroduto "em breve"; com a
       prévia do modelador eles passam a existir (js/bimribbon.js SOBRE_MODELADOR) */
    registrarFita: function () {
      var R = global.BimRibbon; if (!R) return;
      R.SOBRE_MODELADOR = R.SOBRE_MODELADOR || {};
      R.SOBRE_MODELADOR.tubo = { emBreve: false, tipo: "alterna", dica: "Tubo de água fria, água quente, esgoto, ventilação ou pluvial: escolha o material e o DN em Propriedades e clique os pontos. Esgoto e pluvial descem pela inclinação, e a cota de saída aparece a cada clique." };
      R.SOBRE_MODELADOR.conexao = { emBreve: false, dica: "As conexões saem SOZINHAS onde dois trechos se encontram: joelho 90°/45°, tê, junção, luva e redução, pela geometria e pelo DN. Aqui abre a lista, com a composição SINAPI de cada uma." };
      R.SOBRE_MODELADOR.aparelho = { emBreve: false, tipo: "alterna", dica: "Ralo sifonado, ralo seco e caixa sifonada — e as louças da biblioteca RA (bacia, lavatório, chuveiro, caixa d'água) com o ponto de ligação: o tubo que chega no ponto fica ligado." };
      R.SOBRE_MODELADOR.eletroduto = { emBreve: false, tipo: "alterna", rotulo: "Eletroduto,\ncaixa e duto", dica: "Eletroduto (corrugado, reforçado, roscável, soldável), caixas 4×2, 4×4 e octogonal, e duto de ar (retangular de chapa ou flexível) — o mesmo jeito de traçar do tubo." };
    },
    /* o que a Gestao chama para os quatro comandos da fita. G = a Gestao (para abrir painel e família) */
    comando: function (id, e, G) {
      if (!this.ativo()) { toast("Instalações estão na prévia do modelador: abra com ?previa=modelador.", "aviso"); return true; }
      if (e && e.ligado === false) { if (B() && B().editarArmar) B().editarArmar(null); this.cfg = null; return true; }
      this._G = G || this._G;
      if (id === "conexao") { this.abrirPainel(); return true; }
      if (id === "tubo") return this.armar("tubo");
      if (id === "eletroduto") return this.armar("eletroduto");
      if (id === "aparelho") return this.armar("peca", { sistema: "esgoto", peca: "ralo_sifonado" });
      return false;
    },

    /* ------------------------------------------------ ferramenta */
    _cfgPadrao: function (ferr, par) {
      var I = BI(), sis = (par && par.sistema) || (ferr === "eletroduto" ? "eletrica" : (ferr === "duto" ? "ar" : (ferr === "eletrocalha" ? "bandeja" : "agua_fria")));   /* P12: eletrocalha */
      var S = I.SISTEMAS[sis], M = I.MATERIAIS[S.material];
      var c = { ferramenta: ferr, sistema: sis, material: S.material, dn: M.dn, pn: M.pn || "", classe: M.classe || "", iso: M.iso || "", bitola: M.bitola || "",
                larg: M.larg || 0.40, alt: M.alt || 0.25, aplicacao: "", cota: COTA_PADRAO[sis], inclinacao: this.inclinacaoDn(sis, M.dn),
                peca: (par && par.peca) || (sis === "eletrica" ? "caixa_4x2" : "ralo_sifonado"), pecaDn: "", pecaMat: "pvc", alturaPiso: 0.30, dh: 2.50, cotaAuto: !!S.gravidade && this._previaHidro(),
                sisEsc: !!(par && par.sistema), dnEsc: 0 };   /* P8: altura automática só com a prévia hidro */
      return c;
    },
    /* SAIR DA FERRAMENTA (09/11/2026, relato do Rogério: "aperto o X e ele não sai — tinha que voltar para o seletor").
     * Com o Tubo (ou o Aparelho, o Eletroduto, a Eletrocalha, o Acessório, a tomada, a luminária, o quadro) armado, três
     * controles de tela que parecem "fechar" não soltavam a ferramenta: o ✕ da gaveta Instalações, o ✕ da aba da vista e o
     * Modificar da barra de acesso rápido. Os três chamam isto. Soltar = desarmar o editor (o traço e a prévia saem junto,
     * pelo editTirarProv) — o aoSub(null) abaixo limpa o que é daqui (Propriedades da ferramenta, botão aceso da fita). */
    /* SETA DA DESCIDA (13/11/2026, pedido do Rogério): o rótulo do traço (DN e inclinação) mostra também PARA ONDE O TUBO CAI. PURO: devolve
       { de, para } do ponto alto para o baixo (a seta aponta a jusante) — só esgoto/pluvial (gravidade), tubo deitado e com inclinação > 0;
       vertical e tubo sem inclinação: null (sem seta). `sobe` = traçando para montante (de uma entrada): o 1º ponto é o de baixo. */
    /* SENTIDO DO TRAÇO (15/12/2026, pedido do Rogério): "desce" / "sobe" escolhido nas Propriedades manda no automático (que só
       sobe quando o traço começa num tubo de queda, no meio ou na ponta de cima de outro tubo). Só esgoto/pluvial. */
    _aplicarSentido: function (c, S) {
      if (!c || !S || !S.gravidade) return;
      if (c.sentido === "sobe") this._sobe = true; else if (c.sentido === "desce") this._sobe = false;
    },
    setaDescida: function (p1, p2, sistema, inclinacaoPct, sobe) {
      var I = BI(), S = I && I.SISTEMAS[sistema]; if (!S || !S.gravidade || !p1 || !p2) return null;
      var Lh = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.z - p1.z, 2)); if (!(Lh > 1e-3)) return null;   /* vertical */
      var dy = num(p2.y, 0) - num(p1.y, 0);
      if (Math.abs(dy) / Lh > 50) return null;   /* praticamente vertical */
      if (Math.abs(dy) > 1e-6) return dy < 0 ? { de: p1, para: p2 } : { de: p2, para: p1 };
      if (!(num(inclinacaoPct, 0) > 0)) return null;   /* sem inclinação: sem seta */
      return sobe ? { de: p2, para: p1 } : { de: p1, para: p2 };
    },
    /* o rótulo do traço em curso: "DN 40 · 2 %" e a seta (o 3D e o corte usam o mesmo) */
    rotuloTraco: function (p1, p2) {
      var c = this.cfg; if (!c || c.ferramenta === "peca") return null;
      var I = BI(), S = I && I.SISTEMAS[c.sistema], incl = S && S.gravidade ? num(c.inclinacao, 0) : 0;
      return { texto: "DN " + c.dn + (incl > 0 ? " · " + fmt(incl, 1) + " %" : ""), seta: this.setaDescida(p1, p2, c.sistema, incl, !!this._sobe) };
    },
    /* ⚠ AVISO DE CONFLITO AO DESENHAR (F6, 01/12/2026, js/hidconflito.js): enquanto o tubo é traçado, a prévia do trecho em curso fica VERMELHA e diz o conflito —
       atravessa pilar, fura viga, passa por dentro da louça, ou (esgoto/pluvial) sobe contra o escoamento / fica abaixo da declividade mínima do DN. NÃO bloqueia o clique:
       quem desenha decide. Custo baixo: o contexto (pilares, vigas e volumes das louças do projeto) é montado uma vez e guardado enquanto o modelo não muda; a cada movimento
       só roda o trecho em curso. o.comY = o ponto de cima já traz a cota real (trava vertical/declividade, corte); senão a cota de p2 é a que o clique vai dar (a inclinação
       da ferramenta no esgoto). → { texto, tipos, conflitos } | null (nada a avisar ou não é tubo hidrossanitário) */
    conflitoTraco: function (p1, p2, o) {
      o = o || {}; var c = this.cfg, I = BI(), HX = global.HidConflito; if (!c || !HX || !I || !p1 || !p2 || c.ferramenta !== "tubo") return null;
      var S = I.SISTEMAS[c.sistema]; if (!S || /^(eletrica|ar|frigorigeno)$/.test(S.grupo || "")) return null;
      var Lh = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.z - p1.z, 2)), sobe = !!this._sobe, y2 = p2.y;
      if (!o.comY || !isFinite(y2)) { y2 = p1.y; if (S.gravidade && num(c.inclinacao, 0) > 0) y2 = p1.y + (sobe ? 1 : -1) * num(c.inclinacao, 0) / 100 * Lh; }   // hid:ok % → fração
      var t = { sistema: c.sistema, dn: num(c.dn, 0), material: c.material, p1: { x: p1.x, y: p1.y, z: p1.z }, p2: { x: p2.x, y: y2, z: p2.z } };
      var cx = this._ctxConflito(); var r = HX.avaliar(cx, t, { sobe: sobe });
      return r && r.conflitos.length ? r : null;
    },
    /* o contexto do aviso ao vivo (só pilares, vigas e louças): guardado até a EDIÇÃO mudar (versão do editor: estado, ops), sem relógio — js/hidconflito.js */
    _ctxConflito: function () {
      var HX = global.HidConflito, ctx = this._ctx(); if (!HX || !HX.contextoGuardado || !ctx || !ctx.edit || !ctx.edit.estado) return null;
      return HX.contextoGuardado(ctx.edit, ctx.famAval);
    },
    /* as setas sobre a PRÉVIA do ligar por clique (3D: DOM por cima da tela, reposicionado a cada quadro enquanto a prévia existe) */
    _setasPrevia: function (ops) {
      if (typeof document === "undefined") return;
      var self = this, b = B(); if (this._elSetas) this._elSetas.innerHTML = "";
      var tr = (ops || []).filter(function (o) { return o && o.op === "trecho"; }).map(function (t) { return self.setaDescida(t.p1, t.p2, t.sistema, 0, false); }).filter(function (x) { return x; });
      if (!tr.length || !b || !b.telaDe) { if (this._elSetas) this._elSetas.style.display = "none"; return; }
      if (!this._elSetas) { this._elSetas = document.createElement("div"); this._elSetas.className = "bim-inst-setas"; this._elSetas.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;z-index:41;pointer-events:none"; document.body.appendChild(this._elSetas); }
      this._elSetas.style.display = "";
      tr.forEach(function (sD) {
        var sp = document.createElement("span"); sp.setAttribute("data-seta-descida", "1"); sp.textContent = "\u279c";
        sp.style.cssText = "position:absolute;font:700 16px/16px sans-serif;color:#b0413e;text-shadow:0 0 3px #fff;margin:-8px 0 0 -8px";
        sp._s = sD; self._elSetas.appendChild(sp);
      });
      var passo = function () {
        if (!self._ligacao || !self._elSetas || !self._elSetas.children.length) { if (self._elSetas) self._elSetas.style.display = "none"; return; }
        [].slice.call(self._elSetas.children).forEach(function (sp) {
          var sD = sp._s, a = b.telaDe(sD.de.x, sD.de.y, sD.de.z), q = b.telaDe(sD.para.x, sD.para.y, sD.para.z);
          if (!a || !q || a.atras || q.atras) { sp.style.display = "none"; return; }
          var ang = Math.atan2(q.y - a.y, q.x - a.x) * 180 / Math.PI;
          sp.style.display = ""; sp.style.left = ((a.x + q.x) / 2) + "px"; sp.style.top = ((a.y + q.y) / 2) + "px"; sp.style.transform = "rotate(" + ang + "deg)"; sp.setAttribute("data-ang", String(Math.round(ang)));
        });
        if (typeof requestAnimationFrame === "function") requestAnimationFrame(passo);
      };
      passo();
    },
    armada: function () {
      var b = B(), v = b && b._volEstado ? b._volEstado() : null;
      return !!(v && v.on && (v.sub === "inst" || (v.sub === "familia" && this._famInst)));
    },
    sairDaFerramenta: function () {
      if (!this.armada()) return false;
      var b = B();
      try { b.editarArmar(null); } catch (e) {}
      this.aoSub(null);   /* idempotente: o editor já avisou, mas não custa se o hook faltar */
      status("Ferramenta encerrada. Clique seleciona.");
      return true;
    },
    /* o editor mudou de ferramenta (ou fechou): quem não é mais "inst" deixa de ter configuração, botão aceso e Propriedades daqui */
    aoSub: function (sub) {
      if (sub === "inst") return;
      /* ⚠ A1 (revisão 13/11/2026): sair da ferramenta desarma o "Interligar a…" — ficava guardado e, dias depois, o 1º clique
         com o Tubo começava na caixa antiga, ligando um tubo que ninguém pediu */
      this._interligar = null; this._incHerdada = null; this._ref = null;
      if (sub !== "familia") this._famInst = false;
      var tinha = !!this.cfg; this.cfg = null;
      try {
        var R = global.BimRibbon, mudou = false;
        if (R && R.setAtivo) ["tubo", "aparelho", "eletroduto", "eletrocalha", "acessorio-tubo", "linha-ref"].forEach(function (k) { if (R.ativo && R.ativo(k) && R.comando && R.comando(k)) { R.setAtivo(k, false); mudou = true; } });
        if (mudou && global.BimShell && BimShell.pintarFita) BimShell.pintarFita();
      } catch (eR) {}
      try {
        var SH = global.BimShell;
        if (tinha && this._esqProps && SH && SH.pintarProps && SH._estado && SH._estado.props === this._esqProps) SH.pintarProps(null);
        this._esqProps = null;
      } catch (eP) {}
    },
    armar: function (ferr, par) {
      var I = BI(), b = B(); if (!I || !b || !b.editarArmar) { toast("O visualizador 3D ainda não abriu.", "aviso"); return false; }
      var ant = this.cfg;
      /* ⚠ A1: armar de novo (qualquer ferramenta) zera o ponto guardado do "Interligar a…"; o interligarDe grava DEPOIS do armar */
      this._interligar = null;
      /* A5: a inclinação herdada de um tubo continuado vale só para aquele traço — a ferramenta rearmada volta à escolhida */
      if (ant && this._incHerdada != null) { ant.inclinacao = this._incHerdada; } this._incHerdada = null;
      this.cfg = this._cfgPadrao(ferr === "acessorio" || ferr === "conexao-manual" || ferr === "linha-ref" ? "tubo" : ferr, par);
      this._ref = null;
      if (ferr === "linha-ref") { this.cfg.ferramenta = "linha-ref"; var sisR = (par && par.sistema) || (ant && ant.sistema) || "esgoto"; if (this.cfg.sistema !== sisR) this.mudarCfg("i:sistema", sisR);
        if (par && par.perfil && par.eletrico) { var En = global.EleEnterrada; if (!En) { toast("O motor do perfil elétrico não carregou.", "erro"); return false; } this.cfg.perfil = { ele: 1, dn: En.PADRAO.dn, prof: En.PADRAO.prof }; }
        else if (par && par.perfil) { var HPf = global.HidPerfil; if (!HPf) { toast("O motor do perfil não carregou.", "erro"); return false; } this.cfg.perfil = { dn: HPf.PADRAO.dn, prof: HPf.PADRAO.prof, decl: HPf.minimoDe(HPf.PADRAO.dn) }; } }   /* F3: a linha de referência (RP) */
      if (ferr === "acessorio") { this.cfg.ferramenta = "acessorio"; this.cfg.famId = (par && par.famId) || "ra-registro-gaveta"; this.cfg.tipoId = (par && par.tipoId) || ""; }   /* P12 */
      if (ferr === "conexao-manual") { this.cfg.ferramenta = "conexao-manual"; this.cfg.tipoConexao = (par && par.tipo) || ""; this.cfg.matConexao = (par && par.material) || ""; }   /* frente 3 */
      /* trocar de ferramenta guarda o sistema/DN de antes quando cabe */
      if (ant && ferr === "tubo" && ant.ferramenta === "tubo") { ["sistema", "material", "dn", "pn", "classe", "iso", "cota", "cotaAuto", "inclinacao", "aplicacao", "angulo", "sentido"].forEach(function (k) { this.cfg[k] = ant[k]; }, this); }
      /* pedido explícito de sistema (armar("tubo", { sistema })) vence o de antes */
      if (par && par.sistema && ferr === "tubo" && this.cfg.sistema !== par.sistema) this.mudarCfg("i:sistema", par.sistema);
      this._eleDe = null; this._eleGancho2d();
      b.editarArmar("inst", {});
      /* na fita, só o botão da ferramenta armada fica aceso */
      try {
        var R = global.BimRibbon, aceso = ferr === "peca" ? (this.cfg.sistema === "eletrica" ? "eletroduto" : "aparelho") : (ferr === "acessorio" ? "acessorio-tubo" : this.cfg.perfil ? "" : ferr);
        if (R) { ["tubo", "aparelho", "eletroduto", "eletrocalha", "acessorio-tubo", "linha-ref"].forEach(function (k) { if (R.comando && R.comando(k)) R.setAtivo(k, k === aceso); }); if (global.BimShell && BimShell.pintarFita) BimShell.pintarFita(); }
      } catch (eR) {}
      this._planoCota();
      this.pintarProps();
      this.dica();
      return true;
    },
    /* O TUBO CLICADO MANDA (23/12/2026, pedido: "apertei PI, não preciso selecionar esgoto nem o tubo que eu quero; saiu desenhando"). Sem sistema escolhido
       (cfg.sisEsc) e sem traço aberto, o Tubo está no AUTOMÁTICO: o clique vale em cima do tubo de qualquer sistema e o traço nasce igual a ele (HidMao.herdar).
       ⚠ Sistema escolhido à mão continua mandando: é assim que a Ventilação sai do esgoto (a tomada) em vez de virar esgoto. */
    automatico: function () {
      var c = this.cfg; if (!c || c.ferramenta !== "tubo" || c.sisEsc || !this._previaHidro() || !global.HidMao || !global.HidMao.herdar) return false;
      var ctx = this._ctx(); return !(ctx && ctx.edit && ctx.edit.p1);
    },
    /* o filtro da busca do tubo sob o cursor no corte */
    _filtroSis: function () { var a = this.automatico(); return { sistema: a ? null : this.cfg.sistema, sistemas: a ? global.HidMao.sistemasTubo() : null, prefere: a ? this.cfg.sistema : null }; },
    /* sem o pontinho de encaixe (toque, clique rápido): o tubo a até 5 cm do clique em planta, de qualquer sistema; no empate fica o da ferramenta */
    _agarrarQualquer: function (est, famAval, p, yTrab) {
      var self = this, c = this.cfg, m = null;
      [c.sistema].concat(global.HidMao.sistemasTubo().filter(function (s) { return s !== c.sistema; })).forEach(function (s) {
        var a = self.agarrar(est, famAval, p, s, 0.05, yTrab, null); if (!a) return;   // hid:ok 5 cm: em cima do tubo (outro sistema passando perto não captura o ponto solto)
        var d = Math.hypot(a.x - p.x, a.z - p.z); if (!m || d < m.d - 1e-6) m = { alvo: a, sistema: s, d: d };
      });
      return m;
    },
    /* o traço fica igual ao tubo clicado → o recado para a pessoa ("" = nada a dizer) */
    _herdarTubo: function (est, alvo, sis) {
      var c = this.cfg, H = global.HidMao, h = H && H.herdar ? H.herdar(est, alvo, sis, c, c.dnEsc) : null; if (!h) return "";
      var I = BI(), mudouSis = h.sistema !== c.sistema, dn0 = c.dn;
      ["sistema", "material", "dn", "pn", "classe", "iso"].forEach(function (k) { c[k] = h[k]; });
      var S = I.SISTEMAS[c.sistema];
      if (mudouSis) { if (COTA_PADRAO[c.sistema] != null) c.cota = COTA_PADRAO[c.sistema]; c.aplicacao = ""; c.cotaAuto = !!S.gravidade; }
      if (S.gravidade && (mudouSis || dn0 !== c.dn)) c.inclinacao = this.inclinacaoDn(c.sistema, c.dn);
      return h.trecho == null ? (mudouSis ? " " + S.nome + "." : "") : " " + S.nome + ", " + I.MATERIAIS[c.material].nome + ", DN " + c.dn + (h.aviso ? " ⚠ " + h.aviso : (c.dnEsc === c.dn ? " (o que você escolheu)" : "")) + ".";
    },
    /* o Deslocamento que a tela mostra: com o traço aberto é a altura do PONTO ATUAL (a do tubo clicado). ⚠ Antes mostrava a cota padrão da ferramenta
       (0,60 m) com o tubo a 2,96 m, e parecia que o próximo trecho ia sair a 0,60 */
    cotaMostrada: function () {
      var ctx = this._ctx(), ed = ctx && ctx.edit;
      return ed && ed.p1 && this.cfg && this.cfg.ferramenta === "tubo" && this._previaHidro() ? Math.round((ed.p1.y - this._baseEmCurso(ed)) * 1000) / 1000 : this.alturaTrabalho(false);
    },
    /* os DN da lista: do material do traço; no automático, antes do clique, os dos tubos de água e de esgoto (o tubo ainda não foi escolhido) */
    dnsLista: function () {
      var c = this.cfg, I = BI(), M = I.MATERIAIS[c.material], v = arrL(M && M.dns).slice();
      if (this.automatico()) ["agua_fria", "esgoto", "pluvial"].forEach(function (s) { arrL(I.MATERIAIS[I.SISTEMAS[s].material].dns).forEach(function (d) { if (v.indexOf(d) < 0) v.push(d); }); });
      return v.sort(function (a, b) { return a - b; });
    },
    /* { sistema, dn }: as listas da barra e das Propriedades ("" = do tubo clicado) */
    escolhasTubo: function () {
      var c = this.cfg, I = BI(), ctx = this._ctx(), solto = !(ctx && ctx.edit && ctx.edit.p1) && this._previaHidro(), cl = { id: "auto", rotulo: "Do tubo clicado" };
      return { solto: solto,
        sistema: { valor: solto && !c.sisEsc ? "auto" : c.sistema, opcoes: (solto ? [cl] : []).concat(["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"].concat(/^(agua_fria|agua_quente|esgoto|ventilacao|pluvial)$/.test(c.sistema) ? [] : [c.sistema]).map(function (s) { return { id: s, rotulo: I.SISTEMAS[s].nome }; })) },
        dn: { valor: solto && !c.dnEsc ? "auto" : String(solto ? c.dnEsc : c.dn), opcoes: (solto ? [cl] : []).concat(this.dnsLista().map(function (d) { return { id: String(d), rotulo: "DN " + d }; })) } };
    },
    /* o traço terminou (Esc, destino): a barra e as Propriedades voltam a "Do tubo clicado" */
    aoFimTraco: function () {
      if (this._eleDe) { this._eleDe = null; this._eleUlt = null; this.eleNaCaixa = false; this._eleDesenhar(null); }
      var self = this, c = this.cfg; if (!c || c.ferramenta !== "tubo") return;
      setTimeout(function () { var x = self._ctx(); if (self.cfg === c && x && x.edit && !x.edit.p1) self.pintarProps(); }, 0);
    },
    dica: function () {
      var c = this.cfg; if (!c) return;
      var I = BI(), S = I.SISTEMAS[c.sistema];
      var t;
      if (c.ferramenta === "acessorio") t = this.dicaAcessorio();   /* P12 */
      else if (c.ferramenta === "conexao-manual") t = this.dicaConexaoManual();   /* frente 3 */
      else if (c.ferramenta === "linha-ref") t = this.dicaLinhaRef();   /* F3 */
      else if (c.ferramenta === "peca") t = I.PECAS[c.peca].nome + ": clique onde colocar" + (S.grupo === "eletrica" ? " (altura do piso em Propriedades)" : " (no piso)") + ". Esc encerra.";
      else if (!this._previaHidro()) t = S.nome + " " + (I.MATERIAIS[c.material] && I.MATERIAIS[c.material].secao === "retangular" ? Math.round(c.larg * 100) + "×" + Math.round(c.alt * 100) + " cm" : "DN " + c.dn) +   /* P8: a dica do master */
        ": clique o INÍCIO e os pontos seguintes (cota inicial " + fmt(c.cota, 2) + " m" + (S.gravidade ? (c.sentido === "sobe" ? ", subindo " : ", descendo ") + fmt(c.inclinacao, 2) + "%" : "") + "). Clique num ponto de aparelho, na ponta ou no meio de outro tubo para ligar. Esc encerra.";
      else t = S.nome + " " + (I.MATERIAIS[c.material] && I.MATERIAIS[c.material].secao === "retangular" ? Math.round(c.larg * 100) + "×" + Math.round(c.alt * 100) + " cm" : "DN " + c.dn) +
        ": clique o INÍCIO e os pontos seguintes (altura de trabalho " + fmt(this.alturaTrabalho(false), 2) + " m do nível" + (c.cotaAuto && S.gravidade ? " — automática, logo abaixo do piso" : "") + (S.gravidade ? ", inclinação " + fmt(c.inclinacao, 2) + "%" : "") + "; o traço anda a 90° e 45°" + (c.angulo === "livre" ? " — ÂNGULO LIVRE ligado" : "") + "). Clique num ponto de aparelho, num tubo vertical, na ponta ou no meio de outro tubo para ligar. Esc encerra.";
      if (this._eleLigado()) t += " Entre duas caixas ou tomadas, o eletroduto vai " + this._nomeCaminho().toLowerCase() + " (Propriedades › Caminho).";
      status(t);
      try { var ctx = this._ctx(); if (ctx) ctx.hint(t); } catch (e) {}
    },
    _ctx: function () { var b = B(); return b && b._instCtx ? b._instCtx() : null; },
    /* o plano onde o clique cai = a cota do traço (o raio do mouse acerta o
       ponto certo em perspectiva); sem traço aberto, a cota inicial */
    _planoCota: function () {
      var ctx = this._ctx(), c = this.cfg; if (!ctx || !c || ctx.edit.p1) return;
      ctx.edit.instY = this.planoY(ctx.edit.base || 0);
    },
    /* a cota do plano de clique sem traço aberto (o js/bim.js pergunta aqui depois do Esc) */
    planoY: function (base) {
      var c = this.cfg, I = BI(); base = base || 0; if (!c || !I) return base;
      if (c.ferramenta === "peca") return I.PECAS[c.peca].sistemas[0] === "eletrica" ? (c.peca === "caixa_octogonal" ? base + num(c.cota, 2.75) : base + num(c.alturaPiso, 0.3)) : base;
      return base + this.alturaTrabalho(false);
    },
    /* QUALIDADE VISUAL 2 (rodada 2): a ALTURA DE TRABALHO do esgoto/pluvial é AUTOMÁTICA até a pessoa digitar uma —
       logo abaixo do piso acabado: −(cobrimento + DE/2), e a queda acumula com a inclinação a cada trecho. Desenhando
       a partir do tubo de queda (o traço SOBE para o aparelho) começa mais fundo, na cota padrão, para sobrar queda.
       Antes era −0,30 m fixo para tudo: o ramal do lavatório passava por baixo da caixa sifonada e subia nela. */
    COBRIMENTO: 0.02,   /* m de argamassa sobre o tubo no enchimento (geometria, o mesmo do traçado automático) */
    alturaTrabalho: function (sobe) {
      var c = this.cfg, I = BI(); if (!c) return 0;
      var S = I && I.SISTEMAS[c.sistema];
      if (!c.cotaAuto || !S || !S.gravidade || c.ferramenta === "peca") return num(c.cota, 0);
      if (sobe) return num(COTA_PADRAO[c.sistema], -0.3);
      return r4(-(this.COBRIMENTO + num(c.dn, 100) / 2000));
    },

    /* ⚠ O NÍVEL DO TRAÇO (14/12/2026, print de cliente: na vista da Cobertura, o "+" do ponto da bacia do térreo criou um tubo de esgoto
       da bacia até o telhado). O 1º clique decide o nível de referência do traço INTEIRO (altura de trabalho, cota digitada, Ligar A → B,
       renivelar): começou numa louça/peça → o pavimento DELA (HidPavimentos.nivelDaPeca), não o da vista; senão, o da vista, como sempre.
       Fica em this._baseTraco até o próximo 1º clique (todo traço novo passa por aqui com ed.p1 vazio e reescreve).
       → { base, aviso } — aviso = o texto para a pessoa saber que a vista e o traço estão em níveis diferentes ("" quando não estão). */
    _nivelTraco: function (est, alvo, baseVista) {
      var V = global.HidPavimentos, E = global.BimEdit, niveis = [];
      try { niveis = E && E.niveisAtuais ? E.niveisAtuais() || [] : []; } catch (eN) { niveis = []; }
      var vista = null, tol = V && V.K ? V.K.tolDy : 0.01;
      (niveis || []).forEach(function (n) { if (n && isFinite(+n.elevacao) && Math.abs(+n.elevacao - baseVista) <= tol) vista = vista || n; });
      var nomeV = vista ? String(vista.nome || "Nível") : "da vista";
      this._baseTraco = null;
      var np = null; try { np = V && V.nivelDaPeca ? V.nivelDaPeca(est, alvo, niveis) : null; } catch (eP) { np = null; }
      if (np && Math.abs(np.cota - baseVista) > tol) {
        this._baseTraco = { cota: np.cota, nome: np.nome };
        return { base: np.cota, aviso: " ⚠ A vista ativa é «" + nomeV + "» (" + fmt(baseVista, 2) + " m), mas a peça está em «" + np.nome + "» (" + fmt(np.cota, 2) + " m): o traço usa o nível da peça." };
      }
      /* ponto SOLTO numa vista que não é pavimento (cobertura, telhado, terreno): o tubo nasce na cota dela — avisa, não muda (pode ser de propósito: pluvial no telhado) */
      if (!alvo && vista && V && V.K && V.K.foraDosNiveis && V.K.foraDosNiveis.test(String(vista.nome || "")))
        return { base: baseVista, aviso: " ⚠ A vista ativa é «" + nomeV + "» (" + fmt(baseVista, 2) + " m): o ponto solto nasce nessa cota. Para a instalação de um pavimento, abra a planta dele ou comece no ponto da peça." };
      return { base: baseVista, aviso: "" };
    },
    /* a base do traço em curso (o nível escolhido no 1º clique; sem escolha, o da vista) */
    _baseEmCurso: function (ed) { return this._baseTraco && ed && ed.p1 ? this._baseTraco.cota : (ed && ed.base) || 0; },

    /* próximo id livre do prefixo (t = trecho, k = peça) — olhando as ops */
    _proxId: function (pref, ops) {
      var mx = 0, re = new RegExp("^" + pref + "(\\d+)$");
      (ops || []).forEach(function (o) { var m = re.exec(String(o && o.id || "")); if (m) mx = Math.max(mx, parseInt(m[1], 10)); });
      this._seq = this._seq || {};
      var v = Math.max(mx, this._seq[pref] || 0) + 1; this._seq[pref] = v;
      return pref + v;
    },

    /* ------------------------------------------------ AGARRAR (snap)
     * Perto do clique (em planta), nesta ordem: ponto de ligação de aparelho
     * do MESMO sistema, ponta de trecho, peça (ralo/caixa), meio de trecho
     * (vira tê). Devolve o ponto 3D EXATO do alvo. */
    /* ⚠ TUBO CURTO (05/11/2026, pedido do Rogério): `longe` = o ponto onde o traço COMEÇOU. Ele e as bocas da mesma conexão (todas
       as pontas que caem nele) não atraem o 2º clique: com o raio de 15 cm, sair de um tê e clicar a 10 cm dele puxava o clique de
       volta à própria boca ("Pontos muito próximos") e o tubo curto — ou o joelho de 45° logo na saída — não nascia. Tem de nascer
       com qualquer comprimento. */
    agarrar: function (estado, famAval, p, sistema, raio, yTrab, longe) {
      var I = BI(); raio = raio || 0.15;
      if (!p || !estado) return null;
      function dPlan(a) { var dx = a.x - p.x, dz = a.z - p.z; return Math.sqrt(dx * dx + dz * dz); }
      function noInicio(a) { return !!longe && Math.abs(a.x - longe.x) + Math.abs(a.z - longe.z) <= I.TOL + 1e-6 && (a.y == null || longe.y == null || Math.abs(a.y - longe.y) <= I.TOL + 1e-6); }
      var melhor = null, dm = raio;
      function ver(alvo, d, prio) { if (noInicio(alvo)) return; if (d <= dm + 1e-9 && (!melhor || prio < melhor.prio || (prio === melhor.prio && d < dm))) { melhor = alvo; melhor.prio = prio; dm = d; } }
      I.conectoresDoEstado(estado, famAval).forEach(function (k) { if (k.sistema === sistema) ver({ tipo: "aparelho", x: k.x, y: k.y, z: k.z, dn: k.dn, nome: k.nome, famInst: k.famInst, parede: k.parede || null, dirTubo: k.dirTubo || null, papel: k.papel || null, cabe: k.cabe === 1 && k.pecaCabe === 1 ? 1 : 0 }, dPlan(k), 0); });   /* FAMIMPORT: famInst (o DN do conector importado) */
      var inst = estado.instalacoes || { trechos: [], pecas: [] };
      /* os tubos que SAEM do ponto de partida não são alvo (nem a ponta nem o meio): ligar neles a poucos cm punha o tubo novo EM CIMA
         deles (nó de 4 trechos, dois tubos no mesmo lugar) — revisor, 05/11/2026 */
      function saiDoInicio(t) { return !!longe && (noInicio(t.p1) || noInicio(t.p2)); }
      inst.trechos.forEach(function (t) {
        if (t.sistema !== sistema || saiDoInicio(t)) return;
        /* ⚠ QUALIDADE VISUAL 2: tubo VERTICAL (tubo de queda, coluna) em planta é um ponto — as duas pontas
           caem no mesmo lugar e a de CIMA ganhava: o esgoto nascia a 2,80 m e descia no vaso (print do
           Rogério). Com a cota de trabalho dentro dele, o alvo é o tubo NAQUELA cota (vira tê/junção). */
        var vert = Math.abs(t.p1.x - t.p2.x) < 1e-6 && Math.abs(t.p1.z - t.p2.z) < 1e-6, y0 = Math.min(t.p1.y, t.p2.y), y1 = Math.max(t.p1.y, t.p2.y);
        if (vert && yTrab != null && isFinite(yTrab) && yTrab > y0 + I.TOL && yTrab < y1 - I.TOL) { ver({ tipo: "vertical", x: t.p1.x, y: r4(yTrab), z: t.p1.z, dn: t.dn, trecho: t.id }, dPlan(t.p1), 1); return; }
        [t.p1, t.p2].forEach(function (q) { ver({ tipo: "ponta", x: q.x, y: q.y, z: q.z, dn: t.dn, trecho: t.id }, dPlan(q), 1); });
      });
      inst.pecas.forEach(function (k) { if (k.sistema === sistema) ver({ tipo: "peca", x: k.x, y: k.y, z: k.z, peca: k.peca, id: k.id, hub: k.hub || null }, dPlan(k), 2); });
      if (!melhor) inst.trechos.forEach(function (t) {
        if (t.sistema !== sistema || t.vertical || saiDoInicio(t)) return;
        var ax = t.p2.x - t.p1.x, az = t.p2.z - t.p1.z, L2 = ax * ax + az * az; if (!(L2 > 0)) return;
        var u = ((p.x - t.p1.x) * ax + (p.z - t.p1.z) * az) / L2; if (u <= 0.02 || u >= 0.98) return;
        var q = { x: t.p1.x + ax * u, y: t.p1.y + (t.p2.y - t.p1.y) * u, z: t.p1.z + az * u };
        /* ⚠ MEIO DE UM TUBO EM OUTRA ALTURA (26/11/2026, bancada): o ramal a 1,20 m corre na mesma parede, por cima, do traço a 0,58 m — em planta ele está
           "a 0 cm" e todo clique solto ao longo da parede virava tê nele. Longe da altura de trabalho (mais de 30 cm) não puxa: quem quer ligar nele
           clica no tubo (o pontinho de encaixe da tela, js/hidselecaoui.js, já vem com a altura certa). */
        if (!(I.SISTEMAS[sistema] && I.SISTEMAS[sistema].gravidade) && yTrab != null && isFinite(yTrab) && Math.abs(q.y - yTrab) > 0.30) return;   // hid:ok 30 cm: fora da faixa da altura de trabalho (só a água: o esgoto corre todo sob o piso)
        ver({ tipo: "meio", x: r4(q.x), y: r4(q.y), z: r4(q.z), dn: t.dn, trecho: t.id }, dPlan(q), 3);
      });
      /* C1 (13/11/2026): a PONTA de um tubo que já chega numa caixa/ralo fica DENTRO da captura dela — o clique ali é na peça (ligar mais um
         aparelho na caixa), não no fim daquele tubo */
      if (melhor && melhor.tipo === "ponta") {
        var kP = arrL(inst.pecas).filter(function (k) { var Pk = I.PECAS[k.peca]; return k.sistema === sistema && Pk && /^(caixa_sifonada|ralo_|caixa_inspecao)/.test(k.peca) && Math.hypot(k.x - melhor.x, k.z - melhor.z) <= num(Pk.captura, 0) + I.TOL; })[0];
        if (kP) melhor = { tipo: "peca", x: kP.x, y: kP.y, z: kP.z, peca: kP.peca, id: kP.id, hub: kP.hub || null, prio: 2 };
      }
      return melhor;
    },

    /* TOMADA DA VENTILAÇÃO (14/12/2026): o esgoto sob o clique de onde a ventilação sai, a até 15 cm em planta.
       1º o tubo de queda (esgoto vertical): o TOPO dele — a ventilação primária continua para cima (vários trechos na mesma prumada: o mais alto);
       senão o corpo de um esgoto não vertical (entre 2 % e 98 % dele, como o "meio" do agarrar): a junção nasce ali.
       → { tipo: "tomada", modo: "topo"|"corpo", x, y, z, dn, trecho } | null */
    agarrarTomadaVent: function (estado, p) {
      var I = BI(), RAIO = 0.15; this._avisoTomada = ""; if (!I || !estado || !p) return null;   // hid:ok 15 cm: o mesmo raio de captura do agarrar
      var trs = ((estado.instalacoes || {}).trechos || []).filter(function (t) { return t && t.sistema === "esgoto" && t.p1 && t.p2; });
      /* ⚠ (revisão Codex, 14/12/2026) o MESMO critério de vertical do motor (BimInst geometria: desvio em planta até 5 % do comprimento) — o
         tubo de queda com 1 cm de desvio lateral é vertical para a rede e não era achado aqui */
      function vert(t) { var dx = t.p2.x - t.p1.x, dy = t.p2.y - t.p1.y, dz = t.p2.z - t.p1.z, L = Math.sqrt(dx * dx + dy * dy + dz * dz); return L > 0 && Math.sqrt(dx * dx + dz * dz) <= 0.05 * L; }   // hid:ok 5 %: o vertical de BimInst.geometria
      function dPl(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z)); }
      function d3(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)); }
      /* ⚠ (revisão Codex, volta 2) o tubo de queda do PRÉDIO (hidpredio, "predio") tem a ventilação gerada pelo Projeto: a rede recusa a emenda
         nele, e a ferramenta dizia "Ligado" com o pé da ventilação solto. Fica fora, com o motivo na mensagem */
      var selfT = this, predioPerto = null;
      function doPredio(t) { if (!t.predio) return false; predioPerto = predioPerto || t; return true; }
      /* ⚠ (revisão Codex) o tubo SOB O CURSOR primeiro (o mais perto, vertical ou deitado): antes o topo mais ALTO a até 15 cm vencia e o clique
         no eixo de uma prumada escolhia a vizinha, 14 cm ao lado, só por ser mais alta */
      var melhor = null;
      trs.forEach(function (t) {
        if (vert(t)) {
          var qT = t.p1.y >= t.p2.y ? t.p1 : t.p2, dT = dPl(qT, p);
          if (dT <= RAIO && doPredio(t)) return;
          if (dT <= RAIO && (!melhor || dT < melhor.d)) melhor = { modo: "topo", t: t, q: qT, d: dT };
          return;
        }
        var ax = t.p2.x - t.p1.x, az = t.p2.z - t.p1.z, L2 = ax * ax + az * az; if (!(L2 > 1e-9)) return;
        var u = ((p.x - t.p1.x) * ax + (p.z - t.p1.z) * az) / L2; if (u <= 0.02 || u >= 0.98) return;   // hid:ok 2 % das pontas: o mesmo corte do "meio" do agarrar
        var q = { x: t.p1.x + ax * u, y: t.p1.y + (t.p2.y - t.p1.y) * u, z: t.p1.z + az * u }, d = dPl(q, p);
        if (d <= RAIO && (!melhor || d < melhor.d)) melhor = { modo: "corpo", t: t, q: q, d: d };
      });
      var avisoPredio = function () { if (predioPerto) selfT._avisoTomada = " O tubo de queda " + predioPerto.id + " é do prédio (Projeto): a ventilação dele já sai do Projeto — a tomada não é feita nele."; return null; };
      if (!melhor) return avisoPredio();
      if (melhor.modo === "corpo") return { tipo: "tomada", modo: "corpo", x: r4(melhor.q.x), y: r6(melhor.q.y), z: r4(melhor.q.z), dn: Number(melhor.t.dn) || 0, trecho: melhor.t.id };
      /* a prumada em vários trechos: sobe pelos trechos verticais EMENDADOS no topo (pé no topo do anterior, dentro da tolerância de nó) até o último */
      var tA = melhor.t, qA = melhor.q, usados = [tA], achou = true;
      while (achou) {
        achou = false;
        trs.forEach(function (u2) {
          if (achou || !tA || usados.indexOf(u2) >= 0 || !vert(u2)) return;
          var lo = u2.p1.y <= u2.p2.y ? u2.p1 : u2.p2, hi = lo === u2.p1 ? u2.p2 : u2.p1;
          /* ⚠ (revisão Codex, volta 2) a MESMA distância 3D de nó do motor (BimInst: dist ≤ TOL): 18 mm em planta + 18 mm em altura = 25 mm,
             desligados para a rede — antes a busca subia para a outra prumada */
          if (d3(lo, qA) <= I.TOL + 1e-6 && hi.y > qA.y + 1e-6) { if (doPredio(u2)) { achou = false; tA = null; return; } tA = u2; qA = hi; usados.push(u2); achou = true; }
        });
        if (!tA) return avisoPredio();
      }
      return { tipo: "tomada", modo: "topo", x: qA.x, y: qA.y, z: qA.z, dn: Number(tA.dn) || 0, trecho: tA.id };
    },

    /* ⚠ CLICAR EM QUALQUER LUGAR DA LOUÇA (29/11/2026, hidro à mão F1 — o Rogério: "vou escolher a peça, vamos supor uma pia; a saída da pia ele vai
       identificar"): o clique DENTRO da caixa de contorno da família (em planta; no 3D o ponto que a malha dela devolve) vale o ponto de ligação dela no
       sistema da ferramenta — o mesmo que o pontinho do conector seria. Mais de um conector do sistema: o mais perto do clique. Vários volumes sob o
       clique (a louça sobre a bancada): o de menor planta que tem conector do sistema. Só roda quando NADA mais está sob o cursor (o encaixe em tubo,
       ponta, meio ou caixa não muda). → alvo { tipo: "aparelho", …, corpo: true } | null */
    alvoSobreLouca: function (estado, famAval, p, sistema) {
      var I = BI(); if (!I || !estado || !p || !I.volumesFamilias || !I.conectoresDoEstado) return null;
      var vols = [], cons = []; try { vols = I.volumesFamilias(estado, famAval); cons = I.conectoresDoEstado(estado, famAval); } catch (e) { return null; }
      var TOLC = 0.02, melhor = null;   // hid:ok 2 cm: a borda da caixa de contorno (geometria do clique, não norma)
      var com3d = isFinite(Number(p.y));
      vols.forEach(function (v) {
        var dx = p.x - v.cx, dz = p.z - v.cz, u = dx * v.ux + dz * v.uz, w = -dx * v.uz + dz * v.ux;
        if (Math.abs(u) > v.hl + TOLC || Math.abs(w) > v.hw + TOLC) return;
        var area = v.hl * v.hw;
        arrL(cons).forEach(function (k) {
          if (String(k.famInst) !== String(v.id) || k.sistema !== sistema) return;
          var d = Math.hypot(k.x - p.x, k.z - p.z, com3d ? (k.y - p.y) * 0.5 : 0);   // hid:ok a cota pesa metade: o clique no plano de trabalho não tem a altura do conector
          if (!melhor || area < melhor.area - 1e-9 || (Math.abs(area - melhor.area) <= 1e-9 && d < melhor.d)) melhor = { area: area, d: d, k: k };
        });
      });
      if (!melhor) return null;
      var k0 = melhor.k;
      return { tipo: "aparelho", x: k0.x, y: k0.y, z: k0.z, dn: k0.dn, nome: k0.nome, famInst: k0.famInst, parede: k0.parede || null, corpo: true };
    },

    /* ------------------------------------------------ O ELETRODUTO À MÃO ENTRE DUAS CAIXAS (29/12/2026, js/elemanual.js)
     * Pedido do dono: "puxar o eletroduto manual para ele vir pela parede. Não consegui, ele veio por cima. Tem que ter a opção".
     * Clicar numa caixa, tomada, interruptor ou quadro e depois noutra cria o eletroduto pelo CAMINHO escolhido (Por cima / Pela parede),
     * com a rota tracejada antes do segundo clique. Se o segundo clique é fora de uma caixa, o traço segue como sempre, ponto a ponto. */
    _caminhoElet: "teto",   /* a última escolha vale até fechar o programa */
    caminhoElet: function () { return this._caminhoElet === "parede" ? "parede" : "teto"; },
    _nomeCaminho: function (v) { return (v || this.caminhoElet()) === "parede" ? "Pela parede" : "Por cima (teto)"; },
    _eleLigado: function () { var c = this.cfg; return !!(global.EleManual && c && c.ferramenta === "eletroduto" && c.sistema === "eletrica" && this._previaHidro()); },
    /* a caixa sob o clique: a do encaixe; no 3D a mais perto do cursor NA TELA (o raio bate na parede, não na caixa embutida); na planta, em até 15 cm */
    _eleAchar: function (lista, p, ev) {
      var EM = global.EleManual, b = B();
      if (ev && ev._alvo) { var q = EM.pontaDe(lista, ev._alvo, 0.12); if (q) return q; }
      if (ev && isFinite(ev.clientX) && b && b.telaDe) {
        var best = null;
        lista.forEach(function (P) {
          var a = b.telaDe(P.p[0], P.p[1], P.p[2]); if (!a || a.atras) return;
          var a2 = b.telaDe(P.p[0], P.p[1] + 0.07, P.p[2]), raio = Math.max(18, a2 ? Math.sqrt((a2.x - a.x) * (a2.x - a.x) + (a2.y - a.y) * (a2.y - a.y)) : 18);
          var d = Math.sqrt((a.x - ev.clientX) * (a.x - ev.clientX) + (a.y - ev.clientY) * (a.y - ev.clientY));
          if (d <= raio && (!best || d < best.d)) best = { P: P, d: d };
        });
        return best ? best.P : null;
      }
      return p ? EM.pontaDe(lista, { x: p.x, z: p.z }, 0.15) : null;
    },
    _elePlano: function (ctx, de, para, caminho) {
      var c = this.cfg;
      return global.EleManual.plano({ estado: ctx.edit.estado, avaliar: ctx.famAval, de: de, para: para, caminho: caminho || this.caminhoElet(), dn: c.dn, material: c.material, prefixo: "elm-" + Date.now().toString(36) });
    },
    _eleDeAqui: function (P) { return { id: P.fam.length ? P.fam[0] : P.id, p: { x: P.p[0], y: P.p[1], z: P.p[2] } }; },
    /* o clique → true quando é daqui */
    eleClique: function (ctx, p, ev) {
      if (!this._eleLigado() || !ctx || !ctx.edit || (ev && (ev._ensaio || ev._forcar || ev._doConector || ev._eleLivre))) return false;
      var ed = ctx.edit, EM = global.EleManual; if (this._eleDe && !ed.p1) this._eleDe = null;
      if (!ed.estado || (ed.p1 && !this._eleDe)) return false;
      var lista = EM.pontas(ed.estado, ctx.famAval), P = this._eleAchar(lista, p, ev);
      var evG = ev ? { clientX: ev.clientX, clientY: ev.clientY, shiftKey: !!ev.shiftKey, altKey: !!ev.altKey, _planta: ev._planta, _corte: ev._corte } : {};
      if (!ed.p1) {
        if (!P) return false;
        var de = this._eleDeAqui(P); de.clique = { p: p ? { x: p.x, y: p.y, z: p.z } : de.p, ev: evG };
        ctx.inicio(de.p); this._eleDe = de;
        ctx.hint("Saindo da caixa. Caminho: " + this._nomeCaminho() + " (a tecla C troca). Clique a outra caixa, tomada ou interruptor; Esc cancela.");
        this.pintarProps();
        return true;
      }
      var A = EM.pontaDe(lista, { id: this._eleDe.id }, 0.12);
      if (!A) { this._eleFim(ctx); return false; }
      if (!P) {   /* o segundo ponto é solto: o traço de sempre, saindo da mesma caixa */
        var saida = this._eleDe.clique || { p: this._eleDe.p, ev: {} }, base = ed.base || 0;
        this._eleFim(ctx);
        var alvo = this.agarrar(ed.estado, ctx.famAval, saida.p, this.cfg.sistema, null, base + this.alturaTrabalho(true), null);
        this.clique(ctx, saida.p, { _forcar: true, _eleLivre: true, _alvo: alvo });
        if (ctx.edit.p1) { var e2 = {}; Object.keys(ev || {}).forEach(function (k) { e2[k] = ev[k]; }); e2.clientX = ev && ev.clientX; e2.clientY = ev && ev.clientY; e2._eleLivre = true; this.clique(ctx, p, e2); }
        return true;
      }
      if (P.id === A.id) { ctx.hint("É a mesma caixa: clique na outra ponta, ou Esc."); return true; }
      var caminho = this.caminhoElet(), r = this._elePlano(ctx, A, P, caminho);
      if (!r.ok) {
        var msg = "Não dá para ir " + this._nomeCaminho(caminho).toLowerCase() + ": " + r.motivo + ".";
        if (r.porCima && typeof global.confirm === "function" && global.confirm(msg + "\n\nFazer este eletroduto por cima (pelo teto)?")) { caminho = "teto"; r = this._elePlano(ctx, A, P, caminho); }
        if (!r.ok) { ctx.hint(msg + " Nada foi criado."); status(msg); return true; }
      }
      this._eleDesenhar(null);
      ctx.op({ op: "lote", id: "elm-lote-" + Date.now().toString(36), origem: "ele-manual", pedido: "Eletroduto à mão entre duas caixas", ops: r.ops });
      var prox = this._eleDeAqui(P); this._eleDe = null;
      ctx.inicio(prox.p); this._eleDe = prox; ctx.marcar();
      var t = "Eletroduto criado " + this._nomeCaminho(caminho).toLowerCase() + ": " + fmt(r.comprimento, 2) + " m" + (r.curvas ? ", " + r.curvas + (r.curvas > 1 ? " curvas" : " curva") : "") + "." + (r.avisos.length ? " ⚠ " + r.avisos.join("; ") + "." : "") + " Clique a próxima caixa para continuar, ou Esc.";
      ctx.hint(t); status(t); this.pintarProps();
      return true;
    },
    _eleFim: function (ctx) { this._eleDe = null; this._eleUlt = null; this.eleNaCaixa = false; this._eleDesenhar(null); if (ctx && ctx.fim) ctx.fim(); },
    /* a rota tracejada (3D: o mesmo desenho da sugestão de rota; planta: por cima do desenho) */
    _eleDesenhar: function (pts) {
      var segs = [], b = B(), i;
      for (i = 1; pts && i < pts.length; i++) segs.push({ a: { x: pts[i - 1][0], y: pts[i - 1][1], z: pts[i - 1][2] }, b: { x: pts[i][0], y: pts[i][1], z: pts[i][2] }, sistema: "eletrica" });
      try { if (b && b.sugestaoInst && (segs.length || this._eleRota)) b.sugestaoInst(segs.length ? segs : null); } catch (e) {}
      this._eleRota = segs.length ? pts : null;
      if (!pts && typeof document !== "undefined") Array.prototype.forEach.call(document.querySelectorAll("g.ele-man"), function (g) { g.parentNode.removeChild(g); });
    },
    _elePrevia: function (ctx, p, ev) {
      var EM = global.EleManual, lista = EM.pontas(ctx.edit.estado, ctx.famAval), A = EM.pontaDe(lista, { id: this._eleDe.id }, 0.12), P = this._eleAchar(lista, p, ev);
      if (!A || !P || P.id === A.id) { this._eleDesenhar(null); return false; }
      var r = this._elePlano(ctx, A, P);
      if (!r.ok) { this._eleDesenhar(null); status(this._nomeCaminho() + " não dá: " + r.motivo + ". Clique para ver a opção por cima, ou tecla C."); return true; }
      this._eleDesenhar(r.pontos);
      status(this._nomeCaminho() + " · " + fmt(r.comprimento, 2) + " m" + (r.curvas ? " · " + r.curvas + (r.curvas > 1 ? " curvas" : " curva") : "") + ". Clique para criar (C troca o caminho).");
      return true;
    },
    /* o movimento no 3D (gancho no js/bim.js): sobre a outra caixa, a rota no lugar do tubo reto → true */
    eleMover: function (e) {
      this.eleNaCaixa = false;
      var ctx = this._eleDe ? this._ctx() : null;
      if (!ctx || !ctx.edit || !ctx.edit.p1 || !this._eleLigado()) { if (this._eleDe && ctx && ctx.edit && !ctx.edit.p1) { this._eleDe = null; this._eleDesenhar(null); } return false; }
      this._eleUlt = { e: { clientX: e.clientX, clientY: e.clientY } };
      this.eleNaCaixa = this._elePrevia(ctx, null, this._eleUlt.e);
      return this.eleNaCaixa;
    },
    eleMover2d: function (id, p) {
      var ctx = this._eleDe ? this._ctx() : null, D = global.Bim2D, K = global.BimInstCon, c = D && D._cache ? D._cache[id] : null;
      if (typeof document !== "undefined") Array.prototype.forEach.call(document.querySelectorAll("g.ele-man"), function (g) { g.parentNode.removeChild(g); });
      if (!ctx || !ctx.edit || !ctx.edit.p1 || !this._eleLigado() || !c || !c.svg || !p || !K) return;
      var def = D.def ? D.def(id) : null; if (!def) return;
      var w = def.tipo === "planta" ? { x: p[0], z: p[1] } : K.doDesenho(def, { x: p[0], y: p[1] }); if (!w) return;
      this._eleUlt = { id: id, p: p };
      if (!this._elePrevia(ctx, w, null) || !this._eleRota) return;
      var NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g"), d = "";
      g.setAttribute("class", "ele-man"); g.setAttribute("pointer-events", "none");
      this._eleRota.forEach(function (q, i) { var s = K.noDesenho(def, { x: q[0], y: q[1], z: q[2] }); if (s) d += (i ? "L" : "M") + r4(s.x) + " " + r4(s.y); });
      var el = document.createElementNS(NS, "path"); el.setAttribute("d", d); el.setAttribute("fill", "none"); el.setAttribute("stroke", "#b91c1c"); el.setAttribute("stroke-width", "2"); el.setAttribute("stroke-dasharray", "7 4"); el.setAttribute("vector-effect", "non-scaling-stroke");
      g.appendChild(el); c.svg.appendChild(g);
    },
    _eleRefazerPrevia: function () {
      var u = this._eleUlt; if (!u || !this._eleDe) return;
      if (u.e) this.eleMover(u.e); else this.eleMover2d(u.id, u.p);
    },
    /* a tecla C troca o caminho durante o traço que saiu de uma caixa (fora dele a letra fica para os atalhos) */
    _teclaCaminho: function (ev) {
      var U = BimInstUI; if (!ev || (ev.key !== "c" && ev.key !== "C") || ev.ctrlKey || ev.metaKey || ev.altKey || !U._eleDe || !U._eleLigado()) return;
      var t = ev.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable) return;
      var ctx = U._ctx(); if (!ctx || !ctx.edit || !ctx.edit.p1) return;
      ev.preventDefault(); ev.stopImmediatePropagation();
      U.mudarCfg("i:caminho", U.caminhoElet() === "parede" ? "teto" : "parede"); U.pintarProps();
    },
    _eleGancho2d: function () {
      var PM = global.BimPlantaModelar, U = this; if (!PM || !PM.mover2d || PM._eleManEmb) return;
      var m2 = PM.mover2d; PM._eleManEmb = true;
      PM.mover2d = function (id, ev, p) { var r = m2.apply(this, arguments); try { if (U._eleDe) U.eleMover2d(id, p); } catch (e) {} return r; };
    },
    /* TROCAR O CAMINHO de um eletroduto pronto (Propriedades e botão direito): um lote só */
    infoCaminho: function (uid) {
      var b = B(), EM = global.EleManual; if (!EM || !b || !b.editarEstado) return null;
      var id = String(uid).replace(/^edit:/, ""), est = b.editarEstado(); if (!est) return null;
      var t = ((est.estado.instalacoes || {}).trechos || []).filter(function (x) { return String(x.id) === id && x.sistema === "eletrica"; })[0]; if (!t) return null;
      return EM.caminhoDe(est.estado, function (f, tp, i) { return b.familiaAvaliar(f, tp, i); }, id);
    },
    trocarCaminho: function (uid, caminho) {
      var b = B(), EM = global.EleManual; if (!EM || !b || !b.editarEstado || !b.editarLote) return false;
      var id = String(uid).replace(/^edit:/, ""), est = b.editarEstado(); if (!est) return false;
      this._caminhoElet = caminho === "parede" ? "parede" : "teto";
      var info = this.infoCaminho(id); if (info && info.ok && info.onde === this.caminhoElet()) { toast("Este eletroduto já vai " + this._nomeCaminho().toLowerCase() + ".", "info"); return false; }
      var r = EM.refazer({ estado: est.estado, avaliar: function (f, tp, i) { return b.familiaAvaliar(f, tp, i); }, trecho: id, caminho: this.caminhoElet(), prefixo: "elm-" + Date.now().toString(36) });
      if (!r.ok) { var m = "O eletroduto continua como estava: " + r.motivo + "."; toast(m, "aviso"); status(m); return false; }
      if (!b.editarLote({ op: "lote", id: "elm-troca-" + Date.now().toString(36), origem: "ele-manual", pedido: "Mudar o caminho do eletroduto", ops: r.ops })) { toast("Não consegui gravar o novo caminho.", "erro"); return false; }
      try { b.selecionar(["edit:" + r.trechos[0]], "trocar"); } catch (e) {}
      var t = "Caminho trocado para " + this._nomeCaminho().toLowerCase() + ": " + fmt(r.comprimento, 2) + " m. Ctrl+Z volta." + (r.avisos.length ? " ⚠ " + r.avisos.join("; ") + "." : "");
      toast(t, r.avisos.length ? "aviso" : "ok"); status(t);
      return true;
    },

    /* ------------------------------------------------ CLIQUE no 3D */
    clique: function (ctx, p, ev) {
      if (this.cfg && this.cfg.ferramenta === "conexao-manual") { this.cliqueConexaoManual(ctx, p); return; }   /* frente 3 */
      if (this.cfg && this.cfg.ferramenta === "linha-ref") { this.cliqueLinhaRef(ctx, p, ev); return; }   /* F3: a linha de referência (RP) */
      if (!this._previaHidro()) return this._cliqueMaster(ctx, p);   /* P8: sem a prévia hidro, o traço do master */
      var c = this.cfg, I = BI(); if (!c || !ctx || !I) return;
      if (!(ev && ev._ensaio) && !this._ensaio) this.sugestaoLimpar();   /* o ÍMÃ: o clique muda o traço — a sugestão velha sai (a próxima vem no movimento) */
      if (this.eleClique(ctx, p, ev)) return;   /* entre duas caixas elétricas: o caminho escolhido (por cima / pela parede) */
      if (!p) { ctx.hint("Não achei o ponto — clique no plano de trabalho ou no modelo."); return; }
      var ed = ctx.edit, est = ed.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] }, base = ed.base || 0;
      /* TRAVA DE DIREÇÃO NO 3D (29/11/2026, js/hidtrava.js): o js/bim.js já projetou o cursor na direção travada (X, Z, vertical ou plano horizontal)
         e deixou o modo em ed._travaModo; o clique segue o MESMO caminho do corte (vertical / horizontal com a declividade do DN), sem procurar alvo */
      var travaM = ed._travaModo || null; ed._travaModo = null;
      /* MODELAR NA PAREDE (js/hidparede.js): o ponto já está no plano, travado e alinhado — segue o caminho do corte, sem procurar alvo nem travar de novo */
      var paredeM = !!ed._paredeModo; ed._paredeModo = false;
      if (paredeM && !(ev && ev._corte)) ev = { _corte: true, _alvo: null, altKey: false, shiftKey: !!(ev && ev.shiftKey) };
      if (travaM && ed.p1 && !(ev && ev._corte)) ev = { _corte: true, _alvo: null, _trava: travaM, altKey: false, shiftKey: !!(ev && ev.shiftKey) };
      /* C1: "Interligar a…" deixou o ponto de partida guardado — o 1º clique real começa nele e este mesmo clique é o destino */
      if (this._interligar && !ed.p1 && c.ferramenta === "tubo" && !(ev && ev._forcar)) {
        var a0 = this._interligar; this._interligar = null;
        this.clique(ctx, { x: a0.x, y: a0.y, z: a0.z }, { _forcar: true, _alvo: a0 });
        if (ctx.edit && ctx.edit.p1) return this.clique(ctx, p, ev);
      }
      if (c.ferramenta === "acessorio") { this.cliqueAcessorio(ctx, p); return; }   /* P12: registro/válvula no tubo */
      if (c.ferramenta === "peca") {
        var P = I.PECAS[c.peca], y = P.sistemas[0] === "eletrica" ? base + num(c.alturaPiso, 0.30) : base;
        if (c.peca === "caixa_octogonal") y = base + num(c.cota, 2.75);
        var op = { op: "peca", id: this._proxId("k", ed.ops), peca: c.peca, sistema: P.sistemas.indexOf(c.sistema) >= 0 ? c.sistema : P.sistemas[0],
                   x: r4(p.x), y: r4(y), z: r4(p.z), rotY: 0 };
        if (c.pecaDn) op.dn = c.pecaDn;
        if (P.materiais) op.material = c.pecaMat;
        if (P.sistemas[0] === "eletrica") op.alturaPiso = r4(y - base);
        ctx.op(op);
        ctx.hint(P.nome + " colocada" + (P.sistemas[0] === "eletrica" && c.peca !== "caixa_octogonal" ? " a " + fmt(y - base, 2) + " m do piso" : "") + ". Clique para outra, ou Esc.");
        ctx.marcar(); return;
      }
      var autoT = !(ev && (ev._ensaio || ev._doConector)) && this.automatico();
      var S = I.SISTEMAS[c.sistema], livre = this.livre(ev) && !(ev && ev._trava);   /* a trava de direção manda: Alt/Ângulo livre não a solta */
      /* SNAP VISÍVEL (14/11/2026, js/hidselecaoui.js): o encaixe que o pontinho mostra sob o cursor é o ponto do clique — exatamente ele */
      if (!(ev && ev._alvo !== undefined) && !(ev && ev._corte) && global.HidSelecaoUI && global.HidSelecaoUI.encaixeDoClique) {
        var enc0 = global.HidSelecaoUI.encaixeDoClique(autoT ? null : c.sistema);
        if (enc0) { p = { x: enc0.P.x, y: enc0.P.y, z: enc0.P.z }; ev = Object.assign({}, ev || {}, { _encaixe: true, _alvo: enc0.alvo, _sis: enc0.sistema }); }
      }
      if (autoT && !(ev && ev._alvo !== undefined)) { var qq = this._agarrarQualquer(est, ctx.famAval, p, base + this.alturaTrabalho(true)); if (qq) ev = Object.assign({}, ev || {}, { _forcar: true, _alvo: qq.alvo, _sis: qq.sistema }); }
      var herdou = "";
      if (!ed.p1 && c.ferramenta === "tubo" && !(ev && ev._ensaio) && ev && ev._alvo && (autoT || /^(ponta|meio|vertical)$/.test(ev._alvo.tipo))) { herdou = this._herdarTubo(est, ev._alvo, ev._sis || c.sistema); S = I.SISTEMAS[c.sistema]; }
      var alvo = ev && (ev._corte || ev._forcar || ev._encaixe) && ev._alvo !== undefined ? ev._alvo : this.agarrar(est, ctx.famAval, p, c.sistema, null, ed.p1 ? ed.p1.y : base + this.alturaTrabalho(true), ed.p1 || null);
      if (alvo && !ed.p1 && !herdou && c.ferramenta === "tubo" && !(ev && ev._ensaio) && /^(ponta|meio|vertical)$/.test(alvo.tipo)) herdou = this._herdarTubo(est, alvo, c.sistema);   /* sistema escolhido à mão: o DN e o material ainda são os do tubo */
      /* ⚠ PUXAR A PONTA DE VOLTA (22/12/2026): com o traço saindo da ponta de um tubo, o clique em cima DELE MESMO encurta — antes ele era o "destino" da ligação, era
         partido ali e ganhava tê/luva no meio */
      this._encurtar = !!(alvo && ed.p1 && this._contDe && c.ferramenta === "tubo" && alvo.trecho != null && String(alvo.trecho) === String(this._contDe.id) && (alvo.tipo === "meio" || alvo.tipo === "vertical"));
      /* ⚠ só a ponta SOLTA encurta: com um joelho nela, o tubo andava, o outro ficava no ar e o joelho sumia sem aviso (revisão de 23/12/2026) */
      if (this._encurtar && !(global.HidCanto && global.HidCanto.solta(est, this._contDe.id, this._contDe.naP1 ? "p1" : "p2", ctx.famAval))) {
        this._encurtar = false; ctx.hint("Esta ponta do tubo já está ligada a outra peça: solte a ligação antes de encurtar. Clique outro ponto, ou Esc."); return;
      }
      if (this._encurtar) { p = { x: p.x, y: ev && ev._corte ? p.y : alvo.y, z: p.z }; alvo = null; }
      /* ⚠ CLICAR NO CORPO DA LOUÇA (29/11/2026): sem alvo sob o cursor, o clique dentro da louça do sistema da ferramenta é o ponto de ligação dela */
      var sobreLouca = false;
      if (!alvo && !this._encurtar && !livre && c.ferramenta === "tubo" && !(ev && (ev._corte || ev._forcar || ev._encaixe || ev._alvo !== undefined))) {
        var aL = this.alvoSobreLouca(est, ctx.famAval, p, c.sistema);
        if (aL) { alvo = aL; sobreLouca = true; p = { x: aL.x, y: aL.y, z: aL.z }; }
      }
      /* ⚠ VENTILAÇÃO SAINDO DO ESGOTO (14/12/2026, cliente: "quero fazer a prumada e toda vez que tento colocar a ventilação junto, não consigo").
         Com o sistema Ventilação, o agarrar só enxerga tubo de ventilação: o clique em cima do tubo de queda era um ponto solto, e mesmo encostado a
         rede não ligava (sistemas diferentes só se ligam com a ponta da ventilação marcada "continua" — escondido em Propriedades). Agora o 1º clique
         da Ventilação sobre um esgoto é a TOMADA: no topo do tubo de queda (ventilação primária) ou no corpo de um esgoto (o tê/junção nasce nele),
         e o 1º trecho sai marcado (ver _tomadaVent em _opTrecho) */
      if (!ed.p1 && !alvo && !livre && c.ferramenta === "tubo" && c.sistema === "ventilacao" && !(ev && (ev._corte || ev._ensaio))) {
        var aV = this.agarrarTomadaVent(est, p), avisoTom = this._avisoTomada || "";
        if (aV) { alvo = aV; p = { x: aV.x, y: aV.y, z: aV.z }; }
      }
      /* ⚠ O NÍVEL DO TRAÇO (14/12/2026): 1º clique escolhe (o da peça de onde sai, não o da vista); os seguintes usam o mesmo — ver _nivelTraco */
      var avisoNivel = "";
      if (!ed.p1) { var nT = this._nivelTraco(est, alvo, base); base = nT.base; avisoNivel = nT.aviso + (avisoTom || ""); }
      else if (this._baseTraco) base = this._baseTraco.cota;
      /* ⚠ CANTO DO RAMAL (27/11/2026, js/hidmao.js cantoParaMeio): o esgoto que TERMINA no nó de dois tubos (o canto) entra no corpo do tubo a jusante,
         20 cm depois do canto, com a junção a 45° — antes virava tê sem dois tubos alinhados (à mão) ou cruzeta (Ligar A → B) */
      var cantoMsg = "";
      if (alvo && ed.p1 && S && S.gravidade && alvo.tipo === "ponta" && global.HidMao && global.HidMao.cantoParaMeio) {
        var aC = global.HidMao.cantoParaMeio(est, alvo, c.sistema, this._inicio && this._inicio.alvo ? this._inicio.alvo : ed.p1);
        if (aC) { alvo = aC; p = { x: aC.x, y: aC.y, z: aC.z }; cantoMsg = " — o canto do ramal tem dois tubos: entra no tubo " + aC.trecho + " " + Math.round(global.HidMao.DESLOC_CANTO * 100) + " cm " + (aC.lado === "montante" ? "antes" : "depois") + " do canto, com junção a 45°"; }
      }
      this._cantoMsg = cantoMsg;
      /* N23 (23/10/2026): SNAP NO PROLONGAMENTO — sem alvo de ligação perto, o cursor na RETA de um tubo deitado (além da ponta dele, a
         até 15 cm de lado) ALINHA o ponto com ele e toma a cota dele como altura de referência (js/biminstconectar.js). Não é ligação:
         o ponto fica livre, só alinhado (no corte o clique já traz a cota: fica como está) */
      var refP = null;
      if (!alvo && !(ev && ev._corte) && !(ev && ev._ensaio) && !livre && global.BimInstConectar && global.BimInstConectar.snapProlongamento) {
        refP = global.BimInstConectar.snapProlongamento((est.instalacoes || {}).trechos, p, c.sistema, null, ed.p1 || null);
        if (refP) { p = { x: refP.x, y: p.y, z: refP.z }; this._ultimoSnap = refP; }
      }   /* CORTE: a peça sob o cursor (js/biminstcon.js pickCorte) */
      /* LINHA-GUIA (25/12/2026): sem alvo de ligação e fora do prolongamento, o ponto do clique é o que a guia mostrou */
      this._ultimaGuia = null;
      if (!alvo && !refP && !this._encurtar && !(ev && (ev._corte || ev._ensaio || ev._encaixe || ev._forcar))) {
        var al = this.alinharPonto(ed.p1, p, ev);
        if (al) { p = { x: al.p.x, y: p.y, z: al.p.z }; this._ultimaGuia = al; }
      }
      if (global.HidGuias && !(ev && ev._ensaio)) global.HidGuias.limpar();
      if (!ed.p1) {
        this._tomadaVent = null;   /* traço novo: a tomada do traço anterior não vale mais */
        /* ⚠ (revisão Codex) o DN do tubo de queda vale só no traço da ventilação primária: o próximo traço volta ao DN que o projetista tinha
           escolhido (se ele não trocou de novo no meio) — antes o tubo seguinte, livre, saía DN 100 sem ninguém perceber */
        if (this._dnTomada) { if (c.sistema === "ventilacao" && c.dn === this._dnTomada.herdado) c.dn = this._dnTomada.antes; this._dnTomada = null; }
        /* ⚠ O DN ESCOLHIDO NA BARRA VOLTA a cada traço novo (24/12/2026): o traço que começou no lavatório saiu DN 40 (o do aparelho) e o seguinte, em ponto livre,
           continuava DN 40 com a barra mostrando DN 100. O "+" e o Interligar trazem o DN deles. */
        if (c.dnEsc && c.dn !== c.dnEsc && !(ev && (ev._doConector || ev._forcar)) && arrL(I.MATERIAIS[c.material] && I.MATERIAIS[c.material].dns).indexOf(c.dnEsc) >= 0) { c.dn = c.dnEsc; if (S.gravidade) c.inclinacao = this.inclinacaoDn(c.sistema, c.dn); }
        /* FAMIMPORT: começar no conector de uma família IMPORTADA (js/familiamalha.js) pega o DN dele — a conexão
           da família é feita para aquele diâmetro; DN fora da lista comercial do material fica o do traço (e a rede pede a redução) */
        if (alvo && alvo.tipo === "aparelho" && alvo.dn > 0 && alvo.famInst != null && alvo.dn !== c.dn) {
          var fi0 = (est.familias || []).filter(function (q) { return String(q.id) === String(alvo.famInst); })[0], av0 = fi0 && ctx.famAval ? ctx.famAval(fi0.famId, fi0.tipoId, fi0.inst) : null, M0 = I.MATERIAIS[c.material];
          if (av0 && av0.importada) {
            if (M0 && (M0.dns || []).indexOf(alvo.dn) >= 0) { c.dn = alvo.dn; this.pintarProps(); }
            else ctx.hint("O conector pede DN " + alvo.dn + ", que " + (M0 ? M0.nome : c.material) + " não tem na lista comercial: o tubo segue DN " + c.dn + " e a redução entra no nó.");
          }
        }
        /* ⚠ DN PELO APARELHO (26/11/2026, js/hidmao.js dnDoPonto): começar num ponto de aparelho pega o DN do ramal dele (lavatório DN 40 no esgoto) —
           antes o traço à mão saía no DN da ferramenta (o esgoto DN 100 de quem acabou de ligar o vaso). O mesmo que o Ligar A → B já fazia. */
        var dnMsg = herdou;
        if (ev && !ev._ensaio && (ev._doConector || ev._forcar)) { c.sisEsc = false; if (ev._doConector) c.dnEsc = 0; }   /* o "+" e o Interligar escolhem o sistema só daquele traço */
        if (alvo && alvo.tipo === "aparelho" && global.HidMao && !(alvo.famInst != null && alvo.dn > 0 && alvo.dn === c.dn)) {
          var dnAp = global.HidMao.dnDoPonto(est, alvo, c.sistema), Mdn = I.MATERIAIS[c.material];
          /* ⚠ 24/12/2026: vale mesmo com DN escolhido na barra — a escolha é para o TUBO clicado; o ponto do aparelho manda (o DN 100 deixado do vaso saía do lavatório). Quem quer maior troca no meio do traço. */
          if (dnAp && dnAp !== c.dn && Mdn && (Mdn.dns || []).indexOf(dnAp) >= 0) { c.dn = dnAp; if (S.gravidade) c.inclinacao = this.inclinacaoDn(c.sistema, dnAp); dnMsg = " DN " + dnAp + " (o do aparelho)."; }
        }
        if (sobreLouca) dnMsg += " (clique no corpo da peça: o traço parte do ponto de ligação dela.)";
        /* desenhando A PARTIR do destino (tubo de queda, coluna, outro tubo): o esgoto SOBE para o aparelho */
        this._sobe = !!(alvo && S.gravidade && (alvo.tipo === "vertical" || alvo.tipo === "meio" || (alvo.tipo === "ponta" && this._pontaDeCima(est, alvo))));
        this._aplicarSentido(c, S);
        /* ⚠ BOCA LATERAL DE FAMÍLIA (18/12/2026, uso real: "sair com tubo" da boca de uma caixa saiu um tubo VERTICAL subindo rente ao corpo). A cota de trabalho
           (piso − cobrimento) estava acima do conector, e a "perna do aparelho" ligava os dois com uma vertical no mesmo x,z. Conector de família que NÃO é de parede
           e sai na HORIZONTAL (dirTubo.y pequeno) começa o traço NA COTA DELE: nenhuma vertical, o tubo segue a direção da boca, descendo para longe se SAÍDA
           (declividade mínima do DN) e chegando descendo se ENTRADA (o traço vai para montante: _sobe). O conector vertical (vaso, ralo) segue como antes. */
        /* ⚠ SÓ caixa/ralo (HidFamBocas.FAMILIAS) com o conector abaixo do piso: lavatório de coluna, cuba de apoio e extravasor do boiler (conector de aparelho, no ar) seguem com a descida
           vertical de sempre — o D5 vazou para eles e a revisão pegou (18/12/2026). */
        var famBL = null; if (alvo && alvo.tipo === "aparelho" && alvo.famInst != null) famBL = (est.familias || []).filter(function (q) { return String(q.id) === String(alvo.famInst); })[0] || null;
        var ehCaixa = !!(famBL && global.BimInstCon && global.BimInstCon.ehCaixaRalo && global.BimInstCon.ehCaixaRalo(famBL.famId) && alvo.cabe === 1);   /* só a boca que CABE no corpo (peça toda): conector no piso/fora do corpo sai como na base */
        var bocaLat = !!(ehCaixa && !alvo.parede && S.gravidade && alvo.dirTubo && Math.abs(alvo.dirTubo.y) < 0.5);
        if (bocaLat) this._sobe = /^(entrada|succao)$/.test(String(alvo.papel || ""));
        /* o aviso "fura o piso" (no fim do clique seguinte) só vale para o traço que SAIU da boca de uma caixa e começou com o topo do tubo ABAIXO do piso */
        this._bocaCx = bocaLat ? { y: alvo.y } : null;
        var yT = bocaLat ? r4(alvo.y) : r4(base + this.alturaTrabalho(this._sobe));
        /* ⚠ DEGRAU DE 2 CM NA ÁGUA (26/11/2026, bancada do desenho à mão): a altura de trabalho 0,60 m saindo do ponto do lavatório a 0,58 m punha dois
           joelhos a 2 cm um do outro. Diferença menor que HidMao.LIMIAR_DEGRAU: o traço corre na cota do PONTO (nenhuma vertical) */
        if (alvo && alvo.tipo === "aparelho" && !S.gravidade && global.HidMao) yT = r4(global.HidMao.nivelPonto(yT, alvo.y));
        var q0 = alvo ? { x: alvo.x, y: alvo.tipo === "vertical" && !(ev && (ev._corte || ev._encaixe)) ? yT : alvo.y, z: alvo.z } : { x: r4(p.x), y: yT, z: r4(p.z) };   /* no corte e no pontinho de encaixe do 3D, o tubo vertical na altura do cursor */
        /* começar numa caixa/ralo: a saída na cota de trabalho, se ela está dentro da captura da peça */
        if (alvo && alvo.tipo === "peca" && alvo.hub && !alvo.boca && yT >= alvo.hub.yBot && yT <= alvo.hub.yTop) q0.y = yT;   /* a BOCA de catálogo fica na cota dela */
        if (!alvo && ev && ev._corte && isFinite(p.y)) q0.y = r6(p.y);   /* no corte, o clique já diz a cota */
        /* ⚠ COMEÇAR NA CAIXA SIFONADA / RALO (print do Rogério, 14/11/2026): o 1º ponto do traço é a BOCA DE SAÍDA de catálogo (js/hidbocas.js),
           na cota dela — antes saía do CENTRO da peça, por dentro do corpo. Boca de saída já com tubo (ocupada): fica como estava. */
        if (alvo && alvo.tipo === "peca" && S.gravidade && /^esgoto$|^pluvial$/.test(String(c.sistema)) && global.HidBocas && !(ev && ev._corte)) {
          var pkS = ((est.instalacoes || {}).pecas || []).filter(function (k) { return String(k.id) === String(alvo.id); })[0];
          /* ⚠ A BOCA CLICADA MANDA (17/12/2026, print do Rogério: clicou na "Entrada 1 DN 40" da caixa sifonada e o traço nasceu na boca do outro lado, onde já
             havia tubo e conexão). O encaixe visível traz alvo.boca: o traço sai DELA, na cota dela. Só o clique no corpo da peça (sem boca) vai para a saída. */
          var bocaEsc = alvo.boca != null ? String(alvo.boca) : null;
          var bsS = pkS ? global.HidBocas.bocas(est, pkS).filter(function (b0) { return bocaEsc != null ? String(b0.id) === bocaEsc : b0.papel === "saida"; })[0] : null;
          if (bsS && bocaEsc != null) q0 = { x: r4(bsS.x), y: r4(bsS.y), z: r4(bsS.z) };
          else if (bsS && !bsS.ocupada) q0 = { x: r4(bsS.x), y: r4(bsS.y), z: r4(bsS.z) };
          /* ⚠ DN PELA BOCA DE SAÍDA (F4, 29/11/2026, varredura da bancada): ralo sifonado (saída DN 40) → caixa sifonada saía no DN da ferramenta (esgoto 100) e entrava na caixa
             no DN dela (40): o DN DIMINUÍA a jusante (redução 100 → 40 na chegada, proibida no esgoto). Como no aparelho: o ramal que sai de uma boca de saída livre nasce no DN dela
             (se o material tem esse DN); quem quer outro DN muda na Propriedades depois do 1º clique. */
          if (bsS && !bsS.ocupada && !c.dnEsc && num(bsS.dn, 0) > 0 && num(bsS.dn, 0) !== c.dn) {
            var MdnS = I.MATERIAIS[c.material];
            if (MdnS && (MdnS.dns || []).indexOf(num(bsS.dn, 0)) >= 0) { c.dn = num(bsS.dn, 0); c.inclinacao = this.inclinacaoDn(c.sistema, c.dn); dnMsg += " DN " + c.dn + " (o da saída da peça)."; this.pintarProps(); }
          }
        }
        if (refP) q0.y = refP.y;   /* N23: alinhado no prolongamento de um tubo — a cota de referência é a dele */
        /* começar NUM APARELHO longe da cota de trabalho: toco até dentro da parede (ponto de parede) e
           descida/subida embutida até a cota — o traço segue de lá, nunca na altura da louça */
        /* o ponto JÁ tem tubo (o toco que chega nele): o traço novo sai da outra ponta desse toco (vira tê no
           eixo embutido) — refazer o toco empilhava dois tubos no mesmo lugar (nó de 4 trechos) */
        if (alvo && alvo.tipo === "aparelho") {
          var jaT = ((est.instalacoes || {}).trechos || []).filter(function (t) { return t.sistema === c.sistema && [t.p1, t.p2].some(function (q) { return Math.abs(q.x - alvo.x) + Math.abs(q.z - alvo.z) <= I.TOL + 1e-6 && Math.abs(q.y - alvo.y) <= I.TOL + 1e-6; }); })[0];
          if (jaT) {
            var na = Math.abs(jaT.p1.x - alvo.x) + Math.abs(jaT.p1.z - alvo.z) <= I.TOL + 1e-6 && Math.abs(jaT.p1.y - alvo.y) <= I.TOL + 1e-6, outra = na ? jaT.p2 : jaT.p1;
            alvo = { tipo: "ponta", x: outra.x, y: outra.y, z: outra.z, dn: jaT.dn, trecho: jaT.id, nome: alvo.nome };
            q0 = { x: outra.x, y: outra.y, z: outra.z };
          }
        }
        var saida0 = alvo && alvo.tipo === "aparelho" && !bocaLat && (alvo.parede || Math.abs(alvo.y - yT) > I.TOL) ? this.pernaAparelho(alvo, yT, true) : null, nIni = 0;
        if (saida0) {
          var oi = [], ant0 = { x: alvo.x, y: alvo.y, z: alvo.z };
          saida0.forEach(function (q) { var o0 = this._opTrecho(ant0, q, ed.ops); if (I.normTrecho(o0)) { oi.push(o0); ed.ops.push(o0); } ant0 = q; }, this);
          if (oi.length) { ed.ops.pop(); ctx.op(oi[oi.length - 1]); q0 = ant0; ctx.marcar(); nIni = oi.length; }
        }
        /* LIGAR A → B: o ponto de partida fica guardado — se o próximo clique for outro ponto de ligação, o traçado
           liga os dois sozinho (js/hidligar.js). Um clique solto no meio do caminho volta ao desenho ponto a ponto. */
        /* ⚠ idsProv: QUAIS ops são as provisórias deste clique (revisão cruzada do Codex, 20/12/2026, item 1) — a confirmação tira estas, pela
           identidade, e nunca "as últimas nIni" (com outra edição por cima, o pop() pela contagem apagava o tubo dela) */
        /* ⚠ provs (volta 2, item 2): os PRÓPRIOS OBJETOS das provisórias, como ficaram na lista DEPOIS do ctx.op (o editor pode trocar a op por um lote
           do "partir o tubo") — a confirmação as reconhece pela referência; o id se repete (o editor aceita outra op com o mesmo id) */
        this._inicio = alvo ? { alvo: JSON.parse(JSON.stringify(alvo)), nIni: nIni, idsProv: nIni ? oi.map(function (o9) { return o9.id; }) : [], provs: nIni ? ed.ops.slice(ed.ops.length - nIni) : [], y: q0.y } : null;
        /* O TRAÇO EM CURSO (26/11/2026, js/hidmao.js renivelar): quais trechos ele já tem e quais pontos não andam. Começou num APARELHO (a vertical
           embutida estica) ou num ponto SOLTO → o traço inteiro pode subir/descer ao chegar no destino (nenhum degrau no fim). Começou num tubo, numa
           coluna ou numa caixa: a cota está presa nela. */
        this._traco = { ids: [], fixos: [], flex: !alvo || (alvo.tipo === "aparelho"), famInst: alvo && alvo.famInst != null ? alvo.famInst : null };
        if (saida0 && oi && oi.length) { this._traco.ids = oi.map(function (o9) { return o9.id; }); this._traco.fixos = [{ x: alvo.x, y: alvo.y, z: alvo.z }, saida0[0]]; }
        else if (alvo && alvo.tipo === "aparelho") this._traco.fixos = [{ x: alvo.x, y: alvo.y, z: alvo.z }];
        /* 15/11/2026: o DN do tubo/aparelho DE ONDE o traço sai. A caixa sifonada só recebe ramal de descarga (DN 40/50, NBR 8160): quem vem de um ramal DN 100 (bacia, ramal de esgoto) não entra nela */
        this._dnOrigem = (function () {
          var m = alvo && alvo.dn != null ? Number(alvo.dn) || 0 : 0;
          ((est.instalacoes || {}).trechos || []).forEach(function (t0) { if (t0.sistema === c.sistema && [t0.p1, t0.p2].some(function (q) { return Math.abs(q.x - q0.x) + Math.abs(q.z - q0.z) + Math.abs(q.y - q0.y) <= 3 * I.TOL + 1e-6; })) m = Math.max(m, Number(t0.dn) || 0); });
          return m || null;
        })();
        /* CONTINUAR UM TUBO (13/11/2026): começou na PONTA de um tubo existente → o traço segue a MESMA inclinação dele e, se o 1º trecho sai na mesma
           direção, o tubo existente só cresce (nenhuma luva no meio; a luva só entra na barra de 6 m — js/biminst.js luvas da barra) */
        this._contDe = null;
        /* A5 (revisão 13/11/2026): a inclinação de um tubo CONTINUADO valia para todos os traços seguintes (1 % herdado sem a pessoa ver).
           Traço novo volta à inclinação que estava na ferramenta antes de continuar */
        if (this._incHerdada != null) { c.inclinacao = this._incHerdada; this._incHerdada = null; }
        if (alvo && alvo.tipo === "ponta" && alvo.trecho != null && !saida0) {
          var tC = ((est.instalacoes || {}).trechos || []).filter(function (t) { return String(t.id) === String(alvo.trecho); })[0];
          if (tC) {
            var naP1 = Math.abs(tC.p1.x - alvo.x) + Math.abs(tC.p1.z - alvo.z) + Math.abs(tC.p1.y - alvo.y) <= 3 * I.TOL + 1e-6, longe = naP1 ? tC.p2 : tC.p1, perto = naP1 ? tC.p1 : tC.p2;
            var dh = Math.hypot(perto.x - longe.x, perto.z - longe.z);
            this._contDe = { id: tC.id, longe: { x: longe.x, y: longe.y, z: longe.z }, perto: { x: perto.x, y: perto.y, z: perto.z }, naP1: naP1, i: dh > 1e-6 ? (perto.y - longe.y) / dh : null };
            if (S.gravidade && dh > 1e-6 && Math.abs(perto.y - longe.y) > 1e-6) { this._incHerdada = c.inclinacao; c.inclinacao = r4(Math.abs(perto.y - longe.y) / dh * 100); this._sobe = perto.y > longe.y; this._aplicarSentido(c, S); }
            this._contDe.cfg = this._cfgTubo(c, S);
          }
        }
        /* começar no MEIO de um tubo: ele é dividido no ponto */
        /* ⚠ SAÍDA A 45° NA ÁGUA (14/11/2026): guarda a direção do tubo de onde sai — o 1º trecho diagonal ganha o toco do tê de 90° (js/biminstconectar.js saida45Agua) */
        this._meioAgua = null;
        if (alvo && alvo.tipo === "meio" && !S.gravidade) {
          var tM = ((est.instalacoes || {}).trechos || []).filter(function (t) { return String(t.id) === String(alvo.trecho); })[0];
          if (tM) this._meioAgua = { u: { x: tM.p2.x - tM.p1.x, z: tM.p2.z - tM.p1.z }, P: { x: q0.x, z: q0.z }, material: c.material, dn: c.dn };
        }
        if (alvo && alvo.tipo === "meio" && I.dividirTrecho) {
          var tOrig = ((est.instalacoes || {}).trechos || []).filter(function (t) { return String(t.id) === String(alvo.trecho); })[0];
          var dv = I.dividirTrecho(est, alvo.trecho, q0);
          if (dv.length) {
            ed.ops.push(dv[0]); ctx.op(dv[1]);
            /* ⚠ 26/11/2026: o Ligar A → B que nasce deste clique refaz a ligação no tubo INTEIRO — a divisão do 1º clique sai junto (senão sobrava um
               nó sem derivação no tubo, e a rota mirava a metade dele) */
            if (this._inicio && tOrig) { this._inicio.nIni += dv.length; this._inicio.tOrig = JSON.parse(JSON.stringify(tOrig)); this._inicio.idsDiv = dv.map(function (o9) { return o9.id; }); this._inicio.idsProv = (this._inicio.idsProv || []).concat(this._inicio.idsDiv); this._inicio.provs = (this._inicio.provs || []).concat(ed.ops.slice(ed.ops.length - dv.length)); }
          }
        }
        /* TOMADA DA VENTILAÇÃO: o 1º trecho sai do esgoto marcado "continua" nessa ponta (a rede faz o tê/junção ou a emenda no topo do tubo de
           queda); a ventilação primária tem o DN do tubo de queda (NBR 8160); e o traço já SOBE até a altura de trabalho — a ventilação sai do
           esgoto para cima, nunca deitada no contrapiso */
        if (alvo && alvo.tipo === "tomada") {
          this._inicio = null;   /* não é ponto de ligação do Ligar A → B */
          /* no topo, a tomada aponta para o TUBO DE QUEDA: a rede só emenda a ventilação no topo do esgoto que a ferramenta escolheu (biminst) */
          this._tomadaVent = { x: q0.x, y: q0.y, z: q0.z, trecho: alvo.trecho, idMarcado: null };
          if (alvo.modo === "topo" && alvo.dn > 0 && alvo.dn !== c.dn) {
            var Mv = I.MATERIAIS[c.material];
            if (Mv && (Mv.dns || []).indexOf(alvo.dn) >= 0) { this._dnTomada = { antes: c.dn, herdado: alvo.dn }; dnMsg += " DN " + alvo.dn + " (o do tubo de queda; o próximo traço volta ao DN " + c.dn + ")."; c.dn = alvo.dn; }
          }
          if (yT > q0.y + I.TOL) {
            var topoV = { x: q0.x, y: yT, z: q0.z }, oV = this._opTrecho(q0, topoV, ed.ops);
            if (I.normTrecho(oV)) { ctx.op(oV); ctx.marcar(); this._traco.ids.push(oV.id); q0 = topoV; dnMsg += " A ventilação subiu " + fmt(yT - alvo.y, 2) + " m na vertical a partir do esgoto."; }
          } else if (alvo.modo === "topo") dnMsg += " O topo do tubo de queda já está acima da altura de trabalho: digite uma cota mais alta (Propriedades) para a ventilação subir dele — saindo deitada ela não liga.";
        }
        ctx.inicio(q0);
        ctx.hint((alvo ? "Ligado em " + this._rotAlvo(alvo) + (saida0 ? " (desceu embutido até a cota de trabalho)" : "") + "." + dnMsg + " " : "") + "Altura de trabalho " + fmt(q0.y - base, 2) + " m do nível" +
          (S.gravidade ? (this._sobe ? ", subindo " : ", descendo ") + fmt(c.inclinacao, 2) + "%" : "") + ". Clique o próximo ponto: o traço anda a 90° e 45° (Alt, ou Ângulo livre em Propriedades, para outra direção)." + avisoNivel);
        this.pintarProps();
        return;
      }
      var p1 = { x: ed.p1.x, y: ed.p1.y, z: ed.p1.z };
      if (this._ligacao) { this.confirmarLigacao(); return; }   /* a prévia A → B aberta: o clique confirma */
      /* ⚠ O MESMO PONTO DUAS VEZES (26/11/2026, bancada): clicar de novo no ponto de onde o traço saiu (ou no fim dele) desenhava toco + sobe 2 cm +
         desce 2 cm + toco — uma cruzeta no ponto. O clique repetido não desenha nada. */
      if (alvo && (Math.hypot(alvo.x - p1.x, alvo.z - p1.z) <= I.TOL + 1e-6 && (alvo.tipo !== "vertical") && Math.abs(num(alvo.y, p1.y) - p1.y) <= 0.10 ||
          (this._inicio && this._inicio.alvo && alvo.tipo === this._inicio.alvo.tipo && Math.hypot(alvo.x - this._inicio.alvo.x, alvo.y - this._inicio.alvo.y, alvo.z - this._inicio.alvo.z) <= I.TOL + 1e-6))) {   // hid:ok 10 cm: o mesmo ponto (a perna embutida desce menos que isso no clique repetido)
        ctx.hint("É o mesmo ponto de onde o traço saiu — clique o destino (outro ponto, tubo ou caixa), ou Esc."); return;
      }
      /* ⚠ DESTINO QUE JÁ TEM TUBO (F4, 29/11/2026, varredura da bancada): chuveiro → lavatório quando o ponto do lavatório JÁ tinha o toco ligado: o traço punha um 2º toco em cima do 1º
         e o nó ficava com quatro trechos (CRUZETA) e o ponto contado como sem tubo. O ponto de um aparelho tem UM tubo: para derivar, o destino é o TUBO (meio) ou a ponta dele. */
      if (alvo && alvo.tipo === "aparelho" && !(ev && ev._corte) && !(ev && ev._ensaio) && !(this._inicio && this._inicio.alvo && this._inicio.alvo.tipo === "aparelho" && Math.hypot(alvo.x - this._inicio.alvo.x, alvo.y - this._inicio.alvo.y, alvo.z - this._inicio.alvo.z) <= I.TOL + 1e-6)) {
        var jaD = ((est.instalacoes || {}).trechos || []).filter(function (t) { return t.sistema === c.sistema && [t.p1, t.p2].some(function (q) { return Math.abs(q.x - alvo.x) + Math.abs(q.z - alvo.z) <= I.TOL + 1e-6 && Math.abs(q.y - alvo.y) <= I.TOL + 1e-6; }); })[0];
        if (jaD) { ctx.hint("Este ponto de " + (alvo.nome || "aparelho") + " já tem tubo (" + jaD.id + "). Para derivar dele, clique no meio do tubo ou na ponta — dois tubos no mesmo ponto fariam uma cruzeta."); return; }
      }
      /* ⚠ RENIVELAR NA CHEGADA (26/11/2026, js/hidmao.js renivelar): o destino tem cota própria (o ponto de água do aparelho; o tubo de esgoto onde o
         ramal entra) e o traço chegaria com um degrau no fim — joelhos a 2 cm (água) ou o esgoto SUBINDO para entrar no tubo. Se o traço começou num
         aparelho (a vertical embutida estica) ou num ponto solto, ele INTEIRO sobe/desce o que falta, com a mesma declividade; nunca o esgoto para
         dentro do contrapiso. Não deu: fica como antes (o degrau, com o aviso). */
      var renivel = null, tr0 = this._traco;
      if (alvo && !livre && tr0 && tr0.flex && global.HidMao && !(ev && ev._corte)) {
        var dyR = null, yAlvo = num(alvo.y, NaN);
        if (alvo.tipo === "aparelho" && !S.gravidade && isFinite(yAlvo) && Math.abs(yAlvo - p1.y) > I.TOL && Math.abs(yAlvo - p1.y) < global.HidMao.LIMIAR_DEGRAU) dyR = yAlvo - p1.y;
        if (dyR != null) { renivel = this._renivelarTraco(est, dyR, base, S); if (renivel.ok) p1 = { x: p1.x, y: r6(p1.y + dyR), z: p1.z }; }
      }
      /* NO CORTE: o clique traz a COTA — subir/descer na vertical, inclinado a 45° no plano do corte, ou seguir na horizontal */
      var corteP = ev && ev._corte && !alvo ? this.pontoCorte(p1, p, livre, ev._trava) : null;
      if (corteP) corteP = this.alinharCorte(p1, corteP, ev);
      if (corteP && corteP.tipo === "horizontal" && ev._mudaPlano) corteP = null;   /* o Tab trocou o plano: o traço vai ao plano novo a 90° (planta) */
      if (alvo && !livre && this._inicio && this.tentarLigacao(ctx, this._inicio, alvo, base)) return;
      this._inicio = null;   /* clique solto (ou A → B sem rota): segue ponto a ponto */
      /* o comprimento sai das coordenadas JÁ arredondadas e a cota guarda 6 casas: com 4, o
         arredondamento da cota tirava a inclinação gravada de 1% exato em trecho curto */
      /* ⚠ ESGOTO À MÃO TERMINANDO NA CAIXA SIFONADA / RALO (print do Rogério, 14/11/2026: o tubo chegava no CENTRO, atravessando o corpo).
         Como no Interligar (js/hidligar.js): o traço termina EXATAMENTE numa ENTRADA LIVRE do catálogo (js/hidbocas.js entradasLivres — a mais
         alinhada com a chegada), na cota da boca: chega à frente dela (LBOCA, a bolsa), desce/sobe na vertical ali e entra reto na boca.
         Sem entrada livre do DN: fica como estava e avisa o motivo. Peça sem boca no catálogo: segue ao centro (como antes). */
      var bocaT = null, avisoBocaT = null, dnChegaT = null, LBOCA_T = 0.15;   // hid:ok 15 cm retos antes da boca: a mesma bolsa do js/hidligar.js
      if (alvo && alvo.tipo === "peca" && !livre && !corteP && S.gravidade && !this._sobe && /^esgoto$|^pluvial$/.test(String(c.sistema)) && global.HidBocas) {
        var pkT = ((est.instalacoes || {}).pecas || []).filter(function (k) { return String(k.id) === String(alvo.id); })[0];
        if (pkT && global.HidBocas.bocas(est, pkT).length) {
          var eT = global.HidBocas.entradasLivres(est, pkT, p1, c.dn);
          /* a ENTRADA que a pessoa clicou (o pontinho azul na boca, js/hidselecaoui.js) vale, se está livre; senão a mais alinhada */
          /* ⚠ só a entrada VIRADA para o lado de onde o traço vem: a do outro lado faria o tubo atravessar o corpo da caixa (bancada 26/11/2026) */
          if (eT.ok && eT.bocas.length) bocaT = (alvo.boca && eT.bocas.filter(function (b9) { var vx9 = p1.x - pkT.x, vz9 = p1.z - pkT.z, L9 = Math.hypot(vx9, vz9) || 1; return String(b9.id) === String(alvo.boca) && (b9.dir.x * vx9 + b9.dir.z * vz9) / L9 > 0.3; })[0]) || eT.bocas[0];   // hid:ok ~73°: a boca de frente para a chegada
          /* ⚠ DN DA CHEGADA = DN DA ENTRADA (29/11/2026, hidro à mão F1): entrada de DN MAIOR que o do traço (a caixa com entrada 50 e o lavatório 40): o ramal
             chega no DN da entrada — o tubo que encaixa nela, sem redução na caixa (a ampliação entra no nó pela rede). Entrada menor já ficou de fora. */
          if (eT.ok && bocaT && num(bocaT.dn, 0) > num(c.dn, 0)) dnChegaT = num(bocaT.dn, 0);
          else if (eT.dnDiferente && num(eT.dnBoca, 0) > 0 && num(eT.dnBoca, 0) < num(c.dn, 0)) {
            /* 15/11/2026: o DN da ferramenta (esgoto 100) é MAIOR que o das entradas da caixa (40/50): o ramal de descarga entra na caixa no DN DELA (NBR 8160) —
               exceto o que vem de um ramal DN maior que a entrada (bacia, ramal de esgoto DN 100): esse não descarrega na caixa sifonada */
            var dnO = this._dnOrigem;
            if (dnO != null && dnO > num(eT.dnBoca, 0)) avisoBocaT = "o tubo vem de um ramal DN " + dnO + " (bacia / ramal de esgoto) e não entra na caixa sifonada, que só recebe ramal de descarga DN " + eT.dnBoca + " (NBR 8160) - ligue na caixa de inspeção ou no tubo de queda";
            else {
              var eT2 = global.HidBocas.entradasLivres(est, pkT, p1, eT.dnBoca);
              if (eT2.ok && eT2.bocas.length) { bocaT = eT2.bocas[0]; dnChegaT = num(eT.dnBoca, 0); }
              else if (eT2.erro) avisoBocaT = eT2.erro;
            }
          }
          else if (eT.erro) avisoBocaT = eT.erro;
        }
      }
      var plano = bocaT ? this.caminhoPlanta(p1, p, { tipo: "ponto", x: r4(bocaT.x + bocaT.dir.x * LBOCA_T), z: r4(bocaT.z + bocaT.dir.z * LBOCA_T) }, { livre: false, gravidade: true, estado: est, so90: c.angulo === "orto" })
        : corteP && corteP.tipo === "horizontal" ? [{ x: corteP.p.x, z: corteP.p.z }] : this.caminhoPlanta(p1, p, alvo, { livre: livre, gravidade: !!S.gravidade, estado: est, so90: c.angulo === "orto" });
      if (corteP && corteP.tipo !== "horizontal") plano = [];
      /* ⚠ TUBO CURTO SAINDO DE UMA CONEXÃO (05/11/2026): o 1º trecho não pode sair NA DIREÇÃO de um tubo que já sai desta boca (ficaria
         dentro dele). No travamento a 90°, o clique na diagonal escolhia o eixo do tubo existente: troca para o outro eixo; sem saída, avisa. */
      if (!alvo && !corteP && plano.length === 1) {
        var fuga = this._fugirSobreposicao(est, p1, plano[0], p, c.sistema);
        if (fuga === false) { ctx.hint("O tubo sairia por dentro do tubo que já sai desta boca — clique em outra direção."); return; }
        if (fuga) plano = [fuga];
      }
      /* ⚠ SAÍDA A 45° DO MEIO DE UM TUBO DE ÁGUA: não existe tê a 45° — o traço vira tê de 90° + toco mínimo + joelho de 45°, e o 45°
         que a pessoa desenhou sai do joelho (paralelo ao clicado, deslocado do toco). Só no 1º trecho depois do clique no meio. */
      var mA = this._meioAgua, s45 = null; this._meioAgua = null;
      if (mA && !alvo && !S.gravidade && !corteP && plano.length && Math.abs(p1.x - mA.P.x) + Math.abs(p1.z - mA.P.z) < 1e-6 && global.BimInstConectar && global.BimInstConectar.saida45Agua) {
        s45 = global.BimInstConectar.saida45Agua(mA.u, mA.P, plano[0], mA.material, mA.dn);
        if (s45) plano = [{ x: r4(s45.toco.x), z: r4(s45.toco.z) }].concat(plano.map(function (q) { return { x: r4(q.x + s45.desl.x), z: r4(q.z + s45.desl.z) }; }));
      }
      var sinal = S.gravidade ? (this._sobe ? 1 : -1) : 0, yH = p1.y, ant = p1, pts = [];
      if (corteP && corteP.tipo !== "horizontal") { pts.push(corteP.p); yH = corteP.p.y; }
      plano.forEach(function (q) {
        var L = Math.sqrt((q.x - ant.x) * (q.x - ant.x) + (q.z - ant.z) * (q.z - ant.z));
        yH = yH + sinal * num(c.inclinacao, 0) / 100 * L;
        if (L > 0.005) pts.push({ x: r4(q.x), y: r6(yH), z: r4(q.z) });
        ant = q;
      });
      /* o alvo está em outra cota: desce/sobe na vertical até ele (o joelho sai sozinho); no ponto de
         PAREDE a vertical corre embutida e um toco sai perpendicular no ponto */
      var abaixo = alvo && S.gravidade && !this._sobe && (alvo.tipo === "meio" || alvo.tipo === "ponta") && yH < alvo.y - I.TOL;
      /* ⚠ ESGOTO CHEGANDO ABAIXO DO TUBO DE DESTINO (26/11/2026): o traço sobe inteiro o que falta (renivelar) em vez de entrar no tubo subindo
         contra o escoamento — no meio do tubo, com a folga da entrada a 45° */
      if (abaixo && (!renivel || !renivel.ok) && tr0 && tr0.flex && !livre && !(ev && ev._corte) && global.HidMao) {
        var folgaJ = alvo.tipo === "meio" ? num(c.inclinacao, 2) / 100 * 0.35 : 0;   // hid:ok 35 cm de caminho da entrada a 45° (a perna lateral + a diagonal da junção)
        var dyE = r6(alvo.y + folgaJ - yH), rE = this._renivelarTraco(est, dyE, base, S);
        if (rE.ok) { renivel = rE; p1 = { x: p1.x, y: r6(p1.y + dyE), z: p1.z }; pts = pts.map(function (q) { return { x: q.x, y: r6(q.y + dyE), z: q.z }; }); yH = r6(yH + dyE); abaixo = false; }
        else renivel = rE;
      }
      /* ⚠ ESGOTO CHEGANDO POUCO ACIMA DO TUBO DE DESTINO (27/11/2026, bancada): a queda na vertical antes da junção a 45° saía DE VOLTA pela diagonal do
         traço (tubo sobreposto + joelhos a mais). Até LIMIAR_DEGRAU, o traço que saiu do aparelho DESCE inteiro o que sobra (a perna embutida estica),
         como o "abaixo" sobe; mais que isso é uma queda de verdade (outro pavimento) e fica como antes. */
      var folgaA = alvo && alvo.tipo === "meio" ? num(c.inclinacao, 2) / 100 * 0.35 : 0;   // hid:ok o mesmo caminho da entrada a 45° do "abaixo"
      var acimaE = alvo && S.gravidade && !this._sobe && (alvo.tipo === "meio" || alvo.tipo === "ponta") && yH > alvo.y + folgaA + I.TOL && global.HidMao && yH - (alvo.y + folgaA) < global.HidMao.LIMIAR_DEGRAU;
      if (acimaE && (!renivel || !renivel.ok) && tr0 && tr0.flex && !livre && !(ev && ev._corte)) {
        var dyA = r6(alvo.y + folgaA - yH), rA = this._renivelarTraco(est, dyA, base, S);
        if (rA.ok) { renivel = rA; p1 = { x: p1.x, y: r6(p1.y + dyA), z: p1.z }; pts = pts.map(function (q) { return { x: q.x, y: r6(q.y + dyA), z: q.z }; }); yH = r6(yH + dyA); }
      }
      var subiuBoca = false, rebaixoT = null, avisoEntrada = null;
      if (bocaT) {
        /* na frente da boca: vertical até a cota dela (mais a queda da bolsa) e entra reto; se o traço veio abaixo da boca, o trecho sobe (avisa) */
        var iT = num(c.inclinacao, 0) / 100, fx = pts.length ? pts[pts.length - 1] : p1;
        /* ⚠ A ENTRADA NA ALTURA EM QUE O TUBO CHEGA (26/11/2026, js/hidmao.js entradaCaixa): a entrada da caixa sifonada pode ficar mais baixa no corpo,
           até o fecho hídrico (o Ligar A → B já fazia). Antes o traço à mão mirava SEMPRE o topo da entrada e subia contra o escoamento para entrar.
           Abaixo do fecho: o corpo desce com o prolongador (rebaixo), e os tubos dela descem junto — como no Ligar A → B. */
        if (global.HidMao && pkT) {
          var eC = global.HidMao.entradaCaixa(est, pkT, p1, dnChegaT || c.dn, fx.y - iT * LBOCA_T, bocaT.id);
          if (eC.ok) {
            if (eC.rebaixo > 0) {
              var oRb = global.HidLigar && global.HidLigar.opsRebaixo ? global.HidLigar.opsRebaixo(est, ctx.famAval, pkT, eC.rebaixo) : null;
              if (oRb && oRb.ops) { rebaixoT = { ops: oRb.ops, dd: eC.rebaixo }; bocaT = eC.boca; }
              else avisoEntrada = "a caixa precisaria descer " + fmt(eC.rebaixo * 100, 1) + " cm com o prolongador e o arraste recusou" + (oRb && oRb.erro ? " (" + oRb.erro + ")" : "");
            } else bocaT = eC.boca;
          } else if (eC.erro && !eC.dnDiferente) avisoEntrada = eC.erro;
        }
        var yAnt = r4(bocaT.y + iT * LBOCA_T);
        if (Math.abs(fx.y - yAnt) > I.TOL) { pts.push({ x: fx.x, y: yAnt, z: fx.z }); subiuBoca = yAnt > fx.y; }
        pts.push({ x: r4(bocaT.x), y: r4(bocaT.y), z: r4(bocaT.z) });
      }
      else if (alvo && alvo.tipo === "aparelho") this.pernaAparelho(alvo, yH, false).forEach(function (q) { pts.push(q); });
      /* caixa/ralo: chega DE LADO, na cota em que está, se ela cai dentro da captura da peça (antes subia por baixo dela) */
      else if (alvo && alvo.tipo === "peca" && alvo.hub && yH >= alvo.hub.yBot && yH <= alvo.hub.yTop) { /* já ligado */ }
      else if (alvo && alvo.tipo !== "vertical" && Math.abs(alvo.y - yH) > I.TOL) pts.push({ x: r4(alvo.x), y: r4(alvo.y), z: r4(alvo.z) });
      if (!pts.length) { ctx.hint("Pontos muito próximos — clique um ponto distinto."); return; }
      var ini = p1, criados = [];
      for (var i = 0; i < pts.length; i++) {
        /* ⚠ o biminst lê o SENTIDO DO ESCOAMENTO de p1 para p2: desenhando para montante (do TQ para o
           aparelho) o trecho é gravado ao contrário, senão ele acusa "sobe no sentido do escoamento" */
        var o = this._sobe && S.gravidade ? this._opTrecho(pts[i], ini, ed.ops) : this._opTrecho(ini, pts[i], ed.ops);
        if (!I.normTrecho(o)) { ctx.hint("Trecho inválido (comprimento zero?)."); return; }
        criados.push(o); ini = pts[i];
      }
      if (dnChegaT) criados.forEach(function (o9) { o9.dn = dnChegaT; });   /* o trecho que chega na caixa assume o DN da ENTRADA (a redução, se precisar, entra no nó) */
      var self = this;
      /* CONTINUAR UM TUBO: o 1º trecho na mesma direção (planta) e inclinação do tubo de onde saiu = o MESMO tubo, mais comprido (sem luva) */
      /* ⚠ TROCOU DN, MATERIAL OU DECLIVIDADE no meio do traço = outro tubo (a redução nasce no nó): fundir copiava o DN antigo e a troca era ignorada calada (revisão de 23/12/2026) */
      var cD = this._contDe; this._contDe = null;
      if (cD && cD.cfg !== this._cfgTubo(c, S)) cD = null;
      if (cD && criados.length && !this._ligacao) {
        var o0 = criados[0], a0 = this._sobe && S.gravidade ? o0.p2 : o0.p1, b0 = a0 === o0.p1 ? o0.p2 : o0.p1;
        var tAnt = ((est.instalacoes || {}).trechos || []).filter(function (t) { return String(t.id) === String(cD.id); })[0];
        /* ⚠ MESMO TUBO, MAIS COMPRIDO (22/12/2026, print do Rogério: "não quero que toda vez que eu aumentar o tubo ele crie uma luva"): a comparação era de 0,1° e o
           clique a olho no corte nunca batia — nascia um 2º tubo em linha e a rede punha luva entre os dois. Agora até 3° é o mesmo tubo, no eixo dele (js/hidcanto.js) */
        var perto0 = tAnt ? (cD.naP1 ? tAnt.p1 : tAnt.p2) : cD.perto, longe0 = tAnt ? (cD.naP1 ? tAnt.p2 : tAnt.p1) : cD.longe;
        var noE = tAnt && global.HidCanto && o0.sistema === tAnt.sistema && Math.abs(a0.x - perto0.x) + Math.abs(a0.z - perto0.z) + Math.abs(a0.y - perto0.y) <= 3 * I.TOL + 1e-6 ? global.HidCanto.noEixo(longe0, perto0, b0) : null;
        if (noE && noE.encurta && (!this._encurtar || criados.length > 1)) noE = null;
        if (noE) {
          if (!alvo || criados.length > 1) {   /* chegando num destino o fim é o dele, não o do eixo */
            b0 = noE.P; pts[0] = noE.P;
            if (criados.length > 1) { if (this._sobe && S.gravidade) criados[1].p2 = { x: noE.P.x, y: noE.P.y, z: noE.P.z }; else criados[1].p1 = { x: noE.P.x, y: noE.P.y, z: noE.P.z }; }
          }
          cD.longe = { x: longe0.x, y: longe0.y, z: longe0.z };
          var ex = { op: "trecho", id: cD.id };
          Object.keys(o0).forEach(function (k) { if (k !== "op" && k !== "id" && k !== "p1" && k !== "p2") ex[k] = o0[k]; });
          if (tAnt) Object.keys(tAnt).forEach(function (k) { if (k !== "op" && k !== "id" && k !== "p1" && k !== "p2" && k !== "comprimento" && ex[k] == null) ex[k] = tAnt[k]; });
          if (tAnt) ["dn", "material", "sistema", "aplicacao", "pn", "classe", "iso", "cabo"].forEach(function (k) { if (tAnt[k] != null) ex[k] = tAnt[k]; });
          if (cD.naP1) { ex.p1 = { x: b0.x, y: b0.y, z: b0.z }; ex.p2 = cD.longe; } else { ex.p1 = cD.longe; ex.p2 = { x: b0.x, y: b0.y, z: b0.z }; }
          criados[0] = ex;
        }
      }
      /* ⚠ ESGOTO À MÃO CHEGANDO NO MEIO DE UM TUBO (14/11/2026 — print do Rogério: o ramal descia na vertical e entrava no tubo por TÊ). No esgoto a
         entrada é por JUNÇÃO a 45° a favor do fluxo (NBR 8160): o último trecho do traço é refeito pelo motor do Interligar (js/hidligar.js — a
         mesma entrada a 45° que confere parede, pilar e os tubos que já existem), saindo do começo dele. Não fechou → fica o traço como foi, com aviso. */
      var feito45 = false;
      if (alvo && alvo.tipo === "meio" && S.gravidade && !this._sobe && /^esgoto$|^pluvial$/.test(String(c.sistema)) && global.HidLigar && criados.length) {
        var ult = criados[criados.length - 1], Q = ult.p1, tAl = ((est.instalacoes || {}).trechos || []).filter(function (t) { return String(t.id) === String(alvo.trecho); })[0];
        var ja45 = false;
        if (tAl) { var ux = tAl.p2.x - tAl.p1.x, uz = tAl.p2.z - tAl.p1.z, lu = Math.hypot(ux, uz), vx = ult.p2.x - ult.p1.x, vz = ult.p2.z - ult.p1.z, lv = Math.hypot(vx, vz);
          if (tAl.p1.y < tAl.p2.y) { ux = -ux; uz = -uz; }   /* o fluxo do tubo de destino: do alto para o baixo */
          ja45 = lu > 1e-6 && lv > 1e-6 && Math.abs((ux * vx + uz * vz) / (lu * lv) - Math.SQRT1_2) < 0.02; }   // hid:ok tolerância do ângulo (geometria)
        if (tAl && !ja45) {
          /* a entrada a 45° montada NO FIM do próprio traço: do começo do último trecho (Qv) anda na horizontal até o ponto Pc (recuado para
             montante e de lado, a d45 do nó), desce na vertical até a cota da junção e entra a 45° em J. O lado é o de onde o traço veio. */
          var lu2 = Math.hypot(ux, uz), u2x = ux / lu2, u2z = uz / lu2, nx = -u2z, nz = u2x, P0t = criados[0].p1;
          if ((P0t.x - alvo.x) * nx + (P0t.z - alvo.z) * nz < 0) { nx = -nx; nz = -nz; }
          var dnN = num(ult.dn, 0) || num(c.dn, 50), d45 = Math.max(0.15, (num(tAl.dn, 50) + dnN) / 2000 + 0.10), iN = num(I.inclinacaoMinima ? I.inclinacaoMinima(c.sistema, dnN) : null, 2) / 100;   // hid:ok 15 cm / meio-DN + 10 cm (a mesma regra do js/hidligar.js) e 2 % de reserva
          var J = { x: r4(alvo.x), y: r4(alvo.y), z: r4(alvo.z) }, Pc = { x: r4(J.x - u2x * d45 + nx * d45), z: r4(J.z - u2z * d45 + nz * d45) };
          Pc.y = r6(J.y + iN * Math.hypot(Pc.x - J.x, Pc.z - J.z));
          var Qv = ult.p1, H1 = { x: Pc.x, y: r6(Qv.y - iN * Math.hypot(Pc.x - Qv.x, Pc.z - Qv.z)), z: Pc.z };
          if (H1.y >= Pc.y - 1e-6) {
            var novos = [], ant2 = Qv, self2 = this;
            [H1, Math.abs(H1.y - Pc.y) > I.TOL ? Pc : null, J].forEach(function (q) { if (!q) return; if (Math.hypot(q.x - ant2.x, q.y - ant2.y, q.z - ant2.z) < 0.005) { ant2 = q; return; } var o2 = self2._opTrecho(ant2, q, ed.ops); if (I.normTrecho(o2)) novos.push(o2); ant2 = q; });   // hid:ok 5 mm: ponto repetido
            if (novos.length) { criados.pop(); novos.forEach(function (o2) { criados.push(o2); }); pts[pts.length - 1] = J; }
          } else ctx.hint("Esgoto no meio do tubo: sem altura para a entrada a 45° (a junção pede " + ((Pc.y - H1.y) * 100).toFixed(1).replace(".", ",") + " cm a mais) — ficou o tê; confira.");
        }
      }
      /* chegou no MEIO de um tubo: ele é DIVIDIDO no ponto (o tê ou a junção fica no nó) */
      var histT = null, divT = [];   /* o histórico ANTES do clique e a divisão do destino: a curva de transposição automática simula por cima deles */
      try { histT = (ed.ops || []).slice(); } catch (eHt) { histT = []; }
      if (!feito45 && alvo && alvo.tipo === "meio" && I.dividirTrecho) { var fimD = pts[pts.length - 1]; divT = I.dividirTrecho(est, alvo.trecho, fimD); divT.forEach(function (o) { ed.ops.push(o); }); }
      /* ESPAÇO CURTO (13/11/2026): a virada que nem a conexão-conexão comporta anda o mínimo (BimInst.ajustarViradas) — nunca luva no lugar da curva */
      var renOk = !!(renivel && renivel.ok && renivel.ops.length), rebOps = rebaixoT ? rebaixoT.ops : [];
      /* (com o traço renivelado o estado de antes já não vale para as viradas dele: o ajuste da virada fica para o próximo clique) */
      var ajV = null; if (I.ajustarViradas && S.gravidade && !renOk && !rebOps.length) { try { ajV = I.ajustarViradas(est, ctx.famAval, criados, !!alvo); } catch (eAj) { ajV = null; } }
      if (ajV && ajV.ajustes.length) { criados = ajV.novos; pts[pts.length - 1] = this._sobe && S.gravidade ? criados[criados.length - 1].p1 : criados[criados.length - 1].p2; }
      /* o ajuste da virada mexe num trecho JÁ desenhado: ele e o clique vão num LOTE (um Ctrl+Z desfaz os dois — revisão 13/11, achado 4) */
      var extrasV = ajV && ajV.ajustes.length ? ajV.extras : [];
      /* o traço renivelado e a caixa rebaixada mexem em peças JÁ desenhadas: vão no mesmo LOTE do clique (um Ctrl+Z desfaz tudo) */
      /* PEDIDO 161 (26/12/2026): o tubo de água que cruza outro já ganha a CURVA DE TRANSPOSIÇÃO (js/hidtranspauto.js), no mesmo lote do tubo: um Ctrl+Z desfaz os dois */
      var tpA = null; this._transp = null;
      if (!S.gravidade && !renOk && !rebOps.length && global.HidTranspAuto && !this._ensaio) { try { tpA = global.HidTranspAuto.auto(est, ctx.famAval, histT, criados, { antes: divT, traco: ((this._traco && this._traco.ids) || []).concat(alvo && alvo.trecho != null ? [alvo.trecho] : []).concat(divT.map(function (o) { return o.id; })) }); } catch (eTp) { tpA = null; } }
      if (tpA && tpA.ops.length) ctx.op({ op: "lote", id: "hid-transp-" + Date.now(), origem: "hidtransp", ops: extrasV.concat(criados, tpA.ops) });
      else if (renOk || rebOps.length) ctx.op({ op: "lote", id: "hid-mao-" + Date.now(), origem: "hidmao", ops: rebOps.concat(renOk ? renivel.ops : []).concat(criados) });
      else if (extrasV.length) ctx.op({ op: "lote", id: "hid-virada-" + Date.now(), origem: "hidvirada", ops: extrasV.concat(criados) });
      else {
        criados.forEach(function (o, k) { if (k < criados.length - 1) ed.ops.push(o); });
        ctx.op(criados[criados.length - 1]);                        /* um rebuild só, no fim */
      }
      var fim = pts[pts.length - 1];
      var tot = criados.reduce(function (s, o) { var g = I.geometria(o.p1, o.p2); return s + g.comprimento; }, 0);
      var msg = criados.length + (criados.length > 1 ? " trechos" : " trecho") + " (" + fmt(tot, 2) + " m)";
      if (s45) msg += " — saída a 45° no meio do tubo de água: tê de 90° + toco de " + fmt(s45.L * 100, 1) + " cm + joelho de 45° (não existe tê a 45° na água)" + (s45.semMedida ? " ⚠ sem a medida das peças no catálogo: toco de 10 cm, confira" : "");
      if (S.gravidade) msg += ", cota de saída " + fmt(fim.y - base, 3) + " m (desnível " + fmt(p1.y - fim.y, 3) + " m)";
      if (ev && ev._trava && global.HidTrava) msg += " — travado: " + (global.HidTrava.NOMES[ev._trava] || ev._trava);
      if (corteP && corteP.tipo !== "horizontal" && S.gravidade && ((!this._sobe && corteP.p.y > p1.y + 1e-6) || (this._sobe && corteP.p.y < p1.y - 1e-6))) msg += " ⚠ o trecho SOBE contra o escoamento (o esgoto desce de p1 para p2): confira o sentido";
      if (ajV && ajV.ajustes.length) msg += " — virada afastada " + ajV.ajustes.map(function (a) { return a.mm + " mm (trecho " + a.trecho + ")"; }).join(", ") + ": o trecho entre as conexões era mais curto que o encaixe conexão-conexão";
      if (ajV && ajV.avisos.length) msg += " ⚠ " + ajV.avisos.join("; ");
      if (bocaT) msg += " — termina na " + bocaT.id + " da " + self._rotAlvo(alvo) + (subiuBoca ? " ⚠ o traço veio MAIS BAIXO que a entrada: o último pedaço sobe contra o escoamento — suba a altura de trabalho" : "");
      if (dnChegaT) msg += " - o tubo chega na caixa no DN da entrada (DN " + dnChegaT + ")";
      if (avisoBocaT) msg += " ⚠ " + avisoBocaT + ": o traço ficou como foi, ao centro da peça";
      if (abaixo) msg += " ⚠ chegou " + fmt((alvo.y - yH) * 100, 1) + " cm ABAIXO do tubo de destino: o trecho sobe para ligar — baixe o ramal de destino ou suba a altura de trabalho";
      if (renivel && renivel.ok) msg += " — o traço " + (renivel.dy > 0 ? "subiu " : "desceu ") + fmt(Math.abs(renivel.dy) * 100, 1) + " cm inteiro para chegar no destino sem degrau (a mesma declividade)";
      else if (renivel && !renivel.ok && renivel.erro && (abaixo || (alvo && alvo.tipo === "aparelho"))) msg += " (não deu para renivelar o traço: " + renivel.erro + ")";
      if (rebaixoT) msg += " — a caixa desceu " + fmt(rebaixoT.dd * 100, 1) + " cm com o prolongador (a entrada fica acima do fecho hídrico; os tubos dela desceram junto)";
      else if (bocaT && !subiuBoca && Math.abs(bocaT.y - pts[pts.length - 1].y) < 1e-6 && global.HidMao) msg += ", entra na altura em que chega";
      if (avisoEntrada) msg += " ⚠ " + avisoEntrada;
      /* ⚠ O RAMAL QUE SOBE FURA O PISO (revisão 18/12/2026): a entrada rasa da ficha (Entrada_prof 0,025) sai para MONTANTE subindo a declividade mínima; o topo do tubo passa do piso acabado menos o cobrimento
         a poucos decímetros da caixa. Só AVISA (a geometria não muda): a pessoa decide descer a caixa ou começar o ramal mais baixo.
         ⚠ O limite é o PISO ACABADO (o topo do tubo passando de base): a entrada padrão da ficha já põe o tubo a 5 mm do topo, DENTRO da faixa do cobrimento (COBRIMENTO 0,02 m, a mesma da altura de trabalho),
         então medir contra "piso − cobrimento" avisaria "0 cm" em TODA caixa normal. O aviso pega o que de fato fura. */
      if (S.gravidade && this._sobe && this._bocaCx && /^esgoto$|^pluvial$/.test(String(c.sistema)) && p1.y + num(c.dn, 100) / 2000 <= base + 1e-6) {
        var limP = base, rP = num(c.dn, 100) / 2000, acP = 0, furoD = null, aP = p1;
        pts.forEach(function (bP) {
          if (furoD != null) return;
          var dP = Math.sqrt(Math.pow(bP.x - aP.x, 2) + Math.pow(bP.z - aP.z, 2));
          if (dP < 1e-3) { aP = bP; return; }   /* trecho vertical não conta: a passagem da louça/descida não é o ramal que fura */
          if (aP.y + rP > limP + 1e-6) furoD = acP;
          else if (bP.y + rP > limP + 1e-6 && Math.abs(bP.y - aP.y) > 1e-9) furoD = acP + dP * (limP - rP - aP.y) / (bP.y - aP.y);
          acP += dP; aP = bP;
        });
        if (furoD != null) msg += " ⚠ o ramal sobe " + fmt(c.inclinacao, 1) + " % e fura o piso a " + Math.round(furoD * 100) + " cm da caixa: desça a caixa com o Prolongador ou comece o ramal mais baixo";
      }
      if (tpA && tpA.postas.length) {
        var tpU = tpA.postas[tpA.postas.length - 1]; this._transp = { P: tpU.P, primeiro: tpU.novo, fim: { x: fim.x, y: fim.y, z: fim.z } };
        msg += " — curva de transposição " + (tpA.postas.length > 1 ? "em " + tpA.postas.length + " cruzamentos" : tpU.rotulo) + ". Espaço: passa para o outro tubo ou vira";
      }
      if (tpA && tpA.recusas.length) msg += " ⚠ cruza o tubo " + tpA.recusas.map(function (x) { return x.outro; }).join(", ") + " sem curva de transposição: " + String(tpA.recusas[0].motivo || "").replace(/^Curva de transposição não cabe aqui: /, "").replace(/\.$/, "");
      /* ⚠ CRUZOU ALGUMA COISA (26/11/2026): o traço ponto a ponto não conferia nada — passava por dentro de outro tubo ou da louça calado. Agora avisa
         (não bloqueia: quem desenha à mão decide), com o nome do que cruzou. As famílias dos dois pontos e os tubos do próprio traço não contam. */
      if (global.HidMao && global.HidMao._int && global.HidMao._int.colide && !livre) {
        try {
          var trIds = (this._traco ? this._traco.ids : []).concat(alvo && alvo.trecho != null ? [alvo.trecho] : []).concat(criados.map(function (o9) { return o9.id; }));
          var segsC = criados.filter(function (o9, k9) { return !(k9 === 0 && self._traco && self._traco.ids.length === 0 && self._traco.famInst != null); }).map(function (o9) { return { a: o9.p1, b: o9.p2, sistema: o9.sistema }; });
          if (tpA && (tpA.postas.length || tpA.recusas.length)) trIds = trIds.concat(tpA.postas.concat(tpA.recusas).map(function (x) { return x.outro; }), tpA.ops.map(function (x) { return x.id; }));   /* esse cruzamento já foi resolvido ou avisado */
          var bateC = segsC.length ? global.HidMao._int.colide(est, ctx.famAval, segsC, c.dn, trIds, [alvo && alvo.famInst, this._traco && this._traco.famInst]) : null;
          if (bateC) msg += " ⚠ o traço " + bateC + " — confira (Ctrl+Z desfaz)";
        } catch (eC9) {}
      }
      /* o traço em curso guarda o que nasceu (o renivelar seguinte mexe nele inteiro); chegou num destino → acabou */
      if (this._traco) criados.concat(tpA ? this._pedacosDe(tpA, criados) : []).forEach(function (o9) { if (self._traco.ids.indexOf(o9.id) < 0) self._traco.ids.push(o9.id); });
      if (alvo) { this._traco = null; ctx.fim(); this._sobe = false; this._bocaCx = null; this._planoCota(); ctx.hint(msg + " — ligado em " + self._rotAlvo(alvo) + (self._cantoMsg || "") + ". Clique o início do próximo, ou Esc."); }
      else {
        ctx.inicio(fim); ctx.hint(msg + ". Continuando do fim — clique o próximo ponto, ou Esc.");
        /* o clique SEGUINTE na mesma direção também estica o tubo que acabou de nascer, em vez de criar outro em linha com luva */
        if (c.ferramenta === "tubo" && criados.length) {
          var uC = criados[criados.length - 1], nP1 = !!(this._sobe && S.gravidade), pC = nP1 ? uC.p1 : uC.p2, lC = nP1 ? uC.p2 : uC.p1;
          this._contDe = { id: uC.id, longe: { x: lC.x, y: lC.y, z: lC.z }, perto: { x: pC.x, y: pC.y, z: pC.z }, naP1: nP1, i: null, cfg: this._cfgTubo(c, S) };
          if (tpA && tpA.ops.length) this._contRefaz(tpA.estado, fim);
        }
      }
      this._ultimaSaida = fim.y - base;
      ctx.marcar();
      this.pintarProps();
    },
    /* PEDIDO 161: a curva parte o tubo em dois. Quem segue desenhando estica o ÚLTIMO pedaço, e os pedaços do traço contam como do traço */
    _pedacosDe: function (tpA, criados) {
      var ts = arr(tpA.estado && tpA.estado.instalacoes && tpA.estado.instalacoes.trechos), out = [];
      criados.forEach(function (c) { var L = Math.sqrt(Math.pow(c.p2.x - c.p1.x, 2) + Math.pow(c.p2.y - c.p1.y, 2) + Math.pow(c.p2.z - c.p1.z, 2)); if (!(L > 0)) return;
        ts.forEach(function (t) { if (t.sistema !== c.sistema) return; var dentro = ["p1", "p2"].every(function (k) { var a = Math.sqrt(Math.pow(t[k].x - c.p1.x, 2) + Math.pow(t[k].y - c.p1.y, 2) + Math.pow(t[k].z - c.p1.z, 2)), b = Math.sqrt(Math.pow(t[k].x - c.p2.x, 2) + Math.pow(t[k].y - c.p2.y, 2) + Math.pow(t[k].z - c.p2.z, 2)); return a + b - L < 1e-4; }); if (dentro) out.push({ id: t.id }); }); });   // hid:ok 0,1 mm: o ponto está sobre o tubo
      return out;
    },
    _contRefaz: function (estado, fim) {
      var cD = this._contDe; if (!cD) return;
      var t = arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (x) { return ["p1", "p2"].some(function (k) { return Math.abs(x[k].x - fim.x) + Math.abs(x[k].y - fim.y) + Math.abs(x[k].z - fim.z) < 1e-3; }); }); if (t.length !== 1) return;   // hid:ok 1 mm: o mesmo ponto
      t = t[0]; var p1 = Math.abs(t.p1.x - fim.x) + Math.abs(t.p1.y - fim.y) + Math.abs(t.p1.z - fim.z) < 1e-3, l = p1 ? t.p2 : t.p1;   // hid:ok 1 mm: o mesmo ponto
      cD.id = t.id; cD.naP1 = p1; cD.longe = { x: l.x, y: l.y, z: l.z };
    },
    /* ESPAÇO NA CURVA DE TRANSPOSIÇÃO (pedido 161): outro tubo → vira → volta. `k` = { P, primeiro, fim } (a recém-lançada) ou { P } (a selecionada). Um lote por toque. */
    girarTransposicao: function (k) {
      var b = B(), TA = global.HidTranspAuto; if (!b || !TA || !k || !k.P) return false;
      var est = b.editarEstado ? b.editarEstado() : null; est = est && est.estado; if (!est || !TA.curvaEm(est, k.P)) return false;
      var mem = this._transpMem;   /* sem lembrar por onde a volta começou, a curva selecionada só pulava de um tubo para o outro e nunca virava */
      var r = TA.ciclo(est, b.familiaAvaliar, b.editarOps ? b.editarOps() : [], k.P, { primeiro: k.primeiro != null ? k.primeiro : (mem && Math.abs(mem.P.x - k.P.x) + Math.abs(mem.P.y - k.P.y) + Math.abs(mem.P.z - k.P.z) < 0.02 ? mem.primeiro : null) });   // hid:ok 2 cm: a mesma curva
      if (!r.ok) { status("Curva de transposição: " + r.motivo); return true; }   /* a tecla era dela: diz por que não girou */
      var ctx = k.fim && this._ctx ? this._ctx() : null, lote = { op: "lote", id: "hid-transp-" + Date.now(), origem: "hidtransp", ops: r.ops };
      if (ctx && ctx.edit && ctx.edit.p1) ctx.op(lote); else b.editarLote(lote);
      this._transpMem = { P: r.P, primeiro: r.novo };
      if (k.fim) {
        this._transp = { P: r.P, primeiro: r.novo, fim: k.fim };
        var e2 = b.editarEstado ? b.editarEstado() : null; if (e2 && e2.estado) this._contRefaz(e2.estado, k.fim);
        if (this._traco) { var ids = this._traco.ids; r.ops.forEach(function (o) { if (o.op === "trecho" && String(r.novo) === String(o.id) && ids.indexOf(o.id) < 0) ids.push(o.id); }); }
      }
      var txt = "Curva de transposição " + r.rotulo + ". Espaço de novo muda outra vez."; status(txt); try { if (ctx) ctx.hint(txt); } catch (eH) {}
      return true;
    },
    /* ------------------------------------------------ LIGAR A → B (modelagem pelos conectores, 17/10/2026)
     * Pedido do Rogério: "clicar numa conexão e ligar até a outra, e ele já ligar, entendendo a inclinação". Com a
     * ferramenta Tubo: clique no ponto A (louça, caixa, ponta, meio ou tubo vertical) e depois no B — o motor do
     * traçado automático (js/hidligar.js → js/hidrota.js) faz a rota (90°/45°, sem atravessar família, esgoto com a
     * declividade do DN, no sentido do escoamento). A prévia aparece em azul; clique ou Enter confirma, Tab troca de
     * opção, Esc cancela. Sem rota (falta altura, sistema sem motor) → avisa e segue o desenho ponto a ponto. */
    /* MUDAR A ALTURA NO MEIO DO DESENHO (pedido do Rogério, 17/10/2026): "estou desenhando a 30 cm do piso, digito 60
       e continuo" — o tubo sobe (ou desce) na VERTICAL no ponto atual (os joelhos saem sozinhos, a rede decide) e o
       próximo trecho segue na cota nova. No esgoto/pluvial, subir contra o escoamento é avisado. */
    mudarAltura: function (cota) {
      if (!this._previaHidro()) return false;   /* P8: só com a prévia hidro */
      var ctx = this._ctx(), c = this.cfg, I = BI(); if (!ctx || !c || !I || !ctx.edit || !ctx.edit.p1 || c.ferramenta === "peca" || c.ferramenta === "linha-ref") return false;
      var ed = ctx.edit, base = this._baseEmCurso(ed), p1 = { x: ed.p1.x, y: ed.p1.y, z: ed.p1.z }, y = r6(base + num(cota, 0));   /* 14/12/2026: a cota digitada é do nível do traço (o da peça de onde saiu), não o da vista */
      if (Math.abs(y - p1.y) <= 1e-3) return false;
      var S = I.SISTEMAS[c.sistema], p2 = { x: p1.x, y: y, z: p1.z };
      var o = this._sobe && S.gravidade ? this._opTrecho(p2, p1, ed.ops) : this._opTrecho(p1, p2, ed.ops);
      if (!I.normTrecho(o)) return false;
      ctx.op(o); ctx.inicio(p2); ctx.marcar(); this._inicio = null;
      if (this._traco) this._traco.ids.push(o.id);   /* ⚠ a vertical faz parte do traço: o renivelar da chegada a move junto (senão ela ficava solta) */
      var contra = S.gravidade && ((!this._sobe && y > p1.y) || (this._sobe && y < p1.y));
      var t = (y > p1.y ? "Subiu " : "Desceu ") + fmt(Math.abs(y - p1.y), 2) + " m na vertical (joelhos no pé e no topo). Altura de trabalho agora " + fmt(y - base, 2) + " m — continue o traço." +
        (contra ? " ⚠ o esgoto não pode SUBIR no sentido do escoamento: confira (desenhe a partir do tubo de queda para subir até o aparelho)." : "");
      status(t); try { ctx.hint(t); } catch (eH) {}
      return true;
    },
    /* o ponto do CORTE travado no plano dele: vertical, horizontal ou 45° (Alt = livre) */
    pontoCorte: function (p1, p, livre, trava) {
      if (trava && global.HidTrava) { var rT = global.HidTrava.pontoTravado(p1, p, trava, this._setaDir); if (rT) return rT; }   /* TRAVA POR TECLA (js/hidtrava.js): vertical, horizontal ou 45° forçados */
      var dx = p.x - p1.x, dz = p.z - p1.z, h = Math.sqrt(dx * dx + dz * dz), dy = p.y - p1.y;
      if (livre) return { tipo: "livre", p: { x: r4(p.x), y: r6(p.y), z: r4(p.z) } };
      var a = Math.atan2(dy, h), passo = Math.PI / 4, k = Math.round(a / passo), L = Math.sqrt(h * h + dy * dy);
      if (Math.abs(k) >= 2) return { tipo: "vertical", p: { x: p1.x, y: r6(p1.y + (dy >= 0 ? 1 : -1) * Math.abs(dy)), z: p1.z } };
      if (k === 0) return { tipo: "horizontal", p: { x: r4(p.x), y: p1.y, z: r4(p.z) } };
      var s = Math.SQRT1_2 * L, ux = h > 1e-9 ? dx / h : 0, uz = h > 1e-9 ? dz / h : 0;
      return { tipo: "inclinado", p: { x: r4(p1.x + ux * s), y: r6(p1.y + (dy >= 0 ? s : -s)), z: r4(p1.z + uz * s) } };
    },
    /* há ponto de ligação (louça, caixa, ponta, meio, tubo vertical) perto do ponto da planta? */
    alvoEm: function (q) {
      if (!this._previaHidro()) return false;   /* P8: só com a prévia hidro */
      var ctx = this._ctx(), c = this.cfg; if (!ctx || !c || !q || c.ferramenta === "peca") return false;
      var ed = ctx.edit, est = ed.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] };
      if (this.automatico() && this._agarrarQualquer(est, ctx.famAval, { x: q.x, z: q.z }, (ed.base || 0) + this.alturaTrabalho(true))) return true;
      return !!this.agarrar(est, ctx.famAval, { x: q.x, z: q.z }, c.sistema, null, ed.p1 ? ed.p1.y : (ed.base || 0) + this.alturaTrabalho(true), ed.p1 || null);
    },
    /* o clique num CORTE/ELEVAÇÃO (js/bimplantamodelar.js clique2d) → o ponto do mundo no plano do corte */
    /* DIGITAR NO CORTE E NA ELEVAÇÃO (25/12/2026, o Rogério: "traçado manual com eficiência"): na planta e no 3D o número digitado já abria a caixinha; no
       corte as teclas iam para a caixa do 3D, escondida atrás. Aqui: o comprimento anda na direção que a prévia mostra; o ângulo (opcional) é o do
       desenho — 0 = para a direita, 90 = sobe, −90 = desce. A declividade, a conexão e o aviso são os do clique de sempre. */
    _pontoDigCorte: function (def, p1, dirP, comp, ang) {
      var d;
      if (ang !== null) {
        var K = global.BimInstCon, o = K.doDesenho(def, { x: 0, y: 0 }), u = K.doDesenho(def, { x: 1, y: 0 }); if (!o || !u) return null;
        var hx = u.x - o.x, hz = u.z - o.z, h = Math.sqrt(hx * hx + hz * hz); if (!(h > 1e-9)) return null;
        var c = Math.cos(ang * Math.PI / 180), s = Math.sin(ang * Math.PI / 180); d = { x: c * hx / h, y: s, z: c * hz / h };
      } else {
        if (!dirP) return null;
        var dx = dirP.x - p1.x, dy = dirP.y - p1.y, dz = dirP.z - p1.z, L = Math.sqrt(dx * dx + dy * dy + dz * dz); if (!(L > 1e-6)) return null;
        d = { x: dx / L, y: dy / L, z: dz / L };
      }
      return { x: r4(p1.x + d.x * comp), y: r6(p1.y + d.y * comp), z: r4(p1.z + d.z * comp) };
    },
    _fecharDigCorte: function () {
      var b = this._digCorte; this._digCorte = null; if (!b) return;
      try { if (b.box.contains(document.activeElement)) document.activeElement.blur(); b.box.parentNode.removeChild(b.box); } catch (e) {}
    },
    _confirmarDigCorte: function () {
      var b = this._digCorte, D = global.Bim2D, P = global.BimPrecisao, ctx = this.cfg ? this._ctx() : null; if (!b || !P || !ctx || !ctx.edit || !ctx.edit.p1) { this._fecharDigCorte(); return false; }
      var def = D && D.def ? D.def(b.id) : null, tc = b.box.querySelector('[data-pm="comp"]').value, ta = b.box.querySelector('[data-pm="ang"]').value;
      var comp = P.lerNumero(tc), ang = ta.trim() ? P.lerAngulo(ta) : null;
      if (comp == null || !(comp > 0.005)) { ctx.hint("Comprimento inválido: use metros (2,50) ou 250 cm."); return false; }
      if (ta.trim() && ang == null) { ctx.hint("Ângulo inválido: use graus (45 ou -90)."); return false; }
      var u = this._ultDirCorte, q = def ? this._pontoDigCorte(def, ctx.edit.p1, u && u.p, comp, ang) : null;
      if (!q) { ctx.hint("Mova o mouse para a direção do tubo (ou digite o ângulo) e tecle Enter."); return false; }
      var trava = this.travaCorte ? this.travaCorte() : null;
      this._fecharDigCorte();
      if (global.HidGuias) global.HidGuias.limpar();
      this.clique(ctx, q, { _corte: true, _trava: trava || undefined });
      return true;
    },
    _teclaCorte: function (ev) {
      var U = BimInstUI;
      if (U._digCorte && U._digCorte.box.contains(ev.target)) {
        if (ev.key === "Enter") { ev.preventDefault(); ev.stopImmediatePropagation(); U._confirmarDigCorte(); }
        else if (ev.key === "Escape") { ev.preventDefault(); ev.stopImmediatePropagation(); U._fecharDigCorte(); }
        else if (ev.key === "Tab") { ev.preventDefault(); ev.stopImmediatePropagation(); var c = U._digCorte.box.querySelector('[data-pm="comp"]'), g = U._digCorte.box.querySelector('[data-pm="ang"]'); (document.activeElement === c ? g : c).focus(); }
        else ev.stopPropagation();
        return;
      }
      if (ev.ctrlKey || ev.metaKey || ev.altKey || !/^[0-9.,]$/.test(ev.key)) return;
      if (!U.cfg || U.cfg.ferramenta !== "tubo" || !U.travaContexto || U.travaContexto() !== "corte") return;
      var t = ev.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable || document.getElementById("modal-bg")) return;
      var ult = U._ultCorte, D = global.Bim2D, c2 = ult && D && D._cache ? D._cache[ult.id] : null; if (!c2 || !c2.tela) return;
      ev.preventDefault(); ev.stopImmediatePropagation();
      U._fecharDigCorte();
      var box = document.createElement("div"); box.className = "pm-dig"; box.setAttribute("data-pm", "digita-corte");
      box.innerHTML = '<label>Comprimento <input data-pm="comp" inputmode="decimal" autocomplete="off" aria-label="Comprimento em metros"></label>' +
        '<label>Ângulo <input data-pm="ang" inputmode="decimal" autocomplete="off" aria-label="Ângulo em graus: 0 direita, 90 sobe"></label>';
      c2.tela.appendChild(box);
      var rc = c2.tela.getBoundingClientRect(), e = ult.ev;
      if (e && isFinite(e.clientX)) { box.style.left = (e.clientX - rc.left + 16) + "px"; box.style.top = (e.clientY - rc.top + 14) + "px"; }
      box.style.display = "flex";
      var inp = box.querySelector('[data-pm="comp"]'); inp.value = ev.key; inp.focus();
      U._digCorte = { id: ult.id, box: box };
    },
    cliqueCorte: function (id, ev, p) {
      this._fecharDigCorte();
      if (!this._previaHidro()) return false;   /* P8: só com a prévia hidro */
      var D = global.Bim2D, K = global.BimInstCon, def = D && D.def ? D.def(id) : null;
      if (!def || def.tipo === "planta" || !K || !p || !this.cfg) return false;
      var ctx = this._ctx(), c = this.cfg; if (!ctx) return false;
      var ed = ctx.edit, q = { x: p[0], y: p[1] }, flags = { _corte: true, altKey: !!(ev && ev.altKey), shiftKey: !!(ev && ev.shiftKey) };
      if (ed.p1 && this.travaCorte) flags._trava = this.travaCorte() || undefined;   /* TRAVA POR TECLA no corte (js/hidtrava.js): Y vertical · N horizontal · B 45° */
      /* sem o motor novo (ou peça/acessório): o ponto no plano do corte, como antes */
      if (!K.pickCorte || c.ferramenta === "peca" || c.ferramenta === "acessorio" || c.ferramenta === "conexao-manual") { var w0 = K.doDesenho(def, q); if (!w0) return false; this.clique(ctx, w0, flags); return true; }
      /* MODELAR PARTINDO DA PEÇA (18/10/2026): a peça sob o cursor NA PROJEÇÃO DO CORTE — o desenho começa (ou termina)
         nela e a PROFUNDIDADE do plano de trabalho passa a ser a do eixo dela */
      var est = ed.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] };
      var pk = flags._trava ? null : K.pickCorte(est, ctx.famAval, def, q, Object.assign(this._filtroSis(), { tol: this._tolCorte(id) })), w;   /* com a trava de direção o clique é o ponto do plano, não a peça sob o cursor */
      if (pk) {
        w = pk.P; flags._alvo = pk.alvo; flags._sis = pk.sistema;
        if (!ed.p1) this._planoC = { vista: id, t: pk.t, rot: pk.rotulo, modo: "peca" };
      } else {
        var t = this._tPlano(id, def, ed);
        w = K.noPlano(def, q, t); if (!w) return false;
        flags._alvo = null;
        if (ed.p1) flags._mudaPlano = Math.abs(K.profundidade(def, ed.p1) - t) > 0.005;
        /* NUNCA o tubo invisível em silêncio: fora da faixa de vista do corte, pergunta ANTES */
        else if (!K.naFaixa(def, t, (num(c.dn, 50) || 50) / 2000)) { this._avisoFaixa(id, def, q, t); return true; }
      }
      this.clique(ctx, w, flags);
      this._indicadorPlano(id, pk);
      return true;
    },
    /* a tolerância do clique no corte: 10 px do desenho em metros */
    _tolCorte: function (id) {
      var D = global.Bim2D, c = D && D._cache ? D._cache[id] : null, sv = c && (c.svg || (c.el && c.el.querySelector ? c.el.querySelector("svg") : null));
      var m = sv && sv.getScreenCTM ? sv.getScreenCTM() : null; return m && m.a > 0 ? 10 / m.a : 0.08;
    },
    /* o plano de trabalho no corte: desenhando, o do ponto atual; antes do 1º clique, o da peça em que se começou
       nesta vista (ou o do próprio corte); o Tab troca para o plano do corte */
    _tPlano: function (id, def, ed) {
      var K = global.BimInstCon, pl = this._planoC && this._planoC.vista === id ? this._planoC : null;
      if (pl && pl.modo === "corte") return 0;
      if (ed && ed.p1) return K.profundidade(def, ed.p1);
      return pl ? pl.t : 0;
    },
    trocarPlanoCorte: function () {
      var tela = typeof document !== "undefined" ? document.querySelector('.bim-tela[data-ativa="1"]') : null, id = tela ? tela.getAttribute("data-vista") : null;
      if (!this.cfg || !id || !/^d2[cv]-/.test(String(id))) return false;
      var pl = this._planoC && this._planoC.vista === id ? this._planoC : (this._planoC = { vista: id, t: 0, rot: "plano do corte", modo: "peca" });
      pl.modo = pl.modo === "corte" ? "peca" : "corte";
      this._indicadorPlano(id, null);
      return true;
    },
    /* o indicador discreto do plano de trabalho, no canto da vista */
    _indicadorPlano: function (id, pk) {
      if (typeof document === "undefined") return;
      var D = global.Bim2D, K = global.BimInstCon, c = D && D._cache ? D._cache[id] : null, def = D && D.def ? D.def(id) : null; if (!c || !c.el || !def || !K) return;
      var ed = this.cfg && this._ctx() ? this._ctx().edit : null, pl = this._planoC && this._planoC.vista === id ? this._planoC : null;
      var t = pk ? pk.t : this._tPlano(id, def, ed), rot = pk ? pk.rotulo : (pl && pl.modo === "corte" ? "plano do corte" : (pl ? pl.rot : "plano do corte"));
      var el = document.querySelector('.bim-inst-plano[data-vista="' + id + '"]');
      if (!el) { el = document.createElement("div"); el.className = "bim-inst-plano"; el.setAttribute("data-vista", id); el.style.cssText = "position:fixed;z-index:41;pointer-events:none;background:rgba(255,255,255,.92);border:1px solid #9cc3ea;border-radius:4px;padding:2px 6px;font:11px sans-serif;color:#0b3b5c"; document.body.appendChild(el); }
      var r = c.el.getBoundingClientRect(); el.style.left = (r.left + 10) + "px"; el.style.top = (r.bottom - 28) + "px";
      el.textContent = (pk ? "Começa em: " : "Plano: ") + rot + ", prof. " + fmt(t, 2) + " m" + (pl || pk ? " · Tab: " + (pl && pl.modo === "corte" ? "plano da peça" : "plano do corte") : "");
      el.setAttribute("data-prof", String(t));
      el.style.display = this.cfg ? "" : "none";
      /* some quando a vista do corte sai da frente ou o Tubo é guardado (uma checagem leve, meio segundo) */
      var self = this;
      if (!this._tIndPlano) this._tIndPlano = setInterval(function () {
        var els = document.querySelectorAll(".bim-inst-plano"); if (!els.length) { clearInterval(self._tIndPlano); self._tIndPlano = null; return; }
        var tela = document.querySelector('.bim-tela[data-ativa="1"]'), vis = tela ? tela.getAttribute("data-vista") : null, PM = global.BimPlantaModelar;
        var armado = !!self.cfg && (!PM || !PM.ferramenta || PM.ferramenta() === "inst");
        for (var i = 0; i < els.length; i++) { var on = armado && els[i].getAttribute("data-vista") === vis; if ((els[i].style.display !== "none") !== on) els[i].style.display = on ? "" : "none"; }
      }, 500);
    },
    /* o clique cairia fora da faixa de vista do corte: avisa ANTES e oferece ajustar a faixa ou o plano da peça mais próxima */
    _avisoFaixa: function (id, def, q, t) {
      if (typeof document === "undefined") { this._ultimoAvisoFaixa = { id: id, t: t }; return; }
      var K = global.BimInstCon, self = this, ctx = this._ctx(), c = this.cfg, Q = K.quadro(def), D = global.Bim2D;
      var mp = ctx ? K.maisPerto(ctx.edit.estado || { instalacoes: { trechos: [], pecas: [] } }, ctx.famAval, def, q, c.sistema) : null;
      var velho = document.querySelector(".bim-inst-faixa"); if (velho) velho.parentNode.removeChild(velho);
      var w = document.createElement("div"); w.className = "bim-inst-faixa"; w.setAttribute("role", "dialog");
      w.style.cssText = "position:fixed;z-index:62;left:50%;bottom:64px;transform:translateX(-50%);max-width:540px;background:#fff;border:2px solid #b45309;border-radius:8px;padding:10px 12px;font:13px/1.35 sans-serif;color:#222;box-shadow:0 4px 18px rgba(0,0,0,.3)";
      var faixa = "de 0 a " + (Q && Q.prof ? fmt(Q.prof, 2) + " m" : "todo o modelo");
      var podeAjustar = /^d2c-/.test(String(id)) && D && D.def && D.def(id) && D.def(id).corte;
      w.innerHTML = '<div style="font-weight:700;margin-bottom:4px">⚠ O tubo vai ficar fora da faixa de vista</div><div data-faixa-msg>No plano a ' + fmt(t, 2) + " m de profundidade o tubo fica " +
        (t < 0.05 ? "em cima do plano do corte (cortado ao meio, não aparece)" : "atrás da profundidade de vista") + " — a faixa do corte vai " + faixa + ". Nada foi criado.</div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><button type="button" class="btn sm" data-faixa="ajustar"' + (podeAjustar ? "" : " disabled") + ">Ajustar a faixa</button>" +
        '<button type="button" class="btn sm" data-faixa="peca"' + (mp ? "" : " disabled") + ">Usar o plano da peça mais próxima" + (mp ? " (" + mp.rotulo + ", " + fmt(mp.t, 2) + " m)" : "") + "</button>" +
        '<button type="button" class="btn sm" data-faixa="cancelar">Cancelar</button></div>';
      document.body.appendChild(w);
      w.addEventListener("click", function (e) {
        var bt = e.target && e.target.closest ? e.target.closest("[data-faixa]") : null; if (!bt || bt.disabled) return;
        var k = bt.getAttribute("data-faixa"); if (w.parentNode) w.parentNode.removeChild(w);
        if (k === "cancelar") { status("Nada criado."); return; }
        var tN = t;
        if (k === "peca" && mp) { tN = mp.t; self._planoC = { vista: id, t: mp.t, rot: mp.rotulo, modo: "peca" }; }
        if (k === "ajustar") {
          var cr = D.def(id).corte, r = (num(c.dn, 50) || 50) / 2000;
          if (Q.prof != null && t > Q.prof - r) cr.prof = Math.ceil((t + r + 0.5) * 10) / 10;   /* a profundidade cobre o plano */
          else { var dd = r + 0.15 - t; cr.ax = r4(cr.ax - Q.nx * dd); cr.az = r4(cr.az - Q.nz * dd); cr.bx = r4(cr.bx - Q.nx * dd); cr.bz = r4(cr.bz - Q.nz * dd); tN = t + dd; }   /* o plano do corte recua para a frente do tubo */
          try { if (D._gravar) D._gravar(); if (D.redesenhar) D.redesenhar(id, true); } catch (eA) {}
        }
        var defN = D.def(id), wN = K.noPlano(defN, k === "ajustar" ? K.noDesenho(defN, K.noPlano(def, q, t)) : q, k === "ajustar" ? (K.profundidade(defN, K.noPlano(def, q, t))) : tN);
        if (wN && self._ctx()) { self.clique(self._ctx(), wN, { _corte: true, _alvo: null }); self._indicadorPlano(id, null); }
      });
      status("O tubo ficaria fora da faixa de vista do corte: escolha ajustar a faixa ou o plano da peça mais próxima.");
    },
    /* FLUIDEZ (rodada 3): a instalação mais perto do ponto da TELA no 3D — o clique que não acertou malha (o símbolo do
       nível Baixo é contorno/linha fina). Peça (caixa, ralo) até 14 px do centro; tubo até 8 px do eixo. Só o 3D. */
    pickTela: function (cx, cy) {
      if (!this._previaHidro()) return null;   /* P8: só com a prévia hidro */
      var b = B(); if (!b || !b.telaDe || !b.editarEstado) return null;
      var est = b.editarEstado(), ins = est && est.estado ? est.estado.instalacoes : null; if (!ins) return null;
      var melhor = null, dm = 14;
      (ins.pecas || []).forEach(function (k) { var q = b.telaDe(k.x, k.y, k.z); if (!q || q.atras) return; var d = Math.sqrt((q.x - cx) * (q.x - cx) + (q.y - cy) * (q.y - cy)); if (d < dm) { dm = d; melhor = "edit:" + k.id; } });
      if (melhor) return melhor;
      dm = 8;
      (ins.trechos || []).forEach(function (t) {
        var a = b.telaDe(t.p1.x, t.p1.y, t.p1.z), c = b.telaDe(t.p2.x, t.p2.y, t.p2.z); if (!a || !c || a.atras || c.atras) return;
        var dx = c.x - a.x, dy = c.y - a.y, L2 = dx * dx + dy * dy, u = L2 > 0 ? Math.max(0, Math.min(1, ((cx - a.x) * dx + (cy - a.y) * dy) / L2)) : 0;
        var ex = a.x + u * dx - cx, ey = a.y + u * dy - cy, d = Math.sqrt(ex * ex + ey * ey);
        if (d < dm) { dm = d; melhor = "edit:" + t.id; }
      });
      if (melhor) return melhor;
      return this.pickRefTela(cx, cy);
    },
    /* A LINHA DE REFERÊNCIA NO 3D (F4, 29/11/2026): o desenho dela é um marcador de tela (o raio do mouse passa direto), então o clique a pega por DISTÂNCIA NA TELA ao
       segmento (até 7 px) — a mais perto vence. Devolve o uid ("edit:rf…") | null. Quem chama (js/bim.js sel3Clique) a usa quando nada foi pego e também sobre o fundo
       translúcido da vista Instalações; Delete apaga como qualquer instalação (op apagar). */
    pickRefTela: function (cx, cy) {
      if (!this._previaHidro()) return null;
      var b = B(); if (!b || !b.telaDe || !b.editarEstado) return null;
      var est = b.editarEstado(), ins = est && est.estado ? est.estado.instalacoes : null, rs = ins && ins.referencias; if (!rs || !rs.length) return null;
      var melhor = null, dm = 7;   // hid:ok 7 px: a tolerância do clique na linha tracejada fina (a do tubo é 8 px)
      rs.forEach(function (rf) {
        var ps = rf.pts || [];
        for (var i = 0; i + 1 < ps.length; i++) {
          var a = b.telaDe(ps[i].x, ps[i].y, ps[i].z), c = b.telaDe(ps[i + 1].x, ps[i + 1].y, ps[i + 1].z); if (!a || !c || a.atras || c.atras) continue;
          var dx = c.x - a.x, dy = c.y - a.y, L2 = dx * dx + dy * dy, u = L2 > 0 ? Math.max(0, Math.min(1, ((cx - a.x) * dx + (cy - a.y) * dy) / L2)) : 0;
          var ex = a.x + u * dx - cx, ey = a.y + u * dy - cy, d = Math.sqrt(ex * ex + ey * ey);
          if (d < dm) { dm = d; melhor = "edit:" + rf.id; }
        }
      });
      return melhor;
    },
    /* FLUIDEZ (rodada 3, 17/10/2026): a PRÉVIA ELÁSTICA no corte/elevação — o tubo já se desenhava no corte (cliqueCorte,
       vertical/horizontal/45°), mas sem a linha entre o 1º ponto e o cursor não se via o que o 2º clique ia fazer. A linha
       segue a mesma trava do clique (pontoCorte; Alt = livre), na cor do sistema, com o tipo e o comprimento. */
    moverCorte: function (id, ev, p) {
      if (!this._previaHidro()) return false;   /* P8: só com a prévia hidro */
      var D = global.Bim2D, K = global.BimInstCon, def = D && D.def ? D.def(id) : null;
      if (!def || def.tipo === "planta" || !K || typeof document === "undefined") return false;
      var c = D._cache && D._cache[id]; if (!c || !c.svg) return false;
      var g = c.svg.querySelector("g.inst-corte-prev");
      var limpar = function () { if (g && g.parentNode) g.parentNode.removeChild(g); };
      var ctx = this.cfg ? this._ctx() : null, ed = ctx && ctx.edit, I = BI();
      /* MODELAR PARTINDO DA PEÇA: com o Tubo armado, a peça sob o cursor se realça e mostra o ponto em que o traço começa/termina */
      var pkH = this.cfg && this.cfg.ferramenta !== "peca" && this.cfg.ferramenta !== "acessorio" && p && I && ed && K.pickCorte ? this._hoverCorte(id, def, c, ctx, { x: p[0], y: p[1] }) : null;
      if (!this.cfg || this.cfg.ferramenta === "peca" || !ed || !ed.p1 || !p || !I) { limpar(); return !!this.cfg; }
      var w = pkH ? pkH.P : (K.noPlano ? K.noPlano(def, { x: p[0], y: p[1] }, this._tPlano(id, def, ed)) : K.doDesenho(def, { x: p[0], y: p[1] })); if (!w) { limpar(); return true; }
      this._ultCorte = { id: id, ev: ev, p: p };   /* a tecla de trava refaz a prévia no mesmo ponto do mouse (js/hidtrava.js) */
      var tvC = this.travaCorte ? this.travaCorte() : null;
      var r = pkH && !tvC ? { tipo: "ligar", p: w } : this.alinharCorte(ed.p1, this.pontoCorte(ed.p1, w, !!(ev && ev.altKey), tvC), tvC ? { _trava: tvC, altKey: !!(ev && ev.altKey) } : ev, { desenhar: true }), a = K.noDesenho(def, ed.p1), q = K.noDesenho(def, r.p);
      this._ultDirCorte = { p1: ed.p1, p: r.p };   /* a direção em curso: é nela que o comprimento digitado anda */
      if (!a || !q) { limpar(); return true; }
      var NS = "http://www.w3.org/2000/svg";
      if (!g) { g = document.createElementNS(NS, "g"); g.setAttribute("class", "inst-corte-prev"); g.setAttribute("pointer-events", "none"); g.setAttribute("data-inst-corte-prev", "1"); }
      if (g.parentNode !== c.svg || c.svg.lastChild !== g) c.svg.appendChild(g);
      while (g.firstChild) g.removeChild(g.firstChild);
      var S = I.SISTEMAS[this.cfg.sistema] || {}, cor = S.cor || "#2d6a9c";
      /* H1 (19/12/2026, o Rogério: "aparecer o TUBO e não linha"): no corte o traço em curso é a FAIXA do tubo — largura do DE do material
         na escala do desenho (a mesma conta da planta, js/bimtuboprevia.js deTubo), cor do sistema — e não mais a linha tracejada de 2 px.
         A escala sai do próprio corte: quanto 1 m de altura vale no desenho. Sem DE (sem motor), cai na linha de antes. */
      var TPc = global.BimTuboPrevia, deC = null; try { deC = TPc && TPc.deTubo ? TPc.deTubo(this.cfg, global.HidGeo, I.MATERIAIS) : null; } catch (eDe) { deC = null; }
      var uC = K.noDesenho(def, { x: ed.p1.x, y: ed.p1.y + 1, z: ed.p1.z }), escC = uC ? Math.sqrt(Math.pow(uC.x - a.x, 2) + Math.pow(uC.y - a.y, 2)) : 0;
      var dqx = q.x - a.x, dqy = q.y - a.y, Lq = Math.sqrt(dqx * dqx + dqy * dqy), ln;
      if (deC > 0 && escC > 0 && Lq > 1e-9) {
        var hw = deC * escC / 2, nx = -dqy / Lq * hw, ny = dqx / Lq * hw;
        ln = document.createElementNS(NS, "polygon");
        ln.setAttribute("points", (a.x + nx) + "," + (a.y + ny) + " " + (q.x + nx) + "," + (q.y + ny) + " " + (q.x - nx) + "," + (q.y - ny) + " " + (a.x - nx) + "," + (a.y - ny));
        ln.setAttribute("fill", cor); ln.setAttribute("fill-opacity", "0.55"); ln.setAttribute("stroke", cor); ln.setAttribute("stroke-width", "0.9"); ln.setAttribute("vector-effect", "non-scaling-stroke");
        ln.setAttribute("class", "inst-corte-tubo"); ln.setAttribute("data-de", String(deC)); ln.setAttribute("data-largura", String(2 * hw));
        g.appendChild(ln);
        /* o encaixe de partida (onde o joelho/tê vai nascer): disco de ~1,25 × DE, como a planta */
        var dsC = document.createElementNS(NS, "circle"); dsC.setAttribute("cx", a.x); dsC.setAttribute("cy", a.y); dsC.setAttribute("r", hw * 1.25);   // hid:ok 1,25 × DE: o mesmo símbolo de joelho da planta (bimtuboprevia)
        dsC.setAttribute("fill", cor); dsC.setAttribute("fill-opacity", "0.9"); dsC.setAttribute("class", "inst-corte-encaixe"); g.appendChild(dsC);
      } else {
        ln = document.createElementNS(NS, "line");
        ln.setAttribute("x1", a.x); ln.setAttribute("y1", a.y); ln.setAttribute("x2", q.x); ln.setAttribute("y2", q.y);
        ln.setAttribute("stroke", cor); ln.setAttribute("stroke-width", "2"); ln.setAttribute("stroke-dasharray", "6 4"); ln.setAttribute("vector-effect", "non-scaling-stroke");
        g.appendChild(ln);
      }
      if (tvC && this._travaGuiaCorte) this._travaGuiaCorte(g, NS, a, q, tvC, c.vb);   /* a LINHA-GUIA colorida da trava (js/hidtrava.js) */
      var dx = r.p.x - ed.p1.x, dy = r.p.y - ed.p1.y, dz = r.p.z - ed.p1.z, L = Math.sqrt(dx * dx + dy * dy + dz * dz);
      var vb = c.vb || { w: 10 }, tx = document.createElementNS(NS, "text");
      tx.setAttribute("x", (a.x + q.x) / 2); tx.setAttribute("y", (a.y + q.y) / 2); tx.setAttribute("font-size", String(vb.w / 70)); tx.setAttribute("fill", cor);
      tx.setAttribute("paint-order", "stroke"); tx.setAttribute("stroke", "#fff"); tx.setAttribute("stroke-width", String(vb.w / 400));
      var rotT = this.rotuloTraco(ed.p1, r.p);
      tx.textContent = (tvC ? "trava " : "") + ({ vertical: "vertical", horizontal: "horizontal", inclinado: "45°", livre: "livre", ligar: "liga em " + (pkH ? pkH.rotulo : "") }[r.tipo] || r.tipo) + " · " + fmt(L, 2) + " m" + (rotT ? " · " + rotT.texto : "");
      /* AVISO DE CONFLITO AO VIVO (F6): a linha e o texto ficam vermelhos, o clique segue livre */
      var cfC = null; try { cfC = this.conflitoTraco(ed.p1, r.p, { comY: true }); } catch (eCf) { cfC = null; }
      if (cfC) { tx.textContent += " " + cfC.texto; tx.setAttribute("fill", "#c62828"); ln.setAttribute("stroke", "#c62828"); if (ln.tagName === "polygon") ln.setAttribute("fill", "#c62828"); ln.setAttribute("data-conflito", cfC.tipos.join(",")); g.setAttribute("data-conflito", cfC.tipos.join(",")); }
      g.appendChild(tx);
      /* SETA DA DESCIDA no corte: no meio da linha, apontando o ponto baixo (a jusante) */
      var sD = rotT && rotT.seta, sa = sD ? K.noDesenho(def, sD.de) : null, sb = sD ? K.noDesenho(def, sD.para) : null;
      if (sa && sb && Math.sqrt(Math.pow(sb.x - sa.x, 2) + Math.pow(sb.y - sa.y, 2)) > 1e-6) {
        var ang = Math.atan2(sb.y - sa.y, sb.x - sa.x) * 180 / Math.PI, hh = vb.w / 90, pg = document.createElementNS(NS, "polygon");
        pg.setAttribute("points", hh + ",0 " + (-hh) + "," + (hh * 0.6) + " " + (-hh) + "," + (-hh * 0.6)); pg.setAttribute("fill", "#b0413e"); pg.setAttribute("data-seta-descida", "1"); pg.setAttribute("data-ang", String(Math.round(ang)));
        pg.setAttribute("transform", "translate(" + ((a.x + q.x) / 2) + "," + ((a.y + q.y) / 2 + vb.w / 120) + ") rotate(" + ang + ")");
        g.appendChild(pg);
      }
      this._previaCorte = { id: id, tipo: r.tipo, comprimento: L, p: r.p };
      return true;
    },
    /* o realce da peça sob o cursor no corte (o tubo inteiro, a louça/caixa) e o ponto de partida/chegada */
    _hoverCorte: function (id, def, c, ctx, q) {
      var K = global.BimInstCon, I = BI(), NS = "http://www.w3.org/2000/svg", est = ctx.edit.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] };
      var pk = K.pickCorte(est, ctx.famAval, def, q, Object.assign(this._filtroSis(), { tol: this._tolCorte(id) }));
      if (pk && this.automatico() && I.SISTEMAS[pk.sistema]) pk.rotulo = I.SISTEMAS[pk.sistema].nome + " · " + pk.rotulo + (pk.alvo.dn ? " (DN " + pk.alvo.dn + ")" : "");
      var g = c.svg.querySelector("g.inst-corte-hover");
      if (!pk) { if (g && g.parentNode) g.parentNode.removeChild(g); this._hoverPk = null; this._indicadorPlano(id, null); return null; }
      if (!g) { g = document.createElementNS(NS, "g"); g.setAttribute("class", "inst-corte-hover"); g.setAttribute("pointer-events", "none"); }
      if (g.parentNode !== c.svg) c.svg.appendChild(g);
      while (g.firstChild) g.removeChild(g.firstChild);
      g.setAttribute("data-inst-hover", pk.alvo.tipo); g.setAttribute("data-rotulo", pk.rotulo); g.setAttribute("data-prof", String(pk.t));
      var vb = c.vb || { w: 10 }, cor = "#00b4d8";
      var tId = pk.alvo.trecho, tr = tId ? ((est.instalacoes || {}).trechos || []).filter(function (t) { return t.id === tId; })[0] : null;
      if (tr) {
        var a = K.noDesenho(def, tr.p1), b = K.noDesenho(def, tr.p2), ln = document.createElementNS(NS, "line");
        ln.setAttribute("x1", a.x); ln.setAttribute("y1", a.y); ln.setAttribute("x2", b.x); ln.setAttribute("y2", b.y);
        ln.setAttribute("stroke", cor); ln.setAttribute("stroke-width", "7"); ln.setAttribute("stroke-opacity", "0.45"); ln.setAttribute("stroke-linecap", "round"); ln.setAttribute("vector-effect", "non-scaling-stroke");
        g.appendChild(ln);
      }
      var m = K.noDesenho(def, pk.P), ci = document.createElementNS(NS, "circle");
      ci.setAttribute("cx", m.x); ci.setAttribute("cy", m.y); ci.setAttribute("r", String(vb.w / 180)); ci.setAttribute("fill", "#fff"); ci.setAttribute("stroke", cor); ci.setAttribute("stroke-width", "2.5"); ci.setAttribute("vector-effect", "non-scaling-stroke");
      g.appendChild(ci);
      this._hoverPk = pk; this._indicadorPlano(id, pk);
      return pk;
    },
    /* sobe/desce o TRAÇO EM CURSO (this._traco) em dy: { ok, ops (substituições), dy } | { ok:false, erro } — js/hidmao.js renivelar */
    _renivelarTraco: function (est, dy, base, S) {
      var tr0 = this._traco, H = global.HidMao; if (!tr0 || !tr0.flex || !H) return { ok: false, erro: "o traço começou num tubo ou numa caixa (a cota está presa nela)" };
      var trs = ((est.instalacoes || {}).trechos || []).filter(function (t) { return tr0.ids.indexOf(t.id) >= 0; });
      if (!trs.length && tr0.fixos.length) return { ok: false, erro: "o traço saiu do ponto sem descida embutida" };
      var r = H.renivelar(trs, dy, tr0.fixos, S && S.gravidade ? { piso: base, cobrimento: this.COBRIMENTO } : {});
      return r.erro ? { ok: false, erro: r.erro } : { ok: true, ops: r.ops, dy: dy };
    },
    pontoLigacao: function (alvo, c) {
      /* (C1) */
      /* o ponto de APARELHO sem DN próprio vai sem DN: o motor (js/hidligar.js) tira o DN do ramal de descarga do aparelho pela norma (13/11/2026) */
      var a = alvo || {}, base = { x: a.x, y: a.y, z: a.z, sistema: c.sistema, dn: a.dn > 0 ? a.dn : (a.tipo === "aparelho" ? 0 : c.dn) };
      if (a.tipo === "aparelho") { base.tipo = "conector"; base.famInst = a.famInst; base.parede = a.parede || null; return base; }
      if (a.tipo === "peca") { base.tipo = "peca"; base.id = a.id; base.y = a.hub ? r4(Math.min(a.hub.yTop - 0.03, Math.max(a.hub.yBot + 0.03, a.y - 0.06))) : a.y; return base; }   /* entrada lateral, logo abaixo da grelha */
      if (a.tipo === "vertical") { var t = this._trecho(a.trecho); base.tipo = "vertical"; base.trecho = a.trecho; if (t) { base.yBase = Math.min(t.p1.y, t.p2.y); base.yTopo = Math.max(t.p1.y, t.p2.y); } return base; }
      if (a.tipo === "meio" || a.tipo === "ponta") { base.tipo = a.tipo; base.trecho = a.trecho; return base; }
      return null;
    },
    /* C1 (13/11/2026): o PONTO de onde "Interligar a…" começa — a peça (caixa/ralo/caixa de inspeção, entrada pela captura) ou o ponto de ligação
       do aparelho (esgoto antes da água: é o que pede a regra do fluxo). null = não é peça nem aparelho com ponto de ligação. */
    pontoInterligar: function (est, famAval, id) {
      var I = BI(); if (!I || !est || id == null) return null; id = String(id).replace(/^edit:/, "");
      var k = arrL(est.instalacoes && est.instalacoes.pecas).filter(function (x) { return String(x.id) === id; })[0];
      if (k && I.PECAS[k.peca] && I.PECAS[k.peca].sistemas[0] !== "eletrica") return { tipo: "peca", id: k.id, peca: k.peca, x: k.x, y: k.y, z: k.z, hub: k.hub || null, sistema: k.sistema };
      var cs = []; try { cs = I.conectoresDoEstado(est, famAval).filter(function (c) { return String(c.famInst) === id && /^(esgoto|agua_fria|pluvial)$/.test(c.sistema); }); } catch (e) { cs = []; }
      cs.sort(function (a, b) { return (a.sistema === "esgoto" ? 0 : 1) - (b.sistema === "esgoto" ? 0 : 1); });
      var c = cs[0]; return c ? { tipo: "aparelho", famInst: c.famInst, x: c.x, y: c.y, z: c.z, dn: c.dn, parede: c.parede || null, sistema: c.sistema, nome: c.nome } : null;
    },
    interligarDe: function (id) {
      var ctx0 = this._ctx(); if (!ctx0) return false;
      var a = this.pontoInterligar(ctx0.edit && ctx0.edit.estado || ctx0.estado, ctx0.famAval || ctx0.avaliarFam, id); if (!a) { toast("Interligar: escolha uma peça (caixa, ralo) ou um aparelho com ponto de ligação.", "aviso"); return false; }
      if (!this.armar("tubo", { sistema: a.sistema })) return false;
      var ctx = this._ctx(); if (!ctx) return false;
      /* o ponto de partida fica guardado: o próximo clique (no destino) começa nele — o editor reabre o traço a cada clique de fora, então o
         início vai junto com o clique do destino */
      this._interligar = a;
      try { ctx.hint("Interligar a…: clique no destino (outro equipamento, caixa, ponta ou meio de um tubo). O fluxo e a inclinação saem sozinhos; Esc cancela."); } catch (eH) {}
      return true;
    },
    /* ⚠ "LIGAR NA CAIXA SIFONADA" (29/11/2026, hidro à mão F1): o esgoto do aparelho vai à caixa sifonada / ralo sifonado mais perto do pavimento
       (HidLigar.caixaMaisPerto) e abre a MESMA prévia do Ligar A → B (Tab troca de opção, Enter confirma, Esc cancela). A entrada e o DN da chegada
       saem da caixa (js/hidligar.js). Sem caixa no pavimento: avisa. */
    ligarNaCaixa: function (id) {
      var ctx0 = this._ctx(), L = global.HidLigar; if (!ctx0 || !L || !L.caixaMaisPerto) return false;
      var est0 = ctx0.edit && ctx0.edit.estado || ctx0.estado, fa0 = ctx0.famAval || ctx0.avaliarFam;
      var a = this.pontoInterligar(est0, fa0, id);
      if (!a || a.tipo !== "aparelho" || a.sistema !== "esgoto") { toast("Ligar na caixa sifonada: escolha um aparelho com saída de esgoto.", "aviso"); return false; }
      var r = L.caixaMaisPerto(est0, fa0, a);
      if (!r) { toast("Não há caixa sifonada neste pavimento: coloque uma (Hidrossanitário › Peça) e tente de novo.", "aviso"); return false; }
      if (!this.armar("tubo", { sistema: "esgoto" })) return false;
      var ctx = this._ctx(); if (!ctx) return false;
      var pk = r.pk; this._interligar = a;
      try { ctx.hint("Ligar na caixa sifonada: " + ((BI().PECAS || {})[pk.peca] || {}).nome + " " + pk.id + " (a " + fmt(r.dist, 2) + " m" + (r.mesmoAmbiente ? ", no mesmo ambiente" : "") + ")."); } catch (eH) {}
      this.clique(ctx, { x: pk.x, y: pk.y, z: pk.z }, { _encaixe: true, _alvo: { tipo: "peca", x: pk.x, y: pk.y, z: pk.z, id: pk.id, peca: pk.peca, hub: pk.hub || null, sistema: pk.sistema } });
      return true;
    },
    /* ------------------------------------------------ LINHA DE REFERÊNCIA (RP) — 29/11/2026, hidro à mão F3
     * Pedido do Rogério: "eu puxo a linha de referência primeiro, aí eu aperto na pia e na caixa sifonada, ele vai seguir a linha de referência, o
     * tracejado. Isso para tudo." Ferramenta "Linha de referência": cliques na planta (a mesma trava 90°/45° do tubo e o pontinho de encaixe), Enter ou
     * duplo clique termina, Esc cancela; UMA op (instRef) por linha. No Ligar A → B a linha que passa perto dos dois pontos vira a 1ª opção da prévia
     * (_opcaoLinhaRef). A cota da linha é a altura de trabalho do sistema escolhido (Propriedades). */
    cliqueLinhaRef: function (ctx, p, ev) {
      var c = this.cfg, ed = ctx.edit, base = ed.base || 0;
      if (!p) { ctx.hint("Não achei o ponto — clique no plano de trabalho ou no modelo."); return; }
      var livre = this.livre(ev), y = r6(base + this.alturaTrabalho(false)), q = { x: r4(p.x), z: r4(p.z) }, enc = null;
      if (ev && ev._corte && isFinite(Number(p.y))) y = r6(p.y);
      if (c.perfil) y = r6(base);   /* o caminho do perfil é só em planta: fica no piso do nível */
      if (!(ev && ev._corte) && global.HidSelecaoUI && global.HidSelecaoUI.encaixeDoClique) { try { enc = global.HidSelecaoUI.encaixeDoClique(c.sistema); } catch (eE) { enc = null; } }
      if (enc && enc.P) q = { x: r4(enc.P.x), z: r4(enc.P.z) };   /* o pontinho azul sob o cursor (a saída da pia, a caixa, a ponta de um tubo): a linha parte exatamente dele */
      if (!ed.p1) this._ref = null;   /* o traço foi solto de fora (Esc do editor): a linha em curso acabou */
      var ref = this._ref;
      if (!ref) {
        this._ref = { pts: [{ x: q.x, y: y, z: q.z }] };
        ctx.inicio({ x: q.x, y: y, z: q.z });
        if (c.perfil) { ctx.hint("Perfil longitudinal: clique os pontos do caminho (90° e 45°; Alt = ângulo livre). Enter ou duplo clique termina; Esc cancela."); return; }
        ctx.hint("Linha de referência: 1º ponto a " + fmt(y - base, 2) + " m do nível. Clique os pontos seguintes (90° e 45°; Alt = ângulo livre). Enter ou duplo clique termina; Esc cancela.");
        return;
      }
      var ult = ref.pts[ref.pts.length - 1];
      if (!enc && !livre) q = this.travar({ x: ult.x, z: ult.z }, q, c.angulo === "orto");
      if (Math.hypot(q.x - ult.x, q.z - ult.z) < 0.03) { this.fecharLinhaRef(ctx); return; }   // hid:ok 3 cm: o clique repetido no mesmo ponto (duplo clique) termina a linha
      ref.pts.push({ x: q.x, y: y, z: q.z });
      ctx.inicio({ x: q.x, y: y, z: q.z });
      this._previaRef();
      ctx.hint((c.perfil ? "Perfil longitudinal: " : "Linha de referência: ") + ref.pts.length + " pontos (" + fmt(this._compRef(ref.pts), 2) + " m). Clique o próximo; Enter ou duplo clique termina; Esc cancela.");
    },
    /* trocar o DN leva o caimento para o mínimo dele, se ainda era o mínimo do anterior */
    _mudarPerfil: function (id, valor) {
      var H = global.HidPerfil, p = this.cfg && this.cfg.perfil, v = Number(String(valor).replace(",", ".")); if (!p || !H || !isFinite(v) || v <= 0) return;
      if (p.ele) { if (id === "i:pf-dn") p.dn = v; else if (id === "i:pf-prof") p.prof = Math.min(v, 10); return; }   // hid:ok m: trava de digitação
      if (id === "i:pf-dn") { var era = p.decl === H.minimoDe(p.dn); p.dn = v; if (era) p.decl = H.minimoDe(v); }
      else if (id === "i:pf-decl") p.decl = Math.min(v, 45);   // hid:ok %: trava de digitação
      else if (id === "i:pf-prof") p.prof = Math.min(v, 10);   // hid:ok m: trava de digitação
    },
    _compRef: function (pts) { var s = 0; for (var i = 1; i < pts.length; i++) s += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); return s; },
    /* a prévia (fantasma azul no 3D) da linha em curso; sem 2 pontos não há o que mostrar */
    _previaRef: function () {
      var b = B(), ref = this._ref; if (!b || !b.editarPreviaInst) return;
      try { b.editarPreviaInst(ref && ref.pts.length >= 2 ? [{ op: "instRef", id: "rf-previa", pts: JSON.parse(JSON.stringify(ref.pts)) }] : null); } catch (e) {}
    },
    /* grava a linha: UMA op instRef (um Ctrl+Z desfaz). Menos de 2 pontos: avisa e segue. */
    fecharLinhaRef: function (ctx) {
      ctx = ctx || this._ctx(); var ref = this._ref; if (!ctx || !ref) return false;
      if (this.cfg && this.cfg.perfil) return this._fecharPerfil(ctx, ref);
      if (ref.pts.length < 2) { ctx.hint("Linha de referência: clique pelo menos mais um ponto (Esc cancela)."); return false; }
      var ed = ctx.edit, op = { op: "instRef", id: this._proxId("rf", ed.ops), pts: JSON.parse(JSON.stringify(ref.pts)) };
      this._ref = null; this._previaRef();
      ctx.op(op); ctx.fim(); this._refUltima = op.id; ctx.marcar();
      var t = "Linha de referência gravada (" + op.pts.length + " pontos, " + fmt(this._compRef(op.pts), 2) + " m). Agora, com a ferramenta Tubo, clique no aparelho e no destino: o traçado segue a linha (1ª opção da prévia). Ctrl+Z desfaz; Delete apaga a linha.";
      status(t); try { ctx.hint(t); } catch (eH) {}
      return true;
    },
    /* PERFIL LONGITUDINAL (28/12/2026): grava UMA op instRef com a ficha do perfil e diz o que achou no caminho. O desenho do projeto não muda. */
    _fecharPerfil: function (ctx, ref) {
      var H = global.HidPerfil, ed = ctx.edit, c = this.cfg; if (!H) return false;
      if (ref.pts.length < 2) { ctx.hint("Perfil longitudinal: clique pelo menos mais um ponto (Esc cancela)."); return false; }
      if (c.perfil.ele) return this._fecharPerfilEle(ctx, ref);
      var pf = { dn: c.perfil.dn, prof: c.perfil.prof, terreno: r6(ed.base || 0) }; if (typeof c.perfil.decl === "number") pf.decl = c.perfil.decl;
      var op = { op: "instRef", id: this._proxId("rf", ed.ops), nome: H.proximoNome(ed.estado), pts: JSON.parse(JSON.stringify(ref.pts)), perfil: pf };
      this._ref = null; this._previaRef(); ctx.op(op); ctx.fim(); ctx.marcar();
      var R = null, o = { id: op.id, nome: op.nome, pontos: op.pts }; for (var k in pf) o[k] = pf[k];
      try { R = H.montar(ed.estado, null, o); } catch (e) { R = null; }
      var t = H.resumo(R) + " Sai na folha \"PERFIL LONGITUDINAL - " + op.nome + "\" das pranchas. Ctrl+Z desfaz; Delete apaga a linha.";
      status(t); try { ctx.hint(t); } catch (eH) {} toast(H.resumo(R), R ? "ok" : "aviso");
      if (R && global.HidPranchasUI && global.HidPranchasUI.perfilNaFolha) setTimeout(function () { try { global.HidPranchasUI.perfilNaFolha(op.id); } catch (eF) { toast("A folha do perfil não abriu: " + (eF && eF.message || eF), "erro"); } }, 60);   // hid:ok ms: a linha aparece na planta antes da conta da folha
      return true;
    },
    /* o mesmo gesto do hidro, com a ficha ele = 1: uma op instRef, o resumo do que não atende e a vista do perfil na tela. O desenho do projeto não muda. */
    _fecharPerfilEle: function (ctx, ref) {
      var En = global.EleEnterrada, ed = ctx.edit, c = this.cfg; if (!En) return false;
      /* ⚠ sem cota de terreno na ficha: quem diz o solo é o modelo (térreo). Gravar o nível em que se riscou punha o solo no baldrame e a linha saía rasa */
      var pf = { ele: 1, dn: c.perfil.dn, prof: c.perfil.prof };
      var op = { op: "instRef", id: this._proxId("rf", ed.ops), nome: En.proximoNome(ed.estado), pts: JSON.parse(JSON.stringify(ref.pts)), perfil: pf };
      this._ref = null; this._previaRef(); ctx.op(op); ctx.fim(); ctx.marcar();
      var R = null, o = { id: op.id, nome: op.nome, pontos: op.pts }; for (var k in pf) o[k] = pf[k];
      var A = null; try { var b = B(); if (global.EleCircuitos) A = global.EleCircuitos.analisar({ estado: ed.estado, avaliarFam: b && b.familiaAvaliar ? function (f, t2, i) { return b.familiaAvaliar(f, t2, i); } : null }); } catch (eA) {}
      try { R = En.montar(ed.estado, o, { A: A }); } catch (e) { R = null; }
      var t = En.resumo(R) + " Sai na folha \"PERFIL LONGITUDINAL - " + op.nome + "\" das pranchas elétricas. Duplo clique na linha abre o perfil; Ctrl+Z desfaz; Delete apaga a linha.";
      status(t); try { ctx.hint(t); } catch (eH) {} toast(En.resumo(R), R && !(R.violacoes || []).length ? "ok" : "aviso");
      if (R && global.HidPerfilUI) setTimeout(function () { try { global.HidPerfilUI.abrir(op.id); } catch (eF) { toast("O perfil não abriu: " + (eF && eF.message || eF), "erro"); } }, 60);   // hid:ok ms: a linha aparece na planta antes da conta do desenho
      return true;
    },
    cancelarLinhaRef: function (ctx) {
      ctx = ctx || this._ctx(); if (!this._ref) return false;
      this._ref = null; this._previaRef();
      try { if (ctx) ctx.fim(); } catch (e) {}
      status(this.cfg && this.cfg.perfil ? "Perfil longitudinal cancelado." : "Linha de referência cancelada."); return true;
    },
    dicaLinhaRef: function () {
      var c = this.cfg, I = BI();
      if (c.perfil) return "Perfil longitudinal: clique os pontos do caminho na planta, por cima do tubo ou em lugar vazio. Enter ou duplo clique termina; Esc cancela.";
      return "Linha de referência (" + I.SISTEMAS[c.sistema].nome + ", a " + fmt(this.alturaTrabalho(false), 2) + " m do nível): clique os pontos da linha tracejada (90° e 45°). Enter ou duplo clique termina; Esc cancela. Depois, com a ferramenta Tubo, clique no aparelho e no destino: o tubo segue a linha.";
    },
    esquemaLinhaRef: function () {
      var c = this.cfg, I = BI(), self = this;
      var ro = function (id, rot, v, motivo) { return { id: id, rotulo: rot, leitura: true, valor: v, motivo: motivo }; };
      if (c.perfil && c.perfil.ele) return { icone: "regua", semEditarTipo: true, titulo: "Perfil elétrico",
        secoes: [{ nome: "Onde já existe eletroduto enterrado", params: [ro("i:pf-le", "O que sai", "o do projeto", "DN, cotas, caixas e circuitos vêm do modelo. A distância é medida no eixo do eletroduto, não no risco.")] },
          { nome: "Onde não há eletroduto (proposta)", params: [
            { id: "i:pf-dn", rotulo: "Diâmetro", tipo: "lista", valor: String(c.perfil.dn), opcoes: ["20", "25", "32"].map(function (d) { return { id: d, rotulo: "DN " + d }; }) },
            { id: "i:pf-prof", rotulo: "Profundidade", unidade: "m", tipo: "numero", passo: "0.05", valor: c.perfil.prof }] }],
        onMudar: function (id, valor) { self._mudarPerfil(id, valor); return self.esquemaFerramenta(); } };
      if (c.perfil) return { icone: "regua", semEditarTipo: true, titulo: "Perfil longitudinal",
        secoes: [{ nome: "Onde já existe tubo", params: [ro("i:pf-le", "O que sai", "o do projeto", "DN, caimento, cotas e profundidade das caixas vêm do modelo. A distância é medida no eixo do tubo, não no risco.")] },
          { nome: "Onde não há tubo (proposta)", params: [
            { id: "i:pf-dn", rotulo: "Diâmetro", tipo: "lista", valor: String(c.perfil.dn), opcoes: ["75", "100", "150", "200"].map(function (d) { return { id: d, rotulo: "DN " + d }; }) },
            { id: "i:pf-decl", rotulo: "Caimento", unidade: "%", tipo: "numero", passo: "0.1", valor: c.perfil.decl },
            { id: "i:pf-prof", rotulo: "Profundidade da 1ª caixa", unidade: "m", tipo: "numero", passo: "0.05", valor: c.perfil.prof }] }],
        onMudar: function (id, valor) { self._mudarPerfil(id, valor); return self.esquemaFerramenta(); } };
      return { icone: "eixo", semEditarTipo: true, titulo: "Linha de referência",
        secoes: [{ nome: "Linha", params: [
          { id: "i:sistema", rotulo: "Sistema (define a altura)", tipo: "lista", valor: c.sistema, opcoes: ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"].map(function (s) { return { id: s, rotulo: I.SISTEMAS[s].nome }; }) },
          { id: "i:cota", rotulo: "Cota da linha (do nível)", unidade: "m", tipo: "numero", passo: "0.05", valor: this.alturaTrabalho(false) },
          ro("i:rf-como", "Como usar", "puxe e ligue", "Desenhe a linha tracejada; depois, com o Tubo, clique no aparelho e no destino: o tubo segue a linha (a 1ª opção da prévia, Tab troca). Não entra em orçamento nem em lista de material.")] }],
        onMudar: function (id, valor) { self.mudarCfg(id, valor); return self.esquemaFerramenta(); } };
    },

    /* O ENSAIO DO TRAÇO À MÃO (29/11/2026, F3): repete os cliques do projetista — A (o ponto de partida, como o 1º clique real), os vértices da linha, B (o destino,
     * como o último clique real) — num editor de MENTIRA que acumula as ops sobre uma cópia do estado (a bancada tools/hid-bancada-mao.js faz o mesmo com o estado
     * de teste). Nada vai à tela nem ao projeto: o estado da ferramenta (cfg, traço em curso…) é guardado e devolvido. Devolve { ok, ops (lista plana, a que o
     * lote grava), comprimento, avisos } | { ok:false, erro }. Os vértices viram pontos soltos do traço: cada um chega por pernas de 90°/45° (se o vértice não está
     * alinhado com o ponto anterior, uma perna a 90° leva até ele), com a declividade do DN do aparelho desde a saída e o fim (entrada da caixa no DN dela, renivelar,
     * rebaixo) exatamente como no traço à mão. */
    _ensaiarTraco: function (ctx, ops0, base, alvoA, verts, alvoB) {
      var BE = global.BimEdit, I = BI(), self = this, c = this.cfg; if (!BE || !I || !c) return { ok: false, erro: "sem motor" };
      var guarda = {}, campos = ["_inicio", "_traco", "_baseTraco", "_sobe", "_dnOrigem", "_contDe", "_meioAgua", "_incHerdada", "_cantoMsg", "_ultimoSnap", "_ultimaSaida", "_interligar", "_ligacao", "_ensaio", "_tomadaVent", "_dnTomada"];
      campos.forEach(function (k) { guarda[k] = self[k]; });
      var cfgJson = JSON.stringify(c), temPP = Object.prototype.hasOwnProperty.call(this, "pintarProps"), ppAnt = this.pintarProps;
      var hints = [], ed = { p1: null, base: base, ops: ops0.slice(), estado: null }, res = { ok: false, erro: "não rodou" };
      /* DESEMPENHO (29/11/2026, F4): refazer o projeto INTEIRO (BimEdit.aplicar) a cada op simulada custava ~0,5 s numa obra de 1.900 ops (Casa 487). As ops novas
         do ensaio são todas de instalação: abre-se UMA vez o estado das instalações (replay só das ops de instalação de ops0) e cada op nova entra por
         BimInst.aplicarOp + fechar sobre uma cópia rasa do estado pronto — o mesmo caminho do BimEdit.aplicar, sem refazer paredes/famílias. Guarda: o replay só de
         instalações das ops COMPLETAS do editor tem que reproduzir exatamente o `instalacoes` do estado atual; se não (extensão que mexe nele, op fora do padrão),
         ou se uma op nova não é de instalação, volta ao caminho inteiro. `this._ensaioLento = true` força o caminho inteiro (o teste compara os dois). */
      var inc = null;
      function abrirInst(lista) { var st = I.novoEstado(); BE.achatar(lista).forEach(function (o) { if (o && o.op) I.aplicarOp(st, o); }); return st; }
      function ehDeInst(f, st) {
        if (I.ehOp && I.ehOp(f.op)) return true;
        return (f.op === "apagar" || f.op === "mover") && f.id != null && !!(st.trechos[f.id] || st.pecas[f.id] || (st.acessorios && st.acessorios[f.id]) || (st.referencias && st.referencias[f.id]));
      }
      if (!this._ensaioLento && I.novoEstado && ctx.edit && ctx.edit.estado && ctx.edit.estado.instalacoes && BE.achatar) {
        try {
          var cheio = I.fechar(abrirInst(ctx.edit.ops || []));
          if (JSON.stringify(cheio) === JSON.stringify(ctx.edit.estado.instalacoes)) inc = { inst: abrirInst(ops0), casca: ctx.edit.estado, lento: false, n: ops0.length };
        } catch (eInc) { inc = null; }
      }
      /* ⚠ o clique também EMPURRA ops direto em ed.ops (a descida embutida do aparelho: ed.ops.push(o0), depois pop + ctx.op do último) sem passar pelo ctx.op — por isso o
         refazer aplica TUDO o que entrou em ed.ops desde a última aplicação (inc.n), não só a op que chegou. Lista encolheu (pop de op já aplicada): caminho inteiro. */
      function refazer() {
        if (inc && !inc.lento) {
          if (inc.n > ed.ops.length) inc.lento = true;
          else {
            var plano = BE.achatar(ed.ops.slice(inc.n));
            for (var ip = 0; ip < plano.length; ip++) if (!plano[ip] || !ehDeInst(plano[ip], inc.inst)) { inc.lento = true; break; }
            if (!inc.lento) {
              plano.forEach(function (f) { I.aplicarOp(inc.inst, f); });
              inc.n = ed.ops.length;
              var es = {}; Object.keys(inc.casca).forEach(function (k) { es[k] = inc.casca[k]; });
              es.instalacoes = I.fechar(inc.inst); ed.estado = es; return;
            }
          }
        }
        ed.estado = BE.aplicar(ed.ops);
      }
      var ctx2 = { edit: ed, famAval: ctx.famAval, hint: function (t) { hints.push(String(t)); }, marcar: function () {},
        op: function (o) { ed.ops.push(o); refazer(); }, inicio: function (p) { ed.p1 = { x: p.x, y: p.y, z: p.z }; }, fim: function () { ed.p1 = null; } };
      function cp(o) { return JSON.parse(JSON.stringify(o)); }
      function perto(a, q) { return Math.hypot(a.x - q.x, a.z - q.z) <= 0.01; }   // hid:ok 1 cm: o ponto do traço tem que cair no vértice da linha
      try {
        this.pintarProps = function () {}; this._ensaio = true;
        this._interligar = null; this._ligacao = null; this._inicio = null; this._traco = null; this._baseTraco = null; this._sobe = false; this._contDe = null; this._meioAgua = null;
        refazer();
        var EV = function (al) { return { _forcar: true, _alvo: al, _ensaio: true }; };
        this.clique(ctx2, { x: alvoA.x, y: alvoA.y, z: alvoA.z }, EV(cp(alvoA)));
        if (!ed.p1) throw new Error("o ponto de partida não abriu o traço");
        var angLivre = c.angulo === "livre";
        for (var iv = 0; iv < verts.length; iv++) {
          var v = verts[iv], pa = { x: ed.p1.x, z: ed.p1.z }, dx = v.x - pa.x, dz = v.z - pa.z, Ld = Math.hypot(dx, dz), clicks = [v];
          if (Ld < 0.05) continue;   // hid:ok 5 cm: o vértice já é o ponto onde o traço está (o clique repetido não desenha)
          var passo = Math.PI / (c.angulo === "orto" ? 2 : 4), ang = Math.atan2(dz, dx), k = Math.round(ang / passo), lat = Ld * Math.abs(Math.sin(ang - k * passo));
          /* ⚠ varredura F4: o vértice a poucos cm de lado da direção travada (a linha desenhada à mão passa a 5 cm da boca) NÃO ganha perna de 90° — o traço segue reto, travado, e passa
             a até LAT_TOL do vértice (antes: perna de 5 cm entre dois joelhos, que a bolsa não comporta) */
          var latTol = 0.08, rente = lat > 0.002 && lat <= latTol && Ld > 3 * latTol;   // hid:ok 8 cm: desvio lateral que o traço travado absorve; só em vértice longe (mais que 24 cm)
          if (!angLivre && lat > 0.002 && !rente) {   // hid:ok 2 mm de desvio lateral: o vértice não está numa direção travada do ponto anterior
            var px = verts[iv + 1] || (alvoB ? { x: alvoB.x, z: alvoB.z } : v), alongX = Math.abs(px.x - v.x) >= Math.abs(px.z - v.z);
            var cA = { x: v.x, z: pa.z }, cB = { x: pa.x, z: v.z }, cs = alongX ? [cB, cA] : [cA, cB], ok = false;
            cs.forEach(function (cc) { if (!ok && Math.hypot(cc.x - pa.x, cc.z - pa.z) >= 0.05 && Math.hypot(cc.x - v.x, cc.z - v.z) >= 0.05) { clicks = [cc, v]; ok = true; } });   // hid:ok 5 cm: a perna curta demais não vira trecho
          }
          for (var ic = 0; ic < clicks.length; ic++) {
            var n0 = ed.ops.length, qy = ed.p1 ? ed.p1.y : 0;
            this.clique(ctx2, { x: clicks[ic].x, y: qy, z: clicks[ic].z }, EV(null));
            if (ed.ops.length === n0 || !ed.p1) throw new Error("o traço recusou o vértice " + (iv + 1) + (hints.length ? " (" + hints[hints.length - 1] + ")" : ""));
          }
          if (!perto(ed.p1, v) && !(rente && Math.hypot(ed.p1.x - v.x, ed.p1.z - v.z) <= latTol + 0.01)) throw new Error("o traço não passou pelo vértice " + (iv + 1));
        }
        var nB = ed.ops.length;
        this.clique(ctx2, { x: alvoB.x, y: alvoB.y, z: alvoB.z }, EV(cp(alvoB)));
        if (ed.p1 || ed.ops.length === nB) throw new Error("o traço não chegou ao destino" + (hints.length ? " (" + hints[hints.length - 1] + ")" : ""));
        res = { ok: true, novas: ed.ops.slice(ops0.length) };
      } catch (e) { res = { ok: false, erro: e && e.message ? e.message : String(e) }; }
      finally {
        self._ultimoEnsaio = { incremental: !!(inc && !inc.lento) };   /* diagnóstico (teste): o ensaio inteiro usou a aplicação incremental? */
        if (self._ensaioConferir && inc && !inc.lento) { try { var j1 = JSON.stringify(BE.aplicar(ed.ops).instalacoes), j2 = JSON.stringify(ed.estado.instalacoes); self._ultimoEnsaio.confere = j1 === j2; if (!self._ultimoEnsaio.confere && typeof process !== "undefined" && process.env.DBG) { for (var dq = 0; dq < j1.length; dq++) if (j1[dq] !== j2[dq]) { console.log("DIFFINC@" + dq + " " + j1.slice(Math.max(0, dq - 150), dq + 150) + " ||| " + j2.slice(Math.max(0, dq - 150), dq + 150)); break; } console.log(j1.length, j2.length); } } catch (eCf) { self._ultimoEnsaio.confere = false; } }   /* só no teste: o estado incremental == o replay inteiro */
        campos.forEach(function (k) { self[k] = guarda[k]; });
        if (temPP) this.pintarProps = ppAnt; else delete this.pintarProps;
        Object.keys(c).forEach(function (k) { delete c[k]; }); var cj = JSON.parse(cfgJson); Object.keys(cj).forEach(function (k) { c[k] = cj[k]; });
      }
      if (!res.ok) return res;
      var plano = [], porId = {};
      (function achata(l) { l.forEach(function (o) { if (o && o.op === "lote") achata(o.ops || []); else plano.push(o); }); })(res.novas);
      plano.forEach(function (o) { if (o.op === "trecho") porId[o.id] = o; });
      var comp = 0; Object.keys(porId).forEach(function (id) { comp += I.geometria(porId[id].p1, porId[id].p2).comprimento; });
      var avisos = [];
      hints.forEach(function (h) {
        h.split("⚠").slice(1).forEach(function (s) { var t = s.split(" — ligado em")[0].replace(/\s*\.\s*Clique o início.*$/, "").replace(/\s+$/, "").replace(/^\s+/, ""); if (t && avisos.indexOf(t) < 0) avisos.push(t); });
        var m = /\(não deu para renivelar o traço: ([^)]*)\)/.exec(h); if (m && avisos.indexOf("não deu para renivelar o traço: " + m[1]) < 0) avisos.push("não deu para renivelar o traço: " + m[1]);
      });
      return { ok: true, ops: plano, comprimento: comp, avisos: avisos };
    },
    /* A opção "Pela linha de referência" do Ligar A → B (F3). null = sem linha perto dos dois pontos, ou o ensaio não fechou (as outras opções seguem). */
    _opcaoLinhaRef: function (ctx, ini, alvoA, alvoB, A, Bp, base) {
      var H = global.HidLinhaRef, c = this.cfg; if (!H || !c || !alvoA || !alvoB) return null;
      var ed = ctx.edit, est = ed && ed.estado; if (!est || !est.instalacoes || !est.instalacoes.referencias || !est.instalacoes.referencias.length) return null;
      var refs = H.refsDoPavimento(est, base); if (!refs.length) return null;
      var esc = H.escolher(refs, { x: A.x, z: A.z }, { x: Bp.x, z: Bp.z }, { ultima: this._refUltima }); if (!esc) return null;
      var ops0 = (ed.ops || []).slice(0, (ed.ops || []).length - ini.nIni);
      var r = this._ensaiarTraco(ctx, ops0, base, alvoA, esc.verts, alvoB);
      if (!r.ok) { try { ctx.hint("Pela linha de referência: não deu (" + r.erro + "). Seguem as outras rotas."); } catch (eH) {} return null; }
      var n = esc.verts.length;
      return { nome: "Pela linha de referência (" + n + (n === 1 ? " vértice" : " vértices") + ")", ops: r.ops, comprimento: r.comprimento, avisos: r.avisos, refLinha: esc.ref.id, vertices: n };
    },
    _trecho: function (id) { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e && e.estado && e.estado.instalacoes ? e.estado.instalacoes.trechos.filter(function (t) { return t.id === id; })[0] : null; },
    tentarLigacao: function (ctx, ini, alvo, base) {
      if (this._ensaio) return false;   /* F3: o ensaio do traço pela linha de referência não abre a prévia do Ligar A → B */
      var r = this._opcoesLigacao(ctx, ini, alvo, base); if (!r) return false;
      if (!r.ok) { ctx.hint(r.erro); this._inicio = null; return false; }
      /* ⚠ A FOTO DO MODELO em que a prévia foi calculada (revisão cruzada do Codex, volta 2, 20/12/2026, item 1 — CRÍTICO): confirmarLigacao a
         confere ANTES de mexer no histórico. Sem ela, mover o tubo de destino com a prévia aberta e confirmar gravava o lote velho por cima (o R100
         movido de z 6,30 para 8,00 voltava a 6,30). tools/test-hid-ligar-revisao.js [1] */
      this._ligacao = { opcoes: r.opcoes, i: 0, nIni: ini.nIni, idsProv: ini.idsProv || [], provs: ini.provs || [], ctx: ctx, foto: this._modeloFoto(ctx.edit) };
      this._previaLigacao();
      return true;
    },
    /* AS OPÇÕES DO LIGAR A → B, sem abrir a prévia (19/12/2026: separado do tentarLigacao para o ÍMÃ do traço à mão — js/hidsugestao.js —
       calcular a MESMA rota até o destino provável e mostrá-la tracejada antes do clique). null = não é caso de Ligar A → B (segue ponto a
       ponto, calado); { ok:false, erro } = tentou e não fechou (o texto que a tela mostra); { ok:true, opcoes } = as opções na ordem do Tab. */
    _opcoesLigacao: function (ctx, ini, alvo, base, o5) {
      o5 = o5 || {};
      var L = global.HidLigar, c = this.cfg, I = BI(), b = B(); if (!L || !b || !b.editarPreviaInst || !b.editarLote) return null;
      var A = this.pontoLigacao(ini.alvo, c), Bp = this.pontoLigacao(alvo, c); if (!A || !Bp) return null;
      var alvoA0 = ini.alvo, alvoB0 = alvo;   /* os ALVOS de A e de B (a troca de montante/jusante abaixo troca também estes) */
      /* esgoto: A é o lado de MONTANTE — clicou primeiro no destino (tubo de queda, meio de tubo)? troca */
      if ((A.tipo === "vertical" || A.tipo === "meio") && (Bp.tipo === "conector" || Bp.tipo === "peca" || Bp.tipo === "ponta")) { var tx = A; A = Bp; Bp = tx; var ta1 = alvoA0; alvoA0 = alvoB0; alvoB0 = ta1; }
      /* C1: o fluxo pelas bocas — clicou na caixa/ralo e depois no aparelho? o aparelho é que DESCE até a caixa (nunca o contrário) */
      if (S0g(c) && A.tipo === "peca" && Bp.tipo === "conector") { var tx2 = A; A = Bp; Bp = tx2; var ta2 = alvoA0; alvoA0 = alvoB0; alvoB0 = ta2; }
      /* ⚠ A2 (revisão 13/11/2026): PONTA de tubo × caixa/aparelho — quem é montante sai da DECLIVIDADE do tubo. A ponta de CIMA (montante) recebe:
         clicada primeiro, ela virava A e a rota descia dela até a caixa — a ponta ficava ponto alto com dois tubos saindo e a saída da caixa
         não chegava ao ramal. A ponta de BAIXO (jusante) é que despeja: ponta de baixo → caixa. O esgoto sempre desce no sentido do fluxo. */
      if (S0g(c)) {
        var estF = ctx.edit && ctx.edit.estado;
        if (estF && A.tipo === "ponta" && (Bp.tipo === "peca" || Bp.tipo === "conector") && this._pontaDeCima(estF, A)) { var tx3 = A; A = Bp; Bp = tx3; var ta3 = alvoA0; alvoA0 = alvoB0; alvoB0 = ta3; }
        else if (estF && Bp.tipo === "ponta" && A.tipo === "peca" && this._pontaDeBaixo(estF, Bp)) { var tx4 = A; A = Bp; Bp = tx4; var ta4 = alvoA0; alvoA0 = alvoB0; alvoB0 = ta4; }
      }
      /* ⚠ O 1º CLIQUE NO MEIO DE UM TUBO já o dividiu (o traço à mão precisa do nó): a rota se faz no tubo INTEIRO, e a divisão sai junto na confirmação
         (ini.nIni conta as duas ops) — 26/11/2026 */
      var est = ctx.edit.estado;
      if (ini.tOrig && ini.idsDiv && est && est.instalacoes) {
        var e2 = {}; Object.keys(est).forEach(function (k) { e2[k] = est[k]; });
        var in2 = {}; Object.keys(est.instalacoes).forEach(function (k) { in2[k] = est.instalacoes[k]; });
        in2.trechos = (est.instalacoes.trechos || []).filter(function (t) { return ini.idsDiv.indexOf(t.id) < 0; }).concat([ini.tOrig]);
        e2.instalacoes = in2; est = e2;
        if (A.trecho && ini.idsDiv.indexOf(A.trecho) >= 0) A.trecho = ini.tOrig.id;
        if (Bp.trecho && ini.idsDiv.indexOf(Bp.trecho) >= 0) Bp.trecho = ini.tOrig.id;
      }
      /* ⚠ ÁGUA PELA PAREDE (26/11/2026, js/hidmao.js ligarParede): ponto de parede ↔ tubo (tê), ↔ coluna, ↔ outro ponto — a rota DIRETA, embutida,
         como se executa. O traçado automático procurava a faixa do ramal (1,20 m), que o próprio tubo clicado ocupa ("sem caminho livre"), e a volta
         ponto a ponto deixava toco + 2 cm + 2 cm + toco (cruzeta). O Ligar A → B do traçado fica como 2ª opção (Tab), quando fecha. */
      /* ⚠ LINHA DE REFERÊNCIA (RP, F3): há uma linha tracejada do pavimento a até 1,5 m dos dois pontos? O traço à mão é refeito (ensaio) passando pelos vértices dela:
         vira a 1ª opção da prévia. Falhou ou não há linha: as opções de sempre. */
      var refOpc = null;
      try { refOpc = this._opcaoLinhaRef(ctx, ini, alvoA0, alvoB0, A, Bp, base); } catch (eRef) { refOpc = null; }
      var direta = null;
      if (/^agua_/.test(String(c.sistema)) && global.HidMao) {
        var dnD = c.dn, Pc0 = A.tipo === "conector" ? A : (Bp.tipo === "conector" ? Bp : null);
        var dnAp0 = Pc0 ? global.HidMao.dnDoPonto(est, { tipo: "aparelho", famInst: Pc0.famInst, dn: Pc0.dn }, c.sistema) : null, M0d = I.MATERIAIS[c.material];
        if (dnAp0 && M0d && (M0d.dns || []).indexOf(dnAp0) >= 0) dnD = dnAp0;
        var selfD = this, cfgD = JSON.parse(JSON.stringify(c)); cfgD.dn = dnD;
        try {
          direta = global.HidMao.ligarParede(est, ctx.famAval, A, Bp, { sistema: c.sistema, material: c.material, dn: dnD, prefixo: "lm" + (Date.now() % 100000) + "-",
            opTrecho: function (a, b) { var cf = selfD.cfg; selfD.cfg = cfgD; var o9 = selfD._opTrecho(a, b, []); selfD.cfg = cf; return o9; } });
        } catch (eD) { direta = { ok: false, erro: eD.message }; }
      }
      /* ⚠ ÁGUA DE TUBO A TUBO NO ÍMÃ (23/12/2026, js/hidmao.js ligarTubos): só a sugestão tracejada. O clique de sempre (tubo a tubo) continua ponto a
         ponto, sem abrir a prévia. O mesmo tubo nas duas pontas não é ligação: segue calado, como antes. */
      var TB = { ponta: 1, meio: 1, vertical: 1 };
      if (o5.soPrimeira && !refOpc && global.HidMao && global.HidMao.ligarTubos && /^agua_/.test(String(c.sistema)) && TB[A.tipo] && TB[Bp.tipo] && String(A.trecho) !== String(Bp.trecho)) {
        var selfT = this, rT = null;
        try { rT = global.HidMao.ligarTubos(est, ctx.famAval, A, Bp, { sistema: c.sistema, material: c.material, dn: c.dn, prefixo: "lt" + (Date.now() % 100000) + "-", opTrecho: function (a, b) { return selfT._opTrecho(a, b, []); } }); } catch (eT) { rT = { ok: false, erro: eT.message }; }
        if (!rT.ok) return { ok: false, erro: rT.erro };
        if (L.medirOpcoes) L.medirOpcoes(est, [rT], []);
        return { ok: true, opcoes: [rT] };
      }
      if (A.tipo === "vertical" && !(direta && direta.ok) && !refOpc) return null;
      /* ÁGUA tubo a tubo (ponta/meio → ponta/meio/coluna): a ligação direta — corre na altura do 1º e sobe/desce no 2º —
         é o que se quer; o traçado automático levaria ao ramal da parede (1,20 m) */
      var tubo = { ponta: 1, meio: 1, vertical: 1 };
      /* ⚠ fria E quente (20/12/2026): com só a fria aqui, a quente tubo a tubo caía no HidLigar, que recusa a quente — o ímã da água quente
         mostraria "Sem caminho sugerido" em vez de seguir à mão em silêncio */
      if (/^agua_/.test(String(c.sistema)) && tubo[A.tipo] && tubo[Bp.tipo] && !refOpc) return null;
      var ops0 = (ctx.edit.ops || []).slice(0, (ctx.edit.ops || []).length - ini.nIni);
      var r = null;
      /* ⚠ O ÍMÃ SÓ DESENHA A 1ª OPÇÃO (o5.soPrimeira): com a linha de referência ou a rota direta pela parede já na mão, ela É a 1ª — o traçado
         automático inteiro (HidLigar → HidRota, a conta cara) não muda nada e travava o mouse parado na água (20/12/2026, ímã da água). */
      if (o5.soPrimeira && (refOpc || (direta && direta.ok))) r = { ok: false, erro: "" };
      else try { r = L.ligar(est, ctx.famAval, A, Bp, { piso: base, material: c.material /* a água quente sai no material escolhido na ferramenta (js/hidligar.js) */, opsModelo: ops0.filter(function (o) { return I.ehOp ? I.ehOp(o.op) : (o.op === "trecho" || o.op === "peca"); }), seq: String(Date.now() % 100000) + "-" }); } catch (e) { r = { ok: false, erro: e.message }; }
      if (direta && direta.ok) {
        var opD = { nome: direta.nome, ops: direta.ops, comprimento: direta.comprimento, avisos: direta.avisos || [] };
        r = r && r.ok ? (function () { r.opcoes = [opD].concat(r.opcoes); r.ladosSaida = null; r.entradasB = null; return r; })() : { ok: true, opcoes: [opD] };
      }
      if (refOpc) r = r && r.ok ? (function () { r.opcoes = [refOpc].concat(r.opcoes); r.ladosSaida = null; r.entradasB = null; return r; })() : { ok: true, opcoes: [refOpc] };   /* F3: a linha de referência é a 1ª opção; o Tab passa pelas de sempre */
      if (!r || !r.ok) return { ok: false, erro: "Ligar A → B: " + (r ? r.erro : "sem rota") + (direta && direta.erro ? " (pela parede: " + direta.erro + ")" : "") + ". Seguindo ponto a ponto." };
      /* QUAL BOCA (14/11/2026 — o Rogério: "quando eu clicar numa caixa sifonada, qualquer peça com mais de uma entrada ou saída, pedir de qual eu
         quero sair, de qual lado, qual entrada"). As alternativas entram como OPÇÕES da prévia: Tab passa por elas (saída virada para cada lado
         livre da caixa de origem; cada entrada livre da caixa de destino), Enter confirma. Cada opção diz no nome qual boca é. */
      var opcs = r.opcoes.slice(), self = this;
      function maisOpcoes(extra, rotulo) {
        var o2 = { piso: base, material: c.material, opsModelo: ops0.filter(function (o) { return I.ehOp ? I.ehOp(o.op) : (o.op === "trecho" || o.op === "peca"); }), seq: String(Date.now() % 100000) + "-" };
        Object.keys(extra).forEach(function (k) { o2[k] = extra[k]; });
        var r2 = null; try { r2 = L.ligar(est, ctx.famAval, A, Bp, o2); } catch (e2) { r2 = null; }
        if (r2 && r2.ok && r2.opcoes[0]) { var q = r2.opcoes[0]; q.nome = rotulo + " — " + q.nome; opcs.push(q); }
      }
      /* ⚠ A METRAGEM DE TODA OPÇÃO pela geometria final (revisão cruzada do Codex, volta 2, item 7): a direta pela parede, a linha de referência, as
         variantes de boca e as do HidLigar — um cálculo só (HidLigar.metragem), contra o modelo SEM as provisórias do 1º clique (elas saem na
         confirmação; o ensaio da linha de referência refaz a saída e pode repetir o id delas). O prolongamento de tubo existente vem à parte. */
      var exProv = []; (function ach(l) { (l || []).forEach(function (o) { if (o && o.op === "lote") ach(o.ops); else if (o && o.op === "trecho" && o.id != null) exProv.push(o.id); }); })(ini.provs || []);
      if (L.medirOpcoes) L.medirOpcoes(est, opcs, exProv);
      if (o5.soPrimeira) return { ok: true, opcoes: opcs.slice(0, 1) };   /* o ímã só desenha a 1ª: as variantes de boca (até 13 rotas) ficam para o Tab do Ligar A → B */
      if (r.ladosSaida && r.saidaRot != null) {
        if (opcs[0]) opcs[0].nome = "saída a " + Math.round(r.saidaRot * 180 / Math.PI) + "° — " + opcs[0].nome;
        r.ladosSaida.filter(function (q) { return Math.abs(q - r.saidaRot) > 0.01 && Math.abs(Math.abs(q - r.saidaRot) - 2 * Math.PI) > 0.01; }).slice(0, 7).forEach(function (q) { maisOpcoes({ saidaRot: q }, "saída a " + Math.round(q * 180 / Math.PI) + "°"); });
      }
      if (r.entradasB && r.entradasB.length > 1) {
        r.entradasB.slice(1, 7).forEach(function (idE) { maisOpcoes({ entradaId: idE }, "entrada " + String(idE).replace("entrada", "")); });
      }
      void self;
      return { ok: true, opcoes: opcs };
    },
    _previaLigacao: function () {
      var g = this._ligacao, b = B(); if (!g || !b) return;
      var o = g.opcoes[g.i];
      try { b.editarPreviaInst(o.ops); } catch (e) {}
      try { this._setasPrevia(o.ops); } catch (eS) {}
      var t = "Ligar A → B: opção " + (g.i + 1) + " de " + g.opcoes.length + " — " + o.nome + (this._cantoMsg || "") + ", " + fmt(o.comprimento, 2) + " m" + this._txtProlong(o) + (o.avisos.length ? " (" + o.avisos.length + " aviso(s): " + o.avisos.join("; ") + ")" : "") +
        ". Clique, Espaço ou Enter confirma" + (g.opcoes.length > 1 ? "; Tab troca de opção" : "") + "; Esc cancela.";
      if (o.refLinha != null) t = o.nome + ", " + fmt(o.comprimento, 2) + " m" + this._txtProlong(o) + (o.avisos.length ? " (" + o.avisos.length + " aviso(s): " + o.avisos.join("; ") + ")" : "") + " — Tab: outras rotas (" + (g.opcoes.length - 1) + "), Espaço ou Enter: confirma, Esc cancela.";   /* F3 */
      status(t); try { g.ctx.hint(t); } catch (eH) {}
    },
    /* o prolongamento de tubo existente, à parte do tubo novo (volta 2, item 7) */
    _txtProlong: function (o) { var p = o && o.comprimentoProlongamento; return p > 0.005 ? " de tubo novo + " + fmt(p, 2) + " m prolongando tubo existente" : ""; },   // hid:ok 5 mm: abaixo disso é arredondamento
    trocarLigacao: function () { var g = this._ligacao; if (!g) return false; g.i = (g.i + 1) % g.opcoes.length; this._previaLigacao(); return true; },
    cancelarLigacao: function () { var b = B(); this._ligacao = null; if (this._elSetas) { this._elSetas.innerHTML = ""; this._elSetas.style.display = "none"; } try { if (b && b.editarPreviaInst) b.editarPreviaInst(null); } catch (e) {} return true; },
    /* ------------------------------------------------ O ÍMÃ DO TRAÇO À MÃO (pedido do Rogério, 19/12/2026, js/hidsugestao.js)
     * "Quero linhas que vão mostrando traçados paramétricos inteligentes na hora que eu estiver criando traçados com tubos manualmente — no esgoto
     * ele fica me mostrando o melhor caminho com linhas tracejadas, sempre em 45°" + "vai ter tipo um ÍMÃ que vai identificar as possibilidades…
     * saindo da caixa sifonada para o tubo de 100 precisa sair a ventilação… tudo liso, sem travamento".
     * Com o Tubo de ESGOTO e um traço aberto: a cada movimento o HidSugestao escolhe o destino provável (o cursor perto dele o puxa — o ímã); a
     * ROTA até ele é a do Ligar A → B (_opcoesLigacao: HidLigar/HidRota, 45° em planta, declividade do DN, ventilação da caixa sifonada) e aparece
     * TRACEJADA na planta e no 3D. Enter aceita a rota inteira (um lote, um Ctrl+Z); clicar segue o desenho à mão como sempre.
     * ⚠ SEM TRAVAR: a rota (dezenas a centenas de ms) NUNCA roda no movimento. O movimento só escolhe o destino (O(peças + trechos)); a rota é
     * calculada quando o cursor PARA (SUG_ESPERA ms) e fica no cache por destino até o modelo mudar. Medido: sugestaoTempos(). */
    SUG_ESPERA: 90,   // hid:ok ms parado antes de calcular a rota (o cursor em movimento nunca dispara o HidRota)
    _sug: null, _sugCache: null, _sugTimer: 0,
    sugestaoTempos: function () { var T = this._sugT || { mover: [], calc: [] }; return { mover: T.mover.slice(), calc: T.calc.slice() }; },
    _sugMedir: function (k, ms) { var T = this._sugT || (this._sugT = { mover: [], calc: [] }); T[k].push(ms); if (T[k].length > 400) T[k].shift(); },   // hid:ok janela de 400 medidas
    _sugAgora: function () { return typeof performance !== "undefined" && performance.now ? performance.now() : Date.now(); },
    /* o ponto de PARTIDA do traço em curso: o alvo do 1º clique (o mesmo do Ligar A → B) ou, no meio do traço, a ponta do último trecho */
    _sugPartida: function (ctx) {
      var ed = ctx && ctx.edit, c = this.cfg, I = BI(); if (!ed || !ed.p1 || !c || !I) return null;
      var est = ed.estado || {}, ins = est.instalacoes || {};
      if (this._inicio && this._inicio.alvo) {
        var a0 = this._inicio.alvo;
        if (a0.tipo === "peca" && !a0.peca) { var k0 = (ins.pecas || []).filter(function (k) { return String(k.id) === String(a0.id); })[0]; if (k0) { a0 = JSON.parse(JSON.stringify(a0)); a0.peca = k0.peca; } }
        return { ini: this._inicio, A: a0 };
      }
      var p1 = ed.p1, hit = null, n = 0;
      (ins.trechos || []).forEach(function (t) { if (t.sistema !== c.sistema) return; ["p1", "p2"].forEach(function (k) { if (Math.abs(t[k].x - p1.x) + Math.abs(t[k].z - p1.z) + Math.abs(t[k].y - p1.y) <= 3 * I.TOL + 1e-6) { n++; hit = { t: t, k: k }; } }); });
      if (n !== 1) return null;   /* ponto solto (nenhum trecho ainda) ou nó já com conexão: sem partida clara, sem sugestão */
      var a = { tipo: "ponta", trecho: hit.t.id, x: hit.t[hit.k].x, y: hit.t[hit.k].y, z: hit.t[hit.k].z, dn: hit.t.dn };
      return { ini: { alvo: a, nIni: 0, idsProv: [], provs: [] }, A: a };
    },
    sugestaoMover: function (cursor) {
      var t0 = this._sugAgora(); try { return this._sugMover(cursor); } finally { this._sugMedir("mover", this._sugAgora() - t0); }
    },
    _sugMover: function (cursor) {
      this._sugCursor = cursor && isFinite(cursor.x) && isFinite(cursor.z) ? { x: cursor.x, z: cursor.z } : null;
      var HS = global.HidSugestao, c = this.cfg, ctx = this._ctx ? this._ctx() : null;
      /* esgoto (19/12) e ÁGUA FRIA/QUENTE (20/12/2026 — js/hidsugestao.js candidatosAgua) */
      var sisIma = c && (c.sistema === "esgoto" || (HS && HS.SIS_AGUA && HS.SIS_AGUA[c.sistema] === 1));
      if (!HS || !c || c.ferramenta !== "tubo" || !sisIma || this.sugestaoDesligada || this._ligacao || this._ensaio || !this._previaHidro() || !ctx || !ctx.edit || !ctx.edit.p1) { this.sugestaoLimpar(); return null; }
      var pa = this._sugPartida(ctx); if (!pa) { this.sugestaoLimpar(); return null; }
      var ed = ctx.edit, ver = this._sugVer(ed);
      if (!this._sugCache || this._sugCache.ver !== ver) this._sugCache = { ver: ver, rotas: {} };
      var excl = {}; ((this._traco && this._traco.ids) || []).forEach(function (id) { excl[id] = 1; });
      if (pa.A.trecho != null) excl[pa.A.trecho] = 1;
      ((pa.ini && pa.ini.idsDiv) || []).forEach(function (id) { excl[id] = 1; });
      var cur = cursor && isFinite(cursor.x) && isFinite(cursor.z) ? { x: cursor.x, z: cursor.z } : null;
      /* ÁGUA: os pontos das louças (avaliar família custa) — uma vez por versão do modelo, junto do cache das rotas; o movimento só lê a lista */
      var conAg = null;
      if (c.sistema !== "esgoto") {
        if (!this._sugCache.conectores) { var Ic = BI(), lc = []; try { lc = Ic && Ic.conectoresDoEstado ? Ic.conectoresDoEstado(ed.estado, ctx.famAval || ctx.avaliarFam) : []; } catch (eC) { lc = []; } this._sugCache.conectores = lc || []; }
        conAg = this._sugCache.conectores;
      }
      var cands = HS.candidatos(ed.estado, pa.A, { sistema: c.sistema, dn: c.dn, excluir: excl, cursor: cur, conectores: conAg, cache: this._sugCache });
      var esc = HS.escolher(cands, pa.A, cur); if (!esc) { this.sugestaoLimpar(); return null; }
      var ch = HS.chave(pa.A, esc.alvo), sg = this._sug;
      if (sg && sg.chave === ch && sg.ver === ver) return sg;
      var pr = this._sugCache.rotas[ch];
      if (pr && this._modeloMudou(ed, pr.foto)) { pr = null; this._sugCache = { ver: ver, rotas: {} }; }   /* a rota do cache foi feita sobre outro modelo (a chave coincidiu): recalcula — só na troca de destino, O(ops) */
      this._sug = { chave: ch, ver: ver, ini: pa.ini, A: pa.A, alvo: esc.alvo, rot: esc.rot, P: esc.P, opcao: pr ? pr.opcao : null, segs: pr ? pr.segs : [], erro: pr ? pr.erro : null, foto: pr ? pr.foto : null, pendente: !pr };
      if (!pr) this._sugAgendar(); else this._sugAvisar();
      this._sugRedesenhar();
      return this._sug;
    },
    _sugAgendar: function () {
      var self = this; if (this._sugTimer) { try { clearTimeout(this._sugTimer); } catch (e) {} this._sugTimer = 0; }
      if (this.SUG_SINCRONO || typeof setTimeout !== "function") { this.sugestaoCalcular(); return; }
      this._sugTimer = setTimeout(function () { self._sugTimer = 0; self.sugestaoCalcular(); }, this.SUG_ESPERA);
    },
    /* a ROTA da sugestão em curso (a parte cara): o Ligar A → B só com a 1ª opção; vai ao cache do destino */
    sugestaoCalcular: function () {
      var s = this._sug, HS = global.HidSugestao, ctx = this._ctx ? this._ctx() : null; if (!s || !s.pendente || !HS || !ctx || !ctx.edit) return s;
      var t0 = this._sugAgora(), ed = ctx.edit, base = this._baseTraco ? this._baseTraco.cota : (ed.base || 0), r = null, foto = this._modeloFoto(ed);   /* a foto do modelo SOBRE o qual a rota é calculada (volta 2, item 2) */
      var quieto = {}; Object.keys(ctx).forEach(function (k) { quieto[k] = ctx[k]; }); quieto.hint = function () {};
      try { r = this._opcoesLigacao(quieto, s.ini, s.alvo, base, { soPrimeira: true }); } catch (e) { r = { ok: false, erro: e && e.message ? e.message : String(e) }; }
      if (this._sug !== s) return this._sug;   /* o traço mudou durante a conta (clique): esta rota não vale mais */
      var pr = r && r.ok && r.opcoes && r.opcoes[0] ? { opcao: r.opcoes[0], segs: HS.segmentos(r.opcoes[0].ops), erro: null, foto: foto } : { opcao: null, segs: [], erro: r ? String(r.erro || "") : "não é caso de ligação automática", foto: foto };
      if (this._sugCache && this._sugCache.ver === s.ver) this._sugCache.rotas[s.chave] = pr;
      s.opcao = pr.opcao; s.segs = pr.segs; s.erro = pr.erro; s.foto = pr.foto; s.pendente = false;
      this._sugMedir("calc", this._sugAgora() - t0);
      this._sugAvisar(); this._sugRedesenhar();
      return s;
    },
    _sugAvisar: function () {
      var s = this._sug; if (!s || s.pendente || this._sugAvisado === s.chave) return; this._sugAvisado = s.chave;
      var temVent = (s.segs || []).some(function (q) { return q.sistema === "ventilacao"; });
      var t = s.opcao ? "Sugestão até " + s.rot + ": " + s.opcao.nome + ", " + fmt(s.opcao.comprimento, 2) + " m" + this._txtProlong(s.opcao) + " (tracejado)" + (temVent ? " — com a VENTILAÇÃO da caixa sifonada" + (s.opcao.comprimentoVentilacao > 0 ? " (+ " + fmt(s.opcao.comprimentoVentilacao, 2) + " m)" : "") + " (subida tracejada em verde)" : "") +
        ". Espaço ou Enter aceita o caminho inteiro; clique para seguir à mão; leve o cursor a outro destino para trocar."
        : "Sem caminho sugerido até " + s.rot + ": " + String(s.erro || "").replace(/^Ligar A → B: /, "").replace(/\. Seguindo ponto a ponto\.$/, "") + ". Siga à mão.";
      status(t);
    },
    sugestaoSegs: function () { var s = this._sug; return s && !s.pendente && s.opcao ? s.segs : []; },
    sugestao: function () { return this._sug; },
    sugestaoLimpar: function () {
      if (this._sugTimer) { try { clearTimeout(this._sugTimer); } catch (e) {} this._sugTimer = 0; }
      if (!this._sug) return; this._sug = null; this._sugAvisado = null; this._sugRedesenhar();
    },
    /* a tela redesenha a sugestão: a planta (js/bimplantamodelar.js) e o 3D (js/bim.js sugestaoInst) — ganchos opcionais (Node não tem) */
    _sugRedesenhar: function () {
      var segs = this.sugestaoSegs(), b = B();
      try { if (b && b.sugestaoInst) b.sugestaoInst(segs.length ? segs : null); } catch (e) {}
      try { if (global.BimPlantaModelar && global.BimPlantaModelar.redesenharSugestao) global.BimPlantaModelar.redesenharSugestao(); } catch (e2) {}
    },
    /* Enter: a rota sugerida inteira vira o traço (o MESMO confirmar do Ligar A → B: a saída embutida do 1º clique sai, a rota traz a dela; um lote) */
    /* a CHAVE DO CACHE das rotas do ímã: a revisão do editor (js/bim.js editRevAvancar: avança em toda mudança do histórico) + a contagem; editor sem
       contador (a bancada antiga): a contagem + o id da última. ⚠ Só o cache usa isto — quem decide se grava é a FOTO (_modeloMudou), que confere
       cada op pela referência (volta 2, item 2: a contagem + o último id passava com uma op trocada por outra de mesmo id). */
    _sugVer: function (ed) { var ops = (ed && ed.ops) || []; if (ed && typeof ed.rev === "number") return "r" + ed.rev + "|" + ops.length; return ops.length + "|" + (ops.length ? String(ops[ops.length - 1] && ops[ops.length - 1].id) : ""); },
    sugestaoAceitar: function () {
      var s = this._sug, HS = global.HidSugestao, ctx = this._ctx ? this._ctx() : null;
      this._sugMotivo = null;
      if (!s || s.pendente || !s.opcao || !HS || !ctx || !ctx.edit || !ctx.edit.p1) return false;
      var pa = this._sugPartida(ctx); if (!pa || HS.chave(pa.A, s.alvo) !== s.chave) return false;   /* o traço andou depois da conta: não aplica rota velha */
      /* ⚠ O MODELO MUDOU depois da conta (revisão cruzada do Codex, 20/12/2026, item 1 — CRÍTICO): outra edição entrou por cima (o editor, outra
         ferramenta, o Ctrl+Z). A rota foi calculada sobre o modelo de antes e o Enter a gravava assim mesmo — e o pop() pela contagem do 1º clique
         apagava o tubo acrescentado. Recusa com o motivo e apaga o tracejado velho; o próximo movimento recalcula. tools/test-hid-sugestao.js [7] */
      if (this._modeloMudou(ctx.edit, s.foto)) {
        this._sugMotivo = "O modelo mudou depois que a sugestão foi calculada: ela não foi aplicada. Mova o cursor para recalcular a rota.";
        this._sugCache = null;   /* o cache desta revisão pode ter rota velha (editor sem contador): o próximo movimento recalcula */
        this.sugestaoLimpar(); status(this._sugMotivo); try { ctx.hint(this._sugMotivo); } catch (eH) {}
        return false;
      }
      /* a foto da CONTA (não a de agora) segue para a confirmação: ela confere de novo antes de tocar no histórico */
      this._ligacao = { opcoes: [s.opcao], i: 0, nIni: (s.ini && s.ini.nIni) || 0, idsProv: (s.ini && s.ini.idsProv) || [], provs: (s.ini && s.ini.provs) || [], ctx: ctx, foto: s.foto };
      this.sugestaoLimpar();
      var ok = this.confirmarLigacao();
      if (!ok) this._sugMotivo = this._ligMotivo || "O editor recusou a ligação.";
      return ok;
    },
    /* ⚠ AS OPS PROVISÓRIAS DO 1º CLIQUE, PELA IDENTIDADE (revisão cruzada do Codex, 20/12/2026, item 1; volta 2, item 2). Elas são as ÚLTIMAS da
       lista e são os MESMOS OBJETOS guardados no clique (provs); qualquer outra coisa no fim da lista → null, nada sai. Antes era o pop() pela
       contagem e depois a conferência pelo id — e o id se repete: desfeita a última provisória, o editor aceitava outra op com o mesmo id ("t2",
       outra cota) e a confirmação apagava a op NOVA. tools/test-hid-ligar-revisao.js [2] */
    _tirarProvisorias: function (ed, g) {
      var n = g.nIni || 0, pv = g.provs || [], ops = (ed && ed.ops) || []; if (!n) return [];
      if (pv.length !== n || ops.length < n) return null;
      for (var i = 0; i < n; i++) { if (ops[ops.length - n + i] !== pv[i]) return null; }
      return ops.splice(ops.length - n, n);
    },
    /* A FOTO DO MODELO (revisão cruzada do Codex, volta 2, 20/12/2026): a revisão do editor (quando ele a tem) e a LISTA das ops pela referência de
       cada objeto. Qualquer op que entrou, saiu ou foi trocada (mesmo com o mesmo id) muda a foto. */
    _modeloFoto: function (ed) { var ops = (ed && ed.ops) || []; return { rev: ed && typeof ed.rev === "number" ? ed.rev : null, ops: ops.slice() }; },
    _modeloMudou: function (ed, foto) {
      if (!foto || !foto.ops) return true;   /* sem foto não há como saber: trata como mudado (nunca grava às cegas) */
      var ops = (ed && ed.ops) || [], rev = ed && typeof ed.rev === "number" ? ed.rev : null;
      if (rev !== foto.rev || ops.length !== foto.ops.length) return true;
      for (var i = 0; i < ops.length; i++) if (ops[i] !== foto.ops[i]) return true;
      return false;
    },
    /* TODAS as ops do lote se aplicam? (volta 2, item 3) O saneamento não pode cortar nenhuma (a de dentro do lote que ele descarta sumiria calada) e o
       BimEdit.aplicar da lista com o lote não pode ter op inválida a mais que a lista sem ele (o tubo de 3 mm: normTrecho recusa e o modelo o ignora).
       → { ok } | { ok:false, erro } com a op culpada. Sem o BimEdit não há como conferir: recusa (nunca grava às cegas). */
    _validarLote: function (ed, lote) {
      var BE = global.BimEdit; if (!BE || !BE.sanear || !BE.aplicar) return { ok: false, erro: "não foi possível conferir as operações (editor não carregado)" };
      function plano(l) { var out = []; (function ach(x) { (x || []).forEach(function (o) { if (o && o.op === "lote") ach(o.ops); else out.push(o); }); })(l); return out; }
      var san = BE.sanear([lote])[0], n0 = plano(lote.ops).length, n1 = san ? plano(san.ops).length : 0;
      if (!san || n1 !== n0) {
        var vale = san ? plano(san.ops) : [], fora = plano(lote.ops).filter(function (o) { return vale.indexOf(o) < 0 && !vale.some(function (v) { return v && o && v.id === o.id && v.op === o.op; }); })[0];
        return { ok: false, erro: (n0 - n1) + " de " + n0 + " operações inválidas" + (fora ? " (a 1ª: " + fora.op + " " + fora.id + ")" : "") };
      }
      var base = (ed.ops || []).slice(), i0 = BE.aplicar(base).invalidas || 0;
      if ((BE.aplicar(base.concat([san])).invalidas || 0) === i0) return { ok: true };
      /* quem não entrou: aplica uma a uma sobre a base (só no caso de erro; o caminho bom custa dois aplicar) */
      var ac = base.slice(), inv = i0, culpada = null;
      plano(san.ops).some(function (o) { ac.push(o); var k = BE.aplicar(ac).invalidas || 0; if (k > inv) { culpada = o; return true; } inv = k; return false; });
      return { ok: false, erro: "uma operação do lote não se aplica ao modelo" + (culpada ? " (" + culpada.op + " " + culpada.id + ")" : "") };
    },
    /* devolve a lista de ops a EXATAMENTE `antes` (os mesmos objetos, no mesmo array que o editor usa), avança a revisão e refaz a cena */
    _restaurarHistorico: function (ed, antes, b) {
      var ops = ed.ops || [], igual = ops.length === antes.length && ops.every(function (o, i) { return o === antes[i]; });
      if (igual) return;
      if (Array.isArray(ed.ops)) { ed.ops.length = 0; Array.prototype.push.apply(ed.ops, antes); } else ed.ops = antes.slice();
      if (typeof ed.rev === "number") ed.rev++;
      try { if (b && b.editarReconstruir) b.editarReconstruir(); } catch (eR) { try { if (global.console) console.error("Ligar A → B: a cena não foi refeita depois de restaurar o histórico", eR); } catch (eC) {} }
    },
    confirmarLigacao: function () {
      var g = this._ligacao, b = B(); if (!g || !b) return false;
      var o = g.opcoes[g.i], ctx = g.ctx, ed = ctx.edit;
      this.cancelarLigacao(); this._ligMotivo = null;
      /* ⚠ O MODELO MUDOU DEPOIS DA PRÉVIA (item 1 da volta 2): recusa antes de tocar no histórico — clique e Enter passam por aqui */
      if (this._modeloMudou(ed, g.foto)) {
        var tF = "Ligar A → B não aplicado: o modelo mudou depois que a prévia foi calculada — nada foi gravado. Refaça a ligação.";
        this._ligMotivo = tF; status(tF); try { ctx.hint(tF); } catch (eHF) {}
        ctx.fim(); this._inicio = null; this._sobe = false; this._interligar = null; this._planoCota(); this.pintarProps();
        return false;
      }
      /* a saída embutida que o 1º clique já criou sai: a rota traz a dela (um lote só, um Ctrl+Z) — pela IDENTIDADE, e só se o lote entrar */
      /* ⚠ TUDO OU NADA (revisão cruzada do Codex, volta 2, 20/12/2026, item 3 — ALTO; o histórico é o projeto do cliente): `antes` é a lista
         INTEIRA de agora (provisórias incluídas). O lote é conferido ANTES de o histórico mudar — toda op tem de se aplicar (um tubo de 3 mm
         entrava no histórico e sumia do modelo: gravado pela metade). Se o editor recusar ou LANÇAR depois de inserir o lote (a reconstrução da
         cena quebrou), a lista volta a ser exatamente `antes` e a cena é refeita: nunca sucesso parcial. tools/test-hid-ligar-revisao.js [3] */
      var antes = (ed.ops || []).slice();
      var tiradas = this._tirarProvisorias(ed, g);
      if (!tiradas) {
        var tM = "Ligar A → B não aplicado: o modelo mudou depois do 1º clique (outra edição entrou por cima) — nada foi apagado. Refaça o traço.";
        this._ligMotivo = tM; status(tM); try { ctx.hint(tM); } catch (eH0) {}
        return false;
      }
      var lote = { op: "lote", id: "hid-ligar-" + Date.now(), origem: "hidligar", ops: JSON.parse(JSON.stringify(o.ops)) };
      var val = this._validarLote(ed, lote), ok = false, falha = null;
      if (!val.ok) falha = "Ligar A → B não aplicado: " + val.erro + " — nada foi gravado.";
      else {
        try { ok = !!b.editarLote(lote); if (!ok) falha = "O editor recusou a ligação — nada foi gravado."; }
        catch (eL) { ok = false; falha = "Ligar A → B falhou ao gravar (" + (eL && eL.message ? eL.message : String(eL)) + "): o modelo voltou a como estava — nada foi gravado."; }
      }
      if (!ok) this._restaurarHistorico(ed, antes, b);
      ctx.fim(); this._inicio = null; this._sobe = false; this._interligar = null; this._planoCota();
      var t = ok ? "Ligado: " + o.nome + " (" + fmt(o.comprimento, 2) + " m" + this._txtProlong(o) + ", " + o.ops.length + " operações — um Ctrl+Z desfaz)" + (o.avisos.length ? ". " + o.avisos.join("; ") : ".") : falha;
      if (!ok) this._ligMotivo = falha;
      status(t); try { ctx.hint(t); } catch (eH) {}
      this.pintarProps();
      return ok;
    },
    _teclaLigacao: function (ev) {
      /* ESC COM O FOCO NUM CAMPO (09/11/2026): escolher o DN/material nas Propriedades deixa o foco na lista, e o Esc era engolido
         pelos ouvintes do editor ("estou digitando": só o campo do 3D era solto) — a ferramenta nunca saía. Com uma ferramenta de
         instalações armada, o 1º Esc solta o campo; o seguinte sai da ferramenta como sempre. */
      /* ⚠ A1: Esc cancela o "Interligar a…" armado (o ponto de partida guardado), mesmo com a ferramenta ainda armada */
      if (ev.key === "Escape" && BimInstUI._interligar && !(ev.target && /^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName || ""))) { BimInstUI._interligar = null; try { status("Interligar cancelado."); } catch (eS) {} }
      if (ev.key === "Escape" && ev.target && /^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName || "") && BimInstUI.armada && BimInstUI.armada()) { try { ev.target.blur(); } catch (eB) {} return; }
      /* F3: a linha de referência em curso — Enter grava, Esc cancela (o campo de digitação da distância é do editor) */
      if (!BimInstUI._ligacao && BimInstUI._ref && BimInstUI.cfg && BimInstUI.cfg.ferramenta === "linha-ref" && !(ev.target && /^(INPUT|SELECT|TEXTAREA)$/.test(ev.target.tagName || ""))) {
        if (ev.key === "Enter") { ev.preventDefault(); ev.stopPropagation(); BimInstUI.fecharLinhaRef(); return; }
        if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); BimInstUI.cancelarLinhaRef(); return; }
      }
      /* O ÍMÃ (19/12/2026): com a sugestão tracejada pronta e o foco fora de campo de texto, Enter aceita o caminho inteiro.
         ⚠ (revisão cruzada, 20/12/2026, item 6) "fora de campo" = o evento E o foco fora de QUALQUER campo de digitação (vazio também;
         contenteditable também) e nenhum diálogo aberto — HidSugestao.enterLivre. Antes, Enter num campo vazio gravava a rota.
         Recusado com motivo (o modelo mudou): o Enter é consumido, o motivo fica na barra. */
      var HSk = global.HidSugestao;
      /* ESPAÇO = ACEITAR O TRACEJADO (pedido do Rogério, 23/12/2026): na sugestão do ímã e na prévia do Ligar A → B. Não espera a pausa do mouse: rota ainda
         na fila é calculada na hora. A tecla presa (repeat) não aceita a sugestão seguinte sem querer. Sem tracejado, o Espaço segue para quem já o usa (girar). */
      var esp = (ev.key === " " || ev.code === "Space") && !ev.ctrlKey && !ev.altKey && !ev.metaKey && !ev.shiftKey;
      /* a curva de transposição que acabou de entrar é a dona do Espaço até o mouse sair do lugar atrás de um tracejado */
      var tpE = BimInstUI._transp, mE = BimInstUI._sugCursor;
      if (esp && tpE && !BimInstUI._ligacao && !(BimInstUI._sug && mE && Math.abs(mE.x - tpE.fim.x) + Math.abs(mE.z - tpE.fim.z) > 0.30) && HSk && HSk.enterLivre && HSk.enterLivre(ev, typeof document !== "undefined" ? document : (global.document || null), true)) {   // hid:ok 30 cm: o mouse foi para outro lugar
        if (ev.repeat || BimInstUI.girarTransposicao(tpE)) { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); else ev.stopPropagation(); return; }
        BimInstUI._transp = null;
      }
      if (ev.key === "Escape") BimInstUI._transp = null;
      if (esp && (BimInstUI._sug || BimInstUI._ligacao)) {
        if (!HSk || !HSk.enterLivre || !HSk.enterLivre(ev, typeof document !== "undefined" ? document : (global.document || null), true)) return;
        ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); else ev.stopPropagation();
        if (ev.repeat) return;
        if (BimInstUI._ligacao) { BimInstUI.confirmarLigacao(); return; }
        if (BimInstUI._sug.pendente) { if (BimInstUI._sugTimer) { try { clearTimeout(BimInstUI._sugTimer); } catch (eT) {} BimInstUI._sugTimer = 0; } BimInstUI.sugestaoCalcular(); }
        if (!BimInstUI.sugestaoAceitar() && !BimInstUI._sugMotivo && BimInstUI._sug) { BimInstUI._sugAvisado = null; BimInstUI._sugAvisar(); }   /* sem caminho: a barra diz por quê */
        return;
      }
      if (!BimInstUI._ligacao && ev.key === "Enter" && BimInstUI._sug && BimInstUI._sug.opcao && !ev.ctrlKey && !ev.altKey && HSk && HSk.enterLivre && HSk.enterLivre(ev, typeof document !== "undefined" ? document : (global.document || null))) {
        if (BimInstUI.sugestaoAceitar() || BimInstUI._sugMotivo) { ev.preventDefault(); ev.stopPropagation(); return; }
      }
      if (!BimInstUI._ligacao) { if (ev.key === "Tab" && BimInstUI.trocarPlanoCorte && BimInstUI.trocarPlanoCorte()) { ev.preventDefault(); ev.stopPropagation(); } return; }
      if (ev.key === "Tab") { ev.preventDefault(); ev.stopPropagation(); BimInstUI.trocarLigacao(); }
      else if (ev.key === "Enter") { ev.preventDefault(); ev.stopPropagation(); BimInstUI.confirmarLigacao(); }
      else if (ev.key === "Escape") BimInstUI.cancelarLigacao();
    },
    /* ------------------------------------------------ QUALIDADE VISUAL 2 (17/10/2026)
     * O traço à mão anda como num projeto de verdade: a 90° e 45° (o eixo travado), nunca na diagonal
     * qualquer — a não ser com Alt ou "Ângulo livre" escolhido em Propriedades. O clique num ponto de
     * aparelho, numa ponta ou no meio de um tubo vira um CAMINHO ortogonal até ele (o esgoto com dois
     * desvios de 45° em vez do joelho de 90° no horizontal), e o ponto de parede é atingido por dentro
     * da parede. Antes a reta ia do último ponto direto ao alvo, atravessando o piso na diagonal e
     * passando por cima da louça (print do Rogério, 17/10/2026). */
    EMBUTIR: 0.05,   /* eixo do tubo embutido atrás da face da parede (m) — o mesmo do traçado automático */
    /* a inclinação do traço pelo DN: a MAIOR entre a regra do modelador e a tabela de declividade mínima do
       esgoto (HidNormas es.declividade_minima, a mesma do traçado automático) — o traço nunca nasce com aviso */
    inclinacaoDn: function (sis, dn) {
      var I = BI(), i = I.inclinacaoMinima(sis, dn), N = global.HidNormas;
      if (sis === "esgoto" && N && N.tabela) {
        try {
          var t = N.tabela("es.declividade_minima"), l = t && t.linhas ? t.linhas.filter(function (x) { return x.dn_max === "*" || Number(x.dn_max) >= dn; })
            .sort(function (a, b) { return (a.dn_max === "*" ? Infinity : Number(a.dn_max)) - (b.dn_max === "*" ? Infinity : Number(b.dn_max)); })[0] : null;
          if (l && isFinite(Number(l.declividade_pct))) i = Math.max(i, Number(l.declividade_pct));
        } catch (e) {}
      }
      return i;
    },
    previaPonto: function (p1, p, ev) { var c = this.cfg; if (!c || !this._previaHidro() || c.ferramenta === "peca" || this.livre(ev)) return null; return this.travar(p1, p, c.angulo === "orto"); },
    /* a ponta clicada é a de CIMA do trecho dela (o lado de montante)? Começar ali é desenhar para montante */
    _pontaDeCima: function (estado, alvo) {
      var t = ((estado.instalacoes || {}).trechos || []).filter(function (x) { return x.id === alvo.trecho; })[0]; if (!t) return false;
      var outra = Math.abs(t.p1.x - alvo.x) < 1e-6 && Math.abs(t.p1.z - alvo.z) < 1e-6 && Math.abs(t.p1.y - alvo.y) < 1e-6 ? t.p2 : t.p1;
      return outra.y < alvo.y - 1e-6;
    },
    /* A2: a ponta clicada é a de BAIXO do trecho (o lado de jusante, por onde ele despeja)? */
    _pontaDeBaixo: function (estado, alvo) {
      var t = ((estado.instalacoes || {}).trechos || []).filter(function (x) { return x.id === alvo.trecho; })[0]; if (!t) return false;
      var outra = Math.abs(t.p1.x - alvo.x) < 1e-6 && Math.abs(t.p1.z - alvo.z) < 1e-6 && Math.abs(t.p1.y - alvo.y) < 1e-6 ? t.p2 : t.p1;
      return outra.y > alvo.y + 1e-6;
    },
    livre: function (ev) { var c = this.cfg; return !!((c && c.angulo === "livre") || (ev && ev.altKey)); },
    /* ALINHAMENTO COM LINHA-GUIA (25/12/2026, js/hidguias.js). UMA função para a prévia (planta, 3D, corte) e para o clique: o que a guia mostra é o ponto que
       nasce. O encaixe é por proximidade EM PIXELS (10 px na vista ativa) e Alt segurado suspende. */
    tolGuia: function (p, y) {
      var K = global.BimInstCon, pr = K && K._projetor ? K._projetor() : null; if (!pr || !p) return 0;   /* sem tela (teste de motor) não há o que alinhar */
      var o = { x: p.x, y: isFinite(y) ? y : 0, z: p.z }, a = pr(o); if (!a) return 0;
      var m = 0; [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (v) { var b = pr({ x: o.x + v[0], y: o.y + v[1], z: o.z + v[2] }); if (b) m = Math.max(m, Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2))); });
      return m > 1 ? Math.min(0.6, 10 / m) : 0;   // hid:ok 10 px; teto de 60 cm no zoom muito longe
    },
    _refsGuias: function (ctx) {
      var H = global.HidGuias, I = BI(); if (!H || !ctx || !ctx.edit) return null;
      var est = ctx.edit.estado || { instalacoes: {}, familias: [] }, n = 0; try { n = B().editarOps().length; } catch (e) {}
      var c = this._refs; if (c && c.n === n && c.est === est) return c.r;
      var cs = []; try { cs = I.conectoresDoEstado(est, ctx.famAval); } catch (e2) { cs = []; }
      var r = H.referencias(est, { conectores: cs });
      this._refs = { n: n, est: est, r: r }; return r;
    },
    _guiaViva: function () { var self = this; return function () { var c = self.cfg, x = self._ctx(); return !!(c && c.ferramenta === "tubo" && x && x.edit && x.edit.sub === "inst"); }; },
    /* o ponto do traço em planta: p1 = o anterior (null no 1º clique), p = o do cursor já travado em ângulo. → { p:{x,z}, guias } | null */
    alinharPonto: function (p1, p, ev, o) {
      var H = global.HidGuias, c = this.cfg; if (!H || !c || c.ferramenta !== "tubo" || !p) return null;
      var r = null;
      if (!H.suspenso(ev) && this._previaHidro()) {
        var ctx = this._ctx(), refs = this._refsGuias(ctx), y = p1 && isFinite(p1.y) ? p1.y : (isFinite(p.y) ? p.y : 0), de = null, dir = null;
        if (p1) {   /* traço travado num ângulo (múltiplo de 15°): a guia anda SOBRE a direção, nunca a entorta */
          var dx = p.x - p1.x, dz = p.z - p1.z, L = Math.sqrt(dx * dx + dz * dz), g = Math.atan2(dz, dx) * 180 / Math.PI;
          if (L > 0.02 && Math.abs(g - Math.round(g / 15) * 15) < 0.05) { de = p1; dir = { x: dx / L, z: dz / L }; }   // hid:ok 0,05°: ponto que veio de uma trava
        }
        r = refs ? H.encaixar({ x: p.x, z: p.z }, refs, { tol: this.tolGuia(p, y), de: de, dir: dir }) : null;
        if (o && o.desenhar) { if (r) H.desenhar(r.guias, y, this._guiaViva()); else H.limpar(); }
      } else if (o && o.desenhar) H.limpar();
      return r;
    },
    /* o mesmo no CORTE: subindo/descendo alinha a ALTURA (boca, outro tubo); na horizontal, a posição (coluna, boca) sem sair da cota */
    alinharCorte: function (p1, r, ev, o) {
      var H = global.HidGuias, c = this.cfg; if (!H || !c || c.ferramenta !== "tubo" || !p1 || !r || !r.p) return r;
      var g = null, out = r;
      if (!H.suspenso(ev) && !(ev && ev._trava) && this._previaHidro()) {
        var ctx = this._ctx(), refs = this._refsGuias(ctx), tol = this.tolGuia(r.p, r.p.y);
        if (refs && tol > 0 && r.tipo === "vertical") {
          var q = H.cota(r.p.y, refs, tol);
          if (q && Math.abs(q.y - p1.y) > 0.02) { out = { tipo: r.tipo, p: { x: r.p.x, y: q.y, z: r.p.z } }; g = [{ a: q.anc, b: { x: r.p.x, y: q.y, z: r.p.z }, tipo: "cota", rotulo: q.rotulo }]; }
        } else if (refs && tol > 0 && r.tipo === "horizontal") {
          var dx = r.p.x - p1.x, dz = r.p.z - p1.z, L = Math.sqrt(dx * dx + dz * dz);
          var e = L > 0.02 ? H.encaixar(r.p, refs, { tol: tol, de: p1, dir: { x: dx / L, z: dz / L } }) : null;
          if (e) { out = { tipo: r.tipo, p: { x: e.p.x, y: r.p.y, z: e.p.z } }; g = e.guias; }
        }
      }
      if (o && o.desenhar) { if (g) H.desenhar(g, out.p.y, this._guiaViva()); else H.limpar(); }
      return out;
    },
    /* direção travada (planta): o múltiplo de 45° (ou de 90°) mais perto, PROJETANDO o cursor nela */
    travar: function (p1, p, so90) {
      var dx = p.x - p1.x, dz = p.z - p1.z, d = Math.sqrt(dx * dx + dz * dz); if (!(d > 1e-9)) return { x: p.x, z: p.z };
      var passo = Math.PI / (so90 ? 2 : 4), a = Math.round(Math.atan2(dz, dx) / passo) * passo, ux = Math.cos(a), uz = Math.sin(a), L = Math.max(0, dx * ux + dz * uz);
      return { x: r4(p1.x + ux * L), z: r4(p1.z + uz * L) };
    },
    /* o ponto na PLANTA onde o traço chega ao alvo: o ponto de parede, por dentro da parede */
    chegada: function (alvo) {
      /* o eixo embutido nunca deixa o tubo grosso para fora da face: no mínimo o raio + 1 cm */
      var c = this.cfg, e = Math.max(this.EMBUTIR, (c && c.dn ? c.dn : 0) / 2000 + 0.01);   /* 1 cm de reboco sobre o tubo */
      if (alvo.tipo === "aparelho" && alvo.parede) { e += Math.max(0, num(alvo.parede.d, 0)); return { x: r4(alvo.x + alvo.parede.x * e), z: r4(alvo.z + alvo.parede.z * e) }; }   /* da face da parede */
      return { x: alvo.x, z: alvo.z };
    },
    /* os pontos da PLANTA do último ponto até o clique/alvo: travado (90°/45°) e, até um alvo fora do eixo,
       um caminho em L no sistema da parede do aparelho (ou do mundo); com gravidade o canto vira 45° */
    /* null = o 1º trecho p1 → q não corre dentro de tubo nenhum que sai de p1; {x,z} = o outro eixo (livre); false = não há saída */
    _fugirSobreposicao: function (est, p1, q, p, sistema) {
      var I = BI(), TOLs = (I && I.TOL) || 0.02;
      var dirs = (((est || {}).instalacoes || {}).trechos || []).filter(function (t) { return t.sistema === sistema; }).map(function (t) {
        var naP1 = Math.abs(t.p1.x - p1.x) + Math.abs(t.p1.z - p1.z) <= TOLs && Math.abs(t.p1.y - p1.y) <= TOLs, naP2 = Math.abs(t.p2.x - p1.x) + Math.abs(t.p2.z - p1.z) <= TOLs && Math.abs(t.p2.y - p1.y) <= TOLs;
        if (!naP1 && !naP2) return null;
        var o = naP1 ? t.p2 : t.p1, dx = o.x - p1.x, dz = o.z - p1.z, L = Math.sqrt(dx * dx + dz * dz);
        return L > 1e-6 && Math.abs(o.y - p1.y) < L ? { x: dx / L, z: dz / L } : null;   /* só tubo deitado: o vertical não é atravessado por um traço em planta */
      }).filter(Boolean);
      function corre(c) { var dx = c.x - p1.x, dz = c.z - p1.z, L = Math.sqrt(dx * dx + dz * dz); if (!(L > 0.005)) return true; return dirs.some(function (d) { return (dx * d.x + dz * d.z) / L > 0.999; }); }
      if (!dirs.length || !corre(q)) return null;
      var alts = [{ x: r4(p1.x), z: r4(p.z) }, { x: r4(p.x), z: r4(p1.z) }].filter(function (c) { return !corre(c); });
      if (!alts.length) return false;
      alts.sort(function (a, b) { return (Math.abs(b.x - p1.x) + Math.abs(b.z - p1.z)) - (Math.abs(a.x - p1.x) + Math.abs(a.z - p1.z)); });
      return alts[0];
    },
    caminhoPlanta: function (p1, p, alvo, o) {
      o = o || {};
      if (!alvo) return [o.livre ? { x: r4(p.x), z: r4(p.z) } : this.travar(p1, p, o.so90)];
      var b = this.chegada(alvo);
      if (o.livre) return [b];
      /* junção no MEIO de um tubo com gravidade: chega a 45° no sentido do escoamento */
      if (alvo.tipo === "meio" && o.gravidade && o.estado) { var j = this.juncao45(o.estado, alvo, p1); if (j) b = j; }
      var u = { x: 1, z: 0 }, v = { x: 0, z: 1 };
      if (alvo.tipo === "aparelho" && alvo.parede) { v = { x: alvo.parede.x, z: alvo.parede.z }; u = { x: -v.z, z: v.x }; }
      var dx = b.x - p1.x, dz = b.z - p1.z, du = dx * u.x + dz * u.z, dv = dx * v.x + dz * v.z, EPSP = 0.005, au = Math.abs(du), avv = Math.abs(dv);
      if (au < EPSP || avv < EPSP || Math.abs(au - avv) < EPSP) return [b];
      var su = du > 0 ? 1 : -1, sv = dv > 0 ? 1 : -1, k;
      if (o.gravidade && !o.so90) {
        /* reto no eixo mais longo e a diferença a 45° — nenhum joelho de 90° no horizontal (NBR 8160) */
        if (au > avv) { k = au - avv; return [{ x: r4(p1.x + u.x * su * k), z: r4(p1.z + u.z * su * k) }, b]; }
        k = avv - au; return [{ x: r4(p1.x + v.x * sv * k), z: r4(p1.z + v.z * sv * k) }, b];
      }
      /* água (ou só 90°): no ponto de PAREDE, primeiro até a linha da parede (v) e depois AO LONGO dela (u) —
         o ramal entra na parede e corre embutido, nunca cruza o ambiente na frente da louça; sem parede,
         o eixo mais longo primeiro */
      if (alvo.tipo === "aparelho" && alvo.parede) return [{ x: r4(p1.x + v.x * dv), z: r4(p1.z + v.z * dv) }, b];
      if (au >= avv) return [{ x: r4(p1.x + u.x * du), z: r4(p1.z + u.z * du) }, b];
      return [{ x: r4(p1.x + v.x * dv), z: r4(p1.z + v.z * dv) }, b];
    },
    /* o ponto da junção a 45° num tubo com gravidade: a jusante do pé da perpendicular, à mesma distância */
    juncao45: function (estado, alvo, p1) {
      var t = ((estado.instalacoes || {}).trechos || []).filter(function (x) { return x.id === alvo.trecho; })[0]; if (!t) return null;
      var a = t.p1.y >= t.p2.y ? t.p1 : t.p2, b = a === t.p1 ? t.p2 : t.p1, ax = b.x - a.x, az = b.z - a.z, L = Math.sqrt(ax * ax + az * az); if (!(L > 1e-6)) return null;
      var wx = ax / L, wz = az / L, s = (p1.x - a.x) * wx + (p1.z - a.z) * wz, h = Math.abs(-(p1.x - a.x) * wz + (p1.z - a.z) * wx), sj = s + h;
      if (!(h > 0.005) || sj < 0.05 || sj > L - 0.05) return null;
      return { x: r4(a.x + wx * sj), z: r4(a.z + wz * sj) };
    },
    /* a perna do traço no aparelho, a partir da cota y (no ponto da planta onde o traço chegou):
       ponto de PAREDE → vertical embutida até a altura do ponto e o toco perpendicular até ele; ponto
       de piso (saída da bacia) → vertical até ele. `sair` = o caminho do aparelho para a cota (início). */
    pernaAparelho: function (alvo, y, sair) {
      var I = BI(), c = this.cfg, S = I.SISTEMAS[c.sistema], out = [], b = this.chegada(alvo);
      if (alvo.parede) {
        /* esgoto: o toco desce com a inclinação (a saída do aparelho fica acima do eixo embutido) */
        var Lt = Math.sqrt((b.x - alvo.x) * (b.x - alvo.x) + (b.z - alvo.z) * (b.z - alvo.z));   /* o comprimento real do toco */
        var yE = S.gravidade ? Math.floor((alvo.y - num(c.inclinacao, 0) / 100 * Lt) * 1e6 - 1e-6) / 1e6 : alvo.y;
        /* ⚠ diferença de cota MENOR que o nó do biminst (2 cm): uma vertical tão curta funde os dois joelhos num
           nó só (virava "cruzeta") e o toco inclinado sai torto no espaço (água a 0,60 m no ponto a 0,58 m).
           Então o toco fica RETO na cota do traço — a ponta cai a menos de 2 cm do ponto, que o biminst liga. */
        if (Math.abs(yE - y) <= I.TOL) {
          if (sair) out.push({ x: b.x, y: r6(alvo.y), z: b.z });
          else out.push({ x: r4(alvo.x), y: r6(y), z: r4(alvo.z) });
          return out;
        }
        if (sair) { out.push({ x: b.x, y: yE, z: b.z }); out.push({ x: b.x, y: r6(y), z: b.z }); }
        else { out.push({ x: b.x, y: yE, z: b.z }); out.push({ x: r4(alvo.x), y: r4(alvo.y), z: r4(alvo.z) }); }
        return out;
      }
      if (sair) return Math.abs(alvo.y - y) > I.TOL ? [{ x: r4(alvo.x), y: r6(y), z: r4(alvo.z) }] : [];
      return Math.abs(alvo.y - y) > I.TOL ? [{ x: r4(alvo.x), y: r4(alvo.y), z: r4(alvo.z) }] : [];
    },
    _rotAlvo: function (a) {
      if (a.tipo === "vertical") return "tubo vertical " + a.trecho + " (na cota de trabalho)";
      if (a.tipo === "aparelho") return "\"" + a.nome + "\"";
      if (a.tipo === "peca") return ((BI().PECAS[a.peca] || {}).nome || "peça").toLowerCase() + (a.boca ? " (boca " + a.boca + (a.dn ? " DN " + a.dn : "") + ")" : "");
      if (a.tipo === "meio") return "meio do trecho " + a.trecho + " (tê)";
      if (a.tipo === "tomada") return a.modo === "topo" ? "topo do tubo de queda " + a.trecho + " (ventilação primária)" : "esgoto " + a.trecho + " (tomada da ventilação: a junção nasce nele)";
      return "ponta do trecho " + a.trecho;
    },
    _opTrecho: function (p1, p2, ops) {
      var c = this.cfg, o = { op: "trecho", id: this._proxId("t", ops), sistema: c.sistema, material: c.material, p1: { x: r4(p1.x), y: r6(p1.y), z: r4(p1.z) }, p2: { x: r4(p2.x), y: r6(p2.y), z: r4(p2.z) } };
      if (c.material === "duto_chapa") { o.larg = c.larg; o.alt = c.alt; o.bitola = c.bitola; o.iso = c.iso; }
      else if (BI().MATERIAIS[c.material] && BI().MATERIAIS[c.material].secao === "retangular") { o.larg = c.larg; o.alt = c.alt; }   /* P12: eletrocalha */
      else o.dn = c.dn;
      if (c.material === "ppr") o.pn = c.pn;
      if (c.material === "cobre") { o.classe = c.classe; o.iso = c.iso; }
      if (c.aplicacao) o.aplicacao = c.aplicacao;
      /* a ponta da ventilação que sai do esgoto (a tomada do 1º clique): "continua" nela — sem a marca a rede não liga sistemas diferentes */
      var tv = this._tomadaVent;
      /* ⚠ (revisão Codex) só o 1º trecho do traço: com uma subida de 4 cm o trecho seguinte ainda caía na tolerância e saía marcado também.
         ⚠ (volta 2) a marca só se gasta quando o trecho marcado ENTROU no modelo (está nas ops): a subida recusada (cota 3 mm acima) gastava a
         marca e a subida certa, logo depois, saía sem tomada e sem emenda */
      var tvGasta = tv && tv.idMarcado != null && (ops || []).some(function (q) { return q && q.id === tv.idMarcado; });
      if (tv && !tvGasta && c.sistema === "ventilacao" && Math.sqrt((p1.x - tv.x) * (p1.x - tv.x) + (p1.y - tv.y) * (p1.y - tv.y) + (p1.z - tv.z) * (p1.z - tv.z)) <= BI().TOL + 1e-6) {
        o.continua = "p1"; if (tv.trecho != null) o.tomada = String(tv.trecho); tv.idMarcado = o.id;
      }
      return o;
    },
    /* o que faz dois pedaços em linha serem O MESMO tubo: guardado ao armar a continuação e comparado no clique seguinte */
    _cfgTubo: function (c, S) { return [c.sistema, c.material, c.dn, c.classe, c.pn, c.iso, S && S.gravidade ? c.inclinacao : ""].join("|"); },
    /* trecho VERTICAL a partir do ponto atual (subir +, descer −) */
    vertical: function (dh) {
      var ctx = this._ctx(), c = this.cfg, I = BI(); if (!ctx || !c || !I) return false;
      var ed = ctx.edit; dh = num(dh, 0);
      if (!ed.p1) { ctx.hint("Clique primeiro o ponto de onde o trecho vertical sai."); return false; }
      if (!(Math.abs(dh) > 0.01)) { ctx.hint("Informe quanto subir (+) ou descer (−), em metros."); return false; }
      var p1 = { x: ed.p1.x, y: ed.p1.y, z: ed.p1.z }, p2 = { x: p1.x, y: r4(p1.y + dh), z: p1.z };
      var oV = this._opTrecho(p1, p2, ed.ops), cV = this._contDe, tV = cV && ed.estado ? ((ed.estado.instalacoes || {}).trechos || []).filter(function (t) { return String(t.id) === String(cV.id); })[0] : null, eV = null;
      /* subir/descer a partir da ponta de um tubo em pé: o MESMO tubo cresce (sem luva) */
      if (tV && tV.sistema === oV.sistema && cV.cfg === this._cfgTubo(c, I.SISTEMAS[c.sistema]) && global.HidCanto && global.HidEditar) {
        var qV = cV.naP1 ? tV.p1 : tV.p2, fV = cV.naP1 ? tV.p2 : tV.p1, nV = Math.abs(qV.x - p1.x) + Math.abs(qV.y - p1.y) + Math.abs(qV.z - p1.z) <= 3 * I.TOL + 1e-6 ? global.HidCanto.noEixo(fV, qV, p2) : null;
        if (nV && !nV.encurta) eV = global.HidEditar._int.opCompleta(tV, cV.naP1 ? nV.P : tV.p1, cV.naP1 ? tV.p2 : nV.P);
      }
      if (eV) oV = eV;
      ctx.op(oV);
      this._contDe = eV ? cV : { id: oV.id, longe: p1, perto: p2, naP1: false, i: null, cfg: this._cfgTubo(c, I.SISTEMAS[c.sistema]) };
      if (this._traco) this._traco.ids.push(oV.id);   /* a vertical faz parte do traço (o renivelar a move junto) */
      ctx.inicio(p2);
      ctx.hint("Trecho vertical de " + fmt(Math.abs(dh), 2) + " m (" + (dh > 0 ? "subindo" : "descendo") + "). Continua do topo — clique o próximo ponto, ou Esc.");
      ctx.marcar(); this.pintarProps();
      return true;
    },

    /* ------------------------------------------------ PROPRIEDADES da ferramenta */
    esquemaFerramenta: function () {
      var c = this.cfg, I = BI(); if (!c || !I) return null;
      if (c.ferramenta === "acessorio") return this.esquemaAcessorio();   /* P12 */
      if (c.ferramenta === "conexao-manual") return this.esquemaConexaoManual();   /* frente 3 */
      if (c.ferramenta === "linha-ref") return this.esquemaLinhaRef();   /* F3 */
      var self = this, S = I.SISTEMAS[c.sistema], M = I.MATERIAIS[c.material];
      var grupos = c.ferramenta === "eletroduto" ? ["eletrica", "ar", "bandeja"] : (c.ferramenta === "eletrocalha" ? ["bandeja"] : (c.ferramenta === "peca" ? null : ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"]));   /* P12: eletrocalha */
      var ro = function (id, rot, v, motivo) { return { id: id, rotulo: rot, leitura: true, valor: v, motivo: motivo }; };
      var secoes = [];
      if (c.ferramenta === "peca") {
        var P = I.PECAS[c.peca];
        var pecasLista = Object.keys(I.PECAS).filter(function (k) { return (I.PECAS[k].sistemas[0] === "eletrica") === (c.sistema === "eletrica"); });
        var ps = [
          { id: "i:peca", rotulo: "Peça", tipo: "lista", valor: c.peca, opcoes: pecasLista.map(function (k) { return { id: k, rotulo: I.PECAS[k].nome }; }) },
          { id: "i:sistema", rotulo: "Sistema", tipo: "lista", valor: P.sistemas.indexOf(c.sistema) >= 0 ? c.sistema : P.sistemas[0], opcoes: P.sistemas.map(function (s) { return { id: s, rotulo: I.SISTEMAS[s].nome }; }) }
        ];
        if (P.dns.length > 1) ps.push({ id: "i:pecaDn", rotulo: "Tamanho (mm)", tipo: "lista", valor: c.pecaDn || P.dn, opcoes: P.dns.map(function (d) { return { id: d, rotulo: d.replace(/x/g, " × ") }; }) });
        if (P.materiais) ps.push({ id: "i:pecaMat", rotulo: "Material", tipo: "lista", valor: c.pecaMat, opcoes: P.materiais.map(function (m) { return { id: m, rotulo: m === "pvc" ? "PVC" : "Metálica" }; }) });
        if (P.sistemas[0] === "eletrica" && c.peca !== "caixa_octogonal") ps.push({ id: "i:alturaPiso", rotulo: "Altura do piso", unidade: "m", tipo: "numero", passo: "0.05", valor: c.alturaPiso },
          ro("i:faixa", "Faixa SINAPI", { baixa: "baixa (0,30 m)", media: "média (1,30 m)", alta: "alta (2,00 m)" }[I.alturaCaixa(c.alturaPiso)], "A SINAPI separa a caixa de parede em baixa, média e alta; vale a mais próxima da altura."));
        if (c.peca === "caixa_octogonal") ps.push({ id: "i:cota", rotulo: "Cota (laje)", unidade: "m", tipo: "numero", passo: "0.05", valor: c.cota });
        secoes.push({ nome: "Peça", params: ps });
        if (c.sistema !== "eletrica") secoes.push({ nome: "Louças e caixa d'água (biblioteca RA, com ponto de ligação)", params: [
          { id: "i:fam-bacia", rotulo: "Bacia sanitária", tipo: "botao", rotuloBotao: "Colocar", fn: function () { self.colocarFamilia("hid-bacia-caixa-acoplada", "t-celite-56355-56570-793"); } },
          { id: "i:fam-lav", rotulo: "Lavatório", tipo: "botao", rotuloBotao: "Colocar", fn: function () { self.colocarFamilia("hid-lavatorio-suspenso", "t-celite-20001-20202-812"); } },
          { id: "i:fam-ch", rotulo: "Chuveiro", tipo: "botao", rotuloBotao: "Colocar", fn: function () { self.colocarFamilia("hid-chuveiro", "t-docol-00118406-1543"); } },
          { id: "i:fam-cx", rotulo: "Caixa d'água", tipo: "botao", rotuloBotao: "Colocar", fn: function () { self.colocarFamilia("hid-caixa-dagua", "t-fortlev-0-201-000-7-1714"); } }] });
        if (c.sistema === "eletrica") secoes.push({ nome: "Traçar", params: [{ id: "i:ir-elet", rotulo: "Eletroduto", tipo: "botao", rotuloBotao: "Traçar eletroduto", fn: function () { self.armar("eletroduto"); } }] });
      } else {
        var escT = c.ferramenta === "tubo" ? this.escolhasTubo() : null;
        var trac = [
          { id: "i:sistema", rotulo: "Sistema", tipo: "lista", valor: escT ? escT.sistema.valor : c.sistema, opcoes: escT ? escT.sistema.opcoes : grupos.map(function (s) { return { id: s, rotulo: I.SISTEMAS[s].nome }; }) },
          { id: "i:material", rotulo: "Material", tipo: "lista", valor: c.material, opcoes: S.materiais.map(function (m) { return { id: m, rotulo: I.MATERIAIS[m].nome }; }) }
        ];
        if (M.secao === "retangular" && M.larguras) {
          /* P12: eletrocalha — as larguras e a altura da SINAPI */
          trac.push({ id: "i:larg", rotulo: "Largura", unidade: "m", tipo: "lista", valor: String(c.larg), opcoes: M.larguras.map(function (l) { return { id: String(l / 1000), rotulo: l + " mm" }; }) },
            { id: "i:alt", rotulo: "Altura", unidade: "m", tipo: "lista", valor: String(c.alt), opcoes: M.alturas.map(function (l) { return { id: String(l / 1000), rotulo: l + " mm" }; }) });
        } else if (M.secao === "retangular") {
          trac.push({ id: "i:larg", rotulo: "Largura", unidade: "m", tipo: "numero", passo: "0.05", valor: c.larg }, { id: "i:alt", rotulo: "Altura", unidade: "m", tipo: "numero", passo: "0.05", valor: c.alt },
            { id: "i:bitola", rotulo: "Chapa (bitola)", tipo: "lista", valor: c.bitola, opcoes: M.bitolas.map(function (b) { return { id: b, rotulo: "#" + b }; }) },
            { id: "i:iso", rotulo: "Isolamento", tipo: "lista", valor: c.iso, opcoes: [{ id: "sem", rotulo: "Sem" }, { id: "colada", rotulo: "Manta colada" }] });
        } else trac.push({ id: "i:dn", rotulo: "Diâmetro (DN)", unidade: "mm", tipo: "lista", valor: escT ? escT.dn.valor : String(c.dn), opcoes: escT ? escT.dn.opcoes : M.dns.map(function (d) { return { id: String(d), rotulo: "DN " + d }; }) });
        if (M.pns) trac.push({ id: "i:pn", rotulo: "Classe de pressão", tipo: "lista", valor: c.pn, opcoes: M.pns.map(function (x) { return { id: x, rotulo: "PN " + x }; }) });
        if (M.classes) trac.push({ id: "i:classe", rotulo: "Classe", tipo: "lista", valor: c.classe, opcoes: M.classes.map(function (x) { return { id: x, rotulo: "Classe " + x }; }) },
          { id: "i:iso", rotulo: "Isolamento", tipo: "lista", valor: c.iso, opcoes: [{ id: "sem", rotulo: "Sem" }, { id: "com", rotulo: "Com" }] });
        var apls = I.APLICACOES[S.grupo] || {};
        trac.push({ id: "i:aplicacao", rotulo: "Aplicação", tipo: "lista", valor: c.aplicacao, opcoes: [{ id: "", rotulo: "Automática (vertical/horizontal)" }].concat(Object.keys(apls).map(function (k) { return { id: k, rotulo: apls[k] }; })) });
        trac.push(ro("i:norma", "Norma do produto", M.norma));
        if (c.ferramenta === "eletroduto" && c.sistema === "eletrica" && global.EleManual && this._previaHidro()) trac.unshift({ id: "i:caminho", rotulo: "Caminho (entre caixas)", tipo: "lista", valor: this.caminhoElet(), opcoes: [{ id: "teto", rotulo: this._nomeCaminho("teto") }, { id: "parede", rotulo: this._nomeCaminho("parede") }],
          dica: "Entre duas caixas: por cima sobe na parede até o teto; pela parede corta a parede de vedação de uma à outra. Durante o traço a tecla C troca." });
        secoes.push({ nome: "Traçado", params: trac });
        var cota = [{ id: "i:cota", rotulo: "Altura de trabalho (do nível)" + (c.cotaAuto && S.gravidade ? " — automática" : ""), unidade: "m", tipo: "numero", passo: "0.05", valor: c.ferramenta === "tubo" ? this.cotaMostrada() : (c.cotaAuto && S.gravidade ? this.alturaTrabalho(false) : c.cota) },
          { id: "i:angulo", rotulo: "Ângulo do traço", tipo: "lista", valor: c.angulo || "orto45", opcoes: [{ id: "orto45", rotulo: "90° e 45° (padrão)" }, { id: "orto", rotulo: "Só 90°" }, { id: "livre", rotulo: "Livre (qualquer direção)" }] }];
        /* P8: sem a prévia hidro, a linha do master (cota inicial; o traço do master não trava ângulo) */
        if (!this._previaHidro()) cota = [{ id: "i:cota", rotulo: "Cota inicial (do nível)", unidade: "m", tipo: "numero", passo: "0.05", valor: c.cota }];
        if (S.gravidade) {
          var im = I.inclinacaoMinima(c.sistema, c.dn);
          cota.push({ id: "i:sentido", rotulo: "Sentido do traço", tipo: "lista", valor: c.sentido || "auto", opcoes: [{ id: "auto", rotulo: "Automático" }, { id: "desce", rotulo: "Descendo (a favor do fluxo)" }, { id: "sobe", rotulo: "Subindo (de trás para frente)" }], dica: "Descendo: o traço sai do aparelho e cai até o destino. Subindo: começa no destino (caixa, tubo de queda) e sobe até o aparelho; o fluxo gravado continua descendo." },
            { id: "i:inclinacao", rotulo: "Inclinação", unidade: "%", tipo: "numero", passo: "0.1", valor: c.inclinacao },
            ro("i:imin", "Mínima da norma", fmt(im, 2) + "%", c.sistema === "esgoto" ? "ABNT NBR 8160: 2% até DN 75; 1% a partir de DN 100." : "ABNT NBR 10844: condutor horizontal com no mínimo 0,5%."));
        }
        var b = B(), ctx = this._ctx(), ed = ctx && ctx.edit;
        if (ed && ed.p1) cota.push(ro("i:atual", "Cota do ponto atual", fmt(ed.p1.y - this._baseEmCurso(ed), 3) + " m"));   /* 14/12/2026: do nível do traço, o mesmo da cota digitada */
        if (this._ultimaSaida != null && S.gravidade) cota.push(ro("i:saida", "Última cota de saída", fmt(this._ultimaSaida, 3) + " m"));
        secoes.push({ nome: "Cota e inclinação", params: cota });
        secoes.push({ nome: "Trecho vertical (prumada, descida)", params: [
          { id: "i:dh", rotulo: "Subir (+) / descer (−)", unidade: "m", tipo: "numero", passo: "0.1", valor: c.dh },
          { id: "i:vert", rotulo: "A partir do ponto atual", tipo: "botao", rotuloBotao: "Criar trecho vertical", fn: function () { self.vertical(self.cfg.dh); } }] });
        if (c.ferramenta === "eletroduto") secoes.push({ nome: "Caixas", params: [{ id: "i:ir-caixa", rotulo: "Caixa 4×2, 4×4, octogonal", tipo: "botao", rotuloBotao: "Colocar caixa", fn: function () { self.armar("peca", { sistema: "eletrica", peca: "caixa_4x2" }); } }] });
      }
      /* PARTIR O TUBO NAS CONEXÕES (15/11/2026, js/biminstpartir.js): o parâmetro do modelo e o comando para os modelos antigos */
      if (global.BimInstPartir && c.ferramenta !== "peca") {
        var ctxP = this._ctx(), estP = ctxP && ctxP.edit && ctxP.edit.estado;
        secoes.push({ nome: "Conexões", params: [
          { id: "i:partir", rotulo: "Partir o tubo nas conexões", tipo: "lista", valor: BimInstPartir.opcaoLigada(estP) ? "sim" : "nao", opcoes: [{ id: "sim", rotulo: "Sim (padrão)" }, { id: "nao", rotulo: "Não" }] },
          { id: "i:partirAgora", rotulo: "Modelo já desenhado (tubo inteiro atravessando a peça)", tipo: "botao", rotuloBotao: "Partir tubos nas conexões", fn: function () { self.partirTubos(); } }] });
      }
      secoes.push({ nome: "Cores por sistema (convenção RA)", params: Object.keys(I.SISTEMAS).map(function (s) { return ro("i:cor-" + s, I.SISTEMAS[s].nome, I.SISTEMAS[s].cor); }).concat([ro("i:cor-cx", "Caixa elétrica", I.COR_CAIXA_ELETRICA)]) });
      return {
        icone: "link", semEditarTipo: true,
        titulo: c.ferramenta === "peca" ? "Aparelho / peça" : (c.ferramenta === "eletroduto" ? "Eletroduto e duto" : (c.ferramenta === "eletrocalha" ? "Eletrocalha" : "Tubo")),
        secoes: secoes,
        onMudar: function (id, valor) { self.mudarCfg(id, valor); return self.esquemaFerramenta(); }
      };
    },
    pintarProps: function () { try { if (global.BimShell && BimShell.pintarProps && this.cfg) { this._esqProps = this.esquemaFerramenta(); BimShell.pintarProps(this._esqProps); } } catch (e) {} try { if (this.cfg && global.BimBarraOpcoes && BimBarraOpcoes.pintarInst) BimBarraOpcoes.pintarInst(); } catch (eB) {} },
    /* PARTIR O TUBO NAS CONEXÕES: grava o parâmetro no modelo (op instOpcao) */
    opcaoPartir: function (ligada) {
      var ctx = this._ctx(), P = global.BimInstPartir; if (!ctx || !P) return false;
      ctx.op(P.opOpcao(ligada));
      ctx.hint(ligada ? "Partir o tubo nas conexões: LIGADO — o tubo se parte onde entra uma conexão ou um ramal." : "Partir o tubo nas conexões: DESLIGADO — o tubo segue inteiro; use o botão para partir à mão.");
      return true;
    },
    /* PARTIR TUBOS NAS CONEXÕES (comando, modelos já desenhados): varre o modelo e parte o tubo que passa por dentro de uma peça — UM lote (Ctrl+Z desfaz tudo) */
    partirTubos: function () {
      var ctx = this._ctx(), P = global.BimInstPartir; if (!ctx || !P || !ctx.edit || !ctx.edit.estado) return false;
      var r = P.ops(ctx.edit.estado, ctx.famAval, { forcar: true });
      if (!r.ok || !r.ops.length) { ctx.hint(r.erro || "Nenhum tubo passa por dentro de uma conexão ou ramal: nada a partir."); return false; }
      ctx.op({ op: "lote", id: "partir-" + Date.now(), ops: P.marcar && ctx.edit.ops ? P.marcar(ctx.edit.ops, r.ops) : r.ops });   /* o pedaço herda a marca do projeto inteligente (BimInstPartir.marcar) */
      ctx.hint(r.n + (r.n === 1 ? " tubo partido" : " tubos partidos") + " em " + r.pedacos + " trechos, nas conexões. Ctrl+Z desfaz tudo de uma vez.");
      ctx.marcar(); this.pintarProps();
      return true;
    },
    mudarCfg: function (id, valor) {
      var c = this.cfg, I = BI(); if (!c) return;
      var k = String(id).replace(/^i:/, "");
      if (k === "caminho") { this._caminhoElet = valor === "parede" ? "parede" : "teto"; status("Caminho do eletroduto entre caixas: " + this._nomeCaminho().toLowerCase() + "."); this._eleRefazerPrevia(); try { if (global.BimBarraOpcoes && BimBarraOpcoes.pintarInst) BimBarraOpcoes.pintarInst(); } catch (eB) {} return; }
      /* ⚠ (revisão Codex, volta 2) o projetista escolheu sistema, material ou DN: o DN herdado do tubo de queda deixa de ser "devolvível" — antes
         a igualdade numérica bastava e o esgoto seguinte, com o DN 100 escolhido à mão, saía DN 50 */
      if (k === "sistema" || k === "material" || k === "dn") this._dnTomada = null;
      if (k === "partir") { this.opcaoPartir(valor !== "nao"); return; }
      /* a escolha feita ANTES do clique vale para os próximos traços; no meio do traço, só para ele (o próximo volta a seguir o tubo clicado) */
      var ctxS = this._ctx(), solto = c.ferramenta === "tubo" && !(ctxS && ctxS.edit && ctxS.edit.p1);
      if (k === "sistema" && valor === "auto") { c.sisEsc = false; this.dica(); return; }
      if (k === "dn" && valor === "auto") { c.dnEsc = 0; this.dica(); return; }
      if (k === "sistema" && solto && I.SISTEMAS[valor]) c.sisEsc = true;
      if (k === "dn" && solto) {
        c.dnEsc = num(valor, 0);
        if (arrL(I.MATERIAIS[c.material] && I.MATERIAIS[c.material].dns).indexOf(c.dnEsc) < 0 && this.automatico()) { status("DN " + c.dnEsc + " escolhido: vale quando você clicar num tubo que tem esse DN."); return; }
      }
      if (k === "sistema") {
        var S = I.SISTEMAS[valor]; if (!S) return;
        c.sistema = valor;
        if (c.ferramenta !== "peca") {
          if (S.materiais.indexOf(c.material) < 0) { c.material = S.material; c.dn = I.MATERIAIS[c.material].dn; }
          if (c.dnEsc && arrL(I.MATERIAIS[c.material].dns).indexOf(c.dnEsc) >= 0) c.dn = c.dnEsc; else c.dnEsc = 0;
          c.cota = COTA_PADRAO[valor]; c.aplicacao = ""; c.cotaAuto = !!S.gravidade && this._previaHidro();
          c.inclinacao = this.inclinacaoDn(valor, c.dn);
        } else if (I.PECAS[c.peca].sistemas.indexOf(valor) < 0) c.peca = Object.keys(I.PECAS).filter(function (p) { return I.PECAS[p].sistemas.indexOf(valor) >= 0; })[0];
      } else if (k === "material") {
        var M = I.MATERIAIS[valor]; if (!M) return;
        c.material = valor; if (M.dns.length && M.dns.indexOf(c.dn) < 0) c.dn = M.dn;
        if (M.larg) { c.larg = M.larg; c.alt = M.alt; }   /* P12: eletrocalha */
        c.pn = M.pn || ""; c.classe = M.classe || ""; c.iso = M.iso || ""; c.bitola = M.bitola || "";
      } else if (k === "famId" || k === "tipoId") { c[k] = String(valor); if (k === "famId") c.tipoId = "";   /* P12: acessório */
      } else if (k === "dn") { c.dn = num(valor, c.dn); if (I.SISTEMAS[c.sistema].gravidade) c.inclinacao = Math.max(c.inclinacao, this.inclinacaoDn(c.sistema, c.dn)); }
      else if (k === "peca") { c.peca = valor; c.pecaDn = ""; }
      else if (k === "sentido") { c.sentido = /^(desce|sobe)$/.test(valor) ? valor : "auto"; this._aplicarSentido(c, I.SISTEMAS[c.sistema]); }   /* 15/12/2026: vale também no meio do traço */
      else if (["cota", "inclinacao", "larg", "alt", "alturaPiso", "dh"].indexOf(k) >= 0) { var v = num(valor, NaN); if (isFinite(v)) { c[k] = v; if (k === "cota") { c.cotaAuto = false; if (this.mudarAltura(v)) return; } } }   /* subiu/desceu no meio do traço: o recado dela fica */
      else if (["pn", "classe", "iso", "bitola", "aplicacao", "pecaDn", "pecaMat"].indexOf(k) >= 0) c[k] = String(valor);
      else if (k === "angulo") c.angulo = valor === "livre" || valor === "orto" ? valor : "orto45";
      this._planoCota();
      this.dica();
    },
    /* o NOME da peça vai no recado: a tomada, a luminária e o quadro diziam "Clique onde
       colocar a louça" (auditoria de 12/10/2026) */
    NOMES_FAM: { "ra-tomada": "a tomada", "ra-luminaria": "a luminária", "ra-quadro-distribuicao": "o quadro de distribuição", "ele-quadro": "o quadro de distribuição",   // eletrica-v2 L6
      "ra-bacia": "a bacia", "ra-lavatorio": "o lavatório", "ra-chuveiro": "o chuveiro", "ra-caixa-dagua": "a caixa d'água",
      "hid-bacia-caixa-acoplada": "a bacia", "hid-lavatorio-suspenso": "o lavatório", "hid-chuveiro": "o chuveiro", "hid-caixa-dagua": "a caixa d'água" },
    colocarFamilia: function (famId, tipoId) {
      var b = B(), G = this._G; if (!b || !b.editarArmar) return false;
      /* 15/11/2026 (caixas Tigre): tipo que não existe na família NÃO cai em silêncio no 1º tipo (o motor avalia o desconhecido como o padrão): o que se escolheu é o que entra, ou nada.
         16/11/2026: sincroniza a biblioteca ANTES de checar (a cópia guardada antiga é completada na LEITURA, FamiliaUI._completarGuardada, sem gravar nada); a recusa
         que sobrar — ou qualquer erro na checagem — para aqui com aviso visível: nunca arma com tipo inexistente. */
      try { if (G && G._famSync) G._famSync(); } catch (e) {}
      var nomeF = this.NOMES_FAM[famId] || famId, recusa = "";
      try {
        var fm = global.FamiliaUI && FamiliaUI.obter ? FamiliaUI.obter(famId) : null;
        if (fm && tipoId && fm.tipos && fm.tipos.length && !fm.tipos.some(function (t) { return t.id === tipoId; })) recusa = "Este modelo (" + tipoId + ") não existe na família " + nomeF + " deste projeto: nada foi colocado. Escolha outro na lista.";
      } catch (eT) { recusa = "Não consegui conferir o modelo escolhido (" + tipoId + "): nada foi colocado. Tente de novo."; }
      if (recusa) { status(recusa); try { if (global.UI && UI.toast) UI.toast(recusa, "aviso"); } catch (eU) {} return false; }
      b.editarArmar("familia", { famId: famId, tipoId: tipoId, inst: {} });
      this._famInst = true;   /* a ferramenta "familia" veio da aba Instalações: Modificar, ✕ e Esc a soltam */
      status("Clique onde colocar " + (this.NOMES_FAM[famId] || "a peça") + " (barra de espaço gira 90°). O ponto de ligação aparece como uma bolinha na cor do sistema.");
      return true;
    },

    /* ------------------------------------------------ P8 (revisão da junção, 18/10/2026): a PRÉVIA HIDRO
     * Decisão da coordenação: o que mudou nas instalações do BIM geral (geometria real do biminstgeo, cor do padrão,
     * nível de detalhe, traço a 90°/45° com altura automática, ligar A → B, tubo no corte, colocação com prévia) só
     * vale com ?previa=hidro. A escolha é feita AQUI, no ponto de chamada; sem a prévia roda o caminho do master
     * (0a2e06d2), copiado abaixo sem mudança. Sem BimPrevia (Node, testes dos motores) vale o caminho novo. */
    _previaHidro: function () {
      var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true;
      try { return !!P.hidro(); } catch (e) { return true; }
    },
    /* o desenho das instalações do MASTER (0a2e06d2): cilindro na cor do sistema, conexão em esfera, peça em caixa/cilindro,
       ponto de ligação em bolinha; acessório pelo corpo da família e desconexão em esfera vermelha */
    /* LINHA DE REFERÊNCIA (RP) no 3D: tracejado fino na cota dos pontos. É MARCADOR de tela (como o ponto de ligação): não entra em elementos, orçamento, IFC
       nem lista de material, e o raio do mouse passa direto (a linha se pega na planta). */
    _malhasReferencia: function (st, THREE) {
      var out = [], self = this;
      arrL(st && st.instalacoes && st.instalacoes.referencias).forEach(function (rf) {
        var ps = arrL(rf.pts); if (ps.length < 2) return;
        var pos = [], idx = [], H = 0.006, DASH = 0.20, GAP = 0.12;   // hid:ok geometria do desenho: tracejado de 20 cm com 12 cm de vão, 1,2 cm de espessura
        function caixa(a, b) {
          var ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, L = Math.sqrt(ux * ux + uy * uy + uz * uz); if (!(L > 1e-6)) return;
          ux /= L; uy /= L; uz /= L;
          var sx = uz, sy = 0, sz = -ux, Ls = Math.sqrt(sx * sx + sz * sz); if (Ls < 1e-6) { sx = 1; sz = 0; Ls = 1; }
          sx /= Ls; sz /= Ls;
          var vx = uy * sz - uz * sy, vy = uz * sx - ux * sz, vz = ux * sy - uy * sx;
          var i0 = pos.length / 3, sg = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
          [a, b].forEach(function (q) { sg.forEach(function (s) { pos.push(q.x + (sx * s[0] + vx * s[1]) * H, q.y + (sy * s[0] + vy * s[1]) * H, q.z + (sz * s[0] + vz * s[1]) * H); }); });
          idx.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 3, i0 + 4, i0 + 6, i0 + 5, i0 + 4, i0 + 7, i0 + 6);
          for (var k = 0; k < 4; k++) { var k2 = (k + 1) % 4; idx.push(i0 + k, i0 + k2, i0 + 4 + k2, i0 + k, i0 + 4 + k2, i0 + 4 + k); }
        }
        for (var i = 0; i + 1 < ps.length; i++) {
          var a = ps[i], b = ps[i + 1], L = Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2) + Math.pow(b.z - a.z, 2)), t = 0;
          while (t < L - 1e-6) { var t1 = Math.min(L, t + DASH), f0 = t / L, f1 = t1 / L; caixa({ x: a.x + (b.x - a.x) * f0, y: a.y + (b.y - a.y) * f0, z: a.z + (b.z - a.z) * f0 }, { x: a.x + (b.x - a.x) * f1, y: a.y + (b.y - a.y) * f1, z: a.z + (b.z - a.z) * f1 }); t = t1 + GAP; }
        }
        if (!pos.length) return;
        var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
        if (!self._matRef) self._matRef = new THREE.MeshBasicMaterial({ color: new THREE.Color(BI().COR_REFERENCIA), side: THREE.DoubleSide });
        var m = new THREE.Mesh(g, self._matRef); m.userData.marcador = true; m.userData.refLinha = true; m.raycast = function () {};
        out.push({ id: rf.id, malhas: [m], marcador: true, refLinha: true });
      });
      return out;
    },
    _malhasMaster: function (st, famAval, THREE) {
      var I = BI(), self = this, out = []; if (!I || !THREE || !st || !st.instalacoes) return out;
      this._nivelFeito = null; this._segsDe = {};   /* sem a prévia não há nível de detalhe: a vista 2D desenha como no master */
      var R = I.rede(st, famAval), Y = new THREE.Vector3(0, 1, 0);
      var discDe = function (s) { var g = I.SISTEMAS[s].grupo; return g === "eletrica" || g === "bandeja" ? "eletrica" : (g === "ar" ? "climatizacao" : "hidraulica"); };
      var ifcTubo = function (s) { var g = I.SISTEMAS[s].grupo; return g === "eletrica" || g === "bandeja" ? "IFCCABLECARRIERSEGMENT" : (g === "ar" ? "IFCDUCTSEGMENT" : "IFCPIPESEGMENT"); };
      var ifcCx = function (s) { var g = I.SISTEMAS[s].grupo; return g === "eletrica" || g === "bandeja" ? "IFCCABLECARRIERFITTING" : (g === "ar" ? "IFCDUCTFITTING" : "IFCPIPEFITTING"); };
      R.trechos.forEach(function (t) {
        var a = new THREE.Vector3(t.p1.x, t.p1.y, t.p1.z), b = new THREE.Vector3(t.p2.x, t.p2.y, t.p2.z), u = b.clone().sub(a), L = u.length(); if (!(L > 0)) return;
        u.normalize();
        var M = I.MATERIAIS[t.material], m;
        if (M.secao === "retangular") {
          m = new THREE.Mesh(new THREE.BoxGeometry(t.larg, t.alt, L), self._mat(THREE, I.SISTEMAS[t.sistema].cor));
          var w = Math.abs(u.y) > 0.99 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3().crossVectors(Y, u).normalize(), v = new THREE.Vector3().crossVectors(u, w);
          m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(w, v, u));
        } else {
          var r = Math.max(t.dn / 2000, 0.008);
          m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 14, 1, false), self._mat(THREE, I.SISTEMAS[t.sistema].cor));
          m.quaternion.setFromUnitVectors(Y, u);
        }
        m.position.copy(a).add(b).multiplyScalar(0.5);
        var sp = I.sinapiDe({ peca: "tubo", sistema: t.sistema, material: t.material, aplicacao: t.aplicacao, dn: t.material === "duto_chapa" ? "-" : t.dn, pn: t.pn, classe: t.classe, iso: t.iso, bitola: t.bitola, larg: t.larg, alt: t.alt });
        out.push({ id: t.id, ifc: ifcTubo(t.sistema), malhas: [m], disciplina: discDe(t.sistema), codigo: sp.codigo || null,
                   nome: I.SISTEMAS[t.sistema].nome + " · " + (M.secao === "retangular" ? Math.round(t.larg * 100) + "×" + Math.round(t.alt * 100) + " cm" : "DN " + t.dn) + " · " + M.nome + " (" + t.id + ")",
                   qto: { comprimento: t.comprimento, contagem: 1 } });
      });
      R.conexoes.forEach(function (c) {
        var r = Math.max((c.dn || 40) / 2000, 0.008) * 1.45;
        var m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), self._mat(THREE, I.SISTEMAS[c.sistema].cor));
        m.position.set(c.x, c.y, c.z);
        out.push({ id: c.id, ifc: ifcCx(c.sistema), malhas: [m], disciplina: discDe(c.sistema), nome: c.nome + " DN " + c.dn + (c.dn2 ? " × " + c.dn2 : "") + " (conexão automática)", qto: { contagem: 1 }, derivada: true });
      });
      R.pecas.forEach(function (k) {
        var P = I.PECAS[k.peca], cor = P.sistemas[0] === "eletrica" ? I.COR_CAIXA_ELETRICA : I.SISTEMAS[k.sistema].cor, m;
        if (P.forma === "caixa") { m = new THREE.Mesh(new THREE.BoxGeometry(P.w, P.hh, P.d), self._mat(THREE, cor)); m.position.set(k.x, k.y, k.z); m.rotation.y = k.rotY || 0; }
        else { m = new THREE.Mesh(new THREE.CylinderGeometry(P.r, P.r, P.h, 18), self._mat(THREE, cor)); m.position.set(k.x, k.peca === "caixa_octogonal" ? k.y + P.h / 2 : k.y - P.h / 2, k.z); }   /* octogonal: boca no y, corpo para cima (dentro da laje) */
        out.push({ id: k.id, ifc: P.ifc, malhas: [m], disciplina: P.sistemas[0] === "eletrica" ? "eletrica" : "hidraulica", nome: (k.peca === "caixa_inspecao" && I.itemPeca ? (I.itemPeca(k).nome || P.nome) : P.nome + (k.dn && k.dn !== "-" ? " " + k.dn.replace(/x/g, "×") : "")) + " (" + k.id + ")", qto: { contagem: 1 } });
      });
      /* o PONTO DE LIGAÇÃO dos aparelhos: bolinha na cor do sistema, que é parte da família (o clique seleciona a louça) */
      R.conectores.forEach(function (k) {
        var m = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 6), self._mat(THREE, I.SISTEMAS[k.sistema].cor));
        m.position.set(k.x, k.y, k.z); m.userData.marcador = true;   /* RENDER: marcador de tela, não é peça (js/bimrender.js pula) */
        out.push({ id: k.famInst, malhas: [m], marcador: true });
      });
      /* P12: acessórios (o corpo da família, no eixo do tubo) e as desconexões marcadas */
      try { this._malhasP12Master(R, famAval, THREE).forEach(function (x) { out.push(x); }); } catch (eP12) {}
      /* ⚠ a marca de PAPEL (só userData, o desenho não muda): a reconstrução SÓ DAS INSTALAÇÕES do js/bim.js
         (editRebuildInst) tira da cena as malhas marcadas — sem ela os tubos do master se acumulavam a cada op */
      var PAP = { IFCVALVE: "acessorio" };
      /* o SISTEMA de cada malha (15/11/2026): a conexão não tem o sistema no nome e caía em "outros" na foto das pranchas (saía translúcida como louça, sem o marrom/branco) */
      var sisId = {}; ["trechos", "conexoes", "pecas", "acessorios"].forEach(function (g) { (R && R[g] || []).forEach(function (x) { if (x && x.id != null && x.sistema) sisId[String(x.id)] = x.sistema; }); });
      var pcId = {}; ((R && R.pecas) || []).forEach(function (x) { if (x && x.id != null) pcId[String(x.id)] = String(x.peca || ""); });   /* QUAL peça é (caixa de inspeção, ralo…): a foto da prancha deixa a caixa transparente (js/bim.js _fotoIso) */
      out.forEach(function (el) { if (el.marcador) return; var pp = PAP[el.ifc] || (/SEGMENT$/.test(el.ifc || "") ? "tubo" : (/FITTING$/.test(el.ifc || "") ? "conexao" : "peca")), ss = sisId[String(el.id)] || null; el.malhas.forEach(function (mm) { mm.userData.instPapel = pp; mm.userData.instTr = String(el.id); if (ss) mm.userData.instSis = ss; if (pcId[String(el.id)]) mm.userData.instPeca = pcId[String(el.id)]; }); });
      try { this._malhasReferencia(st, THREE).forEach(function (x) { out.push(x); }); } catch (eRf) {}   /* F3: a linha de referência (marcador) */
      this._ultimaRede = R;
      return out;
    },
    /* o traço do MASTER (0a2e06d2), sem mudança: cota inicial fixa, reta até o clique ou o alvo */
    _cliqueMaster: function (ctx, p) {
      var c = this.cfg, I = BI(); if (!c || !ctx || !I) return;
      if (!p) { ctx.hint("Não achei o ponto — clique no plano de trabalho ou no modelo."); return; }
      var ed = ctx.edit, est = ed.estado || { instalacoes: { trechos: [], pecas: [] }, familias: [] }, base = ed.base || 0;
      if (c.ferramenta === "acessorio") { this.cliqueAcessorio(ctx, p); return; }   /* P12: registro/válvula no tubo */
      if (c.ferramenta === "peca") {
        var P = I.PECAS[c.peca], y = P.sistemas[0] === "eletrica" ? base + num(c.alturaPiso, 0.30) : base;
        if (c.peca === "caixa_octogonal") y = base + num(c.cota, 2.75);
        var op = { op: "peca", id: this._proxId("k", ed.ops), peca: c.peca, sistema: P.sistemas.indexOf(c.sistema) >= 0 ? c.sistema : P.sistemas[0],
                   x: r4(p.x), y: r4(y), z: r4(p.z), rotY: 0 };
        if (c.pecaDn) op.dn = c.pecaDn;
        if (P.materiais) op.material = c.pecaMat;
        if (P.sistemas[0] === "eletrica") op.alturaPiso = r4(y - base);
        ctx.op(op);
        ctx.hint(P.nome + " colocada" + (P.sistemas[0] === "eletrica" && c.peca !== "caixa_octogonal" ? " a " + fmt(y - base, 2) + " m do piso" : "") + ". Clique para outra, ou Esc.");
        ctx.marcar(); return;
      }
      var alvo = this.agarrar(est, ctx.famAval, p, c.sistema, null, null, ed.p1 || null);
      var S = I.SISTEMAS[c.sistema];
      if (!ed.p1) {
        /* FAMIMPORT: começar no conector de uma família IMPORTADA (js/familiamalha.js) pega o DN dele — a conexão
           da família é feita para aquele diâmetro; DN fora da lista comercial do material fica o do traço (e a rede pede a redução) */
        if (alvo && alvo.tipo === "aparelho" && alvo.dn > 0 && alvo.famInst != null && alvo.dn !== c.dn) {
          var fi0 = (est.familias || []).filter(function (q) { return String(q.id) === String(alvo.famInst); })[0], av0 = fi0 && ctx.famAval ? ctx.famAval(fi0.famId, fi0.tipoId, fi0.inst) : null, M0 = I.MATERIAIS[c.material];
          if (av0 && av0.importada) {
            if (M0 && (M0.dns || []).indexOf(alvo.dn) >= 0) { c.dn = alvo.dn; this.pintarProps(); }
            else ctx.hint("O conector pede DN " + alvo.dn + ", que " + (M0 ? M0.nome : c.material) + " não tem na lista comercial: o tubo segue DN " + c.dn + " e a redução entra no nó.");
          }
        }
        var q0 = alvo ? { x: alvo.x, y: alvo.y, z: alvo.z } : { x: r4(p.x), y: r4(base + num(c.cota, 0)), z: r4(p.z) };
        ctx.inicio(q0);
        ctx.hint((alvo ? "Ligado em " + this._rotAlvo(alvo) + ". " : "") + "Início a " + fmt(q0.y - base, 2) + " m do nível. Clique o próximo ponto (Shift trava na horizontal/vertical; dá para digitar a distância).");
        this.pintarProps();
        return;
      }
      var p1 = { x: ed.p1.x, y: ed.p1.y, z: ed.p1.z };
      /* o comprimento sai das coordenadas JÁ arredondadas e a cota guarda 6 casas: com 4, o
         arredondamento da cota tirava a inclinação gravada de 1% exato em trecho curto */
      var dest = alvo ? { x: r4(alvo.x), z: r4(alvo.z) } : { x: r4(p.x), z: r4(p.z) };
      var Lh = Math.sqrt((dest.x - p1.x) * (dest.x - p1.x) + (dest.z - p1.z) * (dest.z - p1.z));
      var yH = S.gravidade ? p1.y - num(c.inclinacao, 0) / 100 * Lh : p1.y;
      var pts = [];
      if (Lh > 0.005) pts.push({ x: r4(dest.x), y: r6(yH), z: r4(dest.z) });
      /* o alvo está em outra cota: desce/sobe na vertical até ele (o joelho sai sozinho) */
      if (alvo && Math.abs(alvo.y - yH) > I.TOL) pts.push({ x: r4(alvo.x), y: r4(alvo.y), z: r4(alvo.z) });
      if (!pts.length) { ctx.hint("Pontos muito próximos — clique um ponto distinto."); return; }
      var ini = p1, criados = [];
      for (var i = 0; i < pts.length; i++) {
        var o = this._opTrecho(ini, pts[i], ed.ops);
        if (!I.normTrecho(o)) { ctx.hint("Trecho inválido (comprimento zero?)."); return; }
        criados.push(o); ini = pts[i];
      }
      var self = this;
      criados.forEach(function (o, k) { if (k < criados.length - 1) ed.ops.push(o); });
      ctx.op(criados[criados.length - 1]);                        /* um rebuild só, no fim */
      var fim = pts[pts.length - 1];
      var tot = criados.reduce(function (s, o) { var g = I.geometria(o.p1, o.p2); return s + g.comprimento; }, 0);
      var msg = criados.length + (criados.length > 1 ? " trechos" : " trecho") + " (" + fmt(tot, 2) + " m)";
      if (S.gravidade) msg += ", cota de saída " + fmt(fim.y - base, 3) + " m (desnível " + fmt(p1.y - fim.y, 3) + " m)";
      if (alvo) { ctx.fim(); this._planoCota(); ctx.hint(msg + " — ligado em " + self._rotAlvo(alvo) + ". Clique o início do próximo, ou Esc."); }
      else { ctx.inicio(fim); ctx.hint(msg + ". Continuando do fim — clique o próximo ponto, ou Esc."); }
      this._ultimaSaida = fim.y - base;
      ctx.marcar();
      this.pintarProps();
    },
    _malhasP12Master: function (R, famAval, THREE) {
      var I = BI(), out = [], self = this, VERMELHO = "#E0262B";
      (R.acessorios || []).forEach(function (a) {
        var av = typeof famAval === "function" ? famAval(a.famId, a.variante, { DN: a.dn }) : null, cor = I.SISTEMAS[a.sistema].cor, ms = [];
        var u = new THREE.Vector3(a.dir.x, a.dir.y, a.dir.z).normalize(), ref = Math.abs(u.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
        var v = ref.clone().sub(u.clone().multiplyScalar(u.dot(ref))).normalize(), w = new THREE.Vector3().crossVectors(u, v);
        var Mx = new THREE.Matrix4().makeBasis(u, v, w).setPosition(a.centro.x, a.centro.y, a.centro.z);
        ((av && av.solidos) || []).forEach(function (s) {
          var m;
          if (s.forma === "caixa") { m = new THREE.Mesh(new THREE.BoxGeometry(s.dx, s.dy, s.dz), self._mat(THREE, cor)); m.position.set(s.x, s.y + s.dy / 2, s.z); }
          else if (s.forma === "cilindro") {
            m = new THREE.Mesh(new THREE.CylinderGeometry(s.raio, s.raio, s.altura, 18), self._mat(THREE, cor));
            if (s.eixo === "x") { m.rotation.z = -Math.PI / 2; m.position.set(s.x + s.altura / 2, s.y, s.z); }
            else if (s.eixo === "z") { m.rotation.x = Math.PI / 2; m.position.set(s.x, s.y, s.z + s.altura / 2); }
            else m.position.set(s.x, s.y + s.altura / 2, s.z);
          } else return;
          m.updateMatrix(); m.applyMatrix4(Mx); ms.push(m);
        });
        if (!ms.length) {   /* a família não está na biblioteca deste aparelho: o corpo no eixo, honesto */
          var mc = new THREE.Mesh(new THREE.CylinderGeometry(Math.max(a.dn / 1000, 0.015), Math.max(a.dn / 1000, 0.015), a.comprimento, 16), self._mat(THREE, cor));
          mc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), u); mc.position.set(a.centro.x, a.centro.y, a.centro.z); ms.push(mc);
        }
        var sp = I.sinapiDe(I.itemAcessorio(a));
        out.push({ id: a.id, ifc: "IFCVALVE", malhas: ms, disciplina: "hidraulica", codigo: sp.codigo || null, nome: a.nome + " · DN " + a.dn + " (" + a.id + ")", qto: { contagem: 1 } });
      });
      if (this._desc) {
        var marcar = function (p, id) { var m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), self._mat(THREE, VERMELHO)); m.position.set(p.x, p.y, p.z); m.userData.desconexao = true; out.push({ id: id, malhas: [m], marcador: true, desconexao: true }); };
        R.pontasLivres.forEach(function (p) { marcar(p, p.trecho); });
        R.conectoresLivres.forEach(function (k) { marcar(k, k.famInst); });
      }
      /* PRESSÃO EM CORES (14/11/2026, js/hidkitui.js mostrarPressao): uma esfera na cor da pressão (verde/amarelo/vermelho) sobre cada
         ponto de utilização — marcador de vista (não vai ao IFC nem ao orçamento) */
      (this._marcasPressao || []).forEach(function (q) {
        /* REVISÃO A7: UMA geometria de esfera no _geoCache (quem descarta é o cache; o js/bim.js não descarta a marcada instGeoCache) */
        var Cg = self._geoCache && self._geoCache.THREE === THREE ? self._geoCache : null, eG = Cg ? Cg.m.get("esfera-pressao") : null;
        if (!eG) { var gE = new THREE.SphereGeometry(0.08, 16, 10); gE.userData.instGeoCache = true; eG = { g: gE, ger: Cg ? Cg.ger : 0 }; if (Cg) Cg.m.set("esfera-pressao", eG); }
        else eG.ger = Cg.ger;
        var ms = new THREE.Mesh(eG.g, self._mat(THREE, q.cor));
        ms.position.set(q.x, q.y + 0.15, q.z); ms.userData.semIfc = true; ms.userData.marcador = true; ms.userData.pressao = q.cor;
        out.push({ id: "pressao-" + q.id, malhas: [ms], marcador: true, nome: "Pressão: " + q.id + " — " + (q.texto || "") });
      });
      return out;
    },

    /* ------------------------------------------------ MALHAS (o bim.js chama no replay)
     * Devolve [{ id, ifc, nome, malhas:[THREE.Mesh], qto, disciplina, codigo, marcador }]. */
    _mats: {},
    /* eletrica-v2 (revisão 12): a PEÇA caixa (que o EleAuto e o eletilum põem) usa a geometria da família ele-caixa-* (PVC amarela, ou metálica); null = o bloco de antes */
    _caixaFam: function (k, famAval, THREE) {
      var W = typeof window !== "undefined" ? window : null; /* Node (IFC/testes) não tem window: cai no bloco de antes */
      var FM = W && W.BimFamMalhas, fid = { caixa_4x2: "ele-caixa-4x2", caixa_4x4: "ele-caixa-4x4", caixa_octogonal: "ele-caixa-octogonal" }[k.peca], P = fid && BI().PECAS[k.peca];
      if (!FM || !W.EleFamilias || typeof famAval !== "function" || !P) return null;
      try {
        var av = famAval(fid, k.material === "metalica" ? "metal" : "pvc", { Altura_montagem: 0 }), r = k.rotY || 0, d = P.forma === "caixa" ? P.d / 2 : 0;
        /* ⚠ CAIXA DE LAJE (18/12/2026, Rogério: "a caixa da laje deve ficar como no real"): o y da peça é a BOCA, na face de baixo da laje/forro
           (o EleAuto a põe no fundo da laje) e a família tem a origem na boca com o corpo SUBINDO (js/elefamiliasgeo.js, ORIGENS). Antes ela era
           desenhada em y − 0,05 (a convenção do bloco antigo, com o topo em y): a caixa ficava pendurada 5 cm abaixo da laje e o eletroduto
           da laje (a 1,5 cm da face) passava por cima da tampa, até o centro. */
        if (!(av && av.solidos && av.solidos.length)) return null;
        var ms = FM(av, { x: k.x + Math.sin(r) * d, y: k.y, z: k.z + Math.cos(r) * d, rotY: r, inst: {} }, null);
        return ms;
      } catch (e) { return null; }
    },
    /* A CAIXA SEM ESPELHO À VISTA (29/12/2026, pedido do dono: posta sozinha, ela sumia dentro da parede, que é um sólido sem o rasgo): a BOCA é desenhada na face —
       o fundo na sombra, a borda e as duas orelhas do parafuso, como se vê na obra. Só desenho (não vai ao IFC nem a medida); o espelho da tomada passa por cima. */
    _bocaCaixa: function (k, c, fx, fz, rot, THREE) {
      if (!c || !(c.x1 > c.x0) || !(c.y1 > c.y0)) return [];
      var metal = k.material === "metalica", borda = this._mat(THREE, metal ? "#aeb4ba" : "#e0a800"), fundo = this._mat(THREE, metal ? "#5d646b" : "#8a6a0c");
      var co = Math.cos(rot), si = Math.sin(rot), t = 0.006, L = c.x1 - c.x0, H = c.y1 - c.y0, um = (c.x0 + c.x1) / 2, vm = (c.y0 + c.y1) / 2;
      function faz(u, v, w, a, b, e, mat) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(a, b, e), mat); m.position.set(fx + u * co + w * si, k.y + v, fz - u * si + w * co); m.rotation.y = rot;
        m.userData.semIfc = true; m.userData.bocaCaixa = true; return m;
      }
      return [faz(um, vm, 0.0006, L - t, H - t, 0.0004, fundo),
        faz(um, c.y1 - t / 2, 0.0015, L, t, 0.003, borda), faz(um, c.y0 + t / 2, 0.0015, L, t, 0.003, borda),
        faz(c.x0 + t / 2, vm, 0.0015, t, H - 2 * t, 0.003, borda), faz(c.x1 - t / 2, vm, 0.0015, t, H - 2 * t, 0.003, borda),
        faz(um, c.y1 - t - 0.004, 0.0012, 0.014, 0.008, 0.0016, borda), faz(um, c.y0 + t + 0.004, 0.0012, 0.014, 0.008, 0.0016, borda)];
    },
    _mat: function (THREE, cor) {
      if (this._mats[cor]) return this._mats[cor];
      /* a cor da CONVENÇÃO é sRGB: new THREE.Color converte para o linear da cena
         (ColorManagement ligado no js/bim.js). O luzNum de lá é para LUZ — numa
         cor de material ele lavava o azul da água fria para um azul-bebê. */
      var c = new THREE.Color(cor);
      /* um pouco de brilho próprio na MESMA cor: com a luz forte da cena o tubo
         fino desbotava e o azul da água fria quase sumia contra o chão claro */
      this._mats[cor] = new THREE.MeshStandardMaterial({ color: c, emissive: c.clone().multiplyScalar(0.2), metalness: 0.1, roughness: 0.6, side: THREE.DoubleSide });
      return this._mats[cor];
    },
    /* QUALIDADE VISUAL 1 (17/10/2026): material PBR da APARÊNCIA (js/biminstgeo.js: cor do material, rugosidade,
       metálico, verniz). corSobre = cor imposta por um modo de vista (sistema, verificação): troca só a cor e
       mantém o acabamento acetinado. Cache por chave: o replay não cria material novo a cada clique. */
    modoCor: "material",
    _matAp: function (THREE, ap, corSobre) {
      var k = "ap|" + ap.chave + "|" + (corSobre || "");
      if (this._mats[k]) return this._mats[k];
      var cor = new THREE.Color(corSobre || ap.cor), o = { color: cor, roughness: ap.rug, metalness: ap.met, side: THREE.DoubleSide };
      if (ap.emissivo) o.emissive = cor.clone().multiplyScalar(ap.emissivo);
      var M = THREE.MeshPhysicalMaterial && ap.verniz ? new THREE.MeshPhysicalMaterial(o) : new THREE.MeshStandardMaterial(o);
      if (ap.verniz && M.isMeshPhysicalMaterial) { M.clearcoat = ap.verniz; M.clearcoatRoughness = 0.42; }
      if (ap.env != null) M.envMapIntensity = ap.env;   /* PVC é plástico: reflexo do ambiente reduzido (sem ele o marrom virava cobre polido) */
      if (ap.acabamento && !corSobre && global.HidAcabamento) global.HidAcabamento.aplicar(M, ap.acabamento);   /* a pele do plástico (js/hidacabamento.js) */
      M.name = "inst:" + ap.chave + (corSobre ? ":" + corSobre : "");
      this._mats[k] = M;
      return M;
    },
    /* o material de uma peça: papel (corpo, latão, cromado, grelha…) → aparência; no modo "sistema" o CORPO
       leva a cor do sistema; a cor da verificação (js/hidcalcui.js) vence as duas */
    /* ⚠ manterMaterial (pedido do Rogério, 18/10/2026): no modo "cor por sistema" só TUBOS e CONEXÕES ganham a cor do sistema —
       caixas (inspeção, PV, sifonada, ralo), louças e equipamentos ficam no material da obra (a CI de 0,60 virava um cubo verde) */
    _matPeca: function (THREE, material, sistema, papel, corVerif, manterMaterial) {
      var G = global.HidGeo, I = BI(); if (!G) return this._mat(THREE, corVerif || I.SISTEMAS[sistema].cor);
      var ap = G.aparencia(material, sistema, papel), corpo = !papel || papel === "corpo" || papel === "azul" || papel === "corpoCreme";
      var sobre = corpo ? (corVerif || (this.modoCor === "sistema" && !manterMaterial && I.SISTEMAS[sistema] ? I.SISTEMAS[sistema].cor : null)) : null;
      return this._matAp(THREE, ap, sobre);
    },
    /* REGISTRO / ACESSÓRIO DE TUBO (16/11/2026, print do Rogério: no modo "cor por sistema" o corpo do registro de esfera saía AZUL e a borboleta bege/chapada): peça com papel
       próprio mantém a cor do PRODUTO em qualquer modo — corpo marrom do PVC, borboleta vermelha, latão do registro de metal; o sistema aparece no tubo e na etiqueta, não no registro */
    /* a peça feita da foto do catálogo (caixa Tigre) leva o material com o nome dela (js/hidacabamento.js MATERIAIS); as outras, a cor */
    _matProduto: function (THREE, nome, cor) {
      var k = "prod|" + String(nome || "").toLowerCase(); if (this._mats[k]) return this._mats[k];
      var m = nome && global.HidAcabamento ? global.HidAcabamento.material(THREE, nome) : null;
      return m ? (this._mats[k] = m) : this._mat(THREE, cor);
    },
    _matRegistro: function (THREE, material, sistema, papel) { return this._matPeca(THREE, material, sistema, papel, null, true); },
    alternarModoCor: function (modo) {
      this.modoCor = modo === "sistema" ? "sistema" : "material";
      /* ⚠ LISO (29/12/2026): entrar e sair das abas Hidrossanitário e Elétrica troca a cor dos tubos, e isso refazia o MODELO INTEIRO (paredes, vãos, louças, todas as
         plantas abertas: 0,9 a 1,3 s por clique na aba). Só as instalações mudam de cor: refaz só elas, pelo caminho do nível de detalhe. O caminho inteiro fica de reserva. */
      var b = B(), r = null;
      try { r = b && b.instNivelRefazer && this._previaHidro() ? b.instNivelRefazer() : null; } catch (e) { r = null; }
      if (r && r.ok) this._corNasPlantas(); else try { if (b && b.editarReconstruir) b.editarReconstruir(); } catch (e2) {}
      status(this.modoCor === "sistema" ? "Cores por sistema do padrão de apresentação (água fria azul, esgoto verde…): modo de vista." : "Cores do material (como a peça é na obra).");
      return this.modoCor;
    },
    /* a cor do 3D só chega à planta que mostra a FOTO das instalações (nível Alto): só essas se refazem; a escondida fica marcada e se refaz ao aparecer */
    _corNasPlantas: function () {
      var P = global.Bim2D, C = P && P._cache; if (!C) return;
      Object.keys(C).forEach(function (k) {
        var c = C[k], d = c && c.dados; if (!d || !(d.instImagens && d.instImagens.length)) return;
        try { if (c.el && P.visivel && P.visivel(k)) P.atualizar(k); else if (P.sujar) P.sujar(k); else c.sujo = true; } catch (e) {}
      });
    },
    /* NÍVEL DE DETALHE: o material da LINHA ÚNICA — a cor do sistema, chapada (brilho próprio alto: a linha lê igual
       de qualquer lado, como o traço da prancha) */
    _matLinha: function (THREE, cor) {
      var k = "linha|" + cor; if (this._mats[k]) return this._mats[k];
      var c = new THREE.Color(cor);
      var M = new THREE.MeshStandardMaterial({ color: c, emissive: c.clone().multiplyScalar(0.55), roughness: 1, metalness: 0, side: THREE.DoubleSide });
      M.name = "inst-linha:" + cor;
      this._mats[k] = M; return M;
    },
    /* os segmentos unifilares de um elemento (js/biminstnivel.js) → malhas de prisma fino, uma por estilo (tubo, símbolo,
       contorno); corSobre = a cor da verificação. Marcadas instUnif: a vista 2D (js/bim.js vista2d) não as corta — ela
       desenha os MESMOS segmentos em vetor. */
    _linhaMalhas: function (THREE, id, corSobre) {
      var NV = global.BimInstNivel, segs = (this._segsDe || {})[id] || [], self = this, grupos = {}, ordem = [], out = [];
      if (!NV || !segs.length) return out;
      segs.forEach(function (sg) { if (!grupos[sg.k]) { grupos[sg.k] = []; ordem.push(sg.k); } grupos[sg.k].push(sg); });
      ordem.forEach(function (k) {
        var est = NV.estiloSeg(grupos[k][0]), ml = NV.malhaLinhas(grupos[k], NV.raioPena(est.mm, NV.ESCALA_PADRAO));
        if (!ml.idx.length) return;
        var m = self._malhaG(THREE, ml, self._matLinha(THREE, (grupos[k][0].papel === "tubo" && corSobre) || est.cor));
        m.userData.instUnif = true; out.push(m);
      });
      return out;
    },
    /* uma malha do js/biminstgeo.js (listas em coordenadas do mundo) → THREE.Mesh com a posição no centro da caixa
       (os vértices ficam pequenos: precisão do float32 longe da origem) */
    /* FLUIDEZ — CACHE DE GEOMETRIA (17/10/2026): a troca de DN de UM tubo refazia a geometria de TODAS as peças (e o
       2D recalculava as arestas de cada uma, porque a geometria era outra). A malha com o MESMO conteúdo (posições,
       normais e índices — duas somas de 32 bits sobre os valores) reaproveita a BufferGeometry da reconstrução anterior:
       sem recriar, sem reenviar à placa de vídeo e com as arestas do 2D já calculadas (js/bim.js arestasDe guarda por
       geometria). Geração: o que não foi usado nas duas últimas reconstruções é descartado. A geometria do cache tem
       userData.instGeoCache — o js/bim.js não a descarta ao refazer (quem descarta é o cache). */
    _geoGeracao: function (THREE) {
      var C = this._geoCache;
      if (!C || C.THREE !== THREE) { if (C) C.m.forEach(function (e) { try { e.g.dispose(); } catch (x) {} }); C = this._geoCache = { THREE: THREE, m: new Map(), ger: 0, reusos: 0, novas: 0 }; }
      C.ger++;
      var lim = C.ger - 2;
      C.m.forEach(function (e, k) { if (e.ger < lim) { try { e.g.dispose(); } catch (x) {} C.m.delete(k); } });
      return C;
    },
    _chaveMalha: function (ml, c) {
      /* laço sem chamada de função (a versão com um mix() por valor custava ~60 ms por reconstrução no modelo médio).
         Rodada 4: as posições RELATIVAS ao centro (c) — a mesma forma em outro lugar é a mesma geometria (a posição é da
         malha: a "matriz por instância"); sem c, as absolutas */
      var h1 = -2128831035, h2 = -1640531527, i, v, x, a = ml.pos, n = a.length, c0 = c ? c[0] : 0, c1 = c ? c[1] : 0, c2 = c ? c[2] : 0;
      for (i = 0; i < n; i += 3) {
        x = (a[i] - c0) * 100000; v = (x >= 0 ? x + 0.5 : x - 0.5) | 0; h1 = Math.imul(h1 ^ v, 16777619); h2 = Math.imul(h2 + v, -2048144789) ^ (h2 >>> 13);
        x = (a[i + 1] - c1) * 100000; v = (x >= 0 ? x + 0.5 : x - 0.5) | 0; h1 = Math.imul(h1 ^ v, 16777619); h2 = Math.imul(h2 + v, -2048144789) ^ (h2 >>> 13);
        x = (a[i + 2] - c2) * 100000; v = (x >= 0 ? x + 0.5 : x - 0.5) | 0; h1 = Math.imul(h1 ^ v, 16777619); h2 = Math.imul(h2 + v, -2048144789) ^ (h2 >>> 13);
      }
      a = ml.nrm; n = a.length;
      for (i = 0; i < n; i++) { x = a[i] * 1000; v = (x >= 0 ? x + 0.5 : x - 0.5) | 0; h1 = Math.imul(h1 ^ v, 16777619); h2 = Math.imul(h2 + v, -2048144789) ^ (h2 >>> 13); }
      a = ml.idx; n = a.length;
      for (i = 0; i < n; i++) { v = a[i] | 0; h1 = Math.imul(h1 ^ v, 16777619); h2 = Math.imul(h2 + v, -2048144789) ^ (h2 >>> 13); }
      return ml.pos.length + (ml.esc ? "e" : ":") + ml.idx.length + ":" + (h1 >>> 0).toString(36) + ":" + (h2 >>> 0).toString(36);
    },
    /* a GRAVAÇÃO do fabricante (faixa com uv + textura de canvas em cache por texto; js/biminstgeoreal-agua.js) */
    _malhaDecal: function (THREE, pt) { var RA = global.HidGeoRealAgua; return RA && RA.malhaDecal ? RA.malhaDecal(THREE, pt) : null; },
    _malhaG: function (THREE, ml, mat) {
      var C = this._geoCache && this._geoCache.THREE === THREE ? this._geoCache : null, chave = null;
      var n = ml.pos.length / 3, mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity], i, k;
      for (i = 0; i < n; i++) for (k = 0; k < 3; k++) { var v = ml.pos[i * 3 + k]; if (v < mn[k]) mn[k] = v; if (v > mx[k]) mx[k] = v; }
      var c = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];
      if (C && ml.pos && ml.nrm && ml.idx) {
        chave = this._chaveMalha(ml, c);
        var e = C.m.get(chave);
        if (e) {
          e.ger = C.ger; C.reusos++;
          var m0 = new THREE.Mesh(e.g, mat); m0.position.set(c[0], c[1], c[2]);   /* a geometria é a da forma; o lugar é desta peça */
          if (mat && (mat.metalness > 0.5 || mat.map || mat.userData.hidAcabamento)) m0.userData.instPorMat = true;   /* PEÇA COMPLETA: ver abaixo (a do cache também — antes a marcação reaproveitada perdia a marca e caía no mesclado por cor) */
          return m0;
        }
      }
      var pos = new Float32Array(n * 3);
      for (i = 0; i < n; i++) for (k = 0; k < 3; k++) pos[i * 3 + k] = ml.pos[i * 3 + k] - c[k];
      var g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(ml.nrm), 3));
      if (ml.uv && ml.uv.length === n * 2) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(ml.uv), 2));   /* a faixa da marcação do fabricante (js/biminstgeoreal.js) */
      if (ml.esc && ml.esc.length === n) g.setAttribute("hidEsc", new THREE.BufferAttribute(new Float32Array(ml.esc), 1));   /* a sombra de contato da peça feita da foto */
      g.setIndex(ml.idx);
      g.computeBoundingBox(); g.computeBoundingSphere();
      if (chave) { g.userData.instGeoCache = true; C.m.set(chave, { g: g, c: c, ger: C.ger }); C.novas++; }
      var m = new THREE.Mesh(g, mat); m.position.set(c[0], c[1], c[2]);
      /* peça METÁLICA (latão, cromado, cobre) e a MARCAÇÃO com textura: o mesclado por cor de vértice apagaria o reflexo e as
         letras. ⚠ PEÇA COMPLETA (07/11/2026): antes ganhavam famPremium e cada uma era desenhada por si — UMA chamada de desenho
         por peça (no prédio de 12 pavimentos, milhares). Agora instPorMat: o js/bim.js (agregarModelo) as junta numa malha por
         MATERIAL (a mesma textura/reflexo, uma chamada para todas) e a peça sozinha só volta a se desenhar quando o material
         dela muda (realce, raio-X) ou ela some. */
      if (mat && (mat.metalness > 0.5 || mat.map || mat.userData.hidAcabamento)) m.userData.instPorMat = true;
      return m;
    },
    /* MARCAÇÃO DO FABRICANTE (06/11/2026): a textura das letras em relevo (js/biminstgeoreal.js canvasMarca) sobre a faixa fina
       da peça; cache por texto, cor e proporção. No modo de cor por SISTEMA a marcação sai (a peça vira a cor do sistema). */
    _matMarca: function (THREE, pt) {
      var RL = global.HidGeoReal, k = "marca|" + pt.texto + "|" + pt.cor + "|" + Math.round((pt.aspecto || 4) * 10) + (pt.impressa ? "|i" : "");
      if (this._mats[k]) return this._mats[k];
      var cv = RL && RL.canvasMarca ? RL.canvasMarca(pt.texto, pt.cor, pt.aspecto || 4, pt.impressa) : null; if (!cv) return null;
      var tx = new THREE.CanvasTexture(cv); tx.anisotropy = 4; if (THREE.sRGBEncoding) tx.encoding = THREE.sRGBEncoding;
      var M = new THREE.MeshStandardMaterial({ map: tx, transparent: true, alphaTest: 0.04, depthWrite: false, roughness: 0.42, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      M.envMapIntensity = 0.5; M.name = "inst:marca";
      this._mats[k] = M; return M;
    },
    malhas: function (st, famAval, THREE) {
      /* PROJETO INTELIGENTE (js/hidkitui.js): o kit do aparelho que entrou, mudou ou saiu — roda FORA do replay (setTimeout) */
      try { if (global.HidKitUI && global.HidKitUI.aoReconstruir) global.HidKitUI.aoReconstruir(st, famAval); } catch (eKit) {}
      try { if (global.HidPontasUI) global.HidPontasUI.aoReconstruir(); } catch (ePon) {}   /* PONTAS SOLTAS (pedido 276, js/hidpontasui.js): o anel em cada ponta sem ligação */
      try { if (global.HidPiscinaUI && global.HidPiscinaUI.aoReconstruir) global.HidPiscinaUI.aoReconstruir(st, famAval); } catch (ePisc) {}   /* PISCINA: casa de máquinas arrastada refaz os tubos (js/hidpiscinaui.js) */
      if (!this._previaHidro()) return this._malhasMaster(st, famAval, THREE);   /* P8: sem a prévia hidro, o desenho do master */
      var I = BI(), self = this, out = []; if (!I || !THREE || !st || !st.instalacoes) return out;
      try { this._geoGeracao(THREE); } catch (eG) { this._geoCache = null; }   /* FLUIDEZ: cache de geometria */
      var BV = global.BIM, R = (I.redeDesenho && BV && BV.familiaVersao) ? I.redeDesenho(st, famAval, BV.familiaVersao()) : I.rede(st, famAval), Y = new THREE.Vector3(0, 1, 0), G = global.HidGeo;   /* VELOCIDADE: a rede do desenho, uma vez por estado (BimInst.redeDesenho) */
      var discDe = function (s) { var g = I.SISTEMAS[s].grupo; return g === "eletrica" || g === "bandeja" ? "eletrica" : (g === "ar" ? "climatizacao" : "hidraulica"); };
      var ifcTubo = function (s) { var g = I.SISTEMAS[s].grupo; return g === "eletrica" || g === "bandeja" ? "IFCCABLECARRIERSEGMENT" : (g === "ar" ? "IFCDUCTSEGMENT" : "IFCPIPESEGMENT"); };
      var ifcCx = function (s) { var g = I.SISTEMAS[s].grupo; return g === "eletrica" || g === "bandeja" ? "IFCCABLECARRIERFITTING" : (g === "ar" ? "IFCDUCTFITTING" : "IFCPIPEFITTING"); };   /* P12: eletrocalha */
      /* NÍVEL DE DETALHE da vista (js/biminstnivel.js): Baixo = linha única + símbolos; Médio = linha única + peças
         sólidas menos detalhadas; Alto = tudo em 3D. ⚠ Só a REPRESENTAÇÃO muda: id, nome, SINAPI e qto de cada
         elemento saem iguais nos três (o orçamento do modelo não pode depender do nível da vista). */
      var NV = global.BimInstNivel, nivel = NV && this.nivelCena ? NV.norm(this.nivelCena(), "alto") : "alto";
      var unif = NV && nivel !== "alto" ? NV.unifilar(R, nivel, { escala: NV.ESCALA_PADRAO }) : null, segsDe = {};
      if (unif) unif.segs.forEach(function (sg) { (segsDe[sg.id] = segsDe[sg.id] || []).push(sg); });
      this._nivelFeito = nivel; this._segsDe = segsDe;
      /* LOD: o Médio é sempre o "longe" (menos lados); o Alto é SEMPRE a peça completa ("perto": forma do produto e a gravação
         do fabricante), em qualquer tamanho de modelo.
         ⚠ PEÇA COMPLETA (07/11/2026, pedido do Rogério: "sempre mostrem para mim em 3D e em qualquer vista a peça modelada
         corretamente, não a mais simples"). Até a 1.2.260 o modelo com mais de 700 tubos + conexões caía SOZINHO para o
         "longe" — o prédio de 12 pavimentos aparecia com peças de 8 lados e sem gravação, mesmo com a vista em Alto. O que
         pesava não era a peça: era a gravação desenhada uma a uma (1 chamada de desenho por peça). Com ela mesclada por
         material (js/bim.js agregarModelo, instPorMat) o "perto" do prédio custa menos que o "longe" de antes
         (tools/medir-hid-memoria.js). O nível escolhido na vista continua mandando; NADA rebaixa sozinho. Modelo pesado ou
         aparelho fraco recebe AVISO com o botão "Usar nível Médio" (_avisoPeso, abaixo; no Chromium o js/memvigia.js também
         alivia e avisa no pico de memória) — nunca a peça simplificada calada. */
      this._lod = nivel === "medio" ? "longe" : "perto";
      var lodEle = nivel !== "alto" ? "longe" : "perto";   // eletrica-v2 L6/revisão B7: só o eletroduto (material elet_*) liso no Baixo e no Médio; o hidro fica como no master
      var lod = this._lod, porId = {}, recuos = {}, cxGeo = {}, bolsasT = {}, deslocsT = {};
      this.semPecaCx = [];   /* as conexões sem peça de catálogo desta montagem (o auditor lê) */
      var baixo = nivel === "baixo";
      var papel = function (ms, p) { (ms || []).forEach(function (mm) { mm.userData.instPapel = p; mm.userData.instNivel = nivel; }); return ms; };
      R.trechos.forEach(function (t) { porId[t.id] = t; });
      /* 1) CONEXÕES por nó (joelho + redução no mesmo ponto = um joelho e uma bucha), com os eixos reais dos tubos.
         Cada uma diz quanto o tubo ENCURTA para entrar na bolsa dela (recuos[trecho:ponta]). */
      if (G && !baixo) {   /* no Baixo a conexão é símbolo: a forma (e o recuo do tubo na bolsa) não se calcula */
        var nos = {}, ordem = [];
        R.conexoes.forEach(function (c) { var k = c.x + "," + c.y + "," + c.z + "|" + c.sistema; if (!nos[k]) { nos[k] = []; ordem.push(k); } nos[k].push(c); });
        ordem.forEach(function (k) {
          var lista = nos[k], M = I.MATERIAIS[lista[0].material] || {}, r = null;
          if (M.secao) return;
          try { r = G.no(lista, porId, { lod: lod, tol: I.TOL, marcacao: lod === "perto" }); } catch (eNo) { r = null; }   /* marcacao: a gravação do fabricante nas conexões de água (só no Alto) */
          if (!r) return;
          r.pecas.forEach(function (pc) { cxGeo[pc.id] = pc; });
          Object.keys(r.recuos).forEach(function (kk) { recuos[kk] = Math.max(recuos[kk] || 0, r.recuos[kk]); });
          Object.keys(r.bolsas || {}).forEach(function (kk) { bolsasT[kk] = r.bolsas[kk]; });
          Object.keys(r.deslocs || {}).forEach(function (kk) { deslocsT[kk] = r.deslocs[kk]; });   /* redução excêntrica de esgoto: o tubo menor desce até a bolsa dela */   /* RODADA 2: o tubo de jusante recebe a PONTA do joelho/tê/junção de esgoto na bolsa dele */
        });
      }
      /* 2) PEÇAS (ralo, caixa sifonada): bocas na direção e na altura dos tubos ligados; o tubo para no fundo da bolsa */
      var pecaGeo = {};
      if (G && !baixo) R.pecas.forEach(function (k) {
        var P = I.PECAS[k.peca]; if (!P || P.sistemas[0] === "eletrica" || !/^(ralo_|caixa_sifonada|caixa_inspecao|terminal_ventilacao)/.test(k.peca)) return;
        var lig = R.ligacoes.filter(function (l) { return l.tipo === "peca" && l.alvo === k.id; }).map(function (l) {
          var t = porId[l.trecho]; if (!t) return null;
          var d1 = Math.hypot(t.p1.x - l.x, t.p1.y - l.y, t.p1.z - l.z), d2 = Math.hypot(t.p2.x - l.x, t.p2.y - l.y, t.p2.z - l.z), lado = d1 <= d2 ? 0 : 1;
          var e = lado ? t.p2 : t.p1, f = lado ? t.p1 : t.p2;
          return { trecho: t.id, lado: lado, dn: t.dn, ponto: e, dir: [f.x - e.x, f.y - e.y, f.z - e.z], saida: f.y < e.y - 1e-4 && Math.abs(f.y - e.y) < Math.hypot(f.x - e.x, f.z - e.z) };
        }).filter(Boolean);
        var g = null; try { g = k.peca === "caixa_inspecao" ? (global.HidCI ? global.HidCI.geo(k, lig, { lod: lod }) : null) : k.peca === "terminal_ventilacao" ? (global.HidVentGeo ? global.HidVentGeo.terminal(k, { lod: lod }) : null) : G.peca(k, lig, { lod: lod }); } catch (ePc) { g = null; }   /* a caixa de inspeção = o produto da ficha (js/hidcigeo.js) */
        if (!g) return;
        pecaGeo[k.id] = g;
        g.portas.forEach(function (p) {
          var t = porId[p.trecho]; if (!t) return;
          var E = p.lado ? t.p2 : t.p1, F = p.lado ? t.p1 : t.p2, u = [F.x - E.x, F.y - E.y, F.z - E.z], L = Math.hypot(u[0], u[1], u[2]); if (!(L > 0)) return;
          u = [u[0] / L, u[1] / L, u[2] / L];
          var kk = null;
          if (p.raio != null) {   /* |(E + u·k − C) no plano| = raio */
            var ex = E.x - p.centro[0], ez = E.z - p.centro[2], a = u[0] * u[0] + u[2] * u[2], b = ex * u[0] + ez * u[2], c = ex * ex + ez * ez - p.raio * p.raio;
            if (a > 1e-9 && b * b - a * c >= 0) kk = (-b + Math.sqrt(b * b - a * c)) / a;
          } else if (p.recuoAbs && Math.abs(u[1]) > 1e-6) kk = (p.recuoAbs[1] - E.y) / u[1];
          if (kk != null && kk > 0 && kk < L - 0.01) { var key = p.trecho + ":" + p.lado; recuos[key] = Math.max(recuos[key] || 0, kk); }
        });
      });
      /* PONTO DE ÁGUA: o tubo de PVC soldável de água que chega num aparelho termina no JOELHO 90° COM BUCHA DE LATÃO (o azul, a rosca virada para fora da
         parede) ou, com o tubo chegando de frente para a saída do ponto, no ADAPTADOR SOLDÁVEL CURTO. ⚠ A DECISÃO É DO MOTOR (js/biminst.js pontoAguaDe →
         ligacao.pontoAgua): o 3D só desenha o que o quantitativo conta (27/10/2026, frente 1b-ii — antes o joelho era sempre desenhado e nunca contado). A boca de
         rosca sai na direção do aparelho (pontoAgua.saida). Aparelho sem rosca na tabela, válvula, CPVC/PPR: sem peça desenhada. */
      var pontosAgua = [];
      if (G && !baixo) R.ligacoes.forEach(function (l) {
        var pa = l.pontoAgua; if (l.tipo !== "aparelho" || !pa || pa.material !== "pvc_soldavel") return;
        var t = porId[l.trecho]; if (!t || t.material !== "pvc_soldavel" || !/^agua_/.test(t.sistema)) return;
        var d1 = Math.hypot(t.p1.x - l.x, t.p1.y - l.y, t.p1.z - l.z), d2 = Math.hypot(t.p2.x - l.x, t.p2.y - l.y, t.p2.z - l.z), lado = d1 <= d2 ? 0 : 1;
        var E = lado ? t.p2 : t.p1, F = lado ? t.p1 : t.p2, u = [F.x - E.x, F.y - E.y, F.z - E.z], Lu = Math.hypot(u[0], u[1], u[2]); if (!(Lu > 0.05)) return;
        u = [u[0] / Lu, u[1] / Lu, u[2] / Lu];
        var cj = G.cotasConexao("pvc_soldavel", "luva", t.dn), reg = (((global.HidGeoDados || {}).conexoes || {}).pvc_soldavel || {})[pa.tipo] || {}, kk = pa.chave && reg[pa.chave] ? pa.chave : null;
        var key = t.id + ":" + lado;
        /* com a medida TIGRE da peça (js/biminstgeoreal-agua.js), o comprimento e a bolsa dela: a porta acompanha a peça */
        var pTg = global.HidGeoRealAgua && global.HidGeoRealAgua.pontoAgua ? global.HidGeoRealAgua.pontoAgua(pa.tipo, t.dn) : null;
        if (pa.tipo === "adaptador" || pa.tipo === "luva_bucha") {
          var La = pTg && pTg.L ? pTg.L : kk ? reg[kk].L : (pa.tipo === "luva_bucha" ? cj.pb * 2 + 6 : G.PROP.z90(cj.de, cj.pb) * 2), FcA = [E.x + u[0] * La / 1000, E.y + u[1] * La / 1000, E.z + u[2] * La / 1000], gA = null;
          try { gA = G.pecaSimples(pa.tipo, "pvc_soldavel", t.dn, FcA, [-u[0], -u[1], -u[2]], { lod: lod, marcacao: lod === "perto" }); } catch (eA) { gA = null; }
          if (!gA) return;
          recuos[key] = Math.max(recuos[key] || 0, (La - (pTg && pTg.pb ? pTg.pb : cj.pb)) / 1000);
          pontosAgua.push({ id: "pa:" + l.alvo, g: gA, sistema: t.sistema, rot: (pa.tipo === "luva_bucha" ? "Luva soldável com bucha de latão " : "Adaptador soldável curto ") + (kk ? kk.replace("x", " × ") + "\"" : "DN " + t.dn + " (cota a conferir)") });
          return;
        }
        var fr = pa.saida ? [pa.saida[0], pa.saida[1], pa.saida[2]] : null; if (!fr) return;
        var dt = fr[0] * u[0] + fr[1] * u[1] + fr[2] * u[2]; fr = [fr[0] - u[0] * dt, fr[1] - u[1] * dt, fr[2] - u[2] * dt];
        var Lf = Math.hypot(fr[0], fr[1], fr[2]); if (!(Lf > 1e-3)) return; fr = [fr[0] / Lf, fr[1] / Lf, fr[2] / Lf];
        var z = pTg && pTg.z ? pTg.z : kk ? reg[kk].z : G.PROP.z90(cj.de, cj.pb), Fc = [E.x + u[0] * z / 1000, E.y + u[1] * z / 1000, E.z + u[2] * z / 1000];
        var gj = null; try { gj = G.pecaSimples("joelho_bucha", "pvc_soldavel", t.dn, Fc, [-u[0], -u[1], -u[2]], { saida: fr, lod: lod, marcacao: lod === "perto" }); } catch (eJ) { gj = null; }
        if (!gj) return;
        recuos[key] = Math.max(recuos[key] || 0, (z - (pTg && pTg.pb ? pTg.pb : cj.pb)) / 1000);
        pontosAgua.push({ id: "pa:" + l.alvo, g: gj, sistema: t.sistema, rot: kk ? "Joelho 90° soldável com bucha de latão " + kk.replace("x", " × ") + "\"" : "Joelho 90° soldável com bucha de latão DN " + t.dn + " (cota a conferir)" });
      });
      /* JUNTA DIRETA (07/11/2026, js/biminst.js juntasDaPonta): o trecho curto que sai da ponta do joelho/curva de esgoto não tem tubo — a ponta
         entra direto na bolsa da peça seguinte; o tubo some dentro dela (o tuboBruto deixa 2 mm, escondidos) */
      if (G && !baixo) (R.juntas || []).forEach(function (j) {
        if (!j || j.junta !== "direta") return; var t = porId[j.trecho]; if (!t) return;
        var Lj = Math.hypot(t.p2.x - t.p1.x, t.p2.y - t.p1.y, t.p2.z - t.p1.z), k0 = j.trecho + ":" + j.lado, k1 = j.trecho + ":" + (j.lado ? 0 : 1);
        recuos[k0] = Math.max(recuos[k0] || 0, Lj - (recuos[k1] || 0));
      });
      var livres = {};
      R.pontasLivres.forEach(function (p) { var t = porId[p.trecho]; if (!t) return; livres[p.trecho + ":" + (Math.hypot(t.p1.x - p.x, t.p1.y - p.y, t.p1.z - p.z) < 0.03 ? 0 : 1)] = true; });
      var corFn = null; if (self.modoCor === "sistema" && global.HidCores) { try { corFn = global.HidCores.mapa(R, st); } catch (eFn) { corFn = null; } }   /* cor da função, a mesma da prancha */
      /* 3) TUBOS: DE e espessura reais, encurtados na bolsa, ponta chanfrada onde fica à vista, luva/bolsa a cada barra */
      R.trechos.forEach(function (t) {
        var a = new THREE.Vector3(t.p1.x, t.p1.y, t.p1.z), b = new THREE.Vector3(t.p2.x, t.p2.y, t.p2.z), u = b.clone().sub(a), L = u.length(); if (!(L > 0)) return;
        u.normalize();
        var M = I.MATERIAIS[t.material], m, corV = (self._corVerif && self._corVerif[t.id]) || (corFn && corFn[t.id]) || null, extra = [];
        var repT = unif ? NV.representacao({ classe: M.secao === "retangular" ? "duto" : "tubo" }, nivel) : null;
        if (repT && repT.modo === "linha") {   /* NÍVEL: linha única na pena e cor do sistema (a da verificação vence) */
          var lm = self._linhaMalhas(THREE, t.id, corV);
          m = lm[0] || null; extra = lm.slice(1);
        } else if (M.secao === "retangular") {
          m = new THREE.Mesh(new THREE.BoxGeometry(t.larg, t.alt, L), G ? self._matPeca(THREE, t.material, t.sistema, "corpo", corV) : self._mat(THREE, I.SISTEMAS[t.sistema].cor));
          var w = Math.abs(u.y) > 0.99 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3().crossVectors(Y, u).normalize(), v = new THREE.Vector3().crossVectors(u, w);
          m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(w, v, u));
          m.position.copy(a).add(b).multiplyScalar(0.5);
        } else if (G) {
          var tg = G.tubo(t, { recuo1: recuos[t.id + ":0"] || 0, recuo2: recuos[t.id + ":1"] || 0, livre1: !!livres[t.id + ":0"], livre2: !!livres[t.id + ":1"], bolsaAtras1: bolsasT[t.id + ":0"], bolsaAtras2: bolsasT[t.id + ":1"], desloc1: deslocsT[t.id + ":0"], desloc2: deslocsT[t.id + ":1"], lod: /^elet_/.test(String(t.material || "")) ? lodEle : lod, marcacao: lod === "perto" });   // eletrica-v2 B7: só o eletroduto usa o lodEle
          m = self._malhaG(THREE, tg.partes[0].malha, self._matPeca(THREE, t.material, t.sistema, "corpo", corV));   /* HIDROSSANITÁRIO: cor por verificação (ok / não verificado / reprovado) */
          tg.partes.slice(1).forEach(function (pt) {
            if (pt.decal) { var mxD = self.modoCor === "sistema" || corV ? null : self._malhaDecal(THREE, pt); if (mxD) extra.push(mxD); return; }   /* cor por sistema / de verificação: a gravação da água sai, como a do esgoto */
            if (pt.papel === "marca") { var mmT = self.modoCor === "sistema" || corV ? null : self._matMarca(THREE, pt); if (mmT) { var mgT = self._malhaG(THREE, pt.malha, mmT); mgT.userData.semIfc = true; extra.push(mgT); } return; }   /* a marcação impressa do tubo (Alto) */
            extra.push(self._malhaG(THREE, pt.malha, self._matPeca(THREE, t.material, t.sistema, pt.papel, null)));
          });   /* anel de borracha das bolsas de emenda */
        } else {
          var r = Math.max(t.dn / 2000, 0.008);
          m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 14, 1, false), self._mat(THREE, corV || I.SISTEMAS[t.sistema].cor));
          m.quaternion.setFromUnitVectors(Y, u);
          m.position.copy(a).add(b).multiplyScalar(0.5);
        }
        var sp = I.sinapiDe({ peca: "tubo", sistema: t.sistema, material: t.material, aplicacao: t.aplicacao, dn: t.material === "duto_chapa" ? "-" : t.dn, pn: t.pn, classe: t.classe, iso: t.iso, bitola: t.bitola, larg: t.larg, alt: t.alt });
        out.push({ id: t.id, ifc: ifcTubo(t.sistema), malhas: papel((m ? [m] : []).concat(extra), "tubo"), disciplina: discDe(t.sistema), codigo: sp.codigo || null,
                   nome: I.SISTEMAS[t.sistema].nome + " · " + (M.secao === "retangular" ? Math.round(t.larg * 100) + "×" + Math.round(t.alt * 100) + " cm" : "DN " + t.dn) + " · " + M.nome + " (" + t.id + ")",
                   qto: { comprimento: t.comprimento, contagem: 1 } });
      });
      R.conexoes.forEach(function (c) {
        var gx = cxGeo[c.id], ms;
        if (baixo) ms = self._linhaMalhas(THREE, c.id, null);   /* NÍVEL Baixo: o símbolo unifilar (joelho = só o vértice: nenhuma malha) */
        else if (gx) ms = gx.partes.map(function (pt) {
          if (pt.decal) return self.modoCor === "sistema" ? null : self._malhaDecal(THREE, pt);
          if (pt.papel === "marca") { var mm = self.modoCor === "sistema" ? null : self._matMarca(THREE, pt); if (!mm) return null; var mgC = self._malhaG(THREE, pt.malha, mm); mgC.userData.semIfc = true; return mgC; }   /* a faixa do fabricante é só textura da tela: não vai ao IFC/SketchUp */
          /* ⚠ CONEXÃO DE ÁGUA EM MARROM (14/11/2026 — o Rogério: "o tubo fica azul e as conexões de marrom", como na folha de referência): no modo
             "cor por sistema" a conexão de água fria/quente fica no MATERIAL dela (o PVC soldável marrom); só o tubo leva o azul do sistema */
          return self._malhaG(THREE, pt.malha, self._matPeca(THREE, c.material, c.sistema, pt.papel, null, /^agua/.test(String(c.sistema))));
        }).filter(Boolean);
        else if (G && G.JUNTA && G.JUNTA[c.material] && !(I.MATERIAIS[c.material] || {}).secao) {
          /* ⚠ CONEXÃO SEM PEÇA DE CATÁLOGO (15/11/2026, print do Rogério: "cubo cinza" no nó de três tubos): o cubo lia como peça da obra e escondia o defeito. Agora
             a conexão que o motor não soube desenhar sai como um TOCO fino e vazado, cor de alerta, com o nome dizendo o que fazer, e entra na lista do auditor
             (self.semPecaCx). Nunca mais um bloco calado. */
          var rA = Math.max((c.dn || 40) / 2000, 0.012) * 1.25, mA2 = new THREE.Mesh(new THREE.CylinderGeometry(rA, rA, rA * 3, 16, 1, true), self._mat(THREE, 0xe03131));
          mA2.position.set(c.x, c.y, c.z); ms = [mA2]; (self.semPecaCx = self.semPecaCx || []).push({ id: c.id, nome: c.nome, dn: c.dn });
        }
        else {   /* duto, eletrocalha ou material sem família de junta: um bloco do tamanho da seção (nunca mais a bolota) */
          var porT = (c.ramos || []).map(function (id) { return porId[id]; }).filter(Boolean)[0], s0 = porT && porT.larg ? Math.max(porT.larg, porT.alt) * 1.08 : Math.max((c.dn || 40) / 1000, 0.016) * 1.3;
          var mb = new THREE.Mesh(new THREE.BoxGeometry(s0, porT && porT.alt ? porT.alt * 1.08 : s0, s0), G ? self._matPeca(THREE, c.material, c.sistema, "corpo", null, /^agua/.test(String(c.sistema))) : self._mat(THREE, I.SISTEMAS[c.sistema].cor));
          mb.position.set(c.x, c.y, c.z); ms = [mb];
        }
        out.push({ id: c.id, ifc: ifcCx(c.sistema), malhas: papel(ms, "conexao"), disciplina: discDe(c.sistema), nome: c.nome + " DN " + c.dn + (c.dn2 ? " × " + c.dn2 : "") + (c.forcada ? " (conexão escolhida" : " (conexão automática") + (!gx && !baixo && G && G.JUNTA && G.JUNTA[c.material] && !(I.MATERIAIS[c.material] || {}).secao ? "; CONEXÃO SEM PEÇA DE CATÁLOGO NESTE NÓ — reveja o traçado" : "") + (gx && gx.aConferir ? "; forma com cota a conferir" : "") + ")", qto: { contagem: 1 }, derivada: true });
      });
      R.pecas.forEach(function (k) {
        var P = I.PECAS[k.peca], cor = P.sistemas[0] === "eletrica" ? I.COR_CAIXA_ELETRICA : I.SISTEMAS[k.sistema].cor, ms, gp = pecaGeo[k.id];
        if (baixo) ms = self._linhaMalhas(THREE, k.id, null);   /* NÍVEL Baixo: o contorno */
        else if (gp) {
          /* pendências finais (18/10/2026): a caixa de 0,60 m é de ALVENARIA ou de CONCRETO (a tampa de concreto ou o tampão de ferro) */
          var matCx = gp.tipoCaixa === "alvenaria" ? "alvenaria" : (gp.tipoCaixa === "premoldado" ? "concreto" : "pvc_esgoto");
          /* a caixa da TIGRE sai na cor do produto: corpo cinza-azulado e tampa preta (a foto da ficha), em qualquer modo de cor */
          if (gp.tipoCaixa === "tigre" || gp.tipoCaixa === "pvc300" && gp.partes[0] && gp.partes[0].cor != null) ms = gp.partes.map(function (pt) { var mT = self._malhaG(THREE, pt.malha, self._matProduto(THREE, pt.mat, pt.cor != null ? pt.cor : pt.papel === "grelha" ? 0x2b2d30 : 0x5a687a)); mT.userData.corProduto = true; return mT; });
          else ms = gp.partes.map(function (pt) { var mC = self._malhaG(THREE, pt.malha, self._matPeca(THREE, matCx, k.sistema, pt.papel === "puxador" ? "ferro" : (pt.papel === "grelha" || pt.papel === "ferro" || pt.papel === "tampaConcreto" || pt.papel === "tijolo" ? pt.papel : "corpo"), null, true)); if (/^(tijolo|tampaConcreto|ferro|puxador)$/.test(pt.papel)) mC.userData.corProduto = true; if (pt.semArestas) mC.userData.semArestas = 1; return mC; });
        }
        else if (P.sistemas[0] === "eletrica" && (ms = self._caixaFam(k, famAval, THREE))) { /* eletrica-v2: caixa da família */ }
        else {
          var m;
          if (P.forma === "caixa") { m = new THREE.Mesh(new THREE.BoxGeometry(P.w, P.hh, P.d), self._mat(THREE, cor)); m.position.set(k.x, k.y, k.z); m.rotation.y = k.rotY || 0; }
          else { var hh = P.profVariavel && k.prof ? k.prof : P.h; m = new THREE.Mesh(new THREE.CylinderGeometry(P.r, P.r, hh, 18), self._mat(THREE, cor)); m.position.set(k.x, k.peca === "caixa_octogonal" ? k.y + hh / 2 : k.y - hh / 2, k.z); }   /* octogonal: boca no y, corpo para cima (dentro da laje) */   /* caixa de inspeção: o corpo até o fundo (prof da instância) */
          ms = [m];
        }
        out.push({ id: k.id, ifc: P.ifc, malhas: papel(ms, "peca"), disciplina: P.sistemas[0] === "eletrica" ? "eletrica" : "hidraulica", nome: P.nome + (k.dn && k.dn !== "-" ? " " + k.dn.replace(/x/g, "×") : "") + " (" + k.id + ")", qto: { contagem: 1 } });
        /* a caixa de inspeção do produto (js/hidcigeo.js): cada PROLONGADOR é um elemento — entra no quantitativo com o código e o corte */
        if (gp && gp.extras && !baixo) gp.extras.forEach(function (x) { out.push({ id: k.id + "-" + x.suf, ifc: "IFCPIPEFITTING", malhas: papel([self._malhaG(THREE, x.malha, x.cor != null ? self._matProduto(THREE, x.mat, x.cor) : self._matPeca(THREE, "pvc_esgoto", k.sistema, "corpo", null, true))], "peca"), disciplina: "hidraulica", nome: x.nome, qto: { contagem: 1, comprimento: x.comprimento_mm / 1000 }, derivada: true }); });
      });
      pontosAgua.forEach(function (pa) {
        out.push({ id: pa.id, ifc: "IFCPIPEFITTING", malhas: papel(pa.g.partes.map(function (pt) { return pt.decal ? self._malhaDecal(THREE, pt) : self._malhaG(THREE, pt.malha, self._matPeca(THREE, "pvc_soldavel", pa.sistema, pt.papel, null)); }).filter(Boolean), "pontoAgua"), disciplina: "hidraulica",
                   nome: pa.rot + " — ponto de água (acabamento da ligação; ainda fora do quantitativo)", qto: { contagem: 1 }, derivada: true });
      });
      /* o PONTO DE LIGAÇÃO dos aparelhos: um anel discreto, só enquanto uma ferramenta de traçado está armada (é o
         alvo do clique); fora dela não poluía a vista com bolinhas. Faz parte da família (o clique seleciona a louça). */
      if (this.cfg) R.conectores.forEach(function (k) {
        var m;
        if (G) m = self._malhaG(THREE, G.marcador([k.x, k.y, k.z], [0, 1, 0], Math.max(0.006, (k.dn || 20) / 2600), { lod: lod }).partes[0].malha, self._matAp(THREE, G.aparencia(null, null, "ligacao"), I.SISTEMAS[k.sistema].cor));
        else { m = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 6), self._mat(THREE, I.SISTEMAS[k.sistema].cor)); m.position.set(k.x, k.y, k.z); }
        m.userData.marcador = true;   /* RENDER: marcador de tela, não é peça (js/bimrender.js pula) */
        out.push({ id: k.famInst, malhas: [m], marcador: true });
      });
      /* P12: acessórios (o corpo da família, no eixo do tubo) e as desconexões marcadas */
      try { this.malhasP12(R, famAval, THREE).forEach(function (x) { out.push(x); }); } catch (eP12) {}
      try { this._malhasReferencia(st, THREE).forEach(function (x) { out.push(x); }); } catch (eRf) {}   /* F3: a linha de referência (marcador) */
      /* ⚠ O SISTEMA DE CADA MALHA TAMBÉM AQUI (17/12/2026 — o Rogério no HID-R00 (13): "as cores que estão saindo plotadas estão erradas"): este
         caminho (prévia hidro, níveis Baixo/Médio/Alto) gravava só o PAPEL; o instSis só nascia no _malhasMaster. A foto das pranchas (js/bim.js
         _fotoIso, sisFoto) lê instSis e, sem ele, o tubo caía em "outros" e saía no cinza translúcido da LOUÇA — isométricos inteiros sem o azul da
         água fria e o verde do esgoto. O id da peça extra ("<id>-<sufixo>") herda o sistema do id base; quem já tem instSis não é tocado. */
      try {
        var sisIdP = {}; ["trechos", "conexoes", "pecas", "acessorios"].forEach(function (g) { (R && R[g] || []).forEach(function (x) { if (x && x.id != null && x.sistema) sisIdP[String(x.id)] = x.sistema; }); });
        out.forEach(function (el) { if (!el || el.marcador) return; var id = String(el.id), ss = sisIdP[id]; if (!ss && id.lastIndexOf("-") > 0) ss = sisIdP[id.slice(0, id.lastIndexOf("-"))];
          if (ss) (el.malhas || []).forEach(function (mm) { if (mm && mm.userData) { if (!mm.userData.instSis) mm.userData.instSis = ss; mm.userData.instTr = sisIdP[id] ? id : id.slice(0, id.lastIndexOf("-")); } }); });   /* instTr: de qual trecho é a malha (a prancha pinta a linha pela função) */
      } catch (eSis) {}
      this._ultimaRede = R;
      if (nivel === "alto") { try { this._avisoPeso(out); } catch (eAv) {} }
      return out;
    },
    /* ⚠ PEÇA COMPLETA — O ALTO PESADO AVISA, NÃO REBAIXA (revisão de 07/11/2026, decisão do coordenador). O Alto é o padrão
       (js/biminstnivel.js) e nada cai sozinho para o "longe". Mas celular e máquina fraca não têm o vigia de memória
       (performance.memory só existe no Chromium; Safari e Firefox cairiam calados). Então, UMA vez por sessão, quando o aparelho
       é fraco (a mesma regra das texturas: js/bimtextura.js aparelhoFraco — memória < 4 GB ou toque com tela < 1000 px) e as
       instalações passam de AVISO_TRI_FRACO triângulos, ou quando passam de AVISO_TRI em qualquer aparelho, aparece um aviso
       com o botão "Usar nível Médio" — a pessoa escolhe. Medido (tools/medir-hid-memoria.js, 07/11/2026): o prédio de 12
       pavimentos (1.123 trechos + 1.375 conexões) dá 3,6 M triângulos no Alto, 98 MB de heap e ~180 MB de geometria — roda
       num PC comum; AVISO_TRI fica acima dele. No aparelho fraco, 300 mil é um banheiro grande: acima disso ele avisa. */
    AVISO_TRI: 4e6,
    AVISO_TRI_FRACO: 3e5,
    _aparelho: function () {
      var a = { memoria: 0, toque: false, telaMax: 0 };
      try { a.memoria = +global.navigator.deviceMemory || 0; } catch (e) {}
      try { a.toque = !!(global.matchMedia && global.matchMedia("(pointer: coarse)").matches); } catch (e) {}
      try { a.telaMax = Math.max(global.screen.width || 0, global.screen.height || 0); } catch (e) {}
      return a;
    },
    /* a decisão, pura (tools/test-hid-peca-completa.js): null | "fraco" | "teto" */
    avisoPesoDecidir: function (tri, ap) {
      var BT = global.BimTextura, fraco = false;
      try { fraco = BT && BT.aparelhoFraco ? !!BT.aparelhoFraco(ap) : false; } catch (e) { fraco = false; }
      if (fraco && tri > this.AVISO_TRI_FRACO) return "fraco";
      if (tri > this.AVISO_TRI) return "teto";
      return null;
    },
    _avisoPeso: function (out) {
      if (this._avisoPesoFeito) return;
      var tri = 0;
      out.forEach(function (el) { (el.malhas || []).forEach(function (m) { var g = m && m.geometry; if (!g || !m.isMesh) return; tri += (g.index ? g.index.count : (g.attributes.position ? g.attributes.position.count : 0)) / 3; }); });
      var porque = this.avisoPesoDecidir(tri, this._aparelho());
      if (!porque) return;
      this._avisoPesoFeito = { porque: porque, tri: Math.round(tri) };
      var self = this, d = global.document; if (!d || !global.setTimeout) return;
      global.setTimeout(function () { try { self._avisoPesoMostrar(porque, tri); } catch (e) {} }, 0);   /* fora da montagem da cena */
    },
    _avisoPesoMostrar: function (porque, tri) {
      var d = global.document, wrap = d.getElementById("toasts"); if (!wrap) return;
      var t = d.createElement("div"); t.className = "toast aviso"; t.setAttribute("data-hid-aviso-peso", porque);
      var mi = Math.round(tri / 1000).toLocaleString("pt-BR") + " mil triângulos";
      var p = d.createElement("div");
      p.textContent = (porque === "fraco" ? "Este aparelho tem pouca memória para as instalações no nível Alto (" + mi + ")." : "As instalações deste modelo estão pesadas no nível Alto (" + mi + ").") +
        " Se a tela ficar lenta ou o navegador fechar a página, use o nível Médio nesta vista — o orçamento e o IFC não mudam.";
      t.appendChild(p);
      var self = this, fechar = function () { try { t.remove(); } catch (e) {} };
      var b1 = d.createElement("button"); b1.type = "button"; b1.className = "btn btn-sm"; b1.textContent = "Usar nível Médio"; b1.setAttribute("data-hid-aviso-peso-acao", "medio");
      b1.onclick = function () { fechar(); try { self.definirNivel3d(self._vistaAtiva().id, "medio"); } catch (e) {} };
      var b2 = d.createElement("button"); b2.type = "button"; b2.className = "btn btn-sm btn-ghost"; b2.textContent = "Manter Alto"; b2.onclick = fechar;
      var lin = d.createElement("div"); lin.style.cssText = "display:flex;gap:8px;margin-top:8px"; lin.appendChild(b1); lin.appendChild(b2); t.appendChild(lin);
      wrap.appendChild(t);
      global.setTimeout(fechar, 30000);
    },

    /* ------------------------------------------------ PROPRIEDADES do trecho/peça selecionado */
    /* FLUIDEZ (17/10/2026): o trecho/peça do kit, do traçado automático, da rede e de uma cena colada tem id livre
       ("kbac-vd-ramal1", "rM3") — o clique nele caía na paleta genérica ("Tubulação", sem DN nem SINAPI). O id vale
       pelo ESTADO: trechos, peças e acessórios do editor e as conexões deduzidas da última rede (um mapa por estado). */
    ehInst: function (uid) {
      var s = String(uid || "");
      if (/^edit:([tk]|ac)\d+$/.test(s) || /^edit:cx\d/.test(s)) return true;   /* P12: ac = acessório */
      return s.indexOf("edit:") === 0 && !!this._idsInst()[s.slice(5)];
    },
    _idsInst: function () {
      var b = B(), est = null; try { est = b && b.editarEstado ? b.editarEstado() : null; } catch (e) { est = null; }
      var st = est && est.estado, R = this._ultimaRede || null; if (!st) return {};
      var c = this._idsCache; if (c && c.st === st && c.R === R) return c.m;
      var m = {}, i = st.instalacoes || {};
      (i.trechos || []).forEach(function (t) { m[t.id] = 1; }); (i.pecas || []).forEach(function (k) { m[k.id] = 1; }); (i.acessorios || []).forEach(function (a) { m[a.id] = 1; });
      if (R && R.conexoes) R.conexoes.forEach(function (x) { m[x.id] = 1; });
      this._idsCache = { st: st, R: R, m: m };
      return m;
    },
    props: function (uid) {
      var I = BI(), b = B(); if (!I || !b || !b.editarEstado) return null;
      var id = String(uid).replace(/^edit:/, ""), est = b.editarEstado(); if (!est) return null;
      var st = est.estado, inst = st.instalacoes || { trechos: [], pecas: [] }, self = this;
      var ro = function (pid, rot, v, motivo) { return { id: pid, rotulo: rot, leitura: true, valor: v == null || v === "" ? "—" : v, motivo: motivo }; };
      var t = inst.trechos.filter(function (x) { return x.id === id; })[0], k = inst.pecas.filter(function (x) { return x.id === id; })[0];
      var acP12 = (inst.acessorios || []).filter(function (x) { return x.id === id; })[0];
      if (acP12) return this.propsAcessorio(uid, acP12);   /* P12 */
      var sec = [], titulo = "", sp = null;
      if (t) {
        var S = I.SISTEMAS[t.sistema], M = I.MATERIAIS[t.material], apls = I.APLICACOES[S.grupo] || {};
        sp = I.sinapiDe({ peca: "tubo", sistema: t.sistema, material: t.material, aplicacao: t.aplicacao, dn: t.material === "duto_chapa" ? "-" : t.dn, pn: t.pn, classe: t.classe, iso: t.iso, bitola: t.bitola, larg: t.larg, alt: t.alt });
        titulo = S.nome + " — " + M.nome;
        var ps = [ro("it:sis", "Sistema", S.nome),
          { id: "it:material", rotulo: "Material", tipo: "lista", valor: t.material, opcoes: S.materiais.map(function (m) { return { id: m, rotulo: I.MATERIAIS[m].nome }; }) }];
        if (M.secao !== "retangular") ps.push({ id: "it:dn", rotulo: "Diâmetro (DN)", unidade: "mm", tipo: "lista", valor: String(t.dn), opcoes: M.dns.map(function (d) { return { id: String(d), rotulo: "DN " + d }; }) });
        else ps.push(ro("it:sec", "Seção", Math.round(t.larg * 100) + " × " + Math.round(t.alt * 100) + " cm"));
        ps.push({ id: "it:aplicacao", rotulo: "Aplicação", tipo: "lista", valor: t.aplicacaoAuto ? "" : t.aplicacao, opcoes: [{ id: "", rotulo: "Automática (" + (apls[t.aplicacao] || t.aplicacao) + ")" }].concat(Object.keys(apls).map(function (a) { return { id: a, rotulo: apls[a] }; })) });
        /* ELÉTRICA: o cabo que passa neste eletroduto. Só muda por ação da pessoa (enterrado pede 0,6/1 kV, NBR 5410 6.2.11.6.1) */
        if (t.sistema === "eletrica") ps.push({ id: "it:cabo", rotulo: "Cabo", tipo: "lista", valor: t.cabo ? "1kv" : "", opcoes: [{ id: "", rotulo: "Condutor isolado 450/750 V" }, { id: "1kv", rotulo: I.CABO_1KV }] });
        /* QUALIDADE VISUAL 2: a ponta que segue fora do modelo (prumada para outro pavimento, saída para a rede) não é desconexão */
        var ondeP = function (q, o2) { return t.vertical ? (q.y > o2.y ? "de cima" : "de baixo") : (q === t.p1 ? "inicial" : "final"); };
        ps.push({ id: "it:continua", rotulo: "Continua fora do modelo", tipo: "lista", valor: t.continua || "", opcoes: [{ id: "", rotulo: "Não (ponta livre = desconexão)" }, { id: "p1", rotulo: "Na ponta " + ondeP(t.p1, t.p2) }, { id: "p2", rotulo: "Na ponta " + ondeP(t.p2, t.p1) }, { id: "ambos", rotulo: "Nas duas pontas" }] });
        var cam = t.sistema === "eletrica" ? this.infoCaminho(id) : null;
        var psCam = null;
        if (cam && cam.ok) ps.unshift({ id: "it:caminho", rotulo: "Caminho", tipo: "lista", valor: cam.onde === "parede" ? "parede" : "teto", opcoes: [{ id: "teto", rotulo: this._nomeCaminho("teto") }, { id: "parede", rotulo: this._nomeCaminho("parede") }],
          dica: "Refaz o eletroduto entre as duas caixas (" + cam.trechos.length + (cam.trechos.length > 1 ? " trechos" : " trecho") + "), mantendo o diâmetro e os circuitos. Ctrl+Z volta." });
        /* o ELETRODUTO abre com o que se muda nele: caminho, material e diâmetro sobem para o começo das Propriedades (29/12/2026; antes ficavam lá embaixo, depois das seções do registro) */
        if (t.sistema === "eletrica") {
          psCam = ps.filter(function (p) { return p.id === "it:caminho" || p.id === "it:material" || p.id === "it:dn"; });
          ps = ps.filter(function (p) { return psCam.indexOf(p) < 0; });
          sec.push({ nome: "Eletroduto", topo: true, params: psCam });
        }
        sec.push({ nome: "Identidade", params: ps });
        sec.push({ nome: "Geometria", params: [ro("it:L", "Comprimento (eixo)", fmt(t.comprimento, 3) + " m"), ro("it:Lh", "Em planta", fmt(t.comprimentoH, 3) + " m"),
          ro("it:dy", "Desnível", fmt(t.desnivel, 3) + " m"), ro("it:i", "Inclinação", t.inclinacao == null ? "vertical" : fmt(t.inclinacao, 2) + "%"),
          ro("it:y1", "Cota do início", fmt(t.p1.y, 3) + " m"), ro("it:y2", "Cota do fim (saída)", fmt(t.p2.y, 3) + " m")] });
      } else if (k) {
        var P = I.PECAS[k.peca];
        titulo = P.nome;
        sp = I.sinapiDe({ peca: k.peca, sistema: k.sistema, material: k.material, aplicacao: k.aplicacao, dn: k.dn });
        var pk = [ro("ik:sis", "Sistema", I.SISTEMAS[k.sistema].nome)];
        /* PENDÊNCIAS FINAIS (18/10/2026): a caixa de inspeção — o TIPO (alvenaria/pré-moldada 0,60 m ou o dispositivo de PVC Ø 300) e
           a TAMPA; a composição SINAPI sai da profundidade (o tamanho segue o tipo) */
        if (P.tipos) {
          var itCx = I.itemPeca(k);
          titulo = itCx.nome || P.nome;
          pk.push({ id: "ik:tipoCaixa", rotulo: "Tipo da caixa", tipo: "lista", valor: k.tipoCaixa, opcoes: Object.keys(P.tipos).map(function (x) { return { id: x, rotulo: P.tipos[x] }; }) });
          if (k.tipoCaixa !== "pvc300" && k.tipoCaixa !== "tigre") pk.push({ id: "ik:tampa", rotulo: "Tampa", tipo: "lista", valor: k.tampa, opcoes: Object.keys(P.tampas).map(function (x) { return { id: x, rotulo: P.tampas[x] }; }) });
          pk.push(ro("ik:prof", "Profundidade (tampa → fundo)", fmt(k.prof, 2) + " m"));
          if (itCx.composicoes) sp = itCx.composicoes.length > 1 ? { status: "ok", codigo: itCx.composicoes.map(function (c) { return c.codigo + (c.qtd != null && c.unidadeQto === "m" ? " (" + fmt(c.qtd, 2) + " m)" : ""); }).join(" + "), unidade: "UN", descricao: itCx.composicoes.map(function (c) { return c.descricao; }).join(" + "), alternativas: 0 } : itCx.composicoes[0];
          else { var rmCx = I.refMercado(itCx); sp = { status: "pendente", motivo: itCx.semTabela + (rmCx ? " — " + rmCx.texto + ": R$ " + fmt(rmCx.valor, 2) : "") }; }
        }
        else if (P.dns.length > 1) pk.push({ id: "ik:dn", rotulo: "Tamanho (mm)", tipo: "lista", valor: k.dn, opcoes: P.dns.map(function (d) { return { id: d, rotulo: d.replace(/x/g, " × ") }; }) });
        if (P.materiais) pk.push({ id: "ik:material", rotulo: "Material", tipo: "lista", valor: k.material, opcoes: P.materiais.map(function (m) { return { id: m, rotulo: m === "pvc" ? "PVC" : "Metálica" }; }) });
        if (k.alturaPiso != null) pk.push(ro("ik:h", "Altura do piso", fmt(k.alturaPiso, 2) + " m"), ro("ik:faixa", "Faixa SINAPI", k.aplicacao));
        var lig = (this._ultimaRede && this._ultimaRede.ligacoesPeca[k.id]) || 0;
        pk.push(ro("ik:lig", "Tubos ligados", String(lig)));
        sec.push({ nome: "Identidade", params: pk });
      } else {
        var cx = this._ultimaRede ? this._ultimaRede.conexoes.filter(function (x) { return x.id === id; })[0] : null;
        if (!cx) return null;
        titulo = cx.nome + (cx.forcada ? " (escolhida)" : " (automática)");
        sp = cx.material && /^duto_/.test(cx.material) ? { status: "pendente", motivo: "conexão de duto é orçada em m² de chapa" } : I.sinapiConexao(cx);
        sec.push({ nome: "Identidade", params: [ro("ic:tipo", "Conexão", cx.nome), ro("ic:dn", "DN", cx.dn + (cx.dn2 ? " × " + cx.dn2 : "")), ro("ic:mat", "Material", (I.MATERIAIS[cx.material] || {}).nome),
          ro("ic:ramos", "Trechos", cx.ramos.join(", "), "A conexão é deduzida da geometria: mude os trechos, ela muda junto. Não se apaga à parte.")] });
        /* SELEÇÃO (14/11/2026, js/hidselecao.js): família/tipo, DN de cada boca, fabricante/código, ângulo — e a TROCA por outra compatível ali mesmo */
        var HSp = global.HidSelecao, pc0 = null, cmp0 = [];
        try { pc0 = HSp ? HSp.propsConexao(est.estado, b.familiaAvaliar, cx) : null; cmp0 = HSp ? HSp.compativeis(est.estado, function (f, tt, ii) { return b.familiaAvaliar(f, tt, ii); }, cx) : []; } catch (eHs) { pc0 = null; cmp0 = []; }
        if (pc0) {
          var psC = [ro("ic:fam", "Família / tipo", pc0.familia + " / " + pc0.nome), ro("ic:ang", "Ângulo", pc0.angulo == null ? "—" : pc0.angulo + "°", "Medido entre os tubos ligados no nó.")];
          pc0.bocas.forEach(function (bq) { psC.push(ro("ic:b:" + bq.id, "Boca " + bq.id + " (" + bq.papel + ")", "DN " + (bq.dn == null ? "?" : bq.dn) + (bq.junta && bq.junta !== "indefinida" ? " · " + bq.junta.replace("_", " ") : ""))); });
          psC.push(ro("ic:fab", "Fabricante / código", pc0.codigo ? pc0.fabricante + " " + pc0.codigo : "—", pc0.codigo ? pc0.descricao + " (" + pc0.fonte + ")" : pc0.fonte));
          sec.push({ nome: "Conexão (catálogo)", params: psC });
          var outras = cmp0.filter(function (o2) { return !o2.atual; });
          if (outras.length) sec.push({ nome: "Trocar a conexão", params: (global.HidSubstituirUI && global.HidSubstituirUI.serve("edit:" + cx.id) ? [{ id: "ic:fotos", rotulo: "Peças que servem", tipo: "botao", rotuloBotao: "Ver por foto", fn: function () { global.HidSubstituirUI.abrir("edit:" + cx.id); } }] : []).concat(outras.map(function (o2) {
            return o2.ok ? { id: "ic:tr:" + o2.tipo, rotulo: "Trocar por", tipo: "botao", rotuloBotao: o2.nome, fn: function () { if (global.HidSelecaoUI) global.HidSelecaoUI.trocar(cx.id, o2.tipo); } }
                         : ro("ic:tr:" + o2.tipo, o2.nome, "não cabe aqui", o2.motivo);
          })) });
        }
        /* frente 3: a conexão escolhida pelo projetista (Componentes > Conexão manual) e o caminho de volta */
        var escol = global.HidComponentes && cx.sistema ? global.HidComponentes.escolhaDoNo(st, cx) : null;
        sec.push({ nome: "Escolha da conexão", params: [ro("ic:escolha", "Conexão", cx.forcada ? cx.nome + " (escolhida)" : (escol ? cx.nome + " (automática — a escolha \"" + escol + "\" não serve a este nó; veja os avisos)" : cx.nome + " (automática)"),
          "Escolha outra conexão no painel Componentes (grupo Conexões) e clique neste nó. O motor só honra a peça que serve ao nó."),
          { id: "ic:auto", rotulo: "Escolha", tipo: "botao", rotuloBotao: "Voltar ao automático", fn: function () { self.voltarAoAutomatico(cx.id); } },
          { id: "ic:outra", rotulo: "Outra conexão", tipo: "botao", rotuloBotao: "Escolher no painel Componentes", fn: function () { if (global.HidComponentesUI) HidComponentesUI.abrir(self._G, { grupo: "Conexões" }); } }] });
      }
      /* SAÍDA DO ESGOTO (06/11/2026): o nó em que a descida do aparelho vira o ramal — Curva longa 90° (padrão) × Joelho 90°; grava no aparelho
         dono e refaz só o ambiente dele (js/hidkitui.js). Água fria e quente: sem opção (o joelho já é o padrão). */
      /* a mesma opção ao clicar no TUBO VERTICAL da descida do aparelho (o pé dela é o nó curva/joelho): Propriedades do tubo */
      if ((!t && !k && global.HidKitUI && global.HidKitUI.saidaDoNo) || (t && !k && global.HidKitUI && global.HidKitUI.saidaDoTubo)) {
        var sdP = null; try { sdP = t ? global.HidKitUI.saidaDoTubo(id) : global.HidKitUI.saidaDoNo(id); } catch (eSd) { sdP = null; }
        if (sdP) sec.push({ nome: "Saída do esgoto", params: [ro("is:atual", t ? "No pé desta descida" : "Neste nó", (sdP.opcoes.filter(function (o) { return o.id === sdP.atual; })[0] || {}).rotulo, sdP.aparelho ? "Escolha gravada no aparelho " + sdP.aparelho + "; o Traçar automaticamente a mantém." : "Nó sem aparelho dono (pluvial ou tubo à mão): a peça fica forçada neste nó.")]
          .concat(sdP.opcoes.filter(function (o) { return o.id !== sdP.atual; }).map(function (o) { return { id: "is:" + o.id, rotulo: "Trocar para", tipo: "botao", rotuloBotao: o.rotulo, fn: function () { global.HidKitUI.escolherSaidaNo(sdP.cx.id, o.id); } }; })) });
      }
      /* CURVA DE TRANSPOSIÇÃO (06/11/2026): o tubo de água fria DN 20 que cruza outro tubo de água — insere a peça no cruzamento, por cima do outro (js/biminsttransp.js: a regra) */
      if (t && global.HidKitUI && global.HidKitUI.transpDoTubo) {
        var trP = null; try { trP = global.HidKitUI.transpDoTubo(id); } catch (eTr) { trP = null; }
        if (trP) {
          var psT = [];
          trP.candidatos.forEach(function (q) {
            psT.push(ro("tp:" + q.outro, "Cruza o tubo " + q.outro, q.ok ? "cabe a curva de transposição" : "não cabe: " + q.motivo, "Água " + (q.sistema === "agua_quente" ? "quente" : "fria") + " DN " + q.dn + " em (" + fmt(q.x, 2) + "; " + fmt(q.z, 2) + ")."));
            psT.push({ id: "tp:i:" + q.outro, rotulo: "Curva de transposição", tipo: "botao", rotuloBotao: "Inserir sobre o tubo " + q.outro, fn: function () { global.HidKitUI.inserirTransposicao(trP.trecho, q.outro); } });
          });
          sec.push({ nome: "Curva de transposição", params: psT });
        }
      }
      /* QUALIDADE VISUAL 1 (juntas): a junta onde a conexão de esgoto entrega PONTA — luva (padrão), bolsa do
         próprio tubo ou luva invertida (contra o fluxo, com o motivo registrado) */
      var jtP = this.juntaDoUid(id);
      if (jtP) sec.push(this.secaoJunta(jtP));
      /* EMENDA DA BARRA (15/11/2026): no tubo de PVC (esgoto, série R, soldável) a bolsa da própria barra (padrão, de acordo com o catálogo) ou a luva de emenda */
      if (t && /^(pvc_esgoto|pvc_serie_r|pvc_soldavel)$/.test(String(t.material))) sec.push({ nome: "Emenda da barra", params: [{ id: "ie:emenda", rotulo: "Emenda: bolsa do tubo | luva", tipo: "lista", valor: t.emenda === "luva" ? "luva" : "bolsa", opcoes: [{ id: "bolsa", rotulo: "Bolsa do tubo (catálogo)" }, { id: "luva", rotulo: "Luva de emenda" }] }] });
      sec.push({ nome: "Orçamento (SINAPI pelo mapa)", params: sp && sp.status === "ok"
        ? [ro("io:cod", "Composição", sp.codigo + " (" + sp.unidade + ")"), ro("io:desc", "Descrição", sp.descricao, sp.descricao), ro("io:alt", "Alternativas na base", String(sp.alternativas || 0), "O desempate é declarado em js/biminst.js (PN/classe, luva antes da bucha, menor código).")]
        : [ro("io:pend", "Situação", "pendente", sp ? sp.motivo : "")] });
      var av = t ? t.avisos : [];
      if (t) sec = sec.concat(this.secoesTrechoP12(t));   /* P12: sistema, acessório neste tubo, paralelos */
      /* FLUIDEZ — PROPRIEDADES COMPLETAS (17/10/2026): tipo, hidráulica do cálculo, obra (fase, comentários) e a aba Tipo */
      var alvoObra = t || k;
      if (t) { var sT = this.secaoTipoTrecho(t, inst); if (sT) sec.unshift(sT); }
      if (t || k) { var sH = this.secaoHidraulica(id); if (sH) sec.push(sH); }
      if (alvoObra) sec.push(this.secaoObra(alvoObra, st));
      return {
        daPeca: true, uid: uid, semEditarTipo: true, icone: "link", titulo: titulo, secoes: sec,
        motivoLeitura: av.length ? av.join(" ") : "",
        onMudar: function (pid, valor) {
          var o = { op: "instAlterar", id: id };
          if (pid === "it:material") { o.material = valor; var M2 = I.MATERIAIS[valor]; if (M2.dns.length && t && M2.dns.indexOf(t.dn) < 0) o.dn = M2.dn; }
          else if (pid === "it:dn") o.dn = num(valor, t ? t.dn : 0);
          else if (pid === "it:aplicacao") o.aplicacao = String(valor);
          else if (pid === "it:continua") o.continua = String(valor);
          else if (pid === "it:cabo") o.cabo = String(valor) === "1kv" ? I.CABO_1KV : "";
          else if (pid === "it:caminho") { self.trocarCaminho(uid, String(valor)); return self.props(uid); }
          else if (pid === "ik:dn") o.dn = String(valor);
          else if (pid === "ik:material") o.material = String(valor);
          else if (pid === "ik:tipoCaixa") o.tipoCaixa = String(valor);
          else if (pid === "ik:tampa") o.tampa = String(valor);
          else if (pid === "iob:fase") o.faseCriada = String(valor);
          else if (pid === "iob:demolida") o.faseDemolida = String(valor) === "Nenhum" ? "" : String(valor);
          else if (pid === "iob:coment") o.comentarios = String(valor == null ? "" : valor).slice(0, 300);
          else if (pid === "iob:nome") {   /* F2 (Casa 487): renomear a caixa — nome repetido é recusado (HidCaixas.renomear) */
            var HCn = global.HidCaixas, vN = String(valor == null ? "" : valor).trim();
            if (HCn && vN) { var rN = HCn.renomear(st, id, vN); if (!rN.ok) return self.props(uid); }
            o.nome = vN.slice(0, 40);
          }
          else if (pid === "itp:material" && t) { self.mudarTipo(t, String(valor)); return self.props(uid); }
          else if (String(pid).indexOf("p12:") === 0) { self.mudarP12(uid, pid, valor); return self.props(uid); }   /* P12 */
          else if (pid === "ie:emenda" && t) { var bE = B(); if (bE && bE.instOp) bE.instOp({ op: "instAlterar", id: t.id, emenda: String(valor) === "luva" ? "luva" : "bolsa" }); return self.props(uid); }
          else if (pid === "ij:junta" || pid === "ij:motivo") { if (jtP) self.mudarJunta(jtP, pid === "ij:junta" ? String(valor) : null, pid === "ij:motivo" ? String(valor) : null); return self.props(uid); }
          else return self.props(uid);
          if (b.instOp) b.instOp(o);
          return self.props(uid);
        }
      };
    },

    /* ------------------------------------------------ FLUIDEZ — seções novas de Propriedades (17/10/2026)
     * Aba TIPO: o tipo do tubo (catálogo de tipos, js/biminsttipos.js) e o material DO TIPO — mudar aqui troca TODAS as
     * instâncias deste tipo (mesmo sistema, material e PN), num lote (um Ctrl+Z), com o aviso de quantas. */
    _instanciasDoTipo: function (t, inst) {
      return ((inst && inst.trechos) || []).filter(function (x) { return x.sistema === t.sistema && x.material === t.material && String(x.pn || "") === String(t.pn || ""); });
    },
    secaoTipoTrecho: function (t, inst) {
      var I = BI(), T = global.BimInstTipos, S = I.SISTEMAS[t.sistema], tp = null;
      if (!S) return null;
      try { tp = T && T.tipoDoTrecho ? T.tipoDoTrecho(t) : null; } catch (e) { tp = null; }
      var n = this._instanciasDoTipo(t, inst).length, ro = function (pid, rot, v, m) { return { id: pid, rotulo: rot, leitura: true, valor: v == null || v === "" ? "—" : v, motivo: m }; };
      return { nome: "Tipo (afeta as " + n + " instância" + (n === 1 ? "" : "s") + " deste tipo)", params: [
        ro("itp:fam", "Família", "Tubulação — " + S.nome),
        ro("itp:nome", "Tipo", tp ? tp.nome : (I.MATERIAIS[t.material] || {}).nome),
        ro("itp:fab", "Fabricante e código", tp && (tp.fabricante || tp.codigo) ? [tp.fabricante, tp.codigo].filter(Boolean).join(" · ") : "genérico (o tipo não tem fabricante)", "O tipo do OrçaPRO não leva nome de produto de terceiro; o fabricante entra pelo catálogo."),
        { id: "itp:material", rotulo: "Material do tipo", tipo: "lista", valor: t.material, opcoes: S.materiais.map(function (m) { return { id: m, rotulo: I.MATERIAIS[m].nome }; }),
          title: "Troca o material de TODAS as " + n + " instâncias deste tipo (um Ctrl+Z desfaz)" },
        ro("itp:aviso", "Atenção", "mudar o tipo afeta as " + n + " instância" + (n === 1 ? "" : "s"), "Para mudar só esta peça, use Material na seção Identidade.")
      ] };
    },
    mudarTipo: function (t, material) {
      var b = B(), I = BI(); if (!b || !I || !I.MATERIAIS[material]) return false;
      var est = b.editarEstado(), inst = est && est.estado ? est.estado.instalacoes : null; if (!inst) return false;
      var M2 = I.MATERIAIS[material], ops = this._instanciasDoTipo(t, inst).map(function (x) {
        var o = { op: "instAlterar", id: x.id, material: material };
        if (M2.dns && M2.dns.length && M2.dns.indexOf(x.dn) < 0) o.dn = M2.dns.filter(function (d) { return d >= x.dn; })[0] || M2.dn;   /* nunca abaixo */
        return o;
      });
      if (!ops.length) return false;
      if (ops.length === 1) b.instOp(ops[0]);
      else if (b.editarLote) b.editarLote({ op: "lote", id: "tipo-" + Date.now().toString(36), origem: "propriedades", pedido: "Tipo do tubo: " + M2.nome + " em " + ops.length + " instâncias", ops: ops });
      else ops.forEach(function (o) { b.instOp(o); });
      status("Tipo trocado em " + ops.length + " instância(s) (um Ctrl+Z desfaz).");
      return true;
    },
    /* HIDRÁULICA: o que o Dimensionar calculou para este trecho (água fria/quente: vazão, velocidade, perda; esgoto:
       UHC, declividade e DN calculado). Sem cálculo, diz como obter. Nada é estimado aqui: só o que o motor gravou. */
    secaoHidraulica: function (id) {
      var H = global.HidCalcUI, E = H && H.estado, R = E && E.resultado;
      var ro = function (pid, rot, v, m) { return { id: pid, rotulo: rot, leitura: true, valor: v == null || v === "" ? "—" : v, motivo: m }; };
      if (!H) return null;
      if (!R || !R.sistemas) return { nome: "Hidráulica (do Dimensionar)", params: [ro("ih:sem", "Situação", "sem cálculo", "Painel Instalações › Dimensionar: vazão, velocidade, perda e UHC aparecem aqui.")] };
      /* o trecho pode vir em PARTES (dividido nas derivações): vale a parte que governa — a de maior vazão / maior UHC */
      var achar = function (sis, campo) { var S = R.sistemas[sis], l = S && S.trechos ? S.trechos.filter(function (x) { return String(x.id) === String(id); }) : [];
        return l.length ? l.reduce(function (a, b) { return (+b[campo] || 0) > (+a[campo] || 0) ? b : a; }) : null; };
      var af = achar("agua_fria", "vazao_ls") || achar("agua_quente", "vazao_ls"), es = achar("esgoto", "uhc"), ps = [];
      var f = function (v, c) { return v == null || !isFinite(v) ? null : fmt(v, c); };
      var dnTx = function (x) { return x.dn != null ? "DN " + x.dn + (x.dnModelo != null && x.dnModelo !== x.dn ? " (modelo: DN " + x.dnModelo + ")" : "") : null; };
      if (af) {
        ps.push(ro("ih:q", "Vazão", f(af.vazao_ls, 3) != null ? f(af.vazao_ls, 3) + " L/s" : null), ro("ih:v", "Velocidade", f(af.velocidade_ms, 2) != null ? f(af.velocidade_ms, 2) + " m/s" : null),
          ro("ih:hf", "Perda de carga", f(af.perda_m, 3) != null ? f(af.perda_m, 3) + " m" : null), ro("ih:pj", "Pressão a jusante", f(af.pressaoJusante_kpa, 1) != null ? f(af.pressaoJusante_kpa, 1) + " kPa" : null),
          ro("ih:dn", "DN calculado", dnTx(af)), ro("ih:st", "Situação", af.status));
      } else if (es) {
        ps.push(ro("ih:uhc", "UHC", es.uhc != null ? String(es.uhc) : null), ro("ih:i", "Declividade", es.declividade_pct == null ? "vertical" : f(es.declividade_pct, 2) + "%" + (es.declividadeMin_pct != null ? " (mín. " + f(es.declividadeMin_pct, 1) + "%)" : "")),
          ro("ih:dn", "DN calculado", dnTx(es)), ro("ih:st", "Situação", es.status));
      } else ps.push(ro("ih:fora", "Situação", "fora do cálculo", "Este trecho não entrou no último Dimensionar (sistema sem cálculo ou desligado da rede)."));
      return { nome: "Hidráulica (do Dimensionar)", params: ps };
    },
    /* FLUIDEZ — A LOUÇA/EQUIPAMENTO HIDRÁULICO (rodada 3, 17/10/2026): o que a FICHA DA PEÇA diz (js/hidpecas.js: UHC,
       DN mínimo do ramal de descarga, vazão e peso de água, com a fonte) e, depois do Dimensionar, o UHC que o cálculo
       usou neste ponto. Família sem ficha hidráulica (porta, janela…): nada. Nada estimado aqui. */
    secoesFamilia: function (fid) {
      var HP = global.HidPecas, b = B(); if (!HP || !HP.familia || !b || !b.editarEstado) return [];
      var est = b.editarEstado(), fi = est && est.estado ? (est.estado.familias || []).filter(function (f) { return f.id === fid; })[0] : null; if (!fi) return [];
      var fc = null; try { fc = HP.familia(fi.famId); } catch (e) { fc = null; }
      if (!fc || !fc.hidraulica) return [];
      var ro = function (pid, rot, v, m) { return { id: pid, rotulo: rot, leitura: true, valor: v == null || v === "" ? "—" : v, motivo: m }; };
      var cs = []; try { cs = HP.coeficientes(fc) || []; } catch (eC) { cs = []; }
      var ps = [];
      cs.forEach(function (c, i) { if (/^(UHC|DN mín|vazão|peso|pressão mín)/.test(c.rotulo)) ps.push(ro("ifh:" + i, c.rotulo.charAt(0).toUpperCase() + c.rotulo.slice(1), c.texto, c.fonte ? "Fonte: " + c.fonte : "")); });
      if (!ps.some(function (x) { return x.rotulo === "UHC"; })) {
        var H = fc.hidraulica, u = H.uhc;
        ps.unshift(ro("ifh:uhc", "UHC", u && u.naoSeAplica ? "não se aplica" : (u && u.verPeca ? "pela peça que recebe (ralo/caixa)" : "pendente"), u && u.motivo ? u.motivo : "A ficha da peça não traz o UHC com fonte."));
      }
      var R = global.HidCalcUI && HidCalcUI.estado ? HidCalcUI.estado.resultado : null, pts = R && R.sistemas && R.sistemas.esgoto ? (R.sistemas.esgoto.pontos || []) : [];
      var pt = pts.filter(function (x) { return x.famInst === fid; })[0];
      if (pt) ps.push(ro("ifh:calc", "UHC no cálculo", pt.uhc != null ? String(pt.uhc) + (pt.aparelho ? " (" + String(pt.aparelho).replace(/_/g, " ") + ")" : "") : "pendente", "O que o último Dimensionar usou neste ponto de esgoto."));
      return ps.length ? [{ nome: "Hidráulica do aparelho (ficha da peça)", params: ps }] : [];
    },
    /* OBRA: fase e comentários da instância (instAlterar: um Ctrl+Z cada) */
    secaoObra: function (alvo, st) {
      var F = global.BimFases, fases = null, dem = null;
      try { fases = F && F.opcoesProps ? F.opcoesProps(st, "PHASE_CREATED") : null; dem = F && F.opcoesProps ? F.opcoesProps(st, "PHASE_DEMOLISHED") : null; } catch (e) { fases = null; }
      if (!fases || !fases.length) fases = [{ id: "Existente", rotulo: "Existente" }, { id: "Construção nova", rotulo: "Construção nova" }];
      if (!dem || !dem.length) dem = [{ id: "Nenhum", rotulo: "Nenhum" }].concat(fases);
      return { nome: "Obra", params: [
        { id: "iob:fase", rotulo: "Fase criada", tipo: "lista", valor: alvo.faseCriada || "Construção nova", opcoes: fases },
        { id: "iob:demolida", rotulo: "Fase demolida", tipo: "lista", valor: alvo.faseDemolida || "Nenhum", opcoes: dem },
        { id: "iob:coment", rotulo: "Comentários", tipo: "texto", valor: alvo.comentarios || "" }
      ].concat(alvo.peca ? [{ id: "iob:nome", rotulo: "Nome (renomeie)", tipo: "texto", valor: alvo.nome || "" }] : []) };   /* F2 (Casa 487): CI-01, CG-01, CP-01… — o nome da caixa/peça sai na prancha e no memorial */
    },

    /* ------------------------------------------------ JUNTAS NA PONTA (QV1, 17/10/2026)
     * A junta é guardada no TRECHO que sai da conexão (juntaIni/juntaFim, via instAlterar: desfaz/refaz de graça).
     * juntaDoUid: a luva deduzida (cx…, juntaDe) ou o próprio trecho → { trecho, lado, junta, motivo } */
    juntaDoUid: function (id) {
      var R = this._ultimaRede, I = BI(); if (!R || !R.juntas || !I) return null;
      var c = R.conexoes.filter(function (x) { return x.id === id && x.juntaDe != null; })[0], tid = c ? c.juntaDe : id;
      var j = R.juntas.filter(function (x) { return String(x.trecho) === String(tid); })[0]; if (!j) return null;
      var t = R.trechos.filter(function (x) { return x.id === j.trecho; })[0];
      return { trecho: j.trecho, lado: j.lado, junta: j.junta, motivo: (t && t.juntaMotivo) || "", principal: j.principal };
    },
    secaoJunta: function (j) {
      var I = BI(), ps = [{ id: "ij:junta", rotulo: "Tipo de junta", tipo: "lista", valor: j.junta, opcoes: Object.keys(I.JUNTAS).map(function (k) { return { id: k, rotulo: I.JUNTAS[k] }; }) }];
      if (j.junta === "invertida") ps.push({ id: "ij:motivo", rotulo: "Motivo (contra o fluxo)", tipo: "texto", valor: j.motivo || "" });
      return { nome: "Tipo de junta (saída da conexão para o trecho " + j.trecho + ")", params: ps };
    },
    /* REDUÇÃO EXCÊNTRICA: a peça nasce com a geratriz SUPERIOR reta (o traçado automático e o desenho à mão); ESPAÇO, com a
       redução (ou o trecho que sai dela) selecionada, gira para a geratriz inferior e de volta. Guardado no trecho de jusante
       (instAlterar → desfaz/refaz). */
    excentricaDoUid: function (uid) {
      var R = this._ultimaRede; if (!R) return null; uid = String(uid || "").replace(/^edit:/, "");
      var c = (R.conexoes || []).filter(function (x) { return x.id === uid && x.tipo === "reducao" && x.material === "pvc_esgoto"; })[0];
      var tj = null;
      if (c) (c.ramos || []).forEach(function (id) { var t = (R.trechos || []).filter(function (y) { return y.id === id; })[0]; if (t && Math.abs((+t.dn || 0) - (+c.dn || 0)) < 0.5) tj = t; });
      else (R.conexoes || []).forEach(function (x) { if (x.tipo === "reducao" && x.material === "pvc_esgoto" && (x.ramos || []).indexOf(uid) >= 0) { var t = (R.trechos || []).filter(function (y) { return y.id === uid; })[0]; if (t && Math.abs((+t.dn || 0) - (+x.dn || 0)) < 0.5) tj = t; } });
      return tj;
    },
    girarExcentrica: function (uid) {
      var b = B(), tj = this.excentricaDoUid(uid); if (!b || !b.instOp || !tj) return false;
      var nova = tj.excentrica === "inferior" ? "superior" : "inferior";
      b.instOp({ op: "instAlterar", id: tj.id, excentrica: nova });
      status("Redução excêntrica: geratriz " + nova + " reta" + (nova === "superior" ? " (padrão do esgoto por gravidade)." : ". Espaço volta para a superior."));
      return true;
    },
    _teclaEspaco: function (ev) {
      if (ev.key !== " " || ev.ctrlKey || ev.altKey || ev.metaKey || !BimInstUI._previaHidro()) return;   /* P8: só com a prévia hidro */
      var a = typeof document !== "undefined" ? document.activeElement : null; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
      var b = B(), sel = []; try { sel = (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { sel = []; }
      if (sel.length === 1 && BimInstUI.girarExcentrica(sel[0])) { ev.preventDefault(); ev.stopPropagation(); return; }
      var cxT = sel.length === 1 && BimInstUI._ultimaRede ? arr(BimInstUI._ultimaRede.conexoes).filter(function (c) { return "edit:" + c.id === String(sel[0]) && c.tipo === "curva_transposicao"; })[0] : null;
      if (cxT && !(BimInstUI.armada && BimInstUI.armada())) {
        var kT = { P: { x: cxT.x, y: cxT.y, z: cxT.z } }; ev.preventDefault(); ev.stopPropagation(); if (ev.repeat) return;
        if (BimInstUI.girarTransposicao(kT) && global.HidSelecaoUI && global.HidSelecaoUI.reselecionar) global.HidSelecaoUI.reselecionar(sel[0], kT.P);
      }
    },
    mudarJunta: function (j, junta, motivo) {
      var b = B(); if (!b || !b.instOp) return false;
      var o = { op: "instAlterar", id: j.trecho };
      if (junta) o[j.lado === 1 ? "juntaFim" : "juntaIni"] = junta;
      if (motivo != null) o.juntaMotivo = motivo;
      b.instOp(o);
      status(junta === "invertida" ? "Luva invertida (contra o fluxo): registre o motivo em Propriedades." : (junta === "bolsa" ? "Junta pela bolsa do próprio tubo (a luva saiu do quantitativo)." : "Junta com luva."));
      return true;
    },
    /* o MENU DO CLIQUE DIREITO (o de "Selecionar todas as instâncias", js/bimselinst.js, montado no js/gestao.js — no 3D,
       na planta e no corte): com a peça sob o cursor sendo a luva da ponta ou o tubo que sai dela, entram as 3 juntas */
    itensMenu: function (o) {
      var I = BI(), self = this, uid = o && o.uid ? String(o.uid).replace(/^edit:/, "") : ""; if (!I || !uid) return [];
      var cam = this.infoCaminho(uid);
      if (cam && cam.ok) return ["teto", "parede"].map(function (k) { return { id: "ele-caminho-" + k, rotulo: ((cam.onde === "parede" ? "parede" : "teto") === k ? "✓ " : "") + "Caminho: " + self._nomeCaminho(k), fn: function () { self.trocarCaminho(uid, k); } }; });
      var j = this.juntaDoUid(uid); if (!j) return [];
      return Object.keys(I.JUNTAS).map(function (k) { return { id: "inst-junta-" + k, rotulo: (k === j.junta ? "✓ " : "") + "Junta: " + I.JUNTAS[k], fn: function () { self.mudarJunta(j, k, null); } }; });
    },

    /* ------------------------------------------------ PAINEL "Instalações" */
    abrirPainel: function () {
      var G = this._G; if (G && G._bimAbrirPainel) G._bimAbrirPainel("inst");
      this.renderPainel();
    },
    renderPainel: function () {
      var corpo = document.getElementById("bim-inst-corpo"); if (!corpo) return;
      var I = BI(), b = B(), est = b && b.editarEstado ? b.editarEstado() : null;
      if (!I || !est) { corpo.innerHTML = '<p class="muted">Abra o BIM para ver as instalações.</p>'; return; }
      var q = I.qto(est.estado, b.familiaAvaliar), h = "";
      function sp(g) {
        /* FRENTE 1g: insumo SINAPI (+ MO da composição análoga) e referência de mercado (+ MO) mostram a origem de cada parcela; a pendência de instalação fica visível */
        if (g.sinapi.status === "ok" && g.sinapi.insumo) return '<span title="' + esc(g.sinapi.descricao + " — " + (g.sinapi.observacao || "")) + '">' + esc(g.sinapi.codigo) + " (insumo" + (g.moFalta ? "; instalação pendente" : " + MO análoga") + ")</span>";
        if (g.sinapi.status !== "ok" && g.mercado && g.mercado.valor > 0) return '<span title="' + esc((g.mercado.textoLongo || g.mercado.texto || "") + (g.moDe ? "; instalação: mão de obra da composição " + g.moDe.codigo + " (" + g.moDe.observacao + ")" : (g.moFalta ? "; PENDÊNCIA: " + g.moFalta : ""))) + '">ref. de mercado' + (g.mercado.nFontes === 1 ? " (1 fonte — conferir)" : "") + (g.moFalta ? " (instalação pendente)" : "") + "</span>";
        return g.sinapi.status === "ok" ? '<span title="' + esc(g.sinapi.descricao) + '">' + esc(g.sinapi.codigo) + "</span>" : '<span class="muted" title="' + esc(g.sinapi.motivo) + '">pendente</span>'; }
      function cor(s) { return '<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:' + I.SISTEMAS[s].cor + ';margin-right:5px"></span>'; }
      h += '<div data-inst="resumo" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">';
      q.porSistema.forEach(function (s) { h += '<div style="border:1px solid rgba(127,127,127,.35);border-radius:9px;padding:6px 9px;font-size:12px">' + cor(s.sistema) + "<b>" + esc(s.nome) + "</b><br>" + fmt(s.metros, 2) + " m · " + s.conexoes + " conexões" + (s.pecas ? " · " + s.pecas + " peças" : "") + "</div>"; });
      if (!q.porSistema.length) h += '<p class="muted" style="font-size:12.5px">Nada modelado ainda. Use Tubo, Aparelho ou Eletroduto na aba Instalações.</p>';
      h += "</div>";
      if (q.tubos.length) {
        h += '<b>Tubos por sistema, material e DN</b><table class="tbl" data-inst="tubos" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Sistema</th><th>Material</th><th>DN</th><th>Aplicação</th><th>Metros</th><th>SINAPI</th></tr></thead><tbody>';
        q.tubos.forEach(function (g) {
          var M = I.MATERIAIS[g.material], apl = (I.APLICACOES[I.SISTEMAS[g.sistema].grupo] || {})[g.aplicacao] || g.aplicacao;
          h += "<tr><td>" + cor(g.sistema) + esc(I.SISTEMAS[g.sistema].abrev) + "</td><td>" + esc(M.nome) + (g.pn ? " PN" + esc(g.pn) : "") + "</td><td>" + (M.secao === "retangular" ? Math.round(g.larg * 100) + "×" + Math.round(g.alt * 100) : g.dn) +
            "</td><td>" + esc(apl) + "</td><td>" + fmt(g.metros, 2) + (g.unidade === "m2" ? " (" + fmt(g.quantidade, 2) + " m²)" : "") + "</td><td>" + sp(g) + "</td></tr>";
        });
        h += "</tbody></table>";
      }
      if (q.conexoes.length) {
        h += '<b>Conexões (automáticas)</b><table class="tbl" data-inst="conexoes" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Conexão</th><th>Material</th><th>DN</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
        q.conexoes.forEach(function (g) { h += "<tr><td>" + cor(g.sistema) + esc(g.nome) + "</td><td>" + esc((I.MATERIAIS[g.material] || {}).nome || g.material) + "</td><td>" + g.dn + (g.dn2 ? " × " + g.dn2 : "") + "</td><td>" + g.n + "</td><td>" + sp(g) + "</td></tr>"; });
        h += "</tbody></table>";
      }
      if (q.pecas.length) {
        h += '<b>Peças</b><table class="tbl" data-inst="pecas" style="font-size:12px;margin:4px 0 10px"><thead><tr><th>Peça</th><th>Sistema</th><th>Qtd</th><th>SINAPI</th></tr></thead><tbody>';
        q.pecas.forEach(function (g) { h += "<tr><td>" + esc(g.nome) + (g.dn && g.dn !== "-" ? " " + esc(g.dn.replace(/x/g, "×")) : "") + "</td><td>" + cor(g.sistema) + esc(I.SISTEMAS[g.sistema].abrev) + "</td><td>" + g.n + "</td><td>" + sp(g) + "</td></tr>"; });
        h += "</tbody></table>";
      }
      h += '<p style="font-size:12px;margin:4px 0">' + q.ligacoes + " ligação(ões) em aparelho ou peça · " + q.pontasLivres + " ponta(s) livre(s)" + (q.conectoresLivres ? " · " + q.conectoresLivres + " ponto(s) de aparelho sem tubo" : "") + "</p>";
      if (q.avisos.length) h += '<div data-inst="avisos" style="font-size:12px;color:var(--amarelo,#b45309)"><b>Avisos (' + q.avisos.length + ")</b><ul style=\"margin:4px 0;padding-left:18px\">" + q.avisos.slice(0, 30).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul></div>";
      h += '<p class="muted" style="font-size:11.5px">Sem composição SINAPI, a peça fica pendente e entra em "Fora do orçamento" no Orçamento do modelo. Cores: água fria azul, água quente vermelha, esgoto verde, ventilação cinza, pluvial lilás, eletroduto amarelo, caixa elétrica laranja, duto cinza-azulado.</p>' +
        '<div style="display:flex;gap:6px;justify-content:flex-end"><button class="btn sm" data-inst="atualizar">Atualizar</button><button class="btn sm primary" data-inst="orc">Orçamento do modelo</button></div>';
      h += this.htmlP12(est, q);   /* P12: acessórios, dispositivos, sistemas, verificação, legenda e tabela de peças */
      corpo.innerHTML = h;
      /* J4/J11: só com a prévia ?previa=hidro; o grupo "hidro" (motores, catálogo, normas, telas) baixa AQUI, na primeira abertura do painel */
      var comHidro = !!(global.BimPrevia && BimPrevia.hidro && BimPrevia.hidro());
      if (comHidro && !global.HidCalcUI && global.Carregar && Carregar.temGrupo && Carregar.temGrupo("hidro")) {
        var selfH = this;
        Carregar.grupo("hidro").then(function () { if (global.HidCalcUI) selfH.renderPainel(); }, function () {});
      }
      try { if (comHidro && global.HidCalcUI && HidCalcUI.montar) HidCalcUI.montar(corpo); } catch (eHid) {}   /* HIDROSSANITÁRIO (js/hidcalcui.js): o painel Dimensionar vem no fim do painel Instalações */
      try { if (comHidro && global.ClimCalcUI && ClimCalcUI.montar) ClimCalcUI.montar(corpo); } catch (eClim) {}   /* CLIMATIZAÇÃO (js/climcalcui.js): o painel Climatização vem depois do hidrossanitário */
      var self = this;
      corpo.onclick = function (e) {
        var bt = e.target.closest ? e.target.closest("[data-inst]") : null; if (!bt) return;
        var a = bt.getAttribute("data-inst");
        if (self.cliquePainelP12(a, bt)) return;   /* P12 */
        if (a === "atualizar") self.renderPainel();
        else if (a === "orc") { var G = self._G; if (G && G._bimAbrirPainel) { G._bimAbrirPainel("orcmod"); if (global.OrcModeloUI) OrcModeloUI.renderPainel(); } }
      };
      this._ultimoQto = q;
    },
    aoMudarModelo: function () {
      var el = document.getElementById("bim-inst"), self = this;
      clearTimeout(this._t);
      this._t = setTimeout(function () {
        if (el && el.style.display !== "none") self.renderPainel();
        /* Propriedades de um trecho/peça abertas: repinta (o desfazer muda o DN por baixo delas) */
        /* ⚠ a PALETA (esq.bp1, js/bimpropsui.js) se repinta sozinha (BimPropsUI.aoMudarModelo): repintar aqui trocava a
           paleta pela tela antiga 150 ms depois de cada mudança (FLUIDEZ, 17/10/2026) */
        try {
          var esq = global.BimShell && BimShell._estado ? BimShell._estado.props : null;
          if (esq && esq.uid && !esq.bp1 && self.ehInst(esq.uid)) { var novo = self.props(esq.uid); BimShell.pintarProps(novo); }
        } catch (eP) {}
      }, 150);
    }
  };

  /* P12 — os métodos novos (acessório, eletrocalha, verificar, legenda, tabela): js/biminstui.js parte 2, abaixo */
  P12(BimInstUI);
  NIVEL(BimInstUI);   /* NÍVEL DE DETALHE: Baixo / Médio / Alto por vista */
  BimInstUI.registrarFita();
  try { if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", BimInstUI._teclaLigacao, true); } catch (eK) {}
  try { if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", BimInstUI._teclaEspaco, true); } catch (eE) {}   /* ESPAÇO: gira a redução excêntrica */   /* LIGAR A → B: Tab/Enter/Esc da prévia */
  if (typeof window !== "undefined" && window.addEventListener && typeof document !== "undefined") window.addEventListener("keydown", BimInstUI._teclaCaminho, true);
  /* na JANELA e na captura: antes do editor do 3D (escondido atrás do corte), que também ouve número */
  if (typeof window !== "undefined" && window.addEventListener && typeof document !== "undefined") window.addEventListener("keydown", BimInstUI._teclaCorte, true);
  global.BimInstUI = BimInstUI;
  /* MEMÓRIA ALTA (js/memvigia.js aliviar, no máximo a cada 5 min): o cache de geometria solta as gerações que NÃO estão na
     cena (as de antes da última montagem); a da cena fica — ela é a geometria das malhas desenhadas agora */
  BimInstUI.aliviarCache = function () {
    var C = this._geoCache, n = 0; if (!C || !C.m) return 0;
    C.m.forEach(function (e, k) { if (e.ger < C.ger) { try { e.g.dispose(); } catch (x) {} C.m.delete(k); n++; } });
    return n;
  };
  try { if (global.addEventListener) global.addEventListener("orcapro:memoria-alta", function () { try { BimInstUI.aliviarCache(); } catch (e) {} }); } catch (eL) {}
  if (typeof module !== "undefined" && module.exports) module.exports = BimInstUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
