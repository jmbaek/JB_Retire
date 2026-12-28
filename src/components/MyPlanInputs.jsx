import React, { useState } from 'react';
import { 
  User, 
  Briefcase, 
  ShieldCheck, 
  Wallet, 
  CreditCard, 
  SlidersHorizontal,
  Info,
  DollarSign,
  Percent,
  Save,
  Check,
  Home,
  Building,
  Building2,
  HeartPulse
} from 'lucide-react';
import { getSocialSecurityFactor } from '../engine/plannerEngine';

export default function MyPlanInputs({ 
  planInputs, 
  onUpdatePlan, 
  onBatchUpdate,
  onSavePlan,
  hasUnsavedChanges,
  lastSavedAt,
  setActiveTab
}) {
  const [activeSection, setActiveSection] = useState('personal');

  const { personal, accounts, income, expenses, assumptions } = planInputs;

  // Helper for numeric inputs
  const handleNumChange = (category, field, val) => {
    const num = parseFloat(val) || 0;
    onUpdatePlan(category, field, num);
  };

  const ssFactor = getSocialSecurityFactor(income.socialSecurityClaimAge);
  const estimatedClaimBenefit = Math.round(income.socialSecurityBenefitAt67 * ssFactor);

  return (
    <div className="planner-card">
      <div className="planner-card-header">
        <div className="card-title-group">
          <h2 className="card-title">
            <SlidersHorizontal size={20} color="var(--color-brand-teal)" />
            <span>My Plan Configuration</span>
          </h2>
          <span className="card-subtitle">
            Update your financial inputs, retirement milestones, and assumptions. All projections recalculate instantly.
          </span>
        </div>

        {/* Save Button in Form Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {lastSavedAt && (
            <span className="save-timestamp-badge">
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
            title="Save these inputs as your new default values"
          >
            {hasUnsavedChanges ? <Save size={15} /> : <Check size={15} />}
            <span>{hasUnsavedChanges ? 'Save Changes as Default' : 'Saved as Default'}</span>
          </button>
        </div>
      </div>

      <div className="inputs-layout">
        {/* Sidebar Sections */}
        <aside className="inputs-sidebar">
          <button 
            className={`section-nav-item ${activeSection === 'personal' ? 'active' : ''}`}
            onClick={() => setActiveSection('personal')}
          >
            <User size={16} />
            <span>Personal & Timeline</span>
          </button>

          <button 
            className={`section-nav-item ${activeSection === 'accounts' ? 'active' : ''}`}
            onClick={() => setActiveSection('accounts')}
          >
            <Wallet size={16} />
            <span>Accounts & Assets</span>
          </button>

          <button 
            className={`section-nav-item ${activeSection === 'income' ? 'active' : ''}`}
            onClick={() => setActiveSection('income')}
          >
            <Briefcase size={16} />
            <span>Income & Savings</span>
          </button>

          <button 
            className={`section-nav-item ${activeSection === 'social-security' ? 'active' : ''}`}
            onClick={() => setActiveSection('social-security')}
          >
            <ShieldCheck size={16} />
            <span>Social Security & Pension</span>
          </button>

          <button 
            className={`section-nav-item ${activeSection === 'expenses' ? 'active' : ''}`}
            onClick={() => setActiveSection('expenses')}
          >
            <CreditCard size={16} />
            <span>Expenses & Healthcare</span>
          </button>

          <button 
            className={`section-nav-item ${activeSection === 'assumptions' ? 'active' : ''}`}
            onClick={() => setActiveSection('assumptions')}
          >
            <Percent size={16} />
            <span>Assumptions & Growth</span>
          </button>
        </aside>

        {/* Dynamic Section Forms */}
        <div className="inputs-form-container">
          {/* 1. PERSONAL & TIMELINE */}
          {activeSection === 'personal' && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>
                Personal Profile & Timeline
              </h3>
              
              <div className="form-grid-2col">
                <div className="form-field">
                  <label className="form-label">Plan Name / Household</label>
                  <input 
                    type="text" 
                    className="input-text"
                    value={personal.userName}
                    onChange={(e) => onUpdatePlan('personal', 'userName', e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Tax Filing Status</label>
                  <select 
                    className="input-select"
                    value={personal.filingStatus}
                    onChange={(e) => onUpdatePlan('personal', 'filingStatus', e.target.value)}
                  >
                    <option value="mfj">Married Filing Jointly (MFJ)</option>
                    <option value="single">Single Filer</option>
                  </select>
                </div>
              </div>

              <div className="form-grid-2col">
                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">Current Age</label>
                    <span className="form-value-display">{personal.currentAge}</span>
                  </div>
                  <input 
                    type="range" 
                    min="30" 
                    max="80" 
                    className="input-range"
                    value={personal.currentAge}
                    onChange={(e) => handleNumChange('personal', 'currentAge', e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">Target Retirement Age</label>
                    <span className="form-value-display">{personal.retirementAge}</span>
                  </div>
                  <input 
                    type="range" 
                    min="50" 
                    max="75" 
                    className="input-range"
                    value={personal.retirementAge}
                    onChange={(e) => handleNumChange('personal', 'retirementAge', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-grid-2col">
                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">Longevity Planning Age</label>
                    <span className="form-value-display">{personal.longevityAge}</span>
                  </div>
                  <input 
                    type="range" 
                    min="80" 
                    max="102" 
                    className="input-range"
                    value={personal.longevityAge}
                    onChange={(e) => handleNumChange('personal', 'longevityAge', e.target.value)}
                  />
                  <span className="form-hint">Financial advisors recommend planning to age 90–95 to mitigate longevity risk.</span>
                </div>

                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">Effective State Tax Rate</label>
                    <span className="form-value-display">{(personal.stateTaxRate * 100).toFixed(1)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="0.13" 
                    step="0.005"
                    className="input-range"
                    value={personal.stateTaxRate}
                    onChange={(e) => handleNumChange('personal', 'stateTaxRate', e.target.value)}
                  />
                  <span className="form-hint">0% for TX, FL, NV, WA; ~6.5% for CA, NY average bracket.</span>
                </div>
              </div>
            </div>
          )}

          {/* 2. ACCOUNTS & ASSETS */}
          {activeSection === 'accounts' && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>
                Accounts & Asset Balances
              </h3>

              <div className="form-grid-2col">
                <div className="form-field">
                  <label className="form-label">Tax-Deferred (401k, 403b, Traditional IRA)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={accounts.taxDeferred}
                    onChange={(e) => handleNumChange('accounts', 'taxDeferred', e.target.value)}
                  />
                  <span className="form-hint">Taxed as ordinary income upon withdrawal. Subject to IRS RMDs at 73.</span>
                </div>

                <div className="form-field">
                  <label className="form-label">Tax-Free (Roth IRA, Roth 401k, HSA)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={accounts.taxFree}
                    onChange={(e) => handleNumChange('accounts', 'taxFree', e.target.value)}
                  />
                  <span className="form-hint">Withdrawals are 100% tax-free in retirement. No RMD requirements.</span>
                </div>
              </div>

              <div className="form-grid-2col">
                <div className="form-field">
                  <label className="form-label">Taxable Brokerage (Stocks, ETFs, Funds)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={accounts.taxable}
                    onChange={(e) => handleNumChange('accounts', 'taxable', e.target.value)}
                  />
                  <span className="form-hint">Taxed at preferential long-term capital gains rates. Highly liquid.</span>
                </div>

                <div className="form-field">
                  <label className="form-label">Cash & Emergency Savings (HYSA, CDs)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={accounts.cash}
                    onChange={(e) => handleNumChange('accounts', 'cash', e.target.value)}
                  />
                  <span className="form-hint">Buffer to protect against sequence of returns risk during down years.</span>
                </div>
              </div>

              {/* PRIMARY REAL ESTATE */}
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Home size={17} color="var(--color-brand-teal)" />
                    <span>Primary Residence</span>
                  </h4>
                  <span className="kpi-badge badge-teal">
                    Primary Equity: ${Math.max(0, (accounts.realEstatePrimary || 0) - (accounts.mortgageBalance || 0)).toLocaleString()}
                  </span>
                </div>

                <div className="form-grid-2col">
                  <div className="form-field">
                    <label className="form-label">Primary Real Estate Market Value</label>
                    <input 
                      type="number" 
                      className="input-text"
                      value={accounts.realEstatePrimary || 0}
                      onChange={(e) => handleNumChange('accounts', 'realEstatePrimary', e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Outstanding Primary Mortgage Balance</label>
                    <input 
                      type="number" 
                      className="input-text"
                      value={accounts.mortgageBalance || 0}
                      onChange={(e) => handleNumChange('accounts', 'mortgageBalance', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-grid-2col">
                  <div className="form-field">
                    <label className="form-label">Monthly Mortgage Payment ($/mo)</label>
                    <input 
                      type="number" 
                      className="input-text"
                      value={accounts.mortgageMonthly || 0}
                      onChange={(e) => handleNumChange('accounts', 'mortgageMonthly', e.target.value)}
                    />
                    <span className="form-hint">Principal & Interest payments</span>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Mortgage Years Remaining</label>
                    <input 
                      type="number" 
                      className="input-text"
                      value={accounts.mortgageYearsRemaining || 0}
                      onChange={(e) => handleNumChange('accounts', 'mortgageYearsRemaining', e.target.value)}
                    />
                    <span className="form-hint">Paid off at age {personal.currentAge + (accounts.mortgageYearsRemaining || 0)}</span>
                  </div>
                </div>
              </div>

              {/* SECONDARY REAL ESTATE */}
              <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Building2 size={17} color="var(--color-brand-emerald)" />
                    <span>Secondary Real Estate (Vacation / Rental Property)</span>
                  </h4>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <input 
                        type="checkbox"
                        checked={Boolean(accounts.hasSecondaryProperty)}
                        onChange={(e) => onUpdatePlan('accounts', 'hasSecondaryProperty', e.target.checked)}
                        style={{ cursor: 'pointer' }}
                      />
                      <span>Include Secondary Property</span>
                    </label>

                    {accounts.hasSecondaryProperty && (
                      <span className="kpi-badge badge-green">
                        Secondary Equity: ${Math.max(0, (accounts.realEstateSecondary || 0) - (accounts.mortgageSecondaryBalance || 0)).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                {accounts.hasSecondaryProperty ? (
                  <div>
                    <div className="form-grid-2col">
                      <div className="form-field">
                        <label className="form-label">Property Type / Description</label>
                        <input 
                          type="text" 
                          className="input-text"
                          placeholder="e.g. Vacation Cabin, Rental Property, Lake House"
                          value={accounts.secondaryPropertyType || 'Vacation / Rental Property'}
                          onChange={(e) => onUpdatePlan('accounts', 'secondaryPropertyType', e.target.value)}
                        />
                      </div>

                      <div className="form-field">
                        <label className="form-label">Secondary Real Estate Market Value</label>
                        <input 
                          type="number" 
                          className="input-text"
                          value={accounts.realEstateSecondary || 0}
                          onChange={(e) => handleNumChange('accounts', 'realEstateSecondary', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-grid-2col">
                      <div className="form-field">
                        <label className="form-label">Outstanding Secondary Mortgage Balance</label>
                        <input 
                          type="number" 
                          className="input-text"
                          value={accounts.mortgageSecondaryBalance || 0}
                          onChange={(e) => handleNumChange('accounts', 'mortgageSecondaryBalance', e.target.value)}
                        />
                        <span className="form-hint">Set to 0 if property is owned free and clear</span>
                      </div>

                      <div className="form-field">
                        <label className="form-label">Monthly Mortgage Payment ($/mo)</label>
                        <input 
                          type="number" 
                          className="input-text"
                          value={accounts.mortgageSecondaryMonthly || 0}
                          onChange={(e) => handleNumChange('accounts', 'mortgageSecondaryMonthly', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-grid-2col">
                      <div className="form-field">
                        <label className="form-label">Mortgage Years Remaining</label>
                        <input 
                          type="number" 
                          className="input-text"
                          value={accounts.mortgageSecondaryYearsRemaining || 0}
                          onChange={(e) => handleNumChange('accounts', 'mortgageSecondaryYearsRemaining', e.target.value)}
                        />
                      </div>

                      <div className="form-field">
                        <label className="form-label">Annual Gross Rental Income ($/yr)</label>
                        <input 
                          type="number" 
                          className="input-text"
                          value={accounts.secondaryRentalIncomeAnnual || 0}
                          onChange={(e) => handleNumChange('accounts', 'secondaryRentalIncomeAnnual', e.target.value)}
                        />
                        <span className="form-hint">Set to 0 if for personal use; flows into cash flow if rented</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: 14, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px dashed var(--border-color)', fontSize: '0.84rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    No secondary real estate property included. Check the box above to add a vacation home, cabin, or rental property.
                  </div>
                )}
              </div>

              {/* COMBINED REAL ESTATE SUMMARY */}
              <div style={{ marginTop: 18, padding: '14px 18px', background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                    Total Real Estate Portfolio
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-heading)' }}>
                    ${((accounts.realEstatePrimary || 0) + (accounts.hasSecondaryProperty ? (accounts.realEstateSecondary || 0) : 0)).toLocaleString()} Value
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                    Total Mortgage Debt
                  </div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#cf2e2e' }}>
                    -${((accounts.mortgageBalance || 0) + (accounts.hasSecondaryProperty ? (accounts.mortgageSecondaryBalance || 0) : 0)).toLocaleString()}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                    Net Combined Real Estate Equity
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-brand-emerald)' }}>
                    ${(Math.max(0, (accounts.realEstatePrimary || 0) - (accounts.mortgageBalance || 0)) + (accounts.hasSecondaryProperty ? Math.max(0, (accounts.realEstateSecondary || 0) - (accounts.mortgageSecondaryBalance || 0)) : 0)).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. INCOME & SAVINGS */}
          {activeSection === 'income' && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>
                Earned Income & Annual Contributions
              </h3>

              <div className="form-grid-2col">
                <div className="form-field">
                  <label className="form-label">Current Annual Gross Salary</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={income.salary}
                    onChange={(e) => handleNumChange('income', 'salary', e.target.value)}
                  />
                  <span className="form-hint">Earned until retirement age {personal.retirementAge}.</span>
                </div>

                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">Annual Wage Growth Rate</label>
                    <span className="form-value-display">{(income.salaryGrowthRate * 100).toFixed(1)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="0.08" 
                    step="0.005"
                    className="input-range"
                    value={income.salaryGrowthRate}
                    onChange={(e) => handleNumChange('income', 'salaryGrowthRate', e.target.value)}
                  />
                </div>
              </div>

              <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-color)' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 12 }}>Pre-Retirement Annual Savings</h4>
                
                <div className="form-grid-2col">
                  <div className="form-field">
                    <label className="form-label">401k / Traditional IRA Contribution ($/yr)</label>
                    <input 
                      type="number" 
                      className="input-text"
                      value={income.annual401kContribution}
                      onChange={(e) => handleNumChange('income', 'annual401kContribution', e.target.value)}
                    />
                    <span className="form-hint">Includes employee + employer matching contributions.</span>
                  </div>

                  <div className="form-field">
                    <label className="form-label">Roth Contribution ($/yr)</label>
                    <input 
                      type="number" 
                      className="input-text"
                      value={income.annualRothContribution}
                      onChange={(e) => handleNumChange('income', 'annualRothContribution', e.target.value)}
                    />
                    <span className="form-hint">Roth IRA or backdoor / mega-backdoor Roth.</span>
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label">Taxable Brokerage Savings ($/yr)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={income.annualTaxableContribution}
                    onChange={(e) => handleNumChange('income', 'annualTaxableContribution', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* 4. SOCIAL SECURITY & PENSIONS */}
          {activeSection === 'social-security' && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>
                Social Security & Guaranteed Income
              </h3>

              <div style={{ background: 'var(--bg-app)', padding: 18, borderRadius: 'var(--border-radius-md)', marginBottom: 20, border: '1px solid var(--border-color)' }}>
                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">Planned Social Security Claiming Age</label>
                    <span className="form-value-display">Age {income.socialSecurityClaimAge}</span>
                  </div>
                  <input 
                    type="range" 
                    min="62" 
                    max="70" 
                    className="input-range"
                    value={income.socialSecurityClaimAge}
                    onChange={(e) => handleNumChange('income', 'socialSecurityClaimAge', parseInt(e.target.value))}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    <span>Age 62 (70% benefit)</span>
                    <span>Age 67 (Full 100%)</span>
                    <span>Age 70 (124% benefit)</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px dashed var(--border-color)' }}>
                  <div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Estimated Claimed Benefit at Age {income.socialSecurityClaimAge}:</span>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-brand-emerald)' }}>
                      ${estimatedClaimBenefit.toLocaleString()} / year
                    </div>
                  </div>
                  <span className="kpi-badge badge-green">
                    {Math.round(ssFactor * 100)}% of Full FRA Benefit
                  </span>
                </div>
              </div>

              <div className="form-grid-2col">
                <div className="form-field">
                  <label className="form-label">Benefit at Full Retirement Age 67 ($/yr)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={income.socialSecurityBenefitAt67}
                    onChange={(e) => handleNumChange('income', 'socialSecurityBenefitAt67', e.target.value)}
                  />
                  <span className="form-hint">From your SSA.gov statement estimate.</span>
                </div>

                <div className="form-field">
                  <label className="form-label">Annual Defined Pension (if any)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={income.pensionAnnual}
                    onChange={(e) => handleNumChange('income', 'pensionAnnual', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* 5. EXPENSES & HEALTHCARE */}
          {activeSection === 'expenses' && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>
                Expenses, Healthcare & Spending Phases
              </h3>

              <div className="form-grid-2col">
                <div className="form-field">
                  <label className="form-label">Must-Spend Baseline ($/yr)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={expenses.mustSpendAnnual}
                    onChange={(e) => handleNumChange('expenses', 'mustSpendAnnual', e.target.value)}
                  />
                  <span className="form-hint">Non-negotiable costs: food, utilities, property tax, maintenance.</span>
                </div>

                <div className="form-field">
                  <label className="form-label">Like-to-Spend Discretionary ($/yr)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={expenses.likeToSpendAnnual}
                    onChange={(e) => handleNumChange('expenses', 'likeToSpendAnnual', e.target.value)}
                  />
                  <span className="form-hint">Travel, dining, gifting, hobbies, new cars.</span>
                </div>
              </div>

              <div className="form-grid-2col" style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-color)' }}>
                <div className="form-field">
                  <label className="form-label">Pre-Medicare Healthcare Cost (&lt; Age 65)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={expenses.healthcarePreMedicare}
                    onChange={(e) => handleNumChange('expenses', 'healthcarePreMedicare', e.target.value)}
                  />
                  <span className="form-hint">ACA marketplace policy or COBRA bridge costs.</span>
                </div>

                <div className="form-field">
                  <label className="form-label">Post-Medicare Healthcare Cost (Age 65+)</label>
                  <input 
                    type="number" 
                    className="input-text"
                    value={expenses.healthcarePostMedicare}
                    onChange={(e) => handleNumChange('expenses', 'healthcarePostMedicare', e.target.value)}
                  />
                  <span className="form-hint">Medicare Part B & D premiums + Medigap + out-of-pocket dental/vision.</span>
                </div>
              </div>

              {setActiveTab && (
                <div style={{
                  marginTop: 12,
                  padding: '12px 16px',
                  background: 'rgba(37, 99, 235, 0.06)',
                  border: '1px solid rgba(37, 99, 235, 0.2)',
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: 'rgba(37, 99, 235, 0.15)',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <HeartPulse size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                        Unsure how much Medicare will cost or when to sign up?
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Explore Parts A–D, enrollment deadlines, Plan G vs Advantage, and calculate personalized premiums.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('medicare')}
                    style={{
                      padding: '6px 14px',
                      background: 'var(--primary-color, #2563eb)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 6,
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Open Medicare Guide →
                  </button>
                </div>
              )}

              <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-color)' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 10 }}>Retirement Spending Phases (Go-Go Phase)</h4>
                <div className="form-grid-2col">
                  <div className="form-field">
                    <div className="form-field-header">
                      <label className="form-label">Go-Go Travel Surge Multiplier</label>
                      <span className="form-value-display">+{Math.round((expenses.goGoSpendMultiplier - 1) * 100)}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="1.0" 
                      max="1.5" 
                      step="0.05"
                      className="input-range"
                      value={expenses.goGoSpendMultiplier}
                      onChange={(e) => handleNumChange('expenses', 'goGoSpendMultiplier', parseFloat(e.target.value))}
                    />
                    <span className="form-hint">Higher discretionary travel spending in first {expenses.goGoRetirementYears} years of retirement.</span>
                  </div>

                  <div className="form-field">
                    <div className="form-field-header">
                      <label className="form-label">Go-Go Phase Duration</label>
                      <span className="form-value-display">{expenses.goGoRetirementYears} Years</span>
                    </div>
                    <input 
                      type="range" 
                      min="3" 
                      max="15" 
                      className="input-range"
                      value={expenses.goGoRetirementYears}
                      onChange={(e) => handleNumChange('expenses', 'goGoRetirementYears', parseInt(e.target.value))}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 6. ASSUMPTIONS & GROWTH */}
          {activeSection === 'assumptions' && (
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>
                Economic & Market Assumptions
              </h3>

              <div className="form-grid-2col">
                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">Nominal Portfolio Return</label>
                    <span className="form-value-display">{(assumptions.investmentReturnGeneral * 100).toFixed(1)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.03" 
                    max="0.10" 
                    step="0.002"
                    className="input-range"
                    value={assumptions.investmentReturnGeneral}
                    onChange={(e) => handleNumChange('assumptions', 'investmentReturnGeneral', parseFloat(e.target.value))}
                  />
                  <span className="form-hint">Historical 60/40 to 80/20 blended return expectation.</span>
                </div>

                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">General Inflation Rate</label>
                    <span className="form-value-display">{(assumptions.inflationRate * 100).toFixed(1)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.015" 
                    max="0.06" 
                    step="0.002"
                    className="input-range"
                    value={assumptions.inflationRate}
                    onChange={(e) => handleNumChange('assumptions', 'inflationRate', parseFloat(e.target.value))}
                  />
                  <span className="form-hint">Fed target is 2.0%–2.5%; long-term historical avg is 2.8%.</span>
                </div>
              </div>

              <div className="form-grid-2col" style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-color)' }}>
                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">Healthcare Inflation Rate</label>
                    <span className="form-value-display">{(assumptions.healthcareInflationRate * 100).toFixed(1)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.02" 
                    max="0.07" 
                    step="0.005"
                    className="input-range"
                    value={assumptions.healthcareInflationRate}
                    onChange={(e) => handleNumChange('assumptions', 'healthcareInflationRate', parseFloat(e.target.value))}
                  />
                  <span className="form-hint">Medical costs historically outpace general CPI by 1.5%–2.0%.</span>
                </div>

                <div className="form-field">
                  <div className="form-field-header">
                    <label className="form-label">Monte Carlo Volatility (Std Dev)</label>
                    <span className="form-value-display">{(assumptions.investmentVolatility * 100).toFixed(1)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0.06" 
                    max="0.22" 
                    step="0.005"
                    className="input-range"
                    value={assumptions.investmentVolatility}
                    onChange={(e) => handleNumChange('assumptions', 'investmentVolatility', parseFloat(e.target.value))}
                  />
                  <span className="form-hint">Higher volatility models heavier market swings and sequence risk.</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
