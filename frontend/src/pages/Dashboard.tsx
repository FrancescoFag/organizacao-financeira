
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  CalendarDays,
  ChartNoAxesCombined,
  ChartPie
} from 'lucide-react'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

import {
  consultarSaldo,
  listarTransacoes
} from '../services/transacaoService'

import { listarCategorias } from '../services/categoriaService'

import type { Transacao } from '../services/transacaoService'
import type { Categoria } from '../services/categoriaService'

const COLORS = [
  '#10B981',
  '#3B82F6',
  '#8B5CF6',
  '#F59E0B',
  '#F87171'
]

const currency = (value: number) =>
  value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

interface StatCardProps {
  title: string
  value: string
  description: string
  icon: ReactNode
  color: string
  background: string
}

function StatCard({
  title,
  value,
  description,
  icon,
  color,
  background
}: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-card-header">
        <div
          className="stat-icon"
          style={{ color, backgroundColor: background }}
        >
          {icon}
        </div>

        <span className="stat-title">{title}</span>
      </div>

      <strong className="stat-value">{value}</strong>

      <p className="stat-description">{description}</p>
    </article>
  )
}

function Dashboard() {
  const [saldo, setSaldo] = useState(0)
  const [transacoes, setTransacoes] = useState<Transacao[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    Promise.all([
      consultarSaldo(),
      listarTransacoes(),
      listarCategorias()
    ])
      .then(([saldo, transacoes, categorias]) => {
        setSaldo(Number(saldo))
        setTransacoes(transacoes)
        setCategorias(categorias)
      })
      .catch(e => {
        setErro(
          e instanceof Error
            ? e.message
            : 'Erro ao carregar os dados financeiros.'
        )
      })
      .finally(() => setCarregando(false))
  }, [])

  const agora = new Date()

  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const mes = new Date(
      agora.getFullYear(),
      agora.getMonth() - 5 + i,
      1
    )

    const prefixo = `${mes.getFullYear()}-${String(
      mes.getMonth() + 1
    ).padStart(2, '0')}`

    const registros = transacoes.filter(t =>
      t.data.startsWith(prefixo)
    )

    return {
      month: mes.toLocaleString('pt-BR', {
        month: 'short'
      }),

      receitas: registros
        .filter(t => t.tipo === 'Entrada')
        .reduce((total, t) => total + Number(t.valor), 0),

      despesas: registros
        .filter(t => t.tipo === 'Saída')
        .reduce((total, t) => total + Number(t.valor), 0)
    }
  })

  const receitas = monthlyData[5].receitas
  const despesas = monthlyData[5].despesas

  const economia =
    receitas > 0
      ? ((receitas - despesas) / receitas) * 100
      : 0

  const mesAtual = `${agora.getFullYear()}-${String(
    agora.getMonth() + 1
  ).padStart(2, '0')}`

  const expensesData = categorias
    .map(c => ({
      name: c.nome,
      value: transacoes
        .filter(
          t =>
            t.tipo === 'Saída' &&
            t.idCategoria === c.id &&
            t.data.startsWith(mesAtual)
        )
        .reduce((total, t) => total + Number(t.valor), 0)
    }))
    .filter(c => c.value > 0)

  const totalExpenses = expensesData.reduce(
    (total, item) => total + item.value,
    0
  )

  if (carregando) {
    return (
      <div className="dashboard-page">
        <p>Carregando dados financeiros...</p>
      </div>
    )
  }

  if (erro) {
    return (
      <div className="dashboard-page">
        <p style={{ color: '#F87171' }}>{erro}</p>

        <button onClick={() => window.location.reload()}>
          Tentar novamente
        </button>
      </div>
    )
  }

  return (
    <div className="dashboard-page">

      {/* Cabeçalho */}

      <header className="dashboard-header">
        <div>
          <div className="dashboard-eyebrow">
            <span className="status-dot" />
            Visão geral
          </div>

          <h1>Dashboard</h1>

          <p>
            Acompanhe sua vida financeira em um só lugar.
          </p>
        </div>

        <div className="period-badge">
          <CalendarDays size={18} />
          Últimos 6 meses
        </div>
      </header>

      {/* Indicadores financeiros */}

      <section className="dashboard-section">
        <div className="section-heading">
          <h2>Resumo financeiro</h2>
          <span>Dados financeiros</span>
        </div>

        <div className="stats-grid">

          <StatCard
            title="Saldo total"
            value={currency(saldo)}
            description="Saldo disponível"
            icon={<Wallet size={22} />}
            color="#34D399"
            background="rgba(16, 185, 129, 0.12)"
          />

          <StatCard
            title="Receitas"
            value={currency(receitas)}
            description="Entradas deste mês"
            icon={<TrendingUp size={22} />}
            color="#60A5FA"
            background="rgba(59, 130, 246, 0.12)"
          />

          <StatCard
            title="Despesas"
            value={currency(despesas)}
            description="Saídas deste mês"
            icon={<TrendingDown size={22} />}
            color="#FB7185"
            background="rgba(244, 63, 94, 0.12)"
          />

          <StatCard
            title="Economia"
            value={
              receitas > 0
                ? economia.toFixed(1).replace('.', ',') + '%'
                : '—'
            }
            description="Percentual das receitas"
            icon={<PiggyBank size={22} />}
            color="#C084FC"
            background="rgba(168, 85, 247, 0.12)"
          />

        </div>
      </section>

      {/* Gráficos */}

      <section className="charts-grid">

        <article className="chart-panel">

          <div className="chart-heading">
            <div>
              <div className="chart-title">
                <ChartNoAxesCombined size={20} />
                <h2>Receitas x Despesas</h2>
              </div>

              <p>Comparativo financeiro mensal</p>
            </div>

            <span className="chart-period">
              Últimos 6 meses
            </span>
          </div>

          <div className="bar-chart">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart
                data={monthlyData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 0
                }}
                barGap={6}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#263449"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#94A3B8',
                    fontSize: 12
                  }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#94A3B8',
                    fontSize: 12
                  }}
                  tickFormatter={value =>
                    value >= 1000
                      ? `${value / 1000}k`
                      : `${value}`
                  }
                />

                <Tooltip
                  formatter={value =>
                    currency(Number(value))
                  }
                  contentStyle={{
                    backgroundColor: '#111C2D',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    color: '#F8FAFC'
                  }}
                />

                <Bar
                  dataKey="receitas"
                  name="Receitas"
                  fill="#10B981"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={30}
                />

                <Bar
                  dataKey="despesas"
                  name="Despesas"
                  fill="#F87171"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={30}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

          <div className="chart-legend">
            <span>
              <i style={{ backgroundColor: '#10B981' }} />
              Receitas
            </span>

            <span>
              <i style={{ backgroundColor: '#F87171' }} />
              Despesas
            </span>
          </div>

        </article>

        {/* Despesas por categoria */}

        <article className="chart-panel">

          <div className="chart-heading">
            <div>
              <div className="chart-title">
                <ChartPie size={20} />
                <h2>Despesas por categoria</h2>
              </div>

              <p>Distribuição dos gastos deste mês</p>
            </div>
          </div>

          <div className="donut-chart">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={expensesData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  stroke="none"
                >

                  {expensesData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}

                </Pie>

                <Tooltip
                  formatter={value =>
                    currency(Number(value))
                  }
                  contentStyle={{
                    backgroundColor: '#111C2D',
                    border: '1px solid #334155',
                    borderRadius: '12px',
                    color: '#F8FAFC'
                  }}
                />

              </PieChart>

            </ResponsiveContainer>

            <div className="donut-center">
              <span>Total gasto</span>
              <strong>{currency(totalExpenses)}</strong>
            </div>

          </div>

          <div className="category-list">

            {expensesData.length === 0 && (
              <p style={{ color: '#94A3B8' }}>
                Nenhuma despesa registrada neste mês.
              </p>
            )}

            {expensesData.map((expense, index) => {

              const percentage =
                totalExpenses > 0
                  ? (expense.value / totalExpenses) * 100
                  : 0

              return (
                <div
                  className="category-row"
                  key={expense.name}
                >

                  <div className="category-info">

                    <span>
                      <i
                        style={{
                          backgroundColor:
                            COLORS[index % COLORS.length]
                        }}
                      />

                      {expense.name}
                    </span>

                    <strong>
                      {percentage.toFixed(1).replace('.', ',')}%
                    </strong>

                  </div>

                  <div className="category-track">

                    <div
                      className="category-progress"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor:
                          COLORS[index % COLORS.length]
                      }}
                    />

                  </div>

                </div>
              )
            })}

          </div>

        </article>

      </section>

    </div>
  )
}

export default Dashboard
