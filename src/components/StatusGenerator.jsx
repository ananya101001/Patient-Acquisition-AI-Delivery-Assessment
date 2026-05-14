import React, { useState } from 'react'

const RAG = {
  Green: { color: '#22c55e', bg: 'rgba(34,197,94,0.15)',  border: 'rgba(34,197,94,0.4)',  label: 'GREEN — On Track' },
  Amber: { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.4)', label: 'AMBER — Some Risk' },
  Red:   { color: '#ef4444', bg: 'rgba(239,68,68,0.15)',  border: 'rgba(239,68,68,0.4)',  label: 'RED — At Risk'    },
}

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

function generateUpdate(form) {
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  const ragCfg = RAG[form.rag]

  return `Subject: Patient Acquisition & Growth Agent — Week ${form.week || '—'} Status Update

Date: ${today}
Project: Patient Acquisition & Growth Agent
Client: Hospital Client — Pilot Phase
Overall Status: ${ragCfg.label}

─────────────────────────────────────────────────────────────────

PROGRESS THIS WEEK
${form.progress || '—'}

─────────────────────────────────────────────────────────────────

UPCOMING PRIORITIES (NEXT WEEK)
${form.upcoming || '—'}

─────────────────────────────────────────────────────────────────

RISKS & BLOCKERS
${form.risks || 'No new risks to report.'}

─────────────────────────────────────────────────────────────────

DECISIONS NEEDED
${form.decisions || 'No decisions required at this time.'}

─────────────────────────────────────────────────────────────────

Please review and respond with any questions or concerns. Our next check-in is scheduled for next week.

Best regards,
Delivery Team`
}

export default function StatusGenerator() {
  const [form, setForm] = useState({
    week: '', progress: '', upcoming: '', risks: '', decisions: '', rag: 'Amber',
  })
  const [generated, setGenerated] = useState('')
  const [copied, setCopied] = useState(false)

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }))

  const handleGenerate = () => setGenerated(generateUpdate(form))

  const handleCopy = () => {
    navigator.clipboard.writeText(generated).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const ragCfg = RAG[form.rag]

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>
          Weekly Status Generator
        </h2>
        <p style={{ color: '#94a3b8', fontSize: 13 }}>
          Fill in the fields below to generate a formatted client status update email.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Form */}
        <div style={{
          background: '#1e293b', borderRadius: 12, border: '1px solid #334155',
          padding: 24, display: 'flex', flexDirection: 'column', gap: 18,
        }}>
          <Field label="Week Number">
            <input
              type="number" min={1} max={52}
              value={form.week}
              onChange={e => set('week', e.target.value)}
              placeholder="e.g. 3"
              style={{ width: 100 }}
            />
          </Field>

          <Field label="Progress This Week">
            <textarea
              rows={4}
              value={form.progress}
              onChange={e => set('progress', e.target.value)}
              placeholder="What was completed or advanced this week? List key achievements..."
            />
          </Field>

          <Field label="Upcoming Priorities">
            <textarea
              rows={4}
              value={form.upcoming}
              onChange={e => set('upcoming', e.target.value)}
              placeholder="What is planned for next week? List top 3–5 priorities..."
            />
          </Field>

          <Field label="Risks & Blockers">
            <textarea
              rows={3}
              value={form.risks}
              onChange={e => set('risks', e.target.value)}
              placeholder="Any active risks, blockers, or concerns to surface to the client?"
            />
          </Field>

          <Field label="Decisions Needed">
            <textarea
              rows={3}
              value={form.decisions}
              onChange={e => set('decisions', e.target.value)}
              placeholder="Any decisions required from the client or stakeholders?"
            />
          </Field>

          <Field label="Overall RAG Status">
            <div style={{ display: 'flex', gap: 10 }}>
              {Object.entries(RAG).map(([key, cfg]) => (
                <label key={key} style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 8, padding: '10px 14px', borderRadius: 8, cursor: 'pointer',
                  background: form.rag === key ? cfg.bg : 'rgba(255,255,255,0.04)',
                  border: `2px solid ${form.rag === key ? cfg.border : 'rgba(255,255,255,0.08)'}`,
                  transition: 'all 0.15s',
                }}>
                  <input
                    type="radio" name="rag" value={key}
                    checked={form.rag === key}
                    onChange={() => set('rag', key)}
                    style={{ display: 'none' }}
                  />
                  <span style={{
                    width: 12, height: 12, borderRadius: '50%', background: cfg.color,
                    boxShadow: form.rag === key ? `0 0 8px ${cfg.color}` : 'none',
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontSize: 13, fontWeight: 700,
                    color: form.rag === key ? cfg.color : '#475569',
                  }}>
                    {key}
                  </span>
                </label>
              ))}
            </div>
          </Field>

          <button
            onClick={handleGenerate}
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
              color: '#fff', fontWeight: 600, fontSize: 14,
              padding: '12px 0', borderRadius: 8,
              boxShadow: '0 2px 12px rgba(59,130,246,0.35)',
            }}
          >
            Generate Status Update
          </button>
        </div>

        {/* Output */}
        <div style={{
          background: '#1e293b', borderRadius: 12, border: '1px solid #334155',
          padding: 24, display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Generated Update
            </span>
            {generated && (
              <button
                onClick={handleCopy}
                style={{
                  background: copied ? 'rgba(34,197,94,0.2)' : 'rgba(59,130,246,0.15)',
                  color: copied ? '#22c55e' : '#3b82f6',
                  border: `1px solid ${copied ? 'rgba(34,197,94,0.4)' : 'rgba(59,130,246,0.4)'}`,
                  padding: '6px 14px', fontSize: 12, fontWeight: 600, borderRadius: 6,
                }}
              >
                {copied ? 'Copied!' : 'Copy to Clipboard'}
              </button>
            )}
          </div>

          {generated ? (
            <>
              {/* RAG banner */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', borderRadius: 8,
                background: ragCfg.bg, border: `1px solid ${ragCfg.border}`,
              }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: ragCfg.color, flexShrink: 0 }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: ragCfg.color }}>
                  {ragCfg.label}
                </span>
              </div>

              <pre style={{
                flex: 1, background: '#0f172a', borderRadius: 8,
                border: '1px solid #1e293b', padding: '16px',
                fontSize: 12, lineHeight: 1.7, color: '#cbd5e1',
                whiteSpace: 'pre-wrap', wordBreak: 'break-word',
                fontFamily: '"JetBrains Mono", "Fira Code", "Courier New", monospace',
                overflowY: 'auto', maxHeight: 520,
              }}>
                {generated}
              </pre>
            </>
          ) : (
            <div style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: '#0f172a', borderRadius: 8, border: '1px dashed #334155',
              minHeight: 300,
            }}>
              <div style={{ textAlign: 'center', color: '#475569' }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>📋</div>
                <p style={{ fontSize: 13 }}>Fill in the form and click<br /><strong style={{ color: '#64748b' }}>Generate Status Update</strong></p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
