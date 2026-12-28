import React from 'react';
import { 
  Sparkles, 
  TrendingDown, 
  ArrowRight, 
  CheckCircle, 
  Percent, 
  FileText, 
  Info,
  DollarSign
} from 'lucide-react';
import { simulatePlan } from '../engine/plannerEngine';

export default function RothExplorerView({ planInputs, onUpdatePlan }) {
  const { rothExplorer, personal, accounts } = planInputs;

  // Simulate without conversion
  const baselineInputs = JSON.parse(JSON.stringify(planInputs));
  baselineInputs.rothExplorer.enabled = false;
  const noConvSim = simulatePlan(baselineInputs);

  // Simulate with conversion enabled
  const withConvInputs = JSON.parse(JSON.stringify(planInputs));
  withConvInputs.rothExplorer.enabled = true;
  const withConvSim = simulatePlan(withConvInputs);

  const taxDiff = noConvSim.cumulativeLifetimeTaxes - withConvSim.cumulativeLifetimeTaxes;
  const estateDiff = withConvSim.finalNetWorth - noConvSim.finalNetWorth;

  // Bracket limits for visualization (MFJ)
  const bracket12Max = 94300;
  const bracket22Max = 201050;
  const currentIncomeGapYear = 35000; // estimated low gap-year base
  const plannedConversion = rothExplorer.annualConversionAmount;
  const totalTaxableInGap = currentIncomeGapYear + (rothExplorer.enabled ? plannedConversion : 0);

  const pct12Filled = Math.min(100, Math.round((totalTaxableInGap / bracket12Max) * 100));
  const fillBracket22 = totalTaxableInGap > bracket12Max;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Hero Banner */}
      <div className="planner-card" style={{ background: 'linear-gradient(135deg, #0d3f4a, #158f60)', color: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ maxWidth: 660 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 9999, background: 'rgba(255,255,255,0.18)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-brand-mint)', marginBottom: 12 }}>
              <Sparkles size={14} />
              <span>JB ROTH CONVERSION EXPLORER</span>
            </div>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: 8, letterSpacing: '-0.5px' }}>
              Tax Bracket Optimization & Roth Conversions
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#e8f7f0', lineHeight: 1.5 }}>
              Between retirement (age {personal.retirementAge}) and Required Minimum Distributions (age 73), you enter a low-income "tax valley." Intentionally converting tax-deferred funds into a Roth account in lower brackets locks in low rates and avoids punitive taxes later.
            </p>
          </div>

          {/* Tax Savings Metric Card */}
          <div style={{ background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(8px)', padding: '20px 24px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.25)', textAlign: 'right' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-brand-mint)', letterSpacing: 0.8 }}>
              Projected Lifetime Tax Savings
            </div>
            <div style={{ fontSize: '2.8rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.1, margin: '4px 0' }}>
              ${taxDiff > 0 ? (taxDiff).toLocaleString() : '0'}
            </div>
            <div style={{ fontSize: '0.82rem', color: '#e8f7f0' }}>
              Estate boost: +${Math.max(0, estateDiff).toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Conversion Controls & Strategy Box */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
        {/* Controls Card */}
        <div className="planner-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <h3 className="card-title">Strategy Configuration</h3>
              <span className="card-subtitle">Set your annual conversion window and target conversion amount.</span>
            </div>

            {/* Enable/Disable Switch */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: '0.86rem', fontWeight: 700 }}>
                {rothExplorer.enabled ? 'Strategy Active' : 'Strategy Off'}
              </span>
              <button 
                onClick={() => onUpdatePlan('rothExplorer', 'enabled', !rothExplorer.enabled)}
                style={{
                  width: 52,
                  height: 28,
                  borderRadius: 9999,
                  background: rothExplorer.enabled ? 'var(--color-brand-emerald)' : '#cfcbbe',
                  border: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'background 0.2s ease'
                }}
              >
                <div style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: 'white',
                  position: 'absolute',
                  top: 3,
                  left: rothExplorer.enabled ? 27 : 3,
                  transition: 'left 0.2s ease',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
                }} />
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Annual Conversion Slider */}
            <div>
              <div className="form-field-header">
                <label className="form-label">Annual Conversion Amount ($/year)</label>
                <span className="form-value-display">${rothExplorer.annualConversionAmount.toLocaleString()}</span>
              </div>
              <input 
                type="range"
                min="5000"
                max="120000"
                step="2500"
                className="input-range"
                value={rothExplorer.annualConversionAmount}
                disabled={!rothExplorer.enabled}
                onChange={(e) => onUpdatePlan('rothExplorer', 'annualConversionAmount', parseInt(e.target.value))}
              />
              <span className="form-hint">Tip: Fill up to the top of the 12% or 22% bracket without crossing into 24%.</span>
            </div>

            {/* Window Ages */}
            <div className="form-grid-2col">
              <div>
                <div className="form-field-header">
                  <label className="form-label">Start Conversion Age</label>
                  <span className="form-value-display">Age {rothExplorer.startAge}</span>
                </div>
                <input 
                  type="range"
                  min={personal.currentAge}
                  max="72"
                  className="input-range"
                  value={rothExplorer.startAge}
                  disabled={!rothExplorer.enabled}
                  onChange={(e) => onUpdatePlan('rothExplorer', 'startAge', parseInt(e.target.value))}
                />
              </div>

              <div>
                <div className="form-field-header">
                  <label className="form-label">End Conversion Age</label>
                  <span className="form-value-display">Age {rothExplorer.endAge}</span>
                </div>
                <input 
                  type="range"
                  min={rothExplorer.startAge}
                  max="75"
                  className="input-range"
                  value={rothExplorer.endAge}
                  disabled={!rothExplorer.enabled}
                  onChange={(e) => onUpdatePlan('rothExplorer', 'endAge', parseInt(e.target.value))}
                />
                <span className="form-hint">RMDs mandatory starting age 73+. Conversions typically cease before RMDs.</span>
              </div>
            </div>

            {/* Tax Bracket Filling Visualizer */}
            <div style={{ marginTop: 10, padding: 16, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                  Federal Tax Bracket Utilization (Age {rothExplorer.startAge})
                </span>
                <span className="kpi-badge badge-teal">
                  Est. Taxable Income: ${totalTaxableInGap.toLocaleString()}
                </span>
              </div>

              {/* Multi-segment Bracket bar */}
              <div className="roth-bracket-bar">
                <div style={{ width: '25%', background: '#158f60' }} className="bracket-segment">
                  10% Bracket ($23k)
                </div>
                <div style={{ width: '45%', background: '#17748b' }} className="bracket-segment">
                  12% Bracket ($94.3k)
                </div>
                <div style={{ width: '30%', background: '#e6a23c' }} className="bracket-segment">
                  22% Bracket ($201k)
                </div>
              </div>

              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                {totalTaxableInGap <= bracket12Max ? (
                  <span style={{ color: '#158f60', fontWeight: 600 }}>
                    ✓ Excellent: Entire conversion is taxed at low 10%–12% ordinary brackets!
                  </span>
                ) : (
                  <span style={{ color: '#e6a23c', fontWeight: 600 }}>
                    Notice: Portions of this conversion spill into the 22% bracket.
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Side-by-Side Comparison Card */}
        <div className="planner-card">
          <h3 className="card-title" style={{ marginBottom: 16 }}>
            Lifetime Impact Comparison
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Without Conversion */}
            <div style={{ padding: 14, borderRadius: 'var(--border-radius-md)', background: '#fdf2f2', border: '1px solid #f8d7da' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: '#cf2e2e', marginBottom: 4 }}>
                Without Roth Conversions
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: '0.84rem' }}>Cumulative Lifetime Taxes:</span>
                <span style={{ fontWeight: 800, color: '#cf2e2e' }}>${noConvSim.cumulativeLifetimeTaxes.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.84rem' }}>Final Estate at Longevity:</span>
                <span style={{ fontWeight: 800 }}>${(noConvSim.finalNetWorth / 1000000).toFixed(2)}M</span>
              </div>
            </div>

            {/* With Conversion */}
            <div style={{ padding: 14, borderRadius: 'var(--border-radius-md)', background: '#e8f7f0', border: '1px solid #a4e8ce' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: '#0d6e49', marginBottom: 4 }}>
                With Recommended Conversion
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: '0.84rem' }}>Cumulative Lifetime Taxes:</span>
                <span style={{ fontWeight: 800, color: '#0d6e49' }}>${withConvSim.cumulativeLifetimeTaxes.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.84rem' }}>Final Estate at Longevity:</span>
                <span style={{ fontWeight: 800 }}>${(withConvSim.finalNetWorth / 1000000).toFixed(2)}M</span>
              </div>
            </div>

            {/* Delta Summary */}
            <div style={{ padding: 16, borderRadius: 'var(--border-radius-md)', background: 'var(--bg-app)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                Net Wealth Improvement
              </div>
              <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-brand-emerald)', margin: '4px 0' }}>
                +${Math.max(0, estateDiff).toLocaleString()}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                More dollars passed to heirs or enjoyed in retirement
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
