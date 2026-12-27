/* =====================================================================
 * arquivosnuvem.js — cópia na nuvem (Cloudflare R2) dos arquivos da obra
 *
 * O arquivo continua morando PRIMEIRO no aparelho (IndexedDB): abre na hora
 * e funciona sem sinal, que é o normal de uma obra. Esta camada acrescenta a
 * cópia na nuvem, para que o OUTRO aparelho da empresa abra o mesmo arquivo
 * (antes ele só dizia "não está neste computador").
 *
 * Servidor: server/vps/arquivos-srv.js (rotas /api/arquivos/*). O espaço é
 * por empresa e vem no plano (PRO 2 GB, PLUS 20 GB, BIM 100 GB).
 *
 * A REFERÊNCIA é a própria chave do IndexedDB (ex.: docobra:<emp>:<obra>:…).
 * O servidor tira o id dela (sha256 → 24 hex), e aqui fazemos a mesma conta.
 * Assim nenhum aparelho precisa de uma lista sincronizada a mais para saber
 * onde o arquivo está.
 *
 * Sem internet o envio entra numa FILA (localStorage: sobrevive a fechar o
 * app) e anda sozinho quando a rede volta. Os bytes não vão para a fila; são
 * relidos do IndexedDB na hora de subir.
 *
 * DESLIGAR O ENVIO (26/12/2026). Param de subir: com a sincronização desligada
 * (☁ Nuvem) ou com o envio de arquivos desligado neste aparelho (botão próprio,
 * na mesma janela). O que for anexado nesse meio espera na fila; nada sai. Abrir
 * o que já está na nuvem continua funcionando: baixar não é enviar.
 *
 * EXCLUIR APAGA A CÓPIA (26/12/2026). `apagar(ref)` põe o pedido numa segunda
 * fila, que também sobrevive a fechar o app. Três regras seguram o arquivo:
 *   1. só apaga quando se PROVA que nenhum registro usa a referência (`emUso`
 *      devolve false). Não sei (dado que não carregou, tipo de referência que
 *      não conheço, como o cplpro:, dividido entre processos) = não apaga;
 *   2. com a sincronização desligada, espera religar: a exclusão da ficha ainda
 *      não chegou aos outros aparelhos, e lá o documento ficaria sem arquivo;
 *   3. só com a MESMA licença que pediu: o espaço no servidor é por licença.
 * ===================================================================== */
(function (global) {
  "use strict";

  var FILA = "orcapro:arquivos:fila";
  var FILA_APAGAR = "orcapro:arquivos:apagar";
  var CHAVE_DESLIGADO = "orcapro:arquivos:desligado";
  var MAX_FILA = 2000;           /* com o envio desligado a fila acumula semanas */
  var SEM_DONO_MS = 86400000;    /* arquivo sem registro nenhum há um dia sai da fila de envio */

  function srv() {
    try { return (typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : ""; }
    catch (e) { return ""; }
  }
  function chaveLic() {
    try { return (typeof Licenca !== "undefined" && Licenca.chave) ? Licenca.chave() : ""; } catch (e) { return ""; }
  }
  function demo() { try { return !!(typeof App !== "undefined" && App._demo); } catch (e) { return false; } }
  function lerFila() { try { return JSON.parse(localStorage.getItem(FILA) || "[]"); } catch (e) { return []; } }
  function gravarFila(f) { try { localStorage.setItem(FILA, JSON.stringify(f.slice(-MAX_FILA))); } catch (e) {} }
  function lerApagar() { try { return JSON.parse(localStorage.getItem(FILA_APAGAR) || "[]"); } catch (e) { return []; } }
  function gravarApagar(f) { try { localStorage.setItem(FILA_APAGAR, JSON.stringify(f.slice(-MAX_FILA))); } catch (e) {} }
  /* a licença em si não vai para a fila: só a marca dela */
  function marcaLic() { return Util.sha256hex("lic:" + chaveLic()).slice(0, 16); }
  function empresaAtual() { try { return (typeof Auth !== "undefined" && Auth.empresaId) ? String(Auth.empresaId() || "") : ""; } catch (e) { return ""; } }
  function syncDesligada() {
    try { return !!(typeof Nuvem !== "undefined" && Nuvem.desligadaPeloUsuario && Nuvem.desligadaPeloUsuario()); } catch (e) { return false; }
  }

  /* A MESMA conta de BimFed.refNuvem, repetida de propósito: o js/bimfed.js só carrega quando a pessoa abre o BIM, e excluir
     a obra (ou andar a fila de apagar) acontece sem ele. O test-arquivos-nuvem.js compara as duas e reprova se divergirem. */
  function refBim(empresaId, obraId, modeloId) {
    function txt(v) { return v === null || v === undefined ? "" : String(v).trim(); }
    var e = txt(empresaId) || "default", o = txt(obraId), m = txt(modeloId);
    if (!o || !m) return "";
    var r = "bimifc:" + e + ":" + o + ":" + m;
    return r.length <= 200 ? r : "bimifc:" + e + ":" + o + ":h" + Util.sha256hex(m).slice(0, 32);
  }

  /* DE QUEM É A REFERÊNCIA: prefixo → entidade que a guarda e como achá-la no registro */
  var DONOS = [
    { pre: "docobra:", ent: "obra_docs", usa: function (r, ref) {
      if (r.arquivo && r.arquivo.chave === ref) return true;
      return (r.versoes || []).some(function (v) { return v && v.chave === ref; });
    } },
    { pre: "famgeo:", ent: "bim_familias", usa: function (r, ref) { return String(r.json || "").indexOf(ref) >= 0; } },
    { pre: "bimifc:", ent: "bim_modelos", usa: function (r, ref, emp) { return refBim(emp, r.obraId, r.modeloId) === ref; } }
  ];

  var ArquivosNuvem = {
    /* liga quando há servidor, licença paga e não é a vitrine */
    ativo: function () { return !!(srv() && chaveLic() && !demo() && typeof fetch !== "undefined"); },

    /* este aparelho pode ENVIAR agora? (baixar e apagar só dependem do `ativo`) */
    envioLigado: function () { return this.ativo() && !this.envioDesligado() && !syncDesligada(); },
    envioDesligado: function () { try { return localStorage.getItem(CHAVE_DESLIGADO) === "1"; } catch (e) { return false; } },
    syncDesligada: syncDesligada,
    refBim: refBim,
    /* quantos arquivos esperam para subir */
    esperando: function () { return lerFila().length; },
    esperandoApagar: function () { return lerApagar().length; },

    desligarEnvio: function () {
      try { localStorage.setItem(CHAVE_DESLIGADO, "1"); } catch (e) {}
      this.pararEnvios();
      return this.envioDesligado();
    },
    /* `enviarEspera` false: o que foi anexado enquanto estava desligado fica só neste aparelho */
    ligarEnvio: function (enviarEspera) {
      if (enviarEspera === false) gravarFila([]);
      try { localStorage.removeItem(CHAVE_DESLIGADO); } catch (e) {}
      this.processarFila();
      return !this.envioDesligado();
    },
    /* corta o que está subindo neste instante; cada um volta para a fila */
    pararEnvios: function () {
      var v = this._voando;
      Object.keys(v).forEach(function (k) { try { if (v[k].corte) v[k].corte.abort(); } catch (e) {} });
    },

    /* true = algum registro usa; false = provado que não; null = não dá para saber */
    emUso: function (ref, empresaId) {
      ref = String(ref || "");
      var dono = null, i;
      for (i = 0; i < DONOS.length; i++) if (ref.indexOf(DONOS[i].pre) === 0) dono = DONOS[i];
      if (!dono) return null;
      /* a empresa mora na referência; o id da prévia de cliente leva ":" dentro (prev:…), por isso a informada vem antes */
      var emp = String(empresaId || "");
      if (dono.pre !== "famgeo:" && ref.indexOf(dono.pre + emp + ":") !== 0) emp = ref.slice(dono.pre.length).split(":")[0];
      if (!emp || emp === "prev" || typeof Store === "undefined") return null;
      try {
        if (Store.naoCarregada && Store.naoCarregada(emp, dono.ent)) return null;
        var l = Store.listar(emp, dono.ent) || [];
        /* depois de ler: é a leitura que descobre o conteúdo ilegível */
        if (Store.ilegivel && Store.ilegivel(emp, dono.ent)) return null;
        for (i = 0; i < l.length; i++) if (l[i] && dono.usa(l[i], ref, emp)) return true;
        return false;
      } catch (e) { return null; }
    },

    idDe: function (ref) { return Util.sha256hex(String(ref || "")).slice(0, 24); },

    /* sobe UM arquivo; se falhar por rede, vai para a fila. Nunca rejeita:
       a cópia na nuvem não pode atrapalhar quem acabou de guardar o arquivo. */
    subir: function (ref, meta, bytes) {
      var self = this;
      if (!this.ativo() || !ref || !meta || !meta.obraId) return Promise.resolve({ ok: false, pulado: true });
      this._tirarDoApagar(ref);   /* guardaram de novo: o pedido de apagar perdeu o sentido */
      if (!this.envioLigado()) { this._enfileirar(ref, meta); return Promise.resolve({ ok: false, desligado: true }); }
      /* a mesma referência está sendo apagada agora: espera terminar, senão o apagar chega depois do envio */
      if (this._apagando[ref]) {
        var denovo = function () { return self.subir(ref, meta, bytes); };
        return this._apagando[ref].then(denovo, denovo);
      }
      var corte = null; try { corte = new AbortController(); } catch (eA) {}
      var voo = { corte: corte };
      this._voando[ref] = voo;
      var pousou = function (r) {
        if (self._voando[ref] === voo) delete self._voando[ref];
        if (self._noApagar(ref)) { self._tirarDaFila(ref); self.processarApagar(); }   /* excluíram enquanto subia */
        return r;
      };
      var url = srv() + "/api/arquivos/enviar?obra=" + encodeURIComponent(meta.obraId) +
        "&pasta=" + encodeURIComponent(meta.pasta || "documentos") +
        "&nome=" + encodeURIComponent(meta.nome || "arquivo") + "&ref=" + encodeURIComponent(ref);
      return fetch(url, { method: "POST", headers: { "x-licenca": chaveLic(), "Content-Type": meta.tipo || "application/octet-stream" }, body: bytes, signal: corte ? corte.signal : undefined })
        .then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }); })
        .then(function (j) {
          if (j && j.ok) { self._tirarDaFila(ref); self._ultimoUso = { uso: j.uso, limite: j.limite }; return j; }
          /* espaço cheio (507) ou arquivo grande (413): não adianta tentar de novo sozinho */
          if (j && (j.status === 507 || j.status === 413)) {
            self._tirarDaFila(ref);
            try { UI.toast("Guardado neste aparelho, mas não subiu para a nuvem: " + (j.erro || "sem espaço."), "erro"); } catch (e) {}
            return j;
          }
          self._enfileirar(ref, meta); return j || { ok: false };
        }, function () { self._enfileirar(ref, meta); return { ok: false, naFila: true }; })
        .then(pousou);
    },

    /* apaga a cópia da nuvem de um arquivo EXCLUÍDO (chame depois de o registro sair).
       Devolve { ok } ou { espera: "sync" | "rede" | "uso" }. Nunca rejeita. */
    apagar: function (ref) {
      var self = this;
      if (!ref || !this.ativo()) return Promise.resolve({ ok: false, pulado: true });
      if (this.emUso(ref, empresaAtual()) === true) return Promise.resolve({ ok: false, espera: "uso" });   /* outro registro ainda usa */
      this._tirarDaFila(ref);
      var f = lerApagar().filter(function (x) { return x.ref !== ref; });
      f.push({ ref: ref, lic: marcaLic(), emp: empresaAtual(), em: Date.now() });
      gravarApagar(f);
      return this.processarApagar().then(function () {
        if (!self._noApagar(ref)) return { ok: true };
        return { ok: false, espera: syncDesligada() ? "sync" : (self.emUso(ref, empresaAtual()) === false ? "rede" : "uso") };
      });
    },
    apagarVarios: function (refs) {
      var self = this, vistos = {};
      return Promise.all((refs || []).filter(function (r) { if (!r || vistos[r]) return false; vistos[r] = 1; return true; })
        .map(function (r) { return self.apagar(r); })).then(function (l) {
          var espera = ""; l.forEach(function (x) { if (x && x.espera) espera = espera || x.espera; });
          return { ok: !espera, espera: espera, total: l.length };
        });
    },
    _noApagar: function (ref) { return lerApagar().some(function (x) { return x.ref === ref; }); },
    _tirarDoApagar: function (ref) {
      var f = lerApagar(), g = f.filter(function (x) { return x.ref !== ref; });
      if (g.length !== f.length) gravarApagar(g);
    },
    /* uma rodada de cada vez: a próxima começa quando a anterior termina */
    processarApagar: function () {
      var self = this, rodar = function () { return self._rodadaApagar(); };
      this._cadeia = this._cadeia.then(rodar, rodar);
      return this._cadeia;
    },
    _rodadaApagar: function () {
      var self = this, i = 0;
      if (!this.ativo() || syncDesligada() || (typeof navigator !== "undefined" && navigator.onLine === false)) return Promise.resolve();
      var lic = marcaLic(), f = lerApagar().filter(function (x) { return x && x.lic === lic; });
      function prox() {
        if (i >= f.length) return Promise.resolve();
        var it = f[i++];
        if (self._voando[it.ref] || !self._noApagar(it.ref)) return prox();   /* ainda subindo: o `pousou` chama de novo */
        var uso = self.emUso(it.ref, it.emp);
        if (uso === true) { self._tirarDoApagar(it.ref); return prox(); }     /* o registro voltou (backup restaurado): fica */
        if (uso !== false) return prox();
        var p = fetch(srv() + "/api/arquivos/apagar", { method: "POST",
          headers: { "x-licenca": chaveLic(), "Content-Type": "application/json" }, body: JSON.stringify({ id: self.idDe(it.ref) }) })
          .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j || {} }; }, function () { return { status: r.status, j: {} }; }); })
          .then(function (r) {
            /* 404 só conta como feito quando é "este arquivo não existe" (nunca subiu, ou outra aba já apagou);
               "rota desconhecida" é servidor antigo, e o pedido continua esperando */
            if ((r.status === 200 && r.j.ok) || (r.status === 404 && /Arquivo não encontrado/.test(String(r.j.erro || "")))) self._tirarDoApagar(it.ref);
          }, function () {});
        self._apagando[it.ref] = p;
        return p.then(function () { delete self._apagando[it.ref]; return prox(); });
      }
      return prox();
    },

    /* baixa da nuvem (outro aparelho); devolve Uint8Array ou rejeita */
    baixar: function (ref) {
      if (!this.ativo()) return Promise.reject(new Error("sem nuvem"));
      return fetch(srv() + "/api/arquivos/baixar/" + this.idDe(ref), { headers: { "x-licenca": chaveLic() } })
        .then(function (r) {
          if (!r.ok) { var e = new Error(r.status === 404 ? "o arquivo ainda não subiu para a nuvem" : "não consegui baixar agora"); e.codigo = r.status; throw e; }
          return r.arrayBuffer();
        }).then(function (ab) { return new Uint8Array(ab); });
    },

    uso: function () {
      if (!this.ativo()) return Promise.resolve(null);
      return fetch(srv() + "/api/arquivos/uso", { headers: { "x-licenca": chaveLic() } })
        .then(function (r) { return r.ok ? r.json() : null; }, function () { return null; });
    },

    _enfileirar: function (ref, meta) {
      var f = lerFila().filter(function (x) { return x.ref !== ref; });
      f.push({ ref: ref, meta: meta, emp: empresaAtual(), em: Date.now() }); gravarFila(f);
    },
    _tirarDaFila: function (ref) { gravarFila(lerFila().filter(function (x) { return x.ref !== ref; })); },

    /* anda a fila: relê os bytes do IndexedDB; se o arquivo sumiu do aparelho, sai da fila */
    processarFila: function () {
      var self = this;
      if (this._andando || !this.envioLigado() || (typeof navigator !== "undefined" && navigator.onLine === false)) return;
      var f = lerFila(); if (!f.length || typeof Idb === "undefined") return;
      this._andando = true;
      var i = 0;
      (function prox() {
        if (i >= f.length || !self.envioLigado()) { self._andando = false; return; }
        var it = f[i++];
        /* ninguém usa mais (excluído em outro aparelho enquanto esperava): subir criaria uma cópia sem dono */
        if (self.emUso(it.ref, it.emp) === false) {
          if (Date.now() - (it.em || 0) > SEM_DONO_MS) self._tirarDaFila(it.ref);
          return prox();
        }
        Idb.get(it.ref).then(function (v) {
          if (!v || !v.dados) { self._tirarDaFila(it.ref); return prox(); }
          return self.subir(it.ref, it.meta, new Uint8Array(v.dados)).then(prox, prox);
        }, prox);
      })();
    },

    iniciar: function () {
      var self = this;
      if (this._iniciado) return; this._iniciado = true;
      /* ⚠ enviar pode ir na hora; apagar espera a sincronização trazer o que os outros aparelhos mudaram: o registro
         pode ter voltado por lá, e a conferência de uso olha só o que já chegou aqui (mesma espera de js/fotos.js) */
      var enviar = function () { self.processarFila(); }, apagar = function () { self.processarApagar(); }, volta = Date.now();
      try { global.addEventListener("online", function () { volta = Date.now(); enviar(); setTimeout(apagar, 15000); }); } catch (e) {}
      setInterval(function () { enviar(); if (Date.now() - volta >= 15000) apagar(); }, 120000);
      setTimeout(enviar, 15000);
      setTimeout(apagar, 30000);
    },

    _voando: {}, _apagando: {}, _cadeia: Promise.resolve()
  };

  global.ArquivosNuvem = ArquivosNuvem;
  if (typeof module !== "undefined" && module.exports) module.exports = ArquivosNuvem;
  try { if (typeof window !== "undefined") ArquivosNuvem.iniciar(); } catch (e) {}
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
