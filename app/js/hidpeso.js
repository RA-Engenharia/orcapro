/* =====================================================================
 * hidpeso.js (HidPeso) — QUANTO PESAM as peças e as instalações do hidrossanitário (motor PURO, ES5). 28/12/2026.
 *
 * Pedido do Rogério: o peso dos tubos, das conexões e de todas as famílias do projeto tem de entrar nos cálculos ("imagina um prédio, esses valores são
 * significantes na somatória de cargas"). Uma conta só, usada pela ficha da peça (js/hidprops.js), pelo peso do modelo (js/bimpeso.js, pelo
 * `massaDe` que o js/gestao.js liga) e pelo quadro de cargas das instalações.
 *
 *   daPeca({ classe, ficha, foto, obj, valores, famId, tipoId }) → { lista: [{ g, refs, obs, cod }] } ou { motivo }
 *   doTubo(trecho, ficha)      → { kgm, aguaKgm, refs, obs } ou { motivo }
 *   modelo({ estado, avaliarFam, niveis, rede }) → { porId, sistemas, niveis, reservatorios, total, faltam }
 *   html(m) · csv(m)           → o quadro de cargas
 *
 * ⚠ CHEIO É O QUE A ESTRUTURA CARREGA; VAZIO É O QUE SE TRANSPORTA E SE IÇA. Os dois saem sempre lado a lado: uma caixa de 1.000 L vazia tem algumas dezenas de
 *   quilos e cheia passa de uma tonelada. Tubo de esgoto e pluvial entra com a seção PLENA (o entupimento enche o tubo): a favor da segurança. A ventilação é ar.
 * ⚠ SEM PESO NO CATÁLOGO = SAI EM `faltam`, NUNCA SOMA ZERO CALADO (a régua do js/bimpeso.js). A caixa d'água sem o peso do corpo soma a ÁGUA, que é a parte
 *   grande, e continua na lista do que falta.
 * ⚠ O PAVIMENTO é o que SEGURA a peça: até 0,5 m abaixo da laje o tubo está pendurado nela, então pesa nela (a mesma folga do js/hidpavimentos.js). A prumada
 *   é repartida pela altura que passa em cada pavimento.
 * Teste: node tools/test-hid-peso.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function D() { return dep("HidPropsDados", "./hidpropsdados.js"); }
  function HP() { return dep("HidPecas", "./hidpecas.js"); }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v) { var n = Number(v); return v !== null && v !== "" && v !== undefined && isFinite(n) ? n : null; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, casas) { var s = Number(v).toFixed(casas).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return s.join(","); }   // hid:ok milhar do número BR
  /* hid:fisica-inicio — g padrão (CGPM 1901), unidades e a massa específica da água: a MAIOR da tabela (4 °C), a favor da segurança, como no js/hidbaseapoio.js */
  var G_PADRAO = 9.80665, MIL = 1000, FOLGA = 0.5;
  function rhoAgua() { var H = dep("HidHidraulica", "./hidhidraulica.js"); return H && H.agua ? H.agua(4).rho : MIL; }
  function kN(kg) { return kg * G_PADRAO / MIL; }
  /* hid:fisica-fim */
  function origem(id, pag) { var f = D().fontes[id]; return f ? [f.doc, pag ? (/^Tabela/.test(txt(pag)) ? pag : "p. " + pag) : "", f.url || ""] : ["", "", ""]; }

  /* ---------------------------------------------------------------- a peça */
  /* hid:geometria-inicio — índices da forma curta do dado: [gramas, página, documento, código ou comprimento, observação]; o documento é [nome, edição, endereço, observação] */
  function linha(it, cod, obs) { var d = D().peso.docs[it[2]]; return { g: it[0], refs: [[d[0], it[1] ? "p. " + it[1] : "", d[2] || ""]], obs: "código " + cod + (obs || d[3] ? ", " + (obs || d[3]) : ""), cod: txt(cod) }; }
  function doCodigo(fab, cod) { var f = D().peso.itens[txt(fab)], it = f && f[txt(cod)]; return it ? linha(it, cod) : null; }
  /* pela própria peça: linha, tipo e bitolas, lidos da descrição do catálogo (tools/gerar-hid-props.js) */
  function daTabela(mat, tipo, dn, dn2) { var m = D().peso.pecas[txt(mat)], it = m && m[[tipo, dn, dn2 && txt(dn2) !== txt(dn) ? dn2 : ""].join("|")]; return it ? linha(it, it[3], it[4]) : null; }
  /* o conjunto "91351/91570" (bacia/caixa) só tem peso quando TODAS as partes têm: a bacia sozinha não é o peso do conjunto */
  function doConjunto(fab, cod) {
    var ps = {}, l = [], falta = [], tem = []; txt(cod).split("/").forEach(function (c) { if (c && !ps[c]) { ps[c] = 1; l.push(c); } });
    if (l.length < 2) { var u = doCodigo(fab, cod); return u ? { lista: [u] } : null; }
    l.forEach(function (c) { var w = doCodigo(fab, c); if (w) tem.push(w); else falta.push(c); });
    if (!tem.length) return null;
    if (falta.length) return { motivo: "o fabricante dá só o peso de parte do conjunto (" + tem.map(function (w) { return w.cod + ": " + txt(w.g / 1000).replace(".", ",") + " kg"; }).join("; ") + "); falta o código " + falta.join(", ") };
    return { lista: [{ g: tem.reduce(function (s, w) { return s + w.g; }, 0), refs: tem[0].refs, obs: "soma dos códigos " + l.join(" e "), cod: txt(cod) }] };
  }
  /* hid:geometria-fim */
  function fonteFamilia(v) { return [[[txt(v.Fabricante), txt(v.Linha)].filter(Boolean).join(", "), v.Pagina_ficha ? "p. " + v.Pagina_ficha : "", txt(v.Link_ficha)]]; }
  /* mais de um peso na lista = a ficha junta códigos diferentes (outra marca, outra embalagem): quem soma usa o MAIOR */
  function daPeca(q) {
    if (!D()) return { motivo: "os dados de peso não carregaram" };
    var o = q.obj || {}, v = q.valores || {}, c, p;
    if (q.classe === "conexao" && (p = daTabela(o.material, o.tipo, o.dn, o.dn2) || (o.tipo === "reducao" && o.dn2 ? daTabela(o.material, "bucha", o.dn, o.dn2) || daTabela(o.material, "luva_reducao", o.dn, o.dn2) : null))) return { lista: [p] };
    if (q.classe === "peca" && (p = daTabela("peca", o.peca, o.dn, "") || daTabela(o.material, o.peca, o.dn, ""))) return { lista: [p] };
    /* depois, o código da bitola certa (o que a foto do catálogo escolheu) */
    if (q.foto && (p = doCodigo(q.foto.fabricante, q.foto.codigo))) return { lista: [p] };
    if (q.classe === "acessorio" && (c = D().produtos[txt(o.acessorio) + "." + txt(o.variante)]) && c.peso && c.peso.g[txt(o.dn)] != null) return { lista: [{ g: c.peso.g[txt(o.dn)], refs: [origem(c.peso.f, c.peso.p)], obs: "" }] };
    if (q.classe === "familia") {
      if (num(v.Peso_kg) > 0) return { lista: [{ g: v.Peso_kg * MIL, refs: fonteFamilia(v), obs: "" }] };
      if ((p = doConjunto(v.Fabricante, v.Codigo))) return p;
      /* só o que a ficha chama de peso: "tampa 500 kg" é resistência, não peso */
      c = /\bpeso\s+(\d+(?:[.,]\d+)?)\s*kg\b/i.exec(txt(v.Cotas_ficha)); if (c) return { lista: [{ g: Number(c[1].replace(",", ".")) * MIL, refs: fonteFamilia(v), obs: "" }] };
      return { motivo: "a ficha do fabricante não traz o peso deste modelo" };
    }
    var l = [], ja = {};
    arr(q.ficha && q.ficha.comercial && q.ficha.comercial.fabricante).forEach(function (x) { var w = doCodigo(x.fabricante, x.codigo); if (w && !ja[w.g]) { ja[w.g] = 1; l.push(w); } });
    return l.length ? { lista: l } : { motivo: "o catálogo carregado não traz o peso deste código" };
  }
  /* o tubo: a massa por metro (norma ou catálogo) e a água que cabe nele. Sem o diâmetro interno tabelado (CPVC, enterrado), a área de dentro é a de fora menos a do
     material, que sai da própria massa ÷ densidade: nenhuma espessura é chutada */
  function doTubo(t, ficha) {
    if (!D()) return { motivo: "os dados de peso não carregaram" };
    var T = D().massaTubo, m = T[t.material] || T[txt(t.material) + "." + (t.pn || "")], kg = m && m.kgm[txt(t.dn)];
    if (kg == null) return { motivo: "nem a norma nem o catálogo carregado traz a massa deste tubo" };
    var r = { kgm: kg, aguaKgm: null, refs: [origem(m.f, m.p || m.t)], obs: m.obs || "", di: null };
    var di = ficha && ficha.hidraulica && ficha.hidraulica.diametroInterno ? num(ficha.hidraulica.diametroInterno.valor) : null, area = null;
    /* hid:fisica-inicio — área do círculo (m²); mm → m; g/cm³ → kg/m³ */
    if (di) { area = Math.PI * (di / 1000) * (di / 1000) / 4; r.di = di; }
    else {
      var lin = D().linhas[t.material], mat = lin && D().materiais[lin.material], dens = (lin && lin.campos && lin.campos.densidade) || (mat && mat.campos.densidade), de = num(t.diametro);
      if (dens && num(dens.v) && de) area = Math.PI * de * de / 4 - kg / (dens.v * 1000);
    }
    if (area > 0) r.aguaKgm = area * rhoAgua();
    /* hid:fisica-fim */
    return r;
  }

  /* ---------------------------------------------------------------- o modelo inteiro */
  /* o nome da peça como sai na lista de materiais ("Caixa d'água de polietileno 1.000 L"), não o código da família */
  function nomeFamilia(f) { var l = null; try { l = HP().listaMaterial({}, [{ famId: f.famId, tipoId: f.tipoId }])[0]; } catch (e) { l = null; } return txt(l && l.descricao) || txt(f.famId); }
  var SECO = { ventilacao: 1, gas: 1, frigorigeno: 1 };   /* sem água dentro */
  function doHidro(s) { var S = BI().SISTEMAS[s], g = S && S.grupo; return !!S && g !== "eletrica" && g !== "bandeja" && g !== "ar"; }
  /* as faixas dos pavimentos, da mais baixa à mais alta: a cota de cada nível menos a folga. Terreno, cobertura e barrilete entram (seguram tubo e caixa, embora não sejam
     pavimento de copiar, js/hidpavimentos.js); a fundação e a sondagem, não */
  function faixas(niveis) {
    var L = [];
    arr(niveis).forEach(function (n) { var c = n ? num(n.elevacao) : null; if (c != null && !/funda|sondag|estaca|sapata/i.test(txt(n.nome)) && !L.some(function (x) { return Math.abs(x.cota - c) < 0.01; })) L.push({ id: txt(n.id), nome: txt(n.nome) || "Nível", cota: c }); });   // hid:ok mesma cota (1 cm)
    L.sort(function (a, b) { return a.cota - b.cota; });
    return L.map(function (n) { return { id: n.id, nome: n.nome, cota: n.cota, metros: 0, vazio: 0, agua: 0, n: 0, semPeso: 0 }; });
  }
  function faixaDe(F, y) { var i, a = F[0]; for (i = 0; i < F.length; i++) if (F[i].cota <= y + FOLGA) a = F[i]; return a; }

  function modelo(e) {
    e = e || {}; if (!D() || !BI() || !HP()) return null;
    var est = e.estado || {}, R = e.rede || BI().rede(est, e.avaliarFam), P = HP(), F = faixas(e.niveis); if (!F.length) F = [{ id: "", nome: "Modelo", cota: -Infinity, metros: 0, vazio: 0, agua: 0, n: 0, semPeso: 0 }];
    var FT = dep("HidFotos", "./hidfotos.js"), direta = BI().trechosSemTubo ? BI().trechosSemTubo(R) : {}, memo = {}, porId = {}, sis = {}, ordS = [], falta = {}, ordF = [], res = [];
    var tot = { n: 0, comPeso: 0, metros: 0, vazio: 0, agua: 0 };
    function doSistema(s) { if (!sis[s]) { sis[s] = { id: s, nome: s === "aparelhos" ? "Aparelhos, caixas e equipamentos" : BI().SISTEMAS[s].nome, n: 0, comPeso: 0, metros: 0, vazio: 0, agua: 0 }; ordS.push(s); } return sis[s]; }
    /* onde = [[faixa, fração]]: a prumada reparte, o resto cai inteiro no pavimento que segura */
    function soma(id, s, nome, kg, agua, metros, onde, refs, motivo, qtdPeca, porMetro) {
      var S = doSistema(s), ok = kg != null; tot.n++; S.n++;
      if (ok) { tot.comPeso++; S.comPeso++; } else { var kf = nome + "|" + motivo; if (!falta[kf]) { falta[kf] = { nome: nome, motivo: motivo, n: 0 }; ordF.push(kf); } falta[kf].n++; }
      [tot, S].forEach(function (x) { x.vazio += kg || 0; x.agua += agua || 0; x.metros += metros || 0; });
      onde.forEach(function (o) { var f = o[0], w = o[1]; f.vazio += (kg || 0) * w; f.agua += (agua || 0) * w; f.metros += (metros || 0) * w; f.n += w; if (!ok) f.semPeso++; });
      var ant = porId[id]; if (ant && qtdPeca) { if (ok && ant.kg != null) ant.kg += kg; else { ant.kg = null; ant.motivo = ant.motivo || motivo; } return; }   /* conexão com bucha: duas peças no mesmo lugar */
      porId[id] = { kg: ok ? kg : null, agua: agua || 0, refs: refs || [], motivo: ok ? "" : motivo, nome: nome, porMetro: !!porMetro };
    }
    function maior(r) { return arr(r.lista).reduce(function (a, b) { return !a || b.g > a.g ? b : a; }, null); }
    arr(R.trechos).forEach(function (t) {
      if (!doHidro(t.sistema)) return;
      var k = [t.material, t.dn, t.pn || ""].join("|"), w = memo[k] || (memo[k] = doTubo(t, P.tubo(t.material, t.dn))), L = direta[txt(t.id)] ? 0 : num(t.comprimento) || 0, onde;
      var a = Math.min(t.p1.y, t.p2.y), b = Math.max(t.p1.y, t.p2.y);
      if (b - a < 1e-6) onde = [[faixaDe(F, a), 1]];   // hid:ok trecho deitado
      else { onde = []; F.forEach(function (f, i) { var lo = i ? f.cota - FOLGA : -Infinity, hi = i + 1 < F.length ? F[i + 1].cota - FOLGA : Infinity, d = Math.min(b, hi) - Math.max(a, lo); if (d > 1e-9) onde.push([f, d / (b - a)]); }); }   // hid:ok comprimento nulo
      if (!L) { porId[t.id] = { kg: 0, agua: 0, refs: [], motivo: "", nome: "junta direta, sem tubo" }; return; }
      soma(t.id, t.sistema, "Tubo DN " + t.dn + " " + ((BI().MATERIAIS[t.material] || {}).nome || t.material), w.motivo ? null : w.kgm * L, w.motivo || SECO[t.sistema] || !w.aguaKgm ? 0 : w.aguaKgm * L, L, onde, w.refs, w.motivo, false, true);
    });
    arr(R.conexoes).forEach(function (c0) {
      if (!doHidro(c0.sistema)) return;
      var partes = BI().partesConexao ? BI().partesConexao(c0) : [c0];
      partes.forEach(function (c, i) {
        var k = ["cx", c.material, c.tipo, c.dn, c.dn2 || "", c.chave || ""].join("|"), w = memo[k];
        if (!w) {
          var d2 = c.dn2 && txt(c.dn2) !== txt(c.dn) ? c.dn2 : null, f = FT && FT.daPeca ? FT.daPeca({ material: c.material, tipo: c.tipo, dn: c.dn, dn2: d2 }) : null;
          var fc = (c.chave && P.conexao(c.tipo, c.material, c.chave)) || (d2 ? P.conexao(c.tipo, c.material, c.dn + "x" + d2) || (/^(reducao|bucha_longa|luva_reducao)$/.test(c.tipo) ? P.conexao("bucha", c.material, c.dn + "x" + d2) : null) : P.conexao(c.tipo, c.material, c.dn));
          w = memo[k] = daPeca({ classe: "conexao", obj: c, ficha: fc, foto: f && f.codigo ? f : null });
        }
        var p = maior(w);
        soma(c0.id, c.sistema || c0.sistema, (c.nome || c.tipo) + " DN " + c.dn + (c.dn2 && txt(c.dn2) !== txt(c.dn) ? " x " + c.dn2 : ""), p ? p.g / MIL : null, 0, 0, [[faixaDe(F, c0.y), 1]], p && p.refs, w.motivo, i > 0);
      });
    });
    arr(R.acessorios).forEach(function (a) {
      if (!doHidro(a.sistema)) return;
      var w = daPeca({ classe: "acessorio", obj: a, ficha: P.acessorio(a.acessorio, a.variante, a.dn) }), p = maior(w);
      soma(a.id, a.sistema, a.nome + " DN " + a.dn, p ? p.g / MIL : null, 0, 0, [[faixaDe(F, a.centro.y), 1]], p && p.refs, w.motivo);
    });
    arr(R.pecas).forEach(function (k) {
      if (!doHidro(k.sistema)) return;
      var w = daPeca({ classe: "peca", obj: k, ficha: P.peca(k.peca, k.dn) }), p = maior(w);
      soma(k.id, k.sistema, ((BI().PECAS || {})[k.peca] || {}).nome || k.peca, p ? p.g / MIL : null, 0, 0, [[faixaDe(F, num(k.y) || 0), 1]], p && p.refs, w.motivo);
    });
    arr(est.familias).forEach(function (f) {
      if (!f || !/^hid-/.test(txt(f.famId)) || !P.familia(f.famId)) return;
      var av = null; try { av = e.avaliarFam(f.famId, f.tipoId, f.inst || {}); } catch (x) { av = null; }
      var v = (av && av.valores) || {}, w = daPeca({ classe: "familia", obj: f, famId: f.famId, tipoId: f.tipoId, valores: v }), p = maior(w), L = num(v.Volume_L) || num(v.Volume_boiler_L) || 0;
      var kn = "nome|" + f.famId + "|" + f.tipoId, nome = (memo[kn] || (memo[kn] = nomeFamilia(f))) + (L ? ", " + br(L, 0) + " L" : ""), fx = faixaDe(F, num(f.y) || 0), agua = L ? L / MIL * rhoAgua() : 0;
      soma(f.id, "aparelhos", nome, p ? p.g / MIL : null, agua, 0, [[fx, 1]], p && p.refs, w.motivo);
      if (agua) {
        var d = num(v.Diametro_base) || num(v.Diametro), ar = d ? Math.PI * d * d / 4 : null;   // hid:ok área do círculo
        res.push({ id: f.id, nome: nome, fabricante: txt(v.Fabricante), litros: L, nivel: fx.nome, x: num(f.x), y: num(f.y), z: num(f.z), agua: agua, vazio: p ? p.g / MIL : null, base_m2: ar, kNm2: ar ? kN(agua + (p ? p.g / MIL : 0)) / ar : null });
      }
    });
    return { porId: porId, sistemas: ordS.map(function (s) { return sis[s]; }), niveis: F.filter(function (f) { return f.n > 0; }), reservatorios: res, total: tot,
             faltam: ordF.map(function (k) { return falta[k]; }).sort(function (a, b) { return b.n - a.n; }) };
  }

  /* ---------------------------------------------------------------- o quadro de cargas */
  var AVISOS = ["Cheio = peça mais a água. Esgoto e pluvial entram com a seção plena; a água dentro das conexões e dos sifões não está somada.",
                "Peso próprio das instalações: não substitui a sobrecarga de uso nem o peso do enchimento, do shaft e das abraçadeiras."];
  function linhas(m) {
    var out = [];
    m.sistemas.forEach(function (s) { out.push(["Sistema", s.nome, s.metros, s.vazio, s.vazio + s.agua, s.comPeso + " de " + s.n]); });
    m.niveis.forEach(function (f) { out.push(["Pavimento", f.nome, f.metros, f.vazio, f.vazio + f.agua, ""]); });
    out.push(["Total", "Instalações do projeto", m.total.metros, m.total.vazio, m.total.vazio + m.total.agua, m.total.comPeso + " de " + m.total.n]);
    return out;
  }
  /* serve ao painel estreito do BIM (rola na horizontal) e à folha impressa */
  var CSS = ".hpe-rol{overflow-x:auto;margin-bottom:8px} .hpe-t{width:100%;border-collapse:collapse;font-size:12px} .hpe-t th,.hpe-t td{padding:4px 6px;text-align:right;vertical-align:top;border:0;border-bottom:1px solid var(--linha,#ddd);font-variant-numeric:tabular-nums}" +
            " .hpe-t th{font-weight:600;background:none;white-space:nowrap} .hpe-t td{white-space:nowrap} .hpe-t .hpe-e{text-align:left;min-width:90px;white-space:normal} .hpe-tot{margin:8px 0;font-size:13px} .hpe-nota{margin:4px 0 0;font-size:11.5px;opacity:.8} .hpe-falta{margin:6px 0} .hpe-falta summary{cursor:pointer;font-size:12px}";
  function tabela(cab, corpo) {   /* número à direita, texto à esquerda: a coluna é de texto quando a primeira célula cheia não é número com unidade. Célula em lista = uma linha para cada valor */
    var esq = cab.map(function (c, i) { var v = corpo.map(function (l) { return txt(Array.isArray(l[i]) ? l[i][0] : l[i]); }).filter(Boolean); return !v.length || !/^[\d.,]+( de \d+| k[gN](\/m²)?| m)?$/.test(v[0]); });
    function lin(l, t) { return "<tr>" + l.map(function (c, i) { return "<" + t + (esq[i] ? ' class="hpe-e"' : "") + ">" + (Array.isArray(c) ? c.map(esc).join("<br>") : esc(c)) + "</" + t + ">"; }).join("") + "</tr>"; }
    return '<div class="hpe-rol"><table class="hpe-t"><thead>' + lin(cab, "th") + "</thead><tbody>" + corpo.map(function (l) { return lin(l, "td"); }).join("") + "</tbody></table></div>";
  }
  /* ⚠ SEMPRE OS DOIS, kg primeiro (pedido do Rogério, 28/12/2026: "as medidas devem vir em kg e kN para ficar fácil para os leigos"): quem compra e quem
   * carrega lê kg; quem calcula a estrutura lê kN. Um sem o outro obriga alguém a converter de cabeça. */
  function kNTxt(kg) { var k = kN(kg); return br(k, k >= 10 ? 1 : k >= 0.1 || k === 0 ? 2 : k >= 0.01 ? 3 : k >= 0.001 ? 4 : 5) + " kN"; }   // hid:ok casas decimais do texto
  function peso(kg) { return br(kg, kg >= 100 ? 1 : kg >= 1 || kg === 0 ? 2 : 3) + " kg (" + kNTxt(kg) + ")"; }   // hid:ok casas decimais do texto
  function html(m) {
    if (!m || !m.total.n) return "";
    /* kg em cima e kN embaixo, na mesma célula (e o pavimento embaixo do nome do reservatório): em colunas separadas o último número ficava fora da janela no
     * painel estreito */
    function duplo(kg) { return [br(kg, 1) + " kg", kNTxt(kg)]; }
    function L(g) { return linhas(m).filter(function (l) { return l[0] === g; }).map(function (l) { return [l[1], l[2] ? br(l[2], 1) + " m" : "", duplo(l[3]), duplo(l[4])].concat(g === "Pavimento" ? [] : [l[5]]); }); }   // hid:ok colunas do quadro
    var K = ["Tubo", "Vazio", "Cheio de água"], t = m.total;
    var h = '<p class="hpe-tot"><b>' + peso(t.vazio + t.agua) + "</b> com água · " + peso(t.vazio) + " sem água · " + t.comPeso + " de " + t.n + " peças com peso</p>";
    h += "<h4>Por pavimento que segura</h4>" + tabela(["Pavimento"].concat(K), L("Pavimento"));
    h += "<h4>Por sistema</h4>" + tabela(["Sistema"].concat(K, ["Com peso"]), L("Sistema").concat(L("Total")));
    if (m.reservatorios.length) h += "<h4>Reservatórios cheios (carga concentrada)</h4>" + tabela(["Reservatório", "Vazio", "Cheio de água", "Na base"], m.reservatorios.map(function (r) {
      var c = r.agua + (r.vazio || 0); return [[r.nome, r.nivel], r.vazio == null ? "sem dado" : duplo(r.vazio), duplo(c), r.base_m2 ? [br(c / r.base_m2, 0) + " kg/m²", br(r.kNm2, 2) + " kN/m²", "em " + br(r.base_m2, 2) + " m²"] : "sem dado"]; }));   // hid:ok casas decimais
    if (m.faltam.length) h += '<details class="hpe-falta"><summary>' + m.faltam.length + " tipo(s) de peça sem peso no catálogo, fora desta soma</summary>" + tabela(["Peça", "Qtd.", "Por quê"], m.faltam.map(function (f) { return [f.nome, f.n, f.motivo]; })) + "</details>";
    return h + AVISOS.map(function (a) { return '<p class="hpe-nota">' + esc(a) + "</p>"; }).join("");
  }
  function csv(m) {
    function c(s) { s = txt(s); return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
    var l = [["Grupo", "Item", "Tubo (m)", "Vazio (kg)", "Vazio (kN)", "Cheio (kg)", "Cheio (kN)", "Peças com peso"]];
    linhas(m).forEach(function (x) { l.push([x[0], x[1], br(x[2], 2), br(x[3], 2), br(kN(x[3]), 3), br(x[4], 2), br(kN(x[4]), 3), x[5]]); });   // hid:ok colunas e casas decimais
    m.reservatorios.forEach(function (r) { var ch = r.agua + (r.vazio || 0), sv = r.vazio == null; l.push(["Reservatório", r.nome + " (" + r.nivel + ")", "", sv ? "sem dado" : br(r.vazio, 2), sv ? "sem dado" : br(kN(r.vazio), 3), br(ch, 2), br(kN(ch), 3), r.kNm2 ? br(ch / r.base_m2, 0) + " kg/m² (" + br(r.kNm2, 2) + " kN/m²) na base" : ""]); });   // hid:ok casas decimais
    m.faltam.forEach(function (f) { l.push(["Sem peso", f.nome, "", "", "", "", "", f.n + " peça(s): " + f.motivo]); });
    return l.map(function (x) { return x.map(c).join(";"); }).join("\r\n");
  }

  var API = { VERSAO: 1, daPeca: daPeca, doTubo: doTubo, modelo: modelo, linhas: linhas, AVISOS: AVISOS, html: html, csv: csv, kN: kN, kNTxt: kNTxt, peso: peso, CSS: CSS };
  global.HidPeso = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
