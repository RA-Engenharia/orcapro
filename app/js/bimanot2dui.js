/* =====================================================================
 * bimanot2dui.js — ANOTAÇÃO NAS VISTAS 2D (prévia
 * `?previa=modelador`). Fase P7 do plano do BIM, frentes A,
 * B e C. O motor é o js/bimanot.js (bloco P7, `BimAnotP7`): referências,
 * medida, ops e SVG; aqui só se ARMA a ferramenta, se CLICA na vista, se
 * GRAVA a op e se mostra Propriedades.
 *
 * O QUE APARECE (fita › Anotar, só com a prévia)
 *   · Cota: Alinhada, Linear (horizontal/vertical), Angular, Radial,
 *     Diâmetro, Comprimento do arco, Cota de elevação, Inclinação — e
 *     "Tipos de cota e texto" (os tipos nomeados, Duplicar/Editar tipo).
 *     A cota agarra FACE, EIXO ou PONTA da peça (clique perto dela) e
 *     acompanha quando a peça anda; mais de duas referências = cadeia; um
 *     clique no vazio posiciona a linha (o 3º clique posiciona a linha).
 *   · Texto: Texto (com ou sem chamada), Símbolo, Nota-chave.
 *   · Detalhe: Linha de detalhe (estilo de linha), Região preenchida,
 *     Região de mascaramento, Componente de detalhe (biblioteca RA), Legenda.
 *   · Revisão: Nuvem de revisão (ligada a uma revisão do projeto) e
 *     Revisões do projeto (número, data, descrição, emitido por).
 *   · Seleção: clique na anotação (sem ferramenta) → Propriedades: tipo,
 *     prefixo/sufixo, EQ, Travar, texto, estilo, padrão…; Delete apaga.
 *   · Cota TRAVADA violada (a peça andou): o aviso "Restrição não
 *     satisfeita", com Mover junto / Destravar / Desfazer.
 * Sem a prévia, `ativo()` é falso e nada disto liga.
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function A7() { return global.BimAnotP7 || null; }
  function B() { return global.BIM || null; }
  function P2() { return global.Bim2D || null; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function toast(t, tipo) { try { if (global.UI && global.UI.toast) global.UI.toast(t, tipo || "info"); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function novoId() { return "n7" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36); }
  function hoje() { var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; }; return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear(); }

  /* comando da fita → o que ele faz */
  var CMDS = {
    "p7-cota-alinhada": { k: "cota", cota: "alinhada", rotulo: "Cota alinhada" },
    /* COTA RÁPIDA (29/10/2026): a mesma Cota, em modo CONTÍNUO — cada clique acrescenta um trecho e a cadeia vira de direção sozinha */
    "cota-continua": { k: "cota", cota: "alinhada", rotulo: "Cota contínua", continua: true },
    "p7-cota-linear": { k: "cota", cota: "linear", rotulo: "Cota linear" },
    "p7-cota-angular": { k: "cota", cota: "angular", rotulo: "Cota angular" },
    "p7-cota-radial": { k: "cota", cota: "radial", rotulo: "Cota radial" },
    "p7-cota-diametro": { k: "cota", cota: "diametro", rotulo: "Cota de diâmetro" },
    "p7-cota-arco": { k: "cota", cota: "arco", rotulo: "Cota de comprimento de arco" },
    "p7-cota-elevacao": { k: "cota", cota: "elevacao", rotulo: "Cota de elevação" },
    "p7-cota-inclinacao": { k: "cota", cota: "inclinacao", rotulo: "Inclinação de ponto" },
    /* COTAS (js/bimcotasui.js, 13/10/2026): a cota por coordenada (ordenada a partir de uma origem) */
    "cota-coordenada": { k: "cota", cota: "coordenada", rotulo: "Cota por coordenada" },
    "p7-texto": { k: "texto", rotulo: "Texto" },
    "p7-simbolo": { k: "simbolo", rotulo: "Símbolo" },
    /* NÍVEL DE COTA (16/11/2026): o símbolo de nível só gráfico — nome e cota na anotação, nada do modelo */
    "p7-nivel-cota": { k: "nivelCota", rotulo: "Nível de cota" },
    "p7-nota-chave": { k: "notaChave", rotulo: "Nota-chave" },
    "p7-linha-detalhe": { k: "linha", rotulo: "Linha de detalhe" },
    "p7-regiao": { k: "regiao", rotulo: "Região preenchida" },
    "p7-mascara": { k: "regiao", mascara: true, rotulo: "Região de mascaramento" },
    "p7-componente": { k: "componente", rotulo: "Componente de detalhe" },
    "p7-legenda": { k: "legenda", rotulo: "Legenda" },
    "p7-nuvem": { k: "nuvem", rotulo: "Nuvem de revisão" }
  };
  var ROTULO_TIPO = { cota: "Cota", texto: "Nota de texto", simbolo: "Símbolo", nivelCota: "Nível de cota", notaChave: "Nota-chave", nuvem: "Nuvem de revisão",
                      linha: "Linha de detalhe", regiao: "Região preenchida", componente: "Componente de detalhe", legenda: "Legenda" };

  var BimAnot2DUI = {
    _f: null,          /* ferramenta armada: { cmd, def, refs:[], pts:[], fase } */
    _sel: null,        /* a ÚLTIMA selecionada (as Propriedades falam dela) */
    _sels: [],         /* A2: TODAS as selecionadas — id de anotação, ou id de etiqueta ("<vista>|<peça>") */
    _clip: null,       /* A3: o que o Ctrl+C copiou (só anotação que não depende de peça) */
    _mouse: null,      /* A3: o último ponto do mouse numa vista 2D */
    _opc: null,        /* opções das ferramentas (a barra de opções da ferramenta) */
    _viol: {},         /* violações já avisadas */
    _ultimaVista: null,

    ativo: function () { try { return !!(global.BimPrevia && global.BimPrevia.modelador() && A7()); } catch (e) { return false; } },
    estado: function () { var b = B(); var e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; },
    opcoes: function () {
      if (this._opc) return this._opc;
      var o = null; try { o = JSON.parse(global.localStorage.getItem("orcapro:bim:anot2d:opc") || "null"); } catch (e) { o = null; }
      var p = { tipoCota: "", orient: "auto", tipoTexto: "t25", comLider: false, simbolo: "norte", estilo: "<Linhas finas>", forma: "linhas",
                padrao: "Diagonal ascendente", comp: "bloco-ceramico", revisao: "", nivNome: "Nível", nivModo: "auto", nivCota: "0,00", nivLado: "dir" };
      if (o && typeof o === "object") Object.keys(p).forEach(function (k) { if (o[k] != null) p[k] = o[k]; });
      this._opc = p; return p;
    },
    _gravarOpc: function () { try { global.localStorage.setItem("orcapro:bim:anot2d:opc", JSON.stringify(this._opc)); } catch (e) {} },

    /* ----------------------------------------------- fita e comandos */
    registrar: function (reg) {
      if (!this.ativo() || !global.BimRibbon) return false;
      var self = this, R = global.BimRibbon;
      var C = function (id, rot, ico, dica, grande, tipo) { var c = { id: id, rotulo: rot, icone: ico, dica: dica, tipo: tipo || "alterna" }; if (grande) c.grande = true; return c; };
      /* COTAS (13/10/2026): o grupo chama "Cotas" e a Cota, a Cota de nível e a Inclinação valem também no
         3D (js/bimcotasui.js troca para o 3D quando a vista ativa é o 3D); Cotar seleção, Cotar a vista,
         Furação e Arredondamento entram neste mesmo painel pelo js/bimcotasui.js */
      R.acrescentar("anotar", "Anotar", "Cotas", [
        C("p7-cota-alinhada", "Cota", "regua", "Cota: clique perto da FACE, do EIXO, da PONTA, do MEIO ou do centro de FURO de uma peça, depois da outra — mais referências fazem cadeia — e clique no vazio para posicionar a linha. O valor aparece antes do clique; Tab alterna face/eixo. A cota fica presa às peças: anda, troca de perfil e muda de nível junto. No 3D, na planta e no corte.", true),
        C("cota-continua", "Cota\ncontínua", "regua", "Cota contínua: clique o 1º ponto e depois cada ponto seguinte — cada clique acrescenta um trecho à cadeia, na mesma linha de cota, já afastada pelo Espaçamento. Se o ponto vira de direção (mais de 20°), outra cadeia começa sozinha no último ponto. Enter ou botão direito termina; Esc também (o que já foi feito fica). A tecla C liga e desliga. No 3D, na planta, no corte e na vista."),
        C("p7-cota-linear", "Cota\nlinear", "regua", "Cota linear horizontal ou vertical (Propriedades da ferramenta): mede só na direção X ou Y da vista, entre referências."),
        C("cota-coordenada", "Coordenada", "grade", "Cota por coordenada: clique a ORIGEM e depois cada ponto; Enter termina. Cada ponto mostra a distância até a origem (furação, locação de pilares, inserts). No 3D, na planta e no corte."),
        C("p7-cota-angular", "Angular", "angulo", "Cota angular: clique duas linhas (faces de parede, eixos, linhas de detalhe) e onde passa o arco."),
        C("p7-cota-radial", "Radial", "alvo", "Cota radial: clique no contorno de um pilar circular ou de um círculo/arco de detalhe e onde vai o texto."),
        C("p7-cota-diametro", "Diâmetro", "alvo", "Cota de diâmetro: clique no contorno de um pilar circular ou de um círculo de detalhe."),
        C("p7-cota-arco", "Comprimento\ndo arco", "ciclo", "Comprimento do arco: clique num arco de detalhe e onde passa a linha de cota."),
        C("p7-cota-elevacao", "Cota de\nnível", "niveis", "Cota de nível: clique no topo da peça — TOS no aço, TOL na laje e no piso (o prefixo sai sozinho) — ou no nível da vista; no corte, a altura do ponto. Acompanha a peça quando ela muda de nível. No 3D, na planta e no corte."),
        C("p7-cota-inclinacao", "Inclinação", "telhado", "Inclinação em % e em graus: na planta, clique numa água da cobertura; no corte e no 3D, clique dois pontos (as pontas da terça, da diagonal, do tubo)."),
        C("p7-tipos", "Tipos de cota\ne texto", "ajustes", "Os tipos nomeados de cota e de texto (os da RA e os do projeto): duplicar e editar o tipo — vale para todas as cotas e textos daquele tipo.", false, "botao")
      ]);
      R.acrescentar("anotar", "Anotar", "Texto", [
        C("p7-texto", "Texto", "editar", "Nota de texto na vista, com ou sem chamada (seta): o tipo de texto dá a altura (padrão RA: 2,5 · 3,5 · 5 · 7 mm), o fundo e a seta.", true),
        C("p7-simbolo", "Símbolo", "estrela", "Símbolo 2D: norte, seta, ponto de referência, escala gráfica."),
        C("p7-nivel-cota", "Nível de\ncota", "niveis", "Nível de cota: o símbolo de nível ▼ com nome e cota, SÓ no desenho (não muda o modelo). Clique onde vai: no corte e na elevação a cota é lida da altura clicada; na planta, ou digitando, vale o valor que você escrever. Sai na folha e no PDF."),
        C("p7-nota-chave", "Nota-chave", "chave", "Nota-chave: a chave num quadro na vista e o texto na Legenda.")
      ]);
      R.acrescentar("anotar", "Anotar", "Detalhe", [
        C("p7-linha-detalhe", "Linha de\ndetalhe", "pincel", "Linha de detalhe só desta vista, com estilo de linha (finas, médias, grossas, ocultas, centro, projeção, demolido): clique os pontos, Enter termina. Também círculo e arco (Propriedades da ferramenta).", true),
        C("p7-regiao", "Região\npreenchida", "area", "Região preenchida: clique o contorno (Enter ou clique no 1º ponto fecha) com o padrão de preenchimento (concreto, alvenaria, terra, areia, madeira…)."),
        C("p7-mascara", "Região de\nmascaramento", "quadrado", "Região de mascaramento: esconde o modelo por baixo (papel branco), sem borda."),
        C("p7-componente", "Componente\nde detalhe", "bloco", "Componente de detalhe da biblioteca RA (bloco cerâmico, bloco de concreto, madeira, perfil U, junta): clique onde vai."),
        C("p7-legenda", "Legenda", "lista", "Legenda da vista: lista os estilos de linha, os padrões, os componentes e as notas-chave usados nela."),
        C("p7-estilos-linha", "Estilos de\nlinha", "pincel", "Estilos de linha: os 9 da RA (só leitura) e os do projeto — novo, duplicar, renomear, excluir; nome, espessura (pena em mm de papel), cor e padrão de linha. A linha de detalhe passa a oferecer os estilos do projeto.", false, "botao"),
        C("p7-padroes-linha", "Padrões de\nlinha", "pincel", "Padrões de linha: contínua, tracejada, traço-ponto, pontilhada, traço-dois-pontos e os do Padrão RA; crie o seu por uma sequência de traço, espaço e ponto em mm de papel.", false, "botao")
      ]);
      /* A5: os mesmos dois diálogos também na aba Gerenciar (outro id: a fita não aceita o mesmo botão em dois lugares) */
      R.acrescentar("gerenciar", "Gerenciar", "Estilos de linha", [
        C("gerenc-estilos-linha", "Estilos de\nlinha", "pincel", "Estilos de linha do projeto (e os 9 da RA, só leitura): novo, duplicar, renomear, excluir; nome, espessura, cor e padrão.", true, "botao"),
        C("gerenc-padroes-linha", "Padrões de\nlinha", "pincel", "Padrões de linha (traço, espaço, ponto em mm de papel): os da RA e os do projeto.", false, "botao")
      ]);
      R.acrescentar("anotar", "Anotar", "Revisão", [
        C("p7-nuvem", "Nuvem de\nrevisão", "nuvem", "Nuvem de revisão ligada a uma revisão do projeto: clique o contorno, Enter fecha. O número da revisão aparece no identificador e a revisão vai para o carimbo.", true),
        C("p7-revisoes", "Revisões do\nprojeto", "calendario", "Revisões do projeto (número, data, descrição, emitido por) — a tabela que o carimbo das pranchas mostra.", false, "botao")
      ]);
      Object.keys(CMDS).forEach(function (k) { if (R._EXCLUSIVOS && R._EXCLUSIVOS.indexOf(k) < 0) R._EXCLUSIVOS.push(k); });
      Object.keys(CMDS).forEach(function (k) {
        reg[k] = function (e) {
          if (e && e.ligado === false) { self.desarmar(); status("Ferramenta desligada."); return true; }
          return self.armar(k) !== false;
        };
      });
      reg["p7-tipos"] = function () { self.dialogoTipos(); return true; };
      reg["p7-estilos-linha"] = reg["gerenc-estilos-linha"] = function () { self.dialogoEstilosLinha(); return true; };
      reg["p7-padroes-linha"] = reg["gerenc-padroes-linha"] = function () { self.dialogoPadroesLinha(); return true; };
      reg["p7-revisoes"] = function () { self.dialogoRevisoes(); return true; };
      this._ligarTeclado();
      return true;
    },

    /* ----------------------------------------------- vista ativa */
    vistaAtiva: function () {
      var P = P2(); if (!P) return null;
      var a = null; try { a = global.Gestao && global.Gestao._bimVxEst ? global.Gestao._bimVxEst().ativa : null; } catch (e) { a = null; }
      if (a && P.ehVista2d(a) && P._cache[a]) return a;
      if (this._ultimaVista && P._cache[this._ultimaVista]) return this._ultimaVista;
      var ks = Object.keys(P._cache || {}).filter(function (k) { return P._cache[k] && P._cache[k].el; });
      return ks[0] || null;
    },
    armar: function (cmd) {
      var def = CMDS[cmd]; if (!def) return false;
      var P = P2();
      if (!this.vistaAtiva() && P) {
        /* a anotação é da vista 2D: sem nenhuma aberta, abre a planta do 1º nível */
        try { var nv = P.niveis()[0]; if (nv) P.abrir(P.idPlanta(nv.id)); } catch (e) {}
      }
      if (!this.vistaAtiva()) { toast("A anotação vai numa vista 2D: abra uma planta ou um corte (Analisar › Planta baixa).", "aviso"); return false; }
      /* ⚠ COM O 3D NA FRENTE e uma vista 2D aberta atrás, a ferramenta armava na vista ESCONDIDA e a pessoa clicava no 3D sem
         nada acontecer (24/12/2026). Traz a vista para a frente pelo mesmo caminho de quando não há nenhuma aberta. */
      try {
        var G = global.Gestao, na = G && G._bimVxEst ? G._bimVxEst().ativa : null, alvo = this.vistaAtiva();
        if (P && P.abrir && na && !P.ehVista2d(na) && alvo !== na) P.abrir(alvo);
      } catch (eTr) {}
      this._limparPrevia();
      /* a Cota e a Cota linear são simples (2 cliques); a "Cota contínua" liga o modo cadeia — o mesmo que a tecla C */
      try { var UC = global.BimCotasUI; if (UC && UC.definirContinua && /^(p7-cota-alinhada|p7-cota-linear|cota-continua)$/.test(cmd)) UC.definirContinua(cmd === "cota-continua"); } catch (eCt) {}
      this._f = { cmd: cmd, def: def, refs: [], pts: [], fase: 0 };
      this._sel = null;
      this._marcarVistas(true);
      try { if (global.BimShell) global.BimShell.pintarProps(this.esquemaFerramenta()); } catch (e2) {}
      status(this.dica());
      if (global.FerramaoGeral) global.FerramaoGeral.revisar();   /* FERRAMENTA NA MÃO: esquadro na cota angular, lápis na linha, carimbo no símbolo */
      return true;
    },
    desarmar: function () {
      var f = this._f; this._f = null; this._limparPrevia(); this._marcarVistas(false); if (global.FerramaoGeral) global.FerramaoGeral.revisar();
      try { if (f && global.BimRibbon) global.BimRibbon.setAtivo(f.cmd, false); if (global.BimShell && global.BimShell.repintarFita) global.BimShell.repintarFita(); } catch (e) {}
      try { if (global.BimShell) global.BimShell.pintarProps(null); } catch (e2) {}
    },
    _marcarVistas: function (on) {
      var P = P2(); if (!P) return;
      Object.keys(P._cache || {}).forEach(function (k) { var c = P._cache[k]; if (c && c.el) { if (on) c.el.setAttribute("data-a7-ferr", "1"); else c.el.removeAttribute("data-a7-ferr"); } });
      /* COTAS (14/10/2026): a camada da seleção se refaz (as alças da peça selecionada saem de cima das referências) */
      try { if (global.BimSelecao && global.BimSelecao.mudou) global.BimSelecao.mudou(); } catch (eS) {}
    },
    dica: function () {
      var f = this._f; if (!f) return "";
      var d = f.def;
      if (d.k === "cota") {
        if (d.cota === "linear" || d.cota === "alinhada") return f.refs.length < 2 ? d.rotulo + ": clique a " + (f.refs.length ? "próxima" : "1ª") + " referência (face, eixo, ponta, meio ou furo da peça; Tab alterna face/eixo). Esc sai." : d.rotulo + ": mais uma referência faz cadeia; clique no VAZIO (longe de peça e de eixo) para posicionar a linha — Enter põe a linha por fora do desenho.";
        if (d.cota === "coordenada") return f.refs.length ? "Cota por coordenada: clique o próximo ponto; Enter (ou clique no vazio) termina. Tab alterna face/eixo. Esc sai." : "Cota por coordenada: clique a ORIGEM. Esc sai.";
        if (d.cota === "angular") return f.refs.length < 2 ? "Cota angular: clique a " + (f.refs.length ? "2ª" : "1ª") + " linha." : "Cota angular: clique onde passa o arco.";
        if (d.cota === "elevacao") return f.refs.length ? "Cota de elevação: clique onde vai o texto." : "Cota de elevação: clique o ponto.";
        if (d.cota === "inclinacao") return "Inclinação: clique numa água da cobertura (planta) ou dois pontos (corte).";
        return f.refs.length ? d.rotulo + ": clique onde vai o texto." : d.rotulo + ": clique no contorno do círculo ou do arco.";
      }
      if (d.k === "nivelCota") return "Nível de cota: clique onde vai o símbolo" + (this.opcoes().nivModo === "auto" ? " (a cota é lida da altura clicada no corte/elevação)." : " (cota digitada nas opções).") + " Esc sai.";
      if (d.k === "linha") return "Linha de detalhe: clique os pontos; Enter termina; Esc cancela.";
      if (d.k === "regiao" || d.k === "nuvem") return d.rotulo + ": clique o contorno; Enter (ou clique no 1º ponto) fecha.";
      if (d.k === "texto") return this.opcoes().comLider && !f.pts.length ? "Texto com chamada: clique a ponta da seta, depois onde vai o texto." : "Texto: clique onde vai o texto.";
      return d.rotulo + ": clique onde vai.";
    },

    /* Propriedades da FERRAMENTA (a barra de opções da ferramenta) */
    esquemaFerramenta: function () {
      var self = this, f = this._f, M = A7(); if (!f || !M) return null;
      var o = this.opcoes(), st = this.estado(), d = f.def, params = [];
      function lista(id, rot, valor, ops) { return { id: id, rotulo: rot, tipo: "lista", valor: valor, opcoes: ops }; }
      if (d.k === "cota") {
        var est = M.ESTILO_DA_COTA[d.cota], tipos = M.tiposCota(st).filter(function (t) { return t.estilo === est; });
        params.push(lista("tipoCota", "Tipo de cota", o.tipoCota && tipos.some(function (t) { return t.id === o.tipoCota; }) ? o.tipoCota : (tipos[0] || {}).id, tipos.map(function (t) { return { id: t.id, rotulo: t.nome }; })));
        if (d.cota === "linear" || d.cota === "coordenada") params.push(lista("orient", "Direção", o.orient, [{ id: "auto", rotulo: "Automática" }, { id: "h", rotulo: "Horizontal" }, { id: "v", rotulo: "Vertical" }]));
        /* COTAS: encaixe (Tab) e arredondamento — os mesmos do 3D (js/bimcotasui.js) */
        var U = global.BimCotasUI;
        if (U && U.paramsFerramenta) params = params.concat(U.paramsFerramenta());
      }
      if (d.k === "texto") {
        params.push(lista("tipoTexto", "Tipo de texto", o.tipoTexto, M.tiposTexto(st).map(function (t) { return { id: t.id, rotulo: t.nome }; })));
        params.push({ id: "comLider", rotulo: "Com chamada (seta)", tipo: "sim-nao", valor: !!o.comLider });
      }
      if (d.k === "nivelCota") {
        params.push({ id: "nivNome", rotulo: "Nome do nível", tipo: "texto", valor: o.nivNome });
        params.push(lista("nivModo", "Cota", o.nivModo, [{ id: "auto", rotulo: "Lida da altura clicada" }, { id: "digitada", rotulo: "Digitada" }]));
        if (o.nivModo === "digitada") params.push({ id: "nivCota", rotulo: "Cota (m)", tipo: "texto", valor: o.nivCota });
        params.push(lista("nivLado", "Texto", o.nivLado, [{ id: "dir", rotulo: "À direita do símbolo" }, { id: "esq", rotulo: "À esquerda do símbolo" }]));
      }
      if (d.k === "simbolo") params.push(lista("simbolo", "Símbolo", o.simbolo, Object.keys(M.SIMBOLOS).map(function (k) { return { id: k, rotulo: M.SIMBOLOS[k].nome }; })));
      if (d.k === "linha") {
        params.push(lista("estilo", "Estilo de linha", o.estilo, M.estilosLinha(st).filter(function (e) { return !e.invisivel; }).map(function (e) { return { id: e.id, rotulo: e.nome }; })));
        params.push(lista("forma", "Forma", o.forma, [{ id: "linhas", rotulo: "Linhas (pontos)" }, { id: "circulo", rotulo: "Círculo (centro e raio)" }, { id: "arco", rotulo: "Arco (centro, início e fim)" }]));
      }
      if (d.k === "regiao" && !d.mascara) {
        params.push(lista("padrao", "Padrão de preenchimento", o.padrao, Object.keys(M.PADROES).map(function (k) { return { id: k, rotulo: k }; })));
        params.push(lista("estilo", "Estilo da borda", o.estilo, M.estilosLinha(st).map(function (e) { return { id: e.id, rotulo: e.nome }; })));
      }
      if (d.k === "componente") params.push(lista("comp", "Componente", o.comp, Object.keys(M.COMPONENTES).map(function (k) { return { id: k, rotulo: M.COMPONENTES[k].nome }; })));
      if (d.k === "nuvem") {
        var revs = M.revisoes(st);
        params.push(lista("revisao", "Revisão", o.revisao && revs.some(function (r) { return r.id === o.revisao; }) ? o.revisao : (revs.length ? revs[revs.length - 1].id : "__nova"),
          revs.map(function (r) { return { id: r.id, rotulo: r.numero + (r.descricao ? " — " + r.descricao : "") }; }).concat([{ id: "__nova", rotulo: "Nova revisão (" + M.proximoNumero(st) + ")" }])));
        params.push({ id: "revisoes", rotulo: "Revisões", tipo: "botao", rotuloBotao: "Revisões do projeto…", fn: function () { self.dialogoRevisoes(); } });
      }
      return { daVista: false, semEditarTipo: true, titulo: d.rotulo, icone: "regua", secoes: [{ nome: "Ferramenta", params: params }],
               onMudar: function (pid, valor) {
                 if (/^bct-/.test(pid) && global.BimCotasUI) { global.BimCotasUI.mudarCfg(pid, valor); return self.esquemaFerramenta(); }
                 self.opcoes()[pid] = valor; self._gravarOpc(); return self.esquemaFerramenta();
               } };
    },

    /* ----------------------------------------------- cliques na vista 2D */
    _tol: function (id, px) {
      var P = P2(), c = P && P._cache[id]; if (!c || !c.svg || !c.svg.getScreenCTM) return 0.08;
      var m = c.svg.getScreenCTM(); return m && m.a ? (px || 9) / m.a : 0.08;
    },
    /* a cota do Nível de cota: lida da altura clicada (corte/elevação: o y do desenho é a cota com o sinal trocado; planta: o nível da vista)
       ou a digitada. → { cota (m), auto } ou null quando falta valor */
    _cotaDoNivel: function (id, p, o) {
      var P = P2(), d = P && P.def ? P.def(id) : null;
      if (o.nivModo !== "digitada") {
        if (d && d.tipo === "corte") return { cota: Math.round(-p[1] * 1000) / 1000, auto: true };
        if (d && d.nivel && isFinite(num(d.nivel.y, NaN))) return { cota: Math.round(num(d.nivel.y, 0) * 1000) / 1000, auto: true };
      }
      var tc = String(o.nivCota == null ? "" : o.nivCota).trim(), v = Number(tc.indexOf(",") >= 0 ? tc.replace(/\./g, "").replace(",", ".") : tc);
      if (String(o.nivCota == null ? "" : o.nivCota).trim() === "" || !isFinite(v)) return null;
      return { cota: v, auto: false };
    },
    _nivelY: function (id) { var P = P2(), d = P && P.def ? P.def(id) : null; return d && d.nivel ? num(d.nivel.y, 0) : null; },
    _op: function (o) {
      var b = B(); if (!b || !b.b2Op) { toast("O editor do modelo não está aberto.", "erro"); return false; }
      /* anotação AUTOMÁTICA do isométrico: mexer nela ajusta a vista (js/detalheisoui.js), não grava anotação */
      var di = global.DetalheIsoUI && global.DetalheIsoUI.aplicarOp ? global.DetalheIsoUI.aplicarOp(o) : null;
      var ok = di === null ? b.b2Op(o) : di;
      if (!ok) toast("Não consegui gravar a anotação (dado inválido).", "aviso");
      return ok;
    },
    clique2d: function (id, ev, p) {
      if (!this.ativo()) return false;
      this._ultimaVista = id;
      var f = this._f;
      if (f && global.BimRibbon && !global.BimRibbon.ativo(f.cmd)) { this.desarmar(); f = null; }
      if (!f) {
        var alvo = ev && ev.target && ev.target.closest ? ev.target.closest("[data-a7]") : null, txPerto = null, ctrl = !!(ev && (ev.ctrlKey || ev.metaKey));
        /* A1: a ETIQUETA (identificador de porta/janela/parede…) é selecionável como etiqueta — antes o clique pegava a PEÇA e um Delete apagava a peça do modelo.
           Com "Identificar por categoria" armado o clique é da ferramenta. */
        /* REVISÃO 01/12: com parede/porta/… armada na planta o clique é PONTO da ferramenta, mesmo em cima da etiqueta */
        var pmArm = false; try { pmArm = !!(global.BimPlantaModelar && global.BimPlantaModelar.ativo() && global.BimPlantaModelar.ferramenta()); } catch (ePm) {}
        /* 01/12/2026 (Rogério: "clico no ambiente e não acontece nada"): o clique em cima do NOME/ÁREA do ambiente é do ambiente
           (seleciona, arrasta, Delete) — a etiqueta da porta desenhada por cima ("80×210" sobre "CLOSET") e a anotação a 7 px pegavam antes */
        if (!alvo && !ctrl && ev && typeof document !== "undefined" && document.elementsFromPoint && isFinite(ev.clientX)) {
          try { var pilha = document.elementsFromPoint(ev.clientX, ev.clientY) || []; for (var ia = 0; ia < pilha.length && ia < 12; ia++) { var ea = pilha[ia]; if (ea && ea.closest && ea.closest(".d2-amb-tag[data-d2-rotulo]") && /d2-amb-(tx|alvo)/.test(ea.getAttribute && ea.getAttribute("class") || "")) { if (this._sels.length) this.selecionar(null, id); return false; } } } catch (eAm) {}
        }
        var etEl = !alvo && !pmArm && ev && ev.target && ev.target.closest && !this._identArmado() ? ev.target.closest("[data-d2-ident-id]") : null;
        /* CLICAR NA COTA (30/11/2026, Rogério: "estou clicando em cima da cota, não está acontecendo nada"): a linha da cota
           tem meio pixel na tela — o clique só pegava acertando o traço. Agora vale o clique PERTO (até 7 px) da linha, da
           marca ou do texto, como a cota do 3D (acharCota em js/bimcotasui.js). */
        if (!alvo && !etEl && ev) { var pk = this._pertoUtil(id, ev, p); if (pk) { alvo = pk.item; txPerto = pk.tx; } }
        /* a cota do modelo: em cima dela, ou perto (o _pertoNaTela também olha os [data-cm]) — com ferramenta de modelar armada o clique é dela */
        var cmEl = null;
        if (alvo && !alvo.getAttribute("data-a7") && alvo.getAttribute("data-cm") != null) { cmEl = pmArm ? null : alvo; alvo = null; txPerto = null; }
        if (!alvo && !etEl && !cmEl && !pmArm && ev && ev.target && ev.target.closest) cmEl = ev.target.closest("[data-cm]");
        var chave = alvo ? alvo.getAttribute("data-a7") : (etEl ? etEl.getAttribute("data-d2-ident-id") : (cmEl ? "cm:" + id + "|" + cmEl.getAttribute("data-cm") : null));
        if (chave != null) {
          chave = String(chave);
          if (ctrl) { this.alternar(chave, id); return true; }   /* A2: Ctrl+clique soma/tira da seleção */
          var jaSel = this._sels.indexOf(chave) >= 0;
          /* COTAS: na cota JÁ selecionada (sozinha), arrastar o texto move o texto e arrastar a linha muda o deslocamento */
          if (jaSel && this._sels.length === 1 && alvo && p && this._arrastoInicio(id, ev, p, txPerto)) return true;
          if (!jaSel) this._definirSel([chave], id);
          /* A1/A3: arrastar a selecionada (texto, etiqueta, linha, região…) move o grupo; sem arrastar é só o clique */
          if (p) this._gpInicio(id, ev, p, chave, jaSel);
          return true;
        }
        if (this._sels.length && !ctrl) { this.selecionar(null, id); }
        return false;
      }
      if (!p) return true;
      var M = A7(), st = this.estado(), d = f.def, o = this.opcoes(), corte = /^d2c-/.test(id), tol = this._tol(id), q = { x: p[0], y: p[1] };
      if (f.vista && f.vista !== id) { f.refs = []; f.pts = []; }
      f.vista = id;
      if (d.k === "cota") return this._cliqueCota(id, p, st, f, d, o, corte, tol);
      if (d.k === "texto") {
        if (o.comLider && !f.pts.length) { f.pts.push(q); status(this.dica()); return true; }
        var alvoL = f.pts[0] || null; f.pts = [];
        this._pedirTexto("Texto", "", function (tx) {
          var r = M.opTexto({ id: novoId(), vista: id, x: p[0], y: p[1], texto: tx, tipoTexto: o.tipoTexto, comLider: !!alvoL, lx: alvoL && alvoL.x, ly: alvoL && alvoL.y });
          if (!r.ok) { toast(r.motivo, "aviso"); return; }
          BimAnot2DUI._op(r.op); status("Texto colocado. Clique outro lugar ou Esc.");
        });
        return true;
      }
      if (d.k === "nivelCota") {
        var rn0 = this._cotaDoNivel(id, p, o);
        if (rn0 == null) { toast("Digite a cota do nível nas opções da ferramenta (em metros, ex.: 3,00).", "aviso"); return true; }
        var rn = M.opNivelCota({ id: novoId(), vista: id, x: p[0], y: p[1], nomeNivel: o.nivNome, cotaZ: rn0.cota, lado: o.nivLado, auto: rn0.auto });
        if (!rn.ok) { toast(rn.motivo, "aviso"); return true; }
        this._op(rn.op); status("Nível de cota colocado: " + M.textoNivelCota(rn.op) + ". Clique outro lugar ou Esc.");
        return true;
      }
      if (d.k === "simbolo") { var rs = M.opSimbolo({ id: novoId(), vista: id, x: p[0], y: p[1], simbolo: o.simbolo }); if (rs.ok) this._op(rs.op); return true; }
      if (d.k === "componente") { var rc = M.opComponente({ id: novoId(), vista: id, x: p[0], y: p[1], comp: o.comp }); if (rc.ok) this._op(rc.op); return true; }
      if (d.k === "legenda") { var rl = M.opLegenda({ id: novoId(), vista: id, x: p[0], y: p[1] }); if (rl.ok) { this._op(rl.op); this.desarmar(); } return true; }
      if (d.k === "notaChave") {
        this._pedirNota(function (ch, tx) { var rn = M.opNotaChave({ id: novoId(), vista: id, x: p[0], y: p[1], chave: ch, texto: tx }); if (!rn.ok) { toast(rn.motivo, "aviso"); return; } BimAnot2DUI._op(rn.op); });
        return true;
      }
      if (d.k === "linha" && o.forma !== "linhas") {
        f.pts.push(q);
        if (o.forma === "circulo" && f.pts.length === 2) {
          var c0 = f.pts[0], rr = Math.sqrt(Math.pow(q.x - c0.x, 2) + Math.pow(q.y - c0.y, 2)); f.pts = [];
          var rcirc = M.opLinha({ id: novoId(), vista: id, estilo: o.estilo, arco: { cx: c0.x, cy: c0.y, r: rr } }, st); if (rcirc.ok) this._op(rcirc.op);
        } else if (o.forma === "arco" && f.pts.length === 3) {
          var ca = f.pts[0], pa = f.pts[1], pb = f.pts[2], ra = Math.sqrt(Math.pow(pa.x - ca.x, 2) + Math.pow(pa.y - ca.y, 2)); f.pts = [];
          var rarc = M.opLinha({ id: novoId(), vista: id, estilo: o.estilo, arco: { cx: ca.x, cy: ca.y, r: ra, a0: Math.atan2(pa.y - ca.y, pa.x - ca.x), a1: Math.atan2(pb.y - ca.y, pb.x - ca.x) } }, st); if (rarc.ok) this._op(rarc.op);
        }
        this._previa(id, p); return true;
      }
      if (d.k === "linha" || d.k === "regiao" || d.k === "nuvem") {
        /* clique no 1º ponto fecha o contorno */
        if (f.pts.length >= 3 && d.k !== "linha" && Math.sqrt(Math.pow(q.x - f.pts[0].x, 2) + Math.pow(q.y - f.pts[0].y, 2)) < tol) { this.concluir(); return true; }
        f.pts.push(q); this._previa(id, p); status(this.dica()); return true;
      }
      return true;
    },
    _cliqueCota: function (id, p, st, f, d, o, corte, tol) {
      var M = A7(), q = { x: p[0], y: p[1] }, k = d.cota, self = this;
      function criar(extra) {
        var base = { id: novoId(), vista: id, cota: k, refs: f.refs, tipoCota: o.tipoCota || undefined };
        Object.keys(extra || {}).forEach(function (x) { base[x] = extra[x]; });
        /* COTAS: o arredondamento do padrão (mm na metálica), a inclinação também em graus e o TOS/TOL */
        var U = global.BimCotasUI; if (U && U.ajustarCota2d) U.ajustarCota2d(base, st, id);
        var r = M.opCota(base); if (!r.ok) { toast(r.motivo, "aviso"); return false; }
        /* o tipo escolhido precisa ser do estilo certo; se não for, fica o padrão */
        if (r.op.tipoCota && !M.tiposCota(st).some(function (t) { return t.id === r.op.tipoCota && t.estilo === M.ESTILO_DA_COTA[k]; })) delete r.op.tipoCota;
        f.refs = []; self._limparPrevia();
        var ok = self._op(r.op);
        if (ok) status(d.rotulo + " criada. Clique a próxima ou Esc.");
        return ok;
      }
      var oVista = { corte: corte, vista: id };
      if (k === "linear" || k === "alinhada" || k === "coordenada") {
        var h = this._acharCota(st, p, tol, id, corte, null);
        /* COTA RÁPIDA (29/10/2026): 1º clique = A, 2º clique = B → a cota NASCE, afastada pelo Espaçamento (cota contínua: cada
           clique é um trecho). Coordenada continua como era. */
        if (k !== "coordenada") {
          var rn = null;
          if (h && !f.refs.some(function (r) { return BimAnot2DUI._mesmaRef(r, h.ref); })) rn = h.ref;
          else if (!h) rn = { x: q.x, y: q.y };
          if (rn) { f.vista = id; return this._aposRef(id, p, st, f, d, rn, corte); }
          return true;
        }
        if (h && !f.refs.some(function (r) { return BimAnot2DUI._mesmaRef(r, h.ref); })) { f.refs.push(h.ref); status(this.dica() + " (" + h.rotulo + ")"); this._previa(id, p); return true; }
        if (f.refs.length < 2) { f.refs.push({ x: q.x, y: q.y }); this._previa(id, p); status(this.dica()); return true; }
        var orient = k !== "alinhada" ? (o.orient === "h" || o.orient === "v" ? o.orient : this._orientAuto(st, f.refs, p, corte)) : undefined;
        var prov = { tipo: "cota", cota: k, refs: f.refs, orient: orient, off: 0, vista: id };
        return criar({ orient: orient, off: M.offsetPara(st, prov, p, oVista) }) || true;
      }
      if (k === "angular") {
        if (f.refs.length < 2) {
          /* COTAS (14/10/2026): no corte (e na planta, longe de face/eixo) a linha é a ARESTA desenhada —
             a crista da rampa, o piso, o banzo da tesoura; presa à peça quando é do editor */
          var ha = M.acharRef(st, p, tol, "linha", id);
          if (!ha || ha.ref.r === "centro") ha = this._acharLinhaDesenho(st, p, tol, id);
          if (!ha) { toast("Clique perto de uma linha (face ou aresta de peça, eixo, linha de detalhe).", "aviso"); return true; }
          f.refs.push(ha.ref); status(this.dica() + " (" + (ha.rotulo || "linha") + ")"); return true;
        }
        var pa = { tipo: "cota", cota: k, refs: f.refs, off: 1 };
        return criar({ off: M.offsetPara(st, pa, p, {}) }) || true;
      }
      if (k === "radial" || k === "diametro" || k === "arco") {
        if (!f.refs.length) {
          var hc = M.acharRef(st, p, tol, "circulo", id);
          if (!hc) { toast(corte ? "No corte o círculo é o de detalhe: desenhe um círculo/arco (Linha de detalhe) ou cote o pilar circular na planta." : "Clique no contorno de um pilar circular, de uma parede curva ou de um círculo/arco de detalhe.", "aviso"); return true; }
          f.refs.push(hc.ref); status(this.dica()); return true;
        }
        var m0 = M.medirCota(st, { tipo: "cota", cota: k, refs: f.refs }, oVista);
        var ang = m0.ok ? Math.atan2(p[1] - m0.geo.c[1], p[0] - m0.geo.c[0]) : 0;
        var off = m0.ok ? Math.sqrt(Math.pow(p[0] - m0.geo.c[0], 2) + Math.pow(p[1] - m0.geo.c[1], 2)) - m0.geo.r : 0.3;
        return criar({ ang: ang, off: off }) || true;
      }
      if (k === "elevacao") {
        if (!f.refs.length) {
          /* COTAS: o topo do aço (TOS) e as pontas das peças entram pelo encaixe novo; senão, o de antes */
          /* no corte a altura é a do próprio ponto: vale qualquer encaixe (topo da laje, peitoril, degrau) */
          var hx = this._acharCota(st, p, tol, id, corte, corte ? null : "topo");
          var he = hx && hx.ref.r === "p3" ? hx : (corte ? (hx || { ref: { x: q.x, y: q.y } }) : M.acharRef(st, p, tol, "topo", id, null, { yMax: this._optDesenho(id).yCorte }));
          if (he.ref.r === "nivel") he.ref.yRef = this._nivelY(id) || 0;
          f.refs.push(he.ref); status(this.dica()); return true;
        }
        return criar({ lx: p[0], ly: p[1] }) || true;
      }
      if (k === "inclinacao") {
        if (!corte) {
          var hp = M.acharRef(st, p, tol, "plano", id);
          if (!hp) {
            /* COTAS: fora de uma água da cobertura, a inclinação entre DOIS pontos de peça (terça, tubo) */
            var h2 = this._acharCota(st, p, tol, id, false, null);
            if (h2 && h2.ref.r === "p3") { f.refs.push(h2.ref); if (f.refs.length >= 2) return criar({}) || true; status("Inclinação: clique o 2º ponto."); return true; }
            toast("Clique dentro de uma água da cobertura (ou em dois pontos de uma peça).", "aviso"); return true;
          }
          f.refs = [hp.ref]; return criar({}) || true;
        }
        var hc2 = this._acharCota(st, p, tol, id, true, null);
        f.refs.push(hc2 ? hc2.ref : { x: q.x, y: q.y });
        if (f.refs.length >= 2) return criar({}) || true;
        return true;
      }
      return true;
    },
    _contCfg: function () { var U = global.BimCotasUI; return U && U.config ? U.config() : { continua: false, espPapel: 7, lado: "auto" }; },
    /* a referência nova entra: cota simples cria no 2º ponto; contínua acrescenta o trecho e vira de direção sozinha */
    _aposRef: function (id, p, st, f, d, ref, corte) {
      var M = A7(), CRr = global.BimCotaRapida, cf = this._contCfg();
      if (!CRr || !cf.continua) {
        f.refs.push(ref);
        if (f.refs.length >= 2 || !CRr) { if (f.refs.length >= 2 && CRr) { var rs = f.refs.slice(0, 2); f.refs = []; this._cotaRapida(id, rs, p); return true; } }
        this._previa(id, p); status(this.dica()); return true;
      }
      var I = M.indice(st), vo = { corte: corte, vista: id };
      function pt(r) { var x = M.resolverRef(I, r, vo); return x && x.ok ? [x.p[0], x.p[1], 0] : null; }
      var pts = f.refs.map(pt).filter(function (q) { return !!q; }), np = pt(ref);
      if (!np) { toast("Não achei esse ponto na vista.", "aviso"); return true; }
      var res = CRr.acrescentar({ pts: pts }, np, cf.virar);
      if (res.acao === "ignora") return true;
      if (res.acao === "vira") {
        var ult = f.refs[f.refs.length - 1], fechar = f.refs.slice();
        f.refs = [ult, ref];
        this._cotaRapida(id, fechar, p);
        status("Virou de direção: outra cadeia começou no último ponto. Enter termina."); this._previa(id, p); return true;
      }
      f.refs.push(ref); this._previa(id, p); status(this.dica()); return true;
    },
    /* cria a cota: direção automática (horizontal/vertical/alinhada), lado de fora, afastamento = Espaçamento da vista */
    _cotaRapida: function (id, refs, p) {
      var f = this._f, d = f && f.def; if (!d || refs.length < 2) return false;
      var M = A7(), st = this.estado(), o = this.opcoes(), corte = /^d2c-/.test(id), CRr = global.BimCotaRapida, cf = this._contCfg(), P = P2(), cota = d.cota, orient;
      var I = M.indice(st), vo = { corte: corte, vista: id }, ra = M.resolverRef(I, refs[0], vo), rb = M.resolverRef(I, refs[1], vo);
      if (cota === "linear") orient = (o.orient === "h" || o.orient === "v") ? o.orient : this._orientAuto(st, refs, null, corte);
      else if (cota === "alinhada" && ra.ok && rb.ok) {
        var da = CRr.direcaoAuto([ra.p[0], ra.p[1], 0], [rb.p[0], rb.p[1], 0], "xy", CRr.teclas().shift);
        if (da === "h" || da === "v") { cota = "linear"; orient = da; }
      }
      var esc = 50; try { esc = P.estilo(id).escala || 50; } catch (eE) {}
      var esp = CRr.offsetPadrao({ vista: corte ? "corte" : "planta", escala: esc, espPapel: cf.espPapel });
      var b0 = { id: novoId(), vista: id, cota: cota, refs: refs, off: this._offFora(refs, cota, orient, id, esp, p, cf.lado), orient: orient, tipoCota: o.tipoCota || undefined };
      var Uc = global.BimCotasUI; if (Uc && Uc.ajustarCota2d) Uc.ajustarCota2d(b0, st, id);
      var r = M.opCota(b0); this._limparPrevia();
      if (!r.ok) { toast(r.motivo, "aviso"); return false; }
      var ok = this._op(r.op); if (ok) status(d.rotulo + " criada (Ctrl+Z desfaz). Clique a próxima, ou Esc.");
      return ok;
    },
    /* a MESMA referência (clicar duas vezes no mesmo lugar não faz cadeia): a mesma peça e a mesma parte; o
       ponto da face (loc, do desenho) só é o mesmo se for o mesmo ponto — antes dois cantos da mesma laje
       contavam como um, e o 3º clique virava "posicionar a linha" (14/10/2026) */
    _mesmaRef: function (a, b) {
      if (!a || !b || a.el == null || a.el !== b.el || a.r !== b.r || a.k !== b.k || a.i !== b.i || a.el2 !== b.el2) return false;
      function q(v) { return Math.round(num(v, 0) * 1e5); }
      if (a.k === "loc") return q(a.u) === q(b.u) && q(a.v) === q(b.v) && q(a.w) === q(b.w);
      if (a.k === "aresta") return JSON.stringify([a.a, a.b]) === JSON.stringify([b.a, b.b]);
      return true;
    },
    _orientAuto: function (st, refs, p, corte) {
      var M = A7(), I = M.indice(st), vo = { corte: corte, vista: this._f && this._f.vista }, a = M.resolverRef(I, refs[0], vo), b = M.resolverRef(I, refs[refs.length - 1], vo);
      if (!a.ok || !b.ok) return "h";
      return Math.abs(b.p[0] - a.p[0]) >= Math.abs(b.p[1] - a.p[1]) ? "h" : "v";
    },
    /* COTAS (js/bimcotas.js): o encaixe da cota na vista — as faces, eixos e pontas da P7 e os pontos
       NOTÁVEIS das peças (ponta, meio, centro de furo, cruzamento de eixos, topo do aço) projetados na
       planta ou no corte; ponto ganha de linha numa janela de 30 % da tolerância. Tab alterna face/eixo. */
    _acharCota: function (st, p, tol, id, corte, filtro) {
      /* TAB (18/10/2026): com o cursor parado, o Tab percorre os candidatos sob ele — vale o escolhido */
      var tb = this._tabC; if (tb && tb.id === id && p && Math.abs(p[0] - tb.p[0]) + Math.abs(p[1] - tb.p[1]) <= tb.raio) return tb.lista[tb.i];
      return this._acharCota0(st, p, tol, id, corte, filtro);
    },
    /* todos os candidatos sob o cursor (o 1º é o que o clique pegaria), sem repetir a mesma referência */
    _listaCota: function (st, p, tol, id, corte, filtro) {
      var M = A7(), BCm = global.BimCotas, out = [], vistos = {};
      function add(o) { if (!o || !o.ref) return; var k = JSON.stringify(o.ref); if (vistos[k]) return; vistos[k] = 1; out.push(o); }
      add(this._acharCota0(st, p, tol, id, corte, filtro));
      var U = global.BimCotasUI, pref = U && U.cfg ? U.cfg().pref : "auto";
      var h = corte || filtro === "topo" ? null : M.acharRef(st, p, tol, filtro, id, pref);
      var ch = this._candCache, extra = [];
      if (BCm && ch && ch.pts) ch.pts.forEach(function (q) { var m = BCm.maisPerto([q], p, tol); if (m) extra.push(m); });
      var dz = filtro === "topo" || !BCm ? null : this._encaixeDesenho(st, p, tol, id, M.projDe ? M.projDe(id) : { tipo: "planta" }, false);
      if (dz) extra.push(dz); if (h) extra.push(h);
      extra.sort(function (a, b) { return ((a.cl != null ? a.cl : 3) - (b.cl != null ? b.cl : 3)) || (a.dist - b.dist); });
      extra.forEach(add);
      return out;
    },
    _acharCota0: function (st, p, tol, id, corte, filtro) {
      var M = A7(), BCm = global.BimCotas, U = global.BimCotasUI, pref = U && U.cfg ? U.cfg().pref : "auto";
      var h = corte || filtro === "topo" ? null : M.acharRef(st, p, tol, filtro, id, pref);
      if (!BCm) return h;
      var proj = M.projDe ? M.projDe(id) : (corte ? null : { tipo: "planta" }); if (!proj) return h;
      var ch = this._candCache, modo = pref === "face" ? "face" : "auto";
      if (!ch || ch.st !== st || ch.id !== id || ch.modo !== modo) ch = this._candCache = { st: st, id: id, modo: modo, pts: BCm.candidatosVista(st, proj, { modo: modo, yEixo: 0, yCorte: corte ? null : this._optDesenho(id).yCorte }) };
      var pts = ch.pts;
      if (filtro === "topo") pts = pts.filter(function (q) { return q.ref && q.ref.k === "topo"; });
      var c = BCm.maisPerto(pts, p, tol);
      /* COTAS (14/10/2026): o DESENHO da vista também é referência — o canto e a aresta do que está
         cortado ou visto (topo da parede e da laje, degrau, crista da rampa, aba do perfil). Na planta,
         a cota de nível fica com o topo das peças (o canto do desenho não diz a altura). */
      var dz = filtro === "topo" || pref === "eixo" ? null : this._encaixeDesenho(st, p, tol, id, proj, false);
      /* PONTO (canto, ombreira, topo) ganha de LINHA (aresta desenhada, eixo no corte); na mesma classe, o mais
         perto. Na planta a aresta do desenho não entra quando a face da P7 já pegou (ela tem direção). */
      var CL = BCm.CLASSE || {}, cs = [];
      if (c) cs.push({ o: c, cl: c.cl != null ? c.cl : (CL[c.tipo] != null ? CL[c.tipo] : 5) });
      if (dz && (dz.tipo === "fim" || !h)) cs.push({ o: dz, cl: dz.tipo === "fim" ? 0 : 3 });
      cs.sort(function (a, b) { return (a.cl - b.cl) || (a.o.dist - b.o.dist); });
      var b0 = cs.length ? cs[0].o : null;
      if (!b0) return h;
      if (h && !(b0.dist <= h.dist + 0.3 * tol)) return h;
      return { ref: b0.ref, dist: b0.dist, rotulo: b0.rotulo, p: b0.p, tipo: b0.tipo };
    },
    /* os candidatos do desenho da vista (cache por desenho: refeito a cada extração) */
    _candDesenho: function (id) {
      var P = P2(), c = P && P._cache ? P._cache[id] : null, BCm = global.BimCotas; if (!c || !c.dados || !BCm || !BCm.candidatosDesenho) return null;
      if (!this._desCache || this._desCache.dados !== c.dados) this._desCache = { dados: c.dados, cand: BCm.candidatosDesenho(c.dados) };
      return this._desCache.cand;
    },
    _optDesenho: function (id) { var P = P2(), d = P && P.def ? P.def(id) : null; return { yCorte: d && d.nivel ? num(d.nivel.y, 0) + num(d.altura, 1.2) : 0 }; },
    _encaixeDesenho: function (st, p, tol, id, proj, soCantos) {
      var BCm = global.BimCotas, cand = this._candDesenho(id); if (!cand || !BCm.encaixeDesenho) return null;
      var o = this._optDesenho(id); o.soCantos = !!soCantos;
      return BCm.encaixeDesenho(st, cand, p, tol, proj, o);
    },
    /* a LINHA do desenho (cota angular no corte, e na planta quando não há face da P7 perto) */
    _acharLinhaDesenho: function (st, p, tol, id) {
      var M = A7(), BCm = global.BimCotas, cand = this._candDesenho(id); if (!cand || !BCm || !BCm.linhaDesenho) return null;
      var proj = M.projDe ? M.projDe(id) : null; if (!proj) return null;
      return BCm.linhaDesenho(st, cand, p, tol, proj, this._optDesenho(id));
    },
    /* Enter: fecha o contorno, termina a linha ou posiciona a cota no lugar padrão */
    concluir: function () {
      var f = this._f, M = A7(); if (!f || !M || !f.vista) return false;
      var d = f.def, o = this.opcoes(), id = f.vista, r = null;
      if (d.k === "cota" && (d.cota === "linear" || d.cota === "alinhada") && f.refs.length >= 2 && global.BimCotaRapida) {
        var rsE = f.refs.slice(); f.refs = []; return this._cotaRapida(id, rsE, null);
      }
      if (d.k === "cota" && (d.cota === "linear" || d.cota === "alinhada" || d.cota === "coordenada") && f.refs.length >= 2) {
        var orient = d.cota !== "alinhada" ? (o.orient === "h" || o.orient === "v" ? o.orient : this._orientAuto(this.estado(), f.refs, null, /^d2c-/.test(id))) : undefined;
        var b0 = { id: novoId(), vista: id, cota: d.cota, refs: f.refs, off: this._offFora(f.refs, d.cota, orient, id), orient: orient, tipoCota: o.tipoCota || undefined };
        var Uc = global.BimCotasUI; if (Uc && Uc.ajustarCota2d) Uc.ajustarCota2d(b0, this.estado(), id);
        r = M.opCota(b0);
        f.refs = [];
      } else if (d.k === "linha" && f.pts.length >= 2) { r = M.opLinha({ id: novoId(), vista: id, pts: f.pts, estilo: o.estilo }, this.estado()); f.pts = []; }
      else if (d.k === "regiao" && f.pts.length >= 3) { r = M.opRegiao({ id: novoId(), vista: id, pts: f.pts, padrao: o.padrao, estilo: d.mascara ? null : o.estilo, mascara: !!d.mascara }, this.estado()); f.pts = []; }
      else if (d.k === "nuvem" && f.pts.length >= 3) {
        var st = this.estado(), revs = M.revisoes(st), rid = o.revisao && revs.some(function (x) { return x.id === o.revisao; }) ? o.revisao : (revs.length ? revs[revs.length - 1].id : null);
        if (!rid || o.revisao === "__nova") {
          /* sem revisão: nasce a próxima (R01, R02…) — a nuvem exige uma revisão a que se ligar */
          var rv = M.opRevisao({ id: "rv" + Date.now().toString(36), numero: M.proximoNumero(st), data: hoje(), descricao: "Revisão " + M.proximoNumero(st).replace(/^R/, ""), emitidoPor: this._usuario() });
          if (!rv.ok || !this._op(rv.op)) return false;
          rid = rv.op.id; this.opcoes().revisao = rid; this._gravarOpc();
          try { if (global.BimShell) global.BimShell.pintarProps(this.esquemaFerramenta()); } catch (eP) {}
          toast("Revisão " + rv.op.numero + " criada (" + rv.op.data + "). Edite em Detalhar › Revisões do projeto.", "ok");
        }
        r = M.opNuvem({ id: novoId(), vista: id, pts: f.pts, revisao: rid }); f.pts = [];
      }
      this._limparPrevia();
      if (!r) return false;
      if (!r.ok) { toast(r.motivo, "aviso"); return false; }
      var ok = this._op(r.op); if (ok) status(d.rotulo + " criada. Continue, ou Esc.");
      return ok;
    },
    /* Enter = a posição PADRÃO da linha: por FORA do desenho (do lado contrário ao centro da vista) e além de
       todas as referências — antes ia 0,60 para um lado fixo e a acumulada da fachada atravessava a sala
       (14/10/2026) */
    _offFora: function (refs, cota, orient, id, esp, mouse, ladoCfg) {
      esp = esp > 0 ? esp : 0.6;
      var M = A7(), st = this.estado(), P = P2(), c = P && P._cache ? P._cache[id] : null, vb = c && (c.vbTotal || c.vb);
      try {
        var m = M.medirCota(st, { tipo: "cota", cota: cota, refs: refs, orient: orient, off: 0, vista: id }, { corte: /^d2c-/.test(id), vista: id });
        if (!m.ok || !m.geo || !m.geo.t || !vb) return esp;
        var tt = m.geo.t, l0 = m.geo.lineT, vs = m.geo.pts.map(function (q) { return q[0] * tt[0] + q[1] * tt[1]; });
        var cen = (vb.x + vb.w / 2) * tt[0] + (vb.y + vb.h / 2) * tt[1];
        var lado = cen > l0 ? -1 : 1;
        /* lado "do mouse": a linha vai para onde o cursor estava; "fixo": sempre o lado positivo */
        if (ladoCfg === "mouse" && mouse) lado = (mouse[0] * tt[0] + mouse[1] * tt[1]) > l0 ? 1 : -1;
        else if (ladoCfg === "fixo") lado = 1;
        var ext = lado > 0 ? Math.max.apply(null, vs) : Math.min.apply(null, vs);
        return Math.round((ext - l0 + lado * esp) * 1e4) / 1e4;
      } catch (e) { return esp; }
    },
    _usuario: function () { try { var u = global.Auth && global.Auth._usuario; return (u && (u.nome || u.email)) ? String(u.nome || u.email).slice(0, 60) : ""; } catch (e) { return ""; } },

    /* ----------------------------------------------- prévia (elástico) */
    _previa: function (id, p) {
      var f = this._f, P = P2(), c = P && P._cache[id]; if (!f || !c || !c.svg) return;
      var NS = "http://www.w3.org/2000/svg", g = c.svg.querySelector(".a7-previa");
      if (!g) { g = document.createElementNS(NS, "path"); g.setAttribute("class", "a7-previa"); g.setAttribute("vector-effect", "non-scaling-stroke"); g.setAttribute("fill", "none"); c.svg.appendChild(g); }
      var pts = [], M = A7(), st = this.estado(), corte = /^d2c-/.test(id), hS = null, pS = p;
      if (f.def.k === "cota") {
        var I = M.indice(st), vo = { corte: corte, vista: id };
        f.refs.forEach(function (r) { var x = M.resolverRef(I, r, vo); if (x.ok) pts.push([x.p[0], x.p[1]]); });
        /* COTAS: a prévia ELÁSTICA vai até o ponto ENCAIXADO (não o cursor cru) e mostra o valor antes do clique */
        if (p && (f.def.cota === "linear" || f.def.cota === "alinhada" || f.def.cota === "coordenada" || f.def.cota === "elevacao" || f.def.cota === "inclinacao")) {
          hS = this._acharCota(st, p, this._tol(id), id, corte, f.def.cota === "elevacao" && !corte ? "topo" : null);
          if (hS) { var xs = M.resolverRef(I, hS.ref, vo); if (xs.ok) pS = [xs.p[0], xs.p[1]]; }
        }
      } else f.pts.forEach(function (q) { pts.push([q.x, q.y]); });
      if (pS) pts.push(pS);
      var d = ""; pts.forEach(function (q, i) { d += (i ? "L" : "M") + q[0] + " " + q[1]; });
      g.setAttribute("d", d);
      var tx = c.svg.querySelector(".a7-previa-tx"), mk = c.svg.querySelector(".a7-previa-snap");
      if (f.def.k !== "cota" || !pS) { if (tx) tx.parentNode.removeChild(tx); if (mk) mk.parentNode.removeChild(mk); return; }
      var U = global.BimCotasUI, val = U && U.textoPrevia2d ? U.textoPrevia2d(st, id, f, hS ? hS.ref : { x: pS[0], y: pS[1] }) : "";
      var px = this._tol(id, 1);
      /* PRECISÃO (18/10/2026, pedido do Rogério: "tem uma coisa na frente e não dá para cotar"): o encaixe é um
         SÍMBOLO pequeno (9 px, só contorno) NO ponto — quadrado = extremidade/canto, triângulo = meio, X = interseção,
         ⊥ = perpendicular, círculo = centro, losango = mais próximo/face/eixo. O texto em unidade de desenho (que saía
         grande e com as letras espaçadas por cima do ponto) saiu: o nome e o valor vão numa dica pequena fora do ponto. */
      if (tx) tx.parentNode.removeChild(tx);
      var tipoM = hS ? BimAnot2DUI.formaEncaixe(hS) : null;
      if (!tipoM) { if (mk) mk.parentNode.removeChild(mk); }
      else {
        if (!mk || mk.tagName.toLowerCase() !== "path") { if (mk) mk.parentNode.removeChild(mk); mk = document.createElementNS(NS, "path"); mk.setAttribute("class", "a7-previa-snap"); mk.setAttribute("vector-effect", "non-scaling-stroke"); c.svg.appendChild(mk); }
        mk.setAttribute("d", BimAnot2DUI.caminhoEncaixe(tipoM, pS[0], pS[1], 4.5 * px)); mk.setAttribute("data-tipo", tipoM); mk.setAttribute("data-rotulo", hS.rotulo || "");
      }
      this._dica(val, hS ? (hS.rotulo || "") : "");
    },
    /* a forma do marcador pelo tipo de encaixe (e pela referência, quando o tipo não vem) */
    formaEncaixe: function (h) {
      var t = h && h.tipo, r = h && h.ref ? h.ref.r : null;
      if (t === "intersecao" || r === "cruz") return "x";
      if (t === "perpendicular") return "perp";
      if (t === "meio" || r === "meio") return "meio";
      if (t === "centro" || r === "centro" || r === "furo") return "centro";
      if (t === "fim" || /^(fim0|fim1|canto|vao0|vao1|topo|base|peitoril|verga)$/.test(String(r))) return "fim";
      return "proximo";
    },
    caminhoEncaixe: function (k, x, y, s) {
      function f(v) { return Math.round(v * 1e6) / 1e6; }
      if (k === "fim") return "M" + f(x - s) + " " + f(y - s) + "H" + f(x + s) + "V" + f(y + s) + "H" + f(x - s) + "Z";
      if (k === "meio") return "M" + f(x - s) + " " + f(y + s * 0.8) + "H" + f(x + s) + "L" + f(x) + " " + f(y - s) + "Z";
      if (k === "x") return "M" + f(x - s) + " " + f(y - s) + "L" + f(x + s) + " " + f(y + s) + "M" + f(x - s) + " " + f(y + s) + "L" + f(x + s) + " " + f(y - s);
      if (k === "perp") return "M" + f(x - s) + " " + f(y + s) + "H" + f(x + s) + "M" + f(x) + " " + f(y + s) + "V" + f(y - s);
      if (k === "centro") return "M" + f(x - s) + " " + f(y) + "A" + f(s) + " " + f(s) + " 0 1 0 " + f(x + s) + " " + f(y) + "A" + f(s) + " " + f(s) + " 0 1 0 " + f(x - s) + " " + f(y);
      return "M" + f(x) + " " + f(y - s) + "L" + f(x + s) + " " + f(y) + "L" + f(x) + " " + f(y + s) + "L" + f(x - s) + " " + f(y) + "Z";
    },
    /* a DICA do encaixe: pequena, fonte normal, 16 px abaixo e à direita do cursor. O valor da cota vai junto
       (ao vivo); o NOME some ao mover e volta depois de ~400 ms parado. Snaps › "Mostrar nome do encaixe" desliga. */
    _dica: function (val, nome) {
      if (typeof document === "undefined") return;
      var d = this._dicaEl, ev = this._ultEv, self = this;
      if (!d) { d = this._dicaEl = document.createElement("div"); d.className = "a7-dica-encaixe"; d.setAttribute("role", "status"); d.style.display = "none"; document.body.appendChild(d); }
      if (this._dicaT) { clearTimeout(this._dicaT); this._dicaT = null; }
      var nomeOn = !(global.BimBarraSnaps && global.BimBarraSnaps.mostrarNome && !global.BimBarraSnaps.mostrarNome());
      function mostrar(txt) { if (!txt || !ev) { d.style.display = "none"; return; } d.textContent = txt; d.style.left = (ev.x + 16) + "px"; d.style.top = (ev.y + 16) + "px"; d.style.display = "block"; }
      mostrar(val || ""); d.setAttribute("data-valor", val || "");
      d.setAttribute("data-nome", "");
      if (nomeOn && nome) this._dicaT = setTimeout(function () { self._dicaT = null; d.setAttribute("data-nome", nome); mostrar((val ? val + " · " : "") + nome); }, 400);
    },
    _tirarDica: function () { if (this._dicaT) { clearTimeout(this._dicaT); this._dicaT = null; } if (this._dicaEl) this._dicaEl.style.display = "none"; },
    _limparPrevia: function () {
      var P = P2(); if (!P) return;
      Object.keys(P._cache || {}).forEach(function (k) { var c = P._cache[k]; if (!c || !c.svg) return; Array.prototype.forEach.call(c.svg.querySelectorAll(".a7-previa, .a7-previa-tx, .a7-previa-snap"), function (g) { g.parentNode.removeChild(g); }); });
      this._tirarDica(); this._tabC = null;
    },
    mover2d: function (id, ev, p) {
      if (!this._f || !p) return;
      if (ev) this._ultEv = { x: ev.clientX, y: ev.clientY };
      this._ultP = { id: id, p: [p[0], p[1]] };
      if (this._tabC && (this._tabC.id !== id || Math.abs(p[0] - this._tabC.p[0]) + Math.abs(p[1] - this._tabC.p[1]) > this._tabC.raio)) this._tabC = null;
      /* COTAS: a cota mostra o encaixe e o valor desde o 1º movimento (antes do 1º clique também) */
      if (this._f.refs.length || this._f.pts.length || this._f.def.k === "cota") this._previa(id, p);
    },
    _ligarTeclado: function () {
      if (this._tecla || typeof document === "undefined") return;
      var self = this;
      this._tecla = function (ev) {
        var alvo = ev.target, campo = alvo && (alvo.tagName === "INPUT" || alvo.tagName === "TEXTAREA" || alvo.tagName === "SELECT" || alvo.isContentEditable);
        if (campo || !self.ativo()) return;
        if (ev.key === "Escape" && self._f) {
          /* 1º Esc encerra o que está em andamento; o 2º sai da ferramenta */
          if (self._f.refs.length || self._f.pts.length) {
            /* Esc não apaga o que já foi feito: a cadeia contínua com 2+ pontos é gravada */
            if (self._f.def.k === "cota" && (self._f.def.cota === "linear" || self._f.def.cota === "alinhada") && self._contCfg().continua && self._f.refs.length >= 2 && self._f.vista) { var rsC = self._f.refs.slice(); self._f.refs = []; self._cotaRapida(self._f.vista, rsC, null); }
            self._f.refs = []; self._f.pts = []; self._limparPrevia(); status(self.dica()); ev.stopPropagation(); ev.preventDefault(); return;
          }
          self.desarmar(); return;
        }
        /* cota rápida: o Enter de quem já está acostumado não pode desligar a ferramenta (nada a concluir = engole) */
        if (ev.key === "Enter" && self._f) { if (self.concluir() || self._f.def.k === "cota") { ev.stopPropagation(); ev.preventDefault(); } return; }
        /* COTAS: Tab alterna o encaixe (automático → eixo → face) */
        if (ev.key === "Tab" && self._f && self._f.def.k === "cota" && self._ultP && !ev.shiftKey) {
          /* TAB: o próximo candidato de encaixe sob o cursor (como no traçado); com um só, alterna face/eixo como antes */
          var up = self._ultP, stT = self.estado(), corteT = /^d2c-/.test(up.id), tolT = self._tol(up.id), tb = self._tabC;
          if (!tb) { var lt = self._listaCota(stT, up.p, tolT, up.id, corteT, self._f.def.cota === "elevacao" && !corteT ? "topo" : null); if (lt.length > 1) tb = self._tabC = { id: up.id, p: up.p.slice(), raio: self._tol(up.id, 3), lista: lt, i: 0 }; }
          if (tb) {
            tb.i = (tb.i + 1) % tb.lista.length; self._previa(up.id, up.p);
            status("Encaixe " + (tb.i + 1) + " de " + tb.lista.length + ": " + (tb.lista[tb.i].rotulo || "ponto") + " (Tab: o próximo). " + self.dica());
            ev.stopPropagation(); ev.preventDefault(); return;
          }
        }
        if (ev.key === "Tab" && self._f && self._f.def.k === "cota" && global.BimCotasUI && global.BimCotasUI.alternarPref) {
          var np = global.BimCotasUI.alternarPref(); self._candCache = null;
          status("Encaixe: " + np + ". " + self.dica()); ev.stopPropagation(); ev.preventDefault(); return;
        }
        if (ev.key === "Escape" && self._gp) { self._gpFim(true); ev.stopPropagation(); ev.preventDefault(); return; }
        /* REVISÃO 01/12: Esc, Delete e colar só com a planta da seleção À VISTA e sem diálogo aberto — antes, selecionar na planta, ir ao 3D/folha
           e apertar Delete apagava anotação que ninguém estava vendo (e o Delete da peça/bloco não acontecia) */
        var modalAb = false; try { var mb = document.getElementById("modal-bg"); modalAb = !!(mb && mb.offsetParent !== null && getComputedStyle(mb).display !== "none"); } catch (eMb) {}
        if (ev.key === "Escape" && !self._f && self._sels.length && !self._arr && !modalAb && self._vistaVisivel()) { self.selecionar(null); ev.stopPropagation(); ev.preventDefault(); return; }
        if (ev.key === "Escape" && self._arr) { self._arrastoFim(true); ev.stopPropagation(); ev.preventDefault(); return; }
        /* A3: copiar, colar e mexer com as setas (só com a vista 2D à vista e nenhuma ferramenta armada) */
        var ctrlK = !!(ev.ctrlKey || ev.metaKey), kk = String(ev.key || "").toLowerCase();
        if (!self._f && ctrlK && !ev.altKey && !ev.shiftKey && kk === "c" && self._sels.length && self._vistaVisivel()) { self.copiar(); ev.stopPropagation(); ev.preventDefault(); return; }
        /* REVISÃO 01/12: copiar PEÇAS (sem anotação selecionada) esquece a cópia de anotação — senão o Ctrl+V seguinte colava o texto antigo no lugar das paredes */
        if (ctrlK && !ev.altKey && !ev.shiftKey && kk === "c" && !self._sels.length) self._clip = null;
        var temPeca = false; try { var Bp = B(); temPeca = !!(Bp && Bp.selecao && (Bp.selecao().uids || []).length); } catch (eTp) {}
        if (!self._f && ctrlK && !ev.altKey && !ev.shiftKey && kk === "v" && self._clip && !temPeca && !modalAb && self._vistaVisivel()) { if (self.colar()) { ev.stopPropagation(); ev.preventDefault(); return; } }
        if (!self._f && !ctrlK && !ev.altKey && self._sels.length && /^Arrow(Left|Right|Up|Down)$/.test(ev.key || "") && self._vistaVisivel()) {
          self.empurrar(ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0, ev.key === "ArrowDown" ? 1 : ev.key === "ArrowUp" ? -1 : 0, !!ev.shiftKey);
          ev.stopPropagation(); ev.preventDefault(); return;
        }
        if ((ev.key === "Delete" || ev.key === "Backspace") && !self._f && self._sels.length && !modalAb && self._vistaVisivel()) {
          self._apagarSels();
          ev.stopPropagation(); ev.preventDefault();
        }
      };
      document.addEventListener("keydown", this._tecla, true);
      /* A4: botão direito numa anotação (sem ferramenta armada) abre o menu dela: Excluir · Copiar · Selecionar todas do mesmo tipo · Propriedades */
      document.addEventListener("contextmenu", function (e) {
        if (!self.ativo() || self._f) return;
        var P = P2(), vista = null, c = null;
        Object.keys((P && P._cache) || {}).forEach(function (k) { var q = P._cache[k]; if (!vista && q && q.svg && e.target && q.svg.contains && q.svg.contains(e.target)) { vista = k; c = q; } });
        if (!vista) return;
        var el = e.target.closest ? e.target.closest(".a7-item[data-a7], .d2-ident[data-d2-ident-id]") : null, chave = null;
        if (el && !(self._identArmado() && el.getAttribute("data-d2-ident-id"))) chave = el.getAttribute("data-a7") || el.getAttribute("data-d2-ident-id");
        if (!chave) { var pk = self._pertoUtil(vista, e, P._ptSvg ? P._ptSvg(vista, e) : null); if (pk && pk.item) chave = pk.item.getAttribute("data-a7") || (pk.item.getAttribute("data-cm") != null ? "cm:" + vista + "|" + pk.item.getAttribute("data-cm") : null); }
        if (!chave && e.target.closest) { var cmE = e.target.closest("[data-cm]"); if (cmE) chave = "cm:" + vista + "|" + cmE.getAttribute("data-cm"); }
        if (!chave) return;
        e.preventDefault(); e.stopPropagation();
        self.menuContexto(e.clientX, e.clientY, vista, String(chave));
      }, true);
      /* botão direito (sem arrastar) na cota contínua: termina esta cadeia e deixa começar outra */
      var rd = null;
      document.addEventListener("pointerdown", function (e) { if (e.button === 2) rd = { x: e.clientX, y: e.clientY }; }, true);
      document.addEventListener("contextmenu", function (e) {
        var andou = rd && (Math.abs(e.clientX - rd.x) + Math.abs(e.clientY - rd.y)) > 6; rd = null;
        var f = self._f; if (!f || !self.ativo() || andou || !f.vista || f.def.k !== "cota" || !(f.def.cota === "linear" || f.def.cota === "alinhada") || !self._contCfg().continua || f.refs.length < 2) return;
        e.preventDefault(); e.stopPropagation(); var rs = f.refs.slice(); f.refs = []; self._cotaRapida(f.vista, rs, null);
      }, true);
    },

    /* ----------------------------------------------- COTAS: arrastar a linha e o texto (13/10/2026)
     * Na cota selecionada: o texto arrastado anda (tmov do trecho), a linha arrastada muda o
     * deslocamento (off). Durante o arrasto o desenho acompanha; ao soltar vira UMA op
     * anot2dAjustar (Ctrl+Z volta). Esc cancela e devolve o que era. */
    /* a anotação PERTO do clique, em pixels de tela (o traço fino não precisa ser acertado): { item: <g data-a7>, tx: <texto do trecho> | null, d }.
       Só olha os grupos cuja caixa (com a folga) contém o ponto — o resto nem é medido. */
    _pertoNaTela: function (id, ev, raio) {
      var P = P2(), c = P && P._cache ? P._cache[id] : null; if (!c || !c.svg || !ev || !fin(ev.clientX)) return null;
      var R = raio || 7, x = ev.clientX, y = ev.clientY, melhor = null;
      function dRet(r) { var dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom); return Math.sqrt(dx * dx + dy * dy); }
      function dSeg(a, b) { var vx = b.x - a.x, vy = b.y - a.y, L = vx * vx + vy * vy, t = L > 0 ? ((x - a.x) * vx + (y - a.y) * vy) / L : 0; t = Math.max(0, Math.min(1, t)); var qx = a.x + vx * t - x, qy = a.y + vy * t - y; return Math.sqrt(qx * qx + qy * qy); }
      var gs = c.svg.querySelectorAll(".a7-item[data-a7], .d2-cota-modelo[data-cm]");
      for (var i = 0; i < gs.length; i++) {
        var g = gs[i], bg = g.getBoundingClientRect(); if (!bg.width && !bg.height) continue;
        if (x < bg.left - R || x > bg.right + R || y < bg.top - R || y > bg.bottom + R) continue;
        var fs = g.querySelectorAll("line, path, circle, rect, polyline, polygon, text");
        for (var j = 0; j < fs.length; j++) {
          var el = fs[j], d = Infinity, tag = el.tagName.toLowerCase();
          if (tag === "line" && el.getScreenCTM) {
            var m = el.getScreenCTM(); if (!m) continue;
            var a = { x: m.a * el.x1.baseVal.value + m.c * el.y1.baseVal.value + m.e, y: m.b * el.x1.baseVal.value + m.d * el.y1.baseVal.value + m.f };
            var b = { x: m.a * el.x2.baseVal.value + m.c * el.y2.baseVal.value + m.e, y: m.b * el.x2.baseVal.value + m.d * el.y2.baseVal.value + m.f };
            d = dSeg(a, b);
          } else {
            var r = el.getBoundingClientRect(); if (!r.width && !r.height) continue;   /* texto escondido pelo zoom: não conta */
            /* forma GRANDE (região, legenda, arco longo): a caixa dela cobre o que está em volta — só o clique de verdade nela conta */
            if (tag !== "text" && r.width > 3 * R && r.height > 3 * R) continue;
            d = dRet(r); if (tag === "text") d = Math.max(0, d - 3);   /* o texto pega com folga a mais (é o alvo natural) */
          }
          if (d <= R && (!melhor || d < melhor.d)) melhor = { item: g, tx: tag === "text" ? (el.closest("[data-a7-seg]") || null) : null, d: d };
        }
      }
      return melhor;
    },
    /* sem ferramenta: a anotação perto do cursor acende (azul) e o cursor vira mão — a pessoa VÊ que o clique vai pegar.
       No máximo a cada 80 ms; vista com muita anotação (> 600) fica só com o clique (o realce custaria no mover). */
    realce2d: function (id, ev) {
      if (this.ativo() && ev && fin(ev.clientX)) this._mouse = { id: id, x: ev.clientX, y: ev.clientY };   /* A3: onde o Ctrl+V cola */
      if (!this.ativo() || this._f || this._arr || !ev || ev.buttons) return;
      var agora = Date.now(); if (agora - (this._realceT || 0) < 80) return; this._realceT = agora;
      var P = P2(), c = P && P._cache ? P._cache[id] : null; if (!c || !c.svg) return;
      var pk = null;
      if (c.svg.querySelectorAll(".a7-item[data-a7]").length <= 600) pk = (ev.target && ev.target.closest && ev.target.closest("[data-a7]")) ? null : this._pertoUtil(id, ev, P._ptSvg ? P._ptSvg(id, ev) : null);
      var g = pk ? pk.item : null, ant = this._realceEl;
      if (ant === g) return;
      if (ant) { try { ant.classList.remove("a7-perto"); } catch (e) {} }
      if (g) { try { g.classList.add("a7-perto"); } catch (e2) {} }
      this._realceEl = g;
      try { if (c.el) { if (g) c.el.setAttribute("data-a7-perto", "1"); else c.el.removeAttribute("data-a7-perto"); } } catch (e3) {}
    },
    /* a anotação perto que o clique PEGA: colada no traço (até 3 px) sempre; de 3 a 7 px só se não houver peça sob o cursor —
       o tubo, a parede e a conexão ao lado da cota continuam com o clique deles (js/bimselecao.js pecaEm) */
    _pertoUtil: function (id, ev, p) {
      var pk = this._pertoNaTela(id, ev); if (!pk) return null;
      if (pk.d <= 3) return pk;
      var SL = global.BimSelecao, peca = null;
      try { peca = SL && SL.pecaEm && p ? SL.pecaEm(id, p) : null; } catch (e) { peca = null; }
      return peca ? null : pk;
    },
    _arrastoInicio: function (vista, ev, p, txPerto) {
      var M = A7(), st = this.estado(), it = M.item(st, this._sel); if (!it || it.tipo !== "cota") return false;
      var tx = txPerto || (ev.target && ev.target.closest ? ev.target.closest("[data-a7-seg]") : null);
      var modo = tx ? "texto" : (it.cota === "elevacao" || it.cota === "inclinacao" ? null : "linha"); if (!modo) return false;
      var self = this, P = P2();
      this._arr = { vista: vista, id: it.id, modo: modo, seg: tx ? String(tx.getAttribute("data-a7-seg")) : "0", p0: p, x0: ev.clientX, y0: ev.clientY, mexeu: false,
                    off: it.off, tmov: it.tmov ? JSON.parse(JSON.stringify(it.tmov)) : null };
      this._arrMove = function (e) {
        var a = self._arr; if (!a) return;
        var q = P._ptSvg(a.vista, e); if (!q) return;
        if (!a.mexeu && Math.abs(e.clientX - a.x0) + Math.abs(e.clientY - a.y0) < 4) return;
        a.mexeu = true;
        var cur = M.item(self.estado(), a.id); if (!cur) return;
        if (a.modo === "linha") { cur.off = M.offsetPara(self.estado(), cur, q, { corte: /^d2c-/.test(a.vista), vista: a.vista }); a.novo = { off: cur.off }; }
        else {
          var tm = a.tmov ? JSON.parse(JSON.stringify(a.tmov)) : {}, b = tm[a.seg] || { x: 0, y: 0 };
          tm[a.seg] = { x: Math.round((num(b.x, 0) + q[0] - a.p0[0]) * 1e4) / 1e4, y: Math.round((num(b.y, 0) + q[1] - a.p0[1]) * 1e4) / 1e4 };
          cur.tmov = tm; a.novo = { tmov: tm };
        }
        try { P.redesenhar(a.vista, false); } catch (e2) {}
      };
      this._arrUp = function () { self._arrastoFim(false); };
      document.addEventListener("pointermove", this._arrMove, true);
      document.addEventListener("pointerup", this._arrUp, true);
      status(modo === "texto" ? "Arraste o texto da cota; solte para gravar (Esc cancela)." : "Arraste a linha da cota; solte para gravar (Esc cancela).");
      return true;
    },
    _arrastoFim: function (cancelar) {
      var a = this._arr; if (!a) return false;
      this._arr = null;
      document.removeEventListener("pointermove", this._arrMove, true);
      document.removeEventListener("pointerup", this._arrUp, true);
      var cur = A7().item(this.estado(), a.id);
      if (cancelar || !a.mexeu || !a.novo) {
        if (cur) { cur.off = a.off; if (a.tmov) cur.tmov = a.tmov; else delete cur.tmov; }
        try { P2().redesenhar(a.vista, false); } catch (e) {}
        if (cancelar) status("Arrasto cancelado.");
        return false;
      }
      if (this._op({ op: "anot2dAjustar", id: a.id, campos: a.novo })) status(a.modo === "texto" ? "Texto da cota movido (Ctrl+Z volta)." : "Linha da cota no lugar novo (Ctrl+Z volta).");
      return true;
    },

    /* ----------------------------------------------- desenho (gancho no js/bim2dui.js) */
    anotarVista: function (d) {
      if (!this.ativo() || !d) return null;
      var M = A7(), st = this.estado(); if (!st || (!st.anot2d && !(global.DetalheIsoUI && global.DetalheIsoUI.ehParametrica(d.id)))) return null;
      var sm = null; if (this._sels.length) { sm = {}; this._sels.forEach(function (k) { sm[k] = 1; }); }
      return M.anotarVista(st, d.id, { nivelY: d.nivel ? num(d.nivel.y, 0) : null, sel: this._sel, sels: sm });
    },
    /* `desde` (opcional) = o número de desenho do js/bim2dui.js na hora da edição: a vista redesenhada DEPOIS dela já saiu com as
       cotas do estado novo (a anotação entra em todo redesenho) — não refaz de novo */
    _redesenhar: function (desde) {
      var P = P2(); if (!P) return;
      Object.keys(P._cache || {}).forEach(function (k) { try { var c = P._cache[k]; if (!c || !c.el) return; if (desde != null && c.svgN > desde) return; P.redesenhar(k, false); } catch (e) {} });
      this._marcarCm();
    },
    /* a cota do modelo é desenhada pela planta (não pelo desenho das anotações): o realce entra na hora, por classe */
    _marcarCm: function () {
      var P = P2(), sel = {}, self = this; if (!P) return;
      this._sels.forEach(function (k) { if (self._ehCm(k)) sel[String(k).slice(3)] = 1; });
      Object.keys(P._cache || {}).forEach(function (v) {
        var c = P._cache[v]; if (!c || !c.svg) return;
        var gs = c.svg.querySelectorAll(".d2-cota-modelo[data-cm]");
        for (var i = 0; i < gs.length; i++) { var on = !!sel[v + "|" + gs[i].getAttribute("data-cm")]; if (gs[i].classList.contains("a7-sel") !== on) gs[i].classList.toggle("a7-sel", on); }
      });
    },
    /* depois de cada replay do editor (gancho P7 no js/bim.js) */
    aposRebuild: function (st) {
      if (!this.ativo()) return;
      var self = this;
      /* a seleção só guarda o que ainda existe (a anotação ou a etiqueta apagada/desfeita sai dela) */
      var antes = this._sels.length;
      if (antes) {
        var vivos = this._sels.filter(function (k) { return self._existe(st, k); });
        if (vivos.length !== antes) { this._sels = vivos; this._sel = vivos.length ? vivos[vivos.length - 1] : null; if (!vivos.length) { try { global.BimShell.pintarProps(null); } catch (eP) {} } }
      }
      clearTimeout(this._tR);
      var P0 = P2(), n0 = P0 ? (P0._nSvg || 0) : null;
      this._tR = setTimeout(function () {
        self._redesenhar(n0);
        if (self._sels.length) self._pintarSel();
        self._conferirTravas(st);
      }, 30);
      this._snap = this._fotoPosicoes(st);
    },
    _fotoPosicoes: function (st) {
      var o = {}; arr(st && st.caixas).forEach(function (c) { o[c.id] = c.cx + "," + c.cz + "," + c.rotY; });
      arr(st && st.familias).forEach(function (f) { o[f.id] = f.x + "," + f.z; }); arr(st && st.eixos).forEach(function (e) { o[e.id] = e.x0 + "," + e.z0 + "," + e.x1 + "," + e.z1; });
      return o;
    },
    /* cota travada que deixou de valer: o aviso */
    _conferirTravas: function (st) {
      var M = A7(), vs = M.violacoes(st).filter(function (v) { return v.motivo === "travada"; }), self = this, novos = vs.filter(function (v) { return !self._viol[v.id + "|" + v.valor]; });
      var ag = {}; vs.forEach(function (v) { ag[v.id + "|" + v.valor] = 1; }); this._viol = ag;
      if (!novos.length || !global.UI || !global.UI.modal) return;
      var v = novos[0], ant = this._snapAnt || {}, agora = this._snap || {}, it = M.item(st, v.id), movida = null;
      arr(it && it.refs).forEach(function (r) { if (r.el != null && ant[r.el] != null && ant[r.el] !== agora[r.el]) movida = r.el; });
      var fmt = function (x) { return M.fmtComp(x, { unidade: "m", casas: 3 }); };
      global.UI.modal("Restrição não satisfeita", "<p>A cota travada mede agora <b>" + esc(fmt(v.valor)) + " m</b>, mas está travada em <b>" + esc(fmt(v.travado)) + " m</b>.</p><p>Mover junto leva a peça do outro lado para manter a medida travada. Escolha:</p>", [
        { texto: "Desfazer", classe: "ghost", onClick: function () { global.UI.fecharModal(); try { B().desfazer(); } catch (e) {} } },
        { texto: "Destravar a cota", classe: "ghost", onClick: function () { global.UI.fecharModal(); self._op({ op: "anot2dAjustar", id: v.id, campos: { travada: false } }); } },
        { texto: "Mover junto", classe: "primary", onClick: function () {
          global.UI.fecharModal();
          var r = M.opsManterTrava(self.estado(), v.id, movida);
          if (!r.ok) { toast(r.motivo, "aviso"); return; }
          r.ops.forEach(function (op) { self._op(op); });
        } }
      ]);
    },

    /* ----------------------------------------------- seleção e Propriedades */
    /* a etiqueta de identificador tem chave "<vista>|<peça>" (o id do identificador no estado); a anotação, o id dela */
    _ehEtiq: function (k) { return /^d2p-[\w\-]{1,80}\|/.test(String(k)); },
    _etiq: function (k, st) { var L = arr((st || this.estado() || {}).identificadores); for (var i = 0; i < L.length; i++) if (L[i] && L[i].id === String(k)) return L[i]; return null; },
    /* COTA DO MODELO (01/12/2026, Rogério: "não estou conseguindo apagar as cotas na planta baixa"): a cota feita no editor
       (Cota alinhada, op "cota" em js/bimprecisao.js) aparece na planta desenhada pelo js/desenho2d.js — não é anotação, não
       tinha como selecionar nem apagar ali. Chave "cm:<vista>|<id da cota>"; o Delete manda {op:"apagar", id}. */
    _ehCm: function (k) { return /^cm:[^|]{1,120}\|/.test(String(k)); },
    _cmId: function (k) { var s = String(k); return s.slice(s.indexOf("|") + 1); },
    _cm: function (k, st) { var id = this._cmId(k), L = arr((st || this.estado() || {}).cotas); for (var i = 0; i < L.length; i++) if (L[i] && String(L[i].id) === id) return L[i]; return null; },
    _existe: function (st, k) { if (this._ehCm(k)) return !!this._cm(k, st); return this._ehEtiq(k) ? !!this._etiq(k, st) : !!A7().item(st, k); },
    _vistaDe: function (k, st) { if (this._ehCm(k)) return String(k).slice(3).split("|")[0]; if (this._ehEtiq(k)) return String(k).split("|")[0]; var it = A7().item(st || this.estado(), k); return it ? it.vista : null; },
    _identArmado: function () { var A = global.BimAnot; return !!(A && A.P5UI && A.P5UI._ferr); },
    _definirSel: function (L, vista) {
      var vistos = {};
      this._sels = arr(L).map(String).filter(function (k) { if (!k || vistos[k]) return false; vistos[k] = 1; return true; });
      this._sel = this._sels.length ? this._sels[this._sels.length - 1] : null;
      if (vista) this._ultimaVista = vista;
      /* o que se seleciona aqui NÃO é peça: a seleção de peças sai (senão o Delete apagava a peça do modelo) */
      if (this._sels.length) { try { var SL = global.BimSelecao; if (SL && SL.uids && SL.selecionar && SL.uids().length) SL.selecionar([], "trocar"); } catch (e0) {} }
      this._redesenhar();
      if (this._sels.length) this._pintarSel(); else { try { global.BimShell.pintarProps(null); } catch (e) {} }
    },
    selecionar: function (id, vista) { this._definirSel(id == null ? [] : [id], vista); },
    /* Ctrl+clique: soma ou tira; a seleção é de UMA vista (a chave de outra vista recomeça) */
    alternar: function (id, vista) {
      var k = String(id), st = this.estado(), v = this._vistaDe(k, st), L = this._sels.slice();
      if (L.length && v && this._vistaDe(L[0], st) !== v) L = [];
      var i = L.indexOf(k); if (i >= 0) L.splice(i, 1); else L.push(k);
      this._definirSel(L, vista);
    },
    selecionarVarios: function (ks, vista, somar) { this._definirSel((somar ? this._sels : []).concat(arr(ks)), vista); },
    selecionado: function () { return this._sel; },
    selecionados: function () { return this._sels.slice(); },
    _pintarSel: function () { try { var e = this._sels.length > 1 && this.propsVarias ? this.propsVarias() : this.props(this._sel); if (e && global.BimShell) global.BimShell.pintarProps(e); } catch (e2) {} },
    /* uma op, ou várias num LOTE (um Ctrl+Z devolve tudo) */
    _opLote: function (ops, pedido) {
      if (!ops || !ops.length) return false;
      if (ops.length === 1) return this._op(ops[0]);
      return this._op({ op: "lote", id: "l" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36), origem: "anotacao", pedido: String(pedido || "Anotações").slice(0, 100), ops: ops });
    },
    /* apaga TODAS as selecionadas numa op só: a anotação (apagar) e a etiqueta (desidentificar — a peça fica) */
    _apagarSels: function () {
      var ks = this._sels.slice(), ops = [], porVista = {}, P5 = global.BimAnot && global.BimAnot.P5, n = ks.length;
      ks.forEach(function (k) {
        if (BimAnot2DUI._ehCm(k)) ops.push({ op: "apagar", id: BimAnot2DUI._cmId(k) });   /* a cota do modelo: a op do editor */
        else if (BimAnot2DUI._ehEtiq(k)) { var v = String(k).split("|")[0]; (porVista[v] = porVista[v] || []).push(String(k).slice(v.length + 1)); }
        else ops.push({ op: "apagar", id: k });
      });
      Object.keys(porVista).forEach(function (v) { var r = P5 && P5.opRemoverAlvos ? P5.opRemoverAlvos(v, porVista[v]) : { ok: false }; if (r.ok) ops.push(r.op); });
      this.selecionar(null);
      if (this._opLote(ops, "Apagar " + n + " anotações")) status(n === 1 ? "Anotação apagada (Ctrl+Z volta)." : n + " anotações apagadas de uma vez (um Ctrl+Z volta todas).");
      return true;
    },

    /* ----------------------------------------------- mover o grupo arrastando (A1 etiqueta, A3 anotações)
     * Arrastar uma das selecionadas move todas as que se movem (cota fica de fora: tem o arrasto dela). Durante
     * o arrasto o desenho acompanha (transform); ao soltar vira UM lote (Ctrl+Z volta). Esc cancela. */
    _elDe: function (c, k) {
      var L = c && c.svg ? c.svg.querySelectorAll(".a7-item, .d2-ident") : [];
      for (var i = 0; i < L.length; i++) if (L[i].getAttribute("data-a7") === k || L[i].getAttribute("data-d2-ident-id") === k) return L[i];
      return null;
    },
    _gpInicio: function (vista, ev, p, chave, jaSel) {
      var M = A7(), st = this.estado(), self = this, P = P2(), movs = [];
      this._sels.forEach(function (k) {
        if (self._vistaDe(k, st) !== vista || self._ehCm(k)) return;
        if (self._ehEtiq(k)) { var e = self._etiq(k, st); if (e) movs.push({ k: k, et: e }); }
        else { var it = M.item(st, k); if (it && it.tipo !== "cota") movs.push({ k: k, it: it }); }
      });
      this._gp = { vista: vista, p0: p, x0: ev.clientX, y0: ev.clientY, mexeu: false, movs: movs, chave: chave, jaSel: jaSel, dx: 0, dy: 0 };
      this._gpMove = function (e) {
        var g = self._gp; if (!g || !g.movs.length) return;
        if (!g.mexeu && Math.abs(e.clientX - g.x0) + Math.abs(e.clientY - g.y0) < 4) return;
        var q = P._ptSvg(g.vista, e); if (!q) return;
        g.mexeu = true; g.dx = q[0] - g.p0[0]; g.dy = q[1] - g.p0[1];
        var c = P._cache[g.vista];
        g.movs.forEach(function (mv) { var el = self._elDe(c, mv.k); if (el) el.setAttribute("transform", "translate(" + g.dx + " " + g.dy + ")"); });
      };
      this._gpUp = function () { self._gpFim(false); };
      document.addEventListener("pointermove", this._gpMove, true);
      document.addEventListener("pointerup", this._gpUp, true);
      document.addEventListener("pointercancel", this._gpUp, true);
    },
    _gpFim: function (cancelar) {
      var g = this._gp; if (!g) return false;
      this._gp = null;
      document.removeEventListener("pointermove", this._gpMove, true);
      document.removeEventListener("pointerup", this._gpUp, true);
      document.removeEventListener("pointercancel", this._gpUp, true);
      var P = P2(), c = P && P._cache ? P._cache[g.vista] : null, self = this;
      if (cancelar || !g.mexeu) {
        g.movs.forEach(function (mv) { var el = self._elDe(c, mv.k); if (el) el.removeAttribute("transform"); });
        if (cancelar) { status("Movimento cancelado."); return false; }
        /* clique sem arrastar numa que já estava num grupo: fica só ela */
        if (g.jaSel && this._sels.length > 1 && g.chave != null) this._definirSel([g.chave], g.vista);
        return false;
      }
      var ops = [], et = {}, nEt = 0, dx = Math.round(g.dx * 1e4) / 1e4, dy = Math.round(g.dy * 1e4) / 1e4, P5 = global.BimAnot && global.BimAnot.P5;
      g.movs.forEach(function (mv) {
        if (mv.et) { et[mv.et.alvo] = { dx: Math.round((num(mv.et.dx, 0) + dx) * 1e4) / 1e4, dy: Math.round((num(mv.et.dy, 0) + dy) * 1e4) / 1e4 }; nEt++; }
        else ops.push({ op: "mover", id: mv.k, dx: dx, dy: dy });
      });
      if (nEt && P5 && P5.opAjustarEtiquetas) { var r = P5.opAjustarEtiquetas({ id: g.vista }, et); if (r.ok) ops.push(r.op); }
      var n = g.movs.length;
      if (this._opLote(ops, "Mover " + n + " anotações")) status(n === 1 ? "Movida (Ctrl+Z volta)." : n + " anotações movidas de uma vez (Ctrl+Z volta).");
      return true;
    },
    /* ----------------------------------------------- A4: menu do botão direito */
    /* o "tipo" para selecionar todas iguais: a cota e o texto pelo TIPO nomeado, a linha pelo estilo, a etiqueta pela categoria da peça */
    _tipoChave: function (k, st, vista) {
      var M = A7();
      if (this._ehEtiq(k)) {
        var P = P2(), c = P && P._cache ? P._cache[vista] : null, cat = "", L = c && c.svg ? c.svg.querySelectorAll(".d2-ident[data-d2-ident-id]") : [];
        for (var i = 0; i < L.length; i++) if (L[i].getAttribute("data-d2-ident-id") === k) { cat = L[i].getAttribute("data-d2-ident-cat") || ""; break; }
        return "etiqueta:" + cat;
      }
      var it = M.item(st, k); if (!it) return null;
      if (it.tipo === "cota") return "cota:" + M.tipoCotaDe(st, it).id;
      if (it.tipo === "texto") return "texto:" + M.tipoTextoDe(st, it).id;
      if (it.tipo === "linha" || it.tipo === "regiao") return it.tipo + ":" + (it.mascara ? "mascara" : it.estilo);
      return it.tipo;
    },
    selecionarMesmoTipo: function (vista, k) {
      var st = this.estado(), M = A7(), alvo = this._tipoChave(k, st, vista), self = this, achadas = [];
      if (!alvo) return 0;
      M.itensDaVista(st, vista).forEach(function (it) { if (self._tipoChave(String(it.id), st, vista) === alvo) achadas.push(String(it.id)); });
      if (/^etiqueta:/.test(alvo)) {
        arr(st.identificadores).forEach(function (x) { if (x.vista === vista && self._tipoChave(x.id, st, vista) === alvo) achadas.push(x.id); });
      }
      this._definirSel(achadas, vista);
      status(achadas.length + " anotação(ões) do mesmo tipo nesta vista selecionada(s).");
      return achadas.length;
    },
    menuContexto: function (x, y, vista, chave) {
      var self = this, SH = global.BimShell;
      if (this._sels.indexOf(chave) < 0) this._definirSel([chave], vista);
      if (!SH || !SH._menuNo) return false;
      var n = this._sels.length;
      SH._menuNo(x, y, [
        { id: "a7-ctx-excluir", rotulo: n > 1 ? "Excluir (" + n + ")" : "Excluir", fn: function () { self._apagarSels(); } },
        { id: "a7-ctx-copiar", rotulo: "Copiar", fn: function () { self.copiar(); } },
        { id: "a7-ctx-mesmo-tipo", rotulo: "Selecionar todas do mesmo tipo nesta vista", fn: function () { self.selecionarMesmoTipo(vista, chave); } },
        { id: "a7-ctx-props", rotulo: "Propriedades", fn: function () { self._pintarSel(); try { if (SH.mostrarPropriedades) SH.mostrarPropriedades(); } catch (e) {} } }
      ]);
      return true;
    },

    /* ----------------------------------------------- A3: copiar, colar, setas */
    _vistaVisivel: function () { var P = P2(), v = this._sels.length ? this._vistaDe(this._sels[0]) : (this._mouse && this._mouse.id) || this.vistaAtiva(); return !!(P && v && P.visivel && P.visivel(v)); },
    _escalaDe: function (vista) { var P = P2(), e = P && P.estilo ? P.estilo(vista) : null; return e && e.escala ? +e.escala : 50; },
    copiar: function () {
      var M = A7(), st = this.estado(), self = this, itens = [], cotas = 0, etiq = 0;
      this._sels.forEach(function (k) {
        if (self._ehEtiq(k)) { etiq++; return; }
        if (self._ehCm(k)) { cotas++; return; }
        var it = M.item(st, k); if (!it) return;
        if (M.copiavel(it)) itens.push(JSON.parse(JSON.stringify(it))); else if (it.tipo === "cota") cotas++;
      });
      var avisos = [];
      if (cotas) avisos.push("a cota fica presa às peças — use Cotar seleção na outra vista");
      if (etiq) avisos.push("a etiqueta é da peça — use Identificar por categoria na outra vista");
      if (!itens.length) { this._clip = null; status("Nada copiado: " + (avisos.join("; ") || "selecione texto, símbolo, linha, região, nuvem ou nota-chave") + "."); return false; }
      this._clip = { itens: itens };
      status(itens.length + " anotação(ões) copiada(s)" + (avisos.length ? " (" + avisos.join("; ") + ")" : "") + ". Ctrl+V cola na posição do mouse.");
      return true;
    },
    colar: function () {
      var P = P2(), M = A7(), vista = (this._mouse && P && P.visivel && P.visivel(this._mouse.id)) ? this._mouse.id : this.vistaAtiva();
      if (!this._clip || !vista || !P) return false;
      var q = null;
      if (this._mouse && this._mouse.id === vista && P._ptSvg) q = P._ptSvg(vista, { clientX: this._mouse.x, clientY: this._mouse.y });
      if (!q) { var c = P._cache[vista], vb = c && c.vb; if (vb) q = [vb.x + vb.w / 2, vb.y + vb.h / 2]; }
      if (!q) return false;
      var r = M.opsColar(this._clip.itens, vista, { x: q[0], y: q[1] }, novoId);
      if (!r.ok) { toast(r.motivo, "aviso"); return false; }
      if (this._opLote(r.ops, "Colar " + r.ops.length + " anotações")) { this.selecionarVarios(r.ids, vista, false); status(r.ops.length + " anotação(ões) colada(s) na posição do mouse (Ctrl+Z volta tudo)."); return true; }
      return false;
    },
    /* seta: 1 mm de papel na escala da vista (Shift: 10 mm). A cota não anda (ela segue as peças). */
    empurrar: function (sx, sy, shift) {
      var M = A7(), st = this.estado(), self = this, vista = this._vistaDe(this._sels[0], st); if (!vista) return false;
      var passo = M.passoSeta(this._escalaDe(vista), shift), dx = sx * passo, dy = sy * passo, ops = [], et = {}, nEt = 0, P5 = global.BimAnot && global.BimAnot.P5, nCota = 0;
      this._sels.forEach(function (k) {
        if (self._ehCm(k)) { nCota++; return; }
        if (self._ehEtiq(k)) { var e = self._etiq(k, st); if (e) { et[e.alvo] = { dx: Math.round((num(e.dx, 0) + dx) * 1e4) / 1e4, dy: Math.round((num(e.dy, 0) + dy) * 1e4) / 1e4 }; nEt++; } return; }
        var it = M.item(st, k); if (!it) return;
        if (it.tipo === "cota") { nCota++; return; }
        ops.push({ op: "mover", id: k, dx: Math.round(dx * 1e4) / 1e4, dy: Math.round(dy * 1e4) / 1e4 });
      });
      if (nEt && P5 && P5.opAjustarEtiquetas) { var r = P5.opAjustarEtiquetas({ id: vista }, et); if (r.ok) ops.push(r.op); }
      if (!ops.length) { if (nCota) status("A cota não anda com as setas: ela segue as peças (arraste a linha ou o texto dela)."); return false; }
      var ok = this._opLote(ops, "Mover com as setas");
      if (ok) status("Movida " + (passo * 1000).toFixed(0) + " mm no modelo (" + (shift ? "10" : "1") + " mm de papel · 1:" + this._escalaDe(vista) + "). Ctrl+Z volta.");
      return ok;
    },

    /* A2: a janela de seleção (js/bimselecao.js) também pega anotação. j = { x0, y0, x1, y1, modo: "dentro"|"cruzando" } em unidades da vista.
       Esquerda→direita só o que está INTEIRO dentro; direita→esquerda o que CRUZA. Devolve as chaves. */
    pegarJanela: function (id, j) {
      var P = P2(), c = P && P._cache ? P._cache[id] : null, out = [];
      if (!c || !c.svg || !j || !this.ativo()) return out;
      var L = c.svg.querySelectorAll(".a7-item[data-a7], .d2-ident[data-d2-ident-id]");
      for (var i = 0; i < L.length; i++) {
        var g = L[i], b = null, k = g.getAttribute("data-a7") || g.getAttribute("data-d2-ident-id");
        try { b = g.getBBox(); } catch (e) { b = null; }
        if (!k || !b || (!b.width && !b.height)) continue;
        if (A7().janelaPega(b, j) && out.indexOf(k) < 0) out.push(k);
      }
      return out;
    },
    /* Propriedades de VÁRIAS: a contagem, o tipo de todas as cotas de uma vez e excluir */
    propsVarias: function () {
      var self = this, M = A7(), st = this.estado(), ks = this._sels.slice(), n = ks.length;
      var its = ks.map(function (k) { return self._ehEtiq(k) || self._ehCm(k) ? null : M.item(st, k); });
      var nEt = its.filter(function (x) { return !x; }).length, cotas = its.filter(function (x) { return x && x.tipo === "cota"; });
      var params = [{ id: "a7-n", rotulo: "Selecionadas", leitura: true, valor: n + " anotações" + (nEt ? " (" + nEt + " etiqueta" + (nEt > 1 ? "s" : "") + ")" : "") }];
      var todasCotas = cotas.length === n;
      if (todasCotas) {
        var estilos = {}; cotas.forEach(function (c) { estilos[M.ESTILO_DA_COTA[c.cota]] = 1; });
        var est = Object.keys(estilos);
        if (est.length === 1) {
          var tipos = {}; cotas.forEach(function (c) { tipos[M.tipoCotaDe(st, c).id] = 1; });
          var ids = Object.keys(tipos), comum = ids.length === 1 ? ids[0] : "";
          params.push({ id: "tipoCota", rotulo: "Tipo (todas as cotas)", tipo: "lista", valor: comum,
            opcoes: (comum ? [] : [{ id: "", rotulo: "— tipos diferentes —" }]).concat(M.tiposCota(st).filter(function (x) { return x.estilo === est[0]; }).map(function (x) { return { id: x.id, rotulo: x.nome }; })) });
        } else params.push({ id: "a7-estilos", rotulo: "Tipo", leitura: true, valor: "cotas de estilos diferentes: selecione cotas do mesmo estilo para trocar o tipo" });
      }
      params.push({ id: "a7-excluir", rotulo: "Anotações", tipo: "botao", rotuloBotao: "Excluir as " + n, fn: function () { self._apagarSels(); } });
      return { daVista: false, semEditarTipo: true, titulo: n + " anotações selecionadas", icone: "editar", secoes: [{ nome: "Seleção", params: params }],
        onMudar: function (pid, valor) {
          if (pid !== "tipoCota" || !valor) return null;
          var ops = cotas.map(function (c) { return { op: "anot2dAjustar", id: c.id, campos: { tipoCota: String(valor) } }; });
          if (self._opLote(ops, "Trocar o tipo de " + ops.length + " cotas")) status("Tipo trocado em " + ops.length + " cotas de uma vez (Ctrl+Z volta).");
          return null;
        } };
    },
    /* Propriedades da ETIQUETA (A1): a peça vinculada, a linha de chamada e o deslocamento */
    propsEtiqueta: function (k) {
      var self = this, ide = this._etiq(k); if (!ide) return null;
      var AN = global.BimAnot, P5U = AN && AN.P5UI, P5 = AN && AN.P5, r = P5U && P5U._res ? P5U._res() : null, pc = r && r.res && r.res.porId ? r.res.porId[ide.alvo] : null;
      var cat = pc && pc.nomeCategoria ? pc.nomeCategoria : "Peça", nome = pc ? (pc.nomeCategoria + (pc.marca ? " " + pc.marca : "") + (pc.tipoNome ? " (" + pc.tipoNome + ")" : "")) : String(ide.alvo);
      var aj = function (c) { var m = {}; m[ide.alvo] = c; var o = P5.opAjustarEtiquetas({ id: ide.vista }, m); return o.ok && self._op(o.op); };
      var secoes = [{ nome: "Etiqueta", params: [
        { id: "a7-peca", rotulo: "Peça vinculada", leitura: true, valor: nome },
        { id: "a7-sel-peca", rotulo: "A peça", tipo: "botao", rotuloBotao: "Selecionar a peça", fn: function () { self.selecionar(null); if (P5U && P5U.selecionar) P5U.selecionar(ide.alvo); } },
        { id: "ch", rotulo: "Linha de chamada", tipo: "sim-nao", valor: !!ide.ch },
        { id: "dx", rotulo: "Deslocamento em X", unidade: "m", tipo: "numero", passo: 0.05, valor: num(ide.dx, 0) },
        { id: "dy", rotulo: "Deslocamento em Y", unidade: "m", tipo: "numero", passo: 0.05, valor: num(ide.dy, 0) },
        { id: "a7-excluir", rotulo: "Etiqueta", tipo: "botao", rotuloBotao: "Excluir (a peça fica)", fn: function () { self._apagarSels(); } }] }];
      return { daVista: false, semEditarTipo: true, titulo: "Etiqueta — " + cat, icone: "editar", secoes: secoes,
        onMudar: function (pid, valor) {
          if (pid === "ch") aj({ ch: valor ? 1 : 0 });
          else if (pid === "dx" || pid === "dy") { var c = {}; c[pid] = num(valor, 0); aj(c); }
          return null;
        } };
    },
    propsCm: function (k) {
      var self = this, c = this._cm(k); if (!c || !c.a || !c.b) return null;
      var dx = (c.b.x - c.a.x), dz = (c.b.z - c.a.z), L = Math.sqrt(dx * dx + dz * dz);
      return { titulo: "Cota (do modelo)", tipo: "Cota alinhada", semEditarTipo: true, secoes: [
        { nome: "Cota", params: [
          { id: "cm-valor", rotulo: "Medida", leitura: true, valor: (Math.round(L * 100) / 100).toFixed(2).replace(".", ",") + " m" },
          { id: "cm-marca", rotulo: "Marca", leitura: true, valor: "a da vista (Marca da cota)" },
          { id: "cm-excluir", rotulo: "Cota", tipo: "botao", rotuloBotao: "Excluir", fn: function () { self.selecionar(null); self._op({ op: "apagar", id: self._cmId(k) }); } }
        ] }
      ] };
    },
    props: function (id) {
      if (this._ehCm(id)) return this.propsCm(id);
      if (this._ehEtiq(id)) return this.propsEtiqueta(id);
      var self = this, M = A7(), st = this.estado(), it = M.item(st, id); if (!it) return null;
      var secoes = [], aj = function (campos) { return self._op({ op: "anot2dAjustar", id: id, campos: campos }); };
      var excluir = { id: "a7-excluir", rotulo: "Anotação", tipo: "botao", rotuloBotao: "Excluir", fn: function () { self.selecionar(null); self._op({ op: "apagar", id: id }); } };
      var mapa = {};
      if (it.tipo === "cota") {
        var est = M.ESTILO_DA_COTA[it.cota], t = M.tipoCotaDe(st, it), c = it.calc || {};
        secoes.push({ nome: "Tipo", params: [
          { id: "tipoCota", rotulo: "Tipo", tipo: "lista", valor: t.id, opcoes: M.tiposCota(st).filter(function (x) { return x.estilo === est; }).map(function (x) { return { id: x.id, rotulo: x.nome }; }) },
          { id: "a7-editar-tipo", rotulo: "Tipo de cota", tipo: "botao", rotuloBotao: "Editar tipo…", fn: function () { self.editarTipo("cota", t.id, id); } }] });
        var g = [
          { id: "valor", rotulo: "Valor", leitura: true, valor: c.valor != null ? M.textoCota({ cota: it.cota }, t, c.valor, false) : "—" },
          { id: "total", rotulo: "Comprimento total", leitura: true, valor: c.total != null && (it.cota === "linear" || it.cota === "alinhada") ? M.fmtComp(c.total, t) : "—" },
          { id: "contagem", rotulo: "Contagem", leitura: true, valor: arr(it.refs).length },
          { id: "prefixo", rotulo: "Prefixo", tipo: "texto", valor: it.prefixo || "" },
          { id: "sufixo", rotulo: "Sufixo", tipo: "texto", valor: it.sufixo || "" },
          /* COTAS (13/10/2026): texto substituto e precisão da instância; a órfã avisa */
          { id: "txt", rotulo: "Texto substituto", tipo: "texto", valor: it.txt || "", dica: "Vazio = o valor medido. <> dentro do texto é o valor (ex.: <> EQ)." },
          { id: "unidade", rotulo: "Unidade", tipo: "lista", valor: it.unidade || "", opcoes: [{ id: "", rotulo: "Do tipo (" + (t.unidade || "m") + ")" }, { id: "m", rotulo: "m" }, { id: "cm", rotulo: "cm" }, { id: "mm", rotulo: "mm" }] },
          { id: "casas", rotulo: "Casas decimais", tipo: "lista", valor: it.casas == null ? "" : String(it.casas), opcoes: [{ id: "", rotulo: "Do tipo (" + (t.casas != null ? t.casas : 2) + ")" }, { id: "0", rotulo: "0" }, { id: "1", rotulo: "1" }, { id: "2", rotulo: "2" }, { id: "3", rotulo: "3" }] }];
        var orfaV = A7().violacoes ? (st.anot2d && (st.anot2d.orfas || []).indexOf(it.id) >= 0) : false;
        if (orfaV) g.unshift({ id: "a7-orfa", rotulo: "Órfã", leitura: true, valor: "a peça a que a cota estava presa foi apagada — Ctrl+Z traz a peça; ou apague a cota" });
        if (it.cota === "linear" || it.cota === "alinhada" || it.cota === "coordenada") {
          g.push({ id: "travada", rotulo: "Travar", tipo: "sim-nao", valor: !!it.travada });
          if (arr(it.refs).length >= 3) {
            g.push({ id: "eq", rotulo: "Igualdade (EQ)", tipo: "sim-nao", valor: !!it.eq });
            g.push({ id: "a7-igualar", rotulo: "Espaçar igual", tipo: "botao", rotuloBotao: "Igualar as referências", fn: function () { self.igualar(id); } });
          }
          g.push({ id: "off", rotulo: "Deslocamento da linha", unidade: "m", tipo: "numero", passo: 0.05, valor: it.off });
          if (it.cota === "linear") g.push({ id: "orient", rotulo: "Direção", tipo: "lista", valor: it.orient || "h", opcoes: [{ id: "h", rotulo: "Horizontal" }, { id: "v", rotulo: "Vertical" }] });
        }
        /* COR DA COTA (16/11/2026): própria desta cota (vence a do tipo e a da vista); vale na tela, na folha/PDF e no DXF */
        var D2c = global.Desenho2D;
        if (D2c && D2c.opcoesCor) {
          g.push({ id: "cor", rotulo: "Cor", tipo: "lista", valor: it.cor || "", opcoes: [{ id: "", rotulo: "Do tipo / da vista" }].concat(D2c.opcoesCor(it.cor).filter(function (q) { return q.id !== ""; })) });
          g.push({ id: "a7-cor-outra", rotulo: "Outra cor", tipo: "botao", rotuloBotao: "Escolher outra cor…", fn: function () { D2c.escolherCor(it.cor, function (cor) { aj({ cor: cor }); }); } });
          g.push({ id: "a7-cor-todas", rotulo: "Cotas da vista", tipo: "botao", rotuloBotao: "Aplicar esta cor a todas as cotas da vista", fn: function () {
            M.itensDaVista(self.estado(), it.vista).forEach(function (x) { if (x.tipo === "cota") self._op({ op: "anot2dAjustar", id: x.id, campos: { cor: it.cor || null } }); });
            status("Cor aplicada a todas as cotas desta vista (Ctrl+Z desfaz uma a uma).");
          } });
        }
        g.push(excluir);
        secoes.push({ nome: "Cota", params: g });
        mapa = { prefixo: "texto", sufixo: "texto", travada: "trava", eq: "bool", off: "num", orient: "texto", tipoCota: "texto", txt: "texto", unidade: "opcional", casas: "opcionalNum", cor: "opcional" };
      } else if (it.tipo === "texto") {
        var tt = M.tipoTextoDe(st, it);
        secoes.push({ nome: "Tipo", params: [
          { id: "tipoTexto", rotulo: "Tipo", tipo: "lista", valor: tt.id, opcoes: M.tiposTexto(st).map(function (x) { return { id: x.id, rotulo: x.nome }; }) },
          { id: "a7-editar-tipo", rotulo: "Tipo de texto", tipo: "botao", rotuloBotao: "Editar tipo…", fn: function () { self.editarTipo("texto", tt.id, id); } }] });
        secoes.push({ nome: "Texto", params: [
          { id: "texto", rotulo: "Texto", tipo: "texto", valor: String(it.texto || "").replace(/\n/g, " / ") },
          { id: "a7-editar-texto", rotulo: "Várias linhas", tipo: "botao", rotuloBotao: "Editar texto…", fn: function () { self._pedirTexto("Editar texto", it.texto, function (tx) { aj({ texto: tx }); }); } },
          { id: "alinhH", rotulo: "Alinhar na horizontal", tipo: "lista", valor: it.alinhH || "Esquerda", opcoes: ["Esquerda", "Centro", "Direita"].map(function (x) { return { id: x, rotulo: x }; }) },
          { id: "rot", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: 15, valor: it.rot || 0 },
          { id: "comLider", rotulo: "Chamada (seta)", leitura: true, valor: !!it.comLider }, excluir] });
        mapa = { tipoTexto: "texto", texto: "textoMulti", alinhH: "texto", rot: "num" };
      } else if (it.tipo === "simbolo") {
        secoes.push({ nome: "Símbolo", params: [
          { id: "simbolo", rotulo: "Símbolo", tipo: "lista", valor: it.simbolo, opcoes: Object.keys(M.SIMBOLOS).map(function (k) { return { id: k, rotulo: M.SIMBOLOS[k].nome }; }) },
          { id: "rot", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: 15, valor: it.rot || 0 }, excluir] });
        mapa = { simbolo: "texto", rot: "num" };
      } else if (it.tipo === "nivelCota") {
        secoes.push({ nome: "Nível de cota", params: [
          { id: "nomeNivel", rotulo: "Nome", tipo: "texto", valor: it.nomeNivel || "" },
          { id: "cotaZ", rotulo: "Cota", unidade: "m", tipo: "numero", passo: 0.01, valor: it.cotaZ },
          { id: "lado", rotulo: "Texto", tipo: "lista", valor: it.lado || "dir", opcoes: [{ id: "dir", rotulo: "À direita" }, { id: "esq", rotulo: "À esquerda" }] },
          { id: "niv-so-desenho", rotulo: "Vínculo", leitura: true, valor: "só desenho — não muda o modelo" }, excluir] });
        mapa = { nomeNivel: "texto", cotaZ: "num", lado: "texto" };
      } else if (it.tipo === "notaChave") {
        secoes.push({ nome: "Nota-chave", params: [{ id: "chave", rotulo: "Chave", tipo: "texto", valor: it.chave }, { id: "texto", rotulo: "Texto", tipo: "texto", valor: it.texto || "" }, excluir] });
        mapa = { chave: "texto", texto: "texto" };
      } else if (it.tipo === "nuvem") {
        var revs = M.revisoes(st), rv = revs.filter(function (r) { return r.id === it.revisao; })[0] || {};
        secoes.push({ nome: "Revisão", params: [
          { id: "revisao", rotulo: "Revisão", tipo: "lista", valor: it.revisao, opcoes: revs.map(function (r) { return { id: r.id, rotulo: r.numero + (r.descricao ? " — " + r.descricao : "") }; }) },
          { id: "rv-data", rotulo: "Data", leitura: true, valor: rv.data || "—" },
          { id: "rv-desc", rotulo: "Descrição", leitura: true, valor: rv.descricao || "—" },
          { id: "rv-por", rotulo: "Emitido por", leitura: true, valor: rv.emitidoPor || "—" },
          { id: "a7-revisoes", rotulo: "Revisões", tipo: "botao", rotuloBotao: "Revisões do projeto…", fn: function () { self.dialogoRevisoes(); } }, excluir] });
        mapa = { revisao: "texto" };
      } else if (it.tipo === "linha") {
        secoes.push({ nome: "Linha de detalhe", params: [{ id: "estilo", rotulo: "Estilo de linha", tipo: "lista", valor: it.estilo, opcoes: M.estilosLinha(st).filter(function (e) { return !e.invisivel; }).map(function (e) { return { id: e.id, rotulo: e.nome }; }) }, excluir] });
        mapa = { estilo: "texto" };
      } else if (it.tipo === "regiao") {
        var pr = [];
        if (!it.mascara) pr.push({ id: "padrao", rotulo: "Padrão de preenchimento", tipo: "lista", valor: it.padrao, opcoes: Object.keys(M.PADROES).map(function (k) { return { id: k, rotulo: k }; }) });
        else pr.push({ id: "masc", rotulo: "Mascaramento", leitura: true, valor: "esconde o modelo por baixo" });
        pr.push({ id: "estilo", rotulo: "Estilo da borda", tipo: "lista", valor: it.estilo, opcoes: M.estilosLinha(st).map(function (e) { return { id: e.id, rotulo: e.nome }; }) });
        pr.push(excluir);
        secoes.push({ nome: it.mascara ? "Região de mascaramento" : "Região preenchida", params: pr });
        mapa = { padrao: "texto", estilo: "texto" };
      } else if (it.tipo === "componente") {
        secoes.push({ nome: "Componente de detalhe", params: [
          { id: "comp", rotulo: "Componente", tipo: "lista", valor: it.comp, opcoes: Object.keys(M.COMPONENTES).map(function (k) { return { id: k, rotulo: M.COMPONENTES[k].nome }; }) },
          { id: "larg", rotulo: "Largura", unidade: "m", tipo: "numero", passo: 0.01, valor: it.larg },
          { id: "alt", rotulo: "Altura", unidade: "m", tipo: "numero", passo: 0.01, valor: it.alt },
          { id: "rot", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: 15, valor: it.rot || 0 }, excluir] });
        mapa = { comp: "texto", larg: "num", alt: "num", rot: "num" };
      } else if (it.tipo === "legenda") {
        secoes.push({ nome: "Legenda", params: [{ id: "titulo", rotulo: "Título", tipo: "texto", valor: it.titulo || "LEGENDA" }, excluir] });
        mapa = { titulo: "texto" };
      }
      return { daVista: false, semEditarTipo: true, titulo: ROTULO_TIPO[it.tipo] || "Anotação", icone: it.tipo === "cota" ? "regua" : it.tipo === "nuvem" ? "nuvem" : "editar", secoes: secoes,
        onMudar: function (pid, valor) {
          var k = mapa[pid]; if (!k) return null;
          if (k === "trava") { var r = M.opTravar(self.estado(), id, !!valor); if (!r.ok) toast(r.motivo, "aviso"); else self._op(r.op); return null; }
          var campos = {};
          campos[pid] = k === "num" ? num(valor, 0) : k === "bool" ? !!valor : k === "textoMulti" ? String(valor).replace(/\s+\/\s+/g, "\n") :
            k === "opcionalNum" ? (valor === "" || valor == null ? null : num(valor, 0)) : k === "opcional" ? (valor === "" || valor == null ? null : String(valor)) : String(valor);
          aj(campos);
          return null;
        } };
    },
    igualar: function (id) {
      var r = A7().opsIgualar(this.estado(), id), self = this;
      if (!r.ok) { toast(r.motivo, "aviso"); return false; }
      if (!r.ops.length) { status("As referências já estão igualmente espaçadas."); return true; }
      r.ops.forEach(function (op) { self._op(op); });
      this._op({ op: "anot2dAjustar", id: id, campos: { eq: true } });
      status("EQ: " + r.ops.length + " peça(s) movida(s) para espaçamento igual (Ctrl+Z volta).");
      return true;
    },

    /* ----------------------------------------------- diálogos */
    _pedirTexto: function (titulo, inicial, fn) {
      if (!global.UI || !global.UI.modal) { var t = global.prompt ? global.prompt(titulo, inicial || "") : null; if (t) fn(t); return; }
      global.UI.modal(titulo, '<textarea id="a7-texto" rows="4" style="width:100%" placeholder="Uma linha por linha do texto">' + esc(inicial || "") + "</textarea>", [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Colocar", classe: "primary", onClick: function () { var v = (document.getElementById("a7-texto") || {}).value || ""; global.UI.fecharModal(); if (v.trim()) fn(v.replace(/\s+$/, "")); } }
      ]);
      setTimeout(function () { var i = document.getElementById("a7-texto"); if (i) i.focus(); }, 30);
    },
    _pedirNota: function (fn) {
      global.UI.modal("Nota-chave", '<label>Chave<br><input id="a7-chave" type="text" placeholder="ex.: 02.01" style="width:100%"></label><br><label>Texto<br><input id="a7-chave-tx" type="text" placeholder="ex.: Bloco cerâmico 14×19" style="width:100%"></label>', [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Colocar", classe: "primary", onClick: function () { var c = (document.getElementById("a7-chave") || {}).value || "", t = (document.getElementById("a7-chave-tx") || {}).value || ""; global.UI.fecharModal(); if (c.trim()) fn(c.trim(), t.trim()); } }
      ]);
    },
    /* Editar tipo: tipo da RA → nasce um tipo do PROJETO (cópia); tipo do projeto → muda para todas as instâncias */
    editarTipo: function (cat, tipoId, itemId) {
      var self = this, M = A7(), st = this.estado(), lista = cat === "cota" ? M.tiposCota(st) : M.tiposTexto(st), t = lista.filter(function (x) { return x.id === tipoId; })[0];
      if (!t || !global.UI) return false;
      var defs = cat === "cota" ? M.PARAMS_TIPO_COTA : M.PARAMS_TIPO_TEXTO, novo = !!t.ra;
      var h = '<p class="fraco">' + (novo ? "O tipo da RA não muda: gravar cria um tipo do projeto com estes valores." : "Muda todas as " + (cat === "cota" ? "cotas" : "notas") + " deste tipo.") + '</p><table class="tbl"><tbody>' +
        '<tr><td>Nome do tipo</td><td><input data-a7t="nome" type="text" value="' + esc(novo ? t.nome + " (projeto)" : t.nome) + '"></td></tr>' +
        defs.map(function (p) {
          var v = t[p.campo], campo;
          if (p.dado === "simnao") campo = '<input data-a7t="' + p.campo + '" type="checkbox"' + (v ? " checked" : "") + ">";
          else if (p.opcoes) campo = '<select data-a7t="' + p.campo + '">' + p.opcoes.map(function (o) { return '<option value="' + esc(o) + '"' + (String(v) === o ? " selected" : "") + ">" + esc((M.MARCAS[o] || M.SETAS[o] || o)) + "</option>"; }).join("") + "</select>";
          else campo = '<input data-a7t="' + p.campo + '" type="' + (p.dado === "numero" || p.dado === "pena" ? "number" : "text") + '" step="any" value="' + esc(v == null ? "" : v) + '">';
          return "<tr><td>" + esc(p.nome) + (p.un ? " (" + p.un + ")" : "") + "</td><td>" + campo + "</td></tr>";
        }).join("") + "</tbody></table>";
      global.UI.modal("Editar tipo — " + t.nome, h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Gravar tipo", classe: "primary", onClick: function () {
          var vals = {}, nome = t.nome;
          Array.prototype.forEach.call(document.querySelectorAll("[data-a7t]"), function (el) {
            var k = el.getAttribute("data-a7t"); if (k === "nome") { nome = el.value; return; }
            var p = defs.filter(function (x) { return x.campo === k; })[0] || {};
            vals[k] = el.type === "checkbox" ? el.checked : (p.dado === "numero" || p.dado === "pena") ? num(el.value, t[k]) : el.value;
          });
          global.UI.fecharModal();
          var nid = novo ? "tp" + Date.now().toString(36) : t.id;
          if (self._op({ op: "anot2dTipo", id: nid, cat: cat, nome: nome || t.nome, base: t.id, valores: vals }) && novo && itemId) {
            var c = {}; c[cat === "cota" ? "tipoCota" : "tipoTexto"] = nid; self._op({ op: "anot2dAjustar", id: itemId, campos: c });
          }
        } }
      ]);
      return true;
    },
    /* ----------------------------------------------- A5/A6: pedir nome / pedir substituto (os diálogos de gerenciar) */
    _pedirNome: function (titulo, inicial, fn, aoCancelar) {
      if (!global.UI || !global.UI.modal) return false;
      global.UI.modal(titulo, '<label>Nome<br><input id="a7-nome-novo" type="text" style="width:100%" value="' + esc(inicial || "") + '"></label>', [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); if (aoCancelar) aoCancelar(); } },
        { texto: "OK", classe: "primary", onClick: function () { var v = (document.getElementById("a7-nome-novo") || {}).value || ""; global.UI.fecharModal(); fn(v); } }
      ]);
      setTimeout(function () { var i = document.getElementById("a7-nome-novo"); if (i) { i.focus(); i.select(); } }, 30);
      return true;
    },
    /* excluir o que está em uso: escolhe quem fica no lugar. opcoes = [{id, rotulo}] */
    _pedirSubstituto: function (titulo, texto, opcoes, fn, aoCancelar) {
      if (!global.UI || !global.UI.modal) return false;
      global.UI.modal(titulo, '<p>' + esc(texto) + '</p><label>Substituto<br><select id="a7-subst" style="width:100%">' + opcoes.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.rotulo) + "</option>"; }).join("") + "</select></label>", [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); if (aoCancelar) aoCancelar(); } },
        { texto: "Excluir e substituir", classe: "primary", onClick: function () { var v = (document.getElementById("a7-subst") || {}).value || ""; global.UI.fecharModal(); fn(v); } }
      ]);
      return true;
    },
    _amostraLinha: function (mm, pena, cor, invisivel) {
      if (invisivel) return '<span class="fraco">invisível</span>';
      var M = A7(), px = 96 / 25.4, w = Math.max(1, Math.round((M.PENAS_RA[pena] || 0.13) * px * 2) / 2);
      var dash = (mm && mm.length) ? ' stroke-dasharray="' + mm.map(function (v) { return Math.max(0.6, Math.round(v * px * 10) / 10); }).join(" ") + '"' : "";
      return '<svg width="130" height="12" aria-hidden="true"><line x1="2" y1="6" x2="128" y2="6" stroke="' + esc(cor || "#111") + '" stroke-width="' + w + '"' + dash + "/></svg>";
    },
    _nomeUnico: function (base, existe) { var n = base, i = 2; while (existe(n)) { n = base + " " + i; i++; } return n; },
    /* o padrão (id) que desenha este traço — para duplicar um estilo da RA, que guarda só o vetor */
    _padraoDeTraco: function (traco, st) {
      var M = A7(), L = M.padroesLinha(st); if (!traco || !traco.length) return "continua";
      for (var i = 0; i < L.length; i++) if (L[i].mm.length === traco.length && L[i].mm.every(function (v, j) { return Math.abs(v - traco[j]) < 1e-6; })) return L[i].id;
      return "continua";
    },

    /* ----------------------------------------------- A5: ESTILOS DE LINHA (diálogo) */
    dialogoEstilosLinha: function (selId) {
      var self = this, M = A7(), st = this.estado(); if (!M || !global.UI) return false;
      var L = M.estilosLinha(st), pads = M.padroesLinha(st);
      var sel = L.filter(function (e) { return e.id === selId; })[0] || L[0];
      var mmPena = function (p) { return String(M.PENAS_RA[p]).replace(".", ",") + " mm"; };
      var penas = Object.keys(M.PENAS_RA).map(Number).sort(function (a, b) { return M.PENAS_RA[a] - M.PENAS_RA[b] || a - b; });
      var ro = sel.ra ? " disabled" : "";
      var h = '<p class="fraco">Os 9 estilos da RA são fixos (só leitura); os do projeto ficam salvos no projeto e valem para as linhas de detalhe e as bordas de região. Excluir um estilo em uso pede o estilo que fica no lugar.</p>' +
        '<table class="tbl" id="a7-est-tab" style="margin-bottom:10px"><thead><tr><th>Nome</th><th>Espessura</th><th>Padrão</th><th>Origem</th></tr></thead><tbody>' +
        L.map(function (e) {
          return '<tr data-a7-est="' + esc(e.id) + '" style="cursor:pointer' + (e.id === sel.id ? ";background:rgba(26,108,181,.14)" : "") + '"><td>' + esc(e.nome) + "</td><td>" + mmPena(e.pena) + " (pena " + e.pena + ")</td><td>" + self._amostraLinha(e.traco, e.pena, e.cor, e.invisivel) + "</td><td>" + (e.ra ? "RA" : "Projeto") + "</td></tr>";
        }).join("") + "</tbody></table>" +
        '<table class="tbl"><tbody>' +
        '<tr><td>Nome</td><td><input data-a7e="nome" type="text" value="' + esc(sel.nome) + '"' + ro + "></td></tr>" +
        '<tr><td>Espessura (pena)</td><td><select data-a7e="pena"' + ro + ">" + penas.map(function (p) { return '<option value="' + p + '"' + (p === sel.pena ? " selected" : "") + ">" + mmPena(p) + " — pena " + p + "</option>"; }).join("") + "</select></td></tr>" +
        '<tr><td>Cor</td><td><input data-a7e="cor" type="color" value="' + esc(/^#[0-9a-f]{6}$/i.test(sel.cor) ? sel.cor : "#111111") + '"' + ro + '> <label><input data-a7e="semcor" type="checkbox"' + (sel.cor ? "" : " checked") + ro + "> a tinta do desenho</label></td></tr>" +
        '<tr><td>Padrão de linha</td><td><select data-a7e="padrao"' + ro + ">" + pads.map(function (p) { return '<option value="' + esc(p.id) + '"' + ((sel.padrao || self._padraoDeTraco(sel.traco, st)) === p.id ? " selected" : "") + ">" + esc(p.nome) + (p.ra ? "" : " (projeto)") + "</option>"; }).join("") + "</select></td></tr>" +
        "</tbody></table>" + (sel.ra ? '<p class="fraco">Estilo da RA: só leitura. Use Duplicar para criar um igual e editar.</p>' : "");
      function reabrir(id) { global.UI.fecharModal(); self.dialogoEstilosLinha(id); }
      function lerCampos() {
        var o = { id: sel.id };
        Array.prototype.forEach.call(document.querySelectorAll("[data-a7e]"), function (el) { o[el.getAttribute("data-a7e")] = el.type === "checkbox" ? el.checked : el.value; });
        o.pena = +o.pena; o.cor = o.semcor ? "" : o.cor; return o;
      }
      var botoes = [
        { texto: "Fechar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Novo", classe: "ghost", onClick: function () {
          var nome = self._nomeUnico("Novo estilo", function (n) { return !M.nomeEstiloLivre(st, n); }), r = M.opEstilo(st, { nome: nome, pena: 2, cor: "", padrao: "continua" });
          if (!r.ok) { toast(r.motivo, "aviso"); return; }
          self._op(r.op); reabrir(r.id);
        } },
        { texto: "Duplicar", classe: "ghost", onClick: function () {
          var base = sel.nome.replace(/[<>]/g, ""), nome = self._nomeUnico(base + " (cópia)", function (n) { return !M.nomeEstiloLivre(st, n); });
          var r = M.opEstilo(st, { nome: nome, pena: sel.pena, cor: sel.cor || "", padrao: sel.padrao || self._padraoDeTraco(sel.traco, st) });
          if (!r.ok) { toast(r.motivo, "aviso"); return; }
          self._op(r.op); reabrir(r.id);
        } }
      ];
      if (!sel.ra) {
        botoes.push({ texto: "Renomear", classe: "ghost", onClick: function () {
          global.UI.fecharModal();
          self._pedirNome("Renomear o estilo de linha", sel.nome, function (nome) {
            var r = M.opEstilo(st, { id: sel.id, nome: nome, pena: sel.pena, cor: sel.cor, padrao: sel.padrao });
            if (!r.ok) { toast(r.motivo, "aviso"); self.dialogoEstilosLinha(sel.id); return; }
            self._op(r.op); self.dialogoEstilosLinha(sel.id);
          }, function () { self.dialogoEstilosLinha(sel.id); });
        } });
        botoes.push({ texto: "Excluir", classe: "ghost", onClick: function () {
          var r = M.opsEstiloRemover(st, sel.id, null);
          if (!r.ok && r.emUso) {
            global.UI.fecharModal();
            self._pedirSubstituto("Excluir o estilo em uso", "O estilo \"" + sel.nome + "\" está em uso em " + r.emUso + " linha(s)/região(ões). Qual estilo fica no lugar?",
              M.estilosLinha(st).filter(function (e) { return e.id !== sel.id && !e.invisivel; }).map(function (e) { return { id: e.id, rotulo: e.nome }; }),
              function (sub) {
                var r2 = M.opsEstiloRemover(self.estado(), sel.id, sub);
                if (!r2.ok) { toast(r2.motivo, "aviso"); self.dialogoEstilosLinha(sel.id); return; }
                self._opLote(r2.ops, "Excluir o estilo de linha"); status("Estilo excluído; as " + r2.emUso + " linha(s) passaram para o substituto (Ctrl+Z volta tudo)."); self.dialogoEstilosLinha();
              }, function () { self.dialogoEstilosLinha(sel.id); });
            return;
          }
          if (!r.ok) { toast(r.motivo, "aviso"); return; }
          self._opLote(r.ops, "Excluir o estilo de linha"); reabrir();
        } });
        botoes.push({ texto: "Gravar alterações", classe: "primary", onClick: function () {
          var o = lerCampos(), r = M.opEstilo(st, { id: sel.id, nome: o.nome, pena: o.pena, cor: o.cor, padrao: o.padrao });
          if (!r.ok) { toast(r.motivo, "aviso"); return; }
          self._op(r.op); status("Estilo \"" + o.nome + "\" gravado (Ctrl+Z desfaz)."); reabrir(sel.id);
        } });
      }
      global.UI.modal("Estilos de linha", h, botoes);
      Array.prototype.forEach.call(document.querySelectorAll("[data-a7-est]"), function (tr) {
        tr.onclick = function () { reabrir(tr.getAttribute("data-a7-est")); };
      });
      return true;
    },

    /* ----------------------------------------------- A5: PADRÕES DE LINHA (diálogo) */
    dialogoPadroesLinha: function (selId) {
      var self = this, M = A7(), st = this.estado(); if (!M || !global.UI) return false;
      var L = M.padroesLinha(st), sel = L.filter(function (p) { return p.id === selId; })[0] || L[0];
      var fmt = function (v) { return String(v).replace(".", ","); };
      var seq = M.sequenciaDe(sel.mm.length ? sel.mm : [4, 2]), ro = sel.ra ? " disabled" : "";
      function linhaSeq(r, i) {
        var desenha = i % 2 === 0;
        return '<tr data-a7-seq="' + i + '"><td>' + (i + 1) + "</td><td>" + (desenha ? '<select data-a7s="k"' + ro + '><option value="traco"' + (r.k === "traco" ? " selected" : "") + '>Traço</option><option value="ponto"' + (r.k === "ponto" ? " selected" : "") + ">Ponto</option></select>" : 'Espaço<input data-a7s="k" type="hidden" value="espaco">') +
          '</td><td><input data-a7s="v" type="text" style="width:5em" value="' + esc(fmt(r.v)) + '"' + (r.k === "ponto" ? " disabled" : ro) + "> mm</td></tr>";
      }
      var h = '<p class="fraco">Cada padrão é uma sequência de traço (ou ponto) e espaço, em mm de PAPEL (a folha e o PDF levam o mesmo tracejado, na escala da vista). Os da RA são fixos; crie o seu aqui.</p>' +
        '<table class="tbl" id="a7-pad-tab" style="margin-bottom:10px"><thead><tr><th>Nome</th><th>Sequência (mm)</th><th>Amostra</th><th>Origem</th></tr></thead><tbody>' +
        L.map(function (p) {
          return '<tr data-a7-pad="' + esc(p.id) + '" style="cursor:pointer' + (p.id === sel.id ? ";background:rgba(26,108,181,.14)" : "") + '"><td>' + esc(p.nome) + "</td><td>" + (p.mm.length ? p.mm.map(fmt).join(" · ") : "contínua") + "</td><td>" + self._amostraLinha(p.mm, 3, "#111", false) + "</td><td>" + (p.ra ? "RA" : "Projeto") + "</td></tr>";
        }).join("") + "</tbody></table>" +
        '<table class="tbl"><tbody><tr><td>Nome</td><td><input data-a7p="nome" type="text" value="' + esc(sel.nome) + '"' + ro + "></td></tr></tbody></table>" +
        '<table class="tbl" id="a7-seq-tab"><thead><tr><th>#</th><th>Parte</th><th>Comprimento</th></tr></thead><tbody>' + seq.map(linhaSeq).join("") + "</tbody></table>" +
        (sel.ra ? '<p class="fraco">Padrão da RA: só leitura. Use Duplicar para criar um igual e editar.</p>' : '<p><button class="btn sm ghost" id="a7-seq-mais">+ Traço e espaço</button> <button class="btn sm ghost" id="a7-seq-menos">− Último par</button></p>');
      function reabrir(id) { global.UI.fecharModal(); self.dialogoPadroesLinha(id); }
      function lerSeq() {
        var rows = [];
        Array.prototype.forEach.call(document.querySelectorAll("#a7-seq-tab tbody tr"), function (tr) {
          var k = tr.querySelector('[data-a7s="k"]'), v = tr.querySelector('[data-a7s="v"]');
          rows.push({ k: k ? k.value : "", v: v ? v.value : "" });
        });
        return rows;
      }
      var botoes = [
        { texto: "Fechar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Novo", classe: "ghost", onClick: function () {
          var nome = self._nomeUnico("Novo padrão", function (n) { return !M.nomePadraoLivre(st, n); });
          var r = M.opPadrao(st, { nome: nome, mm: [4, 2] }); if (!r.ok) { toast(r.motivo, "aviso"); return; }
          self._op(r.op); reabrir(r.id);
        } },
        { texto: "Duplicar", classe: "ghost", onClick: function () {
          var nome = self._nomeUnico(sel.nome + " (cópia)", function (n) { return !M.nomePadraoLivre(st, n); });
          var r = M.opPadrao(st, { nome: nome, mm: sel.mm.length ? sel.mm.slice() : [4, 2] }); if (!r.ok) { toast(r.motivo, "aviso"); return; }
          self._op(r.op); reabrir(r.id);
        } }
      ];
      if (!sel.ra) {
        botoes.push({ texto: "Renomear", classe: "ghost", onClick: function () {
          global.UI.fecharModal();
          self._pedirNome("Renomear o padrão de linha", sel.nome, function (nome) {
            var r = M.opPadrao(st, { id: sel.id, nome: nome, mm: sel.mm });
            if (!r.ok) { toast(r.motivo, "aviso"); self.dialogoPadroesLinha(sel.id); return; }
            self._op(r.op); self.dialogoPadroesLinha(sel.id);
          }, function () { self.dialogoPadroesLinha(sel.id); });
        } });
        botoes.push({ texto: "Excluir", classe: "ghost", onClick: function () {
          var r = M.opPadraoRemover(st, sel.id); if (!r.ok) { toast(r.motivo, "aviso"); return; }
          self._op(r.op); reabrir();
        } });
        botoes.push({ texto: "Gravar padrão", classe: "primary", onClick: function () {
          var nomeEl = document.querySelector('[data-a7p="nome"]'), r = M.opPadrao(st, { id: sel.id, nome: nomeEl ? nomeEl.value : sel.nome, sequencia: lerSeq() });
          if (!r.ok) { toast(r.motivo, "aviso"); return; }
          self._op(r.op); status("Padrão gravado (Ctrl+Z desfaz). As linhas que usam o padrão já saem com ele."); reabrir(sel.id);
        } });
      }
      global.UI.modal("Padrões de linha", h, botoes);
      Array.prototype.forEach.call(document.querySelectorAll("[data-a7-pad]"), function (tr) { tr.onclick = function () { reabrir(tr.getAttribute("data-a7-pad")); }; });
      var mais = document.getElementById("a7-seq-mais"), menos = document.getElementById("a7-seq-menos"), corpo = document.querySelector("#a7-seq-tab tbody");
      if (mais && corpo) mais.onclick = function () { var n = corpo.querySelectorAll("tr").length; corpo.insertAdjacentHTML("beforeend", linhaSeq({ k: "traco", v: 4 }, n) + linhaSeq({ k: "espaco", v: 1.5 }, n + 1)); };
      if (menos && corpo) menos.onclick = function () { var T = corpo.querySelectorAll("tr"); if (T.length > 2) { corpo.removeChild(T[T.length - 1]); corpo.removeChild(T[T.length - 2]); } };
      /* ponto: o comprimento é fixo (0,2 mm) */
      if (corpo) corpo.onchange = function (e) { var el = e.target; if (el && el.getAttribute && el.getAttribute("data-a7s") === "k") { var v = el.closest("tr").querySelector('[data-a7s="v"]'); if (v) { v.disabled = el.value === "ponto"; if (el.value === "ponto") v.value = "0,2"; } } };
      return true;
    },

    /* ----------------------------------------------- A6: TIPOS de cota e de texto — duplicar, renomear, excluir */
    dialogoTipos: function () {
      var self = this, M = A7(), st = this.estado(); if (!M || !global.UI) return false;
      var linhas = M.tiposCota(st).map(function (t) { return { cat: "cota", t: t }; }).concat(M.tiposTexto(st).map(function (t) { return { cat: "texto", t: t }; }));
      var h = '<p class="fraco">Os tipos da RA são fixos (só leitura): "Duplicar para editar" cria um tipo do projeto igual ao da RA. Nos do projeto: editar, duplicar, renomear e excluir (excluir um tipo em uso pede o tipo que fica no lugar).</p>' +
        '<table class="tbl"><thead><tr><th>Categoria</th><th>Tipo</th><th>Texto</th><th>Origem</th><th></th></tr></thead><tbody>' + linhas.map(function (l, i) {
          var b = l.t.ra ? '<button class="btn sm" data-a7-tipo-ac="dup" data-i="' + i + '">Duplicar para editar</button>' :
            '<button class="btn sm" data-a7-tipo-ac="edit" data-i="' + i + '">Editar…</button> <button class="btn sm ghost" data-a7-tipo-ac="dup" data-i="' + i + '">Duplicar</button> ' +
            '<button class="btn sm ghost" data-a7-tipo-ac="ren" data-i="' + i + '">Renomear</button> <button class="btn sm ghost" data-a7-tipo-ac="exc" data-i="' + i + '">Excluir</button>';
          return "<tr><td>" + (l.cat === "cota" ? "Cota (" + esc(l.t.estilo) + ")" : "Texto") + "</td><td>" + esc(l.t.nome) + "</td><td>" + esc(String(l.t.texto).replace(".", ",")) + " mm</td><td>" + (l.t.ra ? "RA" : "Projeto") + "</td><td>" + b + "</td></tr>";
        }).join("") + "</tbody></table>";
      global.UI.modal("Tipos de cota e de texto", h, [{ texto: "Fechar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } }]);
      function reabrir() { global.UI.fecharModal(); self.dialogoTipos(); }
      Array.prototype.forEach.call(document.querySelectorAll("[data-a7-tipo-ac]"), function (b) {
        b.onclick = function () {
          var l = linhas[+b.getAttribute("data-i")], ac = b.getAttribute("data-a7-tipo-ac"), cat = l.cat, t = l.t, stA = self.estado();
          if (ac === "edit") { global.UI.fecharModal(); self.editarTipo(cat, t.id, null); return; }
          if (ac === "dup") {
            var r = M.opTipoDuplicar(stA, cat, t.id, null);
            if (!r.ok) { toast(r.motivo, "aviso"); return; }
            self._op(r.op);
            if (t.ra) { global.UI.fecharModal(); self.editarTipo(cat, r.id, null); } else reabrir();
            return;
          }
          if (ac === "ren") {
            global.UI.fecharModal();
            self._pedirNome("Renomear o tipo", t.nome, function (nome) {
              var r2 = M.opTipoRenomear(self.estado(), cat, t.id, nome);
              if (!r2.ok) toast(r2.motivo, "aviso"); else self._op(r2.op);
              self.dialogoTipos();
            }, function () { self.dialogoTipos(); });
            return;
          }
          if (ac === "exc") {
            var r3 = M.opsTipoExcluir(stA, cat, t.id, null);
            if (!r3.ok && r3.emUso) {
              global.UI.fecharModal();
              var cand = (cat === "cota" ? M.tiposCota(stA) : M.tiposTexto(stA)).filter(function (x) { return x.id !== t.id && (cat !== "cota" || x.estilo === t.estilo); });
              self._pedirSubstituto("Excluir o tipo em uso", "O tipo \"" + t.nome + "\" está em uso em " + r3.emUso + " anotação(ões). Qual tipo fica no lugar?", cand.map(function (x) { return { id: x.id, rotulo: x.nome + (x.ra ? " (RA)" : "") }; }),
                function (sub) {
                  var r4 = M.opsTipoExcluir(self.estado(), cat, t.id, sub);
                  if (!r4.ok) toast(r4.motivo, "aviso"); else { self._opLote(r4.ops, "Excluir o tipo"); status("Tipo excluído; as " + r3.emUso + " anotação(ões) passaram para o substituto (Ctrl+Z volta tudo)."); }
                  self.dialogoTipos();
                }, function () { self.dialogoTipos(); });
              return;
            }
            if (!r3.ok) { toast(r3.motivo, "aviso"); return; }
            self._opLote(r3.ops, "Excluir o tipo"); reabrir();
          }
        };
      });
      return true;
    },
    dialogoRevisoes: function () {
      var self = this, M = A7(), st = this.estado(); if (!M || !global.UI) return false;
      var revs = M.revisoes(st);
      function linha(r, nova) {
        return '<tr data-a7-rv="' + esc(r.id) + '"' + (nova ? ' data-nova="1"' : "") + '><td><input type="text" data-c="numero" value="' + esc(r.numero) + '" style="width:5em"></td><td><input type="text" data-c="data" value="' + esc(r.data) + '" style="width:7em"></td>' +
          '<td><input type="text" data-c="descricao" value="' + esc(r.descricao) + '"></td><td><input type="text" data-c="emitidoPor" value="' + esc(r.emitidoPor) + '"></td><td>' + (r.nuvens || 0) + "</td>" +
          '<td>' + (nova || r.nuvens ? "" : '<button class="btn sm ghost" data-a7-rv-apagar="' + esc(r.id) + '">Apagar</button>') + "</td></tr>";
      }
      var h = '<p class="fraco">A revisão vai para o carimbo das pranchas; a nuvem de revisão marca o que mudou. Revisão com nuvem não se apaga (o histórico da prancha não pode perder o que mudou).</p>' +
        '<table class="tbl"><thead><tr><th>Número</th><th>Data</th><th>Descrição</th><th>Emitido por</th><th>Nuvens</th><th></th></tr></thead><tbody id="a7-rv-corpo">' + revs.map(function (r) { return linha(r, false); }).join("") + "</tbody></table>";
      global.UI.modal("Revisões do projeto", h, [
        { texto: "Nova revisão", classe: "ghost", onClick: function () {
          var corpo = document.getElementById("a7-rv-corpo"); if (!corpo) return;
          var n = corpo.querySelectorAll("tr").length, numA = M.proximoNumero(st);
          if (n > revs.length) { var mx = parseInt(numA.replace(/\D+/g, ""), 10) + (n - revs.length); numA = "R" + (mx < 10 ? "0" : "") + mx; }
          corpo.insertAdjacentHTML("beforeend", linha({ id: "rv" + Date.now().toString(36) + n, numero: numA, data: hoje(), descricao: "", emitidoPor: self._usuario(), nuvens: 0 }, true));
        } },
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Gravar", classe: "primary", onClick: function () {
          var ops = [];
          Array.prototype.forEach.call(document.querySelectorAll("[data-a7-rv]"), function (tr) {
            var o = { id: tr.getAttribute("data-a7-rv") }, ant = revs.filter(function (r) { return r.id === o.id; })[0];
            Array.prototype.forEach.call(tr.querySelectorAll("[data-c]"), function (i) { o[i.getAttribute("data-c")] = i.value.trim(); });
            if (ant && ["numero", "data", "descricao", "emitidoPor"].every(function (k) { return String(ant[k] || "") === String(o[k] || ""); })) return;
            var r = M.opRevisao(o); if (r.ok) ops.push(r.op);
          });
          global.UI.fecharModal();
          ops.forEach(function (op) { self._op(op); });
          if (ops.length) status(ops.length + " revisão(ões) gravada(s).");
        } }
      ]);
      Array.prototype.forEach.call(document.querySelectorAll("[data-a7-rv-apagar]"), function (b) {
        b.onclick = function () { var id = b.getAttribute("data-a7-rv-apagar"); if (self._op({ op: "apagar", id: id })) { var tr = b.closest("tr"); if (tr) tr.parentNode.removeChild(tr); } };
      });
      return true;
    }
  };
  /* a foto de ANTES de cada replay (para saber que peça andou quando a trava estoura) */
  var _apos = BimAnot2DUI.aposRebuild;
  BimAnot2DUI.aposRebuild = function (st) { this._snapAnt = this._snap; return _apos.call(this, st); };

  /* ====================== PRECISÃO ÚNICA (14/10/2026, barra de baixo — js/bimbarrasnaps.js)
   * Em BLOCO À PARTE, embrulhando os métodos (e não por dentro deles): o corpo das cotas 2D é da
   * frente das cotas, que mexe nele em paralelo — assim as duas mudanças não brigam.
   *  · Linha de detalhe, região e nuvem: o próximo ponto anda no Orto da barra de baixo
   *    (horizontal/vertical e incrementos; Shift inverte). Círculo e arco não: o 2º ponto deles é
   *    raio/ângulo, não um lado.
   *  · Cota LINEAR e por COORDENADA: o 2º ponto LIVRE (fora de peça) anda no Orto; o ponto de peça é
   *    associativo e não se mexe; a ALINHADA continua livre (é a cota "na reta dos pontos").
   *  · Snap apagado na barra de baixo: a cota 2D não encaixa (só pontos livres), como a do 3D. */
  function travar2d(a, q, ev) {
    var Bo = global.BimBarraOpcoes; if (!a || !q || !Bo || !Bo.travar) return q;
    var r = Bo.travar({ x: a.x, z: a.y }, { x: q.x, z: q.y }, { shift: !!(ev && ev.shiftKey) });   /* (x, y) da vista entra como (x, z) */
    return r && r.travado ? { x: r.p.x, y: r.p.z } : q;
  }
  /* SNAPS COMPLETOS (14/10/2026): a linha, a região e a nuvem da vista 2D encaixam nas linhas, círculos e
     arcos de detalhe DESTA vista — extremidade, meio, centro, quadrante, centro geométrico, interseção,
     perpendicular, TANGENTE (do 1º ponto ao círculo), paralelo e prolongamento — com os tipos e a
     tolerância (em pixels) do Snap da barra de baixo. Devolve o snap ({ p:{x,z}, tipo }) ou null. */
  var _geo2d = { st: null, id: null, geo: null };
  function snap2d(self, id, p, base) {
    var R = global.BimPrecisao, Bo = global.BimBarraOpcoes;
    if (!R || !R.geoDeLinhas || !Bo || !Bo.snapLigado || !Bo.snapLigado(null)) return null;
    var st = self.estado();
    if (_geo2d.st !== st || _geo2d.id !== id) {
      var itens = ((st && st.anot2d && st.anot2d.itens) || []).filter(function (it) { return it && it.vista === id && (it.tipo === "linha" || it.tipo === "regiao"); });
      _geo2d = { st: st, id: id, geo: R.geoDeLinhas(itens.map(function (it) {
        return it.arco ? { id: it.id, circ: { c: { x: +it.arco.cx, z: +it.arco.cy }, r: +it.arco.r, a0: it.arco.a0, a1: it.arco.a1 } }
                       : { id: it.id, pts: (it.pts || []).map(function (q) { return { x: +q.x, z: +q.y }; }), fechado: it.tipo === "regiao" };
      })) };
    }
    var T = {}; R.TIPOS.forEach(function (t) { T[t] = Bo.snapLigado(t); });
    var inc = [90]; try { inc = Bo.precisao().inc; } catch (eI) {}
    return R.snap({ x: p[0], z: p[1] }, _geo2d.geo, { tol: self._tol(id, 12), tipos: T, ref: base ? { x: base.x, z: base.y } : null, grade: 0, incs: inc });
  }
  function ortoDe(self, id, ev, p) {
    var f = self._f; if (!f || !f.def || !p || (f.vista && f.vista !== id)) return p;
    var d = f.def, o = self.opcoes ? self.opcoes() : {};
    if (d.k === "linha" || d.k === "regiao" || d.k === "nuvem") {
      var ult = f.pts && f.pts.length && f.vista === id ? f.pts[f.pts.length - 1] : null, sn = null;
      try { sn = snap2d(self, id, p, ult); } catch (eS) { sn = null; }
      self._snap2d = sn ? { p: { x: sn.p.x, y: sn.p.z }, tipo: sn.tipo } : null;
      var q0 = sn ? { x: sn.p.x, y: sn.p.z } : { x: p[0], y: p[1] }, R = global.BimPrecisao;
      var forte = !!(sn && R && (R.CLASSE[sn.sub || sn.tipo] <= 1 || sn.tipo === "paralelo" || sn.tipo === "rastreamento"));
      if (ult && !forte && !(d.k === "linha" && /^(circulo|arco)$/.test(o.forma || ""))) q0 = travar2d(ult, q0, ev);
      return [q0.x, q0.y];
    }
    if (d.k === "cota" && (d.cota === "linear" || d.cota === "coordenada") && f.refs && f.refs.length === 1) {
      var M = A7(), st = self.estado(), corte = /^d2c-/.test(id);
      if (!M || self._acharCota(st, p, self._tol(id), id, corte, null)) return p;
      var r0 = M.resolverRef(M.indice(st), f.refs[0], { corte: corte, vista: id }); if (!r0 || !r0.ok) return p;
      var q2 = travar2d({ x: r0.p[0], y: r0.p[1] }, { x: p[0], y: p[1] }, ev); return [q2.x, q2.y];
    }
    return p;
  }
  var _clique2dPrec = BimAnot2DUI.clique2d;
  BimAnot2DUI.clique2d = function (id, ev, p) { try { if (this.ativo()) p = ortoDe(this, id, ev, p); } catch (eO) {} return _clique2dPrec.call(this, id, ev, p); };
  var _mover2dPrec = BimAnot2DUI.mover2d;
  BimAnot2DUI.mover2d = function (id, ev, p) {
    try { p = ortoDe(this, id, ev, p); } catch (eO) {}
    var r = _mover2dPrec.call(this, id, ev, p);
    try { marca2d(this, id); } catch (eM) {}
    return r;
  };
  /* a marca sai junto com a prévia (Enter, Esc, trocar de ferramenta) */
  var _limparPreviaPrec = BimAnot2DUI._limparPrevia;
  BimAnot2DUI._limparPrevia = function () {
    var r = _limparPreviaPrec.apply(this, arguments);
    try { Array.prototype.forEach.call(document.querySelectorAll(".a7-snap2d"), function (n) { n.parentNode.removeChild(n); }); } catch (eL) {}
    this._snap2d = null;
    return r;
  };
  /* a MARCA do snap na vista 2D (linha, região, nuvem): o mesmo símbolo do 3D (js/bimprecisao.js glifoSvg) junto ao
     ponto, com o nome do tipo — a cota já tem a dela (js/bimcotasui.js) */
  function marca2d(self, id) {
    var P = global.Bim2D, c = P && P._cache ? P._cache[id] : null, f = self._f; if (!c || !c.svg) return;
    var NS = "http://www.w3.org/2000/svg", g = c.svg.querySelector(".a7-snap2d"), sn = self._snap2d, R = global.BimPrecisao;
    if (!f || !f.def || f.def.k === "cota" || !sn || !sn.tipo || sn.tipo === "grade") { if (g) g.parentNode.removeChild(g); return; }
    if (!g) { g = document.createElementNS(NS, "g"); g.setAttribute("class", "a7-snap2d"); g.setAttribute("pointer-events", "none"); c.svg.appendChild(g); }
    var px = self._tol(id, 1), tam = 14 * px;
    g.setAttribute("data-tipo", sn.tipo);
    g.setAttribute("transform", "translate(" + (sn.p.x - tam / 2) + " " + (sn.p.y - tam / 2) + ") scale(" + (tam / 16) + ")");
    var gl = R && R.GLIFO && R.GLIFO[sn.tipo] ? R.GLIFO[sn.tipo] : '<circle cx="8" cy="8" r="5.5"/>';
    g.innerHTML = '<g fill="none" stroke="var(--d2-sel, #1f6fb2)" stroke-width="2">' + gl + "</g>" +
      '<text x="19" y="5" font-size="11" fill="var(--d2-sel, #1f6fb2)" stroke="none">' + String((R && R.ROTULO && R.ROTULO[sn.tipo]) || sn.tipo).replace(/[<&]/g, "") + "</text>";
  }
  var _acharCotaPrec = BimAnot2DUI._acharCota;
  BimAnot2DUI._acharCota = function () { var Bo = global.BimBarraOpcoes; if (Bo && Bo.snapLigado && !Bo.snapLigado(null)) return null; return _acharCotaPrec.apply(this, arguments); };

  global.BimAnot2DUI = BimAnot2DUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimAnot2DUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
