import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatarMoeda } from '../services/formatacao';

const compacto = (valor) =>
  new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 }).format(valor);

// '2027-03' → 'mar/27'
function mesCurto(referencia) {
  const [ano, mes] = referencia.split('-').map(Number);
  const nome = new Date(ano, mes - 1, 1).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
  return `${nome}/${String(ano).slice(2)}`;
}

// Saldo acumulado realizado (linha cheia) e projetado (linha tracejada), com entradas e saídas em barras
// (tom mais claro nos meses projetados). A linha projetada começa no último mês realizado,
// para as duas ficarem ligadas.
export default function GraficoProjecao({ historico, projecao }) {
  const dados = [
    ...historico.map((h, i) => ({
      mes: mesCurto(h.referencia),
      previsto: false,
      entradas: h.entradas,
      saidas: h.saidas,
      realizado: h.saldoAcumulado,
      projetado: i === historico.length - 1 ? h.saldoAcumulado : undefined,
    })),
    ...projecao.map((p) => ({
      mes: mesCurto(p.referencia),
      previsto: true,
      entradas: p.entradas,
      saidas: p.saidas,
      projetado: p.saldoAcumulado,
    })),
  ];
  const temNegativo = dados.some((d) => (d.projetado ?? d.realizado ?? 0) < 0);

  return (
    <div className="report-chart grafico-projecao">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={dados} margin={{ top: 12, right: 12, bottom: 4, left: 4 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={compacto} />
          <Tooltip
            formatter={(valor, nome) => [formatarMoeda(valor), nome]}
            contentStyle={{ border: '1px solid var(--border-subtle)', borderRadius: '2px' }}
          />
          <Legend />
          {temNegativo && <ReferenceLine y={0} stroke="#B91C1C" strokeWidth={1.5} />}
          <Bar dataKey="entradas" name="Entradas" fill="#146C43" radius={[3, 3, 0, 0]} isAnimationActive={false}>
            {dados.map((d) => <Cell key={d.mes} fill={d.previsto ? '#86C5A4' : '#146C43'} />)}
          </Bar>
          <Bar dataKey="saidas" name="Saídas" fill="#B91C1C" radius={[3, 3, 0, 0]} isAnimationActive={false}>
            {dados.map((d) => <Cell key={d.mes} fill={d.previsto ? '#F0A3A3' : '#B91C1C'} />)}
          </Bar>
          <Line
            type="linear"
            dataKey="realizado"
            name="Saldo acumulado"
            stroke="#0E3528"
            strokeWidth={2.5}
            dot={{ r: 3 }}
            isAnimationActive={false}
          />
          <Line
            type="linear"
            dataKey="projetado"
            name="Saldo projetado"
            stroke="#1E6091"
            strokeWidth={2.5}
            strokeDasharray="6 4"
            dot={{ r: 3 }}
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
