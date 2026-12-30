/* =====================================================================
 * bimvaoparede.js — ABERTURA NA PAREDE SEM ESQUADRIA (o vão). Motor puro.
 *
 * Por que existe (pedido 263): para abrir um vão de passagem, um passa-prato
 * ou um vão de ar-condicionado era preciso pôr uma porta e conviver com a
 * folha no desenho e na contagem.
 *
 * O vão é uma FAMÍLIA HOSPEDADA como porta e janela: quem recorta a parede,
 * acompanha quando ela anda, desconta a alvenaria e o revestimento e deixa
 * arrastar e cotar é o que já existe (js/bimedit.js, js/bimvaoarr.js). Aqui
 * ficam a definição da família e a conta dos dois cantos.
 *
 * ⚠ A família tem quatro filetes de 2 mm (os cantos do vão): sem nenhum
 * sólido o 3D desenha um cubo de marcação no lugar, e sem eles não haveria
 * onde clicar para selecionar a abertura.
 * ⚠ semQuantitativo: o vão não é peça que se compra — não vira linha de
 * orçamento; o efeito dele é a área descontada da parede.
 *
 * Teste: node tools/test-bimvaoparede.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var FAM = "ra-vao-abertura", MIN = 0.10, PEITORIL_ZERO = 0.03;

  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fmt(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }

  function familia() {
    function P(nome, valor, grupo, desc) { var o = { nome: nome, tipoDado: "comprimento", escopo: "instancia", valor: valor, grupo: grupo }; if (desc) o.descricao = desc; return o; }
    function cx(id, nome, x, y, dx, dy, vis) { var o = { id: id, nome: nome, forma: "caixa", x: x, y: y, z: "0", dx: dx, dy: dy, dz: "Espessura_parede", material: "", cor: "#9aa3ab" }; if (vis) o.visivel = vis; return o; }
    return {
      id: FAM, nome: "Abertura na parede (vão sem esquadria)", categoria: "generico", hospedagem: "parede", previa: "modelador", oculta: true, semQuantitativo: true, medidasNaPeca: true,
      descricao: "Vão aberto na parede, sem porta nem janela. Recorta a parede e desconta a área.",
      parametros: [P("Largura", 0.90, "Dimensões"), P("Altura", 2.10, "Dimensões"), P("Peitoril", 0, "Dimensões", "Altura do piso até a base do vão"),
        P("Espessura_parede", 0.15, "Hospedeiro", "Vem da parede onde o vão está")],
      tipos: [{ id: "livre", nome: "Vão livre", valores: {} }],
      abertura: { largura: "Largura", altura: "Altura", peitoril: "Peitoril" },
      solidos: [
        cx("ce", "Canto esquerdo", "-Largura/2 + 0.001", "Peitoril", "0.002", "Altura"),
        cx("cd", "Canto direito", "Largura/2 - 0.001", "Peitoril", "0.002", "Altura"),
        cx("ct", "Canto de cima", "0", "Peitoril + Altura - 0.002", "Largura", "0.002"),
        cx("cb", "Canto de baixo", "0", "Peitoril", "Largura", "0.002", "Peitoril > 0")
      ],
      quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Abertura na parede (vão sem esquadria)" }
    };
  }

  function paredeReta(c) { return !!c && c.tipo === "parede" && !c.arco && c.comprimento > 0 && c.espessura > 0 && isFinite(c.cx) && isFinite(c.cz) && isFinite(c.rotY); }
  function baseDe(par) { return num(par.cy, 0) - num(par.altura, 0) / 2; }
  /* o ponto do mundo no sistema da parede: t ao longo do eixo (0 = meio), w de lado — a mesma convenção do BimEdit */
  function local(par, p) {
    var dx = p.x - par.cx, dz = p.z - par.cz, c = Math.cos(par.rotY), s = Math.sin(par.rotY);
    return { t: dx * c - dz * s, w: dx * s + dz * c };
  }
  function ponto(par, t, w, y) {
    var c = Math.cos(par.rotY), s = Math.sin(par.rotY);
    return [par.cx + t * c + w * s, y, par.cz - t * s + w * c];
  }
  /* a parede reta que contém o ponto (planta): dentro da espessura, com a folga pedida; a do nível atual vale mais */
  function paredeNoPonto(estado, p, o) {
    o = o || {};
    var tol = num(o.tol, 0.05), melhor = null, nota = Infinity;
    ((estado && estado.caixas) || []).forEach(function (c) {
      if (!paredeReta(c)) return;
      var q = local(c, p); if (Math.abs(q.w) > c.espessura / 2 + tol || Math.abs(q.t) > c.comprimento / 2 + tol) return;
      var n = Math.abs(q.w);
      if (o.y != null && Math.abs(baseDe(c) - o.y) > 0.3) n += 100;   /* parede de outro pavimento por baixo do cursor */
      if (n < nota) { nota = n; melhor = c; }
    });
    return melhor;
  }
  /* os dois cantos → o vão. a, b = {x, z, y?}; com y nos dois (3D) a altura sai dos cantos, sem (planta) sai da barra */
  function medir(par, a, b, barra) {
    if (!paredeReta(par)) return { ok: false, erro: "A abertura vai numa parede reta criada no modelador." };
    var L = par.comprimento, H = par.altura, base = baseDe(par);
    var ta = lim(local(par, a).t, -L / 2, L / 2), tb = lim(local(par, b).t, -L / 2, L / 2);
    var larg = r3(Math.abs(tb - ta)), t = r3((ta + tb) / 2), pe, alt;
    if (a.y != null && b.y != null) {
      pe = lim(Math.min(a.y, b.y) - base, 0, H); var topo = lim(Math.max(a.y, b.y) - base, 0, H);
      if (pe < PEITORIL_ZERO) pe = 0;   /* canto no pé da parede = vão até o piso, sem filete de 1 cm */
      alt = topo - pe;
    } else {
      pe = lim(num(barra && barra.peitoril, 0), 0, H); alt = Math.min(num(barra && barra.altura, 2.10), H - pe);
    }
    pe = r3(pe); alt = r3(alt);
    var r = { ok: true, t: t, largura: larg, altura: alt, peitoril: pe };
    if (larg < MIN - 1e-9) { r.ok = false; r.erro = "Afaste os dois cantos ao menos " + fmt(MIN) + " m ao longo da parede."; }
    else if (alt < MIN - 1e-9) { r.ok = false; r.erro = "A altura do vão ficou menor que " + fmt(MIN) + " m."; }
    return r;
  }
  /* o motor da parede ignora calado o vão que se sobrepõe a outro no comprimento: aqui ele é recusado com o motivo */
  function ocupado(vaosDaParede, t, largura) {
    var x0 = t - largura / 2, x1 = t + largura / 2;
    return (((vaosDaParede && vaosDaParede.aceitos) || []).some(function (v) { return v.x0 < x1 - 1e-6 && v.x1 > x0 + 1e-6; }));
  }
  function op(id, par, m) {
    return { op: "familia", id: id, famId: FAM, tipoId: "livre", host: { id: par.id, t: m.t }, inst: { Largura: m.largura, Altura: m.altura, Peitoril: m.peitoril, Espessura_parede: par.espessura } };
  }
  /* a prévia: o retângulo no 3D (pares de pontos, nas duas faces) e o polígono na planta */
  function contorno3d(par, m) {
    var h = par.espessura / 2 + 0.005, base = baseDe(par), y0 = base + m.peitoril, y1 = y0 + m.altura, t0 = m.t - m.largura / 2, t1 = m.t + m.largura / 2, segs = [];
    [h, -h].forEach(function (w) {
      var q = [ponto(par, t0, w, y0), ponto(par, t1, w, y0), ponto(par, t1, w, y1), ponto(par, t0, w, y1)];
      for (var i = 0; i < 4; i++) segs.push(q[i], q[(i + 1) % 4]);
    });
    return segs;
  }
  function contornoPlanta(par, m) {
    var h = par.espessura / 2, t0 = m.t - m.largura / 2, t1 = m.t + m.largura / 2;
    return [ponto(par, t0, -h, 0), ponto(par, t1, -h, 0), ponto(par, t1, h, 0), ponto(par, t0, h, 0)].map(function (q) { return { x: q[0], z: q[2] }; });
  }

  var BimVaoParede = {
    FAM: FAM, MIN: MIN, familia: familia, local: local, ponto: ponto, baseDe: baseDe, paredeReta: paredeReta,
    paredeNoPonto: paredeNoPonto, medir: medir, ocupado: ocupado, op: op, contorno3d: contorno3d, contornoPlanta: contornoPlanta
  };
  if (global.FamiliasRA && global.FamiliasRA.registrar) global.FamiliasRA.registrar([familia()]);
  global.BimVaoParede = BimVaoParede;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVaoParede;
})(typeof window !== "undefined" ? window : globalThis);
