// Desafio — saúde financeira. O banco soma os valores (GROUP BY / SUM);
// os indicadores, a projeção e as dicas são calculados em saude.js.
const pool = require('../config/database');
const { mesDe } = require('./periodos');
const { calcularSaude, somarMeses } = require('./saude');
const Relatorio = require('./Relatorio');

async function analisar(usuarioId, hoje, mesesHistorico, mesesProjecao) {
  const mesAtual = hoje.slice(0, 7);
  const inicioHistorico = mesDe(`${somarMeses(mesAtual, -mesesHistorico)}-01`).inicio;
  const fimHistorico = mesDe(`${somarMeses(mesAtual, -1)}-01`).fim;

  // Totais por mês, separando as parcelas de compras parceladas dos gastos à vista
  const [movimentos] = await pool.execute(
    `SELECT DATE_FORMAT(data, '%Y-%m') AS mes, tipo,
            (total_parcelas > 1) AS parcelado,
            SUM(valor) AS total
       FROM lancamentos
      WHERE usuario_id = ?
      GROUP BY mes, tipo, parcelado`,
    [usuarioId],
  );

  const [[saldoAteHoje]] = await pool.execute(
    `SELECT COALESCE(SUM(CASE WHEN tipo = 'entrada' THEN valor END), 0) AS entradas,
            COALESCE(SUM(CASE WHEN tipo = 'saida'   THEN valor END), 0) AS saidas
       FROM lancamentos
      WHERE usuario_id = ? AND data <= ?`,
    [usuarioId, hoje],
  );

  // Saídas por categoria em cada mês do histórico
  const [categorias] = await pool.execute(
    `SELECT DATE_FORMAT(l.data, '%Y-%m') AS mes, c.nome, SUM(l.valor) AS total
       FROM lancamentos l
       JOIN categorias  c ON c.id = l.categoria_id
      WHERE l.usuario_id = ? AND l.tipo = 'saida'
        AND l.data BETWEEN ? AND ?
      GROUP BY mes, c.id, c.nome`,
    [usuarioId, inicioHistorico, fimHistorico],
  );

  // Fatura aberta + 2 próximas de cada cartão, com limite utilizado (mesma regra do RF9)
  const { cartoes } = await Relatorio.faturas(usuarioId, hoje, 2);

  return calcularSaude({
    hoje,
    mesesHistorico,
    mesesProjecao,
    movimentos,
    saldoAteHoje,
    categorias,
    cartoes,
  });
}

module.exports = { analisar };
