import React from 'react'

const STATUS_CONFIG = {
  'On Track': { color: '#22c55e', bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.3)', dot: '#22c55e' },
  'At Risk':  { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.3)', dot: '#f59e0b' },
  'Blocked':  { color: '#ef4444', bg: 'rgba(239,68,68,0.12)',  border: 'rgba(239,68,68,0.3)',  dot: '#ef4444' },
}

function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG['On Track']
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 20,
      background: cfg.bg, border: `1px solid ${cfg.border}`,
      color: cfg.color, fontSize: 12, fontWeight: 600,
      whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.dot, flexShrink: 0 }} />
      {status}
    </span>
  )
}

function ProgressBar({ value }) {
  const color = value >= 70 ? '#22c55e' : value >= 40 ? '#f59e0b' : '#ef4444'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        flex: 1, height: 6, background: 'rgba(255,255,255,0.08)',
        borderRadius: 3, overflow: 'hidden',
      }}>
        <div style={{
          height: '100%', width: `${value}%`, background: color,
          borderRadius: 3, transition: 'width 0.3s ease',
        }} />
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color, minWidth: 32, textAlign: 'right' }}>
        {value}%
      </span>
    </div>
  )
}

export default function WorkstreamHealth({ workstreams, onChange }) {
  const update = (id, field, value) => {
    onChange(workstreams.map(ws => ws.id === id ? { ...ws, [field]: value } : ws))
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>
          Workstream Health
        </h2>
        <p style={{ color: '#94a3b8', fontSize: 13 }}>
          Track progress and status across all delivery workstreams.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(480px, 1fr))',
        gap: 16,
      }}>
        {workstreams.map((ws) => {
          const cfg = STATUS_CONFIG[ws.status] || STATUS_CONFIG['On Track']
          return (
            <div key={ws.id} style={{
              background: '#1e293b',
              border: `1px solid ${cfg.border}`,
              borderRadius: 12,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              transition: 'border-color 0.2s',
            }}>
              {/* Card header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: '#f1f5f9', lineHeight: 1.4, marginBottom: 4 }}>
                    {ws.name}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 11, color: '#64748b', fontWeight: 500 }}>OWNER</span>
                    <input
                      value={ws.owner}
                      onChange={e => update(ws.id, 'owner', e.target.value)}
                      placeholder="Assign owner..."
                      style={{ width: 160, padding: '3px 8px', fontSize: 12, borderRadius: 4 }}
                    />
                  </div>
                </div>
                <div style={{ flexShrink: 0 }}>
                  <select
                    value={ws.status}
                    onChange={e => update(ws.id, 'status', e.target.value)}
                    style={{
                      background: cfg.bg,
                      border: `1px solid ${cfg.border}`,
                      color: cfg.color,
                      fontWeight: 600,
                      fontSize: 12,
                      borderRadius: 20,
                      padding: '4px 10px',
                      width: 'auto',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="On Track">On Track</option>
                    <option value="At Risk">At Risk</option>
                    <option value="Blocked">Blocked</option>
                  </select>
                </div>
              </div>

              {/* Progress */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    Completion
                  </span>
                </div>
                <ProgressBar value={ws.complete} />
                <input
                  type="range"
                  min={0} max={100} step={5}
                  value={ws.complete}
                  onChange={e => update(ws.id, 'complete', Number(e.target.value))}
                  style={{
                    width: '100%', marginTop: 8, height: 4, cursor: 'pointer',
                    accentColor: ws.complete >= 70 ? '#22c55e' : ws.complete >= 40 ? '#f59e0b' : '#ef4444',
                    background: 'transparent', border: 'none', padding: 0,
                  }}
                />
              </div>

              {/* Notes */}
              <div>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#64748b', letterSpacing: '0.05em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                  Notes
                </span>
                <input
                  value={ws.notes}
                  onChange={e => update(ws.id, 'notes', e.target.value)}
                  placeholder="Add a status note..."
                  style={{ fontSize: 13, padding: '7px 10px', borderRadius: 6 }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary row */}
      <div style={{
        marginTop: 24, background: '#1e293b', borderRadius: 12,
        border: '1px solid #334155', padding: '16px 20px',
        display: 'flex', gap: 32,
      }}>
        {['On Track', 'At Risk', 'Blocked'].map(s => {
          const count = workstreams.filter(w => w.status === s).length
          const cfg = STATUS_CONFIG[s]
          return (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.color, flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: '#94a3b8' }}>{s}</span>
              <span style={{ fontSize: 18, fontWeight: 700, color: cfg.color }}>{count}</span>
            </div>
          )
        })}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, color: '#94a3b8' }}>Avg. Completion</span>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9' }}>
            {Math.round(workstreams.reduce((a, w) => a + w.complete, 0) / workstreams.length)}%
          </span>
        </div>
      </div>
    </div>
  )
}
