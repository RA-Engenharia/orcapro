/* =====================================================================
 * bimmarcaauto.js — MARCADOR AUTOMÁTICO de porta e janela (16/12/2026,
 * Fase 2 do plano "caminho curto").
 *
 * Antes: a porta nascia sem identificador e a pessoa precisava passar depois
 * por Anotar › "Identificar todos não identificados" (js/bimanot.js P5) — ou
 * esquecia, e a prancha saía sem P01/J01. Agora a porta e a janela já nascem
 * com o identificador na planta aberta, com a opção "Marcador" na Barra de
 * opções (js/bimbarraopcoes.js, `marcar`, ligada por padrão, lembrada).
 *
 *  · A etiqueta é a MESMA do P5: op `identificar` da vista, parâmetro padrão
 *    da categoria (porta e janela: ALL_MODEL_MARK = a Marca). Nada de desenho
 *    novo: quem desenha, move e apaga continua sendo o P5.
 *  ⚠ UM Ctrl+Z tira a peça E a etiqueta: o js/bim.js manda a porta dentro de
 *    um LOTE com a op `identificar` (o mesmo jeito da luminária que nasce com a
 *    ligação, js/eletilumui.js). Duas ops soltas deixariam a etiqueta órfã
 *    depois do primeiro Ctrl+Z.
 *  · O identificador é da vista: na planta aberta, nela. No 3D (17/12/2026,
 *    pendência da rodada Archicad) vai para a PLANTA DO NÍVEL da parede que
 *    recebe a peça — antes a porta posta no 3D nascia sem P01 e a prancha saía
 *    sem ele.
 *  · A planta que já mostra a MARCA DAS ESQUADRIAS (P01, J01 e a medida, as do
 *    quadro) não ganha a etiqueta (24/12/2026): seriam dois códigos na mesma
 *    porta. Aí a opção "Marcador" também sai da barra. Desligou "Mostrar marca
 *    de esquadrias" na vista, os dois voltam.
 *
 *   PURO (Node-testável): lote(opFam, cat, vistaId, param, idLote)
 *   TELA: catArmada(), aoColocar(opFam, fam) — chamado pelo js/bim.js
 * Teste: node tools/test-bimfavoritos.js (bloco do marcador)
 * ===================================================================== */
(function (global) {
  "use strict";

  var CATS = { porta: 1, janela: 1 };
  var VISTA_RE = /^d2p-[\w\-]{1,80}$/, PARAM_RE = /^[A-Za-z0-9_:]{1,60}$/;

  /* o lote "peça + etiqueta"; null quando não dá (categoria sem marcador, vista que não é planta, op sem id) */
  function lote(opFam, cat, vistaId, param, idLote) {
    if (!opFam || opFam.op !== "familia" || opFam.id == null || !CATS[cat]) return null;
    if (!VISTA_RE.test(String(vistaId || ""))) return null;
    var alvos = {}; alvos[String(opFam.id)] = PARAM_RE.test(String(param || "")) ? String(param) : "ALL_MODEL_MARK";
    return { op: "lote", id: String(idLote || ("marca-" + opFam.id)), origem: "modelar", pedido: (cat === "porta" ? "Porta" : "Janela") + " com identificador",
             ops: [opFam, { op: "identificar", vista: String(vistaId), alvos: alvos }] };
  }

  var BimMarcaAuto = {
    lote: lote,
    /* a categoria da família ARMADA agora (porta/janela) ou null — é o que decide se a barra mostra "Marcador" */
    catArmada: function () {
      var P = global.BimPlantaModelar, a = P && P.api ? P.api() : null, tr = null;
      try { tr = a && a.traco ? a.traco() : null; } catch (e) { tr = null; }
      var fid = tr && tr.famSel ? tr.famSel.famId : null; if (!fid) return null;
      var c = this._categoria(fid);
      return CATS[c] && !this.naPlanta(this._plantaDaVez()) ? c : null;
    },
    /* a planta já escreve a marca da esquadria? */
    naPlanta: function (d) { var P = global.Bim2D; try { return !!(d && d.id && P && P._marcaEsqLigada && P._marcaEsqLigada(d)); } catch (e) { return false; } },
    /* a planta aberta; no 3D, a do nível das ferramentas (a do nível da parede só se sabe no clique) */
    _plantaDaVez: function () {
      var d = null, G = global.Gestao, P = global.Bim2D, t = null;
      try { d = this._plantaAberta(); } catch (e) { d = null; }
      if (d) return d;
      try { t = G && G._d2PlantaDeTrabalho ? G._d2PlantaDeTrabalho() : null; return t && P && P.def ? P.def(t.id) || t : t; } catch (e2) { return null; }
    },
    _categoria: function (famId) {
      try { var F = global.BimFavoritosUI; if (F && F.categoriaFamilia) return F.categoriaFamilia(famId); } catch (e) {}
      return "";
    },
    ligado: function () { try { var B = global.BimBarraOpcoes; return !(B && B.cfg && B.cfg("familia").marcar === false); } catch (e) { return true; } },
    /* o js/bim.js chama ao colocar a família NUMA PAREDE. → o lote (peça + etiqueta) ou null (a peça vai sozinha, como antes) */
    aoColocar: function (opFam, fam, parede) {
      var cat = fam && CATS[fam.categoria] ? fam.categoria : this._categoria(opFam && opFam.famId);
      if (!CATS[cat] || !this.ligado()) return null;
      var AN = global.BimAnot, T = AN && AN.P5UI, P5 = AN && AN.P5;
      if (!T || !P5 || !T.ativoP5 || !T.ativoP5()) return null;
      /* a planta ABERTA; no 3D, a planta do nível da parede (sem ela a porta posta no 3D saía sem P01 na prancha) */
      var d = null; try { d = this._plantaAberta() || this._plantaDoNivel(parede); } catch (e) { d = null; }
      if (!d || !d.id || this.naPlanta(d)) return null;
      var param = P5.CATS && P5.CATS[cat] ? P5.CATS[cat].param : "ALL_MODEL_MARK";
      return lote(opFam, cat, d.id, param, "marca-" + opFam.id + "-" + Date.now().toString(36));
    },
    /* a planta nativa do nível da parede (Bim2D.idPlanta): o nível gravado nela ou, sem ele, o mais alto com o piso até a base dela */
    _plantaDoNivel: function (parede) {
      var P = global.Bim2D; if (!parede || !P || !P.niveis || !P.idPlanta || !P.def) return null;
      var L = []; try { L = P.niveis() || []; } catch (e) { L = []; }
      var n = null, nid = parede.nivelId != null ? String(parede.nivelId) : "";
      if (nid) n = L.filter(function (x) { return x && String(x.id) === nid; })[0] || null;
      if (!n) {
        var base = Number(parede.cy) - Number(parede.altura) / 2;
        if (!isFinite(base)) return null;
        L.forEach(function (x) { if (x && isFinite(+x.y) && +x.y <= base + 0.05 && (!n || +x.y > +n.y)) n = x; });
      }
      if (!n) return null;
      var id = P.idPlanta(n.id), d = null; try { d = P.def(id); } catch (e2) { d = null; }
      return d && d.id ? d : (VISTA_RE.test(id) ? { id: id } : null);
    },
    _plantaAberta: function () {
      var G = global.Gestao, P = global.Bim2D, at = null;
      try { at = G && G._bimVxEst ? G._bimVxEst().ativa : null; } catch (e) { at = null; }
      return at && /^d2p-/.test(at) && P && P.def ? P.def(at) : null;
    }
  };

  global.BimMarcaAuto = BimMarcaAuto;
  if (typeof module !== "undefined" && module.exports) module.exports = BimMarcaAuto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
