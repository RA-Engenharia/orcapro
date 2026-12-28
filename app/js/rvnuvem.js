/* =====================================================================
 * rvnuvem.js — as regras do LINK da RA/RV (o projeto no celular de
 * qualquer pessoa). Motor puro: sem DOM, sem Store, sem THREE.
 *
 * O que ele decide:
 *   - o que vai junto com o modelo no link (marca da empresa, pontos de
 *     vista, cronograma 4D) — por LISTA BRANCA;
 *   - como o celular traduz as chaves das peças do computador;
 *   - a regra do apontamento de campo (espelho da do servidor) e como ele
 *     vira ponto de vista na obra;
 *   - os textos de "Meus links".
 *
 * ⚠ O QUE NUNCA SAI NO LINK — DINHEIRO. A Simulação 4D guarda, por
 *   atividade, `custo` (custo direto), `valor` (venda) e `peso` — que É o
 *   custo quando o orçamento tem custo, então a proporção entre etapas
 *   revelaria o orçamento. Nada disso é removido em lugar nenhum do app (a
 *   tela só esconde). O link vai para o cliente final, sem login: por isso
 *   aqui é LISTA BRANCA — campo novo na simulação não viaja até alguém
 *   decidir que pode. `test-rvnuvem.js` reprova se qualquer número de
 *   dinheiro aparecer no JSON do link.
 *
 * ⚠ AS CHAVES NÃO BATEM ENTRE OS APARELHOS. A chave durável da peça é
 *   `<modeloId>::<GlobalId>`, e o modeloId do computador leva a obra
 *   (`<obraId>/<arquivo>`, ou a vaga da federação), enquanto o celular, que
 *   não tem obra, monta `sem_obra/<arquivo>`. O GlobalId é o mesmo, e o
 *   hash do conteúdo (arquivoId/versaoId) também. O link leva o par
 *   {arquivoId, modeloId} de cada modelo, e o celular troca o prefixo.
 *   Sem isto, toda vista abria com todas as peças "não localizadas".
 * ===================================================================== */
(function (global) {
  "use strict";

  var SEP = "::";
  var VALIDADES = [
    { dias: 1, rotulo: "1 dia" },
    { dias: 3, rotulo: "3 dias" },
    { dias: 7, rotulo: "7 dias" },
    { dias: 30, rotulo: "30 dias" }
  ];
  var DIAS_PADRAO = 3;
  var MAX_VISTAS = 60;
  var MAX_LOGO = 30000;          // dataURL; a camisa do avatar já usa ≤ 20 KB
  var TIPOS_NOTA = [
    { id: "obs", rotulo: "Observação" },
    { id: "problema", rotulo: "Problema" },
    { id: "duvida", rotulo: "Dúvida" }
  ];

  /* PEDIDO DE REVISÃO: o que a pessoa do link quer mudar na peça, e em que pé está. ⚠ Espelho de server/vps/bim-rv.js */
  var ACOES_REVISAO = [
    { id: "mudar", rotulo: "Mudar de posição" },
    { id: "trocar", rotulo: "Trocar" },
    { id: "remover", rotulo: "Remover" },
    { id: "outra", rotulo: "Outra observação" }
  ];
  var SITUACOES_REVISAO = [
    { id: "pendente", rotulo: "Pendente" }, { id: "aceita", rotulo: "Aceita" }, { id: "recusada", rotulo: "Recusada" }, { id: "feita", rotulo: "Feita" }
  ];
  function rotuloDe(lista, id, padrao) { for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i].rotulo; return padrao; }
  function rotuloAcao(id) { return rotuloDe(ACOES_REVISAO, id, "Outra observação"); }
  function rotuloSituacao(id) { return rotuloDe(SITUACOES_REVISAO, id, "Pendente"); }
  function metros(v) { return Math.abs(v).toFixed(2).replace(".", ",") + " m"; }
  /* "0,60 m" (no chão) e "sobe 0,20 m": sem "esquerda/direita", que dependem de onde cada um olha */
  function textoDeslocamento(d) {
    if (!vec(d, 3)) return "";
    var h = Math.sqrt(d[0] * d[0] + d[2] * d[2]), r = [];
    if (h >= 0.005) r.push(metros(h) + " no chão");
    if (Math.abs(d[1]) >= 0.005) r.push((d[1] > 0 ? "sobe " : "desce ") + metros(d[1]));
    return r.join(" e ");
  }
  /* a frase do pedido quando a pessoa não escreveu nada */
  function textoRevisao(rev) {
    if (!rev) return "";
    var d = rev.acao === "mudar" ? textoDeslocamento(rev.desloc) : "";
    return rotuloAcao(rev.acao) + (d ? ": " + d : "");
  }

  function txt(v, max) { var s = String(v == null ? "" : v).replace(/\s+/g, " ").trim(); return max ? s.slice(0, max) : s; }
  function num(v) { return typeof v === "number" && isFinite(v); }
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function vec(a, n) {
    if (!a || a.length !== n) return null;
    for (var i = 0; i < n; i++) if (!num(a[i])) return null;
    return a.slice(0, n);
  }
  function pega(o, campos) {
    var r = {};
    if (!o) return r;
    for (var i = 0; i < campos.length; i++) if (o[campos[i]] !== undefined) r[campos[i]] = copia(o[campos[i]]);
    return r;
  }

  /* ---------------- marca ---------------- */
  function marca(empresa, obra, logo) {
    var l = String(logo || "");
    return {
      empresa: txt(empresa, 80),
      obra: txt(obra, 120),
      /* só imagem de verdade e pequena: o manifesto inteiro vai ao celular
         antes do modelo, e um logo de 2 MB atrasaria a primeira tela */
      logo: /^data:image\/(png|jpeg|webp);base64,/.test(l) && l.length <= MAX_LOGO ? l : ""
    };
  }

  /* ---------------- pontos de vista ---------------- */
  /* ⚠ sem comentarios, autor, marcacoes nem obraId: o comentário da vista é
     conversa interna da equipe, e o link vai para o cliente */
  var CAMPOS_VISTA = ["id", "nome", "completa", "camera", "cortes", "visibilidade", "aparencias", "modelos", "estilo", "medidas"];
  function vistasParaLink(vistas) {
    return (vistas || []).filter(function (v) {
      /* só as vistas que a equipe salvou: as que vieram do BCF e as de
         apontamento de campo são pendência de coordenação, não apresentação.
         ⚠ A DO PACOTE DA OBRA VAI (01/10/2026): "Arquivo da obra" traz as
         vistas de APRESENTAÇÃO preparadas para a obra (origem "pacote"), e o
         filtro antigo (`!v.origem`) barrava todas — o link e a placa saíam
         sem nenhuma, calados. A regra é pelo que a origem É, não por ter uma. */
      return v && v.camera && v.origem !== "bcf" && v.origem !== "campo";
    }).slice(0, MAX_VISTAS).map(function (v) {
      var r = pega(v, CAMPOS_VISTA);
      r.nome = txt(v.nome, 80) || "Vista";
      return r;
    });
  }

  /* ---------------- 4D ---------------- */
  var CAMPOS_ATV = ["id", "codigo", "n", "nome", "pai", "sub", "categoria", "corEtapa", "inicio", "termino", "marco", "critico", "estimado", "demolicao"];
  function cronoParaLink(sim, uidParaChave) {
    if (!sim || !sim.atividades || !sim.eixo) return null;
    var semChave = 0;
    var atividades = sim.atividades.map(function (a) {
      var r = pega(a, CAMPOS_ATV);
      r.base = a.base ? pega(a.base, ["inicio", "termino", "marco"]) : { inicio: a.inicio, termino: a.termino, marco: !!a.marco };
      r.real = a.real ? pega(a.real, ["ini", "fim", "pct"]) : null;
      r.peso = 0;           // ⚠ o peso É o custo quando há custo — ver o cabeçalho
      return r;
    });
    var elementos = [];
    (sim.elementos || []).forEach(function (el) {
      var ch = uidParaChave ? uidParaChave(el.id) : "";
      if (!ch) { semChave++; return; }
      elementos.push({ chave: ch, atv: el.atv == null ? null : el.atv, fase: el.fase || "" });
    });
    var E = sim.eixo;
    return {
      versao: 1,
      inicio: sim.inicio, fim: sim.fim, hoje: sim.hoje || "",
      temReal: !!sim.temReal, corte: sim.corte || null,
      dataInicioObra: sim.dataInicioObra || sim.inicio, dataFimObra: sim.dataFimObra || "",
      eixo: {
        dias: (E.dias || []).map(function (d) { return { data: d.data, util: !!d.util, feriado: d.feriado || null, c: d.c, dow: d.dow }; }),
        idx: copia(E.idx || {}), totalUteis: E.totalUteis || 0
      },
      atividades: atividades,
      porId: copia(sim.porId || {}),
      elementos: elementos,
      semChave: semChave
    };
  }
  /* o que o motor da Simulação 4D (BIM4DSim.estadoEm/cena) precisa, com as
     peças já no uid DESTE aparelho. pesoTotal 0 = sem % na tela: o % do
     computador é pesado pelo custo, e um % "por contagem" seria outro
     número com o mesmo nome. */
  function cronoNoCelular(crono, chaveParaUid) {
    if (!crono) return null;
    var sim = copia(crono), els = [], perdidas = 0;
    (crono.elementos || []).forEach(function (el) {
      var uid = chaveParaUid ? chaveParaUid(el.chave) : "";
      if (!uid) { perdidas++; return; }
      els.push({ id: uid, atv: el.atv, fase: el.fase });
    });
    sim.elementos = els;
    sim.pesoTotal = 0; sim.custoTotal = 0; sim.peso = "sem";
    sim.naoLocalizadas = perdidas;
    return sim;
  }

  /* ---------------- chaves ---------------- */
  function partes(ch) {
    var s = String(ch || ""), i = s.indexOf(SEP);
    if (i <= 0) return null;
    return { modeloId: s.slice(0, i), resto: s.slice(i + SEP.length) };
  }
  /* {modeloIdDoComputador: modeloIdDoCelular}, casando pelo hash do arquivo.
     ⚠ RESERVA PELO NOME DO ARQUIVO (01/10/2026): o servidor v5 tira os
     valores de custo/venda do .ifc, e o link criado por um app que ainda não
     limpa antes de enviar (≤ 1.2.108) chega com o hash do arquivo ORIGINAL —
     o do celular é o do arquivo limpo. O modeloId é "<obra>/<arquivo>" no
     computador e "sem_obra/<arquivo>" no celular: o que vem depois da barra
     casa. Só par ÚNICO dos dois lados — dois arquivos de mesmo nome ficam sem
     par (peça "não localizada" é melhor que peça trocada). */
  function nomeDoModelo(mid) { var s = String(mid || ""), i = s.indexOf("/"); return i > -1 ? s.slice(i + 1) : ""; }
  function mapaModelos(doLink, doCelular) {
    var porArq = {}, mapa = {}, usados = {}, porNome = {}, nomesLink = {};
    (doCelular || []).forEach(function (m) { if (m && m.arquivoId) porArq[m.arquivoId] = m.modeloId; });
    (doLink || []).forEach(function (m) {
      if (m && m.arquivoId && m.modeloId && porArq[m.arquivoId]) { mapa[m.modeloId] = porArq[m.arquivoId]; usados[porArq[m.arquivoId]] = 1; }
    });
    (doCelular || []).forEach(function (m) { var nm = m && !usados[m.modeloId] ? nomeDoModelo(m.modeloId) : ""; if (nm) porNome[nm] = porNome[nm] ? "*" : m.modeloId; });
    (doLink || []).forEach(function (m) { var nm = m && m.modeloId && !mapa[m.modeloId] ? nomeDoModelo(m.modeloId) : ""; if (nm) nomesLink[nm] = (nomesLink[nm] || 0) + 1; });
    (doLink || []).forEach(function (m) {
      if (!m || !m.modeloId || mapa[m.modeloId]) return;
      var nm = nomeDoModelo(m.modeloId), alvo = nm ? porNome[nm] : "";
      if (alvo && alvo !== "*" && nomesLink[nm] === 1) mapa[m.modeloId] = alvo;
    });
    return mapa;
  }
  function inverter(mapa) { var r = {}; Object.keys(mapa || {}).forEach(function (k) { r[mapa[k]] = k; }); return r; }
  function traduzir(ch, mapa) {
    var p = partes(ch);
    if (!p || !mapa || !Object.prototype.hasOwnProperty.call(mapa, p.modeloId)) return ch;
    return mapa[p.modeloId] + SEP + p.resto;
  }
  function traduzLista(l, mapa) { return (l || []).map(function (c) { return traduzir(c, mapa); }); }
  function traduzirDados(dados, doCelular) {
    var d = copia(dados) || {}, mapa = mapaModelos(d.modelos, doCelular);
    (d.vistas || []).forEach(function (v) {
      var vis = v.visibilidade;
      if (vis) {
        if (vis.ocultos) vis.ocultos = traduzLista(vis.ocultos, mapa);
        if (vis.isolados) vis.isolados = traduzLista(vis.isolados, mapa);
        if (vis.raioXAlvo) vis.raioXAlvo = traduzLista(vis.raioXAlvo, mapa);
      }
      (v.aparencias || []).forEach(function (a) { a.chave = traduzir(a.chave, mapa); });
      (v.modelos || []).forEach(function (m) { if (mapa[m.modeloId]) m.modeloId = mapa[m.modeloId]; });
    });
    if (d.crono) (d.crono.elementos || []).forEach(function (el) { el.chave = traduzir(el.chave, mapa); });
    var semPar = (d.modelos || []).filter(function (m) { return !mapa[m.modeloId]; }).map(function (m) { return m.modeloId; });
    return { dados: d, mapa: mapa, semPar: semPar };
  }

  /* ---------------- apontamento de campo ---------------- */
  /* ⚠ ESPELHO da regra do servidor (validarNota em server/vps/bim-rv.js):
     o celular recusa ANTES de enviar, para a pessoa não perder o texto e a
     foto por um 400. Os números têm de ser os mesmos dos dois lados. */
  var MAX_FOTO = 700 * 1024;
  function validarNota(n) {
    n = n || {};
    if (txt(n.texto).length < 2) return "Escreva o apontamento (pelo menos 2 letras).";
    if (txt(n.texto).length > 1000) return "O texto passa de 1000 letras.";
    if (txt(n.autor).length < 2) return "Diga seu nome.";
    if (!vec(n.ponto, 3)) return "Toque num ponto do modelo.";
    if (n.tipo === "revisao") {
      var rv = n.revisao;
      if (!rv || !rotuloDe(ACOES_REVISAO, rv.acao, "")) return "Escolha o que fazer com a peça.";
      if (rv.acao === "mudar" && !(vec(rv.desloc, 3) && Math.abs(rv.desloc[0]) + Math.abs(rv.desloc[1]) + Math.abs(rv.desloc[2]) >= 0.005)) return "Toque no lugar novo da peça.";
    }
    if (n.foto) {
      var m = /^data:image\/(jpeg|png);base64,([A-Za-z0-9+/=]+)$/.exec(String(n.foto));
      if (!m) return "Foto em formato inválido (use JPEG ou PNG).";
      if (Math.floor(m[2].length * 3 / 4) > MAX_FOTO) return "Foto grande demais (máx " + Math.round(MAX_FOTO / 1024) + " KB).";
    }
    return null;
  }
  function rotuloTipo(id) {
    if (id === "revisao") return "Pedido de revisão";
    for (var i = 0; i < TIPOS_NOTA.length; i++) if (TIPOS_NOTA[i].id === id) return TIPOS_NOTA[i].rotulo;
    return "Observação";
  }
  /* a câmera que olha para o ponto: um pouco acima e ao lado, a ~5 m */
  function cameraPara(p) {
    return { pos: [p[0] + 3.5, p[1] + 2.5, p[2] + 3.5], alvo: [p[0], p[1], p[2]], up: [0, 1, 0], fov: 50, orto: false };
  }
  /* o apontamento vira PONTO DE VISTA da obra (bim_vistas, origem "campo"),
     no mesmo molde que a importação de BCF já usa: aparece na lista de
     pontos de vista, com o comentário aberto, e o clique leva a câmera ao
     ponto. `origemId` torna a importação idempotente. */
  function notaParaVista(nota, ctx) {
    ctx = ctx || {};
    var p = vec(nota.ponto, 3) || [0, 0, 0];
    var quando = num(nota.criado) ? new Date(nota.criado).toISOString() : "";
    var rev = nota.tipo === "revisao" && nota.revisao ? { acao: txt(nota.revisao.acao, 10), desloc: vec(nota.revisao.desloc, 3), situacao: nota.situacao || "pendente" } : null;
    var rec = {
      obraId: ctx.obraId || "",
      nome: rotuloTipo(nota.tipo) + ": " + txt(nota.texto, 60),
      origem: "campo",
      origemId: String(ctx.token || "") + ":" + String(nota.id || ""),
      completa: false,
      camera: cameraPara(p),
      comentarios: [{ autor: txt(nota.autor, 60), em: quando, texto: txt(nota.texto, 1000), status: "aberto" }],
      campo: {
        tipo: nota.tipo || "obs", autor: txt(nota.autor, 60), criado: nota.criado || 0,
        elemento: txt(nota.elemento, 200), chave: txt(nota.chave, 200), ponto: p,
        token: String(ctx.token || ""), notaId: String(nota.id || ""), temFoto: !!nota.foto, link: txt(ctx.nomeLink, 120)
      }
    };
    if (rev) {
      rec.campo.revisao = rev;
      rec.nome = "Revisão: " + rotuloAcao(rev.acao) + (nota.elemento ? " · " + txt(nota.elemento, 50) : "");
    }
    return rec;
  }
  /* as que ainda não entraram na obra */
  function notasNovas(notas, vistasDaObra, token) {
    var ja = {};
    (vistasDaObra || []).forEach(function (v) { if (v && v.origemId) ja[v.origemId] = 1; });
    return (notas || []).filter(function (n) { return n && n.id && !ja[String(token) + ":" + n.id]; });
  }

  /* ---------------- Meus links ---------------- */
  function doisDig(n) { return (n < 10 ? "0" : "") + n; }
  function dataHora(ms) { var d = new Date(ms); return doisDig(d.getDate()) + "/" + doisDig(d.getMonth() + 1) + " às " + doisDig(d.getHours()) + ":" + doisDig(d.getMinutes()); }
  function tempoRelativo(ms, agora) {
    var s = Math.max(0, Math.round(((agora || Date.now()) - ms) / 1000));
    if (s < 60) return "agora há pouco";
    if (s < 3600) return "há " + Math.round(s / 60) + " min";
    if (s < 86400) return "há " + Math.round(s / 3600) + " h";
    var d = Math.round(s / 86400);
    return "há " + d + (d === 1 ? " dia" : " dias");
  }
  function resumoLink(l, agora) {
    agora = agora || Date.now();
    var falta = (l.expira || 0) - agora, validade;
    if (falta <= 0) validade = "vencido";
    else if (falta < 86400000) validade = "vence hoje às " + dataHora(l.expira).split(" às ")[1];
    else { var d = Math.ceil(falta / 86400000); validade = "vence em " + d + (d === 1 ? " dia" : " dias") + " (" + dataHora(l.expira) + ")"; }
    var ab = l.aberturas || 0;
    return {
      titulo: txt(l.nome, 120) || "Projeto",
      validade: validade,
      aberturas: ab ? "aberto " + ab + (ab === 1 ? " vez" : " vezes") + " · última " + tempoRelativo(l.ultimaAbertura, agora) : "ainda não foi aberto",
      notas: l.notas ? l.notas + (l.notas === 1 ? " apontamento" : " apontamentos") : "",
      /* `=== false`, não `!`: servidor anterior ao v4 nem manda o campo, e aí
         não dá para afirmar nada */
      semApontar: l.aceitaNotas === false ? "Não recebe apontamentos (link criado antes da versão que os traz para a obra). Gere um link novo para receber." : "",
      vencendo: falta > 0 && falta < 86400000
    };
  }

  /* ---------------- DINHEIRO FORA DO IFC ----------------
     O .ifc ia CRU para o link, com custo e venda por peça (pset RA_5D_*,
     parâmetro "Custo"): quem tinha o link baixava o arquivo e lia o orçamento.
     A propriedade FICA e perde o VALOR — ('RA_5D_Preco_Venda',$,$,$) — e o
     arquivo continua abrindo. Por nome (custo, preço, venda, valor, BDI…) e
     por tipo (IFCMONETARYMEASURE); IfcCostValue perde o AppliedValue.
     ⚠ O COMPUTADOR LIMPA ANTES DE ENVIAR, E O SERVIDOR LIMPA DE NOVO. O
       celular casa as peças pelo hash do arquivo (BimId.versaoId): se só o
       servidor mudasse os bytes, o hash do celular não bateria com o que o
       computador mandou e toda vista abriria com as peças "não localizadas".
       Limpo antes, o computador manda o hash do arquivo LIMPO, e o servidor,
       ao limpar de novo, não acha nada (é idempotente) e não muda um byte.
     ⚠ ESTA FUNÇÃO É IDÊNTICA à de server/vps/bim-rv.js — o test-rvnuvem
       compara o texto das duas e roda as duas no mesmo arquivo. Mudou uma,
       copie para a outra. Trabalha nos BYTES (Uint8Array/Buffer): um IFC de
       80 MB não vira string inteira; só as instâncias candidatas são lidas. */
  function limparDinheiroIfc(bytes) {
    var RX_NOME = /(custo|\bcost|pre[cç]o|price|venda|valor|r\$|bdi|desembolso|_5d_|^5d_)/i;
    var RX_ENT = /^(\s*#\d+\s*=\s*)(IFCPROPERTY(?:SINGLE|BOUNDED|ENUMERATED|LIST|TABLE)VALUE|IFCCOSTVALUE|IFCAPPLIEDVALUE)(\s*\()([\s\S]*)\)\s*$/i;
    var n = bytes ? bytes.length : 0;
    function latin1(a, b) { var s = "", P = 8192; for (var k = a; k < b; k += P) s += String.fromCharCode.apply(null, bytes.subarray(k, Math.min(b, k + P))); return s; }
    function decodificar(s) {
      return String(s).replace(/\\X2\\([0-9A-F]+)\\X0\\/gi, function (m, h) { var r = ""; for (var i = 0; i + 4 <= h.length; i += 4) r += String.fromCharCode(parseInt(h.substr(i, 4), 16)); return r; })
        .replace(/\\X\\([0-9A-F]{2})/gi, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
        .replace(/\\S\\(.)/g, function (m, c) { return String.fromCharCode(c.charCodeAt(0) + 128); })
        .replace(/''/g, "'");
    }
    function argumentos(s) {
      var out = [], prof = 0, emStr = false, ini = 0;
      for (var i = 0; i < s.length; i++) {
        var c = s.charCodeAt(i);
        if (c === 39) { if (emStr && s.charCodeAt(i + 1) === 39) { i++; continue; } emStr = !emStr; continue; }
        if (emStr) continue;
        if (c === 40) prof++; else if (c === 41) prof--;
        else if (c === 44 && prof === 0) { out.push(s.slice(ini, i)); ini = i + 1; }
      }
      out.push(s.slice(ini));
      return out;
    }
    /* cabeça da instância nos bytes: "#123=" seguido de IFCP / IFCC / IFCA (sem criar string) */
    function cabecaDin(a, b) {
      var k = a, lim = Math.min(b, a + 48);
      while (k < lim && (bytes[k] === 32 || bytes[k] === 10 || bytes[k] === 13 || bytes[k] === 9)) k++;
      if (bytes[k] !== 35) return false;
      k++;
      while (k < lim && bytes[k] >= 48 && bytes[k] <= 57) k++;
      while (k < lim && (bytes[k] === 32 || bytes[k] === 9)) k++;
      if (bytes[k] !== 61) return false;
      k++;
      while (k < lim && (bytes[k] === 32 || bytes[k] === 9 || bytes[k] === 10 || bytes[k] === 13)) k++;
      if (k + 4 > b) return false;
      var c3 = bytes[k + 3] & 0xDF;
      return (bytes[k] & 0xDF) === 73 && (bytes[k + 1] & 0xDF) === 70 && (bytes[k + 2] & 0xDF) === 67 && (c3 === 80 || c3 === 67 || c3 === 65);
    }
    function limparInstancia(st, nomes) {
      var m = RX_ENT.exec(st);
      if (!m) return null;
      var ent = m[2].toUpperCase(), a = argumentos(m[4]), mudou = false, k;
      var bruto = String(a[0] || "").replace(/^\s+|\s+$/g, ""), nome = /^'[\s\S]*'$/.test(bruto) ? decodificar(bruto.slice(1, -1)) : "";
      var LST = "(IFCLABEL(''))";
      if (ent === "IFCCOSTVALUE" || ent === "IFCAPPLIEDVALUE") {
        if (a.length > 2 && a[2].replace(/\s/g, "") !== "$") { a[2] = "$"; mudou = true; }
      } else {
        var din = RX_NOME.test(nome) || (ent === "IFCPROPERTYSINGLEVALUE" && /^\s*IFCMONETARYMEASURE\s*\(/i.test(a[2] || ""));
        if (!din) return null;
        /* SINGLE: o valor vira $ (a unidade fica); listas obrigatórias no IFC2x3 viram uma etiqueta vazia; BOUNDED: tudo depois da descrição */
        var mapa = { IFCPROPERTYSINGLEVALUE: { 2: "$" }, IFCPROPERTYENUMERATEDVALUE: { 2: LST }, IFCPROPERTYLISTVALUE: { 2: LST }, IFCPROPERTYTABLEVALUE: { 2: LST, 3: LST } }[ent];
        for (k = 2; k < a.length; k++) {
          var novo = mapa ? (mapa[k] || null) : "$";
          if (novo === null) continue;
          if (a[k].replace(/^\s+|\s+$/g, "") !== novo) { a[k] = novo; mudou = true; }
        }
      }
      if (!mudou) return null;
      if (nomes) nomes[nome || ent] = (nomes[nome || ent] || 0) + 1;
      return m[1] + m[2] + m[3] + a.join(",") + ")";
    }
    if (!/ISO-10303-21\s*;/.test(latin1(0, Math.min(n, 1024)))) return { erro: "nao-step" };
    var partes = [], ultimo = 0, ini = 0, emStr = false, limpos = 0, nomes = {}, tam = n;
    for (var i = 0; i < n; i++) {
      var c = bytes[i];
      if (c === 39) { if (emStr && bytes[i + 1] === 39) { i++; continue; } emStr = !emStr; continue; }
      if (c !== 59 || emStr) continue;
      if (i - ini > 20 && cabecaDin(ini, i)) {
        var novo = limparInstancia(latin1(ini, i), nomes);
        if (novo !== null) { partes.push({ de: ultimo, ate: ini, novo: novo }); ultimo = i; limpos++; tam += novo.length - (i - ini); }
      }
      ini = i + 1;
    }
    if (!limpos) return { bytes: bytes, limpos: 0, nomes: {} };
    var out = new Uint8Array(tam), p = 0;
    for (var t = 0; t < partes.length; t++) {
      out.set(bytes.subarray(partes[t].de, partes[t].ate), p); p += partes[t].ate - partes[t].de;
      for (var j = 0; j < partes[t].novo.length; j++) out[p++] = partes[t].novo.charCodeAt(j) & 255;
    }
    out.set(bytes.subarray(ultimo, n), p);
    return { bytes: out, limpos: limpos, nomes: nomes };
  } /* fim limparDinheiroIfc */

  /* ---------------- PLACA DA OBRA (QR permanente com senha) ----------------
     ⚠ ESPELHO das regras do servidor (validarVisitante, cnpjOk, foneE164 e as
     listas TIPOS_VIS/DEPTOS em server/vps/bim-rv.js): o celular recusa ANTES
     de enviar, e o test-rvnuvem confere que as listas são as mesmas. */
  var PLACA_DIAS = [30, 60, 90, 180, 365];
  var PLACA_DIAS_PADRAO = 90, PLACA_DIAS_MAX = 365, SENHA_MIN = 6, SENHA_MAX = 64;
  var TIPOS_VISITANTE = [
    { id: "equipe", rotulo: "Equipe da obra", dica: "construtora, empreiteira, projetista" },
    { id: "cliente", rotulo: "Cliente / proprietário", dica: "dono da obra ou empresa contratante" },
    { id: "fornecedor", rotulo: "Fornecedor / prestador", dica: "material, equipamento ou serviço" },
    { id: "visitante", rotulo: "Outro / visitante", dica: "" }
  ];
  var DEPARTAMENTOS = ["Engenharia / Projetos", "Obra / Canteiro", "Planejamento / Orçamento", "Compras / Suprimentos", "Financeiro / Administrativo",
    "Segurança do Trabalho / Qualidade", "Diretoria / Gestão", "Arquitetura / Design", "Outro"];
  /* CNPJ numérico ou alfanumérico (desde julho/2026): 12 posições 0-9A-Z + 2 dígitos */
  function cnpjOk(v) {
    var s = String(v || "").toUpperCase().replace(/[.\/\-\s]/g, "");
    if (!/^[0-9A-Z]{12}[0-9]{2}$/.test(s) || /^(.)\1{13}$/.test(s)) return "";
    function dv(base) {
      var pesos = base.length === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], t = 0;
      for (var i = 0; i < base.length; i++) t += (base.charCodeAt(i) - 48) * pesos[i];
      var r = t % 11; return r < 2 ? 0 : 11 - r;
    }
    var d1 = dv(s.slice(0, 12)), d2 = dv(s.slice(0, 12) + d1);
    return (String(d1) + String(d2)) === s.slice(12) ? s : "";
  }
  function foneE164(v) {
    var t = String(v || "").trim(), d = t.replace(/\D/g, "");
    if (/^\+/.test(t) && !/^\+?55/.test(t.replace(/\s/g, ""))) return d.length >= 8 && d.length <= 15 ? "+" + d : "";
    if ((d.length === 12 || d.length === 13) && d.slice(0, 2) === "55") d = d.slice(2);
    if (d.length !== 10 && d.length !== 11) return "";
    if (!/^[1-9][1-9]/.test(d)) return "";
    if (d.length === 11 && d.charAt(2) !== "9") return "";
    return "+55" + d;
  }
  /* devolve {erro, campo} ou {visitante} — o mesmo veredito do servidor */
  function validarVisitante(b) {
    b = b || {};
    var nome = String(b.nome == null ? "" : b.nome).replace(/\s+/g, " ").trim().slice(0, 80);
    if (nome.split(" ").filter(function (w) { return w.replace(/[^A-Za-zÀ-ÿ]/g, "").length >= 2; }).length < 2) return { erro: "Escreva o nome completo (nome e sobrenome).", campo: "nome" };
    var tel = foneE164(b.telefone);
    if (!tel) return { erro: "Telefone inválido — use DDD + número (ex.: 48 99999-9999).", campo: "telefone" };
    var tipos = TIPOS_VISITANTE.map(function (t) { return t.id; });
    if (tipos.indexOf(b.tipo) < 0) return { erro: "Diga quem você é nesta obra.", campo: "tipo" };
    var r = { nome: nome, telefone: tel, tipo: b.tipo, departamento: "", empresa: String(b.empresa == null ? "" : b.empresa).trim().slice(0, 80), cnpj: "", aceitaContato: b.aceitaContato === true };
    if (b.tipo === "equipe") { if (DEPARTAMENTOS.indexOf(b.departamento) < 0) return { erro: "Escolha o seu departamento.", campo: "departamento" }; r.departamento = b.departamento; }
    if (b.tipo === "cliente" && r.empresa.length < 2) return { erro: "Diga o nome da empresa (ou o seu, se for pessoa física).", campo: "empresa" };
    if (b.tipo === "fornecedor") { r.cnpj = cnpjOk(b.cnpj); if (!r.cnpj) return { erro: "CNPJ inválido — confira os 14 caracteres.", campo: "cnpj" }; }
    return { visitante: r };
  }
  function validarSenhaPlaca(s) {
    s = String(s == null ? "" : s);
    return s.length < SENHA_MIN || s.length > SENHA_MAX ? "A senha precisa ter de " + SENHA_MIN + " a " + SENHA_MAX + " caracteres." : null;
  }
  /* os textos da placa no computador (Meus links / tela da placa) */
  function resumoPlaca(p, agora) {
    agora = agora || Date.now();
    var falta = (p.expira || 0) - agora, d = Math.ceil(falta / 86400000);
    var estado = !p.temModelo ? "sem modelo" : !p.publicado ? "despublicada" : falta <= 0 ? "vencida" : "no ar";
    return {
      titulo: txt(p.nome, 120) || "Obra",
      estado: estado,
      validade: falta <= 0 ? "venceu em " + dataHora(p.expira) : "fica publicada até " + dataHora(p.expira) + " (" + d + (d === 1 ? " dia" : " dias") + ")",
      visitantes: p.visitantes ? p.visitantes + (p.visitantes === 1 ? " pessoa cadastrada" : " pessoas cadastradas") + (p.ultimoAcesso ? " · último acesso " + tempoRelativo(p.ultimoAcesso, agora) : "") : "ninguém entrou ainda",
      vencendo: falta > 0 && falta < 7 * 86400000
    };
  }

  /* hash curto e estável (FNV-1a, 2 × 32 bits) — chave do .glb no servidor:
     o mesmo recorte do modelo não sobe duas vezes */
  function hashCurto(s) {
    s = String(s);
    var h1 = 0x811c9dc5, h2 = 0x01000193 ^ s.length;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 ^= c; h1 = (h1 + ((h1 << 1) + (h1 << 4) + (h1 << 7) + (h1 << 8) + (h1 << 24))) >>> 0;
      h2 ^= c; h2 = (h2 + ((h2 << 1) + (h2 << 4) + (h2 << 7) + (h2 << 8) + (h2 << 24))) >>> 0;
    }
    function hx(n) { var x = n.toString(16); while (x.length < 8) x = "0" + x; return x; }
    return hx(h1) + hx(h2);
  }


  /* ---------------- QR DO AMBIENTE (15/11/2026) ----------------
   * As pranchas do hidro levam um QR por ambiente: <portal>?amb=<id>[,<id>] (js/hidpranchas.js linkAmbientes). O servidor repassa o
   * parâmetro para o # do visor (/rv/p/<placa>?amb=x -> /rvapp/#placa=<placa>&amb=x) e o visor ENQUADRA o(s) ambiente(s) pela CAIXA
   * dele(s): dados.ambientes = [{ id, nome, min:[x,y,z], max:[x,y,z] }] em metros, o mesmo mundo do modelo (o hid3d das vistas
   * "3D — <ambiente>" do computador). Sem a caixa do ambiente nos dados o visor diz isso e fica na visão geral: nunca inventa a caixa. */
  var AMB_ID = /^[A-Za-z0-9_.:-]{1,64}$/, MAX_AMB = 200, MAX_AMB_LINK = 20, ISO_AMB = [0.62, 0.48, 0.62];
  /* os ids pedidos no endereço (#...&amb=a,b ou ?amb=a,b): só id de forma segura, sem repetir */
  function ambienteDoLink(hash, search) {
    var fonte = String(hash || "") + "&" + String(search || ""), m = /[#&?]amb=([^&#]*)/.exec(fonte), ids = [], vistos = {};
    if (!m) return ids;
    var bruto = m[1]; try { bruto = decodeURIComponent(bruto); } catch (e) { /* fica como veio */ }
    bruto.split(",").forEach(function (x) { x = x.trim(); if (x && AMB_ID.test(x) && !vistos[x] && ids.length < MAX_AMB_LINK) { vistos[x] = 1; ids.push(x); } });
    return ids;
  }
  /* a lista que viaja: { id, nome, min, max } (ou { id, nome, x0, x1, z0, z1, y0, y1 } do gerador de pranchas); caixa inválida ou vazia fica de fora */
  function caixaValida(min, max) { return vec(min, 3) && vec(max, 3) && max[0] > min[0] && max[1] > min[1] && max[2] > min[2]; }
  function ambientesParaLink(lista) {
    var out = [], vistos = {};
    (lista || []).forEach(function (a) {
      if (!a || out.length >= MAX_AMB) return;
      var id = txt(a.id, 64), min = a.min, max = a.max;
      if (!min && num(a.x0) && num(a.x1) && num(a.z0) && num(a.z1) && num(a.y0) && num(a.y1)) { min = [a.x0, a.y0, a.z0]; max = [a.x1, a.y1, a.z1]; }
      if (!AMB_ID.test(id) || vistos[id] || !caixaValida(min, max)) return;
      vistos[id] = 1; out.push({ id: id, nome: txt(a.nome, 80) || id, min: min.slice(0, 3), max: max.slice(0, 3) });
    });
    return out;
  }
  /* os ambientes das vistas "3D — <ambiente>" salvas no computador (v.hid3d = { ambiente, nome, min, max }) */
  function ambientesDasVistas(vistas) {
    return ambientesParaLink((vistas || []).filter(function (v) { return v && v.hid3d && v.hid3d.ambiente != null; }).map(function (v) { return { id: v.hid3d.ambiente, nome: v.hid3d.nome || v.nome, min: v.hid3d.min, max: v.hid3d.max }; }));
  }
  /* os ids pedidos × os ambientes dos dados: a caixa que junta os achados e os que faltam */
  function resolverAmbientes(ids, dados) {
    var lista = (dados && dados.ambientes) || [], porId = {}, achados = [], faltam = [], min = null, max = null;
    lista.forEach(function (a) { if (a && a.id != null && caixaValida(a.min, a.max)) porId[String(a.id)] = a; });
    (ids || []).forEach(function (id) {
      var a = porId[id]; if (!a) { faltam.push(id); return; }
      achados.push(a);
      min = min ? [Math.min(min[0], a.min[0]), Math.min(min[1], a.min[1]), Math.min(min[2], a.min[2])] : a.min.slice();
      max = max ? [Math.max(max[0], a.max[0]), Math.max(max[1], a.max[1]), Math.max(max[2], a.max[2])] : a.max.slice();
    });
    return { achados: achados, faltam: faltam, min: min, max: max, nomes: achados.map(function (a) { return txt(a.nome, 80) || String(a.id); }) };
  }
  /* a câmera isométrica sobre a caixa (a que o visor usa se a caixa de corte do 3D não existir): { pos, alvo, up, fov } */
  function cameraAmbiente(min, max, iso, fov) {
    if (!caixaValida(min, max)) return null;
    var k = vec(iso, 3) || ISO_AMB, c = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2], d = Math.sqrt(Math.pow(max[0] - min[0], 2) + Math.pow(max[1] - min[1], 2) + Math.pow(max[2] - min[2], 2));
    return { pos: [c[0] + d * k[0], c[1] + d * k[1], c[2] + d * k[2]], alvo: c, up: [0, 1, 0], fov: num(fov) ? fov : 50 };
  }

  /* =====================================================================
   * A ETIQUETA DO EQUIPAMENTO (26/12/2026) — docs/gemeo-da-obra/PLANO-QR.md
   * O QR colado na bomba leva a /rv/p/<placa>?ativo=<id>; o servidor repassa o id ao # do visor. Aqui moram as regras puras:
   * o id que veio, o que a tela diz da ficha e ONDE a peça está. ⚠ Nunca abre a ficha nem aponta a peça de outro equipamento.
   * ===================================================================== */
  var PLACA_VERSAO_ETIQUETA = 6, MAX_FICHAS = 500;
  function ativoDoLink(hash) {
    var m = /[#&]ativo=([^&#]*)/.exec(String(hash || "")), v = m ? m[1] : "";
    try { v = decodeURIComponent(v); } catch (e) { /* fica como veio */ }
    return AMB_ID.test(v) ? v : "";
  }
  function enderecoEtiqueta(urlPlaca, id) { return AMB_ID.test(String(id || "")) && urlPlaca ? String(urlPlaca) + "?ativo=" + id : ""; }
  /* o código escrito embaixo do QR: a pessoa dita, e a busca das fichas acha */
  function codigoCurto(id) { return String(id || "").replace(/[^A-Za-z0-9]/g, "").slice(-6).toUpperCase(); }
  function dataBR(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; }
  /* { achou, titulo, local, aviso, linhas: [[rótulo, valor]] } — `hoje` em aaaa-mm-dd, do aparelho de quem lê */
  function fichaParaTela(f, hoje) {
    if (!f) return { achou: false, titulo: "Equipamento", local: "", aviso: "Esta ficha não está publicada. Fale com a construtora.", linhas: [] };
    var o = { achou: true, titulo: txt(f.nome, 160) || "Equipamento", local: "", aviso: "", linhas: [] };
    if (f.situacao === "substituido") { o.aviso = "Este equipamento foi substituído. Peça a etiqueta nova à construtora."; return o; }
    if (f.situacao === "retirado") { o.aviso = "Este equipamento foi retirado."; return o; }
    o.local = [f.pavimento, f.ambiente].map(function (x) { return txt(x, 120); }).filter(Boolean).join(", ");
    function ln(r, v) { if (v) o.linhas.push([r, v]); }
    ln("Marca e modelo", [txt(f.marca, 120), txt(f.modelo, 120)].filter(Boolean).join(" "));
    var ate = dataBR(f.garantiaAte);
    ln("Garantia", !ate ? "Não informada" : String(f.garantiaAte) < String(hoje || "") ? "Encerrada em " + ate : "Até " + ate);
    ln("Instalado em", dataBR(f.instaladoEm));
    if (Number(f.qtd) > 1) ln("Peças iguais", String(f.qtd));
    ln("Número de série", txt(f.serie, 120));
    return o;
  }
  /* ONDE ESTÁ: primeiro a identidade (a chave traduzida para o arquivo deste aparelho). A peça modelada no OrçaPRO troca de
     GlobalId ao virar IFC: aí vale a CAIXA que a etiqueta levou, e o que está DENTRO dela (5 mm de folga). Sem uma coisa
     nem outra, devolve null: a ficha abre e a tela diz que não achou o lugar. */
  function lugarDaFicha(f, mapa, elementos) {
    if (!f || f.situacao !== "ativo") return null;
    var quer = {}, achadas = [], F = 0.005, min = null, max = null;
    (f.chaves || []).forEach(function (c) { quer[traduzir(c, mapa)] = 1; });
    (elementos || []).forEach(function (e) { if (e && e.chave && e.aabb && Object.prototype.hasOwnProperty.call(quer, e.chave)) achadas.push(e); });
    var como = achadas.length ? "peca" : "", uma = (f.chaves || []).length <= 1;   /* várias peças: a caixa junta todas, e o que está entre elas não é o equipamento */
    if (!como && caixaValida(f.min, f.max)) {
      como = "caixa"; min = f.min.slice(); max = f.max.slice();
      (elementos || []).forEach(function (e) {
        if (!uma || !e || !e.chave || !e.aabb || !e.aabb.min) return;
        for (var i = 0; i < 3; i++) if (e.aabb.min[i] < f.min[i] - F || e.aabb.max[i] > f.max[i] + F) return;
        achadas.push(e);
      });
    } else achadas.forEach(function (e) {
      min = min ? min.map(function (v, i) { return Math.min(v, e.aabb.min[i]); }) : e.aabb.min.slice(0, 3);
      max = max ? max.map(function (v, i) { return Math.max(v, e.aabb.max[i]); }) : e.aabb.max.slice(0, 3);
    });
    return como && min ? { como: como, chaves: achadas.map(function (e) { return e.chave; }), min: min, max: max } : null;
  }
  /* a câmera da ficha: a peça no meio da parte de CIMA da tela (a ficha ocupa a de baixo), com 1 m de casa em volta.
     `aspecto` = largura/altura; `livre` = que fração da altura sobra para o 3D. */
  function cameraFicha(min, max, aspecto, livre) {
    if (!vec(min, 3) || !vec(max, 3)) return null;
    var k = ISO_AMB, n = Math.sqrt(k[0] * k[0] + k[1] * k[1] + k[2] * k[2]), dir = [k[0] / n, k[1] / n, k[2] / n], fov = 50, meia = Math.tan(fov * Math.PI / 360);
    var c = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2], lv = livre > 0.2 && livre <= 1 ? livre : 1;
    var raio = Math.sqrt(Math.pow(max[0] - min[0], 2) + Math.pow(max[1] - min[1], 2) + Math.pow(max[2] - min[2], 2)) / 2 + 1;
    var d = raio / (meia * Math.min(lv, num(aspecto) && aspecto > 0 ? aspecto : 1));
    /* "para cima" da tela, no mundo: o que sobra do eixo Y tirando a direção do olhar. Desce o alvo, sobe a peça. */
    var up = [-dir[1] * dir[0], 1 - dir[1] * dir[1], -dir[1] * dir[2]], nu = Math.sqrt(up[0] * up[0] + up[1] * up[1] + up[2] * up[2]), desce = d * meia * (1 - lv);
    var a = c.map(function (v, i) { return v - up[i] / nu * desce; });
    return { pos: a.map(function (v, i) { return v + dir[i] * d; }), alvo: a, up: [0, 1, 0], fov: fov };
  }
  /* o que mudou desde a última publicação: { novas, mudadas, sairam, total }. A caixa não conta: ela só existe com o modelo aberto. */
  function mudancasFichas(publicadas, atuais) {
    var antes = {}, r = { novas: 0, mudadas: 0, sairam: 0, total: 0 };
    function cara(f) { return JSON.stringify(["nome", "situacao", "categoria", "qtd", "pavimento", "ambiente", "marca", "modelo", "instaladoEm", "garantiaAte", "serie"].map(function (k) { return f.situacao !== "ativo" && k !== "nome" && k !== "situacao" ? "" : String(f[k] == null ? "" : f[k]); }).concat(f.situacao === "ativo" ? (f.chaves || []) : [])); }
    (publicadas || []).forEach(function (f) { antes[f.id] = cara(f); });
    (atuais || []).forEach(function (f) { if (!Object.prototype.hasOwnProperty.call(antes, f.id)) r.novas++; else if (antes[f.id] !== cara(f)) r.mudadas++; delete antes[f.id]; });
    r.sairam = Object.keys(antes).length; r.total = r.novas + r.mudadas + r.sairam;
    return r;
  }
  /* a folha A4 de recortar (o molde das etiquetas da metálica): { id, nome, local, url }. QR de 31 mm, lido a 30 cm da peça */
  function folhaEtiquetas(itens, o) {
    o = o || {}; itens = itens || [];
    function e(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    var css = "@page{size:A4;margin:8mm}*{box-sizing:border-box}body{font:12px Arial,sans-serif;color:#111;margin:0}.bar{padding:10px 14px;background:#eef2f7;font-size:14px}.bar button{padding:8px 14px;margin-right:10px;font-size:14px}" +
      ".folha{display:grid;grid-template-columns:repeat(2,1fr);gap:4mm;padding:4mm;max-width:210mm}.et{display:flex;gap:3mm;align-items:center;border:1px dashed #667;border-radius:2mm;padding:2mm;height:37mm;break-inside:avoid;overflow:hidden}" +
      ".qr{flex:0 0 31mm;height:31mm}.qr svg{width:31mm;height:31mm;display:block}.tx{flex:1;min-width:0;align-self:stretch;display:flex;flex-direction:column;justify-content:center}.nm{font-size:14px;font-weight:700;line-height:1.15;max-height:3.45em;overflow:hidden;overflow-wrap:anywhere}" +
      ".lo,.ob{font-size:10.5px;line-height:1.25;margin-top:1mm;max-height:2.5em;overflow:hidden}.ob{color:#444}.cd{font-size:10.5px;margin-top:1mm}.cd b{font-size:12px;letter-spacing:.6px}@media print{.bar{display:none}}";
    return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Etiquetas de equipamento: ' + e(o.obraNome) + "</title><style>" + css + "</style></head><body>" +
      '<div class="bar"><button onclick="window.print()">Imprimir ou salvar em PDF</button>' + itens.length + (itens.length === 1 ? " etiqueta" : " etiquetas") + ". Imprima em tamanho real (100%), em papel adesivo. Teste a leitura antes de colar.</div>" +
      '<div class="folha">' + itens.map(function (x) {
        return '<div class="et"><div class="qr">' + o.svg(x.url) + '</div><div class="tx"><div class="nm">' + e(x.nome) + "</div>" + (x.local ? '<div class="lo">' + e(x.local) + "</div>" : "") + '<div class="ob">' + e(o.obraNome) + '</div><div class="cd">Código <b>' + e(codigoCurto(x.id)) + "</b></div><div class=\"ob\">Aponte a câmera do celular</div></div></div>";
      }).join("") + "</div></body></html>";
  }
  /* sem o modelo aberto não há caixa para medir: vale a que já estava publicada, se a peça é a mesma */
  function juntarCaixas(atuais, publicadas) {
    var p = {}; (publicadas || []).forEach(function (f) { p[f.id] = f; });
    return (atuais || []).map(function (f) {
      var a = p[f.id]; if (f.min || !a || !a.min || JSON.stringify(a.chaves || []) !== JSON.stringify(f.chaves || [])) return f;
      var o = copia(f); o.min = a.min; o.max = a.max; return o;
    });
  }

  var RvNuvem = {
    PLACA_VERSAO_ETIQUETA: PLACA_VERSAO_ETIQUETA, MAX_FICHAS: MAX_FICHAS, ativoDoLink: ativoDoLink, enderecoEtiqueta: enderecoEtiqueta, codigoCurto: codigoCurto,
    fichaParaTela: fichaParaTela, lugarDaFicha: lugarDaFicha, cameraFicha: cameraFicha, mudancasFichas: mudancasFichas, juntarCaixas: juntarCaixas, folhaEtiquetas: folhaEtiquetas,
    VALIDADES: VALIDADES, DIAS_PADRAO: DIAS_PADRAO, TIPOS_NOTA: TIPOS_NOTA, MAX_FOTO: MAX_FOTO,
    marca: marca, vistasParaLink: vistasParaLink, cronoParaLink: cronoParaLink, cronoNoCelular: cronoNoCelular,
    mapaModelos: mapaModelos, inverter: inverter, traduzir: traduzir, traduzirDados: traduzirDados,
    ACOES_REVISAO: ACOES_REVISAO, SITUACOES_REVISAO: SITUACOES_REVISAO, rotuloAcao: rotuloAcao, rotuloSituacao: rotuloSituacao, textoDeslocamento: textoDeslocamento, textoRevisao: textoRevisao,
    validarNota: validarNota, rotuloTipo: rotuloTipo, cameraPara: cameraPara, notaParaVista: notaParaVista, notasNovas: notasNovas,
    resumoLink: resumoLink, tempoRelativo: tempoRelativo, hashCurto: hashCurto,
    PLACA_DIAS: PLACA_DIAS, PLACA_DIAS_PADRAO: PLACA_DIAS_PADRAO, PLACA_DIAS_MAX: PLACA_DIAS_MAX, SENHA_MIN: SENHA_MIN, SENHA_MAX: SENHA_MAX,
    TIPOS_VISITANTE: TIPOS_VISITANTE, DEPARTAMENTOS: DEPARTAMENTOS,
    cnpjOk: cnpjOk, foneE164: foneE164, validarVisitante: validarVisitante, validarSenhaPlaca: validarSenhaPlaca, resumoPlaca: resumoPlaca,
    limparDinheiroIfc: limparDinheiroIfc,
    ambienteDoLink: ambienteDoLink, ambientesParaLink: ambientesParaLink, ambientesDasVistas: ambientesDasVistas, resolverAmbientes: resolverAmbientes, cameraAmbiente: cameraAmbiente, ISO_AMB: ISO_AMB
  };
  global.RvNuvem = RvNuvem;
  if (typeof module !== "undefined" && module.exports) module.exports = RvNuvem;
})(typeof window !== "undefined" ? window : this);
