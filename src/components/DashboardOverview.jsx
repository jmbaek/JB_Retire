import React from 'react';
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
  ShieldCheck, 
  TrendingUp, 
  DollarSign, 
  FileCheck2, 
  ArrowUpRight, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  ChevronRight,
  Clock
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

export default function DashboardOverview({ 
  planInputs, 
  simResult, 
  mcResult, 
  insights, 
  setActiveTab,
  onUpdatePlan
}) {
  const { personal, income } = planInputs;
  const { projection, netWorthAtRetirement, finalNetWorth, cumulativeLifetimeTaxes, isFullyFunded, fundedUntilAge } = simResult;

  // Prepare chart data
  const chartLabels = projection.map(p => `Age ${p.age}`);
  const netWorthData = projection.map(p => p.totalNetWorth);
  const liquidData = projection.map(p => p.liquidPortfolio);

  const chartData = {
    labels: chartLabels,
    datasets: [
      {
        label: 'Total Net Worth',
        data: netWorthData,
        borderColor: '#0d3f4a',
        backgroundColor: 'rgba(13, 63, 74, 0.08)',
        fill: true,
        tension: 0.35,
        pointRadius: (ctx) => {
          const idx = ctx.dataIndex;
          if (projection[idx] && projection[idx].age === personal.retirementAge) return 7;
          return 0;
        },
        pointBackgroundColor: '#fb5004',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
      },
      {
        label: 'Liquid Investments (Excl. Home)',
        data: liquidData,
        borderColor: '#158f60',
        backgroundColor: 'rgba(21, 143, 96, 0.08)',
        fill: true,
        tension: 0.35,
        pointRadius: 0,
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
          font: { family: 'Plus Jakarta Sans', weight: '600', size: 12 },
          boxWidth: 14,
          padding: 18
        }
      },
      tooltip: {
        backgroundColor: '#0a2f38',
        titleFont: { family: 'Plus Jakarta Sans', weight: '700', size: 13 },
        bodyFont: { family: 'Plus Jakarta Sans', size: 12 },
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (context) => `${context.dataset.label}: $${context.raw.toLocaleString()}`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          font: { family: 'Plus Jakarta Sans', size: 11 },
          color: '#5e5e54',
          maxTicksLimit: 10
        }
      },
      y: {
        grid: { color: '#ece8df' },
        ticks: {
          font: { family: 'Plus Jakarta Sans', size: 11 },
          color: '#5e5e54',
          callback: (value) => `$${(value / 1000000).toFixed(1)}M`
        }
      }
    }
  };

  return (
    <div className="dashboard-content">
      {/* Editorial Hero Banner */}
      <section className="editorial-banner">
        <div className="editorial-content">
          <div className="editorial-badge">
            <Sparkles size={14} />
            <span>Digital Plan Scorecard</span>
          </div>
          <h1 className="editorial-title">
            {isFullyFunded 
              ? `Your Plan is Fully Funded Through Age ${personal.longevityAge}+`
              : `Caution: Assets Deplete at Age ${fundedUntilAge}`}
          </h1>
          <p className="editorial-subtitle">
            Based on your savings rate, planned retirement at age <strong>{personal.retirementAge}</strong>, and an estimated Social Security claim at <strong>{income.socialSecurityClaimAge}</strong>, your roadmap demonstrates high resilience against longevity risk.
          </p>
          <div className="editorial-actions">
            <button className="btn-primary" onClick={() => setActiveTab('monte-carlo')}>
              <ShieldCheck size={16} />
              <span>Explore Monte Carlo Stress Test</span>
            </button>
            <button 
              className="btn-secondary" 
              style={{ color: 'white', borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.1)' }}
              onClick={() => setActiveTab('my-plan')}
            >
              <span>Fine-tune Inputs</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="editorial-stats-badge">
          <span className="editorial-stat-huge">{mcResult.successRate}%</span>
          <span className="editorial-stat-caption">Plan Health Probability</span>
          <span style={{ fontSize: '0.78rem', color: '#a4e8ce', marginTop: 4 }}>
            1,000 Market Iterations
          </span>
        </div>
      </section>

      {/* 4 Hero KPI Cards */}
      <section className="kpi-grid">
        {/* Card 1: Success Rate */}
        <div className="kpi-card success">
          <div className="kpi-header">
            <span className="kpi-label">Monte Carlo Score</span>
            <div className="kpi-icon-wrap" style={{ color: '#158f60', background: '#e8f7f0' }}>
              <ShieldCheck size={18} />
            </div>
          </div>
          <div className="kpi-value">{mcResult.successRate}%</div>
          <div className="kpi-meta">
            <span className="kpi-badge badge-green">{mcResult.grade}</span>
            <span>Probability of not outliving money</span>
          </div>
        </div>

        {/* Card 2: Net Worth at Retirement */}
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Net Worth at Ret. ({personal.retirementAge})</span>
            <div className="kpi-icon-wrap">
              <TrendingUp size={18} />
            </div>
          </div>
          <div className="kpi-value">${(netWorthAtRetirement / 1000000).toFixed(2)}M</div>
          <div className="kpi-meta">
            <span>Liquid: ${(simResult.liquidAtRetirement / 1000000).toFixed(2)}M</span>
          </div>
        </div>

        {/* Card 3: Final Estate Value */}
        <div className="kpi-card amber">
          <div className="kpi-header">
            <span className="kpi-label">Estimated Final Estate</span>
            <div className="kpi-icon-wrap" style={{ color: '#e6a23c', background: '#fef7ed' }}>
              <DollarSign size={18} />
            </div>
          </div>
          <div className="kpi-value">${(finalNetWorth / 1000000).toFixed(2)}M</div>
          <div className="kpi-meta">
            <span>At Age {personal.longevityAge}</span>
          </div>
        </div>

        {/* Card 4: Lifetime Taxes */}
        <div className="kpi-card orange">
          <div className="kpi-header">
            <span className="kpi-label">Lifetime Tax Burden</span>
            <div className="kpi-icon-wrap" style={{ color: '#fb5004', background: '#fff2ed' }}>
              <FileCheck2 size={18} />
            </div>
          </div>
          <div className="kpi-value">${(cumulativeLifetimeTaxes / 1000).toLocaleString(undefined, { maximumFractionDigits: 0 })}k</div>
          <div className="kpi-meta">
            <button 
              onClick={() => setActiveTab('roth-explorer')}
              style={{ background: 'none', border: 'none', color: '#fb5004', fontWeight: 700, cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
            >
              Optimize with Roth
            </button>
          </div>
        </div>
      </section>

      {/* Main Chart Card */}
      <div className="planner-card" style={{ marginBottom: 28 }}>
        <div className="planner-card-header">
          <div className="card-title-group">
            <h2 className="card-title">
              <TrendingUp size={20} color="var(--color-brand-teal)" />
              <span>Projected Net Worth Trajectory</span>
            </h2>
            <span className="card-subtitle">
              Interactive projection across all years. Dot marks targeted retirement at age {personal.retirementAge}.
            </span>
          </div>

          {/* Quick Slider for Retirement Age */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'var(--bg-app)', padding: '6px 16px', borderRadius: 'var(--border-radius-pill)', border: '1px solid var(--border-color)' }}>
            <Clock size={16} color="var(--color-brand-teal)" />
            <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>Retire at:</span>
            <input 
              type="range" 
              min="55" 
              max="72" 
              value={personal.retirementAge}
              onChange={(e) => onUpdatePlan('personal', 'retirementAge', parseInt(e.target.value))}
              style={{ width: 90 }}
              className="input-range"
            />
            <span style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--color-brand-emerald)' }}>
              Age {personal.retirementAge}
            </span>
          </div>
        </div>

        <div style={{ height: 340, position: 'relative' }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Two Column Section: Digital Coach Nudges + Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
        {/* Digital Coach Highlights */}
        <div className="planner-card">
          <div className="planner-card-header" style={{ marginBottom: 14 }}>
            <div className="card-title-group">
              <h3 className="card-title">
                <Sparkles size={18} color="var(--color-brand-emerald)" />
                <span>JB Digital Coach Insights</span>
              </h3>
              <span className="card-subtitle">Personalized observations generated directly from your plan data.</span>
            </div>
            <button className="btn-secondary btn-sm" onClick={() => setActiveTab('ai-coach')}>
              <span>Chat with AI</span>
              <ChevronRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {insights.slice(0, 3).map((insight, idx) => (
              <div 
                key={idx} 
                className={`coach-insight-card ${insight.type}`}
                style={{ padding: '14px 16px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span className="coach-card-category">{insight.category}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-brand-emerald)' }}>
                    {insight.type === 'opportunity' ? 'OPPORTUNITY' : insight.type === 'warning' ? 'ALERT' : 'OPTIMIZATION'}
                  </span>
                </div>
                <h4 className="coach-card-title">{insight.title}</h4>
                <p className="coach-card-desc">{insight.message}</p>
                <div style={{ marginTop: 8, display: 'flex', justifyContent: 'flex-end' }}>
                  <button 
                    className="btn-secondary btn-sm" 
                    style={{ fontSize: '0.78rem', padding: '4px 10px' }}
                    onClick={() => {
                      if (insight.category === 'Tax Optimization') setActiveTab('roth-explorer');
                      else if (insight.category === 'Guaranteed Income') setActiveTab('my-plan');
                      else setActiveTab('scenarios');
                    }}
                  >
                    <span>{insight.action}</span>
                    <ArrowUpRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Plan Health Checklist */}
        <div className="planner-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 className="card-title" style={{ fontSize: '1.1rem', marginBottom: 6 }}>
              <CheckCircle2 size={18} color="var(--color-brand-emerald)" />
              <span>Plan Checklist</span>
            </h3>
            <span className="card-subtitle" style={{ display: 'block', marginBottom: 18 }}>
              Key milestones completed in your model:
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.86rem' }}>
                <CheckCircle2 size={16} color="#158f60" />
                <span>RMD longevity divisor applied (age 73+)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.86rem' }}>
                <CheckCircle2 size={16} color="#158f60" />
                <span>Social Security actuarial penalty/credit factored</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.86rem' }}>
                <CheckCircle2 size={16} color="#158f60" />
                <span>Differential healthcare inflation (4.5%/yr)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.86rem' }}>
                <CheckCircle2 size={16} color="#158f60" />
                <span>Go-Go retirement spending surge modeled</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.86rem' }}>
                <CheckCircle2 size={16} color="#158f60" />
                <span>1,000-run Monte Carlo sequence risk test</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 24, padding: 14, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: 4 }}>
              Next Recommended Action:
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
              Test how a 2-year market downturn at retirement impacts your success probability.
            </div>
            <button className="btn-primary btn-sm" style={{ width: '100%' }} onClick={() => setActiveTab('scenarios')}>
              View Stress Scenarios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
