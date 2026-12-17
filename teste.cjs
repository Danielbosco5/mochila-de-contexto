const assert = require('node:assert/strict');
const test = require('node:test');
const analisar = require('./analise.js');
const exemplo = require('./exemplo.json');

test('Exemplo reproduzível e validação de entrada', () => {
  const resultado = analisar(exemplo);
  assert.equal(resultado.indicadores.length, 3);
  assert.ok(resultado.linhas.length > 0);
  assert.ok(resultado.linhas.every(linha => linha.length === resultado.colunas.length));
  assert.ok(resultado.barras.every(([, valor]) => Number.isFinite(valor) && valor >= 0));
  assert.throws(() => analisar({}));
});

test('Casos de referência e limites do cálculo', () => {
  const trechos = [{id:'A',tokens:3,valor:5},{id:'B',tokens:2,valor:4},{id:'C',tokens:2,valor:4}];
  assert.equal(analisar({limite:4,reserva:0,trechos}).indicadores[0][1],8);
  assert.equal(analisar({limite:4,reserva:4,trechos}).indicadores[0][1],0);
});
