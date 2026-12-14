#!/usr/bin/env node
/* =====================================================================
 * espelhar-do-servidor.js — o espelho da SINAPI (app/data) copiado do
 * servidor OrçaPRO quando a CAIXA recusa o GitHub
 *
 * ⚠ POR QUE ISTO EXISTE (14/12/2026). Em 13/12 o job "Coletar SINAPI" falhou
 *   com "Unexpected token '<'": a API da CAIXA (lista Downloads) passou a
 *   devolver uma página HTML de bloqueio para as máquinas do GitHub. O mesmo
 *   endereço responde JSON do PC da RA e do VPS. O servidor coletou a 11/2026
 *   em 12/12 e os clientes a receberam; só o espelho ficou na 10/2026, e o
 *   e-mail de falha chegava a cada execução.
 *
 * O servidor roda o MESMO coletar-sinapi.js todo dia (sinapi-vps.js), com a
 * mesma conferência, e publica os mesmos arquivos em /analitico/. Este
 * programa baixa de lá o que falta no espelho e CONFERE de novo antes de
 * gravar (UF, competência, regime, tamanho, analítico do mesmo mês) — nada
 * entra só porque veio do servidor. Competência incompleta não entra.
 *
 * USO
 *   node ferramentas/espelhar-do-servidor.js --janela 9 --desonerada 2 --podar
 *   node ferramentas/espelhar-do-servidor.js --comp 2026-11
 *   SINAPI_SERVIDOR=https://... (padrão: o licencaServer do app)
 * ===================================================================== */
"use strict";
var fs = require("fs");
var path = require("path");
var https = require("https");
var zlib = require("zlib");
var { execFileSync } = require("child_process");

var RAIZ = path.resolve(__dirname, "..");
var DADOS = path.join(RAIZ, "app", "data");
var SERVIDOR = (process.env.SINAPI_SERVIDOR || "https://187-127-40-14.sslip.io").replace(/\/$/, "");
var UFS = ["AC","AL","AM","AP","BA","CE","DF","ES","GO","MA","MG","MS","MT","PA","PB","PE","PI","PR","RJ","RN","RO","RR","RS","SC","SE","SP","TO"];

function log(m) { console.log("[espelhar] " + m); }

function baixar(url, tentativas) {
  tentativas = tentativas || 3;
  return new Promise(function (ok, falha) {
    https.get(url, { headers: { "User-Agent": "orcapro-espelho" }, timeout: 120000 }, function (r) {
      if (r.statusCode !== 200) { r.resume(); return falha(new Error("HTTP " + r.statusCode + " em " + url)); }
      var partes = [];
      r.on("data", function (d) { partes.push(d); });
      r.on("end", function () { ok(Buffer.concat(partes)); });
      r.on("error", falha);
    }).on("error", falha).on("timeout", function () { this.destroy(new Error("tempo esgotado em " + url)); });
  }).catch(function (e) {
    if (tentativas <= 1) throw e;
    return new Promise(function (r) { setTimeout(r, 5000); }).then(function () { return baixar(url, tentativas - 1); });
  });
}

function mesAnterior(c, n) {
  var a = +c.slice(0, 4), m = +c.slice(5, 7) - n;
  while (m < 1) { m += 12; a--; }
  return a + "-" + (m < 10 ? "0" : "") + m;
}

function completas(sufixo) {
  var vistas = {};
  fs.readdirSync(DADOS).forEach(function (f) {
    var m = f.match(new RegExp("^sinapi-([A-Z]{2})-(\\d{4}-\\d{2})" + sufixo + "\\.json\\.gz$"));
    if (m) (vistas[m[2]] = vistas[m[2]] || {})[m[1]] = 1;
  });
  var out = {};
  Object.keys(vistas).forEach(function (c) { out[c] = Object.keys(vistas[c]).length; });
  return out;
}

/* a mesma conferência do coletar-sinapi.js (validar / validarDes) */
function conferir(uf, comp, s, a, des) {
  var p = [], rot = des ? " desonerado" : "";
  if (String(s.uf).toUpperCase() !== uf) p.push(uf + ": sintético" + rot + " diz UF " + s.uf);
  if (String(s.mes) !== comp) p.push(uf + ": sintético" + rot + " diz competência " + s.mes);
  if (!(s.dados && s.dados.length > 5000)) p.push(uf + ": sintético" + rot + " com só " + ((s.dados || []).length) + " itens");
  if (des ? s.desonerado !== true : typeof s.desonerado !== "boolean") p.push(uf + ": sintético" + rot + " sem o regime certo declarado");
  if (des && a.desonerado !== true) p.push(uf + ": analítico desonerado NÃO se declara desonerado");
  if (!(a.dados && a.dados.length > 5000)) p.push(uf + ": analítico" + rot + " com só " + ((a.dados || []).length) + " composições");
  var mesA = String(a.mes || "").replace(/^(\d{2})\/(\d{4})$/, "$2-$1");
  if (mesA !== comp) p.push(uf + ": analítico" + rot + " é de " + a.mes + ", não de " + comp);
  return p;
}

/* uma competência inteira (27 UFs), ou nada: baixa tudo, confere tudo, só então grava */
async function espelhar(comp, des) {
  var suf = des ? "-desonerada" : "", arquivos = [], problemas = [];
  for (var i = 0; i < UFS.length; i++) {
    var uf = UFS[i];
    var nS = "sinapi-" + uf + "-" + comp + suf + ".json.gz", nA = "sinapi-" + uf + "-" + comp + suf + "-analitico.json.gz";
    var bS, bA, s, a;
    try {
      bS = await baixar(SERVIDOR + "/analitico/" + nS);
      bA = await baixar(SERVIDOR + "/analitico/" + nA);
      s = JSON.parse(zlib.gunzipSync(bS).toString("utf8"));
      a = JSON.parse(zlib.gunzipSync(bA).toString("utf8"));
    } catch (e) { problemas.push(uf + ": " + (e && e.message)); continue; }
    var p = conferir(uf, comp, s, a, des);
    if (p.length) { problemas = problemas.concat(p); continue; }
    arquivos.push([nS, bS], [nA, bA]);
  }
  if (problemas.length) throw new Error(comp + (des ? " desonerada" : "") + ": " + problemas.slice(0, 6).join("; ") + (problemas.length > 6 ? " (+" + (problemas.length - 6) + ")" : ""));
  arquivos.forEach(function (x) { fs.writeFileSync(path.join(DADOS, x[0]), x[1]); });
  log(comp + (des ? " desonerada" : "") + ": 27/27 UFs conferidas e gravadas");
}

/* o analítico de nome antigo (sem competência) acompanha a competência MAIS NOVA (ver sinapi-vps.js) */
function nomesAntigos(maisNova, desMaisNova) {
  UFS.forEach(function (uf) {
    var a = path.join(DADOS, "sinapi-" + uf + "-" + maisNova + "-analitico.json.gz");
    if (fs.existsSync(a)) fs.copyFileSync(a, path.join(DADOS, "sinapi-" + uf + "-analitico.json.gz"));
    if (desMaisNova) {
      var d = path.join(DADOS, "sinapi-" + uf + "-" + desMaisNova + "-desonerada-analitico.json.gz");
      if (fs.existsSync(d)) fs.copyFileSync(d, path.join(DADOS, "sinapi-" + uf + "-desonerada-analitico.json.gz"));
    }
  });
}

function podar(manter, manterDes) {
  var apagados = 0;
  fs.readdirSync(DADOS).forEach(function (f) {
    var m = f.match(/^sinapi-[A-Z]{2}-(\d{4}-\d{2})(-analitico)?\.json\.gz$/);
    var d = f.match(/^sinapi-[A-Z]{2}-(\d{4}-\d{2})-desonerada(-analitico)?\.json\.gz$/);
    if (m && manter.indexOf(m[1]) < 0) { fs.unlinkSync(path.join(DADOS, f)); apagados++; return; }
    if (d && manterDes.indexOf(d[1]) < 0) { fs.unlinkSync(path.join(DADOS, f)); apagados++; }
  });
  if (apagados) log("poda: " + apagados + " arquivos fora da janela removidos");
}

async function main() {
  var arg = {};
  process.argv.slice(2).forEach(function (a, i, all) {
    if (a.indexOf("--") === 0) arg[a.slice(2)] = (all[i + 1] && all[i + 1].indexOf("--") !== 0) ? all[i + 1] : true;
  });
  var st = JSON.parse((await baixar(SERVIDOR + "/api/bases-status")).toString("utf8"));
  var atual = st && st.sinapi && st.sinapi.competencia;
  if (!/^\d{4}-\d{2}$/.test(String(atual || ""))) throw new Error("o servidor não informou a competência da SINAPI");
  log("servidor: SINAPI " + atual + " (publicada em " + (st.sinapi.publicadoEm || "?") + ")");

  var janela = parseInt(arg.janela, 10) || 9, nDes = parseInt(arg.desonerada, 10) || 0;
  var alvos = arg.comp ? [String(arg.comp)] : Array.from({ length: janela }, function (_, i) { return mesAnterior(atual, i); });
  var desAlvos = arg.comp ? (nDes ? alvos : []) : alvos.slice(0, nDes);
  var tem = completas(""), temDes = completas("-desonerada");
  var falhas = [];
  for (var i = 0; i < alvos.length; i++) {
    var c = alvos[i];
    try {
      if (tem[c] === 27) log(c + ": já completa no espelho");
      else await espelhar(c, false);
      if (desAlvos.indexOf(c) >= 0) {
        if (temDes[c] === 27) log(c + " desonerada: já completa no espelho");
        else await espelhar(c, true);
      }
    } catch (e) { falhas.push(e.message); console.error("[espelhar] FALHOU " + e.message); }
  }
  if (!arg.comp && !falhas.length) {
    nomesAntigos(alvos[0], desAlvos[0]);
    if (arg.podar) podar(alvos, desAlvos);
  }
  execFileSync("node", [path.join(RAIZ, "ferramentas", "gerar-bases-status.js")], { stdio: "inherit" });
  if (falhas.length) { console.error("[espelhar] " + falhas.length + " falha(s) — nada da competência com falha foi gravado"); process.exit(1); }
}

main().catch(function (e) { console.error("[espelhar] " + (e && e.message)); process.exit(1); });
