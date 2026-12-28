import React, { useState } from 'react';
import { 
  Line 
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { 
  Activity, 
  ShieldAlert, 
  ShieldCheck, 
  TrendingDown, 
  TrendingUp, 
  RefreshCw, 
  HelpCircle,
  Zap,
  Sliders
} from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function MonteCarloView({ 
  planInputs, 
  mcResult, 
  onRunSimulation,
  onUpdatePlan 
}) {
  const [isSimulating, setIsSimulating] = useState(false);
  const { personal, assumptions } = planInputs;

  const handleReRun = () => {
    setIsSimulating(true);
    setTimeout(() => {
      onRunSimulation();
      setIsSimulating(false);
    }, 450);
  };

  // Percentile bands chart data
  const { percentiles, successRate, trialsCount, grade } = mcResult;
  const labels = percentiles.map(p => `Age ${p.age}`);

  const chartData = {
    labels,
    datasets: [
      {
        label: '90th Percentile (Optimistic Market)',
        data: percentiles.map(p => p.p90),
        borderColor: '#158f60',
        backgroundColor: 'rgba(21, 143, 96, 0.05)',
        borderDash: [5, 5],
        borderWidth: 1.5,
        pointRadius: 0,
        fill: false,
      },
      {
        label: '75th Percentile',
        data: percentiles.map(p => p.p75),
        borderColor: '#34d399',
        borderWidth: 1,
        pointRadius: 0,
        fill: false,
      },
      {
        label: '50th Percentile (Median Expected)',
        data: percentiles.map(p => p.p50),
        borderColor: '#0d3f4a',
        backgroundColor: 'rgba(13, 63, 74, 0.15)',
        borderWidth: 3,
        pointRadius: 0,
        fill: false,
      },
      {
        label: '25th Percentile',
        data: percentiles.map(p => p.p25),
        borderColor: '#f59e0b',
        borderWidth: 1,
        pointRadius: 0,
        fill: false,
      },
      {
        label: '10th Percentile (Severe Bear Market)',
        data: percentiles.map(p => p.p10),
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 2,
        pointRadius: 0,
        fill: false,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          font: { family: 'Plus Jakarta Sans', weight: '600', size: 11 },
          boxWidth: 14,
          padding: 10
        }
      },
      tooltip: {
        backgroundColor: '#0a2f38',
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: $${ctx.raw.toLocaleString()}`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: 'Plus Jakarta Sans', size: 11 }, maxTicksLimit: 12 }
      },
      y: {
        grid: { color: '#ece8df' },
        ticks: {
          font: { family: 'Plus Jakarta Sans', size: 11 },
          callback: (v) => `$${(v / 1000000).toFixed(1)}M`
        }
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Monte Carlo Hero Header */}
      <div className="planner-card" style={{ background: 'linear-gradient(135deg, #0a2f38, #104753)', color: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ maxWidth: 640 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 9999, background: 'rgba(255,255,255,0.15)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-brand-mint)', marginBottom: 12 }}>
              <Activity size={14} />
              <span>JB RETIREMENT SIMULATOR</span>
            </div>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: 8, letterSpacing: '-0.5px' }}>
              Monte Carlo Stress Testing
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#cad8db', lineHeight: 1.5 }}>
              Deterministic models assume constant linear returns every year. In reality, markets experience severe downturns, inflation spikes, and sequence-of-returns risk. We stress-tested your plan against <strong>{trialsCount} randomized economic paths</strong>.
            </p>
          </div>

          {/* Probability Gauge Box */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, background: 'rgba(0,0,0,0.25)', padding: '20px 28px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3.6rem', fontWeight: 900, color: successRate >= 85 ? '#a4e8ce' : '#fcd34d', lineHeight: 1 }}>
                {successRate}%
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#e4e0d7', textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 4 }}>
                Probability of Success
              </div>
            </div>

            <div style={{ height: 60, width: 1, background: 'rgba(255,255,255,0.2)' }}></div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span className="kpi-badge badge-green" style={{ width: 'fit-content' }}>
                Grade: {grade}
              </span>
              <button 
                className="btn-primary btn-sm" 
                style={{ background: 'var(--color-brand-orange)' }}
                onClick={handleReRun}
                disabled={isSimulating}
              >
                <RefreshCw size={13} className={isSimulating ? 'spin-anim' : ''} />
                <span>{isSimulating ? 'Simulating...' : 'Re-Run 1k Trials'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Percentiles Chart */}
      <div className="planner-card">
        <div className="planner-card-header">
          <div className="card-title-group">
            <h3 className="card-title">
              <TrendingUp size={20} color="var(--color-brand-teal)" />
              <span>Percentile Trajectories Over Time</span>
            </h3>
            <span className="card-subtitle">
              The red line (10th percentile) represents a brutal historical bear market like 2000–2002 or 2008. If the 10th percentile stays above $0, your plan is extraordinarily safe.
            </span>
          </div>
        </div>

        <div style={{ height: 380, position: 'relative' }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Sequence Risk & Actionable Knobs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Risk Analysis Card */}
        <div className="planner-card">
          <h3 className="card-title" style={{ marginBottom: 14 }}>
            <ShieldAlert size={18} color="#ef4444" />
            <span>Understanding Your Key Risks</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ padding: 14, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-heading)', marginBottom: 4 }}>
                1. Sequence of Returns Risk
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Experiencing negative returns during the first 5 years of retirement (ages {personal.retirementAge}–{personal.retirementAge + 5}) is the single biggest cause of portfolio depletion, as withdrawals lock in losses.
              </div>
            </div>

            <div style={{ padding: 14, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-heading)', marginBottom: 4 }}>
                2. Longevity Risk (Outliving Projections)
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Your model assumes longevity to age {personal.longevityAge}. At current spending rates, median assets continue growing, offering protection if one partner lives to 98+.
              </div>
            </div>

            <div style={{ padding: 14, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-heading)', marginBottom: 4 }}>
                3. Inflation Compounding
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Medical expenses are indexed at {(assumptions.healthcareInflationRate * 100).toFixed(1)}%/year. Social Security provides a vital partial hedge with annual COLA adjustments.
              </div>
            </div>
          </div>
        </div>

        {/* Real-Time Stress Levers */}
        <div className="planner-card">
          <h3 className="card-title" style={{ marginBottom: 14 }}>
            <Sliders size={18} color="var(--color-brand-emerald)" />
            <span>Sensitivity Controls</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div className="form-field-header">
                <label className="form-label">Portfolio Volatility (Std Dev)</label>
                <span className="form-value-display">{(assumptions.investmentVolatility * 100).toFixed(1)}%</span>
              </div>
              <input 
                type="range"
                min="0.08"
                max="0.22"
                step="0.01"
                className="input-range"
                value={assumptions.investmentVolatility}
                onChange={(e) => onUpdatePlan('assumptions', 'investmentVolatility', parseFloat(e.target.value))}
              />
              <span className="form-hint">Higher volatility expands the spread between 10th and 90th percentiles.</span>
            </div>

            <div>
              <div className="form-field-header">
                <label className="form-label">Expected Portfolio Return</label>
                <span className="form-value-display">{(assumptions.investmentReturnGeneral * 100).toFixed(1)}%</span>
              </div>
              <input 
                type="range"
                min="0.04"
                max="0.09"
                step="0.002"
                className="input-range"
                value={assumptions.investmentReturnGeneral}
                onChange={(e) => onUpdatePlan('assumptions', 'investmentReturnGeneral', parseFloat(e.target.value))}
              />
            </div>

            <div style={{ paddingTop: 14, borderTop: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: 8 }}>
                Quick Stress Presets
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button 
                  className="btn-secondary btn-sm"
                  onClick={() => {
                    onUpdatePlan('assumptions', 'investmentReturnGeneral', 0.05);
                    onUpdatePlan('assumptions', 'investmentVolatility', 0.16);
                  }}
                >
                  Conservative / Bearish
                </button>
                <button 
                  className="btn-secondary btn-sm"
                  onClick={() => {
                    onUpdatePlan('assumptions', 'investmentReturnGeneral', 0.068);
                    onUpdatePlan('assumptions', 'investmentVolatility', 0.125);
                  }}
                >
                  Historical Balanced
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
