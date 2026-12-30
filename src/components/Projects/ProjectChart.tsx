import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { ProjectChartConfig } from '../../data/projects'

interface ProjectChartProps {
  chart: ProjectChartConfig
  height?: number
}

export function ProjectChart({ chart, height = 270 }: ProjectChartProps) {
  const primary = chart.series[0]

  return (
    <div className="lab-panel p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
            {chart.title}
          </h4>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">{chart.subtitle}</p>
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--accent-cyan)]">
          Verified Data
        </span>
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          {chart.type === 'area' ? (
            <AreaChart data={chart.data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id={`grad-${primary.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={primary.color} stopOpacity={0.36} />
                  <stop offset="95%" stopColor={primary.color} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey={chart.xKey}
                interval={0}
                tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
                axisLine={{ stroke: 'var(--chart-grid)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#09111f',
                  border: '1px solid rgba(0,229,255,0.3)',
                  borderRadius: 0,
                  color: '#ecf4ff',
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey={primary.key}
                name={primary.label}
                stroke={primary.color}
                strokeWidth={2}
                fill={`url(#grad-${primary.key})`}
              />
            </AreaChart>
          ) : (
            <BarChart data={chart.data} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
              <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey={chart.xKey}
                interval={0}
                tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
                axisLine={{ stroke: 'var(--chart-grid)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: 'rgba(0, 229, 255, 0.06)' }}
                contentStyle={{
                  backgroundColor: '#09111f',
                  border: '1px solid rgba(0,229,255,0.3)',
                  borderRadius: 0,
                  color: '#ecf4ff',
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey={primary.key}
                name={primary.label}
                fill={primary.color}
                radius={[2, 2, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <p className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 font-mono-tech text-[10px] text-[var(--text-muted)]">
        {chart.sourceNote}
      </p>
    </div>
  )
}
