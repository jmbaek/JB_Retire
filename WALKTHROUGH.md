# Walkthrough: JB Retirement & Financial Planning Platform

A full-featured, modern web application inspired by DIY retirement planning systems, featuring deep financial simulation, interactive plan builders, Monte Carlo stress testing, a Roth conversion explorer, What-If scenario comparisons, persistent saved defaults, and a data-grounded JB AI Coach.

---

## Key Features & Visual Walkthrough

### 1. Plan Health Scorecard & Net Worth Trajectory
- **Editorial Design**: Deep emerald teal (`#0A2F38`), warm sand/cream surfaces (`#FBF7F0`), and editorial serif accents.
- **Hero KPIs**: Probability of success (Monte Carlo 1,000 runs), Net Worth at retirement, Final Estate at longevity, and Lifetime Tax Burden.
- **Interactive Trajectory**: Chart.js visualization mapping total net worth and liquid assets year-by-year, with an on-the-fly retirement age slider.

![Dashboard Overview](./docs/screenshots/dashboard_overview_1788534527310.png)

---

### 2. Deep Financial Modeling ("My Plan" Inputs)
Interactive category navigation for managing every aspect of the financial profile:
- **Personal & Timeline**: Current age, retirement age, longevity age, filing status (MFJ / Single), state tax rate.
- **Accounts & Assets**:
  - Tax-Deferred (401k, 403b, Traditional IRA with RMDs at age 73), Tax-Free (Roth IRA/401k), Taxable Brokerage, and Cash buffer.
  - **Primary Residence**: Home market value, mortgage balance, monthly payment, and years remaining.
  - **Secondary Real Estate (Vacation / Rental Property)**: Description/type (vacation home, rental property, cabin), market value, outstanding mortgage, monthly payment, loan duration, and annual gross rental income.
  - **Real Estate Portfolio Summary**: Total combined real estate value, total debt, and net combined equity.
- **Income & Savings**: Salary with annual wage increases, pre-retirement savings rates across tax buckets.
- **Social Security**: Actuarial claiming curve (70% benefit at age 62 up to 124% at age 70 with delayed credits).
- **Expenses & Healthcare**: Must-Spend fixed expenses, Like-to-Spend discretionary, Pre-Medicare (ACA) and Post-Medicare costs with 4.5% healthcare inflation, plus Go-Go travel surge phases.
- **Assumptions**: Expected investment returns, portfolio volatility, general inflation, and medical inflation.

![Accounts and Assets Inputs](./docs/screenshots/inputs_accounts_1788406540919.png)

#### Secondary Real Estate Section
![Secondary Real Estate](./docs/screenshots/secondary_real_estate_1788535166906.png)

---

### 3. Save as Default & State Persistence
- **One-Click Save**: "Save Plan" in the top navigation and "Save Changes as Default" inside the inputs panel.
- **Unsaved Indicator**: Visual badge and pulsing indicator when any input or slider has unsaved changes.
- **Smart Reset Options**: Reset to your latest saved default values or restore the factory sample template at any time.

![Saved Default State](./docs/screenshots/saved_default_state_1788534874272.png)

---

### 4. Projections & Cash Flow Ledger
- **Asset Breakdown (Stacked)**: Visualizing account drawdowns across tax-deferred, Roth, taxable, and cash reserves.
- **Inflows vs. Outflows**: Year-by-year bar chart comparing income (salary, Social Security, RMDs, rental income) against living costs and taxes.
- **Annual Ledger**: 40+ year interactive table with filter toggles and a **CSV Export** button.

![Asset Breakdown Stacked](./docs/screenshots/projections_stacked_1788406547030.png)
![Inflows vs Outflows](./docs/screenshots/projections_inflows_1788406552428.png)

---

### 5. Monte Carlo Stress Testing (1,000 Market Iterations)
- Simulates 1,000 stochastic market cycles incorporating volatility and sequence-of-returns risk.
- Displays the 10th percentile (historical bear market), 25th, 50th (median), 75th, and 90th percentiles.
- Instant "Re-Run 1k Trials" engine with sensitivity controls.

![Monte Carlo Stress Test](./docs/screenshots/monte_carlo_results_1788406562849.png)

---

### 6. Roth Conversion Explorer
- Models the "tax valley" between retirement and mandatory RMDs (age 73).
- Visualizes federal tax bracket headroom (10%, 12%, 22%, 24%) and projects lifetime tax savings vs. baseline.

![Roth Conversion Explorer](./docs/screenshots/roth_conversion_tab_1788406571107.png)

---

### 7. JB AI Financial Coach
- Conversational assistant grounded directly in the user's live financial data.
- Answers complex retirement queries with data-backed breakdowns (e.g. evaluating early retirement at age 60, RMD calculations at age 75, and Social Security delay strategies).

![JB AI Coach](./docs/screenshots/ai_coach_response_1788406605362.png)

---

### 8. What-If Scenarios & Printable Plan Report
- **Side-by-Side Scenarios**: Baseline, Early Retirement (Age 60), Delay Social Security to 70, High Inflation, Prolonged Bear Market, and Relocate to Low-Tax State.
- **Executive Plan Report**: Modal with printable summary layout (`window.print()` / PDF export).

---

### 9. Comprehensive Medicare Strategy Guide
A dedicated guide and interactive estimator to navigate Medicare healthcare decisions:
- **Core Mechanics (Parts A, B, C, D, Medigap)**: Breakdown of hospital inpatient coverage, outpatient/physician care, Advantage plans, prescription formularies ($2,000 OOP cap), and supplemental Medigap.
- **Two Coverage Pathways**: Side-by-side comparison of *Original Medicare + Medigap Plan G/N + Part D* (zero network friction, predictable costs) vs. *Medicare Advantage (Part C)* ($0 premium lure, prior authorizations, narrow HMO/PPO networks).
- **When to Apply & Enrollment Windows**:
  - 7-Month Initial Enrollment Period (IEP) at age 65.
  - Special Enrollment Period (SEP) for working past 65 with 20+ employee creditable group health coverage.
  - Lifetime late enrollment penalties (Part B 10%/yr permanent penalty, Part D 1%/mo penalty).
- **Strategic Rules of Thumb & Critical Pitfalls**:
  - Plan G vs Plan N decision framework.
  - 6-Month Medigap Open Enrollment guarantee (underwriting protections).
  - The 6-Month HSA retroactive contribution penalty trap.
  - IRMAA high-earner surcharge 2-year tax lookback.
- **Interactive Cost Estimator**: Toggles for single/couple, Plan G vs Advantage, prescription tiers, and IRMAA brackets, with a one-click **"Apply to My Plan"** button that synchronizes directly with post-Medicare healthcare expenses in the financial model.

![Medicare Strategy Guide Top](./docs/screenshots/medicare_guide_top.png)
![Medicare Cost Estimator](./docs/screenshots/medicare_guide_estimator.png)

---

## Verification Results

1. **Build Verification**: `npm run build` completed cleanly with zero errors.
2. **Local Dev Server**: Running at `http://localhost:5173/`.
3. **End-to-End Browser Flow**:
   - Tested real-time retirement age slider updates on the dashboard.
   - Tested accordion/tab navigation across all input categories.
   - Verified toggle between stacked asset line chart and cash flow bar chart.
   - Ran 1,000 Monte Carlo trials with percentile curve generation.
   - Enabled Roth Conversion Explorer and verified lifetime tax delta calculations.
   - Tested What-If scenario switching and side-by-side comparison matrix.
   - Queried JB AI Coach with suggested prompts and verified plan-grounded responses.
   - Verified secondary real estate additions and combined equity calculations.
   - Verified save-as-default persistence across browser page reloads.
   - Verified the executive printable report modal.
   - Verified the Medicare Strategy Guide tab, interactive cost estimator, plan synchronization, and "My Plan" cross-linking.

