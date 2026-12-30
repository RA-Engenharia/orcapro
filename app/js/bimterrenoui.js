/* =====================================================================
 * bimterrenoui.js — a TELA do TERRENO E IMPLANTAÇÃO (P11, prévia
 * `?previa=modelador`). O motor é o js/bimterreno.js (puro).
 *
 * O QUE ESTÁ AQUI
 *   · A FITA: aba "Massa e terreno" (Ribbon.acrescentar — só com a prévia),
 *     painéis "Modelar terreno" (Topossólido por pontos, Curvas do DXF,
 *     Pontos CSV, Sub-região, Rotular curvas), "Terraplenagem"
 *     (Plataforma) e "Implantação" (Linha de divisa, Norte e local,
 *     Componente de terreno). Quem chama `registrar` e `esquema` é o
 *     js/bimarqui.js (ganchos "P11").
 *   · AS FERRAMENTAS (cliques no 3D; quem entrega o clique é o js/bim.js,
 *     gancho "P11" → S._p11 = montar3d(...)): pontos cotados (Enter cria o
 *     topossólido), contornos (plataforma, sub-região, divisa — fecha no 1º
 *     ponto ou Enter), a linha que rotula as curvas (dois cliques) e o
 *     componente (um clique, pousa no terreno). Esc cancela.
 *   · O DESENHO: o topossólido (malha indexada — a malha mesclada só leva
 *     malha com índice), as sub-regiões por cima, a plataforma (placa na cota
 *     e as "saias" de corte/aterro na borda), a divisa e os componentes;
 *     as curvas de nível em linha (sobreposição, fora do modelo).
 *   · A PLANTA 2D (js/bim2dui.js, gancho "P11"): curvas (mestras e
 *     intermediárias), rótulos, divisa com rumos, plataforma, sub-regiões e
 *     a seta do norte verdadeiro — no menor nível da obra.
 *   · AS PROPRIEDADES: as da peça vêm do REGISTRO (js/bimparam.js, P1-C);
 *     aqui o bloco extra da plataforma (composição de corte e de aterro —
 *     SINAPI de movimento de terra pela regra do mapa, NUNCA escolhida
 *     sozinha) e a IMPLANTAÇÃO (norte verdadeiro, latitude/longitude ligadas
 *     ao LOCAL DA OBRA do içamento).
 *   · A SONDAGEM da obra (Gestao, bim_sondagens) vai para o motor pela
 *     `BimTerreno.fonteSondagem` — o corte se reparte pelas camadas.
 *
 * Sem a prévia NADA daqui roda: `registrar` e `montar3d` saem na hora.
 * ===================================================================== */
(function (global) {
  "use strict";
  function M() { return global.BimTerreno || null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function n2(v, c) { var x = Number(v); return isFinite(x) ? x.toFixed(c == null ? 2 : c).replace(".", ",") : "—"; }
  function num(v, d) { var x = parseFloat(String(v).replace(",", ".")); return isFinite(x) ? x : d; }
  function ro(id, rot, v, dica) { var o = { id: id, rotulo: rot, leitura: true, valor: v == null || v === "" ? "—" : v }; if (dica) o.dica = dica; return o; }
  /* o texto do lote: vale para o polígono recém-clicado (pts) e para a divisa já no estado (area e perimetro prontos) */
  function rotuloTerreno(d) {
    var per = Number(d.perimetro);
    if (!isFinite(per)) { per = 0; var P = d.pts || []; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; per += Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)); } }
    return "Terreno " + n2(d.area) + " m² · perímetro " + n2(per) + " m";
  }
  function B() { return global.BIM || null; }
  function estado() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function toast(m, t) { try { if (global.UI && UI.toast) UI.toast(m, t || "ok"); } catch (e) {} }

  var SUBS = { "p11-topo": 1, "p11-plataforma": 1, "p11-subregiao": 1, "p11-divisa": 1, "p11-rotular": 1, "p11-comp": 1, "p11-eixo": 1, "p11-cerca": 1 };
  var CONTORNO = { "p11-plataforma": 1, "p11-subregiao": 1, "p11-divisa": 1 };
  var ROT = { "p11-topo": "Topossólido por pontos", "p11-plataforma": "Plataforma", "p11-subregiao": "Sub-região", "p11-divisa": "Linha de divisa", "p11-rotular": "Rotular curvas", "p11-comp": "Componente de terreno", "p11-eixo": "Eixo por PIs", "p11-cerca": "Cerca" };
  /* a ferramenta: cota do próximo ponto, deslocamento da plataforma, material… */
  var cfg = { cota: 0, espessura: 1, passo: 1, desloc: 0, material: "Grama", comp: "arvore", alturaComp: null };
  /* cor do material (desenho; não é dado de projeto) */
  var COR = { terra: 0x9c8461, grama: 0x6f9a48, brita: 0x9aa0a6, asfalto: 0x4b4f55, concreto: 0xb9b9b4, areia: 0xd9c48d, agua: 0x5d93c4 };
  function corDe(mat) { var k = txt(mat).toLowerCase().normalize ? txt(mat).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : txt(mat).toLowerCase(); for (var c in COR) if (k.indexOf(c) >= 0) return COR[c]; return COR.terra; }

  var BimTerrenoUI = {
    ativo: previa,
    SUBS: SUBS,
    cfg: function () { return JSON.parse(JSON.stringify(cfg)); },
    _api: null, _arqui: null,

    /* ============================================================ FITA */
    registrar: function (reg, arqui, opts) {
      var pv = opts && opts.previa != null ? !!opts.previa : previa();
      var R = global.BimRibbon;
      if (!pv || !R || !M() || !reg) return false;
      this._arqui = arqui || null;
      var self = this;
      R.acrescentar("massa-terreno", "Massa e terreno", "Modelar terreno", [
        { id: "p11-topo", rotulo: "Topossólido", icone: "planta", grande: true, tipo: "alterna", dica: "Sólido topográfico por PONTOS cotados: clique cada ponto (a cota está em Propriedades) e Enter. Triangulação de Delaunay, curvas de nível, área projetada, área da superfície e volume." },
        { id: "p11-dxf", rotulo: "Curvas do\nDXF", icone: "importar", grande: true, dica: "Topossólido a partir da importação: as curvas de nível (ou pontos cotados) de um DXF de levantamento viram o terreno — cada vértice com a cota (z) do arquivo." },
        { id: "p11-csv", rotulo: "Pontos do\nlevantamento", icone: "tabela", grande: true, dica: "Pontos cotados em CSV/TXT (P N E Z, N E Z…), o mesmo leitor do relevo do içamento." },
        { id: "p11-subregiao", rotulo: "Sub-região", icone: "area", grande: true, tipo: "alterna", dica: "Sub-região do terreno (grama, brita, pavimento): clique o contorno e Enter — área projetada e área da superfície no quantitativo." },
        { id: "p11-rotular", rotulo: "Rotular\ncurvas", icone: "nota", grande: true, tipo: "alterna", dica: "Dois cliques traçam a linha; cada curva de nível que ela cruza ganha a cota." },
        /* PEGAR ENTORNO (js/bimpegarentorno.js): o mapa em volta da obra, com prévia e aceite; sai pelo "Remover entorno" (só aparece com entorno) */
        { id: "p11-entorno", rotulo: "Pegar\nentorno", icone: "obra", grande: true, dica: "Busca no mapa (OpenStreetMap) as edificações, muros, água, ruas e árvores em volta da obra, pelo local dela, e mostra uma PRÉVIA: só entra no modelo se você aceitar. Se a obra ainda não tem local, pede o endereço aqui mesmo. O entorno fica gravado na obra e vale também no plano de içamento (o prédio vizinho é obstáculo); não entra em orçamento nem em quantitativo." },
        { id: "p11-entorno-ver", rotulo: "Ocultar\nentorno", icone: "olho", grande: true, tipo: "alterna", persistente: true, previa: "entornoColocado", dica: "Esconde o entorno só na tela, na foto e no filme; não apaga nada. O entorno continua gravado na obra e continua contando como obstáculo no plano de içamento. Só aparece quando a obra tem entorno." },
        { id: "p11-entorno-remover", rotulo: "Remover\nentorno", icone: "lixeira", grande: true, previa: "entornoColocado", dica: "Tira o entorno do mapa gravado na obra (do BIM e do plano de içamento), depois de confirmar; os volumes da planta do Içamento só saem se você marcar a caixa. Não dá para desfazer. Só aparece quando a obra tem entorno." }
      ], "anotar");
      R.acrescentar("massa-terreno", "Massa e terreno", "Terraplenagem", [
        { id: "p11-plataforma", rotulo: "Plataforma", icone: "corte", grande: true, tipo: "alterna", dica: "Plataforma (região classificada): o contorno na cota do nível + deslocamento. CORTE e ATERRO exatos pelos prismas da triangulação, no quantitativo e no Orçamento do modelo (a composição de movimento de terra você escolhe; sem ela, a linha fica pendente com o volume)." }
      ]);
      R.acrescentar("massa-terreno", "Massa e terreno", "Implantação", [
        { id: "p11-divisa", rotulo: "Linha de\ndivisa", icone: "regua", grande: true, tipo: "alterna", dica: "Linha de propriedade (o lote): clique os vértices e Enter — área do lote, perímetro e a tabela de rumos e distâncias pelo norte verdadeiro." },
        { id: "p11-norte", rotulo: "Norte e\nlocal", icone: "sol", grande: true, dica: "Norte do projeto × norte verdadeiro e as coordenadas (latitude, longitude, elevação) — ligado ao local da obra do Içamento. Vai para o IFC (IfcSite e TrueNorth)." },
        { id: "p11-comp", rotulo: "Componente\nde terreno", icone: "alvo", grande: true, tipo: "alterna", dica: "Árvore, arbusto, poste, banco, carro, lixeira — pousa na superfície do terreno." }
      ].concat(global.InfCercaUI ? global.InfCercaUI.botoes() : []));
      ["p11-topo", "p11-subregiao", "p11-rotular", "p11-plataforma", "p11-divisa", "p11-comp", "p11-eixo", "p11-cerca"].forEach(function (k) { if (R._EXCLUSIVOS && R._EXCLUSIVOS.indexOf(k) < 0) R._EXCLUSIVOS.push(k); });
      function ferr(sub) {
        return function (e) {
          if (e && e.ligado === false) { var b = B(); if (b && b.editarArmar) b.editarArmar(null); return true; }
          return arqui && arqui.armar ? arqui.armar(sub) : (B() && B().editarArmar ? B().editarArmar(sub) : false);
        };
      }
      Object.keys(SUBS).forEach(function (k) { reg[k] = ferr(k); });
      reg["p11-dxf"] = function () { self.escolherArquivo("dxf"); return true; };
      reg["p11-csv"] = function () { self.escolherArquivo("csv"); return true; };
      reg["p11-entorno"] = function () { if (global.BimPegarEntorno) global.BimPegarEntorno.iniciar(); return true; };
      reg["p11-entorno-ver"] = function (e) { if (global.BimPegarEntorno) global.BimPegarEntorno.ocultar(!!(e && e.ligado === true)); return true; };
      reg["p11-entorno-remover"] = function () { if (global.BimPegarEntorno) global.BimPegarEntorno.remover(); return true; };
      reg["p11-norte"] = function () { try { if (global.BimShell) BimShell.pintarProps(self.esquemaImplantacao()); } catch (e) {} return true; };
      /* a sondagem da obra (Gestao) para o motor: o corte reparte pelas camadas */
      /* INF-3: eixos e greides (js/infeixoui.js): a ferramenta Eixo já está em SUBS; aqui entram os botões do painel */
      if (global.InfEixoUI) global.InfEixoUI.registrar(R, reg, this);
      if (global.InfCercaUI) global.InfCercaUI.registrar(R, reg, this);   /* cerca paramétrica: botões Cerca sobre a divisa e Cercas */
      if (global.InfViaUI) global.InfViaUI.registrar(R, reg, this);   /* INF-4: seção-tipo, corredor, interseção e famílias de via */
      M().fonteSondagem(function () {
        var G = global.Gestao; if (!G || typeof G._sdAtual !== "function") return null;
        try { return G._sdAtual(); } catch (e) { return null; }
      });
      return true;
    },

    /* ================================================ FERRAMENTA (props) */
    esquema: function (sub, arqui) {
      if (!M()) return null;
      arqui = arqui || this._arqui;
      var self = this, secs = [], ps = [];
      if (sub === "p11-plataforma" && arqui && arqui._secNivel) secs.push(arqui._secNivel());
      var c = this._col || { pts: [] };
      if (sub === "p11-topo") {
        ps.push({ id: "b2f:p11:cota", rotulo: "Cota do próximo ponto", unidade: "m", tipo: "numero", passo: "0.01", valor: cfg.cota });
        ps.push({ id: "b2f:p11:espessura", rotulo: "Espessura do sólido", unidade: "m", tipo: "numero", passo: "0.1", valor: cfg.espessura });
        ps.push({ id: "b2f:p11:passo", rotulo: "Intervalo das curvas de nível", unidade: "m", tipo: "numero", passo: "0.25", valor: cfg.passo });
        ps.push(ro("b2f:p11:n", "Pontos clicados", String(c.sub === sub ? c.pts.length : 0)));
        ps.push({ id: "b2f:p11:dxf", rotulo: "DXF de levantamento", tipo: "botao", rotuloBotao: "Curvas de nível do DXF…", fn: function () { self.escolherArquivo("dxf"); } });
        ps.push({ id: "b2f:p11:csv", rotulo: "Pontos (CSV/TXT)", tipo: "botao", rotuloBotao: "Pontos do levantamento…", fn: function () { self.escolherArquivo("csv"); } });
      } else if (sub === "p11-plataforma") {
        ps.push({ id: "b2f:p11:desloc", rotulo: "Altura do deslocamento do nível", unidade: "m", tipo: "numero", passo: "0.05", valor: cfg.desloc });
        ps.push(ro("b2f:p11:metodo", "Corte e aterro", "prismas sobre a triangulação, integrados exatamente"));
        ps.push(ro("b2f:p11:talude", "Talude", "nasce ligado: corte 1,0 H:V e aterro 1,5 H:V — valor inicial usual de projeto, confirmar com a geotecnia (muda em Propriedades da plataforma)"));
      } else if (sub === "p11-subregiao") {
        ps.push({ id: "b2f:p11:material", rotulo: "Material", tipo: "texto", valor: cfg.material });
      } else if (sub === "p11-comp") {
        ps.push({ id: "b2f:p11:comp", rotulo: "Componente", tipo: "lista", valor: cfg.comp, opcoes: Object.keys(M().TIPOS_COMP).map(function (k) { return { id: k, rotulo: M().TIPOS_COMP[k].rotulo }; }) });
        ps.push({ id: "b2f:p11:alturaComp", rotulo: "Altura (vazio = a do componente)", unidade: "m", tipo: "numero", passo: "0.1", valor: cfg.alturaComp == null ? "" : cfg.alturaComp });
      } else if (sub === "p11-rotular") {
        ps.push(ro("b2f:p11:rot", "Como", "dois cliques: cada curva que a linha cruza ganha a cota"));
      } else if (sub === "p11-divisa") {
        ps.push(ro("b2f:p11:div", "Como", "clique os vértices do lote; Enter ou o 1º ponto fecha"));
        /* ⚠ a linha fina não é clicável no 3D (fica fora do modelo): sem esta lista não havia como ler nem apagar um lote antigo */
        var est0 = estado(), lotes = arr(est0 && est0.terreno && est0.terreno.divisas);
        lotes.forEach(function (dv, i) {
          var N = lotes.length > 1 ? " " + (i + 1) : "", px = "b2f:p11:lote:" + dv.id;
          secs.push({ nome: "Terreno" + N, params: (dv.ok ? [ro(px + ":a", "Área total", n2(dv.area) + " m²"), ro(px + ":p", "Perímetro", n2(dv.perimetro) + " m")]
            : [ro(px + ":av", "Aviso", txt(arr(dv.avisos)[0]) + " A área não foi calculada: apague e desenhe de novo.")])
            .concat([{ id: px + ":del", rotulo: "Linha de divisa" + N, tipo: "botao", rotuloBotao: "Apagar", fn: function () { self._enviar({ op: "apagar", id: dv.id }); self._hint("Linha de divisa apagada. Ctrl+Z traz de volta."); } }]) });
        });
      } else if (sub === "p11-cerca" && global.InfCercaUI) {
        ps = ps.concat(global.InfCercaUI.paramsFerramenta());
      } else if (sub === "p11-eixo" && global.InfEixoUI) {
        var ce = global.InfEixoUI.cfg;
        ps.push({ id: "b2f:p11:eixoR", rotulo: "Raio dos PIs novos (0 = sem curva)", unidade: "m", tipo: "numero", passo: "5", valor: ce.r });
        ps.push({ id: "b2f:p11:eixoLs", rotulo: "Transição Ls (0 = curva circular)", unidade: "m", tipo: "numero", passo: "5", valor: ce.ls });
        ps.push(ro("b2f:p11:eixon", "PIs clicados", String(c.sub === sub ? c.pts.length : 0)));
        ps.push(ro("b2f:p11:eixo", "Como", "clique os PIs na planta ou no 3D; Enter cria. Critério de projeto, seção e superelevação: painel Eixo e curvas"));
      }
      secs.push({ nome: ROT[sub] || "Terreno", params: ps });
      return { titulo: "Ferramenta: " + (ROT[sub] || "Terreno"), icone: "planta", semEditarTipo: true, secoes: secs,
               onMudar: function (pid, valor) { return self.mudar(sub, pid, valor, arqui); } };
    },
    mudar: function (sub, pid, valor, arqui) {
      var k = String(pid).replace(/^b2f:/, "");
      if (/^p11:cerca:/.test(k) && global.InfCercaUI) { global.InfCercaUI.mudarCfg(k.replace(/^p11:cerca:/, ""), valor); return this.esquema(sub, arqui); }
      if (k === "nivel" && arqui && arqui.mudarFerramenta) return arqui.mudarFerramenta(sub, pid, valor);
      if (k === "p11:cota") cfg.cota = num(valor, cfg.cota);
      else if (k === "p11:espessura") { var e = num(valor, cfg.espessura); if (e >= 0.05 && e <= 100) cfg.espessura = e; }
      else if (k === "p11:passo") { var p = num(valor, cfg.passo); if (p >= 0.05 && p <= 50) cfg.passo = p; }
      else if (k === "p11:desloc") { var d = num(valor, cfg.desloc); if (Math.abs(d) <= 1000) cfg.desloc = d; }
      else if (k === "p11:material") cfg.material = txt(valor).trim().slice(0, 80) || cfg.material;
      else if (k === "p11:comp" && M().TIPOS_COMP[valor]) cfg.comp = String(valor);
      else if (k === "p11:eixoR" && global.InfEixoUI) { var er = num(valor, 0); if (er >= 0 && er <= 100000) global.InfEixoUI.cfg.r = er; }
      else if (k === "p11:eixoLs" && global.InfEixoUI) { var el = num(valor, 0); if (el >= 0 && el <= 100000) global.InfEixoUI.cfg.ls = el; }
      else if (k === "p11:alturaComp") { var h = num(valor, NaN); cfg.alturaComp = h > 0 && h <= 100 ? h : null; }
      return this.esquema(sub, arqui);
    },
    /* armar pela API (o e2e e a fita): o mesmo que o clique no botão */
    armar: function (sub, par) {
      if (!SUBS[sub]) return false;
      if (par) Object.keys(par).forEach(function (k) { if (Object.prototype.hasOwnProperty.call(cfg, k)) cfg[k] = par[k]; });
      var a = this._arqui; if (a && a.armar) return a.armar(sub);
      return B() && B().editarArmar ? B().editarArmar(sub) : false;
    },

    /* ======================================================= IMPORTAR */
    escolherArquivo: function (tipo) {
      var self = this, doc = global.document; if (!doc) return false;
      var inp = doc.createElement("input"); inp.type = "file"; inp.accept = tipo === "dxf" ? ".dxf" : ".csv,.txt,.xyz";
      inp.onchange = function () {
        var f = inp.files && inp.files[0]; if (!f) return;
        var rd = new FileReader();
        rd.onload = function () { var r = tipo === "dxf" ? self.importarDxfTexto(String(rd.result || ""), { nome: f.name }) : self.importarCsvTexto(String(rd.result || ""), { nome: f.name }); toast(r.ok ? r.resumo : r.motivo, r.ok ? "ok" : "erro"); };
        rd.readAsText(f);
      };
      inp.click();
      return true;
    },
    _enviar: function (o) {
      var api = this._api;
      if (api && api.op) { api.op(o); return true; }
      var b = B(); return !!(b && b.instOp && b.instOp(o));
    },
    _novoId: function () {
      var api = this._api, ed = api && api.edit;
      if (ed && typeof ed.seq === "number") return "e" + (++ed.seq);
      return "t" + Date.now().toString(36);
    },
    /* o DXF de levantamento → op topossolido (origem dxf). opts: layers, zRef, espacamento, nome */
    importarDxfTexto: function (texto, opts) {
      opts = opts || {};
      var D = global.DXF, T = M();
      if (!D || !T) return { ok: false, motivo: "O leitor de DXF (js/dxf.js) ou o motor do terreno não carregou." };
      var res;
      try { res = D.parse(texto, opts.fatorUnidade ? { fatorUnidade: opts.fatorUnidade } : {}); } catch (e) { return { ok: false, motivo: "DXF ilegível: " + (e && e.message) }; }
      var r = T.dxfParaPontos(res, { layers: opts.layers, zRef: opts.zRef, espacamento: opts.espacamento, origem: opts.origem });
      if (r.pontos.length < 3) return { ok: false, motivo: "O DXF não tem curvas com cota (z): " + (r.avisos.join(" ") || "nenhuma linha com elevação.") + " Exporte as curvas de nível em 3D (LWPOLYLINE com elevação ou POLYLINE 3D)." };
      var S = T.superficie(r.pontos);
      if (!S.ok) return { ok: false, motivo: S.motivo };
      var id = this._novoId();
      var o = T.op("topossolido", id, { pontos: r.pontos, origem: "dxf", nome: txt(opts.nome).replace(/\.dxf$/i, "").slice(0, 80) || "Terreno do levantamento", espessura: cfg.espessura, passoCurvas: cfg.passo });
      if (!o) return { ok: false, motivo: "Terreno inválido (pontos demais ou fora da faixa)." };
      this._enviar(o);
      return { ok: true, id: id, op: o, pontos: r.pontos.length, layers: r.layers, avisos: r.avisos,
               resumo: "Topossólido do DXF: " + r.pontos.length + " pontos, " + S.T.length + " triângulos, " + n2(S.areaProjetada) + " m² projetados, cotas " + n2(S.zmin) + " a " + n2(S.zmax) + " m." + (r.avisos.length ? " " + r.avisos.join(" ") : "") };
    },
    importarCsvTexto: function (texto, opts) {
      opts = opts || {};
      var T = M(); if (!T) return { ok: false, motivo: "O motor do terreno não carregou." };
      var r = T.csvParaPontos(texto, { ordem: opts.ordem, zRef: opts.zRef, origem: opts.origem });
      if (!r.ok) return { ok: false, motivo: r.motivo };
      var S = T.superficie(r.pontos); if (!S.ok) return { ok: false, motivo: S.motivo };
      var id = this._novoId(), o = T.op("topossolido", id, { pontos: r.pontos, origem: "csv", nome: txt(opts.nome).replace(/\.(csv|txt|xyz)$/i, "").slice(0, 80) || "Terreno do levantamento", espessura: cfg.espessura, passoCurvas: cfg.passo, geo: opts.geo });
      if (!o) return { ok: false, motivo: "Terreno inválido." };
      this._enviar(o);
      return { ok: true, id: id, op: o, resumo: "Topossólido dos pontos (" + r.ordem + "): " + r.pontos.length + " pontos, " + n2(S.areaProjetada) + " m²." + (r.avisos.length ? " " + r.avisos.join(" ") : "") };
    },

    /* ==================================================== IMPLANTAÇÃO */
    /* o local da obra que o içamento já tem (Gestao._icarGeo): {lat, lon, norte, x0, y0} → a origem (0, 0) do modelo */
    localObra: function () {
      var G = global.Gestao, IG = global.IcarGeo;
      if (!G || typeof G._icarPlano !== "function" || typeof G._icarGeo !== "function") return null;
      var g = null; try { g = G._icarGeo(G._icarPlano()); } catch (e) { g = null; }
      if (!g) return null;
      var o = IG && IG.deMotor ? IG.deMotor({ lat: +g.lat, lon: +g.lon, x0: +g.x0 || 0, y0: +g.y0 || 0, norte: +g.norte || 0 }, 0, 0) : { lat: +g.lat, lon: +g.lon };
      return { lat: o.lat, lon: o.lon, anguloNorte: +g.norte || 0, endereco: txt(g.endereco || g.nome || "") };
    },
    usarLocalObra: function () {
      var L = this.localObra(); if (!L) { toast("A obra não tem local marcado no Içamento (Plano de içamento › Local).", "aviso"); return false; }
      var o = M().op("implantacao", "implantacao", { lat: +L.lat.toFixed(8), lon: +L.lon.toFixed(8), anguloNorte: +Number(L.anguloNorte).toFixed(4), local: L.endereco ? L.endereco.slice(0, 200) : undefined });
      if (!o) return false;
      this._enviar(o); return true;
    },
    esquemaImplantacao: function () {
      var self = this, st = estado(), I = st && st.terreno && st.terreno.implantacao, L = this.localObra();
      var ps = [
        { id: "p11i:anguloNorte", rotulo: "Ângulo para norte verdadeiro (anti-horário)", unidade: "°", tipo: "numero", passo: "0.5", valor: I ? I.anguloNorte : 0 },
        { id: "p11i:lat", rotulo: "Latitude da origem (0, 0)", unidade: "°", tipo: "numero", passo: "0.000001", valor: I && I.lat != null ? I.lat : "" },
        { id: "p11i:lon", rotulo: "Longitude da origem (0, 0)", unidade: "°", tipo: "numero", passo: "0.000001", valor: I && I.lon != null ? I.lon : "" },
        { id: "p11i:elevacao", rotulo: "Elevação da origem", unidade: "m", tipo: "numero", passo: "0.01", valor: I && I.elevacao != null ? I.elevacao : "" },
        ro("p11i:obra", "Local da obra (Içamento)", L ? n2(L.lat, 6) + ", " + n2(L.lon, 6) + " · norte " + n2(L.anguloNorte, 1) + "°" : "sem local marcado"),
        { id: "p11i:usar", rotulo: "Ligar", tipo: "botao", rotuloBotao: "Usar o local da obra", fn: function () { self.usarLocalObra(); try { BimShell.pintarProps(self.esquemaImplantacao()); } catch (e) {} } }
      ];
      return { titulo: "Implantação: norte e coordenadas", icone: "sol", semEditarTipo: true, secoes: [{ nome: "Implantação", params: ps }],
               onMudar: function (pid, valor) {
                 var k = String(pid).replace(/^p11i:/, ""), v = valor === "" || valor == null ? null : num(valor, NaN), d = {};
                 if (["anguloNorte", "lat", "lon", "elevacao"].indexOf(k) < 0) return self.esquemaImplantacao();
                 if (v !== null && !isFinite(v)) return self.esquemaImplantacao();
                 d[k] = v;
                 var o = M().op("implantacao", "implantacao", d); if (o) self._enviar(o);
                 return self.esquemaImplantacao();
               } };
    },

    /* ============================================ PROPRIEDADES DA PEÇA */
    _peca: function (uid) {
      var id = String(uid || "").replace(/^edit:/, ""), st = estado(), T = M();
      if (!st || !st.terreno || !T) return null;
      var e = T.pecas(st).filter(function (x) { return String(x.id) === id; })[0];
      return e ? { el: e, estado: st, id: id } : null;
    },
    /* candidatos de corte/aterro na base SINAPI carregada (a regra do mapa) */
    candidatos: function (medida) {
      var A = global.Analitico; if (!A || !A.carregado || !A._porCodigo) return [];
      var l = Object.keys(A._porCodigo).map(function (k) { return A._porCodigo[k]; });
      return M().candidatos(l, medida);
    },
    secoesPaleta: function (info) {
      var x = this._peca(info && info.uid); if (!x) return null;
      var self = this, e = x.el, secs = [];
      if (e.tipo === "plataforma") {
        var OMU = global.OrcModeloUI, base = OMU && OMU.base ? OMU.base() : null, ps = [];
        ps.push(ro("b2:p11:vol", "Corte / aterro" + (e.corteGrade != null ? " (total)" : ""), n2(e.corte, 3) + " m³ / " + n2(e.aterro, 3) + " m³ (líquido " + n2(e.liquido, 3) + " m³)"));
        if (!base && OMU && OMU._botaoBase) ps.push(OMU._botaoBase());
        var medidasOrc = ["corte", "aterro"], MT = M() && M().MOV_TERRA ? M().MOV_TERRA : {};
        if (e.talude && e.talude.ativo === true && e.areaTalude != null) { medidasOrc.push("areaLimpeza", "areaTalude"); if (e.vegetal) medidasOrc.push("vegetal"); }
        if (e.transporte) medidasOrc.push(e.transporte.unidade === "m3xkm" ? "transporteMomento" : "transporteVol");
        medidasOrc.forEach(function (med) {
          var s = arr(e.servicos).filter(function (q) { return q.medida === med; })[0], cands = self.candidatos(med);
          var op = [{ id: "", rotulo: "— sem composição (pendente) —" }].concat(cands.slice(0, 300).map(function (c) { return { id: c.codigo, rotulo: c.codigo + " — " + c.descricao.slice(0, 90) }; }));
          if (s && !cands.some(function (c) { return c.codigo === s.codigo; })) op.splice(1, 0, { id: s.codigo, rotulo: s.codigo });
          ps.push({ id: "b2:p11:cod:" + med, rotulo: med === "corte" ? "Composição do corte (escavação)" : (med === "aterro" ? "Composição do aterro" : "Composição: " + (MT[med] ? MT[med].rotulo : med)), tipo: "lista", valor: s ? s.codigo : "", opcoes: op });
          if (s) ps.push({ id: "b2:p11:fat:" + med, rotulo: (med === "corte" ? "Corte" : (med === "aterro" ? "Aterro" : (MT[med] ? MT[med].rotulo : med))) + " — fator" + (med === "corte" || med === "aterro" ? " (empolamento/compactação)" : ""), tipo: "numero", passo: "0.05", valor: s.fator || 1 });
        });
        ps.push(ro("b2:p11:regra", "De onde vêm as composições", "SINAPI, grupo de movimento de terra (escavação horizontal/vertical; aterro e reaterro) — a escolha é sua"));
        secs.push({ nome: "Orçamento (terraplenagem)", params: ps });
        secs.push(self._secTalude(e));
        if (e.solo && e.solo.furo) secs.push({ nome: "Sondagem embaixo", params: [ro("b2:p11:furo", "Furo", e.solo.furo.id + " (a " + n2(e.solo.furo.distancia, 1) + " m)" + (e.solo.furo.na != null ? " · NA na cota " + n2(e.solo.furo.na) : ""))]
          .concat(arr(e.solo.camadas).map(function (c, i) { return ro("b2:p11:cam" + i, c.nome + " (" + n2(c.cotaTopo) + " a " + n2(c.cotaBase) + ")", n2(c.volume, 3) + " m³ de corte"); })) });
        if (arr(e.avisos).length) secs.push({ nome: "Avisos", params: e.avisos.map(function (a, i) { return ro("b2:p11:av" + i, "Aviso", a); }) });
      } else if (e.tipo === "divisa" && e.ok === false) {
        secs.push({ nome: "Avisos", params: arr(e.avisos).map(function (a, i) { return ro("b2:p11:av" + i, "Aviso", a + " A área não foi calculada: apague e desenhe a divisa de novo."); }) });
      } else if (e.tipo === "divisa" && arr(e.segmentos).length) {
        secs.push({ nome: "Terreno", params: [ro("b2:p11:areaLote", "Área total", n2(e.area) + " m²"), ro("b2:p11:perLote", "Perímetro", n2(e.perimetro) + " m")] });
        secs.push({ nome: "Dados da linha de propriedade", params: e.segmentos.map(function (g, i) { return ro("b2:p11:seg" + i, "Lado " + g.de + "–" + g.para, g.rumo + " · " + n2(g.distancia) + " m"); }) });
      } else if (e.tipo === "topossolido") {
        var S = M().superficieDe(x.estado, e.id), cs = S && S.ok ? M().curvas(S, e.passoCurvas) : [];
        secs.push({ nome: "Curvas de nível", params: [ro("b2:p11:cv", "Curvas", cs.length + " (" + cs.filter(function (c) { return c.mestra; }).length + " mestras) a cada " + n2(e.passoCurvas) + " m")]
          .concat(arr(e.avisos).map(function (a, i) { return ro("b2:p11:av" + i, "Aviso", a); })) });
      }
      return secs.length ? secs : [];
    },
    mudarPaleta: function (info, pid, valor) {
      var x = this._peca(info && info.uid), b = B(); if (!x) return false;
      if (/^b2:p11:tal:/.test(String(pid))) return this._mudarTalude(x, String(pid).replace(/^b2:p11:tal:/, ""), valor);
      if (!b || !b.elementoOrcar) return false;
      var m, lista = JSON.parse(JSON.stringify(x.el.servicos || []));
      if ((m = /^b2:p11:cod:(corte|aterro|areaLimpeza|areaTalude|vegetal|transporteVol|transporteMomento)$/.exec(pid))) {
        lista = lista.filter(function (q) { return q.medida !== m[1]; });
        var cod = txt(valor).trim(); if (cod) lista.push({ codigo: cod, medida: m[1], fator: 1, rotulo: m[1] === "corte" ? "Corte (escavação)" : (m[1] === "aterro" ? "Aterro" : ((M() && M().MOV_TERRA && M().MOV_TERRA[m[1]]) ? M().MOV_TERRA[m[1]].rotulo : m[1])) });
      } else if ((m = /^b2:p11:fat:(corte|aterro|areaLimpeza|areaTalude|vegetal|transporteVol|transporteMomento)$/.exec(pid))) {
        var f = num(valor, NaN); if (!(f > 0)) return false;
        lista.forEach(function (q) { if (q.medida === m[1]) q.fator = f; });
      } else return false;
      return b.elementoOrcar(x.id, lista);
    },

    /* ============================================ TERRAPLENAGEM: TALUDE */
    _plat: function (id) {
      var st = estado(); if (!st || !st.terreno) return null;
      return arr(st.terreno.plataformas).filter(function (p) { return String(p.id) === String(id); })[0] || null;
    },
    /* o bloco "Talude" das Propriedades da plataforma: os parâmetros + os resultados + os dois botões */
    _secTalude: function (e) {
      var self = this, IT = global.InfTerraplenagem, PD = IT ? IT.PADROES : { corteH: 1, aterroH: 1.5, passoLeque: 15, espacamento: 1, passoSecao: 10, fh: 1 };
      var t = e.talude || {}, ativo = t.ativo === true, ps = [];
      function v(x, d) { return x != null && isFinite(Number(x)) ? Number(x) : d; }
      ps.push({ id: "b2:p11:tal:ativo", rotulo: "Talude até o terreno", tipo: "sim-nao", valor: ativo });
      if (ativo) {
        ps.push({ id: "b2:p11:tal:corteH", rotulo: "Corte (H:V)", tipo: "numero", passo: "0.1", valor: v(t.corteH, PD.corteH) });
        ps.push({ id: "b2:p11:tal:aterroH", rotulo: "Aterro (H:V)", tipo: "numero", passo: "0.1", valor: v(t.aterroH, PD.aterroH) });
        ps.push({ id: "b2:p11:tal:bAlturaH", rotulo: "Banqueta a cada (m)", tipo: "numero", passo: "0.5", valor: v(t.bAlturaH, 0) });
        ps.push({ id: "b2:p11:tal:bLargura", rotulo: "Largura da banqueta (m)", tipo: "numero", passo: "0.5", valor: v(t.bLargura, 0) });
      }
      ps.push({ id: "b2:p11:tal:espessuraVegetal", rotulo: "Camada vegetal (m)", tipo: "numero", passo: "0.05", valor: v(e.espessuraVegetal, 0) });
      ps.push({ id: "b2:p11:tal:fh", rotulo: "Fh", tipo: "numero", passo: "0.05", valor: v(e.fh, PD.fh) });
      ps.push({ id: "b2:p11:tal:dmtBotaFora", rotulo: "DMT até o bota-fora (m)", tipo: "numero", passo: "50", valor: v(e.dmtBotaFora, 0) });
      ps.push({ id: "b2:p11:tal:dmtEmprestimo", rotulo: "DMT até a jazida de empréstimo (m)", tipo: "numero", passo: "50", valor: v(e.dmtEmprestimo, 0) });
      if (ativo && e.corteGrade != null) {
        ps.push(ro("b2:p11:tal:rc", "Corte: plataforma / talude / total", n2(e.corteGrade, 3) + " / " + n2(e.corteTalude, 3) + " / " + n2(e.corte, 3) + " m³"));
        ps.push(ro("b2:p11:tal:ra", "Aterro: plataforma / talude / total", n2(e.aterroGrade, 3) + " / " + n2(e.aterroTalude, 3) + " / " + n2(e.aterro, 3) + " m³"));
        ps.push(ro("b2:p11:tal:at", "Área de talude (proteção)", n2(e.areaTalude, 2) + " m²"));
        ps.push(ro("b2:p11:tal:al", "Área de limpeza (dentro do pé)", n2(e.areaLimpeza, 2) + " m²"));
        ps.push(ro("b2:p11:tal:hm", "Altura máxima do talude", n2(e.alturaTaludeMax, 2) + " m"));
        ps.push(ro("b2:p11:tal:cp", "Crista / pé", n2(e.comprimentoCrista, 2) + " m / " + n2(e.comprimentoPe, 2) + " m"));
        if (e.vegetal) ps.push(ro("b2:p11:tal:vg", "Camada vegetal (" + n2(e.vegetal.espessura, 2) + " m)", n2(e.vegetal.volume, 3) + " m³ (item separado)"));
        ps.push(ro("b2:p11:tal:eq", "Cota de equilíbrio (corte = Fh · aterro)", e.equilibrio != null ? n2(e.equilibrio, 3) + " m (esta: " + n2(e.cota, 3) + " m)" : "sem raiz no intervalo do terreno"));
        if (e.transporte) {
          var tr = e.transporte;
          ps.push(ro("b2:p11:tal:tv", "Transporte (centros de massa): volume / DMT", n2(tr.volume, 3) + " m³ / " + n2(tr.dmt_m, 2) + " m"));
          ps.push(ro("b2:p11:tal:tm", "Momento de transporte / faixa", n2(tr.momento, 1) + " m³·m (" + n2(tr.momentoKm, 3) + " m³·km) · " + txt(tr.faixa)));
          ps.push(ro("b2:p11:tal:tb", "Bota-fora / empréstimo", n2(tr.botaFora, 2) + " m³ / " + n2(tr.emprestimo, 2) + " m³"));
        }
        arr(e.pendencias).forEach(function (a, i) { ps.push(ro("b2:p11:tal:pd" + i, "Pendência", a)); });
      }
      ps.push({ id: "b2:p11:tal:btEq", rotulo: "Equilíbrio", tipo: "botao", rotuloBotao: "Ajustar à cota de equilíbrio", fn: function () { self.ajustarEquilibrio(e.id); } });
      if (ativo && e.corteGrade != null) ps.push({ id: "b2:p11:tal:btSec", rotulo: "Seções", tipo: "botao", rotuloBotao: "Seções e notas de serviço", fn: function () { self.abrirSecoes(e.id); } });
      if (ativo && e.corteGrade != null) {
        ps.push({ id: "b2:p11:tal:btBr", rotulo: "Brückner", tipo: "botao", rotuloBotao: "Diagrama e quadro de Brückner", fn: function () { self.abrirBruckner(e.id); } });
        ps.push({ id: "b2:p11:tal:btMem", rotulo: "Memorial", tipo: "botao", rotuloBotao: "Memorial de cálculo da terraplenagem", fn: function () { self.abrirMemorial(e.id); } });
        ps.push({ id: "b2:p11:tal:btPr", rotulo: "Pranchas", tipo: "botao", rotuloBotao: "Pranchas (PDF, A1)", fn: function () { self.baixarPranchas(e.id); } });
      }
      ps.push(ro("b2:p11:tal:nota", "Nota", "Inclinações iniciais usuais — confirmar com a geotecnia. Fh = volume de corte por m³ de aterro compactado."));
      return { nome: "Talude (terraplenagem)", params: ps };
    },
    /* uma propriedade do talude mudou → UMA op da plataforma (desfaz com Ctrl+Z) */
    _mudarTalude: function (x, k, valor) {
      var e = x.el, T = M(), IT = global.InfTerraplenagem, d = {}, o;
      if (k === "ativo") {
        var t0 = JSON.parse(JSON.stringify(e.talude || {})); t0.ativo = !!valor;
        if (t0.ativo) { if (t0.corteH == null) t0.corteH = IT ? IT.PADROES.corteH : 1; if (t0.aterroH == null) t0.aterroH = IT ? IT.PADROES.aterroH : 1.5; }
        d.talude = t0;
      } else if (/^(corteH|aterroH|bAlturaH|bLargura|passoLeque|espacamento)$/.test(k)) {
        var n = num(valor, NaN); if (!isFinite(n)) return false;
        var t1 = JSON.parse(JSON.stringify(e.talude || { ativo: true })); t1[k] = n; d.talude = t1;
      } else if (/^(fh|espessuraVegetal|passoSecao|dmtBotaFora|dmtEmprestimo)$/.test(k)) {
        var n2_ = valor === "" || valor == null ? null : num(valor, NaN); if (n2_ !== null && !isFinite(n2_)) return false;
        d[k] = n2_;
      } else return false;
      if (!T) return false;
      o = T.op("plataforma", x.id, d);
      if (!o) { toast("Valor fora da faixa do talude.", "aviso"); return false; }
      this._enviar(o); return true;
    },
    /* "Ajustar à cota de equilíbrio": uma edição (deslocamento do nível) — Ctrl+Z desfaz */
    ajustarEquilibrio: function (id) {
      var st = estado(), T = M(), IT = global.InfTerraplenagem, p = this._plat(id);
      if (!st || !T || !IT || !p || !p.ok) { toast("A plataforma não tem terreno medido embaixo.", "aviso"); return null; }
      var S = T.superficieDe(st, p.topoHost);
      var eq = IT.equilibrio(S, p.contorno.map(function (q) { return [q.x, q.z]; }), p.talude && p.talude.ativo === true ? p.talude : { ativo: false }, { fh: p.fh });
      if (!eq.ok) { toast(eq.motivo || "Sem cota de equilíbrio.", "aviso"); return eq; }
      var desloc = Math.round((eq.h - (Number(p.elevNivel) || 0)) * 1e6) / 1e6;
      var o = T.op("plataforma", id, { deslocNivel: desloc });
      if (!o) { toast("A cota de equilíbrio (" + n2(eq.h, 3) + " m) fica fora da faixa do deslocamento.", "aviso"); return eq; }
      this._enviar(o);
      toast("Plataforma na cota de equilíbrio: " + n2(eq.h, 3) + " m.", "ok");
      return eq;
    },
    /* seções e notas de serviço de uma plataforma (dados) */
    secoesDe: function (id) {
      var st = estado(), T = M(), IT = global.InfTerraplenagem, p = this._plat(id); if (!st || !T || !IT || !p) return null;
      var rt = T.taludeDe(st, id), S = p.topoHost != null ? T.superficieDe(st, p.topoHost) : null; if (!rt || !rt._m || !S) return null;
      return IT.secoes(S, rt, { passoSecao: p.passoSecao });
    },
    csvSecoes: function (id) { var r = this.secoesDe(id); return r && r.ok ? global.InfTerraplenagem.csvSecoes(r) : ""; },
    /* a tabela das seções (janela sobre o BIM) com a comparação com o volume exato e o "Baixar CSV" */
    abrirSecoes: function (id) {
      var doc = global.document, r = this.secoesDe(id), self = this;
      if (!r || !r.ok) { toast("Sem talude calculado para gerar as seções.", "aviso"); return null; }
      if (!doc) return r;
      var velho = doc.getElementById("p11-secoes"); if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
      var box = doc.createElement("div"); box.id = "p11-secoes"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Seções e notas de serviço");
      box.style.cssText = "position:fixed;left:6vw;right:6vw;top:8vh;bottom:8vh;z-index:10000;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 8px 32px rgba(0,0,0,.35);display:flex;flex-direction:column;font:12px/1.35 system-ui,sans-serif";
      function h(tag, css, txt) { var e = doc.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; }
      var cab = h("div", "display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid #d1d5db;font-weight:600;font-size:13px", "Seções e notas de serviço — plataforma " + id + " (a cada " + n2(r.passoSecao, 1) + " m; eixo no lado mais longo)");
      var fechar = h("button", "margin-left:auto;padding:4px 12px;cursor:pointer", "Fechar"); fechar.type = "button"; fechar.onclick = function () { if (box.parentNode) box.parentNode.removeChild(box); };
      var csv = h("button", "padding:4px 12px;cursor:pointer", "Baixar CSV"); csv.type = "button"; csv.setAttribute("data-p11-csv", "1");
      csv.onclick = function () {
        try {
          var b = new global.Blob(["﻿" + global.InfTerraplenagem.csvSecoes(r)], { type: "text/csv;charset=utf-8" }), a = doc.createElement("a");
          a.href = global.URL.createObjectURL(b); a.download = "secoes-" + String(id).replace(/[^\w.-]/g, "_") + ".csv"; doc.body.appendChild(a); a.click(); doc.body.removeChild(a);
        } catch (eC) { toast("Não deu para baixar o CSV: " + (eC && eC.message), "erro"); }
      };
      cab.appendChild(csv); cab.appendChild(fechar); box.appendChild(cab);
      var corpo = h("div", "flex:1;overflow:auto;padding:0 14px 8px"), tb = h("table", "border-collapse:collapse;width:100%;margin-top:8px");
      var cols = ["Estaca", "Dist. (m)", "Área corte (m²)", "Área aterro (m²)", "Vol. corte médias (m³)", "Vol. aterro médias (m³)", "Cota terreno eixo", "Cota projeto eixo", "Cota vermelha", "Crista E / D (offset m)", "Pé E / D (offset m)", "Cota do pé E / D"];
      var th = h("tr"); cols.forEach(function (c) { th.appendChild(h("th", "position:sticky;top:0;background:#f3f4f6;border:1px solid #d1d5db;padding:4px 6px;text-align:right;white-space:nowrap", c)); }); tb.appendChild(th);
      function par(a, b, c) { return a == null || b == null ? "—" : n2(a, c == null ? 2 : c) + " / " + n2(b, c == null ? 2 : c); }
      r.secoes.forEach(function (s) {
        var tr = h("tr"), cel = [s.estaca, n2(s.distancia, 2), n2(s.areaCorte, 3), n2(s.areaAterro, 3), s.volCorteMedias != null ? n2(s.volCorteMedias, 3) : "—", s.volAterroMedias != null ? n2(s.volAterroMedias, 3) : "—",
          s.cotaTerrenoEixo != null ? n2(s.cotaTerrenoEixo, 3) : "—", s.cotaProjetoEixo != null ? n2(s.cotaProjetoEixo, 3) : "—", s.cotaVermelha != null ? n2(s.cotaVermelha, 3) : "—", par(s.offCristaE, s.offCristaD), par(s.offPeE, s.offPeD), par(s.cotaPeE, s.cotaPeD, 3)];
        cel.forEach(function (c) { tr.appendChild(h("td", "border:1px solid #e5e7eb;padding:3px 6px;text-align:right;white-space:nowrap", c)); }); tb.appendChild(tr);
      });
      corpo.appendChild(tb);
      var cmp = h("div", "margin-top:10px;padding:8px 10px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:4px");
      cmp.appendChild(h("div", "font-weight:600", "Volume pelas médias das áreas × volume exato"));
      cmp.appendChild(h("div", null, "Corte: médias " + n2(r.corte.medias, 3) + " m³ · exato " + n2(r.corte.exato, 3) + " m³ · diferença " + n2(r.corte.diferenca, 3) + " m³ (" + n2(r.corte.pct, 2) + " %)"));
      cmp.appendChild(h("div", null, "Aterro: médias " + n2(r.aterro.medias, 3) + " m³ · exato " + n2(r.aterro.exato, 3) + " m³ · diferença " + n2(r.aterro.diferenca, 3) + " m³ (" + n2(r.aterro.pct, 2) + " %)"));
      cmp.appendChild(h("div", "margin-top:4px;color:#4b5563", r.texto));
      corpo.appendChild(cmp); box.appendChild(corpo);
      (doc.body || doc.documentElement).appendChild(box);
      return r;
    },


    /* ---- etapa 2: Brückner, memorial e pranchas (dados do motor, sem recalcular nada aqui) ---- */
    _dadosTerra: function (id) {
      var st = estado(), T = M(), IT = global.InfTerraplenagem, BR = global.InfTerraBruckner, p = this._plat(id); if (!st || !T || !IT || !p) return null;
      var rt = T.taludeDe(st, id), S = p.topoHost != null ? T.superficieDe(st, p.topoHost) : null; if (!rt || !rt._m || !S) return null;
      var sc = IT.secoes(S, rt, { passoSecao: p.passoSecao }), lin = BR && sc && sc.ok ? BR.linear(BR.estacoesDeSecoes(sc), { fh: rt.fh }) : null;
      return { id: id, nome: p.nome || String(id), est: p, rt: rt, S: S, secoes: sc, linear: lin };
    },
    _baixarArq: function (nome, dados, mime) {
      var doc = global.document; if (!doc) return false;
      try { var b = new global.Blob([dados], { type: mime || "application/octet-stream" }), a = doc.createElement("a"); a.href = global.URL.createObjectURL(b); a.download = nome; doc.body.appendChild(a); a.click(); doc.body.removeChild(a); return true; }
      catch (eB) { toast("Não deu para baixar o arquivo: " + (eB && eB.message), "erro"); return false; }
    },
    /* as superfícies que vieram do mapa (js/infmapa.js): o memorial diz a fonte, a resolução, a data e o aviso */
    _terrenosComFonte: function () {
      var st = estado(), out = []; if (!st || !st.terreno) return out;
      st.terreno.topos.forEach(function (t) { if (t && t.geo && t.geo.fonte) { var g = {}; Object.keys(t.geo).forEach(function (k) { g[k] = t.geo[k]; }); g.nome = t.nome || String(t.id); out.push(g); } });
      return out;
    },
    abrirMemorial: function (id) {
      var d = this._dadosTerra(id), MEM = global.InfTerraMemorial;
      if (!d || !MEM) { toast("Sem talude calculado (ou o gerador do memorial não carregou).", "aviso"); return null; }
      var x = MEM.gerar({ plataformas: [d], terrenos: this._terrenosComFonte() }, { obra: { nome: "", endereco: "" }, documento: { numero: "", revisao: "R00", data: new Date().toISOString().slice(0, 10) }, responsavel: {} });
      if (!x.ok) { toast("Memorial: " + (x.motivo || "falhou"), "erro"); return x; }
      var w = null; try { w = global.open("", "_blank"); } catch (e) { w = null; }
      if (w && w.document) { w.document.open(); w.document.write(x.html + "<script>setTimeout(function(){try{window.print()}catch(e){}},700)<\/script>"); w.document.close(); }
      else this._baixarArq("memorial-terraplenagem-" + String(id).replace(/[^\w.-]/g, "_") + ".html", x.html, "text/html");
      return x;
    },
    baixarPranchas: function (id) {
      var d = this._dadosTerra(id), PRA = global.InfTerraPranchas, PDF = global.SvgPdf;
      if (!d || !PRA || !PDF || !PDF.pdf) { toast("Sem talude calculado (ou o gerador de pranchas não carregou).", "aviso"); return null; }
      var x = PRA.gerar(d, { codigo: "TERRA-" + String(id).replace(/[^\w]/g, "").toUpperCase().slice(0, 8), revisao: "R00", empresa: "RA Engenharia", terrenos: this._terrenosComFonte() });
      if (!x.ok) { toast("Pranchas: " + (x.avisos[0] || "falhou"), "erro"); return x; }
      this._baixarArq("pranchas-terraplenagem-" + String(id).replace(/[^\w.-]/g, "_") + ".pdf", PDF.pdf(x.folhas.map(function (f) { return f.svg; }), { titulo: "Pranchas de terraplenagem" }), "application/pdf");
      toast(x.folhas.length + " pranchas em PDF vetorial (A1)." + (x.avisos.length ? " " + x.avisos.length + " aviso(s)." : ""), "ok");
      return x;
    },
    /* diagrama de Brückner + quadro dos trechos (janela sobre o BIM) */
    abrirBruckner: function (id) {
      var doc = global.document, d = this._dadosTerra(id);
      if (!d || !d.linear || !d.linear.ok) { toast("Sem talude calculado para o diagrama de Brückner.", "aviso"); return null; }
      var L = d.linear; if (!doc) return L;
      var velho = doc.getElementById("p11-bruckner"); if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
      var box = doc.createElement("div"); box.id = "p11-bruckner"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Diagrama de Brückner");
      box.style.cssText = "position:fixed;left:6vw;right:6vw;top:8vh;bottom:8vh;z-index:10000;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 8px 32px rgba(0,0,0,.35);display:flex;flex-direction:column;font:12px/1.35 system-ui,sans-serif";
      function h(tag, css, t) { var q = doc.createElement(tag); if (css) q.style.cssText = css; if (t != null) q.textContent = t; return q; }
      var cab = h("div", "display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid #d1d5db;font-weight:600;font-size:13px", "Diagrama de Brückner — plataforma " + d.nome);
      var fechar = h("button", "margin-left:auto;padding:4px 12px;cursor:pointer", "Fechar"); fechar.type = "button"; fechar.onclick = function () { if (box.parentNode) box.parentNode.removeChild(box); };
      cab.appendChild(fechar); box.appendChild(cab);
      var corpo = h("div", "flex:1;overflow:auto;padding:8px 14px"), P = L.ordenadas, W = 900, H = 320, pad = 40, s0 = P[0].s, s1 = P[P.length - 1].s, y0 = Infinity, y1 = -Infinity;
      P.forEach(function (q) { y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); }); y0 = Math.min(y0, L.linha); y1 = Math.max(y1, L.linha); L.trechos.forEach(function (t) { y0 = Math.min(y0, t.nivel); y1 = Math.max(y1, t.nivel); });
      var sp = Math.max(y1 - y0, 1e-6);
      function GX(v) { return pad + (v - s0) / Math.max(s1 - s0, 1e-6) * (W - 2 * pad); } function GY(v) { return pad / 2 + (H - pad) * (1 - (v - y0) / sp); }
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" style="width:100%;max-height:60vh;border:1px solid #e5e7eb">';
      L.trechos.forEach(function (t) {
        var pl = [[GX(t.s0), GY(t.nivel)]]; P.forEach(function (q) { if (q.s > t.s0 + 1e-9 && q.s < t.s1 - 1e-9) pl.push([GX(q.s), GY(q.y)]); }); pl.push([GX(t.s1), GY(t.nivel)]);
        svg += '<polygon points="' + pl.map(function (a) { return a[0].toFixed(1) + "," + a[1].toFixed(1); }).join(" ") + '" fill="' + (t.sentido === "avante" ? "#ead9c6" : "#cfe5cb") + '"/>';
        svg += '<line x1="' + GX(t.s0).toFixed(1) + '" y1="' + GY(t.nivel).toFixed(1) + '" x2="' + GX(t.s1).toFixed(1) + '" y2="' + GY(t.nivel).toFixed(1) + '" stroke="#c00000" stroke-dasharray="6 3"/>';
      });
      svg += '<line x1="' + GX(s0).toFixed(1) + '" y1="' + GY(L.linha).toFixed(1) + '" x2="' + GX(s1).toFixed(1) + '" y2="' + GY(L.linha).toFixed(1) + '" stroke="#c00000" stroke-dasharray="6 3"/>';
      svg += '<polyline fill="none" stroke="#111" stroke-width="1.5" points="' + P.map(function (q) { return GX(q.s).toFixed(1) + "," + GY(q.y).toFixed(1); }).join(" ") + '"/>';
      svg += '<text x="' + pad + '" y="12" font-size="11" fill="#374151">ordenada acumulada (m³ de corte equivalente) × estação (m); tracejado vermelho = linha de compensação</text></svg>';
      var dv = h("div"); dv.innerHTML = svg; corpo.appendChild(dv);
      var tb = h("table", "border-collapse:collapse;width:100%;margin-top:10px"), th = h("tr");
      ["Trecho", "De (m)", "Até (m)", "Sentido", "Volume (m³)", "Momento (m³·m)", "DMT (m)"].forEach(function (c) { th.appendChild(h("th", "background:#f3f4f6;border:1px solid #d1d5db;padding:4px 6px;text-align:right", c)); }); tb.appendChild(th);
      L.trechos.forEach(function (t, i) { var tr = h("tr"); ["T" + (i + 1), n2(t.s0, 2), n2(t.s1, 2), t.sentido, n2(t.volume, 2), n2(t.momento, 1), n2(t.dmt, 2)].forEach(function (c) { tr.appendChild(h("td", "border:1px solid #e5e7eb;padding:3px 6px;text-align:right", c)); }); tb.appendChild(tr); });
      corpo.appendChild(tb); corpo.appendChild(h("div", "margin-top:8px;color:#4b5563", L.texto)); box.appendChild(corpo);
      (doc.body || doc.documentElement).appendChild(box);
      return L;
    },

    /* ======================================================= PLANTA 2D
     * entradas no formato do vínculo CAD (desenho2d: { seg:[x1,y1,x2,y2…],
     * tx:[[x,y,texto]] }) em coordenadas da planta (= (x, z) da cena). Só no
     * MENOR nível da obra (o terreno é do térreo). */
    anotarPlanta: function (d, niveis) {
      var st = estado(), T = M();
      if (!st || !st.terreno || !T) return (global.InfCercaUI ? global.InfCercaUI.anotarPlanta() : []).concat(global.InfBueiroUI ? global.InfBueiroUI.anotarPlanta() : []).concat(global.InfIlumUI ? global.InfIlumUI.anotarPlanta() : []).concat(global.InfSinalUI ? global.InfSinalUI.anotarPlanta() : []).concat(global.InfContUI ? global.InfContUI.anotarPlanta() : []).concat(global.InfPonteUI ? global.InfPonteUI.anotarPlanta() : []);
      var L = arr(niveis); if (d && d.nivel && L.length && L.some(function (n) { return Number(n.y) < Number(d.nivel.y) - 1e-6; })) return [];
      var out = [], tr = st.terreno;
      function laco(P) { var s = []; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; s.push(a.x, a.z, b.x, b.z); } return s; }
      tr.topos.forEach(function (t) {
        var S = T.superficieDe(st, t.id); if (!S || !S.ok) return;
        var cs = T.curvas(S, t.passoCurvas), sm = [], si = [];
        cs.forEach(function (c) { var P = c.pts, n = P.length, m = c.fechada ? n : n - 1, s = c.mestra ? sm : si; for (var i = 0; i < m; i++) { var a = P[i], b = P[(i + 1) % n]; s.push(a[0], a[1], b[0], b[1]); } });
        var tx = T.rotulos(st, t.id).map(function (r) { return [r.x, r.z, r.texto]; });
        var bd = S.borda.map(function (k) { return { x: S.P[k][0], z: S.P[k][1] }; });
        out.push({ id: "p11-curvas-mestras-" + t.id, seg: sm, tx: tx });
        out.push({ id: "p11-curvas-" + t.id, seg: si.concat(laco(bd)), tx: [] });
      });
      tr.subregioes.forEach(function (s) { if (s.ok) out.push({ id: "p11-sub-" + s.id, seg: laco(s.contorno), tx: [[s.contorno[0].x, s.contorno[0].z, txt(s.material)]] }); });
      tr.plataformas.forEach(function (p) {
        if (!arr(p.contorno).length) return;
        out.push({ id: "p11-plat-" + p.id, seg: laco(p.contorno), tx: [[p.cx, p.cz, "PLAT. " + n2(p.cota) + " · corte " + n2(p.corte, 1) + " m³ · aterro " + n2(p.aterro, 1) + " m³"]] });
        /* TALUDE: a crista é a linha contínua do contorno; o pé sai TRACEJADO e o PENTE (traços da crista ao pé, longo e curto alternados) */
        var rt = p.talude && p.talude.ativo === true ? T.taludeDe(st, p.id) : null;
        if (rt && rt._m) {
          var sg = [], k, pe = rt.pe || [], R = rt._m.rays, F = rt._m.feitos;
          for (k = 0; k < pe.length; k++) {   /* pé tracejado: 0,6 m de traço, 0,4 m de vão */
            var a = pe[k], b = pe[(k + 1) % pe.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz); if (!(L > 1e-6)) continue;
            for (var u = 0; u < L; u += 1.0) { var u1 = Math.min(L, u + 0.6); sg.push(a[0] + dx * u / L, a[1] + dz * u / L, a[0] + dx * u1 / L, a[1] + dz * u1 / L); }
          }
          var par = 0;
          for (k = 0; k < R.length; k++) {
            var pf = F[k].pts[F[k].pts.length - 1], r0 = R[k]; if (!(F[k].tf > 0.05)) continue;
            var fr = (par++ % 2 === 0) ? 1 : 0.4;   /* longo, curto, longo… */
            sg.push(r0.x, r0.z, r0.x + (pf[0] - r0.x) * fr, r0.z + (pf[1] - r0.z) * fr);
          }
          if (sg.length) out.push({ id: "p11-talude-" + p.id, seg: sg, tx: [] });
        }
      });
      tr.divisas.forEach(function (dv) {
        if (!dv.ok) return;
        var mx = 0, mz = 0; dv.contorno.forEach(function (q) { mx += q.x / dv.contorno.length; mz += q.z / dv.contorno.length; });
        /* a direção do lado e para onde fica o lado de fora do lote: o rumo acompanha a linha de divisa, por fora */
        function lado(a, b) { var ux = b.x - a.x, uy = b.z - a.z, L = Math.sqrt(ux * ux + uy * uy) || 1, nx = -uy / L, ny = ux / L; if ((mx - a.x) * nx + (mz - a.z) * ny > 0) { nx = -nx; ny = -ny; } return { ux: ux / L, uy: uy / L, nx: nx, ny: ny }; }
        var tx = arr(dv.segmentos).map(function (g, i) { var a = dv.contorno[i], b = dv.contorno[(i + 1) % dv.contorno.length]; return [(a.x + b.x) / 2, (a.z + b.z) / 2, g.rumo + " " + n2(g.distancia) + " m", lado(a, b)]; });
        tx.push([dv.contorno[0].x, dv.contorno[0].z, "LOTE " + n2(dv.area) + " m²", { canto: true, nx: mx >= dv.contorno[0].x ? 1 : -1, ny: mz >= dv.contorno[0].z ? 1 : -1 }]);
        out.push({ id: "p11-divisa-" + dv.id, seg: laco(dv.contorno), tx: tx });
      });
      /* a seta do norte verdadeiro (perto do canto do terreno) */
      var pts = []; tr.topos.forEach(function (t) { arr(t.pontos).forEach(function (q) { pts.push([q.x, q.z]); }); }); tr.divisas.forEach(function (dv) { arr(dv.contorno).forEach(function (q) { pts.push([q.x, q.z]); }); });
      if (pts.length) {
        var x1 = Math.max.apply(null, pts.map(function (q) { return q[0]; })), z0 = Math.min.apply(null, pts.map(function (q) { return q[1]; }));
        var an = (tr.implantacao ? Number(tr.implantacao.anguloNorte) || 0 : 0) * Math.PI / 180, c = [x1 + 3, z0 + 2], Lg = 2.5;
        /* o norte verdadeiro na planta: (−sen θ, −cos θ) em (x, z) (z da cena aponta para o sul) */
        var dx = -Math.sin(an), dz = -Math.cos(an), p = [c[0] + dx * Lg, c[1] + dz * Lg], q = [c[0] - dx * Lg * 0.4, c[1] - dz * Lg * 0.4];
        var lx = -dz, lz = dx, w = 0.6;
        out.push({ id: "p11-norte", norte: { dx: dx, dz: dz }, seg: [q[0], q[1], p[0], p[1], p[0], p[1], c[0] + lx * w, c[1] + lz * w, p[0], p[1], c[0] - lx * w, c[1] - lz * w], tx: [[p[0] + dx * 0.8, p[1] + dz * 0.8, "N"]] });
      }
      /* INF-3: eixos (estacas a cada 20 m, curvas, pontos notáveis) e a borda da pista */
      if (global.InfCercaUI) out = out.concat(global.InfCercaUI.anotarPlanta());
      if (global.InfBueiroUI) out = out.concat(global.InfBueiroUI.anotarPlanta());   /* INF-13: o bueiro na planta */
      if (global.InfIlumUI) out = out.concat(global.InfIlumUI.anotarPlanta());   /* INF-11: postes numerados */
      if (global.InfSinalUI) out = out.concat(global.InfSinalUI.anotarPlanta());   /* INF-12: marcas e placas */
      if (global.InfPonteUI) out = out.concat(global.InfPonteUI.anotarPlanta());   /* INF-14: bordas do tabuleiro, apoios e encontros da ponte */
      if (global.InfContUI) out = out.concat(global.InfContUI.anotarPlanta());   /* INF-10: a seção de contenção e o muro na planta */
      if (global.InfEixoUI) out = out.concat(global.InfEixoUI.anotarPlanta());
      if (global.InfViaUI) out = out.concat(global.InfViaUI.anotarPlanta());   /* INF-4: meio-fio, passeio, esquinas e famílias da via */
      return out;
    },

    /* ============================================================ 3D
     * api = { THREE, S, edit, scene, op, planoPonto, hint, fechou, telaDe } */
    montar3d: function (api) {
      if (!this.ativo() || !api || !api.THREE || !api.scene || !M()) return null;
      var self = this, T3 = api.THREE, edit = api.edit;
      this._api = api;
      var grpC = new T3.Group(); grpC.name = "p11-curvas"; api.scene.add(grpC);
      var grpP = new T3.Group(); grpP.name = "p11-previa"; api.scene.add(grpP);
      /* DIVISA NO 3D (R03): uma LINHA FINA rente ao chão (2 cm de altura, 3 cm de largura, tracejada), num grupo à parte; some nos estilos Realista e na Apresentação
         (a fita vermelha de 35 cm que havia atravessava a garagem e o portão). A planta 2D e os índices não mudam: leem o estado, não esta malha. */
      var grpD = new T3.Group(); grpD.name = "p11-divisa-linha"; api.scene.add(grpD);
      try { if (api.S && api.S._tickExtra) api.S._tickExtra.push(function () {
        var real = false; try { var B0 = global.BIM, es = B0 && (B0.estiloVisualModo ? B0.estiloVisualModo() : (B0.estiloVisualEstado && B0.estiloVisualEstado()));   /* a cada quadro: o modo barato (o estado completo varria as peças — ~0,8 ms por quadro na Casa 487) */ real = !!(es && (es.modo === "realista" || es.realista)); } catch (e0) {}
        var apr = !!(global.BimApresentacaoUI && global.BimApresentacaoUI.ativa);
        var ver = !(real || apr); if (grpD.visible !== ver) grpD.visible = ver;
      }); } catch (e1) { /* sem tick: a linha fica sempre visível */ }
      /* as linhas do eixo (estacas, greide, borda) só aparecem com a ferramenta de eixo armada, o painel Eixo aberto ou o botão "Mostrar eixo": a vista da rua fica limpa */
      self._eixoArmado = function () { return !!(edit && edit.on && edit.sub === "p11-eixo"); };
      try { if (api.S && api.S._tickExtra) api.S._tickExtra.push(function () {
        var IE = global.InfEixoUI; if (!IE || !IE.verLinhas) return; var v = IE.verLinhas(self._eixoArmado());
        for (var q = 0; q < grpC.children.length; q++) { var o = grpC.children[q]; if (o.userData && o.userData.infEixoLinhas && o.visible !== v) o.visible = v; }
      }); } catch (e2) { /* sem tick: as linhas seguem o que foi desenhado */ }
      var mats = {};
      function mat(k, cor) {
        var ch = k + (cor != null ? ":" + cor : "");
        if (mats[ch]) return mats[ch];
        var F = {
          terreno: function () { return new T3.MeshStandardMaterial({ color: cor, metalness: 0, roughness: 0.97, side: T3.DoubleSide, flatShading: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }); },
          sub: function () { return new T3.MeshStandardMaterial({ color: cor, metalness: 0, roughness: 0.95, side: T3.DoubleSide }); },
          plat: function () { return new T3.MeshStandardMaterial({ color: 0xc9b38a, metalness: 0, roughness: 0.9, side: T3.DoubleSide }); },
          solo: function () { return new T3.MeshStandardMaterial({ color: 0x9b7b56, metalness: 0, roughness: 0.98, side: T3.DoubleSide }); },
          corte: function () { return new T3.MeshStandardMaterial({ color: 0xb4572f, metalness: 0, roughness: 0.9, side: T3.DoubleSide }); },
          aterro: function () { return new T3.MeshStandardMaterial({ color: 0x5f8f3e, metalness: 0, roughness: 0.9, side: T3.DoubleSide }); },
          divisa: function () { return new T3.MeshBasicMaterial({ color: 0xc0392b, side: T3.DoubleSide }); },
          comp: function () { return new T3.MeshStandardMaterial({ color: cor, metalness: 0.05, roughness: 0.85 }); },
          curva: function () { return new T3.LineBasicMaterial({ color: 0x5a4a32, transparent: true, opacity: 0.55 }); },
          mestra: function () { return new T3.LineBasicMaterial({ color: 0x3b2f1e, transparent: true, opacity: 0.9 }); },
          crista: function () { return new T3.LineBasicMaterial({ color: 0x111827 }); },
          pe: function () { return new T3.LineBasicMaterial({ color: 0x7c2d12 }); },
          previa: function () { return new T3.LineBasicMaterial({ color: 0xd97706, depthTest: false }); },
          ponto: function () { return new T3.MeshBasicMaterial({ color: 0xd97706, depthTest: false }); }
        };
        mats[ch] = F[k](); return mats[ch];
      }
      /* a linha fina da divisa: faixa horizontal de 3 cm a 2 cm do chão, em tracos de 0,30 m com vão de 0,15 m */
      function linhaDivisa(P, yb) {
        var pos = [], idx = [], n = 0, W = 0.015, TR = 0.30, VAO = 0.15;
        for (var i = 0; i < P.length; i++) {
          var a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz); if (!(L > 0.01)) continue;
          var ux = dx / L, uz = dz / L, nx = -uz * W, nz = ux * W;
          for (var s0 = 0; s0 < L; s0 += TR + VAO) {
            var s1 = Math.min(L, s0 + TR), p0 = [a[0] + ux * s0, a[1] + uz * s0], p1 = [a[0] + ux * s1, a[1] + uz * s1], y0 = yb(p0) + 0.02, y1 = yb(p1) + 0.02;
            pos.push(p0[0] + nx, y0, p0[1] + nz, p1[0] + nx, y1, p1[1] + nz, p1[0] - nx, y1, p1[1] - nz, p0[0] - nx, y0, p0[1] - nz);
            idx.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
          }
        }
        return n ? geo(pos, idx) : null;
      }
      /* ⚠ A ÁREA DO TERRENO À VISTA (29/12/2026): a faixa de 3 cm some na vista de cima afastada, e a área só saía num aviso do rodapé —
         quem desenhava o lote achava que nada tinha acontecido. O contorno de 1 px aparece em qualquer zoom; a etiqueta fica no meio do
         lote, do mesmo tamanho na tela. Os dois moram no grupo da divisa: somem no Realista, na Apresentação e nas saídas só de linhas. */
      function contornoDivisa(P, yb) {
        var pos = []; P.forEach(function (q) { pos.push(q[0], yb(q) + 0.03, q[1]); });
        var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(pos, 3));
        return semRaio(new T3.LineLoop(g, new T3.LineBasicMaterial({ color: 0xc0392b })));
      }
      function etiquetaDivisa(txtEt, x, y, z) {
        if (typeof document === "undefined") return null;
        var cv = document.createElement("canvas"), fs = 40, pad = 16, c2 = cv.getContext && cv.getContext("2d"); if (!c2) return null;
        c2.font = "bold " + fs + "px Arial"; cv.width = Math.ceil(c2.measureText(txtEt).width) + pad * 2; cv.height = fs + pad * 2;
        c2 = cv.getContext("2d"); c2.font = "bold " + fs + "px Arial";
        c2.fillStyle = "#ffffff"; c2.fillRect(0, 0, cv.width, cv.height);
        c2.strokeStyle = "#c0392b"; c2.lineWidth = 6; c2.strokeRect(3, 3, cv.width - 6, cv.height - 6);
        c2.fillStyle = "#111827"; c2.textBaseline = "middle"; c2.fillText(txtEt, pad, cv.height / 2 + 2);
        var tex = new T3.CanvasTexture(cv); tex.minFilter = T3.LinearFilter; if (T3.SRGBColorSpace) tex.colorSpace = T3.SRGBColorSpace;
        var sp = new T3.Sprite(new T3.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
        sp.position.set(x, y, z); sp.renderOrder = 999; sp.userData.rotulo = txtEt; semRaio(sp);
        var tam = new T3.Vector2(), mundo = new T3.Vector3();
        sp.onBeforeRender = function (renderer, cena, cam) {
          renderer.getSize(tam); sp.getWorldPosition(mundo);
          var vis = cam.isOrthographicCamera ? (cam.top - cam.bottom) / (cam.zoom || 1) : 2 * cam.position.distanceTo(mundo) * Math.tan(cam.fov * Math.PI / 360);
          var h = vis * 30 / (tam.y || 1);   /* 30 px de altura na tela */
          sp.scale.set(h * cv.width / cv.height, h, 1); sp.updateMatrixWorld();
        };
        return sp;
      }
      function limpar(g) { g.children.slice().forEach(function (o) { g.remove(o); if (o.geometry) o.geometry.dispose(); if (o.isSprite && o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); }
      function semRaio(o) { o.raycast = function () {}; return o; }
      function geo(pos, idx) { var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); g.computeBoundingBox(); return g; }
      /* tiras verticais (saia) ao longo de um laço: de y0(p) a y1(p) */
      function saia(P, y0, y1, passo) {
        var pos = [], idx = [], n = 0;
        for (var i = 0; i < P.length; i++) {
          var a = P[i], b = P[(i + 1) % P.length], L = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])), k = Math.max(1, Math.min(60, Math.ceil(L / passo)));
          for (var j = 0; j < k; j++) {
            var u0 = j / k, u1 = (j + 1) / k, p0 = [a[0] + u0 * (b[0] - a[0]), a[1] + u0 * (b[1] - a[1])], p1 = [a[0] + u1 * (b[0] - a[0]), a[1] + u1 * (b[1] - a[1])];
            var b0 = y0(p0), b1 = y0(p1), t0 = y1(p0), t1 = y1(p1); if (b0 == null || b1 == null || t0 == null || t1 == null) continue;
            pos.push(p0[0], b0, p0[1], p1[0], b1, p1[1], p1[0], t1, p1[1], p0[0], t0, p0[1]);
            idx.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
          }
        }
        return n ? geo(pos, idx) : null;
      }
      /* polígono (x, z) plano na cota y, triangulado (ShapeUtils) */
      function placa(P, y) {
        var tris = []; try { tris = T3.ShapeUtils.triangulateShape(P.map(function (q) { return new T3.Vector2(q[0], q[1]); }), []); } catch (e) { tris = []; }
        var pos = [], idx = []; P.forEach(function (q) { pos.push(q[0], y, q[1]); }); tris.forEach(function (t) { idx.push(t[0], t[1], t[2]); });
        return idx.length ? geo(pos, idx) : null;
      }
      var api3 = {
        contar: function (st) { var tr = st && st.terreno, nc = (global.InfCercaUI ? global.InfCercaUI.contar(st) : 0) + (global.InfBueiroUI ? global.InfBueiroUI.contar(st) : 0) + (global.InfIlumUI ? global.InfIlumUI.contar(st) : 0) + (global.InfSinalUI ? global.InfSinalUI.contar(st) : 0) + (global.InfContUI ? global.InfContUI.contar(st) : 0) + (global.InfPonteUI ? global.InfPonteUI.contar(st) : 0); return nc + (tr ? tr.topos.length + tr.subregioes.length + tr.plataformas.length + tr.divisas.length + tr.componentes.length : 0); },
        /* chamado no meio do refazer do editor (js/bim.js, gancho "P11") */
        desenhar: function (st, mo, addMesh) {
          if (global.InfBueiroUI) global.InfBueiroUI.registrarQto(st, mo);   /* INF-13: os bueiros entram nos quantitativos */
          if (global.InfIlumUI) global.InfIlumUI.registrarQto(st, mo);   /* INF-11: a iluminação entra nos quantitativos */
          if (global.InfSinalUI) global.InfSinalUI.registrarQto(st, mo);   /* INF-12: a sinalização entra nos quantitativos */
          if (global.InfPonteUI) global.InfPonteUI.registrarQto(st, mo);   /* INF-14: as pontes entram nos quantitativos */
          if (global.InfContUI) global.InfContUI.registrarQto(st, mo);   /* INF-10: as contenções entram nos quantitativos */
          if (global.InfCercaUI) global.InfCercaUI.registrarQto(st, mo);   /* as cercas entram nos quantitativos mesmo sem terreno */
          var tr = st && st.terreno, T = M(); if (!tr || !T) return;
          function registrar(id, tipo, nome, qto) {
            mo.tipos[tipo] = (mo.tipos[tipo] || 0) + 1; mo.qto[id] = qto;
            mo.elementos.push({ id: id, uid: "edit:" + id, mid: "edit", arquivo: mo.nome, tipo: tipo, nome: nome, etapa: null, codOrc: null, qto: qto, disciplina: "arquitetura" });
            mo.nEl++;
          }
          /* TALUDE (js/infterraplenagem.js): a plataforma com talude calculado vale pela SUPERFÍCIE FINAL EXATA (terreno recortado na linha do pé + plataforma +
             talude); as sem talude seguem como eram (o triângulo com o centro dentro some e a plataforma tem as saias de corte/aterro) */
          var tals = {}, ITm = global.InfTerraplenagem;
          tr.plataformas.forEach(function (p) {
            if (!p.ok || !ITm || !p.talude || p.talude.ativo !== true || p.topoHost == null) return;
            var rt = T.taludeDe(st, p.id), Sx = T.superficieDe(st, p.topoHost);
            if (!rt || !rt._m || !rt.simples || !Sx || !Sx.ok) return;
            if (!rt._sf) { var sfx = ITm.superficieFinal(Sx, rt); if (sfx) Object.defineProperty(rt, "_sf", { value: sfx, enumerable: false, configurable: true }); }
            if (rt._sf) tals[p.id] = rt;
          });
          var plats = tr.plataformas.filter(function (p) { return p.ok && !tals[p.id]; }).map(function (p) { return p.contorno.map(function (q) { return [q.x, q.z]; }); });
          function naPlat(x, z) { for (var i = 0; i < plats.length; i++) { var P = plats[i], d = false; for (var a = 0, b = P.length - 1; a < P.length; b = a++) { if (((P[a][1] > z) !== (P[b][1] > z)) && (x < (P[b][0] - P[a][0]) * (z - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0])) d = !d; } if (d) return true; } return false; }
          tr.topos.forEach(function (t) {
            var S = T.superficieDe(st, t.id); if (!S || !S.ok) return;
            var pos = [], idx = [];
            S.P.forEach(function (q) { pos.push(q[0], q[2], q[1]); });
            /* o triângulo com o centro dentro de uma plataforma sai: ali vale a plataforma (terraplenado) */
            var fora = {};
            tr.plataformas.forEach(function (p) { var rt = tals[p.id]; if (rt && String(p.topoHost) === String(t.id)) rt._sf.removidos.forEach(function (kk) { fora[kk] = 1; }); });
            var viaRc = global.InfViaUI ? global.InfViaUI.recorte(st, t.id) : null;   /* INF-4: o terreno recortado na pegada da via (superfície final) */
            if (viaRc) Object.keys(viaRc.removidos).forEach(function (kk) { fora[kk] = 1; });
            S.T.forEach(function (k, ik) { if (fora[ik]) return; var a = S.P[k[0]], b = S.P[k[1]], c = S.P[k[2]]; if (naPlat((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3)) return; idx.push(k[0], k[2], k[1]); });
            /* as peças do terreno recortadas EXATAMENTE na linha do pé */
            tr.plataformas.forEach(function (p) {
              var rt = tals[p.id]; if (!rt || String(p.topoHost) !== String(t.id)) return;
              rt._sf.terreno.forEach(function (q) { var n0 = pos.length / 3; for (var w = 0; w < 9; w++) pos.push(q[w]); idx.push(n0, n0 + 1, n0 + 2); });
            });
            if (viaRc) viaRc.pecas.forEach(function (q) { var n0 = pos.length / 3; for (var w = 0; w < 9; w++) pos.push(q[w]); idx.push(n0, n0 + 1, n0 + 2); });
            var g = geo(pos, idx), m = mat("terreno", corDe(t.material));
            /* com via no terreno: grama de loteamento (textura 2K, sombreado liso, cor em manchas largas), não o bege liso facetado (js/infviaui.js) */
            if (viaRc && global.InfViaUI && global.InfViaUI.materialTerreno && (!txt(t.material) || /^(grama|terra)/i.test(txt(t.material)))) {
              try {
                var uvT = [], coT = [], pT = g.getAttribute("position");
                for (var vi = 0; vi < pT.count; vi++) { var vx = pT.getX(vi), vz = pT.getZ(vi), cm = global.InfViaUI.manchaTerreno(vx, vz); uvT.push(vx, vz); coT.push(cm, cm, cm); }
                g.setAttribute("uv", new T3.Float32BufferAttribute(uvT, 2)); g.setAttribute("color", new T3.Float32BufferAttribute(coT, 3));
                m = global.InfViaUI.materialTerreno(T3, /^terra/i.test(txt(t.material)) ? "terra" : "grama");
              } catch (eT) { m = mat("terreno", corDe(t.material)); }
            }
            /* TERRENO PELO MAPA (js/infmapaui.js): a imagem de satélite da sessão estendida sobre a superfície (UV por vértice, mesma conta do mapa) */
            if (!viaRc && global.InfMapaUI && global.InfMapaUI.texturaDe) { var mSat = global.InfMapaUI.texturaDe(t, T3, g); if (mSat) m = mSat; }
            /* ENTORNO 3D (js/infmapaui.js): com o 3D do Google ligado a superfície ganha transparência/recuo de profundidade (material CLONADO) */
            var mAntes = m; if (global.InfMapaUI && global.InfMapaUI.ajustarMaterial) m = global.InfMapaUI.ajustarMaterial(m, T3, t);
            var mT = new T3.Mesh(g, m); if (g.getAttribute("uv") || m !== mAntes) { mT.userData.foraDoMesclado = 1; mT.userData.semArestas = 1; }
            addMesh(mT, t.id, "IFCGEOGRAPHICELEMENT", m);
            registrar(t.id, "IFCGEOGRAPHICELEMENT", (t.nome || "Sólido topográfico") + " (" + t.id + ")", { area: t.areaSuperficie, areaProjecao: t.areaProjetada, volume: t.volume, contagem: 1 });
          });
          tr.subregioes.forEach(function (s) {
            if (!s.ok) return;
            var S = T.superficieDe(st, s.topoHost); if (!S || !S.ok) return;
            var P = s.contorno.map(function (q) { return [q.x, q.z]; }), pos = [], idx = [], n = 0;
            S.T.forEach(function (k, ik) {
              var T2 = [S.P[k[0]], S.P[k[1]], S.P[k[2]]].map(function (q) { return [q[0], q[1]]; });
              var Q = T.cortarConvexo(P, T2); if (Q.length < 3 || !(T.momentos(Q).a > 1e-9)) return;
              var pl = T.plano(S, ik), tris = [];
              try { tris = T3.ShapeUtils.triangulateShape(Q.map(function (q) { return new T3.Vector2(q[0], q[1]); }), []); } catch (e) { tris = []; }
              Q.forEach(function (q) { pos.push(q[0], pl.a + pl.b * q[0] + pl.c * q[1] + 0.03, q[1]); });
              tris.forEach(function (tt) { idx.push(n + tt[0], n + tt[1], n + tt[2]); }); n += Q.length;
            });
            if (!idx.length) return;
            var m = mat("sub", corDe(s.material));
            addMesh(new T3.Mesh(geo(pos, idx), m), s.id, "IFCGEOGRAPHICELEMENT", m);
            registrar(s.id, "IFCGEOGRAPHICELEMENT", "Sub-região " + txt(s.material) + " (" + s.id + ")", { area: s.areaSuperficie, areaProjecao: s.areaProjetada, contagem: 1 });
          });
          tr.plataformas.forEach(function (p) {
            if (!arr(p.contorno).length) return;
            var P = p.contorno.map(function (q) { return [q.x, q.z]; }), S = p.topoHost != null ? T.superficieDe(st, p.topoHost) : null;
            var g = placa(P, p.cota); if (!g) return;
            var m = mat("plat"); addMesh(new T3.Mesh(g, m), p.id, "IFCGEOGRAPHICELEMENT", m);
            var rtp = tals[p.id];
            if (rtp) {
              /* talude: grama no aterro, solo exposto no corte (os materiais da sub-região e do terreno) */
              [["aterro", "sub", corDe("grama")], ["corte", "solo", undefined]].forEach(function (kv) {
                var pp = [], ii = [];
                rtp._sf.talude.forEach(function (x) { if (x.tipo !== kv[0]) return; var n0 = pp.length / 3; for (var w = 0; w < 9; w++) pp.push(x.tri[w]); ii.push(n0, n0 + 1, n0 + 2); });
                if (!ii.length) return;
                var mt = mat(kv[1], kv[2]); addMesh(new T3.Mesh(geo(pp, ii), mt), p.id, "IFCGEOGRAPHICELEMENT", mt);
              });
            } else if (S && S.ok) {
              /* as saias: CORTE (terreno acima da plataforma) e ATERRO (abaixo) na borda */
              var yT = function (q) { return T.cota(S, q[0], q[1]); };
              var gc = saia(P, function (q) { var y = yT(q); return y == null ? null : p.cota; }, function (q) { var y = yT(q); return y == null ? null : Math.max(p.cota, y); }, 0.5);
              var ga = saia(P, function (q) { var y = yT(q); return y == null ? null : Math.min(p.cota, y); }, function (q) { var y = yT(q); return y == null ? null : p.cota; }, 0.5);
              if (gc) { var mc = mat("corte"); addMesh(new T3.Mesh(gc, mc), p.id, "IFCGEOGRAPHICELEMENT", mc); }
              if (ga) { var ma = mat("aterro"); addMesh(new T3.Mesh(ga, ma), p.id, "IFCGEOGRAPHICELEMENT", ma); }
            }
            registrar(p.id, "IFCGEOGRAPHICELEMENT", "Plataforma " + n2(p.cota) + " (" + p.id + ")", { area: p.areaProjetada, areaProjecao: p.areaProjetada, comprimento: p.perimetro, volume: p.corte, corte: p.corte, aterro: p.aterro, contagem: 1 });
          });
          tr.divisas.forEach(function (dv) {
            if (!dv.ok) return;
            /* a linha fina e a etiqueta são desenhadas em aposRebuild (grupo à parte) */
            registrar(dv.id, "IFCBUILDINGELEMENTPROXY", "Linha de divisa " + n2(dv.area) + " m² (" + dv.id + ")", { area: dv.area, comprimento: dv.perimetro, contagem: 1 });
          });
          tr.componentes.forEach(function (c) {
            var TC = T.TIPOS_COMP[c.tipoComp] || T.TIPOS_COMP.arvore, H = Number(c.alturaEf) || TC.altura, ms = [];
            if (c.tipoComp === "arvore" || c.tipoComp === "arbusto") {
              var tronco = new T3.Mesh(new T3.CylinderGeometry(TC.raio * 0.08, TC.raio * 0.1, H * 0.45, 8), mat("comp", 0x6b4f2e)); tronco.position.set(c.x, c.y + H * 0.225, c.z); ms.push(tronco);
              var copa = new T3.Mesh(new T3.SphereGeometry(TC.raio, 12, 8), mat("comp", 0x4f8a3a)); copa.position.set(c.x, c.y + H - TC.raio, c.z); ms.push(copa);
            } else {
              var cx = new T3.Mesh(new T3.BoxGeometry(TC.raio * 2, H, c.tipoComp === "carro" ? TC.raio * 0.85 : TC.raio * (c.tipoComp === "banco" ? 0.5 : 2)), mat("comp", c.tipoComp === "carro" ? 0x3d5a80 : 0x7b8794));
              cx.position.set(c.x, c.y + H / 2, c.z); cx.rotation.y = Number(c.rotY) || 0; ms.push(cx);
            }
            ms.forEach(function (mm) { addMesh(mm, c.id, "IFCBUILDINGELEMENTPROXY", mm.material); });
            registrar(c.id, "IFCBUILDINGELEMENTPROXY", txt(c.rotulo) + " (" + c.id + ")", { contagem: 1 });
          });
        },
        /* depois do refazer: as CURVAS DE NÍVEL em linha (sobreposição) */
        aposRebuild: function (st) {
          limpar(grpD);
          /* ⚠ LIDA DO ESTADO, não de uma lista montada em desenhar(): o refazer só das instalações (js/bim.js, FLUIDEZ) chama aposRebuild SEM
             desenhar(), e a divisa e a área sumiam ao lançar um tubo (29/12/2026) */
          var t0 = st && st.terreno, T0 = M(), S0 = null;
          if (edit && edit.on && edit.sub === "p11-divisa" && self._arqui && self._arqui._repintar) { try { self._arqui._repintar(); } catch (eR) {} }   /* a área em Propriedades acompanha o desfazer */
          if (t0 && T0) arr(t0.divisas).filter(function (dv) { return dv.ok; }).forEach(function (dv) {
            for (var i = 0; i < t0.topos.length && !S0; i++) { var Si = T0.superficieDe(st, t0.topos[i].id); if (Si && Si.ok) S0 = Si; }
            var id = dv.id, P = dv.contorno.map(function (q) { return [q.x, q.z]; }), yb = function (q) { var y = S0 ? T0.cota(S0, q[0], q[1]) : null; return y == null ? 0 : y; };
            var g = linhaDivisa(P, yb); if (g) { var mD = new T3.Mesh(g, new T3.MeshBasicMaterial({ color: 0xc0392b, side: T3.DoubleSide })); mD.raycast = function () {}; mD.userData.linhaDivisa = id; grpD.add(mD); }
            grpD.add(contornoDivisa(P, yb));
            var c0 = T0.pontoDentro(P), et = etiquetaDivisa(rotuloTerreno(dv), c0[0], yb(c0) + 0.5, c0[1]); if (et) grpD.add(et);
          });
          limpar(grpC);
          if (global.InfBueiroUI) global.InfBueiroUI.desenhar3d(grpC, T3, st, mat);   /* INF-13: bueiro (tubo/célula, bocas, vala) */
          if (global.InfIlumUI) global.InfIlumUI.desenhar3d(grpC, T3, st, mat);   /* INF-11: postes, braços e luminárias */
          if (global.InfSinalUI) global.InfSinalUI.desenhar3d(grpC, T3, st, mat);   /* INF-12: marcas pintadas e placas */
          if (global.InfPonteUI) global.InfPonteUI.desenhar3d(grpC, T3, st, mat);   /* INF-14: a ponte inteira em 3D */
          if (global.InfContUI) global.InfContUI.desenhar3d(grpC, T3, st, mat);   /* INF-10: muro e perfil de projeto da contenção */
          if (global.InfCercaUI) global.InfCercaUI.desenhar3d(grpC, T3, st, mat);   /* cerca: mourões em instancing e arame (também sem terreno) */
          if (global.InfEixoUI) global.InfEixoUI.desenhar3d(grpC, T3, st, mat);   /* INF-3: o eixo e o greide sobre o terreno */
          if (global.InfViaUI) global.InfViaUI.desenhar3d(grpC, T3, st, mat);   /* INF-4: corredor, esquinas e famílias da via */
          var tr = st && st.terreno, T = M(); if (!tr || !T) return;
          /* crista e pé do talude: linhas (sobreposição, fora do modelo) */
          tr.plataformas.forEach(function (p) {
            var rt = p.ok && p.talude && p.talude.ativo === true ? T.taludeDe(st, p.id) : null; if (!rt || !rt._m) return;
            var cr = [], pe = [], P0 = rt._m.P, F = rt._m.feitos, i;
            for (i = 0; i < P0.length; i++) { var a = P0[i], b = P0[(i + 1) % P0.length]; cr.push(a[0], rt._m.h + 0.03, a[1], b[0], rt._m.h + 0.03, b[1]); }
            for (i = 0; i < F.length; i++) { var q0 = F[i].pts[F[i].pts.length - 1], q1 = F[(i + 1) % F.length].pts[F[(i + 1) % F.length].pts.length - 1]; if (Math.abs(q0[0] - q1[0]) + Math.abs(q0[1] - q1[1]) < 1e-9) continue; pe.push(q0[0], q0[2] + 0.03, q0[1], q1[0], q1[2] + 0.03, q1[1]); }
            [[cr, "crista"], [pe, "pe"]].forEach(function (x) {
              if (!x[0].length) return;
              var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(x[0], 3));
              grpC.add(semRaio(new T3.LineSegments(g, mat(x[1]))));
            });
          });
          tr.topos.forEach(function (t) {
            var S = T.superficieDe(st, t.id); if (!S || !S.ok) return;
            var pm = [], pi = [];
            T.curvas(S, t.passoCurvas).forEach(function (c) {
              var P = c.pts, n = P.length, m = c.fechada ? n : n - 1, alvo = c.mestra ? pm : pi;
              for (var i = 0; i < m; i++) { var a = P[i], b = P[(i + 1) % n]; alvo.push(a[0], c.y + 0.02, a[1], b[0], c.y + 0.02, b[1]); }
            });
            [[pm, "mestra"], [pi, "curva"]].forEach(function (x) {
              if (!x[0].length) return;
              var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(x[0], 3));
              grpC.add(semRaio(new T3.LineSegments(g, mat(x[1]))));
            });
          });
        },
        dica: function (sub) {
          if (!SUBS[sub]) return "";
          var H = {
            "p11-topo": "Topossólido: clique os pontos (cota " + n2(cfg.cota) + " m — muda em Propriedades); Enter cria (3 pontos ou mais). Esc cancela.",
            "p11-plataforma": "Plataforma: clique os cantos; feche no 1º ponto ou Enter. Cota = nível + " + n2(cfg.desloc) + " m.",
            "p11-subregiao": "Sub-região (" + cfg.material + "): clique os cantos sobre o terreno; feche no 1º ponto ou Enter.",
            "p11-divisa": "Linha de divisa: clique os vértices do lote; feche no 1º ponto ou Enter.",
            "p11-cerca": "Cerca: clique os pontos (mourão a cada " + n2(global.InfCercaUI ? global.InfCercaUI.cfg().espacamento : 3) + " m, esticador nos vértices e nas pontas); Enter cria a cerca aberta, o 1º ponto fecha o anel. Esc cancela.",
            "p11-rotular": "Rotular curvas: clique as duas pontas da linha; cada curva que ela cruzar ganha a cota.",
            "p11-eixo": "Eixo: clique os PIs (raio " + n2(global.InfEixoUI ? global.InfEixoUI.cfg.r : 0) + " m, Ls " + n2(global.InfEixoUI ? global.InfEixoUI.cfg.ls : 0) + " m em Propriedades); Enter cria (2 PIs ou mais). Esc cancela.",
            "p11-comp": "Componente de terreno (" + M().TIPOS_COMP[cfg.comp].rotulo + "): clique onde pousar."
          };
          return H[sub] || "";
        },
        aoSub: function (sub) { if (!self._col || self._col.sub !== sub) self._limparCol(); },
        clique: function (sub, e, hit, p) {
          if (!SUBS[sub]) return false;
          /* o ponto NO TERRENO (o raio que bateu na malha); sem ele, o do plano de trabalho */
          var q = hit && hit.point ? hit.point : p;
          if (!q) return true;
          return self._clique(sub, e, q);
        },
        fechar: function () { return self._fechar(); }
      };
      this._grpP = grpP; this._mat = mat; this._T3 = T3;
      /* Enter fecha; Esc cancela (captura: a casca usa o Enter para repetir comando) */
      if (global.addEventListener && !this._teclas) {
        this._teclas = true;
        global.addEventListener("keydown", function (ev) {
          var a = self._api, ed = a && a.edit; if (!ed || !ed.on || !SUBS[ed.sub]) return;
          var t = ev.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable) return;
          if (ev.key === "Enter" && self._col && self._col.pts.length) { if (self._fechar()) { ev.preventDefault(); ev.stopPropagation(); } }
          else if (ev.key === "Escape" && self._col && self._col.pts.length) { self._limparCol(); }
        }, true);
      }
      return api3;
    },

    /* ------------------------------------------------ coleta de cliques */
    _col: null,
    _limparCol: function () {
      this._col = null;
      if (this._grpP) this._grpP.children.slice().forEach(function (o) { this._grpP.remove(o); if (o.geometry) o.geometry.dispose(); }, this);
    },
    _desenharCol: function () {
      var g = this._grpP, T3 = this._T3, c = this._col; if (!g || !T3) return;
      g.children.slice().forEach(function (o) { g.remove(o); if (o.geometry) o.geometry.dispose(); });
      if (!c || !c.pts.length) return;
      var self = this;
      c.pts.forEach(function (q) { var s = new T3.Mesh(new T3.SphereGeometry(0.12, 8, 6), self._mat("ponto")); s.position.set(q.x, q.y, q.z); s.raycast = function () {}; s.renderOrder = 998; g.add(s); });
      if (c.pts.length > 1) {
        var pos = []; c.pts.forEach(function (q) { pos.push(q.x, q.y + 0.01, q.z); });
        if (CONTORNO[c.sub] && c.pts.length > 2) pos.push(c.pts[0].x, c.pts[0].y + 0.01, c.pts[0].z);
        var ge = new T3.BufferGeometry(); ge.setAttribute("position", new T3.Float32BufferAttribute(pos, 3));
        var ln = new T3.Line(ge, this._mat("previa")); ln.raycast = function () {}; ln.renderOrder = 999; g.add(ln);
      }
    },
    _hint: function (t) { var a = this._api; if (a && a.hint) a.hint(t); },
    _yTerreno: function (x, z) {
      var st = estado(), T = M(); if (!st || !st.terreno) return null;
      for (var i = 0; i < st.terreno.topos.length; i++) { var S = T.superficieDe(st, st.terreno.topos[i].id); var y = S && S.ok ? T.cota(S, x, z) : null; if (y != null) return { y: y, topo: st.terreno.topos[i].id }; }
      return null;
    },
    _clique: function (sub, e, p) {
      var a = this._api, T = M();
      if (sub === "p11-comp") {
        var o = T.op("compTerreno", this._novoId(), { tipoComp: cfg.comp, x: p.x, z: p.z, altura: cfg.alturaComp != null ? cfg.alturaComp : undefined });
        if (o) { this._enviar(o); this._hint(T.TIPOS_COMP[cfg.comp].rotulo + " colocado. Clique para outro, ou Esc."); if (a && a.fechou) a.fechou(); }
        return true;
      }
      if (!this._col || this._col.sub !== sub) this._col = { sub: sub, pts: [] };
      var c = this._col, yt = this._yTerreno(p.x, p.z), y = sub === "p11-topo" ? cfg.cota : (yt ? yt.y : (a && a.edit ? Number(a.edit.base) || 0 : 0));
      /* contorno: o clique perto do 1º ponto (12 px) fecha */
      if ((CONTORNO[sub] || sub === "p11-cerca") && c.pts.length >= 3 && e && isFinite(e.clientX) && a && a.S && a.S._telaDe) {
        var t0 = a.S._telaDe(c.pts[0].x, c.pts[0].y, c.pts[0].z);
        if (t0 && Math.abs(t0.x - e.clientX) <= 12 && Math.abs(t0.y - e.clientY) <= 12) { if (sub === "p11-cerca") c.fechada = true; this._fechar(); return true; }
      }
      c.pts.push({ x: Math.round(p.x * 1e4) / 1e4, z: Math.round(p.z * 1e4) / 1e4, y: y });
      if (sub === "p11-rotular" && c.pts.length === 2) { this._fechar(); return true; }
      if (sub === "p11-eixo") { this._desenharCol(); this._hint(c.pts.length + " PI(s). Clique o próximo ou Enter para criar o eixo."); return true; }
      this._desenharCol();
      if (sub === "p11-topo") this._hint(c.pts.length + " ponto(s). Clique o próximo (cota " + n2(cfg.cota) + " m) ou Enter para criar o terreno.");
      else if (sub === "p11-rotular") this._hint("Agora a outra ponta da linha.");
      else this._hint(c.pts.length + " ponto(s). Feche no 1º ponto ou Enter.");
      return true;
    },
    /* Enter: vira a op da ferramenta */
    _fechar: function () {
      var c = this._col, T = M(), a = this._api; if (!c || !T) return false;
      var pts = c.pts, o = null, msg = "";
      var nv = this._arqui && this._arqui.nivelAtivo ? this._arqui.nivelAtivo() : null;
      if (c.sub === "p11-topo") {
        if (pts.length < 3) { this._hint("O terreno precisa de 3 pontos ou mais."); return false; }
        var S = T.superficie(pts); if (!S.ok) { this._hint(S.motivo); return false; }
        o = T.op("topossolido", this._novoId(), { pontos: pts, origem: "pontos", espessura: cfg.espessura, passoCurvas: cfg.passo });
        msg = "Topossólido: " + pts.length + " pontos, " + n2(S.areaProjetada) + " m² projetados.";
      } else if (c.sub === "p11-eixo") {
        if (pts.length < 2) { this._hint("O eixo precisa de 2 PIs ou mais."); return false; }
        var ye = this._yTerreno(pts[0].x, pts[0].z), EU = global.InfEixoUI, ce = EU ? EU.cfg : { r: 0, ls: 0 };
        o = EU ? EU.opDeCliques(pts, ce.r, ce.ls, EU.novoId(), "Eixo " + (EU.lista().length + 1), ye ? ye.topo : undefined) : null;
        if (o && global.InfEixo) { var Ae = global.InfEixo.calcular(o); msg = Ae.ok ? "Eixo criado: " + n2(Ae.comprimento, 1) + " m, " + Ae.curvas.length + " curva(s). Painel Eixo e curvas para ajustar." : "Eixo com problema: " + (Ae.motivo || arr(Ae.avisos).join(" ")); }
      } else if (c.sub === "p11-cerca") {
        if (pts.length < 2 || !global.InfCercaUI) { this._hint("A cerca precisa de 2 pontos ou mais."); return false; }
        o = global.InfCercaUI.opDeCliques(pts, c.fechada === true && pts.length >= 3);
        if (o) { msg = "Cerca criada: " + (o.fechada ? "anel fechado" : "aberta") + ", " + pts.length + " ponto(s). Edite na janela Cercas."; if (global.InfCercaUI) global.InfCercaUI._id = o.id; }
      } else if (c.sub === "p11-rotular") {
        if (pts.length < 2) return false;
        var yt = this._yTerreno(pts[0].x, pts[0].z);
        o = T.op("rotuloCurvas", this._novoId(), { a: pts[0], b: pts[1], topoId: yt ? yt.topo : undefined });
        msg = "Curvas rotuladas ao longo da linha.";
      } else if (CONTORNO[c.sub]) {
        if (pts.length < 3) { this._hint("Clique 3 cantos ou mais."); return false; }
        var v = T.validarContorno(pts); if (!v.ok) { this._hint(v.motivo); return false; }
        if (c.sub === "p11-plataforma") {
          o = T.op("plataforma", this._novoId(), { contorno: pts, deslocNivel: cfg.desloc, nivelId: nv && nv.id != null ? String(nv.id) : undefined, base: nv ? Number(nv.elevacao) || 0 : 0,
                                         /* TERRAPLENAGEM etapa 1: nasce com talude ativo — valor inicial usual de projeto, confirmar com a geotecnia */
                                         talude: { ativo: true, corteH: 1.0, aterroH: 1.5 } });
          msg = "Plataforma criada: " + n2(v.area) + " m² na cota " + n2((nv ? Number(nv.elevacao) || 0 : 0) + cfg.desloc) + " m.";
        } else if (c.sub === "p11-subregiao") { o = T.op("subregiao", this._novoId(), { contorno: pts, material: cfg.material }); msg = "Sub-região de " + cfg.material + ": " + n2(v.area) + " m² projetados."; }
        else {
          var df = T.defeitoContorno(v.pts);
          if (df) { this._hint(df === "cruza" ? "O contorno do lote se cruza: a área sairia errada. Esc e desenhe de novo, sem passar por cima de outro lado." : "Um lado do lote vai e volta na mesma linha: o perímetro sairia errado. Esc e desenhe de novo."); return false; }
          o = T.op("divisa", this._novoId(), { contorno: pts }); msg = rotuloTerreno(v) + ". O valor fica escrito no meio do lote."; }
      }
      if (!o) { this._hint("Não deu para criar: confira os pontos."); return false; }
      this._limparCol();
      this._enviar(o);
      var st = estado();
      if (o.op === "plataforma" && st && st.terreno) {
        var pl = st.terreno.plataformas.filter(function (x) { return x.id === o.id; })[0];
        if (pl) msg += pl.ok ? " Corte " + n2(pl.corte, 2) + " m³, aterro " + n2(pl.aterro, 2) + " m³." : " " + arr(pl.avisos).join(" ");
      }
      this._hint(msg + " Clique para outro, ou Esc.");
      if (a && a.fechou) a.fechou();
      if (o.op === "infEixo" && global.InfEixoUI) { global.InfEixoUI._id = o.id; global.InfEixoUI.abrirPainel("eixo", o.id); }
      return true;
    }
  };

  global.BimTerrenoUI = BimTerrenoUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimTerrenoUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
