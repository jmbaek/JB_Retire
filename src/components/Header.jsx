import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  FileText, 
  RotateCcw, 
  Sparkles,
  LayoutDashboard,
  Sliders,
  LineChart,
  Activity,
  Layers,
  Bot,
  Save,
  Check,
  ChevronDown,
  HeartPulse
} from 'lucide-react';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  planInputs, 
  onReset, 
  onResetToOriginal,
  onSavePlan,
  hasUnsavedChanges,
  lastSavedAt,
  mcResult,
  activeScenarioId,
  setActiveScenarioId,
  scenarios,
  onOpenReport
}) {
  const [showResetMenu, setShowResetMenu] = useState(false);
  const currentScenario = scenarios.find(s => s.id === activeScenarioId) || scenarios[0];

  return (
    <header className="site-header">
      <div className="header-top">
        {/* Brand */}
        <div className="brand-wrapper" onClick={() => setActiveTab('overview')}>
          <div className="brand-icon">
            <TrendingUp size={22} strokeWidth={2.6} />
          </div>
          <div className="brand-text">
            <span className="brand-name">JB</span>
            <span className="brand-tagline">Retirement Planner</span>
          </div>
        </div>

        {/* Center Indicators */}
        <div className="header-center-info">
          <div className="plan-user-pill">
            <span>{planInputs.personal.userName}</span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span>Age {planInputs.personal.currentAge} → {planInputs.personal.retirementAge}</span>
          </div>

          <div 
            className="plan-status-badge"
            style={{
              backgroundColor: mcResult.successRate >= 85 ? 'var(--color-brand-emerald-light)' : 'var(--color-brand-amber-light)',
              color: mcResult.successRate >= 85 ? 'var(--color-brand-emerald-dark)' : 'var(--color-brand-amber)',
              borderColor: mcResult.successRate >= 85 ? 'rgba(21, 143, 96, 0.3)' : 'rgba(230, 162, 60, 0.3)'
            }}
          >
            <ShieldCheck size={16} />
            <span>{mcResult.successRate}% Success Score</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="header-actions">
          {/* Save Status & Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {lastSavedAt && (
              <span className="save-timestamp-badge" title="Timestamp of your saved default plan">
                {hasUnsavedChanges ? (
                  <>
                    <span className="unsaved-dot" />
                    <span>Unsaved edits</span>
                  </>
                ) : (
                  <span>Saved: {lastSavedAt}</span>
                )}
              </span>
            )}

            <button 
              className={`btn-save ${hasUnsavedChanges ? 'has-unsaved' : ''}`}
              onClick={onSavePlan}
              title="Save current edited values as new default plan"
            >
              {hasUnsavedChanges ? <Save size={15} /> : <Check size={15} />}
              <span>{hasUnsavedChanges ? 'Save Plan' : 'Saved'}</span>
            </button>
          </div>

          {/* Scenario Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Scenario:</span>
            <select 
              className="input-select" 
              style={{ padding: '6px 12px', fontSize: '0.82rem', width: 'auto', fontWeight: 600 }}
              value={activeScenarioId}
              onChange={(e) => setActiveScenarioId(e.target.value)}
            >
              {scenarios.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <button 
            className="btn-secondary btn-sm" 
            onClick={onOpenReport}
            title="Download / Print Plan Summary"
          >
            <FileText size={15} />
            <span>Plan Report</span>
          </button>

          {/* Reset with Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              className="btn-secondary btn-sm" 
              onClick={() => setShowResetMenu(!showResetMenu)}
              title="Reset plan options"
              style={{ display: 'flex', alignItems: 'center', gap: 4 }}
            >
              <RotateCcw size={13} />
              <span>Reset</span>
              <ChevronDown size={12} />
            </button>

            {showResetMenu && (
              <div 
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: 6,
                  background: 'white',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius-md)',
                  boxShadow: 'var(--shadow-lg)',
                  zIndex: 200,
                  minWidth: 200,
                  padding: 6,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4
                }}
              >
                <button
                  onClick={() => {
                    onReset();
                    setShowResetMenu(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 12px',
                    border: 'none',
                    background: 'none',
                    borderRadius: 'var(--border-radius-sm)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: 'var(--text-heading)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-app)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <RotateCcw size={13} color="var(--color-brand-emerald)" />
                  <span>Reset to Saved Defaults</span>
                </button>

                <button
                  onClick={() => {
                    onResetToOriginal();
                    setShowResetMenu(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 12px',
                    border: 'none',
                    background: 'none',
                    borderRadius: 'var(--border-radius-sm)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: 'var(--color-brand-danger)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-brand-danger-light)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <RotateCcw size={13} />
                  <span>Restore Sample Plan</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <nav className="header-nav">
        <button 
          className={`nav-tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <LayoutDashboard size={17} />
          <span>Overview</span>
        </button>

        <button 
          className={`nav-tab-btn ${activeTab === 'my-plan' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-plan')}
        >
          <Sliders size={17} />
          <span>My Plan (Inputs)</span>
        </button>

        <button 
          className={`nav-tab-btn ${activeTab === 'projections' ? 'active' : ''}`}
          onClick={() => setActiveTab('projections')}
        >
          <LineChart size={17} />
          <span>Projections & Cash Flow</span>
        </button>

        <button 
          className={`nav-tab-btn ${activeTab === 'monte-carlo' ? 'active' : ''}`}
          onClick={() => setActiveTab('monte-carlo')}
        >
          <Activity size={17} />
          <span>Monte Carlo Stress Test</span>
        </button>

        <button 
          className={`nav-tab-btn ${activeTab === 'roth-explorer' ? 'active' : ''}`}
          onClick={() => setActiveTab('roth-explorer')}
        >
          <Sparkles size={17} />
          <span>Roth Conversion Explorer</span>
        </button>

        <button 
          className={`nav-tab-btn ${activeTab === 'scenarios' ? 'active' : ''}`}
          onClick={() => setActiveTab('scenarios')}
        >
          <Layers size={17} />
          <span>What-If Scenarios</span>
        </button>

        <button 
          className={`nav-tab-btn ${activeTab === 'medicare' ? 'active' : ''}`}
          onClick={() => setActiveTab('medicare')}
        >
          <HeartPulse size={17} />
          <span>Medicare Guide</span>
        </button>

        <button 
          className={`nav-tab-btn ${activeTab === 'ai-coach' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-coach')}
        >
          <Bot size={17} />
          <span>JB AI Coach</span>
          <span className="nav-badge-pill" style={{ background: '#e0f2fe', color: '#0369a1' }}>AI</span>
        </button>
      </nav>
    </header>
  );
}
