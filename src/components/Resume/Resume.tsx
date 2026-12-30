import { motion } from 'framer-motion'
import { Download, ExternalLink, Printer, FileText } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { TIMELINE_ENTRIES } from '../../data/experience'
import { SectionHeader } from '../common/SectionHeader'

const RESUME_SKILLS = [
  { group: 'Languages & Querying', items: 'Python, SQL (MySQL 8.0, SQLite, Oracle SQL, PostgreSQL notes)' },
  { group: 'Data Analytics', items: 'NumPy, Pandas, Data Cleaning, EDA, Data Transformation, Statistical Analysis' },
  { group: 'Visualization', items: 'Power BI, Matplotlib, Seaborn' },
  { group: 'Machine Learning', items: 'Scikit-learn, Regression, Classification, Clustering, Feature Engineering, Evaluation' },
  { group: 'Deep Learning & GenAI', items: 'CNN, RNN, LSTM, Transformers, PyTorch, TensorFlow, LLMs, RAG, LangChain, LangGraph, LlamaIndex, Vector Databases' },
  { group: 'Tools & APIs', items: 'Git, GitHub, Linux, Flask, FastAPI' },
]

export function Resume() {
  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="hairline-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="05"
            label="Curriculum Vitae"
            title="Resume preview & download."
            description="Built strictly from verified personal, educational, training, internship, and symposium details. Drop your original PDF into public/Venuthurla_Kamal_Basha_Resume.pdf anytime to swap the file directly."
          />

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              className="lab-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="lab-btn-secondary inline-flex items-center gap-2 px-4 py-3 text-sm font-medium"
            >
              <ExternalLink className="h-4 w-4" />
              Open PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="lab-btn-secondary inline-flex items-center gap-2 px-4 py-3 text-sm font-medium"
            >
              <Printer className="h-4 w-4" />
              Print View
            </button>
          </div>
        </div>

        {/* Sleek Document Sheet Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="lab-panel mt-10 p-6 sm:p-10 lg:p-12"
        >
          {/* Resume Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                <FileText className="h-3.5 w-3.5" />
                Resume Summary Sheet
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {PROFILE.name}
              </h3>
              <p className="mt-1 font-mono-tech text-xs uppercase tracking-[0.1em] text-[var(--accent-cyan)]">
                {PROFILE.headline}
              </p>
            </div>
            <div className="space-y-1 text-sm text-[var(--text-secondary)] md:text-right">
              <div>{PROFILE.location}</div>
              <div>
                <a href={`mailto:${PROFILE.email}`} className="hover:text-[var(--accent-cyan)]">
                  {PROFILE.email}
                </a>
              </div>
              <div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech text-xs hover:text-[var(--accent-cyan)]"
                >
                  github.com/{PROFILE.githubUsername}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Profile + Experience + Education */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Professional Summary
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {PROFILE.introduction}
                </p>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Training, Internship &amp; Education
                </h4>
                <div className="mt-3.5 space-y-4">
                  {TIMELINE_ENTRIES.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-1 border-b border-[var(--border-hairline)] pb-3.5 last:border-b-0 sm:flex-row sm:items-start"
                    >
                      <div>
                        <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {item.organization}
                        </div>
                      </div>
                      <span className="shrink-0 font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {item.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Core Skills + Note */}
            <div className="space-y-6 lg:col-span-5 lg:border-l lg:border-[var(--border-hairline)] lg:pl-8">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Technical Stack
              </h4>
              <div className="space-y-4">
                {RESUME_SKILLS.map((row) => (
                  <div key={row.group}>
                    <div className="font-display text-xs font-semibold uppercase tracking-wide text-[var(--accent-cyan)]">
                      {row.group}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {row.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
