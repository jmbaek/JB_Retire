# JB Retirement & Financial Planning Platform

A modern, high-fidelity DIY retirement and financial planning web application featuring deterministic cash flow modeling, IRS Uniform Lifetime Table RMD calculations, actuarial Social Security optimization, 1,000-trial Monte Carlo stress testing, Roth conversion bracket filling, side-by-side scenario comparisons, and an embedded data-grounded JB AI Coach.

For a full tour with screenshots and verification steps, see **[WALKTHROUGH.md](./WALKTHROUGH.md)**.

---

## Key Features

- **Plan Health Scorecard**: Monte Carlo probability score, net worth at retirement, final estate, and lifetime taxes.
- **My Plan Configuration**:
  - Personal profile & timeline (Ages, longevity, filing status, state tax).
  - Accounts: Tax-deferred (401k/IRA), Roth accounts, Taxable brokerage, Cash reserve.
  - **Primary & Secondary Real Estate**: Market value, mortgage amortization, loan duration, and rental income.
  - Social Security actuarial claiming curve (ages 62–70).
  - Spending phases (Go-Go travel surges, Slow-Go, No-Go) + healthcare inflation.
- **Save as New Default**: One-click saving to `localStorage` with unsaved edit badges and restore options.
- **Projections & Cash Flow**: Stacked asset charts, inflows vs. outflows, and a 40+ year interactive ledger with CSV export.
- **Monte Carlo Stress Test**: 1,000 market simulations with 10th, 25th, 50th, 75th, and 90th percentile trajectories.
- **Roth Conversion Explorer**: Visual tax bracket headroom (10%, 12%, 22%) and lifetime tax savings calculations.
- **What-If Scenarios**: Side-by-side comparison matrix for Early Retirement, Delaying Social Security, High Inflation, and Relocation.
- **JB AI Financial Coach**: Plan-grounded conversational assistant.
- **Printable Executive Report**: Printable summary modal formatted for PDF export (`window.print()`).

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## Deploying to Vercel

This application is configured for zero-config static hosting on [Vercel](https://vercel.com/) via `vercel.json` (Vite framework preset, SPA fallback rewrites for deep-linked tab routes, immutable asset caching, and security headers).

### Deploy with Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

### Deploy via GitHub Integration
1. Push this repository to GitHub.
2. Import the repository in the Vercel Dashboard.
3. Vercel automatically detects `vite`, runs `npm run build`, and serves `dist/`.

---

## How to Keep the App Running Locally

### Run in the Background with `nohup` (macOS / Linux built-in)
Run the server detached from your terminal session so it continues running even if you close the terminal (`< /dev/null` prevents Vite from suspending in the background):
```bash
nohup npm run dev -- --port 5173 --strictPort < /dev/null > app.log 2>&1 &
```
- **Check if running**:
  ```bash
  lsof -i :5173
  ```
- **View live output logs**:
  ```bash
  tail -f app.log
  ```
- **Stop the background server**:
  ```bash
  kill -9 $(lsof -t -i:5173)
  ```


## Documentation
- See **[WALKTHROUGH.md](./WALKTHROUGH.md)** for screenshots, architecture breakdown, and verification test logs.
