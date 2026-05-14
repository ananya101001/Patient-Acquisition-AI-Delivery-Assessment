import React, { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { initialWorkstreams, initialMilestones, initialRisks } from './data/initialData'
import WorkstreamHealth from './components/WorkstreamHealth'
import MilestoneTracker from './components/MilestoneTracker'
import RiskDashboard from './components/RiskDashboard'
import StatusGenerator from './components/StatusGenerator'

const TABS = [
  { id: 'workstream', label: 'Workstream Health',     icon: '◈' },
  { id: 'milestone',  label: 'Milestone Tracker',      icon: '◎' },
  { id: 'risk',       label: 'Risk & RAID Dashboard',  icon: '⚑' },
  { id: 'status',     label: 'Status Generator',       icon: '✉' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('workstream')
  const [workstreams, setWorkstreams] = useLocalStorage('paga_workstreams', initialWorkstreams)
  const [milestones,  setMilestones]  = useLocalStorage('paga_milestones',  initialMilestones)
  const [risks,       setRisks]       = useLocalStorage('paga_risks',       initialRisks)

  const overallHealth = (() => {
    if (workstreams.some(w => w.status === 'Blocked')) return { label: 'Blocked', color: '#ef4444', bg: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.4)' }
    if (workstreams.some(w => w.status === 'At Risk')) return { label: 'At Risk', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.4)' }
    return { label: 'On Track', color: '#22c55e', bg: 'rgba(34,197,94,0.15)', border: 'rgba(34,197,94,0.4)' }
  })()

  const openHighRisks = risks.filter(r => r.severity === 'High' && r.status !== 'Closed').length

  const handleReset = () => {
    if (window.confirm('Reset all data to defaults? This cannot be undone.')) {
      setWorkstreams(initialWorkstreams)
      setMilestones(initialMilestones)
      setRisks(initialRisks)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', display: 'flex', flexDirection: 'column' }}>

      {/* Top header */}
      <header style={{
        background: '#0a1628',
        borderBottom: '1px solid #1e293b',
        padding: '0 32px',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{
          maxWidth: 1400, margin: '0 auto',
          display: 'flex', alignItems: 'center', gap: 24,
          height: 64,
        }}>
          {/* Logo / brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 8,
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, fontWeight: 700, color: '#fff',
              boxShadow: '0 2px 10px rgba(59,130,246,0.4)',
            }}>
              A
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.2 }}>
                Patient Acquisition &amp; Growth Agent
              </div>
              <div style={{ fontSize: 11, color: '#64748b', letterSpacing: '0.04em' }}>
                Hospital Client — Pilot Phase
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ width: 1, height: 32, background: '#1e293b', flexShrink: 0 }} />

          {/* Tab nav */}
          <nav style={{ display: 'flex', gap: 2, flex: 1 }}>
            {TABS.map(tab => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '6px 14px', borderRadius: 6,
                    background: active ? 'rgba(59,130,246,0.15)' : 'transparent',
                    color: active ? '#60a5fa' : '#64748b',
                    border: `1px solid ${active ? 'rgba(59,130,246,0.4)' : 'transparent'}`,
                    fontSize: 13, fontWeight: active ? 600 : 400,
                    transition: 'all 0.15s',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ fontSize: 14 }}>{tab.icon}</span>
                  {tab.label}
                </button>
              )
            })}
          </nav>

          {/* Right side: overall health + reset */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            {openHighRisks > 0 && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '4px 10px', borderRadius: 20,
                background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444' }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: '#ef4444' }}>
                  {openHighRisks} High Risk{openHighRisks > 1 ? 's' : ''}
                </span>
              </div>
            )}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '4px 12px', borderRadius: 20,
              background: overallHealth.bg, border: `1px solid ${overallHealth.border}`,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: overallHealth.color }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: overallHealth.color }}>
                {overallHealth.label}
              </span>
            </div>
            <button
              onClick={handleReset}
              style={{
                background: 'transparent', color: '#475569',
                border: '1px solid #1e293b', fontSize: 11, padding: '5px 10px',
                borderRadius: 6,
              }}
              title="Reset all data to defaults"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main style={{ flex: 1, maxWidth: 1400, margin: '0 auto', width: '100%', padding: '32px 32px 64px' }}>
        {activeTab === 'workstream' && (
          <WorkstreamHealth workstreams={workstreams} onChange={setWorkstreams} />
        )}
        {activeTab === 'milestone' && (
          <MilestoneTracker milestones={milestones} onChange={setMilestones} />
        )}
        {activeTab === 'risk' && (
          <RiskDashboard risks={risks} onChange={setRisks} />
        )}
        {activeTab === 'status' && (
          <StatusGenerator />
        )}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #1e293b', padding: '14px 32px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontSize: 11, color: '#334155' }}>
          Patient Acquisition & Growth Agent — Launch Readiness Tracker
        </span>
        <span style={{ fontSize: 11, color: '#334155' }}>
          All changes saved to browser storage automatically
        </span>
      </footer>
    </div>
  )
}
