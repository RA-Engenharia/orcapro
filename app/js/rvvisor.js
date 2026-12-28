/* =====================================================================
 * rvvisor.js — o VISOR DO LINK da RA/RV no celular de qualquer pessoa.
 * Fiação fina: as regras moram em js/rvnuvem.js (link), js/bim4dsim.js
 * (4D) e js/bimusdz.js (RA nativa); aqui é tela e rede.
 *
 * Quem abre: App.iniciar → App._abrirRVCloud(token) → RvVisor.abrir(token).
 * O que tem:
 *   - cabeçalho com a MARCA da empresa e o nome da obra;
 *   - barra própria (Vistas · Camadas · 4D · Apontar · Medir · RA/RV · Mais)
 *     — a barra do computador não aparece (modo visitante do bim.js);
 *   - trena com o mesmo ímã do computador (lupa no dedo, eixo travado),
 *     desfazer e limpar — só na tela, nada sai do aparelho;
 *   - toque na peça mostra o que ela é (sem preço);
 *   - pontos de vista, disciplina/pavimento/corte, obra no tempo (4D);
 *   - apontamento de campo com foto — SEM SINAL ele fica guardado no
 *     aparelho e vai sozinho quando a internet volta (com o link aberto);
 *   - RA do iPhone (Quick Look) e do Android (app do Google);
 *   - abre SEM INTERNET depois da primeira vez (Cache API), até o link vencer.
 *
 * ⚠ O CELULAR NÃO TEM LOGIN NEM Store. Tudo o que ele sabe vem do link
 *   (/rv/t, /rv/d, /rv/f, /rv/notas) — e o que ele manda de volta é só o
 *   apontamento (/rv/nota) e o .glb do Android (/rv/glb).
 *
 * PLACA DA OBRA (01/10/2026) — App.iniciar → RvVisor.abrirPlaca(slug):
 *   o QR impresso na placa leva a /rvapp/#placa=<slug>. Antes do 3D vem a
 *   ENTRADA: senha + cadastro (nome completo, celular, quem é: equipe →
 *   departamento, cliente → empresa, fornecedor → CNPJ). O servidor devolve
 *   uma SESSÃO, que este aparelho guarda (orcapro:rv:placa:<slug>) e manda
 *   em TODO pedido do link (?s=) — sem ela o servidor responde 401.
 *   ⚠ o cache do aparelho guarda pelo caminho SEM a sessão: trocar de sessão
 *   (senha nova) não duplica o modelo guardado.
 *   O apontamento que espera sinal mora no cache orcapro-rv-fila-v1, deste aparelho só.
 * ===================================================================== */
(function (global) {
  "use strict";

  var CACHE = "orcapro-rv-v1";
  var TOPO = 60, BASE = 74, TRENA_H = 46;
  var st = null;

  function I(n, px) { return (global.Icones && global.Icones.get) ? global.Icones.get(n, px || 18) : ""; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function $(id) { return document.getElementById(id); }
  function RV() { return global.RvNuvem; }
  function B() { return global.BIM; }

  /* ---------------- na RA com âncora ----------------
     Só o que está na camada da RA aparece: o cartão da peça, o pedido de revisão e o recado vão para lá e voltam ao sair. */
  function emRA() { return !!(B() && B().naRA && B().naRA()); }
  var NA_RA = ["rvv-card", "rvv-folha", "rvv-recado"];
  function levarParaRA() {
    var c = emRA() && B().camadaRA ? B().camadaRA() : null; if (!c) return;
    NA_RA.forEach(function (id) { var el = $(id); if (el && el.parentNode !== c) { c.appendChild(el); el.style.pointerEvents = id === "rvv-recado" ? "none" : "auto"; } });
  }
  function voltarDaRA() {
    var raiz = $("rvfull"); if (!raiz) return;
    NA_RA.forEach(function (id) { var el = $(id); if (el && el.parentNode !== raiz) { raiz.appendChild(el); el.style.pointerEvents = ""; } });
  }

  /* ---------------- recado curto no topo ---------------- */
  var _recT = 0;
  function recado(t, erro) {
    var r = $("rvv-recado"); if (!r) return;
    r.textContent = t || ""; r.style.display = t ? "block" : "none";
    r.style.background = erro ? "rgba(153,27,27,.95)" : "rgba(15,39,64,.95)";
    clearTimeout(_recT); if (t) _recT = setTimeout(function () { r.style.display = "none"; }, erro ? 7000 : 4200);
  }

  /* ---------------- ABRIR SEM INTERNET (Cache API) ----------------
     manifesto e dados: rede primeiro, cache se não houver rede;
     o .ifc: cache primeiro (o conteúdo de um id nunca muda).
     ⚠ o cache some quando o link vence — a Política promete que o modelo
     some junto com o link, e isso vale também para este aparelho. */
  function cacheAberto() { return (global.caches && global.caches.open) ? global.caches.open(CACHE) : Promise.reject(new Error("sem cache")); }
  /* a sessão da placa vai em todo pedido do link; link comum: o caminho puro */
  function u(caminho) { return st && st.sessao ? caminho + (caminho.indexOf("?") > -1 ? "&" : "?") + "s=" + encodeURIComponent(st.sessao) : caminho; }
  function buscarJson(url, guardar) {
    return fetch(url, { cache: "no-store" }).then(function (r) {
      /* 401 = a sessão da placa não vale mais (senha trocada, placa despublicada) */
      if (r.status === 401) { var e1 = new Error("sessao"); e1.sessao = true; e1.expirado = true; throw e1; }
      if (r.status === 404 || r.status === 410) { var e = new Error("expirado"); e.expirado = true; throw e; }
      if (!r.ok) throw new Error("HTTP " + r.status);
      if (guardar) { var cp = r.clone(); cacheAberto().then(function (c) { return c.put(guardar, cp); }).catch(function () {}); }
      return r.json();
    }).catch(function (e) {
      if (e && e.expirado) throw e;
      return cacheAberto().then(function (c) { return c.match(guardar || url); }).then(function (r) {
        if (!r) throw new Error("offline");
        return r.json().then(function (j) { j._offline = true; return j; });
      });
    });
  }
  function buscarBytes(url, chave) {
    chave = chave || url;
    return cacheAberto().then(function (c) {
      return c.match(chave).then(function (r) {
        if (r) return r.arrayBuffer();
        return fetch(url).then(function (r2) {
          if (!r2.ok) throw new Error(r2.status === 410 ? "link expirado" : r2.status === 401 ? "link expirado (entre de novo com a senha)" : "modelo indisponível (HTTP " + r2.status + ")");
          return c.put(chave, r2.clone()).catch(function () {}).then(function () { return r2.arrayBuffer(); });
        });
      });
    }).catch(function (e) {
      if (e && /expirado|indisponível/.test(e.message)) throw e;
      return fetch(url).then(function (r3) { if (!r3.ok) throw new Error("modelo indisponível"); return r3.arrayBuffer(); });
    });
  }
  /* índice do que este aparelho guardou, para apagar o que venceu. ⚠ um de cada vez: ler, mudar e gravar é em passos, e dois juntos perdem um */
  var _ixVez = Promise.resolve();
  function indiceCache(fn) { _ixVez = _ixVez.then(function () { return mudarIndice(fn); }); return _ixVez; }
  function mudarIndice(fn) {
    return cacheAberto().then(function (c) {
      return c.match("/rv/__indice").then(function (r) { return r ? r.json() : {}; }).then(function (ix) {
        var novo = fn(ix || {}, c);
        return c.put("/rv/__indice", new Response(JSON.stringify(novo), { headers: { "Content-Type": "application/json" } }));
      });
    }).catch(function () {});
  }
  function apagarFichasGuardadas(c, reg) { ((reg && reg.fichas) || []).forEach(function (ch) { c.delete(ch); }); }
  function limparVencidos() {
    return indiceCache(function (ix, c) {
      var agora = Date.now(), vivosIds = {};
      Object.keys(ix).forEach(function (tk) { if (ix[tk].expira > agora) (ix[tk].ids || []).forEach(function (id) { vivosIds[id] = 1; }); });
      Object.keys(ix).forEach(function (tk) {
        if (ix[tk].expira > agora) return;
        c.delete("/rv/t/" + tk); c.delete("/rv/d/" + tk); c.delete("/rv/notas/" + tk);
        /* ⚠ a FILA não sai aqui: esta limpeza roda ao abrir, ANTES de o
           manifesto dizer que o link venceu — apagar aqui fazia o apontamento
           que esperava sinal sumir calado. Ela sai pelo caminho do "venceu",
           que diz quantos se perderam. (É texto da própria pessoa, no
           aparelho dela.) */
        (ix[tk].ids || []).forEach(function (id) { if (!vivosIds[id]) c.delete("/rv/f/" + id); });
        apagarFichasGuardadas(c, ix[tk]);
        delete ix[tk];
      });
      return ix;
    });
  }
  function esquecerLink(tk) {
    return indiceCache(function (ix, c) {
      c.delete("/rv/t/" + tk); c.delete("/rv/d/" + tk); c.delete("/rv/notas/" + tk);
      (ix[tk] && ix[tk].ids || []).forEach(function (id) { c.delete("/rv/f/" + id); });
      apagarFichasGuardadas(c, ix[tk]);
      delete ix[tk]; return ix;
    });
  }

  /* ---------------- apontamento SEM SINAL ----------------
     ⚠ No canteiro o sinal cai o tempo todo. Antes, sem internet o envio
     falhava e a pessoa tinha de lembrar de mandar de novo depois — na
     prática, apontamento perdido. Agora ele fica guardado NESTE aparelho
     (Cache API, como o modelo; o sw.js preserva os caches orcapro-rv-*) e
     vai sozinho quando o sinal volta, com o link aberto.
     ⚠ Cada apontamento leva um `cid` gerado aqui: se a resposta da 1ª
     tentativa se perder no caminho de volta, o servidor já gravou — e o
     reenvio com o mesmo cid devolve o mesmo apontamento (bim-rv v5), em vez
     de a obra receber dois. */
  var FILA = "orcapro-rv-fila-v1";
  function novoCid() {
    var a = [], i;
    try { var u = new Uint8Array(12); global.crypto.getRandomValues(u); for (i = 0; i < u.length; i++) a.push(u[i]); }
    catch (e) { a = []; for (i = 0; i < 12; i++) a.push(Math.floor(Math.random() * 256)); }
    return a.map(function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  function filaUrl(tk, cid) { return "/rv/fila/" + tk + "/" + cid; }
  function filaCache() { return (global.caches && global.caches.open) ? global.caches.open(FILA) : Promise.reject(new Error("sem cache")); }
  function doLink(tk) { var pre = "/rv/fila/" + tk + "/"; return function (rq) { try { return new URL(rq.url).pathname.indexOf(pre) === 0; } catch (e) { return false; } }; }
  function filaGravar(tk, item) {
    return filaCache().then(function (c) { return c.put(filaUrl(tk, item.nota.cid), new Response(JSON.stringify(item), { headers: { "Content-Type": "application/json" } })); });
  }
  function filaTirar(tk, cid) { return filaCache().then(function (c) { return c.delete(filaUrl(tk, cid)); }).catch(function () {}); }
  function filaLer(tk) {
    return filaCache().then(function (c) {
      return c.keys().then(function (ks) {
        return Promise.all(ks.filter(doLink(tk)).map(function (rq) { return c.match(rq).then(function (r) { return r ? r.json() : null; }).catch(function () { return null; }); }));
      });
    }).then(function (l) {
      return (l || []).filter(function (x) { return x && x.nota && x.nota.cid; }).sort(function (a, b) { return (a.guardado || 0) - (b.guardado || 0); });
    }, function () { return []; });
  }
  function filaApagarLink(tk) {
    return filaCache().then(function (c) { return c.keys().then(function (ks) { return Promise.all(ks.filter(doLink(tk)).map(function (rq) { return c.delete(rq); })); }); }).catch(function () {});
  }
  /* {ok, id} | {temporario, rede?, erro} | {erro} — este último é RECUSA do
     servidor (link vencido, limite, texto inválido): não adianta reenviar */
  function postarNota(tk, nota) {
    /* u(): na placa, a sessão vai junto — sem ela o servidor responde 401 (e a fila guardaria para sempre) */
    return fetch(u("/rv/nota/" + tk), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(nota) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok && j && j.ok) return { ok: true, id: j.id, repetido: !!j.repetido };
        /* ⚠ 200 SEM o "ok" do servidor é wi-fi de portal (canteiro, hotel)
           respondendo uma página no lugar dele: não chegou — tenta de novo */
        if (r.ok) return { temporario: true, erro: "a resposta não veio do servidor — o wi-fi está pedindo login?" };
        if (r.status === 429 || r.status >= 500) return { temporario: true, erro: (j && j.erro) || ("o servidor respondeu " + r.status) };
        return { erro: (j && j.erro) || ("o servidor recusou (" + r.status + ")") };
      });
    }, function (e) { return { temporario: true, rede: true, erro: (e && e.message) || "sem rede" }; });
  }
  var _filaRodando = false, _filaT = 0, _filaEspera = 15000;
  function agendarFila(ms) { clearTimeout(_filaT); _filaT = setTimeout(function () { enviarFila(); }, ms); }
  function enviarFila() {
    if (_filaRodando) return Promise.resolve(-1);   /* já está mandando: quem pediu não ganha recado */
    if (!st || !st.token || !st.man || !st.man.aceitaNotas) return Promise.resolve(0);
    _filaRodando = true;
    /* quem manda AGORA desarma o relógio de antes: o "Tentar agora" (ou o
       sinal voltando) deixava armado o reenvio de 15 s agendado quando o
       apontamento foi guardado, e ele disparava depois à toa */
    clearTimeout(_filaT); _filaT = 0;
    var tk = st.token, foram = 0, recusados = 0, parou = false;
    return filaLer(tk).then(function (l) {
      var seq = Promise.resolve();
      l.filter(function (x) { return !x.erro; }).forEach(function (it) {
        seq = seq.then(function () {
          if (parou) return;
          return postarNota(tk, it.nota).then(function (r) {
            if (r.ok) { foram++; return filaTirar(tk, it.nota.cid); }
            if (r.temporario) { parou = true; return; }
            /* recusado: FICA na lista com o motivo (a pessoa decide descartar);
               sumir com ele calado seria perder o que ela escreveu */
            recusados++; it.erro = r.erro; it.erroEm = Date.now();
            return filaGravar(tk, it).catch(function () {});
          });
        });
      });
      return seq;
    }).then(function () { return filaLer(tk); }).then(function (l) {
      _filaRodando = false;
      if (!st || st.token !== tk) return foram;
      st.fila = l; pintarFila();   /* o selo acompanha já, sem esperar a lista do servidor */
      var pend = l.filter(function (x) { return !x.erro; }).length;
      if (pend) { _filaEspera = parou ? Math.min(_filaEspera * 2, 300000) : 15000; agendarFila(_filaEspera); }
      else _filaEspera = 15000;
      if (recusados) recado(recusados === 1 ? "Um apontamento guardado sem sinal foi RECUSADO pelo servidor — veja o motivo em Apontar." : recusados + " apontamentos guardados foram RECUSADOS pelo servidor — veja o motivo em Apontar.", true);
      else if (foram) recado(foram === 1 ? "O apontamento guardado sem sinal foi enviado." : foram + " apontamentos guardados sem sinal foram enviados.", false);
      if (foram) carregarNotas(st.folha !== "notas");
      return foram;
    }, function () { _filaRodando = false; return 0; });
  }
  function pintarFila() {
    if (!st) return;
    var n = (st.fila || []).length, b = document.querySelector('#rvv-barra [data-f="notas"]');
    if (b) { if (n) b.setAttribute("data-n", String(n)); else b.removeAttribute("data-n"); }
    if (B() && B().pinos) desenharPinos();
    if (st.folha === "notas" && !st.apontando) listarNotas(st._notasOffline);
  }

  /* ---------------- montagem da tela ---------------- */
  function estilo() {
    if ($("rvv-estilo")) return;
    var s = document.createElement("style"); s.id = "rvv-estilo";
    s.textContent =
      "#rvfull{position:fixed;inset:0;background:#0b1a2b;font-family:Inter,system-ui,sans-serif;color:#dbe8f5;overflow:hidden;-webkit-text-size-adjust:100%}" +
      "#rvv-topo{position:absolute;left:0;right:0;top:0;height:" + TOPO + "px;padding:calc(env(safe-area-inset-top,0px) + 6px) 8px 6px;box-sizing:border-box;display:flex;align-items:center;gap:8px;background:linear-gradient(rgba(8,20,34,.94),rgba(8,20,34,.78));z-index:2147483000}" +
      "#rvv-topo img{height:34px;max-width:68px;object-fit:contain;border-radius:6px;background:#fff;padding:2px}" +
      "#rvv-tit{flex:1;min-width:0;line-height:1.2}#rvv-tit b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rvv-tit span{display:block;font-size:11.5px;color:#9fb2c8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".rvv-bt{border:1px solid #2e4a66;background:rgba(15,39,64,.92);color:#dbe8f5;border-radius:10px;padding:7px 10px;font-size:12.5px;font-weight:600;cursor:pointer;-webkit-tap-highlight-color:transparent;font-family:inherit;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}" +
      ".rvv-bt.pri{background:#16a34a;border-color:#16a34a;color:#fff}.rvv-bt.azul{background:#2563eb;border-color:#2563eb;color:#fff}.rvv-bt.on{background:#0e7490;border-color:#0e7490;color:#fff}.rvv-bt:disabled{opacity:.5}" +
      "#rvv-barra{position:absolute;left:0;right:0;bottom:0;height:" + BASE + "px;padding:4px 4px calc(env(safe-area-inset-bottom,0px) + 4px);box-sizing:border-box;display:flex;justify-content:space-around;align-items:stretch;background:rgba(8,20,34,.96);border-top:1px solid #1d3550;z-index:2147483000}" +
      "#rvv-barra button{flex:1;min-width:0;border:0;background:transparent;color:#9fb2c8;font-size:10.5px;font-family:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:10px;cursor:pointer;-webkit-tap-highlight-color:transparent;padding:2px 0}" +
      "#rvv-barra button.on{color:#fff;background:rgba(37,99,235,.35)}#rvv-barra button[hidden]{display:none}" +
      /* a Explodir (03/11/2026) é o 8º botão possível: em 320 px o rótulo "Camadas" passava da largura do botão */
      "@media (max-width:340px){#rvv-barra button{font-size:9px}}" +
      /* selo do Apontar: quantos esperam sinal neste aparelho */
      "#rvv-barra button{position:relative}#rvv-barra button[data-n]::after{content:attr(data-n);position:absolute;top:3px;left:calc(50% + 6px);min-width:16px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:8px;background:#f59e0b;color:#111;font-size:10px;font-weight:700;line-height:16px;text-align:center}" +
      ".rvv-fila{font-size:12px;color:#fcd34d;margin:8px 0;line-height:1.45}" +
      /* as legendas do 3D (bitolas, sistemas) nascem encostadas no rodapé do computador: aqui sobem para cima da barra,
         e o que é de quem projeta (trocar cor, desligar) sai, porque no link isso é o "Ver como" */
      "#rvfull .ar-leg,#rvfull .sis-leg{bottom:" + (BASE + 8) + "px!important;max-height:34%!important;overflow:auto}" +
      "#rvfull .sis-leg{width:200px!important;padding:8px 10px!important}#rvfull .sis-leg [data-sx],#rvfull .sis-leg [data-pnl-fechar],#rvfull .sis-leg .sis-nota{display:none!important}" +
      "#rvv-folha{position:absolute;left:0;right:0;bottom:" + BASE + "px;max-height:62%;overflow:auto;background:#0f2740;border-top:1px solid #24435f;border-radius:16px 16px 0 0;padding:14px 14px 16px;box-sizing:border-box;z-index:2147482990;display:none;box-shadow:0 -10px 30px rgba(0,0,0,.45)}" +
      "#rvv-folha h3{margin:0 0 10px;font-size:15px;display:flex;justify-content:space-between;align-items:center}" +
      ".rvv-lin{display:flex;align-items:center;gap:8px;padding:10px 8px;border-bottom:1px solid #1d3550;cursor:pointer}.rvv-lin:last-child{border-bottom:0}.rvv-lin small{color:#8fa3b8;display:block}" +
      ".rvv-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}.rvv-chip{border:1px solid #2e4a66;background:#0b1e33;color:#cbd8e6;border-radius:999px;padding:7px 12px;font-size:12.5px;cursor:pointer;font-family:inherit}.rvv-chip.on{background:#2563eb;border-color:#2563eb;color:#fff}" +
      ".rvv-rot{font-size:11.5px;color:#8fa3b8;margin:10px 0 4px}" +
      "#rvv-card{position:absolute;left:10px;right:10px;bottom:" + (BASE + 10) + "px;background:#0f2740;border:1px solid #24435f;border-radius:14px;padding:12px;z-index:2147482995;display:none;box-shadow:0 10px 30px rgba(0,0,0,.5)}" +
      "#rvv-card table{width:100%;font-size:12.5px;border-collapse:collapse}#rvv-card td{padding:3px 0;vertical-align:top}#rvv-card td:first-child{color:#8fa3b8;width:38%}" +
      "#rvv-recado{position:absolute;left:10px;right:10px;top:" + (TOPO + 8) + "px;display:none;padding:10px 12px;border-radius:10px;font-size:13px;line-height:1.35;z-index:2147483001;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.4)}" +
      "#rv-load{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px;background:#0b1a2b;z-index:2147483002}" +
      ".rvv-inp{width:100%;box-sizing:border-box;padding:10px;border-radius:9px;border:1.5px solid #24435f;background:#0b1e33;color:#eaf2fb;font-size:15px;font-family:inherit}" +
      ".rvv-nota-foto{width:54px;height:54px;object-fit:cover;border-radius:8px;flex:none}" +
      /* a faixa da trena: logo acima da barra; a barra do eixo do bim.js sobe
         para cima dela (opção eixoBase no montar) */
      "#rvv-trena{position:absolute;left:10px;right:10px;bottom:" + (BASE + 8) + "px;height:" + TRENA_H + "px;box-sizing:border-box;display:none;align-items:center;gap:6px;padding:5px 6px 5px 10px;background:rgba(15,39,64,.95);border:1px solid #24435f;border-radius:12px;z-index:2147482994;box-shadow:0 6px 18px rgba(0,0,0,.4)}" +
      "#rvv-trena .tx{flex:1;min-width:0;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rvv-trena .tx svg{vertical-align:-3px}" +
      "#rvv-trena .v{color:#86efac;margin-left:6px;font-weight:700}#rvv-trena .rvv-bt{padding:7px 9px}" +
      /* A FICHA DA PEÇA (03/11/2026): a imagem do endereço do carimbo, com zoom e arrasto, por cima de tudo */
      "#rvv-ficha{position:absolute;inset:0;z-index:2147483200;display:flex;flex-direction:column;background:rgba(5,10,16,.94)}" +
      "#rvv-ficha .topo{display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2740;border-bottom:1px solid #24435f;flex-wrap:wrap}#rvv-ficha .topo b{flex:1;min-width:120px;font-size:13px}" +
      "#rvv-ficha .palco{position:relative;flex:1;overflow:hidden;touch-action:none}#rvv-ficha img{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;background:#fff;user-select:none;-webkit-user-drag:none}" +
      /* A ETIQUETA DO EQUIPAMENTO: a ficha embaixo, em vidro, e o 3D em cima. Fica acima da tela de carga: quem está na casa de máquinas lê antes de o modelo chegar */
      "#rvv-ativo{position:absolute;left:10px;right:10px;bottom:" + (BASE + 10) + "px;max-height:52%;overflow:auto;box-sizing:border-box;padding:14px 16px;border:1px solid rgba(255,255,255,.16);border-radius:16px;background:rgba(12,30,50,.82);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);box-shadow:0 14px 36px rgba(0,0,0,.45);z-index:2147483003}" +
      "#rvv-ativo .cab{display:flex;align-items:flex-start;gap:10px}#rvv-ativo h2{flex:1;min-width:0;margin:0;font-size:18px;line-height:1.25;color:#fff;overflow-wrap:anywhere}#rvv-ativo .loc{margin:3px 0 0;font-size:13.5px;color:#b9cadb}" +
      "#rvv-ativo dl{margin:12px 0 0;display:grid;grid-template-columns:auto 1fr;gap:7px 16px;font-size:14px}#rvv-ativo dt{color:#a9bccf}#rvv-ativo dd{margin:0;color:#fff;font-weight:600;overflow-wrap:anywhere}" +
      "#rvv-ativo .av{margin:12px 0 0;font-size:14.5px;line-height:1.45;color:#fff}#rvv-ativo .pe{margin:12px 0 0;font-size:12px;line-height:1.45;color:#a9bccf}#rvv-ativo .rvv-bt{min-height:44px;min-width:44px;justify-content:center}#rvv-ativo .rvv-bt:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}" +
      /* celular deitado: a ficha vai para o lado, senão cobre o 3D inteiro */
      "@media (orientation:landscape) and (max-height:520px){#rvv-ativo{left:auto;width:46%;max-height:calc(100% - " + (TOPO + BASE + 24) + "px)}}" +
      "#rvv-ficha .erro{position:absolute;left:12px;right:12px;top:70px;background:#3a2a0a;border:1px solid #f3c77a;color:#fde9b8;border-radius:10px;padding:12px;font-size:13px}";
    document.head.appendChild(s);
  }

  /* ⚠ OS BLOCOS DE CARGA SOB DEMANDA SOBREVIVEM À TELA DO VISOR (27/12/2026): o visor troca o corpo inteiro da página, e os
     <template data-grupo="..."> iam junto — o Carregar.grupo("hidro") achava que não havia nada a carregar e o modelo nativo abria
     sem as famílias hidráulicas. */
  function guardarGrupos() {
    var t = document.querySelectorAll ? document.querySelectorAll("body template[data-grupo]") : [];
    for (var i = 0; i < t.length; i++) document.head.appendChild(t[i]);
  }
  function montarTela() {
    guardarGrupos();
    estilo();
    document.body.innerHTML =
      '<div id="rvfull">' +
      /* ⚠ LARGURA E ALTURA EXPLÍCITAS: o BIM.montar troca o position do
         contêiner para relative, e o `inset:0` deixava de valer — o 3D
         desenhava só no terço de cima da tela (a e2e mede posições e não viu;
         a captura mostrou). */
      '<div id="bim-canvas" style="position:absolute;left:0;top:0;width:100%;height:100%"></div>' +
      '<div id="rvv-topo"><span id="rvv-logo"></span><div id="rvv-tit"><b>Projeto 3D</b><span></span></div>' +
      /* os ids rv-reun / rv-audio / rv-upd são os que App._rvReuniao e o AutoUpdate conhecem */
      '<button id="rv-reun" class="rvv-bt" style="display:none">' + I("pessoas", 15) + ' Reunião</button>' +
      '<button id="rv-audio" class="rvv-bt" style="display:none">' + I("microfone", 15) + '</button>' +
      /* trava da câmera (tablet deitado na mesa): encostar a mão não gira nem dá zoom */
      '<button class="rvv-bt" data-a="trava" title="Travar a câmera">' + I("destravado", 15) + '</button>' +
      '<button id="rv-upd" class="rvv-bt" title="Buscar atualização">' + I("ciclo", 15) + '</button></div>' +
      '<div id="rvv-recado"></div>' +
      '<div id="rvv-card"></div>' +
      '<div id="rvv-trena" role="toolbar" aria-label="Trena"></div>' +
      '<div id="rvv-folha"></div>' +
      '<nav id="rvv-barra">' +
      '<button data-f="vistas">' + I("camera", 20) + 'Vistas</button>' +
      '<button data-f="camadas">' + I("camadas", 20) + 'Ver como</button>' +
      /* VISTA EXPLODIDA (03/11/2026): escondido até o modelo dizer que traz o que explodir (explodirInfo().modos) */
      '<button data-f="explodir" hidden>' + I("camadas", 20) + 'Explodir</button>' +
      /* PRANCHA VIVA: as folhas ligadas ao modelo que vieram no link (dados.pranchas) — escondido até chegarem */
      '<button data-f="pranchas" hidden>' + I("prancha", 20) + 'Prancha Viva</button>' +
      '<button data-f="4d" hidden>' + I("calendario", 20) + 'Obra no tempo</button>' +
      /* escondido até o manifesto dizer que o link recebe (aceitaNotas) */
      '<button data-f="notas" hidden>' + I("nota", 20) + 'Apontar</button>' +
      /* a trena na BARRA, não em Mais: é ferramenta de campo (o mestre de obra
         mede a peça na frente dele), e lá dentro ninguém achava — nem achava
         onde parar */
      '<button data-f="medir">' + I("medir", 20) + 'Medir</button>' +
      '<button data-f="ra">' + I("vr", 20) + 'RA/RV</button>' +
      '<button data-f="mais">' + I("mais", 20) + 'Mais</button>' +
      '</nav>' +
      '<div id="rv-load"><div id="rvv-load-logo"></div><div style="font-size:34px">' + I("nuvem", 34) + '</div><div id="rv-load-txt" style="font-size:15px">Baixando o projeto…</div>' +
      '<div style="font-size:12px;color:#8fa3b8;max-width:320px">Depois: toque numa peça para ver o que ela é, ou em RA/RV para ver o projeto no seu ambiente.</div></div>' +
      '</div>';
    $("rv-upd").onclick = function () { if (global.AutoUpdate && global.AutoUpdate.forcar) global.AutoUpdate.forcar(); else location.reload(); };
    $("rvv-barra").addEventListener("click", function (e) {
      var b = e.target.closest("[data-f]"); if (!b) return;
      var f = b.getAttribute("data-f");
      /* ⚠ o recado mora no topo, por cima de tudo: aberto junto com o painel
         da RA, ele cobria o ✕ do painel (a e2e de 29/09 pegou o
         "Apontamento enviado" em cima do fechar) */
      if (f === "medir") { ligarMedir(!st.medindo); return; }
      /* PRANCHA VIVA (js/pranchavivaui.js): a folha → o 3D no ponto tocado, com as folhas leves do link */
      if (f === "pranchas") { recado(""); fecharFolha(); fecharCard(); if (st.medindo) ligarMedir(false); abrirPranchas(); return; }
      /* na RA a tela é do imersivo: toque ali anda/olha, não marca ponto */
      if (f === "ra") { recado(""); fecharFolha(); fecharCard(); if (st.medindo) ligarMedir(false); if (B().abrirXR) B().abrirXR(); return; }
      if (st.folha === f) fecharFolha(); else abrirFolha(f);
    });
  }
  /* o botão acompanha a trava — ela também se desfaz pelo aviso do próprio 3D */
  function pintarTrava() {
    var b = document.querySelector('#rvv-topo [data-a="trava"]'); if (!b) return;
    var on = !!(B().travado && B().travado());
    if (b.getAttribute("data-on") === (on ? "1" : "0")) return;
    b.setAttribute("data-on", on ? "1" : "0");
    b.innerHTML = I(on ? "cadeado" : "destravado", 15);
    b.style.background = on ? "#15803d" : "";
    b.title = on ? "Câmera travada — toque para destravar" : "Travar a câmera";
  }
  function marcarBarra() {
    var bs = document.querySelectorAll("#rvv-barra [data-f]");
    for (var i = 0; i < bs.length; i++) bs[i].classList.toggle("on", bs[i].getAttribute("data-f") === st.folha || (bs[i].getAttribute("data-f") === "medir" && !!st.medindo));
  }

  /* ---------------- trena ----------------
     O ímã, a lupa (segurar o dedo) e o eixo são os do bim.js — os mesmos do
     computador. Aqui é só ligar/desligar e a faixa com o que foi medido.
     Nada disto sai do aparelho: a medida é de quem está olhando. */
  function fmtM(m) { return m >= 1 ? m.toFixed(2).replace(".", ",") + " m" : Math.round(m * 100) + " cm"; }
  function ligarMedir(on) {
    st.medindo = !!on;
    if (on) {
      recado(""); fecharFolha(); fecharCard();
      if (B().painelXRAberto && B().painelXRAberto()) B().abrirXR();
    }
    if (B().medir) B().medir(st.medindo);
    marcarBarra(); pintarTrena();
  }
  function pintarTrena() {
    var el = $("rvv-trena"); if (!el || !st) return;
    var e = (B() && B().trenaEstado) ? B().trenaEstado() : null;
    /* a trena também se desliga por dentro do 3D (abrir a RA, Esc num
       computador): a faixa acompanha em vez de mostrar uma ferramenta morta */
    if (st.medindo && e && !e.on) { st.medindo = false; marcarBarra(); }
    if (!st.medindo || !e) { if (el.style.display !== "none") { el.style.display = "none"; el.removeAttribute("data-k"); } return; }
    el.style.display = "flex";
    var k = [e.n, e.pendente, e.ultima ? e.ultima.valor.toFixed(4) + e.ultima.eixo : ""].join("|");
    if (el.getAttribute("data-k") === k) return;   /* repinta só quando muda (o relógio passa a cada 300 ms) */
    el.setAttribute("data-k", k);
    var algo = e.n > 0 || e.pendente > 0;
    var txt = e.pendente ? "1º ponto marcado" : e.n ? e.n + (e.n === 1 ? " medida" : " medidas") : "Toque em 2 pontos";
    var ult = (!e.pendente && e.ultima) ? '<span class="v" data-a="trena-valor">' + fmtM(e.ultima.valor) + (e.ultima.eixo ? " (" + esc(e.ultima.eixo) + ")" : e.ultima.horizontal ? " (horizontal)" : "") + "</span>" : "";
    el.innerHTML = '<div class="tx">' + I("medir", 16) + " <b>" + txt + "</b>" + ult + "</div>" +
      '<button class="rvv-bt" data-a="trena-desfazer"' + (algo ? "" : " disabled") + ">↶ Desfazer</button>" +
      '<button class="rvv-bt" data-a="trena-limpar"' + (algo ? "" : " disabled") + ">Limpar</button>" +
      '<button class="rvv-bt" data-a="trena-parar" title="Parar de medir" aria-label="Parar de medir">' + I("fechar", 15) + "</button>";
  }
  function txtCarga(t) { var e = $("rv-load-txt"); if (e) e.textContent = t; if (st) st.txtCarga = t; try { if (global.PranchaVivaUI && global.PranchaVivaUI.aberto()) global.PranchaVivaUI.progresso3d(t); } catch (ePv) {} }
  function erroCarga(t) {
    var l = $("rv-load"); if (!l) { recado(t, true); return; }
    txtCarga(t);
    var ic = l.children[1]; if (ic) ic.innerHTML = I("alerta", 34);
  }

  /* ---------------- marca ---------------- */
  function aplicarMarca(m) {
    if (!m) return;
    var tit = $("rvv-tit");
    if (tit) { tit.querySelector("b").textContent = m.obra || st.man.nome || "Projeto 3D"; tit.querySelector("span").textContent = m.empresa || ""; }
    if (m.logo) {
      var im = '<img alt="" src="' + esc(m.logo) + '">';
      if ($("rvv-logo")) $("rvv-logo").innerHTML = im;
      if ($("rvv-load-logo")) $("rvv-load-logo").innerHTML = '<img alt="" src="' + esc(m.logo) + '" style="max-height:64px;max-width:180px;background:#fff;border-radius:8px;padding:4px">';
    }
    document.title = (m.obra || st.man.nome || "Projeto 3D") + (m.empresa ? " — " + m.empresa : "");
  }

  /* ---------------- folhas (painéis de baixo) ---------------- */
  function abrirFolha(f) {
    st.folha = f; marcarBarra(); fecharCard(); fecharAtivo(); recado("");
    fecharRevisao();   /* outra folha: o fantasma do pedido sai da tela */
    if (B().painelXRAberto && B().painelXRAberto()) B().abrirXR();
    var el = $("rvv-folha"); el.style.display = "block";
    var html = "";
    if (f === "vistas") html = folhaVistas();
    else if (f === "camadas") html = folhaCamadas();
    else if (f === "explodir") html = folhaExplodir();
    else if (f === "4d") html = folha4D();
    else if (f === "notas") html = folhaNotas();
    else if (f === "mais") html = folhaMais();
    el.innerHTML = html;
    if (f === "4d") ligar4D();
    /* a lista sai NA HORA com o que já se sabe (inclusive o que espera
       sinal); a volta do servidor só atualiza. Sem sinal essa volta cai no
       cache e demora — a pessoa via "Carregando…" logo depois de guardar. */
    if (f === "notas") { listarNotas(st._notasOffline); carregarNotas(false); }
  }
  function fecharFolha() {
    st.folha = ""; marcarBarra(); fecharRevisao();
    var el = $("rvv-folha"); if (el) { el.style.display = "none"; el.innerHTML = ""; }
    if (st.apontando) cancelarApontar();
  }
  function cabecalho(t) { return '<h3>' + t + '<button class="rvv-bt" data-a="fechar-folha">' + I("fechar", 15) + '</button></h3>'; }

  // ---- Vistas ----
  function folhaVistas() {
    var vs = (st.dados && st.dados.vistas) || [];
    var h = cabecalho(I("camera", 17) + " Pontos de vista");
    h += '<div class="rvv-lin" data-a="vista-inicio"><span>' + I("alvo", 18) + '</span><div><b>Visão geral</b><small>Enquadra o projeto inteiro</small></div></div>';
    if (!vs.length) h += '<p style="font-size:12.5px;color:#9fb2c8">Quem enviou o link não incluiu pontos de vista.</p>';
    vs.forEach(function (v, i) {
      h += '<div class="rvv-lin" data-a="vista" data-i="' + i + '"><span>' + I("camera", 18) + '</span><div><b>' + esc(v.nome) + '</b>' +
        (v.completa ? '' : '<small>só a posição da câmera</small>') + '</div></div>';
    });
    return h;
  }
  function irVista(i) {
    var v = st.dados && st.dados.vistas && st.dados.vistas[i]; if (!v) return;
    if (B().imersivoAtivo && B().imersivoAtivo()) B().sairImersivo();
    if (st.em4d) sair4D();
    B().tetoVisitante(null);
    var r = B().aplicarVista(v) || {};
    fecharFolha();
    var nl = (r.naoLocalizadas || []).length;
    recado(esc(v.nome) + (nl ? " — " + nl + " peça(s) desta vista não estão neste modelo." : ""), false);
  }

  /* ---- "Ver como" (js/rvver.js): aparência, paredes, ferros, fundação, sistema, categoria e a peça tocada ---- */
  var SIS_NOMES = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto", pluvial: "Águas pluviais", gas: "Gás", incendio: "Incêndio", ventilacao: "Ventilação", outros: "Outros" };
  function podeVer() { return !!(global.RvVer && B().aparencia3d); }
  /* ⚠ na peça do editor `familia` é um OBJETO ({famId, tipoId}); o nome legível é o `nome` (no IFC, `familia` é texto) */
  function nomeFamilia(el) { return el && typeof el.familia === "string" ? el.familia : ""; }
  function nomePeca(el, p) { return nomeFamilia(el) || (el && el.nome) || (p && p.nome) || "Peça"; }
  function dadosPecaVer(el) {
    var cat = B().categoriaDaPeca ? (B().categoriaDaPeca(el.uid, el.tipo) || "outros") : "outros", tipo = String(el.tipo || "").toUpperCase();
    var inst = cat === "instalacoes" || /^IFC(PIPE|FLOW|SANITARY|VALVE|DUCT|CABLE|WASTE|DISTRIBUTION|TANK)/.test(tipo);
    var sis = inst ? (el.sistema || (B().sistemaClassificar ? B().sistemaClassificar((el.nome || "") + " " + nomeFamilia(el)) : "") || "outros") : "";
    return { cat: cat, sis: sis, inst: inst, parede: cat === "paredes" || /^IFCWALL/.test(tipo) };
  }
  function temFerro() {
    if (!global.BimArmadura3D || !B().editarEstado) return false;
    var e = null; try { e = B().editarEstado().estado; } catch (er) { return false; }
    if (!e) return false;
    return [].concat(e.fundacoes || [], e.caixas || []).some(function (x) { return !!(x && x.armadura); }) ||
      (e.caixas || []).some(function (x) { return !!(x && x.tipoParede); });
  }
  /* aplica o estado inteiro, sempre a partir do zero: cor por sistema, ferro e só então a aparência por peça */
  function aplicarVer() {
    if (!podeVer()) return;
    var v = st.ver, corSis = v.apar === "sistema" || v.tags;
    B().aparencia3d({});
    if (B().sistema && !!(B().sistemaOn && B().sistemaOn()) !== corSis) B().sistema(corSis);
    if (global.BimArmadura3D && !!global.BimArmadura3D.ligado() !== !!v.ferro) global.BimArmadura3D.ligar(!!v.ferro);
    B().aparencia3d(global.RvVer.mapa(v, B().elementos || [], dadosPecaVer));
    if (B().isoMarcas) B().isoMarcas(v.tags ? isometrico() : null);
  }
  /* o isométrico detalhado: o que vai escrito é do motor (js/rvisometrico.js); aqui só o estado do modelo e os pavimentos */
  function isometrico() {
    if (!global.RvIsometrico || !B().editarEstado) return null;
    var e = null; try { e = B().editarEstado().estado; } catch (er) { return null; }
    if (!e) return null;
    var niv = (st.niveis || []).map(function (n) { return { nome: n.nome, cota: n.elevacao }; });
    return global.RvIsometrico.montar(e, { niveis: niv, sisFora: st.ver.sisFora, avaliarFam: B().avaliarFam });
  }
  function temRede() {
    var e = null; try { e = B().editarEstado().estado; } catch (er) { return false; }
    return !!(e && e.instalacoes && e.instalacoes.trechos && e.instalacoes.trechos.length);
  }
  /* a câmera do isométrico: os três eixos com o mesmo peso, olhando a rede inteira */
  function cameraIso() {
    var e = null; try { e = B().editarEstado().estado; } catch (er) { return; }
    var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], n = 0;
    ((e.instalacoes && e.instalacoes.trechos) || []).forEach(function (t) {
      [t.p1, t.p2].forEach(function (p) { if (!p) return; n++; [p.x, p.y, p.z].forEach(function (v, i) { if (v < mn[i]) mn[i] = v; if (v > mx[i]) mx[i] = v; }); });
    });
    if (!n || !B().aplicarVista) return;
    var c = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];
    var r = Math.max(0.8, Math.sqrt(Math.pow(mx[0] - mn[0], 2) + Math.pow(mx[1] - mn[1], 2) + Math.pow(mx[2] - mn[2], 2)) / 2);
    var fov = 18, asp = Math.min(1, (global.innerWidth || 1) / (global.innerHeight || 1)), d = r / Math.sin(fov * Math.PI / 360) / Math.max(0.4, asp) * 0.92, k = d / Math.sqrt(3);
    if (asp < 1) c = [c[0], c[1] - r * 0.3, c[2]];   /* celular em pé: o desenho sobe para a legenda não cobrir as cotas de baixo */
    B().aplicarVista({ camera: { pos: [c[0] + k, c[1] + k, c[2] + k], alvo: c, up: [0, 1, 0], fov: fov } });
  }
  function chipVer(acao, k, rot, on) { return '<button class="rvv-chip' + (on ? ' on' : '') + '" data-a="' + acao + '" data-k="' + esc(k) + '">' + esc(rot) + '</button>'; }
  function linhaVer(rot, chips) { return chips ? '<div class="rvv-rot">' + rot + '</div><div class="rvv-chips">' + chips + '</div>' : ''; }
  function blocosVer() {
    if (!podeVer()) return "";
    var v = st.ver, sis = {}, cats = {}, parede = false;
    (B().elementos || []).forEach(function (el) { var d = dadosPecaVer(el); cats[d.cat] = 1; if (d.inst && d.sis) sis[d.sis] = 1; if (d.parede) parede = true; });
    var h = linhaVer("Aparência", chipVer("ver-apar", "real", "Material real", v.apar === "real") +
      (Object.keys(sis).length ? chipVer("ver-apar", "sistema", "Cor por sistema", v.apar === "sistema") : "") + chipVer("ver-apar", "raiox", "Raio-X", v.apar === "raiox"));
    if (temRede() && B().isoMarcas && global.RvIsometrico) h += linhaVer("Detalhamento", chipVer("ver-tags", "1", "Isométrico com etiquetas e cotas", v.tags));
    if (parede) h += linhaVer("Paredes", chipVer("ver-parede", "normal", "Como são", v.paredes === "normal") + chipVer("ver-parede", "transparente", "Transparentes", v.paredes === "transparente") + chipVer("ver-parede", "oculta", "Ocultas", v.paredes === "oculta"));
    var fe = temFerro() ? chipVer("ver-ferro", "1", "Ferros por bitola", v.ferro) : "";
    if (cats.fundacoes) fe += chipVer("ver-fund", "so", "Só a fundação", v.fund === "so") + chipVer("ver-fund", "oculta", "Sem a fundação", v.fund === "oculta");
    h += linhaVer("Ferro e fundação", fe);
    var ks = Object.keys(sis);
    if (ks.length > 1) h += linhaVer("Sistemas (toque para ligar/desligar)", ks.map(function (k) { return chipVer("ver-sis", k, SIS_NOMES[k] || k, !v.sisFora[k]); }).join(""));
    var lista = (global.BimCoresCat && global.BimCoresCat.CATEGORIAS) || [];
    var cl = lista.filter(function (c) { return cats[c.id]; });
    if (cl.length > 1) h += linhaVer("Categorias (toque para ligar/desligar)", cl.map(function (c) { return chipVer("ver-cat", c.id, c.nome, !v.catFora[c.id]); }).join(""));
    return h;
  }

  // ---- Ver como ----
  function folhaCamadas() {
    var h = cabecalho(I("camadas", 17) + " Ver como") +
      /* no alto: no celular o fim da folha fica fora da tela, e quem se perdeu precisa achar a volta na hora */
      (podeVer() && global.RvVer.ligado(st.ver) ? '<div style="margin-bottom:6px"><button class="rvv-bt pri" data-a="tudo">' + I("olho", 15) + ' Voltar tudo</button></div>' : '') + blocosVer();
    var ds = B().disciplinas ? B().disciplinas() : [];
    if (ds.length > 1) {
      h += '<div class="rvv-rot">Disciplinas (toque para ligar/desligar)</div><div class="rvv-chips">';
      ds.forEach(function (d) { h += '<button class="rvv-chip' + (d.oculta ? '' : ' on') + '" data-a="disc" data-k="' + esc(d.chave) + '">' + esc(d.nome) + '</button>'; });
      h += '</div>';
    }
    var ps = B().pavimentos || [];
    if (ps.length > 1) {
      var iso = B().pavimentoIsolado;
      h += '<div class="rvv-rot">Pavimento</div><div class="rvv-chips"><button class="rvv-chip' + (iso ? '' : ' on') + '" data-a="pav" data-k="">Todos</button>';
      ps.forEach(function (p) { h += '<button class="rvv-chip' + (iso === p.nome ? ' on' : '') + '" data-a="pav" data-k="' + esc(p.nome) + '">' + esc(p.nome) + '</button>'; });
      h += '</div>';
    }
    var cf = st.corte == null ? 100 : st.corte;
    h += '<div class="rvv-rot">Cortar a altura (ver por dentro): <b data-a="corte-v">' + (cf >= 100 ? "inteiro" : cf + "%") + '</b></div>' +
      '<input type="range" min="0" max="100" value="' + cf + '" data-a="corte" style="width:100%;accent-color:#22c55e">';
    h += '<div style="margin-top:12px"><button class="rvv-bt" data-a="tudo">' + I("olho", 15) + ' Voltar tudo</button></div>';
    return h;
  }

  // ---- Explodir (03/11/2026, js/bimexplodirui.js) ----
  /* a folha dos modos: o que o modelo sabe explodir (o carimbo do projeto, ou os pavimentos), Montar e as Cotas — que ligam
     SOZINHAS ao explodir (a pessoa desliga e a escolha dela vale) */
  function folhaExplodir() {
    var i = B().explodirInfo ? B().explodirInfo() : { modos: [], motivo: "" }, es = B().explodirEstado ? B().explodirEstado() : null;
    var h = cabecalho(I("camadas", 17) + " Explodir");
    if (!i.modos.length) return h + '<p style="font-size:12.5px;color:#9fb2c8">' + esc(i.motivo || "Este modelo não traz o que explodir.") + '</p>';
    h += '<div class="rvv-rot">Modo (toque para explodir)</div><div class="rvv-chips">';
    i.modos.forEach(function (m) { h += '<button class="rvv-chip' + (es && es.ativo && es.modo === m.id ? ' on' : '') + '" data-a="exp-modo" data-k="' + esc(m.id) + '">' + esc(m.nome) + '</button>'; });
    h += '</div><div style="display:flex;gap:6px;margin:10px 0;flex-wrap:wrap"><button class="rvv-bt" data-a="exp-montar">' + I("voltar", 15) + ' Montar</button>' +
      '<button class="rvv-bt' + (es && es.cotas ? ' on' : '') + '" data-a="exp-cotas">' + I("medir", 15) + ' Cotas</button></div>' +
      '<p style="font-size:11px;color:#8fa3b8">' + (i.auto ? 'O arquivo não traz afastamentos: os pavimentos se afastam uns dos outros. ' : '') + 'Toque numa peça para ver a marca, a seção, os furos e a ficha.</p>';
    return h;
  }
  function mostrarBotaoExplodir() {
    var b = document.querySelector('#rvv-barra [data-f="explodir"]'); if (!b) return false;
    var i = B().explodirInfo ? B().explodirInfo() : null, tem = !!(i && i.modos && i.modos.length);
    b.hidden = !tem; return tem;
  }
  /* a ficha da peça: imagem do endereço do carimbo, zoom (+, −, roda) e arrasto; sem rede, o recado diz qual é a ficha */
  function abrirFicha(fi) {
    var old = $("rvv-ficha"); if (old) old.remove();
    var ov = document.createElement("div"); ov.id = "rvv-ficha";
    ov.innerHTML = '<div class="topo"><b>' + esc(fi.rotulo) + '</b><button class="rvv-bt" data-fi="menos" aria-label="Afastar">−</button><button class="rvv-bt" data-fi="mais" aria-label="Aproximar">+</button>' +
      '<button class="rvv-bt" data-fi="ajustar">Ajustar</button><button class="rvv-bt pri" data-fi="fechar">Fechar</button></div><div class="palco"><img alt=""></div><div class="erro" hidden></div>';
    $("rvfull").appendChild(ov);
    var palco = ov.querySelector(".palco"), img = ov.querySelector("img"), er = ov.querySelector(".erro"), v = { s: 1, tx: 0, ty: 0 };
    function pintar() { img.style.transform = "translate(" + v.tx + "px," + v.ty + "px) scale(" + v.s + ")"; }
    function ajustar() {
      if (!img.naturalWidth) return;
      var s = Math.min(palco.clientWidth / img.naturalWidth, palco.clientHeight / img.naturalHeight, 1) || 1;
      v.s = s; v.tx = (palco.clientWidth - img.naturalWidth * s) / 2; v.ty = (palco.clientHeight - img.naturalHeight * s) / 2; pintar();
    }
    function zoom(k, cx, cy) { var s2 = Math.max(0.05, Math.min(12, v.s * k)), f = s2 / v.s; v.tx = cx - (cx - v.tx) * f; v.ty = cy - (cy - v.ty) * f; v.s = s2; pintar(); }
    img.onload = ajustar;
    img.onerror = function () {
      er.innerHTML = "<b>Não consegui abrir a ficha pela rede.</b><br>" + esc(fi.titulo) + (fi.pagina ? ", página " + esc(fi.pagina) : "") + ". Confira a conexão e tente de novo.";
      er.hidden = false;
    };
    img.src = fi.url;
    ov.addEventListener("click", function (e) {
      var b = e.target.closest("[data-fi]"); if (!b) return; var a = b.getAttribute("data-fi");
      if (a === "fechar") ov.remove(); else if (a === "ajustar") ajustar();
      else zoom(a === "mais" ? 1.4 : 1 / 1.4, palco.clientWidth / 2, palco.clientHeight / 2);
    });
    palco.addEventListener("wheel", function (e) { e.preventDefault(); var r = palco.getBoundingClientRect(); zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    var p0 = null;
    palco.addEventListener("pointerdown", function (e) { p0 = { x: e.clientX, y: e.clientY, tx: v.tx, ty: v.ty }; try { palco.setPointerCapture(e.pointerId); } catch (e1) {} });
    palco.addEventListener("pointermove", function (e) { if (!p0) return; v.tx = p0.tx + e.clientX - p0.x; v.ty = p0.ty + e.clientY - p0.y; pintar(); });
    palco.addEventListener("pointerup", function () { p0 = null; });
  }

  // ---- 4D ----
  function folha4D() {
    var s = st.simCel; if (!s) return cabecalho("Obra no tempo") + '<p>Este link não trouxe cronograma.</p>';
    var h = cabecalho(I("calendario", 17) + " Obra no tempo");
    h += '<div style="font-size:13px;margin-bottom:6px"><b data-a="4d-data"></b> <span data-a="4d-dia" style="color:#9fb2c8"></span></div>';
    h += '<input type="range" min="0" max="' + (s.eixo.dias.length - 1) + '" value="' + st.dia4d + '" data-a="4d-slider" style="width:100%;accent-color:#f59e0b">';
    h += '<div style="display:flex;gap:6px;margin:8px 0;flex-wrap:wrap"><button class="rvv-bt" data-a="4d-play">' + I("avancar", 15) + ' Animar</button>' +
      '<button class="rvv-bt" data-a="4d-hoje">Hoje</button>' +
      '<button class="rvv-bt' + (st.op4d.futuro === "fantasma" ? " on" : "") + '" data-a="4d-fantasma">Mostrar o que falta (fantasma)</button>' +
      '<button class="rvv-bt" data-a="4d-sair">Sair do 4D</button></div>';
    h += '<div data-a="4d-leg" style="font-size:12px;line-height:1.6"></div>';
    if (s.naoLocalizadas) h += '<p style="font-size:11px;color:#f0b94a">' + s.naoLocalizadas + ' peça(s) do cronograma não estão neste modelo.</p>';
    h += '<p style="font-size:11px;color:#8fa3b8">As cores seguem o cronograma de quem enviou: âmbar = em execução, roxo = no caminho crítico, vermelho = atrasado; sem cor = pronto.</p>';
    /* o CRONOGRAMA em lista — etapa, datas e situação no dia escolhido.
       ⚠ sem valor nenhum: o link nunca traz custo (rvnuvem.cronoParaLink),
       e o % é de prazo/avanço lançado, não de dinheiro */
    h += '<div class="rvv-rot">Cronograma — etapas no dia escolhido</div><div data-a="4d-etapas"></div>';
    return h;
  }
  function etapas4D(s, est) {
    var M = global.BIM4DSim, ats = (s.atividades || []).filter(function (a) { return a && !a.sub && !a.estimado && a.inicio; })
      .slice().sort(function (a, b) { return a.inicio < b.inicio ? -1 : a.inicio > b.inicio ? 1 : 0; }).slice(0, 80);
    if (!ats.length) return '<p style="font-size:12px;color:#9fb2c8">O cronograma deste link não tem etapas com data.</p>';
    var cor = { execucao: "#f59e0b", atrasado: "#ef4444", concluido: "#22c55e", futuro: "#64748b" };
    return ats.map(function (a) {
      var e = (est && est.porAtv && est.porAtv[a.id]) || {}, pct = e.pctReal != null ? e.pctReal : e.pctPlan;
      return '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 2px;border-bottom:1px solid #1d3550;font-size:12px">' +
        '<span style="flex:none;width:9px;height:9px;border-radius:50%;margin-top:4px;background:' + (cor[e.estado] || "#64748b") + '"></span>' +
        '<div style="min-width:0;flex:1"><b>' + esc(a.nome) + '</b>' + (a.marco ? ' <span style="color:#a78bfa">(marco)</span>' : '') +
        '<small style="display:block;color:#8fa3b8">' + esc(M.br(a.inicio)) + (a.termino && a.termino !== a.inicio ? ' a ' + esc(M.br(a.termino)) : '') +
        ' · ' + esc(M.ROTULO[e.estado] || e.estado || "") + (pct != null && isFinite(pct) ? ' · ' + Math.round(pct * 100) + '%' + (e.pctReal != null ? ' feito' : ' previsto') : '') + '</small></div></div>';
    }).join("");
  }
  function ligar4D() { st.em4d = true; aplicar4D(); }
  function aplicar4D() {
    var s = st.simCel; if (!s || !global.BIM4DSim) return;
    var M = global.BIM4DSim, d = s.eixo.dias[Math.max(0, Math.min(s.eixo.dias.length - 1, st.dia4d))].data;
    var est = M.estadoEm(s, d), cena = M.cena(s, est, st.op4d);
    st.est4d = est;
    B().aplicar4DSim({ ocultos: cena.ocultos, pinturas: cena.pinturas });
    var f = $("rvv-folha"); if (!f) return;
    var q = function (a) { return f.querySelector('[data-a="' + a + '"]'); };
    if (q("4d-data")) q("4d-data").textContent = est.br || d;
    if (q("4d-dia")) q("4d-dia").textContent = (est.diaSemana || "") + (est.motivoNaoUtil ? " · " + est.motivoNaoUtil : "");
    if (q("4d-leg")) q("4d-leg").innerHTML = (cena.legenda || []).map(function (l) {
      return '<span style="display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;background:' + (l.cor || "#e5e7eb") + '"></span>' + esc(l.rotulo) + ': <b>' + l.n + '</b>';
    }).join("<br>") + (est.marcos && est.marcos.length ? '<br>' + est.marcos.map(function (m) { return (m.atingido ? "✓ " : "◇ ") + esc(m.nome); }).join(" · ") : "");
    if (q("4d-etapas")) q("4d-etapas").innerHTML = etapas4D(s, est);
  }
  function sair4D() {
    st.em4d = false; if (st.play) { clearInterval(st.play); st.play = 0; }
    if (B().mostrarTudo) B().mostrarTudo();
  }
  function diaHoje() {
    var s = st.simCel; if (!s) return 0;
    var hoje = new Date(), h = hoje.getFullYear() + "-" + ("0" + (hoje.getMonth() + 1)).slice(-2) + "-" + ("0" + hoje.getDate()).slice(-2);
    var i = s.eixo.idx && s.eixo.idx[h]; if (i != null) return i;
    return h < s.eixo.dias[0].data ? 0 : s.eixo.dias.length - 1;
  }

  // ---- Apontamentos ----
  function folhaNotas() {
    var h = cabecalho(I("nota", 17) + " Apontamentos de campo");
    h += '<button class="rvv-bt pri" data-a="nota-nova" style="width:100%;justify-content:center;padding:11px">' + I("mais", 16) + ' Novo apontamento (toque no modelo)</button>';
    h += '<p style="font-size:11.5px;color:#8fa3b8;margin:8px 0">Quem tem este link vê os apontamentos. Eles vão para a obra de quem enviou.</p>';
    h += '<div data-a="notas-lista"><p style="font-size:12.5px;color:#9fb2c8">Carregando…</p></div>';
    return h;
  }
  function carregarNotas(soPinos) {
    var tk = st.token;
    return Promise.all([buscarJson(u("/rv/notas/" + tk), "/rv/notas/" + tk).catch(function () { return null; }), filaLer(tk)]).then(function (rs) {
      if (!st || st.token !== tk) return;
      var j = rs[0];
      if (j) st.notas = j.notas || [];
      st._notasOffline = !j || !!j._offline;
      /* o que JÁ está no servidor sai da fila (a resposta se perdeu, mas chegou) */
      var noServ = {}; (st.notas || []).forEach(function (n) { if (n.cid) noServ[n.cid] = 1; });
      st.fila = (rs[1] || []).filter(function (it) { if (noServ[it.nota.cid]) { filaTirar(tk, it.nota.cid); return false; } return true; });
      pintarFila();
      if (!soPinos) listarNotas(st._notasOffline);
    });
  }
  function desenharPinos() {
    var tipos = { problema: 0xdc2626, duvida: 0x2563eb, obs: 0xf59e0b, revisao: 0x7c3aed };
    B().pinos((st.notas || []).map(function (n, i) {
      return { id: n.id, p: n.ponto, rotulo: String(i + 1), cor: tipos[n.tipo] || 0xf59e0b };
    }).concat((st.fila || []).map(function (it) {
      /* o que espera sinal: cinza com reticências (vermelho se foi recusado) */
      return { id: "fila-" + it.nota.cid, p: it.nota.ponto, rotulo: "…", cor: it.erro ? 0xdc2626 : 0x64748b };
    })));
  }
  function listarNotas(offline) {
    var box = document.querySelector('#rvv-folha [data-a="notas-lista"]'); if (!box) return;
    var ns = st.notas || [], fl = st.fila || [];
    var h = offline ? '<p style="font-size:11.5px;color:#f0b94a">Sem internet: mostrando o que este aparelho guardou.</p>' : "";
    var pend = fl.filter(function (x) { return !x.erro; }).length;
    if (pend) h += '<div class="rvv-fila" data-a="fila-aviso"><b>' + pend + (pend === 1 ? ' apontamento guardado' : ' apontamentos guardados') + ' neste aparelho</b> — ' + (pend === 1 ? 'vai' : 'vão') + ' sozinho' + (pend === 1 ? '' : 's') + ' quando o sinal voltar, com este link aberto. ' +
      '<button class="rvv-bt" data-a="fila-enviar" style="margin-top:6px">' + I("ciclo", 14) + ' Tentar agora</button></div>';
    fl.forEach(function (it) {
      var n = it.nota;
      h += '<div class="rvv-lin" data-a="fila-ir" data-cid="' + esc(n.cid) + '"><b style="width:28px;text-align:center">' + I(it.erro ? "alerta" : "relogio", 18) + '</b>' +
        '<div style="min-width:0"><b>' + esc(RV().rotuloTipo(n.tipo)) + '</b> — ' + esc(n.texto) +
        '<small' + (it.erro ? ' style="color:#fca5a5"' : '') + '>' + (it.erro ? 'Não enviado: ' + esc(it.erro) : 'Esperando sinal · guardado ' + esc(RV().tempoRelativo(it.guardado))) + (n.foto ? ' · com foto' : '') + '</small>' +
        (it.erro ? '<button class="rvv-bt" data-a="fila-descartar" data-cid="' + esc(n.cid) + '" style="margin-top:6px">' + I("lixeira", 14) + ' Descartar</button>' : '') + '</div></div>';
    });
    if (!ns.length && !fl.length) h += '<p style="font-size:12.5px;color:#9fb2c8">Nenhum apontamento ainda.</p>';
    ns.forEach(function (n, i) {
      h += '<div class="rvv-lin" data-a="nota-ir" data-i="' + i + '">' +
        (n.foto ? '<img class="rvv-nota-foto" alt="" src="' + esc(u("/rv/nf/" + st.token + "/" + n.id)) + '">' : '<b style="width:28px;text-align:center">' + (i + 1) + '</b>') +
        '<div style="min-width:0"><b>' + (i + 1) + '. ' + esc(RV().rotuloTipo(n.tipo)) + '</b> — ' + esc(n.texto) +
        '<small>' + esc(n.autor) + ' · ' + esc(RV().tempoRelativo(n.criado)) + (n.elemento ? ' · ' + esc(n.elemento) : '') + '</small>' +
        (n.tipo === "revisao" ? '<small style="color:' + (n.situacao === "recusada" ? '#fca5a5' : n.situacao === "pendente" || !n.situacao ? '#fcd34d' : '#86efac') + '">Situação: <b>' + esc(RV().rotuloSituacao(n.situacao)) + '</b>' + (n.resposta ? ' — ' + esc(n.resposta) : '') + '</small>' : '') + '</div></div>';
    });
    box.innerHTML = h;
  }
  function comecarApontar() {
    /* ⚠ com a trena ligada o toque vira PONTO DE MEDIDA e o apontamento nunca
       recebia o toque — a pessoa tocava no modelo e nada acontecia */
    if (st.medindo) ligarMedir(false);
    st.apontando = true;
    var f = $("rvv-folha"); if (f) f.style.display = "none";
    recado("Toque no ponto do modelo onde fica o apontamento.", false);
    B().aoTocar(function (pt) {
      if (!st.apontando) return;
      if (!pt) { recado("Toque em cima de uma peça do modelo.", true); comecarApontar(); return; }
      formNota(pt);
    });
  }
  function cancelarApontar() { st.apontando = false; if (B().aoTocar) B().aoTocar(null); }
  function formNota(pt) {
    st.apontando = false; recado("");
    var g = guest();
    var f = $("rvv-folha"); f.style.display = "block"; st.folha = "notas"; marcarBarra();
    var tipos = RV().TIPOS_NOTA.map(function (t, i) { return '<button class="rvv-chip' + (i === 0 ? ' on' : '') + '" data-a="nota-tipo" data-k="' + t.id + '">' + esc(t.rotulo) + '</button>'; }).join("");
    f.innerHTML = cabecalho(I("nota", 17) + " Novo apontamento") +
      (pt.nome ? '<div style="font-size:12.5px;color:#9fb2c8;margin-bottom:6px">Em: <b>' + esc(pt.nome) + '</b></div>' : '') +
      '<div class="rvv-chips">' + tipos + '</div>' +
      '<textarea class="rvv-inp" data-a="nota-texto" rows="3" maxlength="1000" placeholder="O que você viu? (ex.: fissura na viga, cano passando aqui)"></textarea>' +
      '<div class="rvv-rot">Foto (opcional)</div>' +
      '<label class="rvv-bt" style="justify-content:center;padding:10px 14px">' + I("camera", 16) + ' <span data-a="nota-foto-rot">Tirar ou escolher foto</span>' +
      '<input type="file" accept="image/*" capture="environment" data-a="nota-foto" style="display:none"></label>' +
      '<img data-a="nota-foto-prev" alt="" style="display:none;max-height:90px;border-radius:8px;margin-top:8px">' +
      '<div class="rvv-rot">Seu nome</div><input class="rvv-inp" data-a="nota-autor" maxlength="60" value="' + esc(g.nome || "") + '" placeholder="Como quem enviou vai te identificar">' +
      /* quem aponta não tem o OrçaPRO e não aceitou termo nenhum: diz na hora
         para onde vão o nome e a foto, e onde ler a regra (Política, 4.3) */
      '<div style="font-size:11px;color:#8fa3b8;margin-top:8px;line-height:1.4">O texto, a foto e o seu nome ficam com quem enviou o link e com quem tem o link, e são apagados quando o link vence. <a href="documentos/POLITICA-DE-PRIVACIDADE.txt" target="_blank" rel="noopener" style="color:#7dd3fc">Política de privacidade</a></div>' +
      '<div style="display:flex;gap:8px;margin-top:12px"><button class="rvv-bt pri" data-a="nota-enviar" style="flex:1;justify-content:center;padding:11px">' + I("enviar", 16) + ' Enviar</button><button class="rvv-bt" data-a="fechar-folha">Cancelar</button></div>';
    st.notaPt = pt; st.notaTipo = "obs"; st.notaCid = "";
    B().pinos((st.notas || []).map(function (n, i) { return { id: n.id, p: n.ponto, rotulo: String(i + 1) }; }).concat([{ id: "novo", p: pt.p, rotulo: "novo", cor: 0x22c55e }]));
  }
  /* ---------------- pedir revisão da peça tocada ----------------
     Mesmo caminho do apontamento (fila sem sinal, cid, sem duplicar). "Mudar de posição": toque no lugar novo e ajuste com
     as setas; a peça fantasma e a distância aparecem na hora. ⚠ O lugar é marcado no chão (x e z); a altura só muda pelas
     setas de subir/descer — o toque numa parede alta não pode "jogar" a bacia para cima. */
  var PASSO_AJUSTE = 0.05;
  function formRevisao() {
    var pc = st.pecaTocada; if (!pc || !pc.p || !pc.p.uid) return;
    var cx = B().apoiarCaixa([pc.p.uid]); if (!cx) return recado("Não achei a peça na tela. Toque nela de novo.", true);
    fecharCard(); fecharFolha(); levarParaRA();
    /* o ponto do pedido é o meio da peça: o cartão não traz o ponto do toque */
    var nome = nomePeca(pc.el, pc.p);
    st.rev = { pt: { p: [(cx.min[0] + cx.max[0]) / 2, (cx.min[1] + cx.max[1]) / 2, (cx.min[2] + cx.max[2]) / 2], chave: (pc.el && pc.el.chave) || "", nome: nome },
      uid: pc.p.uid, nome: nome, acao: "mudar", desloc: null, texto: "", autor: "" };
    st.notaCid = "";
    pintarRevisao();
  }
  function fantasmaRevisao() {
    var r = st.rev; if (!B().revisaoFantasma) return null;
    if (!r) return B().revisaoFantasma(null);
    if (r.acao === "outra") return B().revisaoFantasma(null);
    return B().revisaoFantasma({ uids: [r.uid], acao: r.acao, desloc: r.desloc, rotulo: r.acao === "mudar" ? (r.desloc ? RV().textoDeslocamento(r.desloc) || "mesmo lugar" : "") : RV().rotuloAcao(r.acao) });
  }
  function guardarCamposRevisao() {
    var f = $("rvv-folha"), t = f && f.querySelector('[data-a="nota-texto"]'), a = f && f.querySelector('[data-a="nota-autor"]');
    if (st.rev && t) st.rev.texto = t.value; if (st.rev && a) st.rev.autor = a.value;
  }
  /* Em dois passos: no 1º a folha é baixa (o que fazer e o lugar novo), para a peça fantasma ficar à vista enquanto se
     ajusta; no 2º, explicação, foto e nome. */
  function pintarRevisao() {
    var r = st.rev; if (!r) return;
    var g = guest(), f = $("rvv-folha"); f.style.display = "block"; st.folha = "notas"; marcarBarra();
    var cab = cabecalho(I("ciclo", 17) + " Pedir revisão") +
      '<div style="font-size:12.5px;color:#9fb2c8;margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Em: <b>' + esc(r.nome) + '</b></div>';
    function seta(k, rot) { return '<button class="rvv-bt" data-a="rev-seta" data-k="' + k + '" style="justify-content:center">' + rot + '</button>'; }
    if (!r.passo2) {
      var chips = RV().ACOES_REVISAO.map(function (a) { return '<button class="rvv-chip' + (a.id === r.acao ? ' on' : '') + '" data-a="rev-acao" data-k="' + a.id + '">' + esc(a.rotulo) + '</button>'; }).join("");
      var mudar = r.acao !== "mudar" ? "" : '<div style="margin:8px 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button class="rvv-bt' + (r.desloc ? '' : ' pri') + '" data-a="rev-tocar">' + I("alvo", 14) + (r.desloc ? ' Outro lugar' : ' Tocar no lugar novo') + '</button>' +
        (r.desloc ? '<span style="font-size:12.5px;color:#cbd8e6">Lugar novo: <b>' + esc(RV().textoDeslocamento(r.desloc) || "mesmo lugar") + '</b></span>' : '') + '</div>' +
        (r.desloc ? '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">' + seta("esq", "◀ esquerda") + seta("longe", "▲ longe") + seta("dir", "direita ▶") + seta("desce", "descer") + seta("perto", "▼ perto") + seta("sobe", "subir") + '</div>' : '');
      f.innerHTML = cab + '<div class="rvv-chips">' + chips + '</div>' + mudar +
        '<div style="display:flex;gap:8px;margin-top:10px"><button class="rvv-bt pri" data-a="rev-continuar" style="flex:1;justify-content:center;padding:11px">Continuar ' + I("avancar", 15) + '</button><button class="rvv-bt" data-a="rev-cancelar">Cancelar</button></div>';
    } else {
      f.innerHTML = cab +
        '<div style="font-size:13px;margin-bottom:6px"><b>' + esc(RV().textoRevisao({ acao: r.acao, desloc: r.desloc })) + '</b></div>' +
        '<textarea class="rvv-inp" data-a="nota-texto" rows="2" maxlength="1000" placeholder="Explique o que você quer (opcional)">' + esc(r.texto) + '</textarea>' +
        /* na RA a câmera já está em uso pela própria RA: abrir outra para a foto encerraria a sessão */
        (emRA() ? '<div style="font-size:11.5px;color:#8fa3b8;margin-top:8px">Para anexar foto, saia da realidade aumentada e toque na peça.</div>' :
        '<div class="rvv-rot">Foto (opcional)</div>' +
        '<label class="rvv-bt" style="justify-content:center;padding:10px 14px">' + I("camera", 16) + ' <span data-a="nota-foto-rot">Tirar ou escolher foto</span>' +
        '<input type="file" accept="image/*" capture="environment" data-a="nota-foto" style="display:none"></label>' +
        '<img data-a="nota-foto-prev" alt="" style="display:none;max-height:90px;border-radius:8px;margin-top:8px">') +
        '<div class="rvv-rot">Seu nome</div><input class="rvv-inp" data-a="nota-autor" maxlength="60" value="' + esc(r.autor || g.nome || "") + '" placeholder="Como quem enviou vai te identificar">' +
        '<div style="font-size:11px;color:#8fa3b8;margin-top:8px;line-height:1.4">O pedido, a foto e o seu nome vão para quem enviou o link. Nada muda no projeto sem a aprovação de quem projeta. <a href="documentos/POLITICA-DE-PRIVACIDADE.txt" target="_blank" rel="noopener" style="color:#7dd3fc">Política de privacidade</a></div>' +
        '<div style="display:flex;gap:8px;margin-top:12px"><button class="rvv-bt pri" data-a="rev-enviar" style="flex:1;justify-content:center;padding:11px">' + I("enviar", 16) + ' Enviar pedido</button><button class="rvv-bt" data-a="rev-voltar">Voltar</button></div>';
    }
    fantasmaRevisao();
  }
  function tocarDestino() {
    guardarCamposRevisao();
    var f = $("rvv-folha"); if (f) f.style.display = "none";
    st.apontando = true;
    recado("Toque no lugar onde a peça deve ficar.", false);
    B().aoTocar(function (pt) {
      if (!st.apontando || !st.rev) return;
      st.apontando = false;
      if (!pt) { recado("Toque em cima do chão, de uma parede ou de uma peça.", true); return tocarDestino(); }
      var c = B().apoiarCaixa([st.rev.uid]); if (!c) return;
      var d = [pt.p[0] - (c.min[0] + c.max[0]) / 2, 0, pt.p[2] - (c.min[2] + c.max[2]) / 2];
      st.rev.desloc = d.map(function (v) { return Math.round(v * 100) / 100; });
      recado(""); pintarRevisao(); enquadrarRevisao(c, st.rev.desloc);
    });
  }
  /* de cima, com a peça e o lugar novo na metade de cima da tela (a folha cobre a de baixo) */
  function enquadrarRevisao(c, d) {
    if (emRA()) return;   /* quem move a câmera na RA é a pessoa */
    var m = [(c.min[0] + c.max[0]) / 2 + d[0] / 2, (c.min[1] + c.max[1]) / 2, (c.min[2] + c.max[2]) / 2 + d[2] / 2];
    var t = Math.max(1.4, Math.abs(d[0]), Math.abs(d[2]));
    B().aplicarVista({ camera: { pos: [m[0], m[1] + t * 3.4, m[2] + t * 2.6], alvo: [m[0], m[1], m[2] + t * 0.75], up: [0, 1, 0], fov: 50, orto: false } });
  }
  /* as setas andam no eixo do modelo mais parecido com o "lado" de quem olha */
  function ajustarRevisao(k) {
    var r = st.rev; if (!r || !r.desloc) return;
    guardarCamposRevisao();
    var cam = null; try { cam = B().estadoVista && B().estadoVista().camera; } catch (e) {}
    var fx = cam ? cam.alvo[0] - cam.pos[0] : 0, fz = cam ? cam.alvo[2] - cam.pos[2] : -1;
    var f = Math.abs(fx) > Math.abs(fz) ? [fx > 0 ? 1 : -1, 0, 0] : [0, 0, fz > 0 ? 1 : -1], dd = [-f[2], 0, f[0]];
    var v = k === "longe" ? f : k === "perto" ? [-f[0], 0, -f[2]] : k === "dir" ? dd : k === "esq" ? [-dd[0], 0, -dd[2]] : k === "sobe" ? [0, 1, 0] : [0, -1, 0];
    r.desloc = r.desloc.map(function (x, i) { return Math.round((x + v[i] * PASSO_AJUSTE) * 100) / 100; });
    pintarRevisao();
  }
  function fecharRevisao() {
    if (st.rev && st.apontando) { st.apontando = false; if (B().aoTocar) B().aoTocar(null); }
    st.rev = null;
    if (B().revisaoFantasma) B().revisaoFantasma(null);
  }

  /* foto do celular vira JPEG ≤ 1280 px e ≤ 700 KB antes de sair do aparelho */
  function comprimirFoto(arq) {
    return new Promise(function (ok, falha) {
      if (!arq) return ok("");
      var fr = new FileReader();
      fr.onerror = function () { falha(new Error("não consegui ler a foto")); };
      fr.onload = function () {
        var im = new Image();
        im.onerror = function () { falha(new Error("a foto não abriu")); };
        im.onload = function () {
          var mx = 1280, r = Math.min(1, mx / Math.max(im.width, im.height)), cv = document.createElement("canvas");
          cv.width = Math.round(im.width * r); cv.height = Math.round(im.height * r);
          cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
          var q = 0.72, d = cv.toDataURL("image/jpeg", q);
          while (d.length * 0.75 > RV().MAX_FOTO && q > 0.3) { q -= 0.12; d = cv.toDataURL("image/jpeg", q); }
          if (d.length * 0.75 > RV().MAX_FOTO) { cv.width = Math.round(cv.width / 2); cv.height = Math.round(cv.height / 2); cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); d = cv.toDataURL("image/jpeg", 0.6); }
          ok(d);
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(arq);
    });
  }
  function enviarNota() {
    var f = $("rvv-folha"), q = function (a) { return f.querySelector('[data-a="' + a + '"]'); };
    var rv = st.rev;
    var campoFoto = q("nota-foto");   /* na RA o campo não existe: abrir a câmera encerraria a sessão */
    var texto = q("nota-texto").value, autor = q("nota-autor").value, arq = campoFoto && campoFoto.files && campoFoto.files[0];
    var bt = q(rv ? "rev-enviar" : "nota-enviar"); bt.disabled = true; bt.textContent = "Enviando…";
    var tk = st.token, nota = null;
    comprimirFoto(arq).then(function (foto) {
      var pt = rv ? rv.pt : st.notaPt;
      if (!st.notaCid) st.notaCid = novoCid();
      nota = { texto: texto, autor: autor, tipo: st.notaTipo, ponto: pt.p, elemento: pt.nome || "",
        /* a chave vai no formato do COMPUTADOR — é lá que o apontamento vira ponto de vista */
        chave: pt.chave ? RV().traduzir(pt.chave, st.inverso) : "", foto: foto, cid: st.notaCid };
      if (rv) {
        nota.tipo = "revisao"; nota.revisao = { acao: rv.acao, desloc: rv.acao === "mudar" ? rv.desloc : null };
        if (String(nota.texto).trim().length < 2) nota.texto = RV().textoRevisao(nota.revisao);
      }
      var erro = RV().validarNota(nota);
      if (erro) throw new Error(erro);
      guest({ nome: String(autor).trim() });
      return postarNota(tk, nota);
    }).then(function (r) {
      /* ⚠ A FOLHA ANTES DO RECADO: abrirFolha começa com recado("") — na
         ordem antiga o "Apontamento enviado" era apagado no mesmo instante e
         a pessoa nunca via a confirmação */
      if (r.ok) {
        st.notaCid = "";
        if (rv) fecharRevisao();
        abrirFolha("notas");
        recado(rv ? "Pedido de revisão enviado. A resposta aparece aqui, em Apontar." : "Apontamento enviado. Quem compartilhou o projeto vai ver na obra.", false);
        return;
      }
      if (!r.temporario) throw new Error(r.erro);
      var item = { nota: nota, guardado: Date.now() };
      return filaGravar(tk, item).then(function () {
        st.notaCid = "";
        if (rv) fecharRevisao();
        /* na memória JÁ, não quando a lista do servidor voltar: sem sinal essa
           volta demora (cai no cache), e até lá o selo e a lista diziam 0 */
        st.fila = (st.fila || []).filter(function (x) { return x.nota.cid !== nota.cid; }).concat([item]);
        pintarFila();
        abrirFolha("notas");
        recado(r.rede ? "Sem sinal: o apontamento ficou guardado neste aparelho e vai sozinho quando a internet voltar, com este link aberto."
          : "Não deu para confirmar o envio (" + r.erro + "): o apontamento ficou guardado neste aparelho e vai sozinho na próxima tentativa.", false);
        _filaEspera = 15000; agendarFila(_filaEspera);
      }, function () {
        throw new Error("Sem sinal agora, e este navegador não deixou guardar o apontamento no aparelho. Tente de novo quando tiver sinal (o texto continua aqui).");
      });
    }).catch(function (e) {
      bt.disabled = false; bt.innerHTML = I("enviar", 16) + " Enviar";
      recado(e.message, true);
    });
  }
  function guest(novo) {
    var g = {}; try { g = JSON.parse(localStorage.getItem("orcapro:rv:guest") || "{}"); } catch (e) {}
    if (novo) { for (var k in novo) if (novo[k]) g[k] = novo[k]; try { localStorage.setItem("orcapro:rv:guest", JSON.stringify(g)); } catch (e) {} }
    return g;
  }

  // ---- Mais ----
  function folhaMais() {
    var h = cabecalho(I("mais", 17) + " Mais");
    if (st.ativo) h += '<div class="rvv-lin" data-a="ativo-abrir"><span>' + I("etiqueta", 18) + '</span><div><b>Ficha do equipamento</b><small>O da etiqueta que você leu</small></div></div>';
    h += '<div class="rvv-lin" data-a="enquadrar"><span>' + I("alvo", 18) + '</span><div><b>Enquadrar o projeto</b></div></div>';
    h += '<div class="rvv-lin" data-a="reuniao"><span>' + I("pessoas", 18) + '</span><div><b>Reunião no modelo</b><small>Todos com este link se veem dentro do projeto</small></div></div>';
    var m = st.man || {};
    if (st.placa) {
      var vg = visitanteGuardado();
      h += '<div class="rvv-rot">Placa da obra</div><div style="font-size:12.5px;line-height:1.5;color:#cbd8e6">Você entrou como <b>' + esc(vg.nome || "visitante") + '</b>.' +
        '<br><button class="rvv-bt" data-a="placa-sair" style="margin-top:8px">' + I("voltar", 15) + ' Sair deste aparelho</button>' +
        '<div style="font-size:11px;color:#8fa3b8;margin-top:4px">Para celular emprestado: apaga a senha, o cadastro e o modelo guardados aqui.</div></div>';
    }
    h += '<div class="rvv-rot">Sobre este link</div><div style="font-size:12.5px;line-height:1.5;color:#cbd8e6">' +
      (st.dados && st.dados.marca && st.dados.marca.empresa ? 'Enviado por <b>' + esc(st.dados.marca.empresa) + '</b><br>' : '') +
      (m.expira ? 'Vale até ' + new Date(m.expira).toLocaleDateString("pt-BR") + ' às ' + new Date(m.expira).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) + '<br>' : '') +
      (st.guardado ? I("check", 13) + ' Guardado neste aparelho: abre sem internet até vencer.' : 'Ainda não guardado neste aparelho para uso sem internet.') +
      '<br><a href="documentos/POLITICA-DE-PRIVACIDADE.txt" target="_blank" rel="noopener" style="color:#7dd3fc">Política de privacidade</a></div>';
    return h;
  }

  /* ---------------- ficha da peça (toque) ---------------- */
  function fecharCard() { var c = $("rvv-card"); if (c) { c.style.display = "none"; c.innerHTML = ""; } }
  function aoTocarPeca(p) {
    if (st.apontando) return;
    /* ⚠ com a Prancha Viva por cima, o toque na peça é DELA (o cartão dela, com o mesmo GUID): o cartão do visor abria
       atrás dela e reaparecia ao fechar, com a peça de um toque antigo */
    try { if (global.PranchaVivaUI && global.PranchaVivaUI.aberto()) return; } catch (ePv) {}
    recado("");
    if (!p) { fecharCard(); return; }
    fecharFolha(); fecharAtivo();
    levarParaRA();
    var el = null, els = B().elementos || [];
    for (var i = 0; i < els.length; i++) if (els[i].uid === p.uid) { el = els[i]; break; }
    var q = (el && el.qto) || p.qto || {};
    var linhas = [];
    function ln(r, v) { if (v != null && v !== "") linhas.push('<tr><td>' + r + '</td><td>' + esc(v) + '</td></tr>'); }
    ln("Tipo", (el && el.nome) || p.tipo);
    var titulo = nomeFamilia(el) || (el && el.nome) || p.nome || "";
    var fm = nomeFamilia(el) || (typeof p.familia === "string" ? p.familia : "");
    if (fm && fm !== titulo) ln("Família", fm);
    ln("Disciplina", el && el.disciplina ? el.disciplina.charAt(0).toUpperCase() + el.disciplina.slice(1) : "");
    ln("Pavimento", el && el.pavimento);
    ln("Etapa", (el && el.etapa) || p.etapa);
    ln("Fase", (el && el.fase) || p.fase);
    if (q.comprimento > 0) ln("Comprimento", q.comprimento.toFixed(2).replace(".", ",") + " m");
    if (q.area > 0) ln("Área", q.area.toFixed(2).replace(".", ",") + " m²");
    if (q.volume > 0) ln("Volume", q.volume.toFixed(3).replace(".", ",") + " m³");
    if (st.em4d && st.est4d && st.simCel) {
      var ae = null; (st.simCel.elementos || []).forEach(function (x) { if (x.id === p.uid) ae = x; });
      var at = ae && ae.atv != null && st.simCel.porId[ae.atv] != null ? st.simCel.atividades[st.simCel.porId[ae.atv]] : null;
      if (at) { var s4 = st.est4d.porAtv[at.id]; ln("Cronograma", at.nome + " · " + (global.BIM4DSim.ROTULO[s4 && s4.estado] || (s4 && s4.estado) || "") + " (" + global.BIM4DSim.br(at.inicio) + " a " + global.BIM4DSim.br(at.termino) + ")"); }
    }
    /* A VOLUMETRIA (03/11/2026): a peça que traz os carimbos mostra marca, seção, comprimento, furos, ligações e a ficha */
    var vol = null;
    try { var dp = el && B().dadosPeca ? B().dadosPeca(el.uid) : null; vol = dp && global.PranchaViva && global.PranchaViva.volInfo ? global.PranchaViva.volInfo(dp) : null; } catch (eV) { vol = null; }
    if (vol) {
      ln("Marca", vol.marca); ln("Seção", vol.secao); ln("Comprimento da peça", vol.comprimentoTxt);
      ln("Furos", String(vol.nFuros)); ln("Ligações", vol.ligacoes.map(function (l) { return l.codigo + (l.tipo ? " (" + l.tipo + ")" : ""); }).join("; "));
    }
    st.pecaTocada = { p: p, el: el, vol: vol };
    var c = $("rvv-card");
    c.innerHTML = '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;margin-bottom:6px"><b style="font-size:14px">' + esc(nomePeca(el, p)) + '</b>' +
      '<button class="rvv-bt" data-a="card-fechar">' + I("fechar", 14) + '</button></div>' +
      '<table>' + linhas.join("") + '</table>' +
      /* a ficha abre por cima da página, que na RA não aparece */
      (vol && vol.ficha && !emRA() ? '<div style="margin-top:8px"><button class="rvv-bt pri" data-a="ficha-abrir" title="' + esc(vol.ficha.rotulo) + '">' + I("prancha", 14) + ' Abrir a ficha</button></div>' : '') +
      (podeVer() ? '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button class="rvv-bt' + (st.ver.iso === p.uid ? ' on' : '') + '" data-a="ver-iso">' + I("olho", 14) + ' Só esta</button>' +
        '<button class="rvv-bt" data-a="ver-oculta">Ocultar</button><button class="rvv-bt' + (st.ver.pecas[p.uid] === "transparente" ? ' on' : '') + '" data-a="ver-transp">Transparente</button></div>' : '') +
      (st.man && st.man.aceitaNotas ? '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button class="rvv-bt pri" data-a="card-revisar">' + I("ciclo", 14) + ' Pedir revisão</button>' +
        '<button class="rvv-bt" data-a="card-apontar">' + I("nota", 14) + ' Apontar nesta peça</button></div>' : '');
    c.style.display = "block";
  }

  /* ---------------- RA do Android (Scene Viewer) ----------------
     ⚠ DOIS TOQUES DE PROPÓSITO. O Chrome do Android só deixa abrir outro
     app (o do Google) de dentro de um toque do usuário; montar o .glb e
     subir leva segundos, e a navegação no fim disso seria bloqueada em
     silêncio. Então: 1º toque monta e sobe; o botão vira "Abrir"; o 2º
     toque abre. */
  function sceneViewer(modo, btn) {
    if (btn && btn.getAttribute("data-url")) { location.href = btn.getAttribute("data-url"); return; }
    var rot = btn ? btn.innerHTML : "";
    if (btn) { btn.disabled = true; btn.textContent = "Preparando o modelo para o app do Google…"; }
    setTimeout(function () {
      var r = B().arquivoRA("glb", modo);
      if (!r || !r.ok) {
        if (btn) { btn.disabled = false; btn.innerHTML = rot; }
        recado(r && r.erro === "grande" ? global.BimUsdz.mensagemGrande(r) : "Não consegui montar o modelo para a RA: " + (r && r.erro), true);
        return;
      }
      var b = r.bytes, amostra = [b.length, modo];
      for (var i = 0; i < b.length; i += 997) amostra.push(b[i]);
      var h = RV().hashCurto(amostra.join(","));
      fetch(u("/rv/glb/" + st.token + "?h=" + h), { method: "POST", headers: { "Content-Type": "model/gltf-binary" }, body: b })
        .then(function (res) { return res.json().then(function (j) { if (!res.ok) throw new Error(j.erro || "falha no envio"); return j; }); })
        .then(function (j) {
          var arq = location.origin + j.url, titulo = (st.dados && st.dados.marca && st.dados.marca.obra) || st.man.nome || "Projeto";
          var url = "intent://arvr.google.com/scene-viewer/1.0?file=" + encodeURIComponent(arq) + "&mode=ar_preferred&title=" + encodeURIComponent(titulo) +
            /* tamanho real nunca muda de escala; a maquete, só com a trava da RA desligada */
            (modo === "real" || (B().raTravada && B().raTravada()) ? "&resizable=false" : "") +
            "#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=" + encodeURIComponent(location.href) + ";end;";
          st.ultimoIntent = url;
          if (btn) { btn.disabled = false; btn.setAttribute("data-url", url); btn.innerHTML = I("avancar", 15) + " Abrir na RA do Google"; btn.classList.add("azul"); }
        })
        .catch(function (e) { if (btn) { btn.disabled = false; btn.innerHTML = rot; } recado(/fetch|Network|Load failed/i.test(e.message) ? "Sem internet: a RA do Android precisa enviar o modelo ao app do Google." : e.message, true); });
    }, 40);
  }

  /* ---------------- cliques da folha e do cartão ---------------- */
  function ligarCliques() {
    document.getElementById("rvfull").addEventListener("click", function (e) {
      var b = e.target.closest("[data-a]"); if (!b) return;
      var a = b.getAttribute("data-a");
      if (a === "fechar-folha") return fecharFolha();
      if (a === "trava") { if (B().travar) B().travar(); pintarTrava(); recado(B().travado && B().travado() ? "Câmera travada: encostar a mão não gira nem dá zoom. Toque no cadeado para destravar." : "Câmera livre.", false); return; }
      if (a === "vista-inicio") { if (B().home) B().home(); return fecharFolha(); }
      if (a === "vista") return irVista(+b.getAttribute("data-i"));
      /* disciplina e pavimento mexem na visibilidade: o "Ver como" sai antes e volta depois, senão um desfaria o outro */
      if (a === "disc") { var k = b.getAttribute("data-k"), liga = !b.classList.contains("on"); if (podeVer()) B().aparencia3d({}); B().disciplinaVisivel(k, liga); b.classList.toggle("on", liga); aplicarVer(); return; }
      if (a === "pav") { var nm = b.getAttribute("data-k"); if (podeVer()) B().aparencia3d({}); if (nm) B().isolarPavimento(nm); else B().restaurarVisibilidade(); aplicarVer(); return abrirFolha("camadas"); }
      if (a.indexOf("ver-") === 0) {
        var vk = b.getAttribute("data-k"), v = st.ver;
        if (a === "ver-apar") v.apar = vk;
        else if (a === "ver-parede") v.paredes = vk;
        else if (a === "ver-ferro") v.ferro = !v.ferro;
        else if (a === "ver-tags") { v.tags = !v.tags; if (v.tags) cameraIso(); }
        else if (a === "ver-fund") v.fund = v.fund === vk ? "normal" : vk;
        else if (a === "ver-sis") v.sisFora[vk] = !v.sisFora[vk];
        else if (a === "ver-cat") v.catFora[vk] = !v.catFora[vk];
        else {   /* a peça tocada */
          var pv = st.pecaTocada, uid = pv && pv.p && pv.p.uid; fecharCard(); if (!uid) return;
          if (a === "ver-iso") v.iso = v.iso === uid ? "" : uid; else global.RvVer.alternarPeca(v, uid, a === "ver-oculta" ? "oculta" : "transparente");
          aplicarVer();
          return recado(a === "ver-oculta" ? "Peça oculta. Toque em Ver como › Voltar tudo para ela reaparecer." : (v.iso ? "Só a peça tocada. Ver como › Voltar tudo mostra o resto." : ""), false);
        }
        aplicarVer(); return abrirFolha("camadas");
      }
      if (a === "tudo") {
        if (podeVer()) { st.ver = global.RvVer.novo(); B().aparencia3d({}); }
        (B().disciplinas() || []).forEach(function (d) { B().disciplinaVisivel(d.chave, true); });
        B().restaurarVisibilidade(); B().tetoVisitante(null); st.corte = 100; if (st.em4d) sair4D();
        try { if (B().caixaCorteAtiva && B().caixaCorteAtiva() && B().caixaCorte) B().caixaCorte(false); } catch (eCx) { /* sem caixa de corte */ }   /* o 3D recortado no ambiente do QR volta inteiro */
        aplicarVer();   /* ⚠ por último: restaurarVisibilidade acende também a parede lisa que fica escondida atrás dos blocos */
        return abrirFolha("camadas");
      }
      if (a === "4d-play") {
        if (st.play) { clearInterval(st.play); st.play = 0; b.innerHTML = I("avancar", 15) + " Animar"; return; }
        b.textContent = "Pausar";
        st.play = setInterval(function () {
          var s = st.simCel; if (!s) return;
          do { st.dia4d++; } while (st.dia4d < s.eixo.dias.length - 1 && !s.eixo.dias[st.dia4d].util);
          if (st.dia4d >= s.eixo.dias.length - 1) { st.dia4d = s.eixo.dias.length - 1; clearInterval(st.play); st.play = 0; }
          var sl = document.querySelector('#rvv-folha [data-a="4d-slider"]'); if (sl) sl.value = st.dia4d;
          aplicar4D();
        }, 260);
        return;
      }
      if (a === "4d-hoje") { st.dia4d = diaHoje(); var sl2 = document.querySelector('#rvv-folha [data-a="4d-slider"]'); if (sl2) sl2.value = st.dia4d; return aplicar4D(); }
      if (a === "4d-fantasma") { st.op4d.futuro = st.op4d.futuro === "fantasma" ? "oculto" : "fantasma"; b.classList.toggle("on", st.op4d.futuro === "fantasma"); return aplicar4D(); }
      if (a === "4d-sair") { sair4D(); return fecharFolha(); }
      if (a === "nota-nova") return comecarApontar();
      if (a === "card-revisar") return formRevisao();
      if (a === "rev-acao") { guardarCamposRevisao(); st.rev.acao = b.getAttribute("data-k"); return pintarRevisao(); }
      if (a === "rev-tocar") return tocarDestino();
      if (a === "rev-seta") return ajustarRevisao(b.getAttribute("data-k"));
      if (a === "rev-enviar") return enviarNota();
      if (a === "rev-continuar") { if (st.rev.acao === "mudar" && !st.rev.desloc) return recado("Toque no lugar novo da peça antes de continuar.", true); st.rev.passo2 = true; return pintarRevisao(); }
      if (a === "rev-voltar") { guardarCamposRevisao(); st.rev.passo2 = false; return pintarRevisao(); }
      if (a === "rev-cancelar") { fecharRevisao(); return fecharFolha(); }
      if (a === "nota-ir") { var n = st.notas[+b.getAttribute("data-i")]; if (n) { fecharFolha(); B().olharPara(n.ponto, 5); recado((+b.getAttribute("data-i") + 1) + ". " + n.texto, false);
        if (n.tipo === "revisao" && n.revisao && n.chave && B().revisaoFantasma) B().revisaoFantasma({ uids: B().uidsDeChaves([RV().traduzir(n.chave, st.mapa || {})]), acao: n.revisao.acao, desloc: n.revisao.desloc, rotulo: n.revisao.acao === "mudar" ? RV().textoDeslocamento(n.revisao.desloc) : RV().rotuloAcao(n.revisao.acao) });
      } return; }
      if (a === "nota-tipo") { st.notaTipo = b.getAttribute("data-k"); var cs = b.parentNode.querySelectorAll(".rvv-chip"); for (var i = 0; i < cs.length; i++) cs[i].classList.toggle("on", cs[i] === b); return; }
      if (a === "nota-enviar") return enviarNota();
      if (a === "fila-enviar") {
        _filaEspera = 15000; b.disabled = true;
        /* só diz "sem sinal" se ainda há o que mandar — a recusa tem recado próprio, que não pode ser coberto */
        enviarFila().then(function (n) { if (n === 0 && (st.fila || []).some(function (x) { return !x.erro; })) recado("Ainda sem sinal — continua guardado e vai sozinho depois.", false); });
        return;
      }
      if (a === "fila-descartar") {
        var cidD = b.getAttribute("data-cid");
        if (!global.confirm("Descartar este apontamento? Ele NÃO foi enviado e some deste aparelho.")) return;
        return filaTirar(st.token, cidD).then(function () { return carregarNotas(false); });
      }
      if (a === "fila-ir") { var itF = (st.fila || []).filter(function (x) { return x.nota.cid === b.getAttribute("data-cid"); })[0]; if (itF) { fecharFolha(); B().olharPara(itF.nota.ponto, 5); recado("Esperando sinal: " + itF.nota.texto, false); } return; }
      if (a === "trena-desfazer") { if (B().desfazerMedida) B().desfazerMedida(); return pintarTrena(); }
      if (a === "trena-limpar") { if (B().limparMedidas) B().limparMedidas(); return pintarTrena(); }
      if (a === "trena-parar") return ligarMedir(false);
      if (a === "enquadrar") { if (B().home) B().home(); return fecharFolha(); }
      if (a === "reuniao") { fecharFolha(); var rb = $("rv-reun"); if (rb) rb.click(); return; }
      if (a === "placa-sair") {
        if (!confirm("Sair deste aparelho?\n\nA senha, o seu cadastro e o modelo guardados aqui são apagados. Para entrar de novo, leia o QR da placa e digite a senha.")) return;
        esquecerPlaca(st.placa, true); esquecerLink(st.token).then(function () { location.reload(); }); return;
      }
      if (a === "card-fechar") return fecharCard();
      if (a === "ativo-fechar") return fecharAtivo();
      if (a === "ativo-abrir") { fecharFolha(); pintarAtivo(); if (st.carregou) focarAtivo(); return; }
      if (a === "ficha-abrir") { var pcF = st.pecaTocada; if (pcF && pcF.vol && pcF.vol.ficha) abrirFicha(pcF.vol.ficha); return; }
      if (a === "exp-modo") {
        var rx = B().explodir ? B().explodir(b.getAttribute("data-k")) : null;
        if (!rx || !rx.ok) { recado((rx && rx.motivo) || "Não há o que explodir neste modelo.", true); return; }
        if (!st.expCotasOff && B().cotasVivas) B().cotasVivas(true);
        return abrirFolha("explodir");
      }
      if (a === "exp-montar") { if (B().explodirMontar) B().explodirMontar(); return abrirFolha("explodir"); }
      if (a === "exp-cotas") { var esx = B().explodirEstado ? B().explodirEstado() : null, onx = !(esx && esx.cotas); if (B().cotasVivas) B().cotasVivas(onx); st.expCotasOff = !onx; try { if (B().grupoOpcoes) B().grupoOpcoes({ cotasAuto: onx }); } catch (eCa) {} return abrirFolha("explodir"); }
      if (a === "card-apontar") {
        var pc = st.pecaTocada; fecharCard(); if (!pc || !pc.el || !pc.el.aabb) return comecarApontar();
        var mn = pc.el.aabb.min, mx = pc.el.aabb.max;
        return formNota({ p: [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2], chave: pc.el.chave || "", nome: nomePeca(pc.el, pc.p) });
      }
    });
    document.getElementById("rvfull").addEventListener("change", function (e) {
      if (!e.target.getAttribute || e.target.getAttribute("data-a") !== "nota-foto") return;
      var arq = e.target.files && e.target.files[0], f = $("rvv-folha");
      var prev = f && f.querySelector('[data-a="nota-foto-prev"]'), rot = f && f.querySelector('[data-a="nota-foto-rot"]');
      if (!arq || !prev) return;
      try { prev.src = URL.createObjectURL(arq); prev.style.display = "block"; } catch (e2) {}
      if (rot) rot.textContent = "Trocar a foto";
    });
    document.getElementById("rvfull").addEventListener("input", function (e) {
      var a = e.target.getAttribute && e.target.getAttribute("data-a");
      if (a === "corte") {
        st.corte = +e.target.value; B().tetoVisitante(st.corte >= 100 ? null : st.corte / 100);
        var v = document.querySelector('#rvv-folha [data-a="corte-v"]'); if (v) v.textContent = st.corte >= 100 ? "inteiro" : st.corte + "%";
      }
      if (a === "4d-slider") { st.dia4d = +e.target.value; aplicar4D(); }
    });
  }

  /* ---------------- imersivo: a barra sai da frente ---------------- */
  function vigiarImersivo() {
    setInterval(function () {
      var on = !!(B() && B().imersivoAtivo && B().imersivoAtivo());
      var br = $("rvv-barra"), tp = $("rvv-topo");
      if (on !== st._imersivo) { st._imersivo = on; if (on) { if (st.folha) fecharFolha(); } else voltarDaRA(); }
      if (br) br.style.display = on ? "none" : "flex";
      if (tp) tp.style.display = on ? "none" : "flex";
      if (on && st.medindo) ligarMedir(false);
    }, 500);
  }

  /* PRANCHA VIVA no celular: a mesma tela do computador, com as folhas do link (fonte "link": a licença foi conferida
     em quem gerou o link) */
  /* ⚠ CARREGAMENTO PROGRESSIVO (23/10/2026): os dados do link chegam ANTES dos modelos — a prancha abre já ali (é uma
     imagem), e o toque espera o 3D (PranchaVivaUI.progresso3d/pronto3d). Antes, o botão só aparecia depois de baixar e
     montar todos os IFC: no 4G a pessoa olhava a tela de "Baixando" por um minuto com a prancha já no aparelho. */
  /* O ESTILO E AS TROCAS DE MATERIAL DA OBRA (16/11/2026): o link leva o estilo visual do BIM do dono e as trocas de material da obra
     (dados.estilo = { modo, trocas: {chave: slug} }). Sem isto o 3D do celular saía com a cor crua do IFC (pastel, sem textura) e o do
     BIM do dono com as texturas da obra. As texturas NÃO viajam: vêm da biblioteca do visor (img/texturas, e as 2k sob demanda do servidor).
     Antes de abrir o 1º modelo (a textura é decidida na criação do material). Tudo validado pelo motor (limparTrocas / estiloValido). */
  function aplicarEstiloDoLink(d) {
    var e = d && d.estilo; if (!e || typeof e !== "object") return;
    try { if (e.trocas && typeof e.trocas === "object" && global.BimEstilo && BimEstilo.fixarTrocas) BimEstilo.fixarTrocas(e.trocas); } catch (e1) {}
    /* ⚠ o ESTILO entra DEPOIS dos modelos (aposCarga): o Realista enquadra a luz e a sombra no modelo na hora em que liga — ligado sem
       modelo, a luz ficava no lugar padrão e a cor saía diferente da do BIM (ΔE 17 medido em tools/e2e-pv-estilo.js) */
    st.estiloModo = /^(linha|sombreado|textura|realista)$/.test(String(e.modo || "")) ? String(e.modo) : "";
  }
  function aplicarEstiloModo() {
    try { if (st && st.estiloModo && global.BIM && BIM.estiloVisual) BIM.estiloVisual(st.estiloModo, { naoGravar: true }); } catch (e) {}
  }
  function pranchasDoLink() { var d = (st.dados && st.dados.pranchas) || (st.dadosBrutos && st.dadosBrutos.pranchas); return d && d.folhas && d.folhas.length ? d : null; }
  /* a chave estável da peça (a do computador) → o uid NESTE aparelho: traduz pelo mapa dos modelos e acha a peça */
  function uidDaChave(ch) {
    var t = ch; try { t = RV().traduzir(ch, st.mapa || {}); } catch (e) { t = ch; }
    var u = ""; try { (B().elementos || []).some(function (e) { if (e.chave === t) { u = e.uid; return true; } return false; }); } catch (e2) {}
    return u;
  }
  function abrirPranchas() {
    var P = global.PranchaVivaUI, d = pranchasDoLink();
    if (!P || (!d && !temCenario())) { recado("Este link não trouxe pranchas.", true); return; }
    P.abrir({ fonte: "link", folhas: d ? d.folhas : [], visor: true, uidDaChave: uidDaChave, esperando3d: !st.carregou, textoCarga: st.txtCarga || "" });
  }
  /* o cenário "Peça a peça" (js/pranchavivaui.js): o modelo traz a volumetria das peças — o botão aparece mesmo sem folhas */
  function temCenario() { try { return ((B() && B().elementos) || []).some(function (e) { return !!e.vol; }); } catch (e) { return false; } }
  function mostrarBotaoPranchas() {
    if (!global.PranchaVivaUI || (!pranchasDoLink() && !temCenario())) return false;
    var bP = document.querySelector('#rvv-barra [data-f="pranchas"]'); if (bP) bP.hidden = false;
    return true;
  }

  /* =====================================================================
   * A ETIQUETA DO EQUIPAMENTO (26/12/2026) — /rv/p/<placa>?ativo=<id>
   * Mesma senha da placa. A ficha vem antes do 3D: o modelo pode demorar, e quem está na frente da bomba quer ler agora.
   * As regras (texto, lugar, câmera) são puras e moram em js/rvnuvem.js.
   * ===================================================================== */
  function hojeAqui() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function fecharAtivo() { var c = $("rvv-ativo"); if (c) c.remove(); }
  function buscarAtivo() {
    var tk = st.token, ch = "/rv/pa/" + st.placa + "?ativo=" + encodeURIComponent(st.ativo);
    pintarAtivo();
    buscarJson(u(ch), ch).then(function (j) {
      if (!st || st.token !== tk) return;
      st.fichaAtivo = { ficha: j.ficha || null }; pintarAtivo();
      if (!j._offline) indiceCache(function (ix) {   /* sai deste aparelho junto com o modelo */
        var r = ix[tk] || (ix[tk] = { expira: Date.now() + 86400000, ids: [] }); r.fichas = r.fichas || []; if (r.fichas.indexOf(ch) < 0) r.fichas.push(ch); return ix; });
      if (st.carregou) focarAtivo();
    }, function (e) {
      if (!st || st.token !== tk) return;
      /* sessão recusada ou placa fora do ar: quem trata é a carga do modelo, com a mesma resposta */
      if (e && e.expirado) return fecharAtivo();
      st.fichaAtivo = { erro: /offline/.test((e && e.message) || "") ? "Sem internet, e a ficha deste equipamento ainda não foi aberta neste aparelho." : "Não consegui buscar a ficha deste equipamento. Recarregue a página." };
      pintarAtivo();
    });
  }
  function pintarAtivo() {
    var raiz = $("rvfull"), c = $("rvv-ativo"), fa = st.fichaAtivo; if (!raiz) return;
    if (!c) { c = document.createElement("section"); c.id = "rvv-ativo"; c.setAttribute("role", "region"); c.setAttribute("aria-label", "Ficha do equipamento"); c.setAttribute("aria-live", "polite"); raiz.appendChild(c); }
    var x = '<button type="button" class="rvv-bt" data-a="ativo-fechar" aria-label="Fechar a ficha">' + I("fechar", 16) + "</button>";
    if (!fa) { c.innerHTML = '<div class="cab"><h2>Buscando a ficha do equipamento…</h2></div>'; return; }
    if (fa.erro) { c.innerHTML = '<div class="cab"><h2>Equipamento</h2>' + x + '</div><p class="av">' + esc(fa.erro) + "</p>"; return; }
    var t = RV().fichaParaTela(fa.ficha, hojeAqui());
    c.innerHTML = '<div class="cab"><div style="flex:1;min-width:0"><h2>' + esc(t.titulo) + "</h2>" + (t.local ? '<p class="loc">' + esc(t.local) + "</p>" : "") + "</div>" + x + "</div>" +
      (t.aviso ? '<p class="av">' + esc(t.aviso) + "</p>" : "") +
      (t.linhas.length ? "<dl>" + t.linhas.map(function (l) { return "<dt>" + esc(l[0]) + "</dt><dd>" + esc(l[1]) + "</dd>"; }).join("") + '</dl><p class="pe">Informações registradas pela construtora. Não substitui o manual do fabricante.</p>' : "");
  }
  /* devolve true quando já deu (ou não deve dar) recado */
  function focarAtivo() {
    var f = st.fichaAtivo && st.fichaAtivo.ficha; if (!st.ativo) return false;
    if (!f || f.situacao !== "ativo") return true;
    var l = RV().lugarDaFicha(f, st.mapa, B().elementos), ok = false;
    if (!l) { recado("Não achei o lugar deste equipamento no modelo publicado. A ficha dele continua aqui embaixo.", true); return true; }
    try {
      var W = global.innerWidth || 1, H = global.innerHeight || 1, deitado = W > H && H <= 520, cam = RV().cameraFicha(l.min, l.max, deitado ? W * 0.5 / H : W / H, deitado ? 1 : 0.42);
      ok = B().aplicarVista({ nome: "Equipamento", camera: cam, completa: false }).ok !== false;
      /* a casa em vidro e o equipamento cheio: ele costuma estar atrás de parede. Sem peça para destacar, recorta em volta. */
      if (!(l.chaves.length && B().raioXChaves(l.chaves, false, true)) && B().caixaCorteEm) B().caixaCorteEm(l.min.map(function (v) { return v - 1; }), l.max.map(function (v) { return v + 1; }), null);
    } catch (e) { ok = false; }
    if (!ok) recado("Não consegui mostrar o lugar do equipamento neste aparelho. A ficha dele continua aqui embaixo.", true);
    return true;
  }

  /* ---------------- depois que os modelos abriram ---------------- */
  /* QR DO AMBIENTE (15/11/2026): o link das pranchas traz &amb=<id> (o servidor repassa o ?amb= para o #). A câmera enquadra o ambiente e a
     CAIXA DE CORTE do 3D recorta só ele (o mesmo "3D do ambiente" do computador); sem a caixa nos dados, diz isso — não chuta. A regra
     (ids, caixa, câmera) mora em js/rvnuvem.js. Devolve true se avisou a pessoa (para não cobrir o aviso com a dica padrão). */
  function aplicarAmbienteDoLink() {
    var ids = []; try { ids = RV().ambienteDoLink(location.hash, location.search); } catch (e0) { ids = []; }
    if (!ids.length) return false;
    var r = RV().resolverAmbientes(ids, st.dados);
    if (!r.min) { recado("Não achei " + (ids.length > 1 ? "os ambientes " : "o ambiente ") + ids.join(", ") + " neste modelo: o link do projeto não traz a caixa dele. Mostrando o projeto inteiro.", true); return true; }
    var ok = false;
    try { if (B().tetoVisitante) B().tetoVisitante(null); ok = !!(B().caixaCorteEm && B().caixaCorteEm(r.min, r.max, RV().ISO_AMB)); } catch (e1) { ok = false; }
    if (!ok) { try { var cam = RV().cameraAmbiente(r.min, r.max); ok = !!(cam && B().aplicarVista({ nome: r.nomes.join(", "), camera: cam, completa: false })); } catch (e2) { ok = false; } }
    var nomes = r.nomes.join(", "), falta = r.faltam.length ? " Não achei: " + r.faltam.join(", ") + "." : "";
    if (!ok) { recado("Não consegui enquadrar " + nomes + " neste aparelho. Mostrando o projeto inteiro." + falta, true); return true; }
    recado(nomes + " em foco (3D recortado no ambiente). Em Camadas, “Mostrar tudo” volta ao projeto inteiro." + falta, !!falta);
    return true;
  }
  /* =====================================================================
   * O MODELO NATIVO (js/rvnativo.js): o visor repete as operações do computador e desenha com o mesmo motor — bloco,
   * textura, escrita no tubo, peça da biblioteca e ferro. O IFC do "modelado no sistema" fica de reserva: navegador que
   * não abre o pacote, ou qualquer falha, baixa o IFC como antes.
   * ===================================================================== */
  function prepararNativo(d) {
    return new Promise(function (ok) {
      if (!d || !d.nativo) return ok(null);
      var N = global.RvNativo;
      if (!N || !global.BIM.editarAplicar || !global.BimEdit) { st.erroNativo = "o motor do modelo completo não carregou"; return ok(null); }
      N.abrir(d.nativo, function (p, motivo) { if (!p) st.erroNativo = motivo; ok(p); });
    });
  }
  function montarNativo(p) {
    var grupo = global.Carregar && global.Carregar.temGrupo && global.Carregar.temGrupo("hidro") ? global.Carregar.grupo("hidro") : Promise.resolve();
    return grupo.then(function () {
      var copia = function (x) { return JSON.parse(JSON.stringify(x)); };
      global.BimEdit.fonteNiveis(function () { return copia(p.niv); });
      st.niveis = p.niv;   /* o piso de cada pavimento: a altura das pontas no isométrico */
      if (global.BimMateriaisUI && p.mat && p.mat.length) { global.BimMateriaisUI._doLink = p.mat; global.BimMateriaisUI._cache = null; }
      if (global.BIM._sisCores) global.BIM._sisCores(p.cores);
      if (global.FamiliaUI) {
        /* as famílias da empresa que o modelo usa entram pela mesma porta das guardadas; as da biblioteca são as do visor */
        global.FamiliaUI.configurar({ listar: function () { return copia(p.fam || []); } });
        global.BIM.familiasDefinir(global.FamiliaUI.biblioteca({ registro: true }));
      }
      var antes = (global.BIM.elementos || []).length;
      global.BIM.editarAplicar(copia(p.ops));
      return (global.BIM.elementos || []).length > antes;
    });
  }

  function aposCarga() {
    var l = $("rv-load"); if (l) l.remove();
    aplicarEstiloModo();
    var rb = $("rv-reun"); if (rb) rb.style.display = "inline-flex";
    var mods = (B().modelos || []).map(function (m) { return { arquivoId: m.arquivoId, modeloId: m.modeloId }; });
    if (st.dadosBrutos) {
      var tr = RV().traduzirDados(st.dadosBrutos, mods);
      st.dados = tr.dados; st.mapa = tr.mapa; st.inverso = RV().inverter(tr.mapa);
      if (st.dados.crono) {
        var porChave = {};
        (B().elementos || []).forEach(function (e) { if (e.chave) porChave[e.chave] = e.uid; });
        st.simCel = RV().cronoNoCelular(st.dados.crono, function (ch) { return porChave[ch] || ""; });
        if (st.simCel && st.simCel.eixo && st.simCel.eixo.dias.length) {
          st.dia4d = diaHoje();
          var b4 = document.querySelector('#rvv-barra [data-f="4d"]'); if (b4) b4.hidden = false;
        }
      }
    } else { st.dados = {}; st.inverso = {}; }
    st.carregou = true;
    mostrarBotaoPranchas();
    mostrarBotaoExplodir();
    /* a Prancha Viva já aberta (o link com pv=1 abre nela) recebe o 3D: o toque guardado abre agora */
    try { if (global.PranchaVivaUI && global.PranchaVivaUI.aberto()) global.PranchaVivaUI.pronto3d(); } catch (ePv) {}
    if (!focarAtivo() && !aplicarAmbienteDoLink()) recado("Toque numa peça para ver o que ela é. RA/RV mostra o projeto no seu ambiente.", false);
    carregarNotas(true).then(function () { if ((st.fila || []).some(function (x) { return !x.erro; })) enviarFila(); });
  }

  /* =====================================================================
   * PLACA DA OBRA — a ENTRADA (senha + cadastro) antes do 3D
   * ===================================================================== */
  function chavePlaca(slug) { return "orcapro:rv:placa:" + slug; }
  function sessaoGuardada(slug) { try { var o = JSON.parse(localStorage.getItem(chavePlaca(slug)) || "null"); return o && o.s && Number(o.exp) > Date.now() ? o : null; } catch (e) { return null; } }
  function guardarSessao(slug, o) { try { localStorage.setItem(chavePlaca(slug), JSON.stringify(o)); } catch (e) {} }
  /* o cadastro fica no aparelho para a pessoa não digitar de novo — a SENHA, nunca */
  function visitanteGuardado() { try { return JSON.parse(localStorage.getItem("orcapro:rv:visitante") || "{}") || {}; } catch (e) { return {}; } }
  function esquecerPlaca(slug, tudo) {
    try { localStorage.removeItem(chavePlaca(slug)); if (tudo) { localStorage.removeItem("orcapro:rv:visitante"); localStorage.removeItem("orcapro:rv:guest"); } } catch (e) {}
  }
  function telaPlaca(conteudo) {
    estilo();
    guardarGrupos();
    document.body.innerHTML = '<div id="rvfull" style="overflow:auto"><div id="rvv-portao" style="max-width:440px;margin:0 auto;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px 28px;box-sizing:border-box">' + conteudo + '</div></div>';
    return $("rvv-portao");
  }
  function cabPlaca(info) {
    var m = (info && info.marca) || {};
    return '<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">' +
      (m.logo ? '<img alt="" src="' + esc(m.logo) + '" style="height:52px;max-width:110px;object-fit:contain;background:#fff;border-radius:8px;padding:3px">' : '<span style="font-size:30px">' + I("obra", 30) + '</span>') +
      '<div style="min-width:0"><b style="font-size:17px;display:block;color:#fff">' + esc(m.obra || (info && info.nome) || "Projeto da obra") + '</b>' +
      '<span style="font-size:12.5px;color:#9fb2c8">' + esc(m.empresa || "") + '</span></div></div>';
  }
  function avisoPlaca(info, titulo, texto) {
    telaPlaca(cabPlaca(info) + '<div style="border:1px solid #24435f;border-radius:14px;padding:16px;background:#0f2740"><b style="font-size:15px;color:#fff">' + esc(titulo) + '</b>' +
      '<p style="font-size:13px;line-height:1.5;color:#cbd8e6;margin:8px 0 0">' + esc(texto) + '</p></div>');
  }
  function formPlaca(slug, info, app, erro) {
    var g = visitanteGuardado(), RVn = RV(), tipo = g.tipo || "";
    var tipos = RVn.TIPOS_VISITANTE.map(function (t) { return '<button type="button" class="rvv-chip' + (t.id === tipo ? ' on' : '') + '" data-tipo="' + t.id + '" title="' + esc(t.dica) + '">' + esc(t.rotulo) + '</button>'; }).join("");
    var deps = '<option value="">Escolha…</option>' + RVn.DEPARTAMENTOS.map(function (d) { return '<option' + (g.departamento === d ? ' selected' : '') + '>' + esc(d) + '</option>'; }).join("");
    var campo = function (id, rot, attrs, valor) {
      return '<div data-campo="' + id + '"><div class="rvv-rot">' + rot + '</div><input class="rvv-inp" data-c="' + id + '" ' + attrs + ' value="' + esc(valor || "") + '"><div data-erro="' + id + '" style="display:none;color:#fca5a5;font-size:12px;margin-top:4px"></div></div>';
    };
    var p = telaPlaca(cabPlaca(info) +
      '<div style="border:1px solid #24435f;border-radius:14px;padding:14px 14px 16px;background:#0f2740">' +
      '<b style="font-size:15px;color:#fff;display:flex;align-items:center;gap:6px">' + I("cadeado", 16) + ' Acesso ao projeto da obra</b>' +
      '<p style="font-size:12.5px;color:#9fb2c8;line-height:1.45;margin:6px 0 4px">Digite a senha que a equipe da obra passou e faça o cadastro (só na primeira vez neste aparelho).</p>' +
      '<div data-erro="geral" style="' + (erro ? '' : 'display:none;') + 'background:rgba(153,27,27,.9);color:#fff;border-radius:9px;padding:9px 11px;font-size:13px;margin:8px 0">' + esc(erro || "") + '</div>' +
      campo("senha", "Senha de acesso", 'type="password" autocomplete="off" maxlength="64"', "") +
      campo("nome", "Nome completo", 'autocomplete="name" maxlength="80" placeholder="Nome e sobrenome"', g.nome) +
      campo("telefone", "Celular (WhatsApp)", 'type="tel" inputmode="tel" autocomplete="tel" maxlength="22" placeholder="(34) 99999-9999"', g.telefone) +
      '<div data-campo="tipo"><div class="rvv-rot">Você é</div><div class="rvv-chips">' + tipos + '</div><div data-erro="tipo" style="display:none;color:#fca5a5;font-size:12px"></div></div>' +
      '<div data-campo="departamento" style="display:none"><div class="rvv-rot">Departamento</div><select class="rvv-inp" data-c="departamento">' + deps + '</select><div data-erro="departamento" style="display:none;color:#fca5a5;font-size:12px;margin-top:4px"></div></div>' +
      campo("cnpj", "CNPJ da empresa", 'inputmode="text" autocapitalize="characters" maxlength="18" placeholder="00.000.000/0000-00"', g.cnpj) +
      campo("empresa", "Empresa", 'autocomplete="organization" maxlength="80"', g.empresa) +
      '<label style="display:flex;gap:9px;align-items:flex-start;font-size:12.5px;color:#cbd8e6;margin-top:12px;line-height:1.4;cursor:pointer">' +
      '<input type="checkbox" data-c="aceitaContato"' + (g.aceitaContato ? ' checked' : '') + ' style="margin-top:2px;width:18px;height:18px;flex:none">' +
      '<span>Aceito receber contato da RA Engenharia Especial sobre o OrçaPRO, a plataforma deste projeto (WhatsApp ou ligação). Posso cancelar quando quiser.</span></label>' +
      '<button class="rvv-bt pri" data-a="placa-entrar" style="width:100%;justify-content:center;padding:13px;margin-top:14px;font-size:14.5px">' + I("avancar", 16) + ' Entrar no projeto</button>' +
      /* quem entra NÃO tem o OrçaPRO e não aceitou termo nenhum: diz na hora
         quem fica com os dados, para quê, e onde ler a regra (Política, 4.15) */
      '<p style="font-size:11px;color:#8fa3b8;line-height:1.45;margin:12px 0 0">Para liberar o acesso, a RA Engenharia Especial (responsável pela plataforma) registra o seu nome, celular, empresa e quando você entrou, e mostra isso a quem publicou a obra. ' +
      'Contato comercial, só se você marcar acima. Para pedir a exclusão, use o contato da <a href="documentos/POLITICA-DE-PRIVACIDADE.txt" target="_blank" rel="noopener" style="color:#7dd3fc">Política de privacidade</a> (item 7).</p>' +
      '</div>');
    function q(c) { return p.querySelector('[data-c="' + c + '"]'); }
    function mostrarCampos() {
      var vis = { departamento: tipo === "equipe", cnpj: tipo === "fornecedor", empresa: !!tipo };
      Object.keys(vis).forEach(function (k) { var el = p.querySelector('[data-campo="' + k + '"]'); if (el) el.style.display = vis[k] ? "block" : "none"; });
      var re = p.querySelector('[data-campo="empresa"] .rvv-rot');
      if (re) re.textContent = tipo === "cliente" ? "Empresa (ou o seu nome, se for pessoa física)" : tipo === "fornecedor" ? "Razão social (opcional)" : "Empresa em que trabalha (opcional)";
    }
    function marcarErro(campo, texto) {
      var es = p.querySelectorAll("[data-erro]"); for (var i = 0; i < es.length; i++) { es[i].style.display = "none"; es[i].textContent = ""; }
      var e = p.querySelector('[data-erro="' + (campo || "geral") + '"]') || p.querySelector('[data-erro="geral"]');
      e.textContent = texto; e.style.display = "block";
      var alvo = q(campo) || e; try { alvo.scrollIntoView({ block: "center" }); if (alvo.focus) alvo.focus(); } catch (e2) {}
    }
    mostrarCampos();
    p.addEventListener("click", function (ev) {
      var t = ev.target.closest("[data-tipo]");
      if (t) { tipo = t.getAttribute("data-tipo"); var cs = p.querySelectorAll("[data-tipo]"); for (var i = 0; i < cs.length; i++) cs[i].classList.toggle("on", cs[i] === t); mostrarCampos(); return; }
      var b = ev.target.closest('[data-a="placa-entrar"]'); if (!b) return;
      var corpo = { senha: q("senha").value, nome: q("nome").value, telefone: q("telefone").value, tipo: tipo, departamento: q("departamento").value,
        empresa: q("empresa").value, cnpj: q("cnpj").value, aceitaContato: !!q("aceitaContato").checked };
      if (!corpo.senha) return marcarErro("senha", "Digite a senha que a equipe da obra passou.");
      var v = RV().validarVisitante(corpo);
      if (v.erro) return marcarErro(v.campo, v.erro);
      b.disabled = true; b.textContent = "Entrando…";
      fetch("/rv/pe/" + slug, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) })
        .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
        .then(function (res) {
          if (res.s === 200 && res.j.sessao) {
            var vg = v.visitante;
            try { localStorage.setItem("orcapro:rv:visitante", JSON.stringify({ nome: vg.nome, telefone: corpo.telefone, tipo: vg.tipo, departamento: vg.departamento, empresa: vg.empresa, cnpj: corpo.cnpj, aceitaContato: vg.aceitaContato })); } catch (e3) {}
            /* o apontamento de campo usa o mesmo nome (orcapro:rv:guest) */
            guest({ nome: vg.nome });
            guardarSessao(slug, { s: res.j.sessao, exp: res.j.expira, token: res.j.token });
            return RvVisor.abrir(res.j.token, app, { sessao: res.j.sessao, placa: slug });
          }
          b.disabled = false; b.innerHTML = I("avancar", 16) + " Entrar no projeto";
          if (res.s === 410) return avisoPlaca(info, "Projeto fora do ar", res.j.erro || "Esta obra não está publicada no momento.");
          marcarErro(res.j.campo || "geral", res.j.erro || "Não deu para entrar (HTTP " + res.s + ").");
        })
        .catch(function () { b.disabled = false; b.innerHTML = I("avancar", 16) + " Entrar no projeto"; marcarErro("geral", "Sem internet agora. A primeira entrada precisa de sinal; depois o projeto abre mesmo sem internet."); });
    });
  }

  /* ---------------- ABRIR ---------------- */
  var RvVisor = {
    /* a porta da PLACA: sessão guardada → direto ao 3D (com o modelo ATUAL da
       placa, /rv/ps); sem sessão ou com sessão vencida → a entrada */
    abrirPlaca: function (slug, app) {
      app = app || global.App || {};
      document.title = "Projeto da obra";
      var guardada = sessaoGuardada(slug);
      function entrada(erro) {
        avisoPlaca(null, "Carregando…", "Buscando a obra.");
        fetch("/rv/pi/" + slug, { cache: "no-store" }).then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); }).then(function (res) {
          if (res.s === 404) return avisoPlaca(null, "Placa não encontrada", "Confira o QR da placa ou fale com a equipe da obra.");
          var info = res.j || {};
          if (!info.publicado) return avisoPlaca(info, info.vencida ? "A publicação desta obra terminou" : "Projeto fora do ar", info.vencida ? "O prazo de publicação acabou. Fale com a equipe da obra." : "Esta obra não está publicada no momento. Fale com a equipe da obra.");
          document.title = (info.marca && info.marca.obra) || info.nome || "Projeto da obra";
          formPlaca(slug, info, app, erro);
        }).catch(function () { avisoPlaca(null, "Sem internet", "A primeira entrada no projeto precisa de internet. Tente de novo quando tiver sinal."); });
      }
      if (!guardada) return entrada("");
      fetch("/rv/ps/" + slug + "?s=" + encodeURIComponent(guardada.s), { cache: "no-store" }).then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); }).then(function (res) {
        if (res.s === 200 && res.j.token) {
          /* placa de operação renovada: o servidor manda a sessão com o prazo novo, e a pessoa não digita a senha de novo */
          var sess = res.j.sessao || guardada.s;
          guardarSessao(slug, { s: sess, exp: res.j.sessao ? res.j.expira : guardada.exp, token: res.j.token }); return RvVisor.abrir(res.j.token, app, { sessao: sess, placa: slug });
        }
        if (res.s === 410) { return avisoPlaca(null, "Projeto fora do ar", res.j.erro || "Esta obra não está publicada no momento."); }
        esquecerPlaca(slug);
        entrada(res.s === 401 ? "A senha desta obra mudou ou o seu acesso venceu. Digite a senha de novo." : "");
      }).catch(function () {
        /* sem internet: abre o que este aparelho guardou (o cache não depende da sessão) */
        if (guardada.token) RvVisor.abrir(guardada.token, app, { sessao: guardada.s, placa: slug });
        else entrada("");
      });
    },
    abrir: function (token, app, opt) {
      opt = opt || {};
      st = { token: token, man: null, dados: null, dadosBrutos: null, mapa: {}, inverso: {}, simCel: null, notas: [], fila: [], notaCid: "", folha: "", est4d: null,
        op4d: { futuro: "oculto" }, dia4d: 0, em4d: false, play: 0, corte: 100, apontando: false, medindo: false, guardado: false,
        sessao: opt.sessao || "", placa: opt.placa || "", ativo: "", fichaAtivo: null, nativo: false, erroNativo: "", ver: global.RvVer ? global.RvVer.novo() : null };
      app = app || global.App || {};
      document.title = "Projeto 3D";
      montarTela();
      ligarCliques();
      /* a SALA da reunião é derivada do próprio token do link: todos que abrem
         o mesmo link/QR caem na mesma sala e se veem (avatares). O token vem de
         crypto (18 hex) → sala não-adivinhável. */
      var sala = "nuvem-" + String(token).slice(0, 18);
      if (app._rvReuniao) app._rvReuniao(sala);
      limparVencidos();
      if (st.placa && RV() && RV().ativoDoLink) { st.ativo = RV().ativoDoLink(location.hash); if (st.ativo) buscarAtivo(); }
      if (!global.__rvFilaOnline) {   /* um só ouvinte, mesmo que o visor reabra */
        global.__rvFilaOnline = 1;
        global.addEventListener("online", function () { _filaEspera = 15000; if (st && st.fila && st.fila.length) enviarFila(); });
      }
      var t0 = 0, espera = setInterval(function () {
        t0++;
        if (!(global.BIM && global.BIM.montar && global.RvNuvem)) { if (t0 > 100) { clearInterval(espera); erroCarga("O visualizador não carregou. Recarregue a página."); } return; }
        clearInterval(espera);
        try {
          global.BIM.montar(document.getElementById("bim-canvas"), {
            visitante: true, topoReservado: TOPO, baseReservada: BASE, eixoBase: BASE + 8 + TRENA_H + 8,
            onPick: aoTocarPeca,
            onSceneViewer: sceneViewer,
            onReuniao: function (n) { if (app._rvReunBadge) app._rvReunBadge(n); },
            onReuniaoFalha: function () { if (app._rvReunBadge) app._rvReunBadge(0); recado("A reunião caiu (sem internet?). O modelo segue normal — toque em Reunião para reconectar.", true); },
            onReuniaoCheia: function () { if (app._rvReunBadge) app._rvReunBadge(0); recado("Sala cheia — o limite é de 20 pessoas nesta reunião.", true); },
            onVoz: function (on) { if (app._rvAudioBadge) app._rvAudioBadge(on); },
            onFala: function (falando) { var b = $("rv-audio"); if (b && global.BIM.reuniao.audioAtiva) b.style.boxShadow = falando ? "0 0 0 3px rgba(22,163,74,.9)" : "none"; },
            onVozErro: function (nm) { if (app._rvAudioBadge) app._rvAudioBadge(false); recado(nm === "NotAllowedError" ? "Você negou o microfone. Toque em Áudio de novo e permita." : "Não consegui abrir o microfone: " + nm, true); }
          });
        } catch (e) { erroCarga("Falha ao iniciar o visualizador."); return; }
        /* O GRUPO da vista explodida (03/11/2026): o cartão de 2 opções fica logo abaixo do cabeçalho — embaixo estão a barra e o cartão da peça */
        try { global.BIM.grupoOpcoes({ topo: TOPO + 8 }); } catch (eGr) {}
        vigiarImersivo();
        setInterval(pintarTrava, 700);   /* a trava também se desfaz pelo aviso do 3D */
        setInterval(pintarTrena, 300);
        buscarJson(u("/rv/t/" + token), "/rv/t/" + token).then(function (man) {
          if (!man.ok) throw new Error(man.erro || "link inválido");
          st.man = man;
          /* ⚠ LINK DE APP ANTIGO NÃO RECEBE APONTAMENTO: o dono não tem como
             trazê-lo para a obra, e "quem compartilhou vai ver" seria mentira
             (o servidor recusa do mesmo jeito, com 403) */
          var bN = document.querySelector('#rvv-barra [data-f="notas"]'); if (bN) bN.hidden = !man.aceitaNotas;
          if (man._offline) recado("Sem internet: abrindo o que este aparelho guardou.", false);
          var pDados = man.temDados ? buscarJson(u("/rv/d/" + token), "/rv/d/" + token).catch(function () { return null; }) : Promise.resolve(null);
          return pDados.then(function (d) {
            st.dadosBrutos = d;
            aplicarEstiloDoLink(d);
            aplicarMarca((d && d.marca) || { obra: man.nome });
            /* PRANCHA VIVA: o botão aparece já, e o link com pv=1 (o QR que leva as pranchas) abre direto nela */
            if (mostrarBotaoPranchas() && /[#&?]pv=1\b/.test(location.hash || "")) { try { abrirPranchas(); } catch (ePv) {} }
            var arqs = man.arquivos || [], i = 0, pacNativo = null, reserva = null;
            function baixar() { return new Promise(function (fim, falha) {
              (function prox() {
                if (i >= arqs.length) return fim();
                var a = arqs[i], antes = (global.BIM.modelos || []).length;
                txtCarga("Baixando " + (a.nome || "modelo") + " (" + (i + 1) + "/" + arqs.length + ")…");
                buscarBytes(u("/rv/f/" + a.id), "/rv/f/" + a.id).then(function (ab) {
                  txtCarga("Montando " + (a.nome || "modelo") + " (" + (i + 1) + "/" + arqs.length + ")…");
                  global.BIM.abrirBytes(ab, a.nome, a.disc);
                  /* espera ESTE modelo entrar na cena antes do próximo (a fila do
                     viewer é serial, mas a tradução das chaves precisa de todos) */
                  var k = 0, iv = setInterval(function () {
                    k++;
                    if ((global.BIM.modelos || []).length > antes || k > 240) { clearInterval(iv); i++; prox(); }
                  }, 250);
                }).catch(falha);
              })();
            }); }
            return prepararNativo(d).then(function (p) {
              pacNativo = p;
              /* com o modelo nativo na mão, o IFC gerado por ele não precisa descer agora */
              if (p && d.nativo.arqId) arqs = arqs.filter(function (a) { if (a.id === d.nativo.arqId) { reserva = a; return false; } return true; });
              return baixar();
            }).then(function () {
              if (!pacNativo) return null;
              txtCarga("Montando o modelo completo…");
              return montarNativo(pacNativo).then(function (ok) { if (!ok) throw new Error("não montou nenhuma peça"); st.nativo = true; });
            }).catch(function (eN) {
              /* só o nativo cai na reserva; falha de download (sem internet, link vencido) sobe como antes */
              if (!pacNativo || (eN && (eN.expirado || eN.sessao || /offline/.test(eN.message || "")))) throw eN;
              st.erroNativo = String((eN && eN.message) || eN); st.nativo = false;
              try { if (global.console) global.console.warn("[rvvisor] modelo nativo:", st.erroNativo); } catch (e) {}
              if (!reserva) return null;
              arqs = [reserva]; i = 0; return baixar();
            });
          }).then(function () {
            aposCarga();
            indiceCache(function (ix) { ix[token] = { expira: man.expira, fichas: (ix[token] && ix[token].fichas) || [], ids: (man.arquivos || []).map(function (a) { return a.id; }) }; return ix; }).then(function () { st.guardado = true; });
          });
        }).catch(function (e) {
          /* placa: sessão recusada (senha trocada, placa despublicada) ou modelo
             trocado pelo dono → recarrega e a porta da placa decide (entrada ou
             o modelo atual). ⚠ recarregar com o 3D já montado, não desenhar
             por cima dele; e no máximo 2 vezes em 30 s — nunca em laço. */
          if (e && (e.sessao || e.expirado) && st.placa) {
            if (e.sessao) esquecerPlaca(st.placa); else esquecerLink(token);
            var rl = []; try { rl = JSON.parse(sessionStorage.getItem("orcapro:rv:recarga") || "[]").filter(function (t) { return Date.now() - t < 30000; }); } catch (eR) { rl = []; }
            if (rl.length < 2) { rl.push(Date.now()); try { sessionStorage.setItem("orcapro:rv:recarga", JSON.stringify(rl)); } catch (eR2) {} location.reload(); return; }
            return erroCarga("Não consegui abrir o projeto desta placa. Feche a página e leia o QR de novo.");
          }
          if (e && e.expirado) {
            /* ⚠ o que esperava sinal não tem mais para onde ir: diz QUANTOS se
               perderam, em vez de sumir com eles calado */
            filaLer(token).then(function (fl) {
              esquecerLink(token); filaApagarLink(token);
              erroCarga("Este link venceu ou foi revogado. Peça um novo a quem enviou." +
                (fl.length ? " " + (fl.length === 1 ? "1 apontamento feito sem sinal neste aparelho não chegou" : fl.length + " apontamentos feitos sem sinal neste aparelho não chegaram") + " a ser enviado" + (fl.length === 1 ? "" : "s") + " — avise quem enviou o link." : ""));
            });
          }
          else if (e && /offline/.test(e.message)) erroCarga("Sem internet, e este link ainda não foi aberto neste aparelho. Abra uma vez com internet para ele ficar guardado.");
          else erroCarga("Não deu pra abrir o projeto: " + ((e && e.message) || e));
        });
      }, 100);
    },
    /* para as e2e e para depurar no celular */
    _estado: function () { return st; },
    _filaAgendada: function () { return !!_filaT; }
  };

  global.RvVisor = RvVisor;
  if (typeof module !== "undefined" && module.exports) module.exports = RvVisor;
})(typeof window !== "undefined" ? window : this);
