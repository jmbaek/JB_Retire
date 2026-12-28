import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ShieldCheck, 
  Calendar, 
  TrendingUp, 
  FileCheck 
} from 'lucide-react';

export default function ReportModal({ planInputs, simResult, mcResult, onClose }) {
  const { personal, accounts, income, expenses } = planInputs;
  const { netWorthAtRetirement, finalNetWorth, cumulativeLifetimeTaxes } = simResult;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--color-brand-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <FileCheck size={16} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-heading)' }}>
                JB Comprehensive Retirement Plan Report
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Generated on {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* Executive Summary */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', marginBottom: 24, border: '1px solid var(--border-color)' }}>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-heading)' }}>
                {personal.userName}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Current Age: <strong>{personal.currentAge}</strong> | Target Retirement: <strong>{personal.retirementAge}</strong> | Longevity Horizon: <strong>{personal.longevityAge}</strong>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--color-brand-emerald)' }}>
                {mcResult.successRate}%
              </div>
              <span className="kpi-badge badge-green">
                Monte Carlo Score: {mcResult.grade}
              </span>
            </div>
          </div>

          {/* Key Scorecard Figures */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
            <div style={{ padding: 14, border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-md)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Net Worth @ Retirement (Age {personal.retirementAge})
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-heading)', marginTop: 4 }}>
                ${(netWorthAtRetirement / 1000000).toFixed(2)}M
              </div>
            </div>

            <div style={{ padding: 14, border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-md)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Estimated Final Estate (Age {personal.longevityAge})
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-heading)', marginTop: 4 }}>
                ${(finalNetWorth / 1000000).toFixed(2)}M
              </div>
            </div>

            <div style={{ padding: 14, border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-md)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Lifetime Taxes Paid
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#cf2e2e', marginTop: 4 }}>
                ${(cumulativeLifetimeTaxes / 1000).toFixed(0)}k
              </div>
            </div>
          </div>

          {/* Key Timeline Milestones */}
          <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 12 }}>
            Key Plan Milestones
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: '#faf9f6', borderRadius: 'var(--border-radius-sm)', fontSize: '0.86rem' }}>
              <span><strong>Age {personal.retirementAge}</strong> — Planned Retirement Transition</span>
              <span style={{ color: 'var(--color-brand-emerald)', fontWeight: 700 }}>Active living phase begins</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: '#faf9f6', borderRadius: 'var(--border-radius-sm)', fontSize: '0.86rem' }}>
              <span><strong>Age 65</strong> — Medicare Transition</span>
              <span style={{ color: 'var(--text-secondary)' }}>Pre-Medicare insurance terminates; Part B & D begins</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: '#faf9f6', borderRadius: 'var(--border-radius-sm)', fontSize: '0.86rem' }}>
              <span><strong>Age {income.socialSecurityClaimAge}</strong> — Social Security Commencement</span>
              <span style={{ color: 'var(--text-heading)', fontWeight: 700 }}>Est. ${Math.round(income.socialSecurityBenefitAt67 * 1.0).toLocaleString()}/year</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', background: '#faf9f6', borderRadius: 'var(--border-radius-sm)', fontSize: '0.86rem' }}>
              <span><strong>Age 73</strong> — Mandatory IRS Required Minimum Distributions</span>
              <span style={{ color: '#cf2e2e' }}>Taxable distributions begin from Traditional 401k/IRA</span>
            </div>
          </div>

          {/* Current Asset Holdings */}
          <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 12 }}>
            Current Asset Allocation
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, borderBottom: '1px solid var(--border-color-subtle)' }}>
              <span>Tax-Deferred (401k/IRA):</span>
              <strong>${accounts.taxDeferred.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, borderBottom: '1px solid var(--border-color-subtle)' }}>
              <span>Tax-Free (Roth accounts):</span>
              <strong>${accounts.taxFree.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, borderBottom: '1px solid var(--border-color-subtle)' }}>
              <span>Taxable Brokerage:</span>
              <strong>${accounts.taxable.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, borderBottom: '1px solid var(--border-color-subtle)' }}>
              <span>Cash / Emergency Reserve:</span>
              <strong>${accounts.cash.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, borderBottom: '1px solid var(--border-color-subtle)' }}>
              <span>Primary Residence:</span>
              <strong>${(accounts.realEstatePrimary || 0).toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, borderBottom: '1px solid var(--border-color-subtle)' }}>
              <span>Primary Mortgage Debt:</span>
              <strong style={{ color: '#cf2e2e' }}>-${(accounts.mortgageBalance || 0).toLocaleString()}</strong>
            </div>
            {accounts.hasSecondaryProperty && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, borderBottom: '1px solid var(--border-color-subtle)' }}>
                  <span>{accounts.secondaryPropertyType || 'Secondary Property'}:</span>
                  <strong>${(accounts.realEstateSecondary || 0).toLocaleString()}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: 8, borderBottom: '1px solid var(--border-color-subtle)' }}>
                  <span>Secondary Mortgage Debt:</span>
                  <strong style={{ color: '#cf2e2e' }}>-${(accounts.mortgageSecondaryBalance || 0).toLocaleString()}</strong>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn-primary" onClick={handlePrint}>
            <Printer size={16} />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
