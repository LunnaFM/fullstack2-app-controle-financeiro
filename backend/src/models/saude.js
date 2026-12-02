// Saúde financeira (desafio extra): indicadores, projeção do saldo e dicas.
// Funções puras, sem banco: recebem os totais já somados pelo MySQL (ver Relatorio.saude)
// e fazem as contas em centavos inteiros, para não acumular erro de arredondamento.
const { paraCentavos, paraReais } = require('./faturas');

// ---------------------------------------------------------------------------
// Meses no formato 'AAAA-MM'
// ---------------------------------------------------------------------------

function somarMeses(referencia, quantidade) {
  const [ano, mes] = referencia.split('-').map(Number);
  const total = ano * 12 + (mes - 1) + quantidade;
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, '0')}`;
}

const NOMES_MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

// '2027-03' → 'março de 2027'
function nomeDoMes(referencia) {
  const [ano, mes] = referencia.split('-').map(Number);
  return `${NOMES_MESES[mes - 1]} de ${ano}`;
}

// ---------------------------------------------------------------------------
// Faixas de cada indicador
// ---------------------------------------------------------------------------

const SITUACOES = { saudavel: 100, atencao: 60, critico: 20 }; // pontos para a nota geral

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const moeda = (centavos) => brl.format(paraReais(centavos));
const pct = (valor) => `${valor.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`;
// "+ 0" troca -0 por 0, para não exibir "-0%"
// Em português, abaixo de 2 fica no singular: "0,5 mês", "1,8 mês", "2 meses"
const meses = (valor) => `${valor.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} ${valor < 2 ? 'mês' : 'meses'}`;

// Prazo legível: até 24 meses em meses; acima disso, em anos
function prazo(qtdMeses) {
  if (qtdMeses <= 24) return `cerca de ${meses(qtdMeses)}`;
  return `cerca de ${Math.round(qtdMeses / 12)} anos (${qtdMeses} meses); aumentar a sobra mensal encurta esse prazo`;
}

const arredondar = (valor, casas = 1) => Math.round(valor * 10 ** casas) / 10 ** casas + 0;

// "quantoMaiorMelhor": true para poupança e reserva; false para uso do limite, parcelas e concentração
function classificar(valor, { saudavel, critico, quantoMaiorMelhor }) {
  if (valor === null) return 'sem_dados';
  if (quantoMaiorMelhor) {
    if (valor >= saudavel) return 'saudavel';
    return valor < critico ? 'critico' : 'atencao';
  }
  if (valor <= saudavel) return 'saudavel';
  return valor > critico ? 'critico' : 'atencao';
}

const FAIXAS = {
  taxaPoupanca: { saudavel: 20, critico: 0, quantoMaiorMelhor: true },
  reservaEmergencia: { saudavel: 6, critico: 3, quantoMaiorMelhor: true },
  comprometimentoCartoes: { saudavel: 30, critico: 50, quantoMaiorMelhor: false },
  usoLimiteCartao: { saudavel: 30, critico: 70, quantoMaiorMelhor: false },
  comprometimentoParcelas: { saudavel: 10, critico: 30, quantoMaiorMelhor: false },
  concentracaoGastos: { saudavel: 40, critico: 60, quantoMaiorMelhor: false },
};

// ---------------------------------------------------------------------------
// Cálculo principal
// ---------------------------------------------------------------------------

/**
 * @param {object} dados
 * @param {string} dados.hoje                 'AAAA-MM-DD'
 * @param {number} dados.mesesHistorico       meses completos usados como base (antes do mês atual)
 * @param {number} dados.mesesProjecao        meses projetados, a partir do mês atual
 * @param {Array}  dados.movimentos           [{ mes: 'AAAA-MM', tipo, parcelado: 0|1, total }] de TODOS os meses
 * @param {object} dados.saldoAteHoje         { entradas, saidas } com data <= hoje
 * @param {Array}  dados.categorias           [{ mes, nome, total }] das saídas dos meses do histórico
 * @param {Array}  dados.cartoes              [{ nome, limite, limiteUtilizado, faturas: [{ total }] }] em reais
 *                                            (formato de montarFaturasDoCartao: fatura aberta + próximas)
 */
function calcularSaude({ hoje, mesesHistorico, mesesProjecao, movimentos, saldoAteHoje, categorias, cartoes }) {
  const mesAtual = hoje.slice(0, 7);
  const refsHistorico = Array.from({ length: mesesHistorico }, (_, i) =>
    somarMeses(mesAtual, i - mesesHistorico));

  // Totais por mês, em centavos
  const porMes = new Map();
  const doMes = (ref) => {
    if (!porMes.has(ref)) porMes.set(ref, { entradas: 0, saidasAVista: 0, parcelas: 0 });
    return porMes.get(ref);
  };
  for (const m of movimentos) {
    const alvo = doMes(m.mes);
    const centavos = paraCentavos(m.total);
    if (m.tipo === 'entrada') alvo.entradas += centavos;
    else if (Number(m.parcelado)) alvo.parcelas += centavos;
    else alvo.saidasAVista += centavos;
  }
  const saidasDe = (t) => t.saidasAVista + t.parcelas;

  // ---- Base histórica: só meses que têm algum lançamento entram na média ----
  const historico = refsHistorico.map((ref) => {
    const t = doMes(ref);
    return { referencia: ref, entradas: t.entradas, saidas: saidasDe(t), saidasAVista: t.saidasAVista };
  });
  const comDados = historico.filter((h) => h.entradas > 0 || h.saidas > 0);
  const n = comDados.length;
  const soma = (campo) => comDados.reduce((s, h) => s + h[campo], 0);
  const somaEntradas = soma('entradas');
  const somaSaidas = soma('saidas');
  const media = (total) => (n > 0 ? Math.round(total / n) : 0);
  const mediaEntradas = media(somaEntradas);
  const mediaSaidas = media(somaSaidas);
  const mediaSaidasAVista = media(soma('saidasAVista'));
  const sobraMensal = mediaEntradas - mediaSaidas;

  const saldoHoje = paraCentavos(saldoAteHoje.entradas) - paraCentavos(saldoAteHoje.saidas);

  // ---- Indicadores ----
  const indicadores = [];
  const indicador = (id, nome, valorExato, unidade, descricao, meta) => {
    // classifica pelo valor exibido (1 casa), para o selo nunca contradizer o número na tela
    const valor = valorExato === null ? null : arredondar(valorExato);
    indicadores.push({
      id,
      nome,
      valor,
      unidade,
      situacao: classificar(valor, FAIXAS[id]),
      descricao,
      meta,
    });
  };

  // 1. Taxa de poupança: quanto das entradas sobrou nos meses do histórico
  indicador(
    'taxaPoupanca',
    'Taxa de poupança',
    somaEntradas > 0 ? ((somaEntradas - somaSaidas) / somaEntradas) * 100 : null,
    '%',
    'Parte das entradas que sobrou depois das saídas, nos meses usados como base.',
    'Saudável a partir de 20%; abaixo de 0% você gastou mais do que recebeu.',
  );

  // 2. Reserva de emergência: quantos meses de gastos o saldo atual cobre
  indicador(
    'reservaEmergencia',
    'Reserva de emergência',
    mediaSaidas > 0 ? Math.max(saldoHoje, 0) / mediaSaidas : null,
    'meses',
    'Quantos meses de gastos médios o saldo acumulado até hoje consegue cobrir.',
    'Saudável a partir de 6 meses; abaixo de 3 meses é crítico.',
  );

  // 3. Comprometimento com cartões: fatura aberta + próximas ÷ entrada média do mesmo número de meses
  const qtdFaturas = Math.max(0, ...cartoes.map((c) => (c.faturas || []).length));
  const totalFaturas = cartoes.reduce(
    (s, c) => s + (c.faturas || []).reduce((t, f) => t + paraCentavos(f.total), 0),
    0,
  );
  indicador(
    'comprometimentoCartoes',
    'Comprometimento com cartões',
    mediaEntradas > 0 && qtdFaturas > 0 ? (totalFaturas / (mediaEntradas * qtdFaturas)) * 100 : null,
    '%',
    `Soma da fatura aberta e das próximas (${qtdFaturas} no total) de todos os cartões, em relação à entrada média do mesmo número de meses.`,
    'Saudável até 30%; acima de 50% é crítico.',
  );

  // 4. Uso do limite dos cartões: tudo o que já foi comprado e ainda não venceu
  const limiteTotal = cartoes.reduce((s, c) => s + paraCentavos(c.limite), 0);
  const limiteUsado = cartoes.reduce((s, c) => s + paraCentavos(c.limiteUtilizado), 0);
  indicador(
    'usoLimiteCartao',
    'Uso do limite dos cartões',
    limiteTotal > 0 ? (limiteUsado / limiteTotal) * 100 : null,
    '%',
    'Parte do limite somado dos cartões já comprometida com compras e parcelas a vencer.',
    'Saudável até 30%; acima de 70% é crítico.',
  );

  // 5. Comprometimento da renda com parcelas no mês atual
  const parcelasMesAtual = doMes(mesAtual).parcelas;
  indicador(
    'comprometimentoParcelas',
    'Renda comprometida com parcelas',
    mediaEntradas > 0 ? (parcelasMesAtual / mediaEntradas) * 100 : null,
    '%',
    `Parcelas de compras parceladas que caem em ${nomeDoMes(mesAtual)}, em relação à entrada média mensal.`,
    'Saudável até 10%; acima de 30% é crítico.',
  );

  // 6. Concentração dos gastos na maior categoria
  const porCategoria = new Map();
  for (const c of categorias) {
    porCategoria.set(c.nome, (porCategoria.get(c.nome) || 0) + paraCentavos(c.total));
  }
  const ranking = [...porCategoria.entries()]
    .map(([nome, total]) => ({ nome, total }))
    .sort((a, b) => b.total - a.total || a.nome.localeCompare(b.nome));
  const totalCategorias = ranking.reduce((s, c) => s + c.total, 0);
  const maior = ranking[0];
  indicador(
    'concentracaoGastos',
    'Concentração dos gastos',
    totalCategorias > 0 ? (maior.total / totalCategorias) * 100 : null,
    '%',
    maior
      ? `Quanto a maior categoria (${maior.nome}) representa do total de saídas nos meses usados como base.`
      : 'Quanto a maior categoria representa do total de saídas nos meses usados como base.',
    'Saudável até 40%; acima de 60% é crítico.',
  );

  // Nota geral: média dos indicadores que têm dados
  const avaliados = indicadores.filter((i) => i.situacao !== 'sem_dados');
  const pontuacao = avaliados.length
    ? Math.round(avaliados.reduce((s, i) => s + SITUACOES[i.situacao], 0) / avaliados.length)
    : null;
  const classificacao = pontuacao === null ? 'sem_dados'
    : pontuacao >= 80 ? 'saudavel'
      : pontuacao >= 50 ? 'atencao' : 'critico';

  // ---- Projeção do saldo ----
  // Parte do saldo no fim do mês anterior. Para cada mês projetado:
  //   entradas  = o maior valor entre a média histórica e o que já está lançado no mês
  //   à vista   = o maior valor entre a média histórica e o que já está lançado no mês
  //   parcelas  = valor exato das parcelas já lançadas para o mês
  let saldo = 0;
  for (const [ref, t] of porMes) {
    if (ref < mesAtual) saldo += t.entradas - saidasDe(t);
  }

  // Saldo acumulado no fim de cada mês do histórico (linha "realizado" do gráfico)
  const realizados = [];
  {
    let acumulado = saldo;
    for (let i = historico.length - 1; i >= 0; i--) {
      const h = historico[i];
      realizados.unshift({
        referencia: h.referencia,
        entradas: h.entradas,
        saidas: h.saidas,
        taxaPoupanca: h.entradas > 0 ? arredondar(((h.entradas - h.saidas) / h.entradas) * 100) : null,
        saldoAcumulado: acumulado,
      });
      acumulado -= historico[i].entradas - historico[i].saidas;
    }
  }

  const projecao = [];
  for (let i = 0; i < mesesProjecao; i++) {
    const ref = somarMeses(mesAtual, i);
    const t = doMes(ref);
    const entradas = Math.max(mediaEntradas, t.entradas);
    const saidasAVista = Math.max(mediaSaidasAVista, t.saidasAVista);
    const saidas = saidasAVista + t.parcelas;
    saldo += entradas - saidas;
    projecao.push({ referencia: ref, entradas, saidasAVista, parcelas: t.parcelas, saidas, saldoAcumulado: saldo });
  }

  // Parcelas a vencer: do mês atual em diante, mesmo além da janela da projeção
  const mesesComParcelas = [...porMes.entries()]
    .filter(([ref, t]) => ref >= mesAtual && t.parcelas > 0)
    .sort(([a], [b]) => a.localeCompare(b));
  const parcelasFuturas = {
    total: mesesComParcelas.reduce((s, [, t]) => s + t.parcelas, 0),
    ultimoMes: mesesComParcelas.length ? mesesComParcelas[mesesComParcelas.length - 1][0] : null,
    porMes: mesesComParcelas.map(([referencia, t]) => ({ referencia, total: t.parcelas })),
  };

  // ---- Dicas geradas a partir dos números acima ----
  const dicas = gerarDicas({
    n, indicadores, mediaEntradas, mediaSaidas, sobraMensal, saldoHoje,
    cartoes, ranking, historico, categorias, projecao, mesAtual, parcelasFuturas, qtdFaturas,
  });

  const emReais = (lista) => lista.map((item) => {
    const copia = { ...item };
    for (const campo of ['entradas', 'saidas', 'saidasAVista', 'parcelas', 'saldoAcumulado']) {
      if (campo in copia) copia[campo] = paraReais(copia[campo]);
    }
    return copia;
  });

  return {
    hoje,
    base: {
      meses: refsHistorico,
      mesesComLancamentos: n,
      mediaEntradas: paraReais(mediaEntradas),
      mediaSaidas: paraReais(mediaSaidas),
      sobraMensal: paraReais(sobraMensal),
      saldoAteHoje: paraReais(saldoHoje),
    },
    pontuacao,
    classificacao,
    indicadores,
    historico: emReais(realizados),
    projecao: emReais(projecao),
    parcelasFuturas: {
      total: paraReais(parcelasFuturas.total),
      ultimoMes: parcelasFuturas.ultimoMes,
      porMes: parcelasFuturas.porMes.map((p) => ({ referencia: p.referencia, total: paraReais(p.total) })),
    },
    dicas,
  };
}

// ---------------------------------------------------------------------------
// Dicas: cada regra olha um número e só gera texto quando ele merece atenção
// ---------------------------------------------------------------------------

const ORDEM_DICAS = { alerta: 0, atencao: 1, positivo: 2, info: 3 };

function gerarDicas(d) {
  const dicas = [];
  const dica = (tipo, titulo, texto) => dicas.push({ tipo, titulo, texto });
  const valorDe = (id) => d.indicadores.find((i) => i.id === id).valor;

  if (d.n === 0) {
    dica('info', 'Ainda não há dados suficientes',
      'Registre as entradas e saídas de pelo menos um mês completo para que os indicadores, a projeção e as dicas sejam calculados.');
    return dicas;
  }

  const periodo = d.n === 1 ? 'no último mês' : `nos últimos ${d.n} meses`;

  // Poupança
  const poupanca = valorDe('taxaPoupanca');
  if (poupanca !== null) {
    if (poupanca < 0) {
      dica('alerta', 'Você gastou mais do que recebeu',
        `${periodo[0].toUpperCase()}${periodo.slice(1)}, as saídas superaram as entradas em média ${moeda(-d.sobraMensal)} por mês. Reveja os gastos à vista e evite novas compras parceladas até equilibrar as contas.`);
    } else if (poupanca < 20) {
      const falta = Math.round(d.mediaEntradas * 0.2) - d.sobraMensal;
      dica('atencao', 'Aumente a sua taxa de poupança',
        `Você guardou ${pct(poupanca)} das entradas ${periodo}. Para chegar a 20%, seria preciso reduzir as saídas em cerca de ${moeda(falta)} por mês.`);
    } else {
      dica('positivo', 'Boa taxa de poupança',
        `Você guardou ${pct(poupanca)} das entradas ${periodo}, acima da referência de 20%.`);
    }
  }

  // Reserva de emergência
  const reserva = valorDe('reservaEmergencia');
  if (reserva !== null) {
    const meta = d.mediaSaidas * 6;
    const falta = meta - Math.max(d.saldoHoje, 0);
    if (falta > 0) {
      const ritmo = d.sobraMensal > 0
        ? ` Guardando a sobra média atual (${moeda(d.sobraMensal)} por mês), você chega lá em ${prazo(Math.ceil(falta / d.sobraMensal))}.`
        : ' Sem sobra mensal, a reserva não cresce: o primeiro passo é fazer as entradas superarem as saídas.';
      dica(reserva < 3 ? 'alerta' : 'atencao', 'Monte uma reserva de emergência',
        `O saldo atual cobre ${meses(reserva)} de gastos. A referência é 6 meses (${moeda(meta)}); faltam ${moeda(falta)}.${ritmo}`);
    } else {
      dica('positivo', 'Reserva de emergência completa',
        `O saldo acumulado cobre ${meses(reserva)} de gastos, acima da referência de 6 meses.`);
    }
  }

  // Cartões
  const cartoesRenda = valorDe('comprometimentoCartoes');
  if (cartoesRenda !== null && cartoesRenda > 30) {
    dica(cartoesRenda > 50 ? 'alerta' : 'atencao', 'Faturas pesando na renda',
      `Suas ${d.qtdFaturas} próximas faturas comprometem ${pct(cartoesRenda)} da sua entrada média no mesmo período. A referência é ficar abaixo de 30%.`);
  }

  const usoLimite = valorDe('usoLimiteCartao');
  if (usoLimite !== null && usoLimite > 30) {
    const maisUsado = d.cartoes
      .filter((c) => Number(c.limite) > 0)
      .map((c) => ({ nome: c.nome, uso: (paraCentavos(c.limiteUtilizado) / paraCentavos(c.limite)) * 100 }))
      .sort((a, b) => b.uso - a.uso)[0];
    dica(usoLimite > 70 ? 'alerta' : 'atencao', 'Limite do cartão muito comprometido',
      `${pct(usoLimite)} do limite dos cartões já está comprometido${maisUsado ? ` (${maisUsado.nome}: ${pct(arredondar(maisUsado.uso))})` : ''}. Evite novas compras parceladas até as faturas atuais serem pagas.`);
  }

  // Parcelas futuras: quanto falta pagar e até quando
  const comprometimento = valorDe('comprometimentoParcelas');
  const { total: totalParcelas, ultimoMes, porMes: parcelasPorMes } = d.parcelasFuturas;
  if (totalParcelas > 0) {
    const resumo = `Você tem ${moeda(totalParcelas)} em parcelas a pagar até ${nomeDoMes(ultimoMes)}.`;
    if (comprometimento !== null && comprometimento > 10) {
      dica(comprometimento > 30 ? 'alerta' : 'atencao', 'Parcelas pesando no orçamento',
        `${resumo} Em ${nomeDoMes(d.mesAtual)}, elas comprometem ${pct(comprometimento)} da sua entrada média; até o fim delas, prefira compras à vista.`);
    } else {
      dica('info', 'Parcelas futuras',
        `${resumo} Depois disso, cerca de ${moeda(parcelasPorMes[parcelasPorMes.length - 1].total)} por mês ficam livres no orçamento.`);
    }
  }

  // Concentração em uma categoria
  const concentracao = valorDe('concentracaoGastos');
  if (concentracao !== null && concentracao > 40 && d.ranking.length) {
    const maior = d.ranking[0];
    const economia = Math.round(maior.total / d.n / 10);
    dica(concentracao > 60 ? 'alerta' : 'atencao', `Gastos concentrados em ${maior.nome}`,
      `${maior.nome} representa ${pct(concentracao)} das saídas ${periodo}. Reduzir 10% nessa categoria economizaria cerca de ${moeda(economia)} por mês.`);
  }

  // Categoria que mais cresceu no último mês completo em relação à média dos anteriores
  const comMovimento = d.historico.filter((h) => h.entradas > 0 || h.saidas > 0);
  if (comMovimento.length >= 2) {
    const ultimoMes = comMovimento[comMovimento.length - 1].referencia;
    const anteriores = comMovimento.slice(0, -1).map((h) => h.referencia);
    const totais = new Map();
    for (const c of d.categorias) {
      const t = totais.get(c.nome) || { ultimo: 0, anteriores: 0 };
      if (c.mes === ultimoMes) t.ultimo += paraCentavos(c.total);
      else if (anteriores.includes(c.mes)) t.anteriores += paraCentavos(c.total);
      totais.set(c.nome, t);
    }
    const altas = [...totais.entries()]
      .map(([nome, t]) => {
        const mediaAnterior = Math.round(t.anteriores / anteriores.length);
        return { nome, ultimo: t.ultimo, mediaAnterior, diferenca: t.ultimo - mediaAnterior };
      })
      // só conta alta de mais de 20% e de pelo menos R$ 50, para não gerar dica por centavos
      .filter((c) => c.mediaAnterior > 0 && c.diferenca >= 5000 && c.ultimo > c.mediaAnterior * 1.2)
      .sort((a, b) => b.diferenca - a.diferenca);
    if (altas.length) {
      const a = altas[0];
      const variacao = arredondar(((a.ultimo - a.mediaAnterior) / a.mediaAnterior) * 100);
      dica('atencao', `Gastos com ${a.nome} subiram`,
        `Em ${nomeDoMes(ultimoMes)} você gastou ${moeda(a.ultimo)} com ${a.nome}, ${pct(variacao)} acima da média dos meses anteriores (${moeda(a.mediaAnterior)}).`);
    }
  }

  // Projeção
  const negativo = d.projecao.find((p) => p.saldoAcumulado < 0);
  if (negativo) {
    dica('alerta', 'Saldo projetado negativo',
      `Mantido o ritmo atual, o saldo acumulado fica negativo em ${nomeDoMes(negativo.referencia)} (${moeda(negativo.saldoAcumulado)}). Corte gastos ou adie compras antes disso.`);
  } else if (d.projecao.length) {
    const fim = d.projecao[d.projecao.length - 1];
    dica('positivo', 'Projeção positiva',
      `Mantido o ritmo atual, o saldo acumulado deve chegar a ${moeda(fim.saldoAcumulado)} no fim de ${nomeDoMes(fim.referencia)}.`);
  }

  return dicas.sort((a, b) => ORDEM_DICAS[a.tipo] - ORDEM_DICAS[b.tipo]);
}

module.exports = { calcularSaude, somarMeses, nomeDoMes, classificar };
