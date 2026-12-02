const { test } = require('node:test');
const assert = require('node:assert/strict');

const { calcularSaude, somarMeses, nomeDoMes, classificar } = require('../src/models/saude');

// O Intl separa "R$" do número com espaço não separável; troca por espaço comum para comparar
const texto = (dicas) => dicas.map((d) => `${d.titulo}: ${d.texto}`.replace(/ /g, ' '));
const indicador = (r, id) => r.indicadores.find((i) => i.id === id);

test('somarMeses atravessa a virada do ano nos dois sentidos', () => {
  assert.equal(somarMeses('2026-11', 2), '2027-01');
  assert.equal(somarMeses('2026-01', -1), '2025-12');
  assert.equal(somarMeses('2026-12', -12), '2025-12');
  assert.equal(nomeDoMes('2027-03'), 'março de 2027');
});

test('classificar respeita os limites de cada faixa', () => {
  const maior = { saudavel: 20, critico: 0, quantoMaiorMelhor: true };
  assert.equal(classificar(20, maior), 'saudavel');
  assert.equal(classificar(19.9, maior), 'atencao');
  assert.equal(classificar(0, maior), 'atencao');
  assert.equal(classificar(-0.1, maior), 'critico');
  assert.equal(classificar(null, maior), 'sem_dados');

  const menor = { saudavel: 30, critico: 70, quantoMaiorMelhor: false };
  assert.equal(classificar(30, menor), 'saudavel');
  assert.equal(classificar(70, menor), 'atencao');
  assert.equal(classificar(70.1, menor), 'critico');
});

// Cenário calculado à mão: 3 meses de histórico (set–nov/2026), hoje = 02/12/2026
const cenario = {
  hoje: '2026-12-02',
  mesesHistorico: 3,
  mesesProjecao: 4,
  movimentos: [
    { mes: '2026-09', tipo: 'entrada', parcelado: 0, total: '5000.00' },
    { mes: '2026-09', tipo: 'saida', parcelado: 0, total: '2000.00' },
    { mes: '2026-10', tipo: 'entrada', parcelado: 0, total: '5000.00' },
    { mes: '2026-10', tipo: 'saida', parcelado: 0, total: '2500.00' },
    { mes: '2026-10', tipo: 'saida', parcelado: 1, total: '500.00' },
    { mes: '2026-11', tipo: 'entrada', parcelado: 0, total: '5000.00' },
    { mes: '2026-11', tipo: 'saida', parcelado: 0, total: '3000.00' },
    { mes: '2026-11', tipo: 'saida', parcelado: 1, total: '500.00' },
    { mes: '2026-12', tipo: 'saida', parcelado: 1, total: '500.00' },
    { mes: '2027-01', tipo: 'saida', parcelado: 1, total: '500.00' },
  ],
  saldoAteHoje: { entradas: '15000.00', saidas: '8500.00' },
  categorias: [
    { mes: '2026-09', nome: 'Moradia', total: '1000.00' },
    { mes: '2026-10', nome: 'Moradia', total: '1000.00' },
    { mes: '2026-11', nome: 'Moradia', total: '1000.00' },
    { mes: '2026-09', nome: 'Alimentação', total: '1000.00' },
    { mes: '2026-10', nome: 'Alimentação', total: '1200.00' },
    { mes: '2026-11', nome: 'Alimentação', total: '1800.00' },
    { mes: '2026-10', nome: 'Lazer', total: '800.00' },
    { mes: '2026-11', nome: 'Lazer', total: '700.00' },
  ],
  cartoes: [{
    nome: 'Nubank', limite: 5000, limiteUtilizado: 1000,
    faturas: [{ total: 1000 }, { total: 500 }, { total: 0 }], // aberta + 2 próximas
  }],
};

test('indicadores calculados a partir do histórico', () => {
  const r = calcularSaude(cenario);

  assert.deepEqual(r.base.meses, ['2026-09', '2026-10', '2026-11']);
  assert.equal(r.base.mesesComLancamentos, 3);
  assert.equal(r.base.mediaEntradas, 5000);
  assert.equal(r.base.mediaSaidas, 2833.33);
  assert.equal(r.base.saldoAteHoje, 6500);

  // (15000 - 8500) / 15000 = 43,33%
  assert.deepEqual([indicador(r, 'taxaPoupanca').valor, indicador(r, 'taxaPoupanca').situacao], [43.3, 'saudavel']);
  // 6500 / 2833,33 = 2,29 meses
  assert.deepEqual([indicador(r, 'reservaEmergencia').valor, indicador(r, 'reservaEmergencia').situacao], [2.3, 'critico']);
  // faturas 1500 / (entrada média 5000 x 3 faturas) = 10%
  assert.deepEqual(
    [indicador(r, 'comprometimentoCartoes').valor, indicador(r, 'comprometimentoCartoes').situacao],
    [10, 'saudavel'],
  );
  // 1000 / 5000 = 20%
  assert.deepEqual([indicador(r, 'usoLimiteCartao').valor, indicador(r, 'usoLimiteCartao').situacao], [20, 'saudavel']);
  // parcelas de dezembro (500) / entrada média (5000) = 10%
  assert.deepEqual(
    [indicador(r, 'comprometimentoParcelas').valor, indicador(r, 'comprometimentoParcelas').situacao],
    [10, 'saudavel'],
  );
  // Alimentação: 4000 / 8500 = 47,06%
  assert.deepEqual([indicador(r, 'concentracaoGastos').valor, indicador(r, 'concentracaoGastos').situacao], [47.1, 'atencao']);

  // (100 + 20 + 100 + 100 + 100 + 60) / 6 = 80
  assert.equal(r.indicadores.length, 6);
  assert.equal(r.pontuacao, 80);
  assert.equal(r.classificacao, 'saudavel');
});

test('projeção usa as médias e soma as parcelas já lançadas em cada mês', () => {
  const r = calcularSaude(cenario);

  // saldo no fim de cada mês realizado e taxa de poupança de cada mês
  assert.deepEqual(r.historico.map((h) => [h.referencia, h.saldoAcumulado, h.taxaPoupanca]), [
    ['2026-09', 3000, 60], ['2026-10', 5000, 40], ['2026-11', 6500, 30],
  ]);

  // entrada média 5000, à vista média 2500, + parcelas de dez e jan
  assert.deepEqual(r.projecao.map((p) => [p.referencia, p.entradas, p.saidas, p.parcelas, p.saldoAcumulado]), [
    ['2026-12', 5000, 3000, 500, 8500],
    ['2027-01', 5000, 3000, 500, 10500],
    ['2027-02', 5000, 2500, 0, 13000],
    ['2027-03', 5000, 2500, 0, 15500],
  ]);

  // parcelas a vencer do mês atual em diante
  assert.deepEqual(r.parcelasFuturas, {
    total: 1000,
    ultimoMes: '2027-01',
    porMes: [{ referencia: '2026-12', total: 500 }, { referencia: '2027-01', total: 500 }],
  });
});

test('valor já lançado no mês acima da média prevalece na projeção', () => {
  const r = calcularSaude({
    ...cenario,
    movimentos: [
      ...cenario.movimentos,
      { mes: '2026-12', tipo: 'entrada', parcelado: 0, total: '7000.00' }, // salário + 13º já lançados
    ],
  });
  assert.equal(r.projecao[0].entradas, 7000);
  assert.equal(r.projecao[0].saldoAcumulado, 10500);
});

test('dicas citam os números do cenário, em ordem de prioridade', () => {
  const r = calcularSaude(cenario);

  assert.deepEqual(r.dicas.map((d) => d.tipo), ['alerta', 'atencao', 'atencao', 'positivo', 'positivo', 'info']);
  assert.deepEqual(texto(r.dicas), [
    'Monte uma reserva de emergência: O saldo atual cobre 2,3 meses de gastos. A referência é 6 meses (R$ 16.999,98); '
      + 'faltam R$ 10.499,98. Guardando a sobra média atual (R$ 2.166,67 por mês), você chega lá em cerca de 5 meses.',
    'Gastos concentrados em Alimentação: Alimentação representa 47,1% das saídas nos últimos 3 meses. '
      + 'Reduzir 10% nessa categoria economizaria cerca de R$ 133,33 por mês.',
    'Gastos com Alimentação subiram: Em novembro de 2026 você gastou R$ 1.800,00 com Alimentação, '
      + '63,6% acima da média dos meses anteriores (R$ 1.100,00).',
    'Boa taxa de poupança: Você guardou 43,3% das entradas nos últimos 3 meses, acima da referência de 20%.',
    'Projeção positiva: Mantido o ritmo atual, o saldo acumulado deve chegar a R$ 15.500,00 no fim de março de 2027.',
    'Parcelas futuras: Você tem R$ 1.000,00 em parcelas a pagar até janeiro de 2027. '
      + 'Depois disso, cerca de R$ 500,00 por mês ficam livres no orçamento.',
  ]);
});

test('faturas acima de 30% da entrada média geram dica de atenção', () => {
  const r = calcularSaude({
    ...cenario,
    cartoes: [{
      nome: 'Nubank', limite: 5000, limiteUtilizado: 4000,
      faturas: [{ total: 3000 }, { total: 2000 }, { total: 1000 }],
    }],
  });
  // 6000 / (5000 x 3) = 40%; limite 4000 / 5000 = 80%
  assert.equal(indicador(r, 'comprometimentoCartoes').situacao, 'atencao');
  assert.equal(indicador(r, 'usoLimiteCartao').situacao, 'critico');
  const t = texto(r.dicas);
  assert.ok(t.includes('Faturas pesando na renda: Suas 3 próximas faturas comprometem 40% da sua entrada média '
    + 'no mesmo período. A referência é ficar abaixo de 30%.'));
  assert.ok(t.includes('Limite do cartão muito comprometido: 80% do limite dos cartões já está comprometido '
    + '(Nubank: 80%). Evite novas compras parceladas até as faturas atuais serem pagas.'));
});

test('gastos acima das entradas geram alerta e saldo projetado negativo', () => {
  const r = calcularSaude({
    hoje: '2026-12-15',
    mesesHistorico: 3,
    mesesProjecao: 3,
    movimentos: [
      { mes: '2026-11', tipo: 'entrada', parcelado: 0, total: '1000.00' },
      { mes: '2026-11', tipo: 'saida', parcelado: 0, total: '1500.00' },
    ],
    saldoAteHoje: { entradas: '1000.00', saidas: '1500.00' },
    categorias: [{ mes: '2026-11', nome: 'Moradia', total: '1500.00' }],
    cartoes: [],
  });

  // só novembro tem lançamentos: a média não é diluída pelos meses vazios
  assert.equal(r.base.mesesComLancamentos, 1);
  assert.equal(indicador(r, 'taxaPoupanca').valor, -50);
  assert.equal(indicador(r, 'taxaPoupanca').situacao, 'critico');
  assert.equal(indicador(r, 'reservaEmergencia').valor, 0); // saldo negativo não vira reserva negativa
  assert.equal(indicador(r, 'usoLimiteCartao').situacao, 'sem_dados'); // sem cartão
  assert.equal(r.projecao[0].saldoAcumulado, -1000);

  const t = texto(r.dicas);
  assert.ok(t.some((d) => d.startsWith('Você gastou mais do que recebeu: No último mês, as saídas superaram as entradas em média R$ 500,00')));
  assert.ok(t.some((d) => d.startsWith('Saldo projetado negativo: Mantido o ritmo atual, o saldo acumulado fica negativo em dezembro de 2026 (-R$ 1.000,00)')));
  assert.ok(t.some((d) => d.includes('Sem sobra mensal, a reserva não cresce')));
  assert.equal(r.dicas[0].tipo, 'alerta');
});

test('sem lançamentos: indicadores sem dados e uma única dica orientando o usuário', () => {
  const r = calcularSaude({
    hoje: '2026-12-02',
    mesesHistorico: 3,
    mesesProjecao: 2,
    movimentos: [],
    saldoAteHoje: { entradas: '0', saidas: '0' },
    categorias: [],
    cartoes: [{ nome: 'Visa', limite: '0.00', limiteUtilizado: 0 }],
  });

  assert.ok(r.indicadores.every((i) => i.valor === null && i.situacao === 'sem_dados'));
  assert.equal(r.pontuacao, null);
  assert.equal(r.classificacao, 'sem_dados');
  assert.deepEqual(r.projecao.map((p) => p.saldoAcumulado), [0, 0]);
  assert.deepEqual(r.dicas.map((d) => d.titulo), ['Ainda não há dados suficientes']);
});

test('o selo segue o valor exibido: 19,96% aparece como 20% e é saudável', () => {
  const r = calcularSaude({
    hoje: '2027-01-10',
    mesesHistorico: 3,
    mesesProjecao: 1,
    movimentos: [
      { mes: '2026-12', tipo: 'entrada', parcelado: 0, total: '10000.00' },
      { mes: '2026-12', tipo: 'saida', parcelado: 0, total: '8004.00' },
    ],
    saldoAteHoje: { entradas: '10000.00', saidas: '8004.00' },
    categorias: [{ mes: '2026-12', nome: 'Moradia', total: '8004.00' }],
    cartoes: [],
  });
  // base de janeiro: outubro a dezembro do ano anterior
  assert.deepEqual(r.base.meses, ['2026-10', '2026-11', '2026-12']);
  assert.deepEqual([indicador(r, 'taxaPoupanca').valor, indicador(r, 'taxaPoupanca').situacao], [20, 'saudavel']);
});

test('taxa levemente negativa arredondada não aparece como "-0%"', () => {
  const r = calcularSaude({
    hoje: '2026-12-02',
    mesesHistorico: 1,
    mesesProjecao: 1,
    movimentos: [
      { mes: '2026-11', tipo: 'entrada', parcelado: 0, total: '3000.00' },
      { mes: '2026-11', tipo: 'saida', parcelado: 0, total: '3000.08' },
    ],
    saldoAteHoje: { entradas: '3000.00', saidas: '3000.08' },
    categorias: [{ mes: '2026-11', nome: 'Moradia', total: '3000.08' }],
    cartoes: [],
  });
  assert.ok(Object.is(indicador(r, 'taxaPoupanca').valor, 0));
  assert.ok(!texto(r.dicas).some((d) => d.includes('-0%')));
});
