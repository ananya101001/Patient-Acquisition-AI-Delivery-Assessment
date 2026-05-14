import React, { useState } from 'react'

const SEVERITY = {
  High:   { color: '#ef4444', bg: 'rgba(239,68,68,0.10)',   border: 'rgba(239,68,68,0.25)',   rowBg: 'rgba(239,68,68,0.04)'   },
  Medium: { color: '#f59e0b', bg: 'rgba(245,158,11,0.10)',  border: 'rgba(245,158,11,0.25)',  rowBg: 'rgba(245,158,11,0.04)'  },
  Low:    { color: '#22c55e', bg: 'rgba(34,197,94,0.10)',   border: 'rgba(34,197,94,0.25)',   rowBg: 'rgba(34,197,94,0.04)'   },
}

const RISK_STATUS = {
  Open:       { color: '#ef4444', bg: 'rgba(239,68,68,0.12)',  border: 'rgba(239,68,68,0.3)'  },
  Mitigating: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.3)' },
  Closed:     { color: '#22c55e', bg: 'rgba(34,197,94,0.12)',  border: 'rgba(34,197,94,0.3)'  },
}

const LIKELIHOOD = ['Low', 'Medium', 'High']

function Pill({ value, map, style = {} }) {
  const cfg = map[value] || {}
  return (
    <span style={{
      display: 'inline-block', padding: '3px 10px', borderRadius: 20,
      background: cfg.bg, border: `1px solid ${cfg.border}`,
      color: cfg.color, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap',
      ...style,
    }}>
      {value}
    </span>
  )
}

export default function RiskDashboard({ risks, onChange }) {
  const [expandedId, setExpandedId] = useState(null)

  const update = (id, field, value) => {
    onChange(risks.map(r => r.id === id ? { ...r, [field]: value } : r))
  }

  const openCount     = risks.filter(r => r.status === 'Open').length
  const highCount     = risks.filter(r => r.severity === 'High').length
  const mitigatingCount = risks.filter(r => r.status === 'Mitigating').length

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>
            Risk & RAID Dashboard
          </h2>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>
            Active risk register — track, own, and mitigate delivery risks.
          </p>
        </div>
      </div>

      {/* KPI strip */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total Risks', value: risks.length, color: '#94a3b8' },
          { label: 'Open',        value: openCount,    color: '#ef4444' },
          { label: 'Mitigating',  value: mitigatingCount, color: '#f59e0b' },
          { label: 'High Severity', value: highCount,  color: '#ef4444' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{
            flex: 1, background: '#1e293b', borderRadius: 10,
            border: '1px solid #334155', padding: '14px 16px',
          }}>
            <div style={{ fontSize: 24, fontWeight: 700, color, lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{
        background: '#1e293b', borderRadius: 12, border: '1px solid #334155',
        overflow: 'hidden',
      }}>
        <table>
          <thead>
            <tr>
              <th style={{ width: 28 }}></th>
              <th>Risk</th>
              <th style={{ width: 90 }}>Severity</th>
              <th style={{ width: 110 }}>Likelihood</th>
              <th style={{ width: 120 }}>Status</th>
              <th style={{ width: 150 }}>Owner</th>
              <th>Mitigation Notes</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((r) => {
              const sev = SEVERITY[r.severity] || SEVERITY['Medium']
              const expanded = expandedId === r.id
              return (
                <React.Fragment key={r.id}>
                  <tr style={{ background: sev.rowBg }}>
                    <td>
                      <button
                        onClick={() => setExpandedId(expanded ? null : r.id)}
                        style={{
                          background: 'none', color: '#64748b',
                          padding: '2px 6px', fontSize: 12, borderRadius: 4,
                          border: '1px solid transparent',
                        }}
                        title={expanded ? 'Collapse' : 'Expand notes'}
                      >
                        {expanded ? '▾' : '▸'}
                      </button>
                    </td>
                    <td>
                      <span style={{ fontSize: 13, fontWeight: 500, color: '#f1f5f9' }}>
                        {r.name}
                      </span>
                    </td>
                    <td>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 5,
                        padding: '3px 10px', borderRadius: 20,
                        background: sev.bg, border: `1px solid ${sev.border}`,
                        color: sev.color, fontSize: 12, fontWeight: 600,
                      }}>
                        <span style={{
                          width: 6, height: 6, borderRadius: '50%',
                          background: sev.color, flexShrink: 0,
                        }} />
                        {r.severity}
                      </span>
                    </td>
                    <td>
                      <select
                        value={r.likelihood}
                        onChange={e => update(r.id, 'likelihood', e.target.value)}
                        style={{ fontSize: 12, padding: '4px 8px', width: 'auto' }}
                      >
                        {LIKELIHOOD.map(l => <option key={l}>{l}</option>)}
                      </select>
                    </td>
                    <td>
                      <select
                        value={r.status}
                        onChange={e => update(r.id, 'status', e.target.value)}
                        style={{
                          background: (RISK_STATUS[r.status] || {}).bg,
                          border: `1px solid ${(RISK_STATUS[r.status] || {}).border}`,
                          color: (RISK_STATUS[r.status] || {}).color,
                          fontWeight: 600, fontSize: 12, borderRadius: 20,
                          padding: '4px 8px', width: 'auto', cursor: 'pointer',
                        }}
                      >
                        <option value="Open">Open</option>
                        <option value="Mitigating">Mitigating</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                    <td>
                      <input
                        value={r.owner}
                        onChange={e => update(r.id, 'owner', e.target.value)}
                        placeholder="Owner..."
                        style={{ fontSize: 12, padding: '5px 8px' }}
                      />
                    </td>
                    <td>
                      <span style={{ fontSize: 12, color: '#94a3b8', cursor: 'pointer' }}
                        onClick={() => setExpandedId(expanded ? null : r.id)}>
                        {r.notes ? r.notes.substring(0, 60) + (r.notes.length > 60 ? '…' : '') : (
                          <em style={{ color: '#475569' }}>Click to add notes</em>
                        )}
                      </span>
                    </td>
                  </tr>
                  {expanded && (
                    <tr style={{ background: 'rgba(59,130,246,0.04)' }}>
                      <td colSpan={7} style={{ padding: '10px 16px 16px 44px' }}>
                        <label style={{ fontSize: 11, color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 6 }}>
                          Mitigation Notes
                        </label>
                        <textarea
                          value={r.notes}
                          onChange={e => update(r.id, 'notes', e.target.value)}
                          placeholder="Describe mitigation actions, owners, and timelines..."
                          rows={3}
                          style={{ fontSize: 13, padding: '8px 10px' }}
                        />
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              )
            })}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: 12, fontSize: 12, color: '#475569' }}>
        Click the ▸ button or a risk row's notes to expand and edit mitigation details.
      </p>
    </div>
  )
}
