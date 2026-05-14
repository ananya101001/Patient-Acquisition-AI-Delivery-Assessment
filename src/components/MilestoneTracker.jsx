import React from 'react'

const MS_STATUS = {
  'Not Started': { color: '#64748b', bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.25)' },
  'In Progress': { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.3)' },
  'Complete':    { color: '#22c55e', bg: 'rgba(34,197,94,0.12)',   border: 'rgba(34,197,94,0.3)'   },
  'Blocked':     { color: '#ef4444', bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.3)'   },
}

function StatusPill({ status }) {
  const cfg = MS_STATUS[status] || MS_STATUS['Not Started']
  return (
    <span style={{
      display: 'inline-block', padding: '3px 10px', borderRadius: 20,
      background: cfg.bg, border: `1px solid ${cfg.border}`,
      color: cfg.color, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap',
    }}>
      {status}
    </span>
  )
}

export default function MilestoneTracker({ milestones, onChange }) {
  const update = (id, field, value) => {
    onChange(milestones.map(m => m.id === id ? { ...m, [field]: value } : m))
  }

  const complete = milestones.filter(m => m.status === 'Complete').length
  const progress = Math.round((complete / milestones.length) * 100)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>
            Milestone Tracker
          </h2>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>
            8-week delivery timeline — track each weekly milestone.
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#22c55e', lineHeight: 1 }}>{progress}%</div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{complete}/{milestones.length} complete</div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{
        height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3,
        overflow: 'hidden', marginBottom: 20,
      }}>
        <div style={{
          height: '100%', width: `${progress}%`, background: '#22c55e',
          borderRadius: 3, transition: 'width 0.4s ease',
        }} />
      </div>

      <div style={{
        background: '#1e293b', borderRadius: 12, border: '1px solid #334155',
        overflow: 'hidden',
      }}>
        <table>
          <thead>
            <tr>
              <th style={{ width: 70 }}>Week</th>
              <th>Milestone</th>
              <th style={{ width: 140 }}>Status</th>
              <th style={{ width: 160 }}>Owner</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {milestones.map((m) => {
              const cfg = MS_STATUS[m.status] || MS_STATUS['Not Started']
              const isComplete = m.status === 'Complete'
              return (
                <tr key={m.id} style={{
                  background: isComplete ? 'rgba(34,197,94,0.04)' : 'transparent',
                }}>
                  <td>
                    <div style={{
                      width: 32, height: 32, borderRadius: '50%',
                      background: isComplete ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.06)',
                      border: `1.5px solid ${isComplete ? '#22c55e' : '#334155'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 700,
                      color: isComplete ? '#22c55e' : '#94a3b8',
                    }}>
                      W{m.week}
                    </div>
                  </td>
                  <td>
                    <span style={{
                      fontSize: 13, fontWeight: 500,
                      color: isComplete ? '#64748b' : '#f1f5f9',
                      textDecoration: isComplete ? 'line-through' : 'none',
                    }}>
                      {m.name}
                    </span>
                  </td>
                  <td>
                    <select
                      value={m.status}
                      onChange={e => update(m.id, 'status', e.target.value)}
                      style={{
                        background: cfg.bg, border: `1px solid ${cfg.border}`,
                        color: cfg.color, fontWeight: 600, fontSize: 12,
                        borderRadius: 20, padding: '4px 8px', width: 'auto', cursor: 'pointer',
                      }}
                    >
                      <option value="Not Started">Not Started</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Complete">Complete</option>
                      <option value="Blocked">Blocked</option>
                    </select>
                  </td>
                  <td>
                    <input
                      value={m.owner}
                      onChange={e => update(m.id, 'owner', e.target.value)}
                      placeholder="Owner..."
                      style={{ fontSize: 12, padding: '5px 8px' }}
                    />
                  </td>
                  <td>
                    <input
                      value={m.notes}
                      onChange={e => update(m.id, 'notes', e.target.value)}
                      placeholder="Add notes..."
                      style={{ fontSize: 12, padding: '5px 8px' }}
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Status summary */}
      <div style={{
        marginTop: 16, display: 'flex', gap: 12, flexWrap: 'wrap',
      }}>
        {Object.entries(MS_STATUS).map(([s, cfg]) => {
          const count = milestones.filter(m => m.status === s).length
          return (
            <div key={s} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: cfg.bg, border: `1px solid ${cfg.border}`,
              borderRadius: 20, padding: '4px 12px',
            }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: cfg.color }}>{count}</span>
              <span style={{ fontSize: 12, color: cfg.color }}>{s}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
