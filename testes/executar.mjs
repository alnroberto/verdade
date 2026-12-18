#!/usr/bin/env node
/*
 * Testes internos versionados da Terapia Verdade — criado em 18/12/2026.
 *
 * Sem dependências externas: usa apenas módulos nativos do Node
 * (node:assert, node:fs, node:path, node:url e node:vm).
 *
 * O harness extrai o <script> de ../index.html — a fonte única do
 * aplicativo — e o executa em contexto isolado, com substitutos mínimos
 * de DOM, armazenamento local e leitura de arquivo. Assim, os testes
 * exercitam o código real publicado, sem navegador e sem rede.
 *
 * Como rodar, a partir da raiz do repositório:
 *   node testes/executar.mjs
 * Código de saída 0 indica sucesso; qualquer falha sai com código 1.
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(raiz, "index.html"), "utf8");
const encontrado = html.match(/<script>([\s\S]*)<\/script>/);
assert.ok(encontrado, "index.html deve conter um bloco <script>");
const codigoDoApp = encontrado[1];

/* ---------- substitutos mínimos de navegador ---------- */

function criarElemento() {
  const ouvintes = {};
  return {
    innerHTML: "",
    textContent: "",
    value: "",
    disabled: false,
    style: {},
    ouvintes,
    classList: {
      add() {},
      remove() {},
      toggle() {},
      contains() { return false; },
    },
    setAttribute() {},
    getAttribute() { return null; },
    hasAttribute() { return false; },
    removeAttribute() {},
    addEventListener(tipo, fn) { ouvintes[tipo] = fn; },
    querySelectorAll() { return []; },
    appendChild() {},
    click() {},
    remove() {},
    focus() {},
  };
}

function criarApp() {
  const elementos = new Map();
  const elemento = (chave) => {
    if (!elementos.has(chave)) elementos.set(chave, criarElemento());
    return elementos.get(chave);
  };
  const armazenamento = new Map();

  const contexto = {
    console,
    setTimeout,
    clearTimeout,
    document: {
      querySelector: (seletor) => elemento("q:" + seletor),
      querySelectorAll: () => [],
      getElementById: (id) => elemento("id:" + id),
      createElement: () => criarElemento(),
      body: criarElemento(),
    },
    window: {
      addEventListener() {},
      scrollTo() {},
    },
    localStorage: {
      getItem: (chave) => (armazenamento.has(chave) ? armazenamento.get(chave) : null),
      setItem: (chave, valor) => armazenamento.set(chave, String(valor)),
      removeItem: (chave) => armazenamento.delete(chave),
    },
    Blob: class Blob {},
    URL: { createObjectURL: () => "blob:teste", revokeObjectURL() {} },
    FileReader: class FileReader {
      readAsText(arquivo) {
        this.result = arquivo._texto;
        if (this.onload) this.onload();
      }
    },
  };
  vm.createContext(contexto);
  vm.runInContext(codigoDoApp, contexto, { filename: "index.html<script>" });
  return { app: contexto, elementos, armazenamento };
}

/* Simula a escolha de arquivo no campo de restauração da cópia,
   seguida da confirmação da pré-visualização, quando houver. */
function escolherCopia({ elementos }, texto, tamanho) {
  const campo = elementos.get("q:#restoreFile");
  assert.ok(campo && campo.ouvintes.change, "campo de restauração deve ter ouvinte");
  campo.ouvintes.change({
    target: {
      files: [{ size: tamanho ?? Buffer.byteLength(texto, "utf8"), _texto: texto }],
      value: "arquivo-escolhido",
    },
  });
}

function restaurarCopia(ambiente, texto, tamanho) {
  escolherCopia(ambiente, texto, tamanho);
  const confirmar = ambiente.elementos.get("q:#btnRestoreYes");
  if (confirmar && confirmar.ouvintes.click) confirmar.ouvintes.click();
  return ambiente.app;
}

/* ---------- registro de testes ---------- */

const testes = [];
function teste(nome, fn) { testes.push({ nome, fn }); }

/* ---------- escape de texto da pessoa usuária ---------- */

teste("esc neutraliza marcação, aspas e e comercial", () => {
  const { app } = criarApp();
  assert.equal(
    app.esc('<script>alert("x")</script> & \'aspas\''),
    "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;aspas&#39;",
  );
  assert.equal(app.esc(null), "");
  assert.equal(app.esc(undefined), "");
  assert.equal(app.esc(42), "42");
});

teste("reflexão escrita é exibida escapada no leitor de passos", () => {
  const { app, elementos } = criarApp();
  const ataque = '</textarea><script>alert(1)</script>';
  app.state.reflexoes["sinais:2"] = ataque;
  app.state.moduloAtual = "sinais";
  app.abrirTela(2); // passo do tipo Reflexão do módulo V
  const exibido = elementos.get("q:#playerBody").innerHTML;
  assert.ok(!exibido.includes(ataque), "texto da pessoa não pode virar marcação");
  assert.ok(exibido.includes("&lt;/textarea&gt;&lt;script&gt;"));
});

/* ---------- importação: somente progresso ---------- */

teste("cópia adulterada importa progresso, mas não troca o conteúdo oficial", () => {
  const ambiente = criarApp();
  const titulosAntes = ambiente.app.MODULES.map((m) => m.titulo);
  const copia = JSON.stringify({
    app: "VERDADE",
    tipo: "backup",
    esquema: 1,
    modulos: [
      { id: "sinais", titulo: "TÍTULO ADULTERADO", telas: [
        { tipo: "Conteúdo", titulo: "Passo adulterado", texto: "texto adulterado" },
      ] },
    ],
    progresso: {
      concluidas: { "sinais:0": true },
      reflexoes: { "sinais:2": "registro legítimo" },
      autoavaliacoes: {},
      checkin: {},
      checkinData: null,
      ultimaPosicao: { modulo: "sinais", tela: 0 },
    },
  });
  const app = restaurarCopia(ambiente, copia);
  assert.deepEqual(app.MODULES.map((m) => m.titulo), titulosAntes);
  assert.ok(!JSON.stringify(app.MODULES).includes("ADULTERADO"));
  assert.equal(app.state.concluidas["sinais:0"], true);
  assert.equal(app.state.reflexoes["sinais:2"], "registro legítimo");
});

teste("estrutura salva no aparelho é ignorada no carregamento", () => {
  const { app, armazenamento } = criarApp();
  const titulosAntes = app.MODULES.map((m) => m.titulo);
  armazenamento.set(app.STORAGE_KEY, JSON.stringify({
    app: "VERDADE",
    esquema: 1,
    progresso: { concluidas: { "nomear:0": true }, reflexoes: {}, autoavaliacoes: {} },
    estrutura: { importada: true, modulos: [
      { id: "nomear", titulo: "TÍTULO ADULTERADO", telas: [] },
    ] },
  }));
  app.carregar();
  assert.deepEqual(app.MODULES.map((m) => m.titulo), titulosAntes);
  assert.equal(app.state.concluidas["nomear:0"], true);
});

teste("cópia sem assinatura do formato é recusada sem tocar o estado", () => {
  const ambiente = criarApp();
  ambiente.app.state.concluidas = { "sinais:0": true };
  for (const invalida of [
    JSON.stringify({ app: "VERDADE", progresso: { concluidas: { "corpo:0": true } } }),
    JSON.stringify({ tipo: "backup", progresso: { concluidas: { "corpo:0": true } } }),
    JSON.stringify([{ app: "VERDADE", tipo: "backup" }]),
    "isto não é JSON",
  ]) {
    const app = restaurarCopia(ambiente, invalida);
    assert.deepEqual(Object.keys(app.state.concluidas), ["sinais:0"]);
  }
});

teste("arquivo acima do teto de tamanho é recusado antes da leitura", () => {
  const ambiente = criarApp();
  ambiente.app.state.concluidas = { "sinais:0": true };
  const copiaValida = JSON.stringify({
    app: "VERDADE", tipo: "backup",
    progresso: { concluidas: { "corpo:0": true } },
  });
  const app = restaurarCopia(ambiente, copiaValida, 2 * 1024 * 1024 + 1);
  assert.deepEqual(Object.keys(app.state.concluidas), ["sinais:0"]);
});

teste("pré-visualização não substitui o progresso; cancelar mantém o estado", () => {
  const ambiente = criarApp();
  ambiente.app.state.concluidas = { "sinais:0": true };
  const copia = JSON.stringify({
    app: "VERDADE", tipo: "backup",
    progresso: { concluidas: { "corpo:0": true }, reflexoes: {}, autoavaliacoes: {} },
  });
  escolherCopia(ambiente, copia);
  assert.deepEqual(Object.keys(ambiente.app.state.concluidas), ["sinais:0"],
    "nada é substituído antes da confirmação");
  const cancelar = ambiente.elementos.get("q:#btnRestoreNo");
  assert.ok(cancelar && cancelar.ouvintes.click, "confirmação deve oferecer cancelamento");
  cancelar.ouvintes.click();
  assert.deepEqual(Object.keys(ambiente.app.state.concluidas), ["sinais:0"]);
});

teste("importação limita o comprimento das reflexões", () => {
  const ambiente = criarApp();
  const copia = JSON.stringify({
    app: "VERDADE", tipo: "backup",
    progresso: {
      concluidas: {},
      reflexoes: { "sinais:2": "x".repeat(25000) },
      autoavaliacoes: {},
    },
  });
  const app = restaurarCopia(ambiente, copia);
  assert.equal(app.state.reflexoes["sinais:2"].length, 20000);
});

/* ---------- poda de dados inválidos ---------- */

teste("podarProgresso remove chaves e registros inválidos e preserva os válidos", () => {
  const { app } = criarApp();
  app.state.concluidas = {
    "sinais:0": true,          // válida
    "sinais:99": true,         // passo inexistente
    "modulo-fantasma:0": true, // módulo inexistente
  };
  app.state.reflexoes = {
    "sinais:2": "válida",
    "fantasma:0": "inválida",
  };
  app.state.autoavaliacoes = {
    sinais: { valor: 4, data: "2026-12-18" },                 // válida
    nomear: { valor: 3, data: "<script>alert(1)</script>" },  // data fora do formato
    corpo: { valor: 9, data: "2026-12-18" },                  // valor fora de 1–5
    fantasma: { valor: 3, data: "2026-12-18" },               // módulo inexistente
  };
  app.state.ultimaPosicao = { modulo: "fantasma", tela: 0 };
  app.podarProgresso();

  assert.deepEqual(Object.keys(app.state.concluidas), ["sinais:0"]);
  assert.deepEqual(Object.keys(app.state.reflexoes), ["sinais:2"]);
  assert.deepEqual(Object.keys(app.state.autoavaliacoes).sort(), ["nomear", "sinais"]);
  assert.equal(app.state.autoavaliacoes.nomear.data, undefined);
  assert.equal(app.state.autoavaliacoes.sinais.valor, 4);
  assert.equal(app.state.ultimaPosicao, null);
  assert.equal(app.state.pontos, 10); // derivado dos passos concluídos válidos
});

/* ---------- sete etapas, módulos espelhados e IDs preservados ---------- */

const IDS_MODULOS = ["sinais", "nomear", "corpo", "respirar", "limites", "sentido", "letra-e-final"];
const IDS_TEMAS = ["tema-estresse", "tema-angustia", "tema-conflitos-geracionais", "tema-transtornos"];
const LETRAS = ["V", "E", "R", "D", "A", "D", "E"];
const ETAPAS_ESPERADAS = ["Desejar", "Enfrentar", "Começar", "Duvidar", "Soltar", "Desenvolver", "Celebrar"];

teste("sete etapas espelham as letras do VERDADE, na ordem", () => {
  const { app } = criarApp();
  assert.equal(app.ETAPAS.length, 7);
  assert.deepEqual([...app.ETAPAS.map((e) => e.letra)], LETRAS);
  assert.deepEqual([...app.ETAPAS.map((e) => e.nome)], ETAPAS_ESPERADAS);
});

teste("sete módulos-letra correspondem às etapas, com IDs preservados", () => {
  const { app } = criarApp();
  const modulos = app.modulosJornada();
  assert.equal(modulos.length, 7);
  assert.deepEqual([...modulos.map((m) => m.id)], IDS_MODULOS);
  modulos.forEach((m, i) => {
    assert.equal(m.letra, LETRAS[i], `letra do módulo ${m.id}`);
    assert.equal(m.etapa, ETAPAS_ESPERADAS[i], `etapa do módulo ${m.id}`);
  });
  assert.deepEqual([...app.temasHiper().map((m) => m.id)], IDS_TEMAS);
  app.temasHiper().forEach((m) => assert.equal(m.etapa, "", "tema sem etapa forçada"));
});

teste("reflexão escrita existe nos seis primeiros módulos; E final ainda sem passos", () => {
  const { app } = criarApp();
  const modulos = app.modulosJornada();
  modulos.slice(0, 6).forEach((m) => {
    assert.ok(m.telas.some((t) => t.tipo === "Reflexão"), `reflexão em ${m.id}`);
  });
  assert.equal(modulos[6].telas.length, 0);
});

teste("check-in do dia é só registro: três escalas, sem sugestão de módulo", () => {
  const { app } = criarApp();
  assert.deepEqual([...app.CHECKIN.map((c) => c.id)], ["energia", "tensao", "sono"]);
  assert.ok(!/suger/i.test(codigoDoApp), "sem roteamento automático a partir do check-in");
});

/* ---------- execução ---------- */

let falhas = 0;
for (const { nome, fn } of testes) {
  try {
    fn();
    console.log(`ok      ${nome}`);
  } catch (erro) {
    falhas++;
    console.error(`FALHOU  ${nome}`);
    console.error(`        ${String(erro && erro.message ? erro.message : erro).split("\n")[0]}`);
  }
}
console.log(`\n${testes.length - falhas}/${testes.length} testes passaram.`);
process.exit(falhas ? 1 : 0);
