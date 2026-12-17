# Mochila de Contexto

Escolha os trechos com a maior relevância total dentro do limite de tokens do modelo.

[**Abrir demonstração**](https://danielbosco5.github.io/mochila-de-contexto/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Defina o limite, a reserva para instruções e saída e o custo de cada trecho em tokens. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Relevância | 18
Tokens usados | 1380
Disponíveis | 20

## Como funciona

O problema da mochila 0/1 é resolvido por programação dinâmica. Cada linha guarda quais capacidades melhoraram com o novo trecho. A reconstrução de trás para frente recupera a seleção ótima. Para limitar a memória, use até 10 milhões de combinações de trechos e capacidades.

Cada trecho entra por inteiro no máximo uma vez. A relevância é uma pontuação informada por você.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
