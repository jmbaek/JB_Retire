import React, { useState } from 'react';
import { 
  HeartPulse, 
  ShieldCheck, 
  Calendar, 
  AlertTriangle, 
  DollarSign, 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  Clock, 
  FileText, 
  Stethoscope, 
  Pill, 
  Building2, 
  Sparkles,
  ChevronRight,
  Calculator
} from 'lucide-react';

export default function MedicareGuideView({ planInputs, onUpdatePlan, setActiveTab }) {
  const { personal, expenses } = planInputs;

  // Interactive Cost Estimator State
  const [selectedPathway, setSelectedPathway] = useState('medigap_g'); // 'medigap_g', 'medigap_n', 'advantage'
  const [dentalVisionAddon, setDentalVisionAddon] = useState(true);

  // Estimations for 2024-2026
  const partBBase = 174.70; // Monthly standard Part B
  const planGMonthly = 165.00; // Medigap Plan G
  const planNMonthly = 125.00; // Medigap Plan N
  const partDMonthly = 42.00; // Standalone Part D drug plan
  const advantageMonthly = 18.00; // Avg Medicare Advantage premium
  const advantageExpectedOOP = 110.00; // Average monthly copays / out of pocket
  const dentalVisionMonthly = 45.00; // Dental/Vision standalone plan for Original Medicare

  let estimatedMonthlyCost = 0;
  if (selectedPathway === 'medigap_g') {
    estimatedMonthlyCost = partBBase + planGMonthly + partDMonthly + (dentalVisionAddon ? dentalVisionMonthly : 0);
  } else if (selectedPathway === 'medigap_n') {
    estimatedMonthlyCost = partBBase + planNMonthly + partDMonthly + (dentalVisionAddon ? dentalVisionMonthly : 0) + 15; // +$15 copay estimate
  } else {
    // Medicare Advantage
    estimatedMonthlyCost = partBBase + advantageMonthly + advantageExpectedOOP;
  }

  const estimatedAnnualCostPerPerson = Math.round(estimatedMonthlyCost * 12);
  const isMarried = personal.filingStatus === 'mfj';
  const estimatedHouseholdAnnual = isMarried ? estimatedAnnualCostPerPerson * 2 : estimatedAnnualCostPerPerson;

  // Sync to plan expenses
  const handleApplyToPlan = () => {
    onUpdatePlan('expenses', 'healthcarePostMedicare', estimatedHouseholdAnnual);
    alert(`Updated Post-Medicare Healthcare cost to $${estimatedHouseholdAnnual.toLocaleString()}/year in your plan!`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Hero Banner */}
      <div className="planner-card" style={{ background: 'linear-gradient(135deg, #0a2f38, #104753)', color: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 9999, background: 'rgba(255,255,255,0.15)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-brand-mint)', marginBottom: 12 }}>
              <HeartPulse size={14} />
              <span>RETIREMENT HEALTHCARE BLUEPRINT</span>
            </div>
            <h2 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: 8, letterSpacing: '-0.5px' }}>
              Medicare Guideline & Smart Enrollment Strategy
            </h2>
            <p style={{ fontSize: '0.94rem', color: '#cad8db', lineHeight: 1.55 }}>
              Healthcare is one of the largest expenses in retirement. Understanding how Medicare works, avoiding permanent late-enrollment penalties, and choosing between <strong>Original Medicare + Medigap</strong> vs. <strong>Medicare Advantage</strong> can save your household tens of thousands of dollars.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, minWidth: 320 }}>
            <div style={{ background: 'rgba(255,255,255,0.12)', padding: '14px 18px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.15)' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-brand-mint)' }}>Eligibility Age</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>Age 65</div>
              <div style={{ fontSize: '0.74rem', color: '#cad8db' }}>7-month initial window</div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.12)', padding: '14px 18px', borderRadius: 14, border: '1px solid rgba(255,255,255,0.15)' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-brand-mint)' }}>Part D Drug Cap</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>$2,000/yr</div>
              <div style={{ fontSize: '0.74rem', color: '#cad8db' }}>New federal annual ceiling</div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: HOW MEDICARE WORKS (PARTS A, B, C, D) */}
      <div className="planner-card">
        <div className="planner-card-header">
          <div className="card-title-group">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Stethoscope size={20} color="var(--color-brand-teal)" />
              <span>1. How Medicare Works: The 4 Parts</span>
            </h3>
            <span className="card-subtitle">
              Medicare is federal health insurance. Unlike employer coverage, it is divided into distinct building blocks:
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {/* Part A */}
          <div style={{ padding: 18, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="kpi-badge badge-teal">Hospital Care</span>
                <strong style={{ color: 'var(--color-brand-emerald)' }}>$0 Premium</strong>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>Part A</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                Inpatient hospital stays, skilled nursing facility care, hospice, and some home health care. Premium-free if you or your spouse paid Medicare taxes for at least 10 years (40 quarters).
              </p>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 12, borderTop: '1px dashed var(--border-color)', paddingTop: 8 }}>
              Deductible: ~$1,632 per hospital benefit period.
            </div>
          </div>

          {/* Part B */}
          <div style={{ padding: 18, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="kpi-badge badge-teal">Medical Care</span>
                <strong>~$174.70/mo</strong>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>Part B</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                Outpatient services, doctor visits, preventive checkups, lab tests, ambulance, and durable medical equipment. Standard monthly premium deducted from Social Security check once claiming.
              </p>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 12, borderTop: '1px dashed var(--border-color)', paddingTop: 8 }}>
              Annual Deductible: ~$240/year, then 80/20 coinsurance.
            </div>
          </div>

          {/* Part D */}
          <div style={{ padding: 18, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="kpi-badge badge-teal">Prescriptions</span>
                <strong>~$35–$60/mo</strong>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>Part D</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                Prescription drug coverage provided by private insurance approved by Medicare. Each plan has a formulary (list of covered drugs). Includes the landmark $2,000 annual out-of-pocket maximum!
              </p>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 12, borderTop: '1px dashed var(--border-color)', paddingTop: 8 }}>
              Must enroll when eligible or pay lifetime penalty.
            </div>
          </div>

          {/* Medigap / Part C */}
          <div style={{ padding: 18, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="kpi-badge badge-orange">Supplemental</span>
                <strong>Varies</strong>
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>Medigap or Part C</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                Original Medicare only pays 80% with no out-of-pocket cap. You must choose between:
                <strong> Medigap (Supplemental Plan G/N)</strong> to fill the 20% gap, or <strong>Medicare Advantage (Part C)</strong>.
              </p>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 12, borderTop: '1px dashed var(--border-color)', paddingTop: 8 }}>
              You cannot have both Medigap and Advantage.
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: THE TWO MAIN PATHWAYS (ORIGINAL MEDICARE VS ADVANTAGE) */}
      <div className="planner-card">
        <div className="planner-card-header">
          <div className="card-title-group">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Building2 size={20} color="var(--color-brand-emerald)" />
              <span>2. The Two Main Pathways: Medigap vs. Medicare Advantage</span>
            </h3>
            <span className="card-subtitle">
              This is the single most critical decision you will make when turning 65.
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Pathway 1: Original Medicare + Medigap */}
          <div style={{ border: '2px solid var(--color-brand-emerald)', borderRadius: 'var(--border-radius-lg)', padding: 22, background: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className="kpi-badge badge-green">RECOMMENDED FOR FLEXIBILITY</span>
              <strong style={{ color: 'var(--color-brand-emerald-dark)' }}>Path 1</strong>
            </div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>
              Original Medicare + Medigap (Plan G/N) + Part D
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
              You stay on government Original Medicare (Parts A & B), buy a private Medigap policy to pay the deductibles/coinsurance, and buy a standalone Part D drug plan.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.84rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <CheckCircle2 size={16} color="#158f60" style={{ marginTop: 2, flexShrink: 0 }} />
                <span><strong>Zero Doctor Networks</strong>: See any doctor, hospital, or specialist in the entire US that accepts Medicare (~97% of all doctors).</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <CheckCircle2 size={16} color="#158f60" style={{ marginTop: 2, flexShrink: 0 }} />
                <span><strong>No Prior Authorizations</strong>: If your doctor says you need a scan, surgery, or treatment, Medicare approves it without insurance company gatekeepers.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <CheckCircle2 size={16} color="#158f60" style={{ marginTop: 2, flexShrink: 0 }} />
                <span><strong>Nearly Zero Surprise Bills</strong>: With Plan G, after your annual ~$240 Part B deductible, you pay $0 for all Medicare-approved medical care.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <AlertTriangle size={16} color="#e6a23c" style={{ marginTop: 2, flexShrink: 0 }} />
                <span><strong>Trade-off</strong>: Higher monthly premium (~$380–$440/mo per person including Part B + Medigap + Part D). Does not include routine dental/vision.</span>
              </div>
            </div>
          </div>

          {/* Pathway 2: Medicare Advantage (Part C) */}
          <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: 22, background: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className="kpi-badge badge-teal">LOWER UPFRONT PREMIUMS</span>
              <strong style={{ color: 'var(--color-brand-teal)' }}>Path 2</strong>
            </div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>
              Medicare Advantage (Part C HMO / PPO)
            </h4>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
              You opt out of government-administered Medicare. A private insurance company (e.g. UnitedHealthcare, Humana, Kaiser) manages your care and claims.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.84rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <CheckCircle2 size={16} color="#17748b" style={{ marginTop: 2, flexShrink: 0 }} />
                <span><strong>Low or $0 Monthly Plan Premiums</strong>: You still pay Part B (~$174.70/mo), but the Advantage plan itself is often $0/mo.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <CheckCircle2 size={16} color="#17748b" style={{ marginTop: 2, flexShrink: 0 }} />
                <span><strong>Extra Perks Bundled</strong>: Many plans include gym memberships (SilverSneakers), basic dental cleanings, vision allowances, and hearing aids.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <AlertTriangle size={16} color="#cf2e2e" style={{ marginTop: 2, flexShrink: 0 }} />
                <span><strong>Strict HMO/PPO Networks</strong>: You must use in-network doctors. Out-of-network care may not be covered at all unless an emergency.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <AlertTriangle size={16} color="#cf2e2e" style={{ marginTop: 2, flexShrink: 0 }} />
                <span><strong>Prior Authorizations & High Out-of-Pocket Risk</strong>: Insurance companies can deny MRI, physical therapy, or cancer treatments. Annual maximum out-of-pocket can reach $8,850/year.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: WHEN TO APPLY & AVOID LIFETIME PENALTIES */}
      <div className="planner-card">
        <div className="planner-card-header">
          <div className="card-title-group">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={20} color="var(--color-brand-orange)" />
              <span>3. When to Apply: Enrollment Windows & The Penalty Traps</span>
            </h3>
            <span className="card-subtitle">
              Missing your enrollment window triggers permanent, cumulative penalties that stay on your premiums for the rest of your life!
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
          {/* Initial Enrollment Period */}
          <div style={{ padding: 18, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
            <span className="kpi-badge badge-orange" style={{ marginBottom: 8 }}>TURNING 65</span>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-heading)', margin: '6px 0' }}>
              Initial Enrollment Period (IEP)
            </h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 10 }}>
              A <strong>7-month window</strong> that includes:
            </p>
            <div style={{ fontSize: '0.82rem', background: 'white', padding: 10, borderRadius: 8, border: '1px solid var(--border-color-subtle)' }}>
              • 3 months before your 65th birthday month<br/>
              • The month you turn 65<br/>
              • 3 months after your birthday month
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--color-brand-emerald)', fontWeight: 700, marginTop: 10 }}>
              ✓ Enroll in months 1–3 before your birthday to ensure coverage starts the 1st day of your birth month.
            </p>
          </div>

          {/* Special Enrollment Period (Working past 65) */}
          <div style={{ padding: 18, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
            <span className="kpi-badge badge-teal" style={{ marginBottom: 8 }}>WORKING PAST 65</span>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-heading)', margin: '6px 0' }}>
              Special Enrollment Period (SEP)
            </h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 10 }}>
              You can delay Part B without penalty <strong>ONLY IF</strong> you or your spouse work for an employer with <strong>20 or more employees</strong> with creditable group health coverage.
            </p>
            <div style={{ fontSize: '0.82rem', background: '#fdf2f2', padding: 10, borderRadius: 8, border: '1px solid #f8d7da', color: '#cf2e2e' }}>
              <strong>Under 20 Employees Trap</strong>: If employer has &lt;20 staff, Medicare is PRIMARY. You MUST enroll at 65; employer insurance will refuse to pay secondary!
            </div>
          </div>

          {/* The Late Penalties */}
          <div style={{ padding: 18, background: 'var(--bg-app)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
            <span className="kpi-badge badge-orange" style={{ marginBottom: 8 }}>LIFETIME PENALTIES</span>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#cf2e2e', margin: '6px 0' }}>
              Late Enrollment Penalties
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <div>
                <strong>Part B Penalty</strong>: Extra <strong>10% surcharge</strong> on your premium for every full 12-month period you were eligible but didn't enroll. <em>You pay this for life!</em>
              </div>
              <div>
                <strong>Part D Penalty</strong>: Extra <strong>1% per month</strong> you went without creditable prescription coverage.
              </div>
              <div>
                <strong>Medigap Underwriting Penalty</strong>: Missing your initial 6-month Medigap window means insurers can deny you coverage for pre-existing conditions.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: 4 PRO STRATEGIES & COMMON TRAPS */}
      <div className="planner-card">
        <div className="planner-card-header">
          <div className="card-title-group">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={20} color="var(--color-brand-emerald)" />
              <span>4. Best Strategies & Rules of Thumb for Retirees</span>
            </h3>
            <span className="card-subtitle">
              Tactical steps to optimize your coverage and avoid costly mistakes.
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 18 }}>
          {/* Strategy 1: Plan G vs Plan N */}
          <div style={{ padding: 16, background: 'white', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>
              Strategy 1: Medigap Plan G vs. Plan N
            </h4>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              • <strong>Plan G</strong>: The gold standard for new enrollees. Covers 100% of excess charges, leaving only the annual Part B deductible (~$240/yr).<br/>
              • <strong>Plan N</strong>: Premiums are $30–$50/mo cheaper than Plan G, in exchange for small copays (up to $20 for office visits, $50 for ER). If you are generally healthy, Plan N can save $400–$600/year!
            </p>
          </div>

          {/* Strategy 2: The 6-Month Medigap Open Enrollment Window */}
          <div style={{ padding: 16, background: 'white', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>
              Strategy 2: The 6-Month Medigap Guarantee Window
            </h4>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Starts the month you turn 65 and have Part B. During these 6 months, insurance companies <strong>CANNOT reject you or charge more</strong> due to diabetes, cancer history, or pre-existing conditions. If you start on Medicare Advantage and try to switch to Medigap years later, you can be denied!
            </p>
          </div>

          {/* Strategy 3: The HSA 6-Month Lookback Trap */}
          <div style={{ padding: 16, background: 'white', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#cf2e2e', marginBottom: 6 }}>
              Strategy 3: The HSA 6-Month Lookback Trap
            </h4>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              If you enroll in Medicare after age 65, Part A is granted <strong>retroactively up to 6 months</strong>. The IRS forbids contributing to an HSA while on Medicare. You MUST <strong>stop HSA contributions at least 6 months before applying for Medicare or Social Security</strong> to avoid IRS excise tax penalties!
            </p>
          </div>

          {/* Strategy 4: IRMAA Surcharges & Roth Conversions */}
          <div style={{ padding: 16, background: 'white', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>
              Strategy 4: Watch for IRMAA Tax Surcharges
            </h4>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Medicare looks back <strong>2 years at your tax return (MAGI)</strong>. If individual income exceeds ~$103k (or ~$206k married), Part B and Part D premiums incur steep IRMAA surcharges. If doing large Roth conversions, time them carefully before age 63 to avoid triggering higher Medicare premiums!
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 5: INTERACTIVE MEDICARE COST ESTIMATOR */}
      <div className="planner-card" style={{ background: 'var(--bg-surface-subtle)', border: '2px solid var(--color-brand-teal-light)' }}>
        <div className="planner-card-header">
          <div className="card-title-group">
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Calculator size={20} color="var(--color-brand-teal)" />
              <span>5. Interactive Post-Medicare Cost Estimator</span>
            </h3>
            <span className="card-subtitle">
              Select your planned Medicare pathway to calculate an accurate annual healthcare baseline for your JB retirement plan.
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
          {/* Controls */}
          <div>
            <label className="form-label" style={{ marginBottom: 10, display: 'block' }}>Choose Your Desired Coverage Strategy:</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'white', borderRadius: 8, border: selectedPathway === 'medigap_g' ? '2px solid var(--color-brand-emerald)' : '1px solid var(--border-color)', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="pathway" 
                  checked={selectedPathway === 'medigap_g'} 
                  onChange={() => setSelectedPathway('medigap_g')} 
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Original Medicare + Medigap Plan G + Part D</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Maximum doctor freedom, zero network limits, 100% gap coverage after $240 deductible.</div>
                </div>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'white', borderRadius: 8, border: selectedPathway === 'medigap_n' ? '2px solid var(--color-brand-emerald)' : '1px solid var(--border-color)', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="pathway" 
                  checked={selectedPathway === 'medigap_n'} 
                  onChange={() => setSelectedPathway('medigap_n')} 
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Original Medicare + Medigap Plan N + Part D</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Lower monthly premium, doctor freedom, with up to $20 office visit copays.</div>
                </div>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'white', borderRadius: 8, border: selectedPathway === 'advantage' ? '2px solid var(--color-brand-emerald)' : '1px solid var(--border-color)', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="pathway" 
                  checked={selectedPathway === 'advantage'} 
                  onChange={() => setSelectedPathway('advantage')} 
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Medicare Advantage (Part C All-in-One HMO/PPO)</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Lowest upfront premium, bundled dental/vision, but restricted provider networks.</div>
                </div>
              </label>
            </div>

            {selectedPathway !== 'advantage' && (
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={dentalVisionAddon} 
                  onChange={(e) => setDentalVisionAddon(e.target.checked)} 
                />
                <span>Include standalone private Dental & Vision policy (~$45/mo per person)</span>
              </label>
            )}
          </div>

          {/* Results Summary Box */}
          <div style={{ background: 'white', padding: 22, borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Estimated Cost ({personal.filingStatus === 'mfj' ? 'Household (2 adults)' : 'Individual'})
              </div>

              <div style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-brand-teal-dark)', margin: '6px 0' }}>
                ${estimatedHouseholdAnnual.toLocaleString()} <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-muted)' }}>/ year</span>
              </div>

              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
                (~${Math.round(estimatedHouseholdAnnual / 12).toLocaleString()} / month total)
              </div>

              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color-subtle)', paddingTop: 10 }}>
                Includes: Part B premiums + {selectedPathway === 'advantage' ? 'Advantage copays & drug coverage' : 'Medigap supplement + Part D prescriptions'} + medical inflation indexing.
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <button 
                className="btn-primary" 
                style={{ width: '100%' }}
                onClick={handleApplyToPlan}
              >
                <span>Apply ${estimatedHouseholdAnnual.toLocaleString()}/yr to My Plan</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
