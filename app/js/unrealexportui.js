/* =====================================================================
 * unrealexportui.js — Vista › Apresentação › "Twinmotion e Unreal"
 * (ES5; a regra mora em js/unrealexport.js). window.UnrealExportUI
 *
 * Junta a cena que o render já lê (BimRender.extrair), as texturas, o sol
 * da data e hora do painel Render e os ambientes, e baixa UM zip:
 * projeto.glb + montar_na_unreal.py + LEIA-ME.txt.
 * Só lê o projeto: porta aberta vale no arquivo exportado, nunca na tela.
 * ===================================================================== */
(function (global) {
  "use strict";

  function U() { return global.UnrealExport; }
  function BR() { return global.BimRender; }
  function B() { return global.BIM; }
  function toast(t, k, ms) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info", ms); } catch (e) {} }

  function png(canvas) {
    return new Promise(function (ok, erro) {
      canvas.toBlob(function (b) {
        if (!b) return erro(new Error("o navegador não gerou a imagem"));
        var fr = new FileReader();
        fr.onload = function () { ok({ bytes: new Uint8Array(fr.result), mime: "image/png" }); };
        fr.onerror = erro; fr.readAsArrayBuffer(b);
      }, "image/png");
    });
  }

  /* a foto multiplicada pela tinta, em luz linear (a mesma conta do material na tela) */
  function tingir(url, tinta) {
    return new Promise(function (ok) {
      var img = new Image();
      img.onerror = function () { ok(null); };
      img.onload = function () {
        try {
          var cv = document.createElement("canvas"); cv.width = img.naturalWidth; cv.height = img.naturalHeight;
          var ctx = cv.getContext("2d"); ctx.drawImage(img, 0, 0);
          var d = ctx.getImageData(0, 0, cv.width, cv.height), a = d.data, tab = [], c, v, i;
          for (c = 0; c < 3; c++) {
            tab[c] = new Uint8Array(256);
            for (v = 0; v < 256; v++) {
              var lin = v <= 10 ? v / 255 / 12.92 : Math.pow((v / 255 + 0.055) / 1.055, 2.4);
              lin = Math.min(1, lin * tinta[c]);
              tab[c][v] = Math.round(255 * (lin <= 0.0031308 ? lin * 12.92 : 1.055 * Math.pow(lin, 1 / 2.4) - 0.055));
            }
          }
          for (i = 0; i < a.length; i += 4) { a[i] = tab[0][a[i]]; a[i + 1] = tab[1][a[i + 1]]; a[i + 2] = tab[2][a[i + 2]]; }
          ctx.putImageData(d, 0, 0);
          png(cv).then(ok, function () { ok(null); });
        } catch (e) { ok(null); }
      };
      img.src = url;
    });
  }

  /* a textura em bytes. Falha não derruba a exportação: o material sai só com a cor, e a tela diz quantas faltaram */
  function bytesDe(t) {
    var f = t.fonte;
    try {
      if (f.url && f.tinta) return tingir(f.url, f.tinta);
      if (f.url) {
        return fetch(f.url).then(function (r) {
          if (!r.ok) throw new Error(r.status);
          return r.arrayBuffer();
        }).then(function (b) {
          var a = new Uint8Array(b);
          /* o glTF só aceita PNG e JPEG: decide pelo conteúdo, não pela extensão */
          var mime = a[0] === 0x89 && a[1] === 0x50 ? "image/png" : (a[0] === 0xFF && a[1] === 0xD8 ? "image/jpeg" : "");
          return mime ? { bytes: a, mime: mime } : null;
        })["catch"](function () { return null; });
      }
      var cv = document.createElement("canvas");
      if (f.imagem) {
        cv.width = Math.min(2048, f.imagem.naturalWidth || f.imagem.width); cv.height = Math.min(2048, f.imagem.naturalHeight || f.imagem.height);
        cv.getContext("2d").drawImage(f.imagem, 0, 0, cv.width, cv.height);
      } else {
        cv.width = f.w; cv.height = f.h;
        var ctx = cv.getContext("2d"), img = ctx.createImageData(f.w, f.h);
        img.data.set(f.pixels);
        ctx.putImageData(img, 0, 0);
      }
      return png(cv)["catch"](function () { return null; });
    } catch (e) { return Promise.resolve(null); }
  }

  var X = {
    ativo: function () { try { return !!(BR() && BR().ativo() && U() && global.BimBcf); } catch (e) { return false; } },

    registrar: function (reg) {
      var R = global.BimRibbon, self = this;
      if (!this.ativo() || !R || !reg) return false;
      R.acrescentar("vista", "Vista", "Apresentação", [
        { id: "unreal", rotulo: "Twinmotion\ne Unreal", icone: "baixar", grande: true, dica: "Leva o projeto para o Twinmotion ou a Unreal Engine: geometria, materiais e luminárias (na Unreal, também sol, câmeras e passeio). Dali saem as imagens, o vídeo e o programa para o cliente." }
      ]);
      reg.unreal = function () { self.abrir(); return true; };
      return true;
    },

    abrir: function () {
      var self = this, UI = global.UI;
      if (!UI || !UI.modal) return this.exportar({});
      UI.modal("Exportar para Twinmotion e Unreal",
        '<p style="margin:0 0 8px">Gera um arquivo .zip para abrir no Twinmotion (mais simples) ou na Unreal Engine 5. Só o computador que renderiza precisa do programa; quem recebe o resultado não instala nada.</p>' +
        '<p style="margin:0 0 8px">O sol é o da data e hora escolhidas no painel Render.</p>' +
        '<p><label><input type="checkbox" id="ue-portas" checked> Portas abertas no passeio</label></p>' +
        '<p><label>Imagens <select id="ue-img" style="max-width:100%"><option value="3840x2160">4K (3840 × 2160)</option><option value="7680x4320">8K (7680 × 4320, placa de vídeo forte)</option></select></label></p>' +
        '<p class="muted" style="font-size:12px;margin:0">O arquivo leva o projeto inteiro: envie só a quem pode vê-lo.</p>' +
        '<p id="ue-msg" role="status" style="margin:8px 0 0"></p>',
        [{ texto: "Cancelar", onClick: function () { UI.fecharModal(); } },
         { texto: "Exportar", classe: "primary", onClick: function () {
           var p = document.getElementById("ue-portas"), s = document.getElementById("ue-img"), m = document.getElementById("ue-msg");
           var wh = String(s ? s.value : "3840x2160").split("x");
           if (m) m.textContent = "Lendo o modelo…";
           self.exportar({ portas: !p || p.checked, largura: +wh[0], altura: +wh[1], aviso: function (t) { if (m) m.textContent = t; } });
         } }]);
    },

    /* devolve { nome, bytes, faltaram, pecas } (ou null); opc.semBaixar = só devolve (teste) */
    exportar: function (opc) {
      var o = opc || {}, self = this;
      var diz = o.aviso || function () {};
      if (this.ocupado) return Promise.resolve(null);
      this.ocupado = true;
      return global.RenderMat.carregar().then(function () {
        var b = BR(), antes = b._ext, poses = null, e, am;
        if (o.portas !== false && B() && B().portasAbertasPoses) poses = B().portasAbertasPoses();
        try { e = b.extrair({ poses: poses }); am = b.ambiente(); }
        finally { b._ext = antes; }   /* o painel Render guarda a última extração: ele não pode herdar as portas abertas daqui */
        if (!e || !e.grupos.length) throw new Error("não há o que exportar: abra ou modele algo primeiro");
        var cena = { grupos: e.grupos, materiais: e.materiais };
        var texturas = U().texturasDe(cena), imagens = {}, feitas = 0;
        /* de 8 em 8: uma por vez esperava um quadro da tela entre cada uma (com o 3D desenhando atrás, minutos) */
        var prox = 0;
        function puxar() {
          if (prox >= texturas.length) return Promise.resolve();
          var t = texturas[prox++];
          return bytesDe(t).then(function (r) {
            if (r) imagens[t.chave] = r;
            diz("Preparando as texturas: " + (++feitas) + " de " + texturas.length);
            return puxar();
          });
        }
        var vias = [], v;
        for (v = 0; v < 8; v++) vias.push(puxar());
        return Promise.all(vias).then(function () {
          return fetch("bim/unreal/montar_na_unreal.py").then(function (r) {
            if (!r.ok) throw new Error("não achei o roteiro da Unreal na instalação (bim/unreal)");
            return r.text();
          });
        }).then(function (modelo) {
          diz("Montando o arquivo…");
          var nome = self.nomeProjeto();
          var st = null; try { st = B().editarEstado(); } catch (x) {}
          var comodos = U().comodosDe(st && st.estado && st.estado.ambientes, e.origem);
          var solo = comodos.length ? Math.min.apply(null, comodos.map(function (c) { return c.y; })) : (e.chao ? e.chao.y - e.origem[1] : null);
          var dados = U().dadosRoteiro({
            solo: solo, nome: nome, cena: cena, camera: e.camera, comodos: comodos, luzes: e.luzes.map(function (l) { var c = JSON.parse(JSON.stringify(l)); c.ligada = b.luzLigada(l.id); return c; }),
            sol: am.sol.lux > 0 ? am.sol : null, largura: o.largura, altura: o.altura
          });
          var glb = U().montarGLB(cena, imagens, { nome: nome, luzes: dados.luzes });
          var pacote = global.BimBcf.zipEscrever({ "projeto.glb": glb.bytes, "montar_na_unreal.py": U().roteiro(modelo, dados), "LEIA-ME.txt": U().leiaMe(nome) });
          var arquivo = "nativbim-unreal-" + U().ascii(nome).toLowerCase() + ".zip";
          if (!o.semBaixar) self.baixar(arquivo, pacote);
          var r = { nome: arquivo, bytes: pacote, faltaram: glb.faltaram.length, pecas: glb.json.meshes.length, luzes: dados.luzes.length, cameras: dados.cameras.length, portas: poses ? Object.keys(poses).length : 0 };
          diz("Pronto: " + arquivo + " (" + Math.round(pacote.length / 1048576) + " MB)" + (r.faltaram ? " — " + r.faltaram + " textura(s) não carregaram e saíram só na cor" : "") + ".");
          return r;
        });
      }).then(function (r) { self.ocupado = false; return r; }, function (err) {
        self.ocupado = false;
        var t = "Não consegui exportar: " + (err && err.message || err) + ".";
        diz(t); toast(t, "erro", 9000);
        try { console.error(err); } catch (x) {}
        return null;
      });
    },

    nomeProjeto: function () {
      try { var k = BR().obraKey(), o = global.Store && global.Store.get ? global.Store.get("obras", k) : null; if (o && o.nome) return o.nome; } catch (e) {}
      return "Projeto";
    },

    baixar: function (nome, bytes) {
      var url = URL.createObjectURL(new Blob([bytes], { type: "application/zip" }));
      var a = document.createElement("a"); a.href = url; a.download = nome;
      document.body.appendChild(a); a.click(); a.parentNode.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    }
  };

  global.UnrealExportUI = X;
})(typeof window !== "undefined" ? window : this);
