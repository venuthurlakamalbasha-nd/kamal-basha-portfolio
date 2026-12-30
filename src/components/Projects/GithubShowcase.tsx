import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, GitBranch } from 'lucide-react'
import { GithubIcon } from '../common/BrandIcons'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PROFILE, VERIFIED_REPOS } from '../../data/profile'
import { SectionHeader } from '../common/SectionHeader'

const REPO_LABEL_MAP: Record<string, string> = {
  my_python_journey: 'Python',
  my_sql_journey: 'SQL',
  my_pandas_journey: 'Pandas',
  My_Numpy_Journey: 'NumPy',
  My_Machine_Learning_Journey: 'ML',
}

const REPO_CHART_DATA = VERIFIED_REPOS.map((repo) => ({
  name: REPO_LABEL_MAP[repo.name] ?? repo.name,
  scripts: repo.stats[0].value,
  docs: repo.stats[1].value,
}))

export function GithubShowcase() {
  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div className="hairline-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="04"
            label="Open Source & Codebase"
            title="Verified GitHub learning repositories."
            description="Every count below is measured directly from the cloned public repositories on branch main — no fabricated stars, forks, or contribution streaks."
          />
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lab-btn-secondary inline-flex shrink-0 items-center gap-2 self-start px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.12em] lg:self-auto"
          >
            <GithubIcon className="h-4 w-4" />
            @{PROFILE.githubUsername}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Verified File Count Chart */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lab-panel mt-10 p-6 sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Repository Code Volume (Verified File Counts)
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                Primary Python/SQL script files across all 5 public repositories
              </p>
            </div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-emerald)]">
              Branch: main
            </span>
          </div>

          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REPO_CHART_DATA} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  interval={0}
                  tick={{ fill: 'var(--chart-tick)', fontSize: 12 }}
                  axisLine={{ stroke: 'var(--chart-grid)' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: 'var(--chart-tick)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'var(--accent-cyan-soft)' }}
                  contentStyle={{
                    backgroundColor: '#09111f',
                    border: '1px solid rgba(0,229,255,0.32)',
                    borderRadius: 0,
                    color: '#ecf4ff',
                    fontSize: 12,
                  }}
                />
                <Bar
                  dataKey="scripts"
                  name="Code Scripts (.py / .sql)"
                  fill="var(--accent-cyan)"
                  radius={[2, 2, 0, 0]}
                  maxBarSize={44}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Repository Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {VERIFIED_REPOS.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="lab-panel lab-panel-interactive group flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                    <GitBranch className="h-3.5 w-3.5" />
                    {repo.primaryLanguage} · {repo.modules} modules
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-cyan)]" />
                </div>

                <h3 className="mt-3 font-mono-tech text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)]">
                  {repo.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">{repo.focus}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {repo.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                {repo.stats.map((s) => (
                  <span key={s.label} className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3 w-3 text-[var(--accent-cyan)]" />
                    <strong className="text-[var(--text-primary)]">{s.value}</strong> {s.label}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
