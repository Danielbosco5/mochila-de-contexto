'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function arredondar(valor) {
  return Number(valor.toFixed(5));
}

function analisar({limite,reserva,trechos}) {
  lista(trechos,'Trechos',300);
  exigir(Number.isSafeInteger(limite) && Number.isSafeInteger(reserva) && reserva >= 0 && limite >= reserva, 'Revise limite e reserva.');
  const livre = limite - reserva;
  exigir(livre <= 500000 && (livre + 1) * trechos.length <= 1e7, 'Reduza o limite disponível ou a quantidade de trechos.');
  const melhor = new Float64Array(livre + 1);
  const decisoes = trechos.map(({id,tokens,valor}) => {
    exigir(texto(id) && Number.isSafeInteger(tokens) && tokens > 0 && Number.isFinite(valor) && valor >= 0 && valor <= 1e9, 'Revise ID, tokens e valor.');
    const usar = new Uint8Array(livre + 1);
    for (let capacidade = livre; capacidade >= tokens; capacidade--) {
      const candidato = melhor[capacidade - tokens] + valor;
      if (candidato > melhor[capacidade]) {
        melhor[capacidade] = candidato;
        usar[capacidade] = 1;
      }
    }
    return usar;
  });
  const selecionados = new Set();
  let saldo = livre;
  for (let i = trechos.length - 1; i >= 0; i--) {
    if (decisoes[i][saldo]) {
      selecionados.add(i);
      saldo -= trechos[i].tokens;
    }
  }
  return {
    indicadores:[['Relevância',arredondar(melhor[livre])],['Tokens usados',livre - saldo],['Disponíveis',saldo]],
    barras:trechos.filter((_,i) => selecionados.has(i)).slice(0,6).map(t => [t.id,t.tokens]),
    colunas:['Trecho','Tokens','Valor','Incluir'],linhas:trechos.map((t,i) => [t.id,t.tokens,t.valor,selecionados.has(i) ? 'Sim' : 'Não'])
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
