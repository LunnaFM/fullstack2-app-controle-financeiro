import { lazy, Suspense, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  HeartPulse,
  Info,
  Lightbulb,
  LineChart,
} from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { formatarMoeda, formatarReferencia } from '../services/formatacao';
import { Carregando, ErroCarregamento } from '../components/Estados';

// O Recharts só é baixado quando esta tela é aberta
const GraficoProjecao = lazy(() => import('../components/GraficoProjecao'));

const SITUACAO = {
  saudavel: { rotulo: 'Saudável', classe: 'situacao-saudavel' },
  atencao: { rotulo: 'Atenção', classe: 'situacao-atencao' },
  critico: { rotulo: 'Crítico', classe: 'situacao-critico' },
  sem_dados: { rotulo: 'Sem dados', classe: 'situacao-sem-dados' },
};

const DICA = {
  alerta: { Icone: AlertOctagon, classe: 'dica-alerta' },
  atencao: { Icone: AlertTriangle, classe: 'dica-atencao' },
  positivo: { Icone: CheckCircle2, classe: 'dica-positivo' },
  info: { Icone: Info, classe: 'dica-info' },
};

function formatarIndicador({ valor, unidade }) {
  if (valor === null) return '—';
  const numero = valor.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
  if (unidade === '%') return `${numero}%`;
  return `${numero} ${valor < 2 ? 'mês' : 'meses'}`; // abaixo de 2 fica no singular
}

function Selo({ situacao }) {
  const s = SITUACAO[situacao];
  return <span className={`badge ${s.classe}`}>{s.rotulo}</span>;
}

// Desafio: página de saúde financeira. Indicadores, projeção e dicas vêm prontos da API.
export default function SaudeFinanceira() {
  const [meses, setMeses] = useState(3);
  const [projecao, setProjecao] = useState(6);
  const { dados, carregando, erro, recarregar } = useApi(`/saude-financeira?meses=${meses}&projecao=${projecao}`);

  const base = dados?.base;
  const primeiroMes = base?.meses[0];
  const ultimoMes = base?.meses[base.meses.length - 1];

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="page-eyebrow">DESAFIO</span>
          <h1>Saúde financeira</h1>
          <p>Indicadores, projeção do saldo e dicas calculados no servidor a partir dos seus lançamentos.</p>
        </div>
      </div>

      <div className="aviso-educativo" role="note">
        <Info size={18} />
        <span>
          As informações desta página são <strong>educativas</strong>, geradas automaticamente a partir dos dados que
          você registrou, e <strong>não constituem recomendação financeira profissional</strong>.
        </span>
      </div>

      <div className="filters-bar report-period-filter">
        <div>
          <label htmlFor="saude-base">BASE (MESES COMPLETOS)</label>
          <select id="saude-base" value={meses} onChange={(e) => setMeses(Number(e.target.value))}>
            <option value={3}>Últimos 3 meses</option>
            <option value={6}>Últimos 6 meses</option>
            <option value={12}>Últimos 12 meses</option>
          </select>
        </div>
        <div>
          <label htmlFor="saude-projecao">PROJEÇÃO</label>
          <select id="saude-projecao" value={projecao} onChange={(e) => setProjecao(Number(e.target.value))}>
            <option value={3}>3 meses</option>
            <option value={6}>6 meses</option>
            <option value={12}>12 meses</option>
          </select>
        </div>
        {base && (
          <p>
            Base: {formatarReferencia(primeiroMes)} a {formatarReferencia(ultimoMes)} ·{' '}
            {base.mesesComLancamentos} {base.mesesComLancamentos === 1 ? 'mês' : 'meses'} com lançamentos
          </p>
        )}
      </div>

      {carregando && <Carregando texto="Analisando seus lançamentos..." />}
      {erro && <ErroCarregamento mensagem={erro} onTentarNovamente={recarregar} />}

      {dados && !carregando && !erro && (
        <>
          <div className="kpi-grid">
            <div className="kpi-card">
              <div className="kpi-top"><span>Nota geral</span><HeartPulse size={17} color="#0E3528" /></div>
              <div className="kpi-value tabular">
                {dados.pontuacao === null ? '—' : `${dados.pontuacao}/100`}
              </div>
              <Selo situacao={dados.classificacao} />
              <small>Média dos indicadores com dados (saudável = 100, atenção = 60, crítico = 20).</small>
            </div>
            <div className="kpi-card">
              <div className="kpi-top"><span>Entrada média mensal</span></div>
              <div className="kpi-value tabular" style={{ color: '#146C43' }}>{formatarMoeda(base.mediaEntradas)}</div>
              <small>Saída média: {formatarMoeda(base.mediaSaidas)}</small>
            </div>
            <div className="kpi-card">
              <div className="kpi-top"><span>Sobra média mensal</span></div>
              <div
                className="kpi-value tabular"
                style={{ color: base.sobraMensal < 0 ? '#B91C1C' : '#0E3528' }}
              >
                {formatarMoeda(base.sobraMensal)}
              </div>
              <small>Saldo acumulado até hoje: {formatarMoeda(base.saldoAteHoje)}</small>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title"><HeartPulse size={17} /> Indicadores</div>
            </div>
            <div className="indicadores-grid">
              {dados.indicadores.map((i) => (
                <div key={i.id} className={`indicador ${SITUACAO[i.situacao].classe}`}>
                  <div className="indicador-topo">
                    <span>{i.nome}</span>
                    <Selo situacao={i.situacao} />
                  </div>
                  <div className="kpi-value tabular">{formatarIndicador(i)}</div>
                  <p>{i.descricao}</p>
                  <small>{i.meta}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title"><LineChart size={17} /> Projeção do saldo</div>
                <p className="section-description">
                  Cada mês projetado usa a média de entradas e de gastos à vista da base (ou o valor já lançado no
                  mês, se for maior) e soma as parcelas já lançadas. Barras mais claras são valores previstos.
                </p>
              </div>
            </div>

            <Suspense fallback={<Carregando texto="Carregando gráfico..." />}>
              <GraficoProjecao historico={dados.historico} projecao={dados.projecao} />
            </Suspense>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Mês</th>
                    <th>Entradas previstas</th>
                    <th>Gastos à vista</th>
                    <th>Parcelas</th>
                    <th>Saldo projetado</th>
                  </tr>
                </thead>
                <tbody>
                  {dados.projecao.map((p) => (
                    <tr key={p.referencia}>
                      <td><strong>{formatarReferencia(p.referencia)}</strong></td>
                      <td className="tabular" style={{ color: '#146C43' }}>{formatarMoeda(p.entradas)}</td>
                      <td className="tabular" style={{ color: '#B91C1C' }}>{formatarMoeda(p.saidasAVista)}</td>
                      <td className="tabular" style={{ color: '#B91C1C' }}>{formatarMoeda(p.parcelas)}</td>
                      <td className="tabular" style={{ color: p.saldoAcumulado < 0 ? '#B91C1C' : undefined }}>
                        <strong>{formatarMoeda(p.saldoAcumulado)}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title"><Lightbulb size={17} /> Dicas</div>
            </div>
            <ul className="lista-dicas">
              {dados.dicas.map((d) => {
                const { Icone, classe } = DICA[d.tipo];
                return (
                  <li key={d.titulo} className={`dica ${classe}`}>
                    <Icone size={18} />
                    <div>
                      <strong>{d.titulo}</strong>
                      <p>{d.texto}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </>
  );
}
