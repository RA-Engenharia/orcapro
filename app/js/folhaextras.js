/* =====================================================================
 * folhaextras.js - o que é DA FOLHA (26/12/2026): papel no formato que a pessoa digita, margens do conjunto, notas gerais
 * guardadas, legenda direto na folha e a folha em imagem PNG.
 *
 * Motor puro em cima; a fiação (diálogos e canvas) embaixo, em FolhaExtras.UI.
 *   notas:  guardadas como TEXTO no aparelho (o documento do aparelho vai para a nuvem e lista dentro de lista derruba a gravação)
 *   PNG:    o MESMO SVG do PDF vetorial (FolhaPdf.svgDaFolha), desenhado num canvas. Sai igual ao PDF.
 *           Na demonstração o download é barrado pela trava de saída (js/demo3d.js), como todo arquivo.
 *
 * ES5, IIFE. Teste: node tools/test-folha-extras.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var n = Number(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) && txt(v).trim() !== "" ? n : d; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function P() { return global.Prancha || (typeof require === "function" ? require("./prancha.js") : null); }

  /* ------------------------------------------------------------ escala digitada: "1:33", "33", "1/33" -> 33 (1 a 5000) */
  function lerEscala(v) {
    var s = txt(v).trim().replace(/\s+/g, ""), m = /^(?:1[:\/])?(\d+(?:[.,]\d+)?)$/.exec(s); if (!m) return null;
    var e = Math.round(Number(m[1].replace(",", "."))); return e >= 1 && e <= 5000 ? e : null;
  }

  /* ------------------------------------------------------------ notas gerais guardadas */
  var TETO_NOTAS = 60, TETO_TEXTO = 8000;
  function linhasDaNota(texto) {
    var L = txt(texto).replace(/\r\n?/g, "\n").split("\n");
    while (L.length && !L[L.length - 1].trim()) L.pop();
    return L;
  }
  function salvarNota(mapa, id, nome, texto, em) {
    var t = txt(texto).replace(/\r\n?/g, "\n"), n = txt(nome).trim().slice(0, 80);
    if (!linhasDaNota(t).length) return { ok: false, motivo: "Escreva o texto das notas." };
    if (t.length > TETO_TEXTO) return { ok: false, motivo: "O texto passou de " + TETO_TEXTO + " letras." };
    if (!n) return { ok: false, motivo: "Dê um nome para guardar as notas." };
    var m = clone(mapa || {}); if (!m[id] && Object.keys(m).length >= TETO_NOTAS) return { ok: false, motivo: "Já há " + TETO_NOTAS + " notas guardadas: apague alguma." };
    m[id] = { nome: n, texto: t, em: em || 0 };
    return { ok: true, mapa: m };
  }

  /* ------------------------------------------------------------ renumerar em lote
     ⚠ a folha que é imagem gerada do modelo tem o número desenhado NELA: trocar só o registro faria a aba dizer um número e o
     carimbo outro — ela fica como está. A folha "GUARDADO" também. */
  function renumerar(folhas, o) {
    o = o || {};
    var pre = txt(o.prefixo).slice(0, 24), ini = Math.round(num(o.inicio, 1)), dig = Math.max(1, Math.min(4, Math.round(num(o.digitos, 2)))), k = 0, mudadas = 0, fora = 0;
    if (!(ini >= 0 && ini <= 9999)) ini = 1;
    function zeros(n) { var s = String(n); while (s.length < dig) s = "0" + s; return s; }
    var out = arr(folhas).map(function (f) {
      if (!f || f.guardada) return f;
      if (f.imagemInteira) { fora++; return f; }
      var c = clone(f); c.numero = o.limpar ? "" : pre + zeros(ini + k); k++;
      if (c.numero !== txt(f.numero)) mudadas++;
      return c;
    });
    return { folhas: out, mudadas: mudadas, fora: fora };
  }

  /* ------------------------------------------------------------ PNG */
  var DPIS = [96, 150, 200, 300], TETO_PIXELS = 64e6, LADO_MAX_PX = 16000;
  /* o canvas do navegador tem teto: o A0 em 300 dpi passa. Desce o dpi até caber e diz quanto ficou */
  function tamanhoPng(papel, dpi) {
    var d = num(dpi, 150); d = Math.max(36, Math.min(600, d));
    var k = d / 25.4, w = papel.w * k, h = papel.h * k, f = 1;
    if (w * h > TETO_PIXELS) f = Math.sqrt(TETO_PIXELS / (w * h));
    if (Math.max(w, h) * f > LADO_MAX_PX) f = LADO_MAX_PX / Math.max(w, h);
    return { w: Math.max(1, Math.floor(w * f + 1e-6)), h: Math.max(1, Math.floor(h * f + 1e-6)), dpi: Math.floor(d * f + 1e-6), pedido: d };
  }
  /* o SVG da folha (unidade = mm) pronto para virar imagem: tamanho em pixels, fonte do papel e as imagens ligadas */
  function svgParaImagem(svg, imagens, w, h) {
    var s = txt(svg).replace(/data-im="([^"]+)"/g, function (all, ch) { var u = imagens && imagens[ch]; return u ? "href=\"" + esc(u) + "\"" : all; });
    return s.replace(/^<svg\b([^>]*)>/, function (all, at) {
      at = at.replace(/\s(width|height)="[^"]*"/g, "");
      return "<svg" + at + " width=\"" + w + "\" height=\"" + h + "\" font-family=\"Helvetica, Arial, sans-serif\">";
    });
  }

  /* ------------------------------------------------------------ a fiação (tela) */
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.status) global.UI.status(t); } catch (e) {} }
  function aviso(t, tipo) { try { if (global.UI && global.UI.toast) global.UI.toast(t, tipo || "aviso"); } catch (e) {} status(t); }
  function campos(raiz) { var v = {}; [].forEach.call(raiz.querySelectorAll("[data-pv-campo]"), function (e) { v[e.getAttribute("data-pv-campo")] = e.type === "checkbox" ? e.checked : e.value; }); return v; }
  function modal(titulo, html, botoes) { if (!global.UI || !global.UI.modal) return false; global.UI.modal(titulo, html, botoes); return true; }
  function fechar() { global.UI.fecharModal(); }
  function cancelar() { return { texto: "Cancelar", classe: "ghost", onClick: fechar }; }

  var UIE = {
    chaveNotas: function () { var u = ""; try { u = global.Auth && global.Auth.usuarioAtual ? (global.Auth.usuarioAtual() || {}).id : (global.Auth && global.Auth._usuario || {}).id; } catch (e) {} return "orcapro:bim:folha-notas:" + (u || "local"); },
    lerNotas: function () { try { var m = JSON.parse(global.localStorage.getItem(this.chaveNotas()) || "{}"); return m && typeof m === "object" ? m : {}; } catch (e) { return {}; } },
    gravarNotas: function (m) { try { global.localStorage.setItem(this.chaveNotas(), JSON.stringify(m)); return true; } catch (e) { aviso("Não consegui guardar as notas (armazenamento cheio?)."); return false; } },

    /* põe um bloco novo num canto livre da área de desenho e deixa selecionado */
    _por: function (U, id, fazer) {
      var a = U.achar(id); if (!a) return false;
      var b = fazer(0, 0, a); b = b ? P().bloco(b) : null; if (!b) return false;
      var lv = global.FolhaEditar.lugarLivre(a.folha.blocos, a.geo.area, b.w, b.h); b.x = lv.x; b.y = lv.y;
      var f = clone(a.folha); f.blocos.push(b); U.gravarFolha(a, f);
      U._sel = { id: id, ix: f.blocos.length - 1, ixs: [f.blocos.length - 1] }; U.pintar(id); U._pintarProps();
      return true;
    },
    porNotas: function (U, id, texto) {
      var L = linhasDaNota(texto); if (!L.length) { aviso("Escreva o texto das notas."); return false; }
      var ok = this._por(U, id, function (x, y) { return U._refazerTexto(P().blocoTexto(L, x, y, 2.5), L, 2.5); });
      if (ok) status("Notas na folha: arraste para o lugar; dois cliques para corrigir.");
      return ok;
    },
    notas: function (U, id) {
      var self = this, m = this.lerNotas(), ids = Object.keys(m);
      var op = '<option value="">(nova)</option>' + ids.map(function (k) { return '<option value="' + esc(k) + '">' + esc(m[k].nome) + "</option>"; }).join("");
      var h = '<div data-pv-notas="1"><label style="display:block;font-size:12.5px">Notas guardadas neste computador<br><select data-pv-nota-sel="1" style="width:100%">' + op + "</select></label>" +
        '<label style="display:block;font-size:12.5px;margin-top:8px">Texto (uma linha do papel por linha; aceita #obra, #folha, #data…)<br><textarea data-pv-campo="texto" rows="12" style="width:100%;white-space:pre" wrap="off"></textarea></label>' +
        '<label style="display:block;font-size:12.5px;margin-top:8px">Nome para guardar<br><input data-pv-campo="nome" maxlength="80" style="width:100%"></label></div>';
      function atual() { var r = document.querySelector("[data-pv-notas]"), s = r.querySelector("[data-pv-nota-sel]"), v = campos(r); v.id = s.value; return v; }
      var ok = modal("Notas gerais", h, [cancelar(),
        { texto: "Apagar guardada", classe: "ghost", onClick: function () { var v = atual(), mm = self.lerNotas(); if (!mm[v.id]) { aviso("Escolha a nota guardada que quer apagar."); return; } if (!global.confirm("Apagar a nota \"" + mm[v.id].nome + "\"? As folhas que já a usam não mudam.")) return; delete mm[v.id]; self.gravarNotas(mm); fechar(); self.notas(U, id); } },
        { texto: "Guardar", classe: "ghost", onClick: function () { var v = atual(), r = salvarNota(self.lerNotas(), v.id || "n" + Date.now().toString(36), v.nome, v.texto, Date.now()); if (!r.ok) { aviso(r.motivo); return; } if (self.gravarNotas(r.mapa)) { fechar(); status("Notas guardadas: " + txt(v.nome).trim() + "."); self.notas(U, id); } } },
        { texto: "Pôr na folha", classe: "primary", onClick: function () { var v = atual(); if (!linhasDaNota(v.texto).length) { aviso("Escreva o texto das notas."); return; } fechar(); self.porNotas(U, id, v.texto); } }]);
      if (!ok) return false;
      var raiz = document.querySelector("[data-pv-notas]");
      if (raiz) raiz.querySelector("[data-pv-nota-sel]").onchange = function () { var n = self.lerNotas()[this.value]; raiz.querySelector("[data-pv-campo=texto]").value = n ? n.texto : ""; raiz.querySelector("[data-pv-campo=nome]").value = n ? n.nome : ""; };
      return true;
    },

    porLegenda: function (U, id, tipos, titulo) {
      var FB = global.FolhaBiblioteca; if (!FB) return false;
      var ok = this._por(U, id, function (x, y) { return FB.legenda(tipos, titulo, x, y); });
      if (ok) status("Legenda na folha: arraste para o lugar; o tamanho muda em Propriedades."); else aviso("Marque pelo menos um item da legenda.");
      return ok;
    },
    legenda: function (U, id) {
      var self = this, FB = global.FolhaBiblioteca; if (!FB) return false;
      var antes = this._legenda || ["linhaAF", "linhaES", "linhaVE", "rg", "ponto"];
      var h = '<div data-pv-legenda="1"><label style="display:block;font-size:12.5px">Título<br><input data-pv-campo="tit" value="LEGENDA" style="width:100%"></label>' +
        '<div style="max-height:46vh;overflow:auto;margin-top:8px;columns:2 220px">' + FB.SIMBOLOS.map(function (q) { return '<label style="display:block;font-size:12.5px;break-inside:avoid;padding:2px 0"><input type="checkbox" data-pv-leg="' + esc(q[0]) + '"' + (antes.indexOf(q[0]) >= 0 ? " checked" : "") + "> " + esc(q[1]) + "</label>"; }).join("") + "</div></div>";
      return modal("Legenda na folha", h, [cancelar(), { texto: "Pôr na folha", classe: "primary", onClick: function () {
        var r = document.querySelector("[data-pv-legenda]"), tit = r.querySelector("[data-pv-campo=tit]").value;
        var tipos = [].filter.call(r.querySelectorAll("[data-pv-leg]"), function (e) { return e.checked; }).map(function (e) { return e.getAttribute("data-pv-leg"); });
        if (!tipos.length) { aviso("Marque pelo menos um item da legenda."); return; }
        self._legenda = tipos; fechar(); self.porLegenda(U, id, tipos, tit);
      } }]);
    },

    /* ---------------- formato digitado */
    formatoPersonalizado: function (U, id) {
      var a = U.achar(id); if (!a) return false;
      if (a.folha.imagemInteira) { aviso("Esta folha é uma imagem gerada do modelo: o papel é o dela."); return false; }
      var g = a.geo.papel;
      var c = function (k, r, v) { return '<label style="display:inline-block;width:47%;margin:4px 1%;font-size:12.5px">' + r + '<br><input data-pv-campo="' + k + '" value="' + v + '" inputmode="numeric" style="width:100%"></label>'; };
      return modal("Formato personalizado", '<div data-pv-formato="1">' + c("w", "Largura (mm)", g.w) + c("h", "Altura (mm)", g.h) + '<p class="muted" style="font-size:12px;margin:6px 1% 0">De 150 a 5000 mm. O carimbo e as margens continuam os do modelo.</p></div>', [cancelar(), { texto: "Aplicar", classe: "primary", onClick: function () {
        var v = campos(document.querySelector("[data-pv-formato]")), fid = P().idFormato(num(v.w, 0), num(v.h, 0));
        if (!fid) { aviso("Largura e altura de 150 a 5000 mm."); return; }
        fechar(); U.trocarPapel(id, { formato: fid, orientacao: "paisagem" }); U._pintarProps();
      } }]);
    },

    /* ---------------- margens do CONJUNTO (vazio = as do modelo de carimbo) */
    margensParams: function (a) {
      var mg = a.pr.margens || {}, ra = a.pr.carimbo && a.pr.carimbo.modelo === "RA";
      return [
        { id: "m:esquerda", rotulo: "Margem esquerda (mm)", tipo: "texto", valor: mg.esquerda !== undefined ? String(mg.esquerda).replace(".", ",") : "", dica: "Vazio = " + (ra ? 20 : 25) },
        { id: "m:demais", rotulo: "Margem nas outras (mm)", tipo: "texto", valor: mg.demais !== undefined ? String(mg.demais).replace(".", ",") : "", dica: "Vazio = 10" }
      ];
    },
    mudarMargens: function (U, id, campo, valor) {
      var a = U.achar(id); if (!a || (campo !== "esquerda" && campo !== "demais")) return false;
      var s = txt(valor).trim(), v = num(s, null);
      if (s && (v === null || v < 0 || v > 100)) { aviso("Margem de 0 a 100 mm (vazio = a do modelo)."); return false; }
      var pr = P().normalizar(a.reg), mg = clone(pr.margens || {});
      if (s) mg[campo] = v; else delete mg[campo];
      var n = P().margensNorm(mg); if (n) pr.margens = n; else delete pr.margens;
      pr.id = a.reg.id; pr.obraId = a.reg.obraId; pr.criadoEm = a.reg.criadoEm;
      if (!U.salvarRegistro(pr)) return false;
      U._repintarTodas();
      var cf = P().conferir(pr);
      if (!cf.ok) aviso(cf.fora.length + " vista(s) ficaram fora da área de desenho com a margem nova: arraste para dentro.");
      return true;
    },

    /* ---------------- A FOLHA NAS NORMAS NOVAS (js/folhanorma.js): miniatura com as dobras, tipo de folha, o que vai na margem, assinatura e QR */
    normaParams: function (U, a, id) {
      var F = global.FolhaNorma, d = F.dados(), n = a.geo.norma, self = this, p = [];
      if (a.folha.imagemInteira) return [{ id: "nota", rotulo: "Folha gerada do modelo", valor: "o quadro e o carimbo são os do próprio desenho", leitura: true }];
      if (!n) return [
        { id: "atual", rotulo: "Padrão desta obra", valor: "Anterior (margens e carimbo de antes)", leitura: true },
        { id: "atualizar", rotulo: "NBR 16752 e 16861", tipo: "botao", rotuloBotao: "Atualizar para a norma nova", fn: function () { self.atualizarNorma(U, id); } }];
      var cf = F.conferir(a.geo), ruim = cf.itens.filter(function (i) { return !i.ok; }), ass = d.tipos[n.tipo].assinatura, emp = U.empresaDados();
      p.push({ tipo: "desenho", html: F.miniatura(a.geo) + '<div data-fn-conferencia="' + (cf.ok ? "ok" : "ruim") + '" style="font-size:11.5px;padding:3px 2px' + (cf.ok ? "" : ";color:#b3261e;font-weight:600") + '">' + esc(cf.ok ? "Conferido: painéis fecham com o papel e a dobra não corta o carimbo." : ruim.map(function (i) { return i.texto; }).join(". ")) + "</div>" });
      var naoCoube = this._cortadosDoCarimbo(U, a); if (naoCoube) p.push({ id: "cortados", rotulo: "Não coube no carimbo", valor: naoCoube, leitura: true, dica: "O texto saiu cortado com reticências. Encurte para ele aparecer inteiro." });
      var emCima = this._letrasEmCima(U, a); if (emCima) p.push({ id: "letras", rotulo: "Texto em cima de texto", valor: emCima, leitura: true, dica: "Nesta escala não achei lugar livre para todos os nomes. Arraste um deles na vista, ou use uma escala maior." });
      p.push({ id: "dobrada", rotulo: "Folha dobrada", tipo: "botao", rotuloBotao: "Ver dobrada", fn: function () { self.verDobrada(U, id); } });
      p.push({ id: "n:tipo", rotulo: "Tipo de folha", tipo: "lista", valor: n.tipo, opcoes: d.ordemTipos.map(function (k) { return { id: k, rotulo: d.tipos[k].nome }; }) });
      var PF = global.Desenho2D && global.Desenho2D.PAREDES_FOLHA; if (PF) p.push({ id: "n:parede", rotulo: "Parede cortada", tipo: "lista", valor: n.parede || "cinza", opcoes: Object.keys(PF).map(function (k) { return { id: k, rotulo: PF[k].rotulo }; }) });
      p.push({ id: "n:dobra", rotulo: "Marcas de dobra", tipo: "sim-nao", valor: n.dobra });
      if (n.dobra) {
        p.push({ id: "n:perfil", rotulo: "Perfil de dobra", tipo: "lista", valor: n.perfil, opcoes: ["B", "A"].map(function (k) { return { id: k, rotulo: d.dobra.perfis[k].nome }; }) });
        p.push({ id: "n:guia", rotulo: "Guia completa (só na tela)", tipo: "sim-nao", valor: n.guia === true });
      }
      [["centro", "Marcas de centro"], ["malha", "Malha (letras e números)"], ["corte", "Marcas de corte"], ["escala", "Escala de 100 mm"]].forEach(function (q) { p.push({ id: "n:" + q[0], rotulo: q[1], tipo: "sim-nao", valor: n[q[0]] }); });
      if (ass === "bloqueada") p.push({ id: "assinatura", rotulo: "Assinatura NativBIM", valor: "Bloqueada neste tipo de folha", leitura: true, dica: d.tipos[n.tipo].motivo });
      else p.push({ id: "n:assinatura", rotulo: "Assinatura NativBIM", tipo: "sim-nao", valor: F.assinaturaLigada(n, F.marcaPropria()) });
      if (d.tipos[n.tipo].qr) {
        p.push({ id: "n:qr", rotulo: "QR code", tipo: "lista", valor: n.qr.destino, opcoes: [{ id: "", rotulo: "Sem QR code" }].concat(Object.keys(d.qr.destinos).map(function (k) { return { id: k, rotulo: d.qr.destinos[k] }; })) });
        if (n.qr.destino && !F.endereco(n, emp)) p.push({ id: "qrvazio", rotulo: "", valor: n.qr.destino === "modelo3d" ? "Sem o endereço do modelo 3D: não imprime" : "Campo vazio em Empresa: não imprime", leitura: true });
      } else p.push({ id: "qrnao", rotulo: "QR code", valor: "Não vai neste tipo de folha", leitura: true });
      p.push({ id: "voltar", rotulo: "Padrão anterior", tipo: "botao", rotuloBotao: "Voltar ao padrão anterior", fn: function () { self._gravarNorma(U, id, function (m) { m.ativa = false; }, "Folhas no padrão anterior. As escolhas da norma nova ficam guardadas."); } });
      return p;
    },
    /* os campos que o carimbo teve de cortar para não baixar a letra de 2,5 mm: sem este aviso a pessoa só via no papel */
    _cortadosDoCarimbo: function (U, a) {
      if (!a.pr.carimbo || a.pr.carimbo.modelo !== "RA") return "";
      var nl = arr(a.pr.carimbo.logos).length; try { if (!nl && global.Empresa && global.Empresa.logo && global.Empresa.logo()) nl = 1; } catch (e) {}
      var N = { obra: "Obra", proprietario: "Proprietário", contratante: "Contratante", local: "Local", conteudo: "Conteúdo", codigo: "Código", data: "Data", escala: "Escala", folha: "Folha", empresa: "Nome da empresa", cnpj: "CNPJ", endereco: "Endereço da empresa", contato: "Contato da empresa", rt: "Responsável técnico", "rt-registro": "Registro", aviso: "Aviso de propriedade", livre: "Disciplina, fase ou ART" }, v = {};
      arr(P().carimboRA(a.pr, a.folha, U.projeto(), U.empresaDados(), a.geo, { logos: nl }).cortados).forEach(function (c) { v[N[c] || (/^rev/.test(c) ? "Revisões" : c)] = 1; });
      return Object.keys(v).join(", ");
    },
    /* os rótulos que a letra de 2,5 mm deixou um em cima do outro, por vista (js/folhaletra.js `restou`, medido no desenho pronto) */
    _letrasEmCima: function (U, a) {
      var v = []; arr(a.folha.blocos).forEach(function (b) {
        if (!b || b.tipo !== "viewport") return;
        var dz = null; try { dz = U.desenhoVp(b); } catch (e) {}
        var L = arr(dz && dz.letraRestou); if (!L.length) return;
        v.push((b.tituloVista || b.vistaId) + ": " + L.slice(0, 3).map(function (q) { return q[0] + " e " + q[1]; }).join("; ") + (L.length > 3 ? " e mais " + (L.length - 3) : ""));
      });
      return v.join(". ");
    },
    /* grava o campo `norma` do conjunto (um passo do Ctrl+Z) e repinta */
    _gravarNorma: function (U, id, mexe, recado) {
      var a = U.achar(id); if (!a) return false;
      var pr = P().normalizar(a.reg), n = pr.norma; if (!n) return false;
      mexe(n); pr.norma = global.FolhaNorma.normalizar(n);
      pr.id = a.reg.id; pr.obraId = a.reg.obraId; pr.criadoEm = a.reg.criadoEm;
      if (!U.salvarRegistro(pr)) return false;
      U.normaMudou(); U._pintarProps();
      var cf = P().conferir(pr);
      if (!cf.ok) aviso(cf.fora.length + " vista(s) ficaram fora da área de desenho: arraste para dentro."); else if (recado) aviso(recado, "ok");
      return true;
    },
    mudarNorma: function (U, id, campo, valor) {
      var self = this, F = global.FolhaNorma, sim = valor === true || valor === "true";
      if (campo === "qr" && valor === "modelo3d") {   /* o endereço é o da placa publicada da obra: sem placa no ar não há o que abrir */
        status("Procurando o modelo 3D publicado desta obra…");
        return Promise.resolve(U._portalPublicado ? U._portalPublicado() : null).then(null, function () { return null; }).then(function (r) {
          var u = r && (r.urlPv || r.urlQr || r.url);
          if (!u) { aviso("O modelo 3D desta obra ainda não está publicado. Publique a placa da obra e escolha de novo."); U._pintarProps(); return false; }
          return self._gravarNorma(U, id, function (n) { n.qr = { destino: "modelo3d", url: u }; });
        });
      }
      return this._gravarNorma(U, id, function (n) {
        if (campo === "tipo" || campo === "perfil" || campo === "parede") n[campo] = valor;
        else if (campo === "qr") n.qr = { destino: valor };
        else if (campo === "guia" || campo === "assinatura" || F.LIGA.indexOf(campo) >= 0) n[campo] = sim;
      });
    },
    /* o conjunto inteiro para a norma nova: diz antes o que muda e o que não cabe; Ctrl+Z volta tudo de uma vez */
    atualizarNorma: function (U, id) {
      var a = U.achar(id); if (!a) return false;
      var r = global.FolhaNorma.atualizar(a.reg); if (!r.mudou) return false;
      var L = r.fora.slice(0, 8).map(function (x) { return "<li>Folha " + esc(x.folha) + ": " + esc(x.titulo) + "</li>"; }).join("");
      var h = '<p style="margin:0 0 6px">Todas as folhas montadas deste conjunto passam a ter margem de 20 mm à esquerda e 10 nas outras, carimbo de 180 mm, marcas de dobra e malha. As vistas ficam no lugar; só a que passaria da borda é puxada para dentro. Letra menor que 2,5 mm sobe para 2,5: em vista muito cheia, os textos podem se encostar.</p>' +
        (L ? '<p style="margin:0 0 4px"><b>Não cabem na área nova e ficam presas no canto:</b></p><ul style="margin:0 0 6px">' + L + (r.fora.length > 8 ? "<li>e mais " + (r.fora.length - 8) + "</li>" : "") + "</ul>" : "") + '<p class="muted" style="font-size:12px;margin:0">Ctrl+Z desfaz tudo de uma vez.</p>';
      return modal("Atualizar para a norma nova", h, [cancelar(), { texto: "Atualizar", classe: "primary", onClick: function () {
        fechar(); var a2 = U.achar(id), q = a2 && global.FolhaNorma.atualizar(a2.reg); if (!q || !q.mudou) return;
        q.pr.id = a2.reg.id; q.pr.obraId = a2.reg.obraId; q.pr.criadoEm = a2.reg.criadoEm;
        if (!U.salvarRegistro(q.pr)) return;
        U.normaMudou(); U._pintarProps(); aviso("Folhas na norma nova. Ctrl+Z desfaz.", "ok");
      } }]);
    },
    /* a folha aberta com os painéis e a face A4 depois de dobrada, recortada do desenho de verdade */
    verDobrada: function (U, id) {
      var a = U.achar(id), F = global.FolhaNorma; if (!a || !a.geo.norma) return false;
      var r = this._svgDaFolha(U, a), miolo = txt(r.svg).replace(/^<svg\b[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/data-im="([^"]+)"/g, function (all, ch) { var u = r.imagens && r.imagens[ch]; return u ? 'href="' + esc(u) + '"' : all; });
      var cf = F.conferir(a.geo), n = a.geo.norma;
      var h = '<div data-fn-dobrada="1" style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 300px"><b>Aberta</b>' + F.miniatura(a.geo) + '<ul style="margin:8px 0 0;padding-left:18px;font-size:12.5px">' +
        cf.itens.map(function (i) { return '<li style="' + (i.ok ? "" : "color:#b3261e;font-weight:600") + '">' + esc(i.texto) + "</li>"; }).join("") + '</ul><p class="muted" style="font-size:12px;margin:8px 0 0">Primeiro as dobras verticais, da direita para a esquerda; depois as horizontais. Perfil: ' + esc(F.dados().dobra.perfis[n.perfil].nome) + '.</p></div>' +
        '<div style="flex:1 1 260px"><b>Dobrada</b>' + F.svgDobrada(a.geo.papel, n.perfil, miolo, "fnd") + "</div></div>";
      return modal("Folha dobrada", h, [{ texto: "Fechar", classe: "primary", onClick: fechar }]);
    },

    /* ---------------- a folha em PNG */
    /* a mesma origem do PDF: a folha do hidro já é um SVG (com o ajuste da pessoa); as outras saem do FolhaPdf */
    _svgDaFolha: function (U, a) {
      var FPd = global.FolhaPdf, HEp = global.HidPranchasEditUI, id = txt(a.folha.imagemInteira).replace(/^hidsvg:/, "");
      var soDesenho = !arr(a.folha.blocos).some(function (b) { return b.tipo === "viewport" || b.tipo === "vista" || b.tipo === "imagem" || (b.tipo === "desenho" && b.forma === "imagem"); });
      if (HEp && HEp.svgAtual && /^hidsvg:/.test(a.folha.imagemInteira || "") && soDesenho) {
        var s = HEp.svgAtual(id);
        if (s && s.indexOf("data-im=") < 0) return { svg: FPd.comBlocos ? FPd.comBlocos(s, a.folha.blocos) : s, imagens: {} };
      }
      var rec = U.recursos(a, false); rec.projeto = U.projeto();
      var r = FPd.svgDaFolha(global.PranchaUI, a.pr, a.folha, rec, a.geo, null, null);
      return { svg: r.svg, imagens: r.imagens };
    },
    _desenhar: function (svg, w, h) {
      return new Promise(function (ok, falha) {
        var url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" })), im = new global.Image();
        var fim = function () { try { URL.revokeObjectURL(url); } catch (e) {} };
        im.onload = function () {
          try {
            var c = document.createElement("canvas"); c.width = w; c.height = h;
            var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h);
            var d = c.toDataURL("image/png"), bin = global.atob(d.slice(d.indexOf(",") + 1)), u = new Uint8Array(bin.length), i;
            for (i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
            c.width = c.height = 1; fim(); ok(u);
          } catch (e) { fim(); falha(e); }
        };
        im.onerror = function () { fim(); falha(new Error("o navegador não conseguiu desenhar a folha")); };
        im.src = url;
      });
    },
    png: function (U, id, dpi) {
      var self = this, a = U.achar(id); if (!a) return Promise.resolve(null);
      if (!global.FolhaPdf) { aviso("O módulo de PDF não carregou.", "erro"); return Promise.resolve(null); }
      var t = tamanhoPng(a.geo.papel, dpi), nome = P().nomeArquivo(a.pr, a.folha, U.projeto(), "png");
      status("Gerando a imagem da folha...");
      return Promise.resolve(U._prepararMapaFolhas([id])).then(null, function () { return null; })
        .then(function () { return Promise.all([Promise.resolve(U._garantir3d([U.achar(id)])), U._garantirImagens([U.achar(id)])]); })
        .then(function () { var r = self._svgDaFolha(U, U.achar(id)); return self._desenhar(svgParaImagem(r.svg, r.imagens, t.w, t.h), t.w, t.h); })
        .then(function (bytes) {
          if (U._baixar(nome, bytes, "image/png") === false) return null;
          aviso("Imagem da folha: " + nome + " (" + t.w + " × " + t.h + " pontos, " + t.dpi + " dpi)." + (t.dpi < t.pedido ? " O papel é grande: a resolução desceu de " + t.pedido + " para " + t.dpi + " dpi." : ""), "ok");
          return { nome: nome, w: t.w, h: t.h, dpi: t.dpi, tamanho: bytes.length };
        })["catch"](function (e) { aviso("Não consegui gerar a imagem: " + (e && e.message || e), "erro"); return null; });
    },
    exportarPng: function (U, id) {
      var self = this, a = U.achar(id); if (!a) return false;
      var op = DPIS.map(function (d) { var t = tamanhoPng(a.geo.papel, d); return '<option value="' + d + '"' + (d === 150 ? " selected" : "") + ">" + d + " dpi (" + t.w + " × " + t.h + " pontos" + (t.dpi < d ? "; fica em " + t.dpi + " dpi" : "") + ")</option>"; }).join("");
      return modal("Exportar PNG", '<div data-pv-png="1"><label style="display:block;font-size:12.5px">Resolução<br><select data-pv-campo="dpi" style="width:100%">' + op + "</select></label></div>", [cancelar(), { texto: "Gerar imagem", classe: "primary", onClick: function () { var v = campos(document.querySelector("[data-pv-png]")); fechar(); self.png(U, id, +v.dpi); } }]);
    },

    /* ---------------- renumerar as folhas do conjunto */
    aplicarNumeros: function (U, id, o) {
      var a = U.achar(id); if (!a) return false;
      var pr = P().normalizar(a.reg), r = renumerar(pr.folhas, o);
      if (!r.mudadas) { aviso(r.fora ? "Só há folhas geradas do modelo neste conjunto: o número delas está no próprio desenho." : "Os números já são esses."); return false; }
      pr.folhas = r.folhas; pr.id = a.reg.id; pr.obraId = a.reg.obraId; pr.criadoEm = a.reg.criadoEm;
      if (!U.salvarRegistro(pr)) return false;
      U._repintarTodas(); U._renomearAbas(); U._pintarProps();
      aviso(r.mudadas + " folha(s) renumerada(s)." + (r.fora ? " " + r.fora + " folha(s) gerada(s) do modelo ficaram como estão." : "") + " Ctrl+Z desfaz.", "ok");
      return true;
    },
    renumerar: function (U, id) {
      var self = this, a = U.achar(id); if (!a) return false;
      var cod = (a.pr.carimbo && a.pr.carimbo.codigo) || "";
      var c = function (k, r, v, w) { return '<label style="display:inline-block;width:' + w + ';margin:4px 1%;font-size:12.5px">' + r + '<br><input data-pv-campo="' + k + '" value="' + esc(v) + '" style="width:100%"></label>'; };
      var h = '<div data-pv-renumerar="1">' + c("prefixo", "Prefixo", cod ? cod + "-" : "", "46%") + c("inicio", "Começa em", 1, "24%") + c("digitos", "Algarismos", 2, "24%") +
        '<p class="muted" style="font-size:12px;margin:6px 1% 0">Numera na ordem do conjunto as folhas montadas à mão. Folha gerada do modelo fica como está.</p></div>';
      function v() { return campos(document.querySelector("[data-pv-renumerar]")); }
      return modal("Renumerar folhas", h, [cancelar(),
        { texto: "Voltar ao automático", classe: "ghost", onClick: function () { fechar(); self.aplicarNumeros(U, id, { limpar: true }); } },
        { texto: "Renumerar", classe: "primary", onClick: function () { var q = v(); fechar(); self.aplicarNumeros(U, id, q); } }]);
    },

    comando: function (U, id, qual) {
      if (qual === "renumerar") return this.renumerar(U, id);
      if (qual === "notas") return this.notas(U, id);
      if (qual === "legenda") return this.legenda(U, id);
      if (qual === "png") return this.exportarPng(U, id);
      if (qual === "formato") return this.formatoPersonalizado(U, id);
      return false;
    }
  };

  var API = { renumerar: renumerar, lerEscala: lerEscala, salvarNota: salvarNota, linhasDaNota: linhasDaNota, tamanhoPng: tamanhoPng, svgParaImagem: svgParaImagem, DPIS: DPIS, TETO_NOTAS: TETO_NOTAS, TETO_PIXELS: TETO_PIXELS, UI: UIE };
  global.FolhaExtras = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
