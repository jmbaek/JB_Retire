import React, { useState } from 'react';
import { 
  Bar, 
  Line 
} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { 
  Download, 
  Eye, 
  Sliders, 
  FileSpreadsheet, 
  Layers, 
  ArrowDownUp 
} from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function ProjectionsView({ planInputs, simResult }) {
  const [filterMode, setFilterMode] = useState('all'); // 'all', 'working', 'retired'
  const [chartView, setChartView] = useState('assets'); // 'assets', 'cashflow'

  const { personal } = planInputs;
  const { projection } = simResult;

  const filteredData = projection.filter(row => {
    if (filterMode === 'working') return !row.isRetired;
    if (filterMode === 'retired') return row.isRetired;
    return true;
  });

  // Assets Chart Data (Stacked Line)
  const labels = projection.map(p => `Age ${p.age}`);
  
  const assetChartData = {
    labels,
    datasets: [
      {
        label: 'Tax-Deferred (401k/IRA)',
        data: projection.map(p => p.taxDeferred),
        borderColor: '#0d3f4a',
        backgroundColor: 'rgba(13, 63, 74, 0.65)',
        fill: true,
        pointRadius: 0,
      },
      {
        label: 'Tax-Free (Roth)',
        data: projection.map(p => p.taxFree),
        borderColor: '#158f60',
        backgroundColor: 'rgba(21, 143, 96, 0.65)',
        fill: true,
        pointRadius: 0,
      },
      {
        label: 'Taxable Brokerage',
        data: projection.map(p => p.taxable),
        borderColor: '#17748b',
        backgroundColor: 'rgba(23, 116, 139, 0.55)',
        fill: true,
        pointRadius: 0,
      },
      {
        label: 'Cash Buffer',
        data: projection.map(p => p.cash),
        borderColor: '#e6a23c',
        backgroundColor: 'rgba(230, 162, 60, 0.55)',
        fill: true,
        pointRadius: 0,
      },
      {
        label: 'Home Equity',
        data: projection.map(p => p.homeEquity),
        borderColor: '#8c8c80',
        backgroundColor: 'rgba(140, 140, 128, 0.35)',
        fill: true,
        pointRadius: 0,
      }
    ]
  };

  // Cash Flow Chart Data (Inflows vs Outflows)
  const cashflowChartData = {
    labels,
    datasets: [
      {
        label: 'Total Inflow (Income + RMDs)',
        data: projection.map(p => p.totalGrossIncome),
        backgroundColor: '#158f60',
      },
      {
        label: 'Total Outflows (Living + Medical + Taxes)',
        data: projection.map(p => p.totalOutflow),
        backgroundColor: '#fb5004',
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
          boxWidth: 12,
          padding: 12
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
        stacked: chartView === 'assets',
        grid: { color: '#ece8df' },
        ticks: {
          font: { family: 'Plus Jakarta Sans', size: 11 },
          callback: (v) => `$${(v / 1000000).toFixed(1)}M`
        }
      }
    }
  };

  // CSV Export handler
  const handleExportCSV = () => {
    const headers = [
      'Age', 'Year', 'Status', 'Earned Income', 'Social Security', 'Pension', 'RMDs',
      'Total Inflow', 'Must Spend', 'Like to Spend', 'Healthcare', 'Taxes', 'Total Outflow',
      'Tax Deferred', 'Tax Free', 'Taxable', 'Cash', 'Total Net Worth'
    ];

    const rows = projection.map(p => [
      p.age,
      p.calendarYear,
      p.isRetired ? 'Retired' : 'Working',
      p.earnedIncome,
      p.socialSecurity,
      p.pension,
      p.rmd,
      p.totalGrossIncome,
      p.mustSpend,
      p.likeToSpend,
      p.healthcare,
      p.taxes,
      p.totalOutflow,
      p.taxDeferred,
      p.taxFree,
      p.taxable,
      p.cash,
      p.totalNetWorth
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `JB_Plan_Projection_${new Date().getFullYear()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Visual Chart Card */}
      <div className="planner-card">
        <div className="planner-card-header">
          <div className="card-title-group">
            <h2 className="card-title">
              <Layers size={20} color="var(--color-brand-teal)" />
              <span>Financial Projections</span>
            </h2>
            <span className="card-subtitle">
              Detailed breakdown of asset accumulation and drawdown across retirement.
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* View Toggle */}
            <div style={{ display: 'flex', background: 'var(--bg-app)', padding: 4, borderRadius: 'var(--border-radius-pill)', border: '1px solid var(--border-color)' }}>
              <button 
                onClick={() => setChartView('assets')}
                style={{
                  border: 'none',
                  padding: '6px 14px',
                  borderRadius: 'var(--border-radius-pill)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  background: chartView === 'assets' ? 'var(--color-brand-teal-dark)' : 'none',
                  color: chartView === 'assets' ? 'white' : 'var(--text-secondary)'
                }}
              >
                Asset Breakdown (Stacked)
              </button>

              <button 
                onClick={() => setChartView('cashflow')}
                style={{
                  border: 'none',
                  padding: '6px 14px',
                  borderRadius: 'var(--border-radius-pill)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  background: chartView === 'cashflow' ? 'var(--color-brand-teal-dark)' : 'none',
                  color: chartView === 'cashflow' ? 'white' : 'var(--text-secondary)'
                }}
              >
                Inflows vs Outflows
              </button>
            </div>
          </div>
        </div>

        <div style={{ height: 380, position: 'relative' }}>
          {chartView === 'assets' ? (
            <Line data={assetChartData} options={chartOptions} />
          ) : (
            <Bar data={cashflowChartData} options={{ ...chartOptions, scales: { ...chartOptions.scales, y: { stacked: false, ticks: { callback: (v) => `$${(v / 1000).toFixed(0)}k` } } } }} />
          )}
        </div>
      </div>

      {/* Cash Flow Ledger Table */}
      <div className="planner-card">
        <div className="planner-card-header">
          <div className="card-title-group">
            <h3 className="card-title">
              <FileSpreadsheet size={19} color="var(--color-brand-emerald)" />
              <span>Year-by-Year Cash Flow & Asset Ledger</span>
            </h3>
            <span className="card-subtitle">
              Inspect annual numbers: incomes, Social Security, living costs, taxes, and portfolio balance.
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Filter buttons */}
            <div style={{ display: 'flex', gap: 6 }}>
              <button 
                className={`btn-secondary btn-sm ${filterMode === 'all' ? 'active' : ''}`}
                style={{ background: filterMode === 'all' ? 'var(--bg-app-alt)' : 'white', fontWeight: filterMode === 'all' ? 700 : 500 }}
                onClick={() => setFilterMode('all')}
              >
                All Years ({projection.length})
              </button>
              <button 
                className={`btn-secondary btn-sm ${filterMode === 'retired' ? 'active' : ''}`}
                style={{ background: filterMode === 'retired' ? 'var(--bg-app-alt)' : 'white', fontWeight: filterMode === 'retired' ? 700 : 500 }}
                onClick={() => setFilterMode('retired')}
              >
                Retirement Only
              </button>
            </div>

            <button className="btn-primary btn-sm" onClick={handleExportCSV}>
              <Download size={14} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        <div className="table-container" style={{ maxHeight: 520, overflowY: 'auto' }}>
          <table className="planner-table">
            <thead>
              <tr>
                <th style={{ minWidth: 90 }}>Age / Year</th>
                <th>Status</th>
                <th>Earned Inc.</th>
                <th>Soc. Security</th>
                <th>RMDs</th>
                <th>Total Inflow</th>
                <th>Living Exp.</th>
                <th>Healthcare</th>
                <th>Taxes</th>
                <th>Total Outflow</th>
                <th>401k/IRA</th>
                <th>Roth</th>
                <th>Taxable</th>
                <th>Liquid Total</th>
                <th>Net Worth</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row) => (
                <tr 
                  key={row.age}
                  className={row.isRetired ? 'retired-row' : ''}
                  style={row.age === personal.retirementAge ? { borderTop: '2px solid #fb5004' } : {}}
                >
                  <td style={{ fontWeight: 700 }}>
                    Age {row.age} <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>({row.calendarYear})</span>
                  </td>
                  <td>
                    {row.age === personal.retirementAge ? (
                      <span className="kpi-badge badge-orange">Retire</span>
                    ) : row.isRetired ? (
                      <span className="kpi-badge badge-green">Retired</span>
                    ) : (
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Working</span>
                    )}
                  </td>
                  <td>${row.earnedIncome.toLocaleString()}</td>
                  <td>${row.socialSecurity.toLocaleString()}</td>
                  <td>{row.rmd > 0 ? `$${row.rmd.toLocaleString()}` : '—'}</td>
                  <td style={{ fontWeight: 700, color: 'var(--color-brand-emerald)' }}>
                    ${row.totalGrossIncome.toLocaleString()}
                  </td>
                  <td>${row.totalLivingExpense.toLocaleString()}</td>
                  <td>${row.healthcare.toLocaleString()}</td>
                  <td style={{ color: '#cf2e2e' }}>${row.taxes.toLocaleString()}</td>
                  <td style={{ fontWeight: 700, color: '#cf2e2e' }}>
                    ${row.totalOutflow.toLocaleString()}
                  </td>
                  <td>${row.taxDeferred.toLocaleString()}</td>
                  <td>${row.taxFree.toLocaleString()}</td>
                  <td>${row.taxable.toLocaleString()}</td>
                  <td style={{ fontWeight: 700 }}>${row.liquidPortfolio.toLocaleString()}</td>
                  <td style={{ fontWeight: 800, color: 'var(--color-brand-teal-dark)' }}>
                    ${row.totalNetWorth.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
