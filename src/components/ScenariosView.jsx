import React from 'react';
import { 
  Layers, 
  Check, 
  ArrowRight, 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck, 
  DollarSign, 
  FileCheck2,
  Sparkles
} from 'lucide-react';
import { simulatePlan, runMonteCarlo } from '../engine/plannerEngine';

export default function ScenariosView({ 
  planInputs, 
  scenarios, 
  activeScenarioId, 
  setActiveScenarioId,
  onApplyScenario 
}) {
  // Compute simulations for each scenario
  const scenarioResults = scenarios.map(sc => {
    const sim = simulatePlan(planInputs, sc.modifier);
    const mc = runMonteCarlo({ ...planInputs, ...sc.modifier }, 300); // 300 trials for fast scenario comparison
    return {
      scenario: sc,
      sim,
      mc,
    };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div className="planner-card">
        <div className="planner-card-header">
          <div className="card-title-group">
            <h2 className="card-title">
              <Layers size={20} color="var(--color-brand-teal)" />
              <span>What-If Scenarios & Alternative Futures</span>
            </h2>
            <span className="card-subtitle">
              Compare potential life decisions side-by-side. See how changing your retirement date, relocating, or experiencing an economic shock alters your bottom line.
            </span>
          </div>
        </div>

        {/* Scenarios Cards Grid */}
        <div className="scenarios-grid">
          {scenarioResults.map(({ scenario, sim, mc }) => {
            const isActive = scenario.id === activeScenarioId;

            return (
              <div 
                key={scenario.id} 
                className={`scenario-card ${isActive ? 'active' : ''}`}
                onClick={() => setActiveScenarioId(scenario.id)}
              >
                {isActive && (
                  <span className="scenario-active-tag">
                    Active
                  </span>
                )}

                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: 6, paddingRight: isActive ? 50 : 0 }}>
                  {scenario.name}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 16, minHeight: 38 }}>
                  {scenario.description}
                </p>

                {/* Key KPIs for Scenario */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                  <div style={{ padding: 10, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-sm)' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                      Success Score
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: mc.successRate >= 85 ? 'var(--color-brand-emerald)' : 'var(--color-brand-amber)' }}>
                      {mc.successRate}%
                    </div>
                  </div>

                  <div style={{ padding: 10, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-sm)' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                      Net Worth @ 85
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-heading)' }}>
                      ${(sim.netWorthAt85 / 1000000).toFixed(2)}M
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid var(--border-color-subtle)' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Funded: <strong>Age {sim.fundedUntilAge}+</strong>
                  </span>
                  <button 
                    className={`btn-sm ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ fontSize: '0.78rem', padding: '4px 10px' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveScenarioId(scenario.id);
                    }}
                  >
                    {isActive ? 'Current' : 'Select'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Side-by-Side Comparison Matrix Table */}
      <div className="planner-card">
        <div className="planner-card-header">
          <div className="card-title-group">
            <h3 className="card-title">Side-by-Side Comparative Matrix</h3>
            <span className="card-subtitle">Detailed metric evaluation across all modeled futures.</span>
          </div>
        </div>

        <div className="table-container">
          <table className="planner-table">
            <thead>
              <tr>
                <th style={{ textAlign: 'left', minWidth: 200 }}>Metric</th>
                {scenarioResults.map(({ scenario }) => (
                  <th key={scenario.id} style={{ minWidth: 140, textAlign: 'center' }}>
                    {scenario.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ textAlign: 'left', fontWeight: 700 }}>Probability of Success</td>
                {scenarioResults.map(({ scenario, mc }) => (
                  <td key={scenario.id} style={{ textAlign: 'center', fontWeight: 800, color: mc.successRate >= 85 ? 'var(--color-brand-emerald)' : 'var(--color-brand-amber)' }}>
                    {mc.successRate}%
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ textAlign: 'left', fontWeight: 700 }}>Net Worth at Retirement</td>
                {scenarioResults.map(({ scenario, sim }) => (
                  <td key={scenario.id} style={{ textAlign: 'center', fontWeight: 700 }}>
                    ${(sim.netWorthAtRetirement / 1000000).toFixed(2)}M
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ textAlign: 'left', fontWeight: 700 }}>Net Worth at Age 85</td>
                {scenarioResults.map(({ scenario, sim }) => (
                  <td key={scenario.id} style={{ textAlign: 'center', fontWeight: 700 }}>
                    ${(sim.netWorthAt85 / 1000000).toFixed(2)}M
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ textAlign: 'left', fontWeight: 700 }}>Lifetime Taxes</td>
                {scenarioResults.map(({ scenario, sim }) => (
                  <td key={scenario.id} style={{ textAlign: 'center', color: '#cf2e2e' }}>
                    ${(sim.cumulativeLifetimeTaxes / 1000).toFixed(0)}k
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ textAlign: 'left', fontWeight: 700 }}>Funded Through Age</td>
                {scenarioResults.map(({ scenario, sim }) => (
                  <td key={scenario.id} style={{ textAlign: 'center' }}>
                    <span className={`kpi-badge ${sim.isFullyFunded ? 'badge-green' : 'badge-orange'}`}>
                      Age {sim.fundedUntilAge}+
                    </span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
