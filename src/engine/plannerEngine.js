// JB Financial Planning & Simulation Engine

// IRS Uniform Lifetime Table (Age -> Distribution Period Divisor)
export const IRS_UNIFORM_LIFETIME_TABLE = {
  72: 27.4, 73: 26.5, 74: 25.5, 75: 24.6, 76: 23.7, 77: 22.9, 78: 22.0, 79: 21.1,
  80: 20.2, 81: 19.4, 82: 18.5, 83: 17.7, 84: 16.8, 85: 16.0, 86: 15.2, 87: 14.4,
  88: 13.7, 89: 12.9, 90: 12.2, 91: 11.5, 92: 10.8, 93: 10.1, 94: 9.5, 95: 8.9,
  96: 8.4, 97: 7.8, 98: 7.3, 99: 6.8, 100: 6.4, 105: 4.6, 110: 3.1, 115: 2.1, 120: 1.2
};

export function getRMDDivisor(age) {
  if (age < 73) return 0;
  if (IRS_UNIFORM_LIFETIME_TABLE[age]) return IRS_UNIFORM_LIFETIME_TABLE[age];
  if (age > 100) return Math.max(1.2, 6.4 - (age - 100) * 0.4);
  return 20.2; // Fallback
}

// 2024/2026 Estimated Federal Tax Brackets
export const FEDERAL_TAX_BRACKETS_MFJ = [
  { rate: 0.10, min: 0, max: 23200 },
  { rate: 0.12, min: 23200, max: 94300 },
  { rate: 0.22, min: 94300, max: 201050 },
  { rate: 0.24, min: 201050, max: 383900 },
  { rate: 0.32, min: 383900, max: 487450 },
  { rate: 0.35, min: 487450, max: 731200 },
  { rate: 0.37, min: 731200, max: Infinity },
];

export const FEDERAL_TAX_BRACKETS_SINGLE = [
  { rate: 0.10, min: 0, max: 11600 },
  { rate: 0.12, min: 11600, max: 47150 },
  { rate: 0.22, min: 47150, max: 100525 },
  { rate: 0.24, min: 100525, max: 191950 },
  { rate: 0.32, min: 191950, max: 243725 },
  { rate: 0.35, min: 243725, max: 609350 },
  { rate: 0.37, min: 609350, max: Infinity },
];

export const STANDARD_DEDUCTION = {
  mfj: 29200,
  single: 14600,
  seniorBonus: 1550 // additional deduction per person age 65+
};

// Social Security multiplier relative to Full Retirement Age (FRA = 67)
export function getSocialSecurityFactor(claimAge) {
  if (claimAge <= 62) return 0.70;
  if (claimAge === 63) return 0.75;
  if (claimAge === 64) return 0.80;
  if (claimAge === 65) return 0.867;
  if (claimAge === 66) return 0.933;
  if (claimAge === 67) return 1.00;
  if (claimAge === 68) return 1.08;
  if (claimAge === 69) return 1.16;
  if (claimAge >= 70) return 1.24;
  return 1.00;
}

// Compute Federal Tax based on taxable ordinary income
export function computeFederalIncomeTax(taxableIncome, status = 'mfj') {
  if (taxableIncome <= 0) return 0;
  const brackets = status === 'single' ? FEDERAL_TAX_BRACKETS_SINGLE : FEDERAL_TAX_BRACKETS_MFJ;
  let tax = 0;
  for (const b of brackets) {
    if (taxableIncome > b.min) {
      const taxableInBracket = Math.min(taxableIncome, b.max) - b.min;
      tax += taxableInBracket * b.rate;
    }
  }
  return tax;
}

// Default initial plan representing a typical prime-earning family planning retirement
export const defaultPlanData = {
  personal: {
    userName: "Alex & Jordan Taylor",
    currentAge: 52,
    retirementAge: 64,
    longevityAge: 92,
    filingStatus: "mfj", // 'mfj' or 'single'
    state: "CA",
    stateTaxRate: 0.065, // Effective state tax rate
  },
  accounts: {
    taxDeferred: 850000,    // Traditional 401k, Traditional IRA
    taxFree: 180000,        // Roth IRA, Roth 401k
    taxable: 340000,        // Brokerage, stocks, index funds
    cash: 75000,            // HYSA, Emergency cash
    realEstatePrimary: 850000, // Home value
    mortgageBalance: 240000,   // Outstanding mortgage
    mortgageMonthly: 2100,     // Principal + Interest
    mortgageYearsRemaining: 12,
    // Secondary Real Estate (Vacation / Investment Property)
    hasSecondaryProperty: true,
    secondaryPropertyType: "Vacation / Rental Property",
    realEstateSecondary: 420000,          // Secondary property market value
    mortgageSecondaryBalance: 160000,     // Outstanding secondary mortgage
    mortgageSecondaryMonthly: 1350,       // Monthly payment
    mortgageSecondaryYearsRemaining: 15,  // Years remaining on secondary mortgage
    secondaryRentalIncomeAnnual: 18000,   // Annual gross rental income (if rented)
  },
  income: {
    salary: 175000,          // Current gross income
    salaryGrowthRate: 0.025, // 2.5% annual wage increase
    annual401kContribution: 26000, // Employee + employer
    annualRothContribution: 7000,
    annualTaxableContribution: 10000,
    socialSecurityBenefitAt67: 38000, // Annual benefit at Full Retirement Age
    socialSecurityClaimAge: 67,       // Planned claim age
    pensionAnnual: 0,
    pensionStartAge: 65,
    otherIncome: 0,
  },
  expenses: {
    mustSpendAnnual: 74000,       // Fixed essential baseline
    likeToSpendAnnual: 24000,     // Discretionary: travel, dining, hobbies
    healthcarePreMedicare: 14000, // Annual medical/ACA before 65
    healthcarePostMedicare: 9200, // Medicare B/D/Medigap + out of pocket
    goGoRetirementYears: 8,       // First N years of retirement with higher travel
    goGoSpendMultiplier: 1.15,    // +15% travel boost during Go-Go
    slowGoSpendMultiplier: 0.90,  // -10% in mid-retirement
    noGoSpendMultiplier: 0.75,    // -25% late retirement discretionary
  },
  assumptions: {
    inflationRate: 0.026,         // 2.6% long term general inflation
    healthcareInflationRate: 0.045, // 4.5% medical cost inflation
    investmentReturnGeneral: 0.068, // 6.8% nominal expected return
    investmentVolatility: 0.125,  // 12.5% standard deviation for Monte Carlo
    housingAppreciationRate: 0.03, // 3% home price growth
  },
  rothExplorer: {
    annualConversionAmount: 35000,
    startAge: 64,
    endAge: 72,
    enabled: false
  }
};

/**
 * Deterministic Year-by-Year Financial Simulation
 */
export function simulatePlan(inputs, modifier = {}) {
  // Merge modifier for what-if scenarios
  const merged = JSON.parse(JSON.stringify(inputs));
  if (modifier.retirementAge !== undefined) merged.personal.retirementAge = modifier.retirementAge;
  if (modifier.ssClaimAge !== undefined) merged.income.socialSecurityClaimAge = modifier.ssClaimAge;
  if (modifier.inflationRate !== undefined) merged.assumptions.inflationRate = modifier.inflationRate;
  if (modifier.investmentReturn !== undefined) merged.assumptions.investmentReturnGeneral = modifier.investmentReturn;
  if (modifier.spendingChange !== undefined) {
    merged.expenses.mustSpendAnnual *= (1 + modifier.spendingChange);
    merged.expenses.likeToSpendAnnual *= (1 + modifier.spendingChange);
  }
  if (modifier.relocateStateTax !== undefined) merged.personal.stateTaxRate = modifier.relocateStateTax;
  if (modifier.rothConversion) {
    merged.rothExplorer.enabled = true;
    merged.rothExplorer.annualConversionAmount = modifier.rothConversion.amount;
    merged.rothExplorer.startAge = modifier.rothConversion.startAge;
    merged.rothExplorer.endAge = modifier.rothConversion.endAge;
  }

  const { personal, accounts, income, expenses, assumptions, rothExplorer } = merged;
  const startAge = personal.currentAge;
  const endAge = personal.longevityAge;
  const yearsToSimulate = endAge - startAge + 1;

  let currTaxDeferred = accounts.taxDeferred;
  let currTaxFree = accounts.taxFree;
  let currTaxable = accounts.taxable;
  let currCash = accounts.cash;
  let currHomeValue = accounts.realEstatePrimary || 0;
  let currMortgage = accounts.mortgageBalance || 0;
  let mortgageYearsLeft = accounts.mortgageYearsRemaining || 0;

  const hasSecondary = Boolean(accounts.hasSecondaryProperty);
  let currSecondaryValue = hasSecondary ? (accounts.realEstateSecondary || 0) : 0;
  let currSecondaryMortgage = hasSecondary ? (accounts.mortgageSecondaryBalance || 0) : 0;
  let secondaryMortgageYearsLeft = hasSecondary ? (accounts.mortgageSecondaryYearsRemaining || 0) : 0;
  const secondaryRentalBase = hasSecondary ? (accounts.secondaryRentalIncomeAnnual || 0) : 0;

  const projection = [];
  let cumulativeLifetimeTaxes = 0;
  let cumulativeTotalIncome = 0;
  let cumulativeTotalExpenses = 0;
  let fundedUntilAge = endAge;
  let isDepleted = false;

  for (let i = 0; i < yearsToSimulate; i++) {
    const age = startAge + i;
    const yearIndex = i;
    const calendarYear = new Date().getFullYear() + i;
    const isRetired = age >= personal.retirementAge;

    // Cumulative inflation factors
    const generalInflationFactor = Math.pow(1 + assumptions.inflationRate, yearIndex);
    const medicalInflationFactor = Math.pow(1 + assumptions.healthcareInflationRate, yearIndex);

    // 1. Incomes
    let earnedIncome = 0;
    if (!isRetired) {
      earnedIncome = income.salary * Math.pow(1 + income.salaryGrowthRate, yearIndex);
    }

    // Social Security (actuarial formula adjusted for inflation post-claim)
    let ssIncome = 0;
    if (age >= income.socialSecurityClaimAge) {
      const baseFactor = getSocialSecurityFactor(income.socialSecurityClaimAge);
      const claimYearInflation = Math.pow(1 + assumptions.inflationRate, age - income.socialSecurityClaimAge);
      ssIncome = income.socialSecurityBenefitAt67 * baseFactor * claimYearInflation;
    }

    // Pension
    let pensionIncome = 0;
    if (age >= income.pensionStartAge) {
      pensionIncome = income.pensionAnnual;
    }

    const otherIncome = income.otherIncome * generalInflationFactor;
    const rentalIncome = secondaryRentalBase * generalInflationFactor;
    const grossCashIncome = earnedIncome + ssIncome + pensionIncome + otherIncome + rentalIncome;

    // 2. Expenses
    let mustSpend = expenses.mustSpendAnnual * generalInflationFactor;
    let likeToSpend = expenses.likeToSpendAnnual * generalInflationFactor;

    // Apply retirement phase adjustments (Go-Go, Slow-Go, No-Go)
    if (isRetired) {
      const yearsInRetirement = age - personal.retirementAge;
      if (yearsInRetirement < expenses.goGoRetirementYears) {
        likeToSpend *= expenses.goGoSpendMultiplier;
      } else if (yearsInRetirement < expenses.goGoRetirementYears + 10) {
        likeToSpend *= expenses.slowGoSpendMultiplier;
      } else {
        likeToSpend *= expenses.noGoSpendMultiplier;
      }
    }

    // Mortgage Expenses (Primary + Secondary)
    let mortgagePaidThisYear = 0;
    if (mortgageYearsLeft > 0) {
      mortgagePaidThisYear = Math.min((accounts.mortgageMonthly || 0) * 12, currMortgage);
      currMortgage = Math.max(0, currMortgage - mortgagePaidThisYear * 0.75); // approx principal paydown
      mortgageYearsLeft--;
    }

    let secondaryMortgagePaidThisYear = 0;
    if (hasSecondary && secondaryMortgageYearsLeft > 0) {
      secondaryMortgagePaidThisYear = Math.min((accounts.mortgageSecondaryMonthly || 0) * 12, currSecondaryMortgage);
      currSecondaryMortgage = Math.max(0, currSecondaryMortgage - secondaryMortgagePaidThisYear * 0.75);
      secondaryMortgageYearsLeft--;
    }

    // Healthcare
    let healthcareCost = 0;
    if (age < 65) {
      healthcareCost = expenses.healthcarePreMedicare * medicalInflationFactor;
    } else {
      healthcareCost = expenses.healthcarePostMedicare * medicalInflationFactor;
    }

    const totalLivingExpense = mustSpend + likeToSpend + mortgagePaidThisYear + secondaryMortgagePaidThisYear + healthcareCost;

    // 3. RMDs from Tax-Deferred
    const rmdDivisor = getRMDDivisor(age);
    const rmdAmount = rmdDivisor > 0 ? (currTaxDeferred / rmdDivisor) : 0;

    // 4. Roth Conversions
    let rothConversionAmount = 0;
    if (rothExplorer && rothExplorer.enabled && age >= rothExplorer.startAge && age <= rothExplorer.endAge) {
      rothConversionAmount = Math.min(rothExplorer.annualConversionAmount, currTaxDeferred);
    }

    // 5. Taxes Calculation
    // Ordinary income for tax = Earned Income + 85% of Social Security + Pension + RMD + Roth Conversion
    const taxableSS = ssIncome * 0.85;
    const ordinaryGrossIncome = earnedIncome + taxableSS + pensionIncome + rmdAmount + rothConversionAmount;

    // Standard deduction with senior bonus if age 65+
    let standardDeduction = personal.filingStatus === 'single' ? STANDARD_DEDUCTION.single : STANDARD_DEDUCTION.mfj;
    if (age >= 65) {
      standardDeduction += personal.filingStatus === 'single' ? STANDARD_DEDUCTION.seniorBonus : (STANDARD_DEDUCTION.seniorBonus * 2);
    }
    standardDeduction *= generalInflationFactor;

    const federalTaxableIncome = Math.max(0, ordinaryGrossIncome - standardDeduction);
    const federalTax = computeFederalIncomeTax(federalTaxableIncome, personal.filingStatus);
    const stateTax = Math.max(0, (ordinaryGrossIncome - standardDeduction * 0.5) * personal.stateTaxRate);
    const totalTaxes = federalTax + stateTax;
    cumulativeLifetimeTaxes += totalTaxes;

    const totalOutflows = totalLivingExpense + totalTaxes;
    cumulativeTotalExpenses += totalOutflows;
    cumulativeTotalIncome += grossCashIncome;

    // 6. Savings Contributions or Portfolio Withdrawals
    let taxDeferredContribution = 0;
    let taxFreeContribution = 0;
    let taxableContribution = 0;

    let netCashFlow = grossCashIncome + rmdAmount - totalOutflows;

    if (!isRetired) {
      // Working years: add configured annual savings
      taxDeferredContribution = income.annual401kContribution * generalInflationFactor;
      taxFreeContribution = income.annualRothContribution * generalInflationFactor;
      taxableContribution = income.annualTaxableContribution * generalInflationFactor;

      currTaxDeferred += taxDeferredContribution;
      currTaxFree += taxFreeContribution;
      currTaxable += taxableContribution;
    }

    // Process Roth conversion transfer
    if (rothConversionAmount > 0) {
      currTaxDeferred -= rothConversionAmount;
      currTaxFree += rothConversionAmount;
    }

    // Process RMD withdrawal from tax-deferred
    if (rmdAmount > 0) {
      currTaxDeferred = Math.max(0, currTaxDeferred - rmdAmount);
      // RMD was counted in cash income; net cash flow handles the distribution
    }

    // Manage Portfolio Deficit / Surplus
    let withdrawalTaxable = 0;
    let withdrawalTaxDeferred = 0;
    let withdrawalTaxFree = 0;

    if (netCashFlow < 0) {
      // Need to withdraw from investments
      let needed = Math.abs(netCashFlow);

      // 1. From Cash first (maintain buffer)
      if (currCash > 25000) {
        const fromCash = Math.min(needed, currCash - 25000);
        currCash -= fromCash;
        needed -= fromCash;
      }

      // 2. From Taxable Brokerage
      if (needed > 0 && currTaxable > 0) {
        withdrawalTaxable = Math.min(needed, currTaxable);
        currTaxable -= withdrawalTaxable;
        needed -= withdrawalTaxable;
      }

      // 3. From Tax-Deferred accounts
      if (needed > 0 && currTaxDeferred > 0) {
        // Must account for ordinary tax drag on extra withdrawal (~18%)
        const grossNeeded = needed / 0.82;
        withdrawalTaxDeferred = Math.min(grossNeeded, currTaxDeferred);
        currTaxDeferred -= withdrawalTaxDeferred;
        needed = Math.max(0, needed - withdrawalTaxDeferred * 0.82);
      }

      // 4. From Tax-Free Roth
      if (needed > 0 && currTaxFree > 0) {
        withdrawalTaxFree = Math.min(needed, currTaxFree);
        currTaxFree -= withdrawalTaxFree;
        needed -= withdrawalTaxFree;
      }

      if (needed > 1000 && !isDepleted) {
        isDepleted = true;
        fundedUntilAge = age;
      }
    } else {
      // Surplus cash flow: reinvest in taxable
      currTaxable += netCashFlow;
    }

    // 7. Investment Returns & Real Estate Growth
    const nominalReturn = assumptions.investmentReturnGeneral;
    currTaxDeferred *= (1 + nominalReturn);
    currTaxFree *= (1 + nominalReturn);
    currTaxable *= (1 + nominalReturn * 0.88); // modest tax drag on dividends/growth
    currCash *= (1 + assumptions.inflationRate * 0.8); // HYSA pace
    currHomeValue *= (1 + assumptions.housingAppreciationRate);
    if (hasSecondary) {
      currSecondaryValue *= (1 + assumptions.housingAppreciationRate);
    }

    const liquidPortfolio = Math.max(0, currTaxDeferred + currTaxFree + currTaxable + currCash);
    const primaryHomeEquity = Math.max(0, currHomeValue - currMortgage);
    const secondaryHomeEquity = Math.max(0, currSecondaryValue - currSecondaryMortgage);
    const totalHomeEquity = primaryHomeEquity + secondaryHomeEquity;
    const totalNetWorth = liquidPortfolio + totalHomeEquity;

    projection.push({
      age,
      calendarYear,
      isRetired,
      earnedIncome: Math.round(earnedIncome),
      socialSecurity: Math.round(ssIncome),
      pension: Math.round(pensionIncome),
      rmd: Math.round(rmdAmount),
      totalGrossIncome: Math.round(grossCashIncome + rmdAmount),
      mustSpend: Math.round(mustSpend),
      likeToSpend: Math.round(likeToSpend),
      mortgage: Math.round(mortgagePaidThisYear + secondaryMortgagePaidThisYear),
      primaryMortgage: Math.round(mortgagePaidThisYear),
      secondaryMortgage: Math.round(secondaryMortgagePaidThisYear),
      healthcare: Math.round(healthcareCost),
      totalLivingExpense: Math.round(totalLivingExpense),
      taxes: Math.round(totalTaxes),
      totalOutflow: Math.round(totalOutflows),
      netCashFlow: Math.round(netCashFlow),
      rothConversion: Math.round(rothConversionAmount),
      taxDeferred: Math.round(currTaxDeferred),
      taxFree: Math.round(currTaxFree),
      taxable: Math.round(currTaxable),
      cash: Math.round(currCash),
      liquidPortfolio: Math.round(liquidPortfolio),
      primaryHomeValue: Math.round(currHomeValue),
      primaryHomeEquity: Math.round(primaryHomeEquity),
      secondaryHomeValue: Math.round(currSecondaryValue),
      secondaryHomeEquity: Math.round(secondaryHomeEquity),
      homeEquity: Math.round(totalHomeEquity),
      totalNetWorth: Math.round(totalNetWorth),
      isFunded: !isDepleted
    });
  }

  // Summary Metrics
  const retirementYearRow = projection.find(p => p.age === personal.retirementAge) || projection[0];
  const age85Row = projection.find(p => p.age === 85) || projection[projection.length - 1];
  const finalRow = projection[projection.length - 1];

  return {
    projection,
    fundedUntilAge: isDepleted ? fundedUntilAge : endAge,
    isFullyFunded: !isDepleted,
    netWorthAtRetirement: retirementYearRow.totalNetWorth,
    liquidAtRetirement: retirementYearRow.liquidPortfolio,
    netWorthAt85: age85Row.totalNetWorth,
    finalNetWorth: finalRow.totalNetWorth,
    cumulativeLifetimeTaxes: Math.round(cumulativeLifetimeTaxes),
    cumulativeTotalExpenses: Math.round(cumulativeTotalExpenses),
    cumulativeTotalIncome: Math.round(cumulativeTotalIncome),
  };
}

/**
 * Monte Carlo Simulation Engine (1,000 statistical trials with sequence of returns risk)
 */
export function runMonteCarlo(inputs, trialsCount = 1000) {
  const { personal, accounts, income, expenses, assumptions } = inputs;
  const startAge = personal.currentAge;
  const endAge = personal.longevityAge;
  const years = endAge - startAge + 1;
  const meanReturn = assumptions.investmentReturnGeneral;
  const stdDev = assumptions.investmentVolatility;

  let successfulTrials = 0;
  // Track balances year by year to extract percentiles
  const yearlyBalances = Array.from({ length: years }, () => []);

  // Box-Muller transform for normal distribution
  function randomNormal(mean, sigma) {
    let u1 = 0, u2 = 0;
    while (u1 === 0) u1 = Math.random();
    while (u2 === 0) u2 = Math.random();
    const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
    return mean + z * sigma;
  }

  for (let t = 0; t < trialsCount; t++) {
    let portfolio = accounts.taxDeferred + accounts.taxFree + accounts.taxable + accounts.cash;
    let survived = true;

    for (let y = 0; y < years; y++) {
      const age = startAge + y;
      const isRetired = age >= personal.retirementAge;
      const inf = Math.pow(1 + assumptions.inflationRate, y);

      // Incomes
      let inc = 0;
      if (!isRetired) {
        inc += income.salary * Math.pow(1 + income.salaryGrowthRate, y);
      }
      if (age >= income.socialSecurityClaimAge) {
        const factor = getSocialSecurityFactor(income.socialSecurityClaimAge);
        inc += income.socialSecurityBenefitAt67 * factor * Math.pow(1 + assumptions.inflationRate, age - income.socialSecurityClaimAge);
      }
      if (age >= income.pensionStartAge) inc += income.pensionAnnual;
      if (accounts.hasSecondaryProperty && accounts.secondaryRentalIncomeAnnual) {
        inc += accounts.secondaryRentalIncomeAnnual * inf;
      }

      // Expenses
      let exp = (expenses.mustSpendAnnual + expenses.likeToSpendAnnual) * inf;
      if (isRetired) {
        const retYears = age - personal.retirementAge;
        if (retYears < expenses.goGoRetirementYears) exp *= expenses.goGoSpendMultiplier;
        else if (retYears < expenses.goGoRetirementYears + 10) exp *= expenses.slowGoSpendMultiplier;
        else exp *= expenses.noGoSpendMultiplier;
      }
      // Medical & estimated taxes
      const med = (age < 65 ? expenses.healthcarePreMedicare : expenses.healthcarePostMedicare) * Math.pow(1 + assumptions.healthcareInflationRate, y);
      const estTax = isRetired ? Math.max(0, (exp + med - inc) * 0.12) : income.salary * 0.18;
      const totalOut = exp + med + estTax;

      // Cash flow delta
      const netDelta = inc - totalOut;

      if (!isRetired) {
        portfolio += (income.annual401kContribution + income.annualRothContribution + income.annualTaxableContribution) * inf;
      }

      portfolio += netDelta;

      if (portfolio <= 0) {
        portfolio = 0;
        survived = false;
      } else {
        // Market return shock for the year
        const annualReturn = randomNormal(meanReturn, stdDev);
        portfolio *= (1 + annualReturn);
      }

      yearlyBalances[y].push(portfolio);
    }

    if (survived && portfolio > 0) {
      successfulTrials++;
    }
  }

  // Calculate percentiles for each year
  const percentiles = yearlyBalances.map((balances, idx) => {
    balances.sort((a, b) => a - b);
    const p10 = balances[Math.floor(trialsCount * 0.10)];
    const p25 = balances[Math.floor(trialsCount * 0.25)];
    const p50 = balances[Math.floor(trialsCount * 0.50)]; // Median
    const p75 = balances[Math.floor(trialsCount * 0.75)];
    const p90 = balances[Math.floor(trialsCount * 0.90)];
    return {
      age: startAge + idx,
      p10: Math.round(p10),
      p25: Math.round(p25),
      p50: Math.round(p50),
      p75: Math.round(p75),
      p90: Math.round(p90),
    };
  });

  const successRate = Math.round((successfulTrials / trialsCount) * 100);

  return {
    successRate,
    trialsCount,
    percentiles,
    grade: successRate >= 90 ? 'Excellent' : successRate >= 80 ? 'Strong' : successRate >= 70 ? 'Moderate' : 'At Risk',
    color: successRate >= 85 ? '#158F60' : successRate >= 70 ? '#E6A23C' : '#D9534F'
  };
}

/**
 * Pre-defined scenario templates for side-by-side comparison
 */
export const SCENARIOS = [
  {
    id: 'baseline',
    name: 'Baseline Plan',
    description: 'Current trajectory with planned retirement age & assumptions',
    modifier: {}
  },
  {
    id: 'early_retirement',
    name: 'Early Retirement (Age 60)',
    description: 'Retire 4 years earlier at age 60; spend more travel years',
    modifier: { retirementAge: 60, spendingChange: 0.05 }
  },
  {
    id: 'social_security_70',
    name: 'Delay Social Security to 70',
    description: 'Maximize lifetime guaranteed inflation-protected benefit (+24%)',
    modifier: { ssClaimAge: 70 }
  },
  {
    id: 'high_inflation',
    name: 'High Inflation Stress Test',
    description: 'Sustained 4.2% inflation and higher healthcare costs',
    modifier: { inflationRate: 0.042 }
  },
  {
    id: 'bear_market',
    name: 'Prolonged Bear Market',
    description: 'Subdued 4.5% nominal return across the portfolio',
    modifier: { investmentReturn: 0.045 }
  },
  {
    id: 'downsizing_relocation',
    name: 'Relocate to Low-Tax State',
    description: 'Move to zero income tax state (e.g., NV, TX, FL) & reduce living costs by 10%',
    modifier: { relocateStateTax: 0.0, spendingChange: -0.10 }
  }
];

/**
 * JB AI Coach rules & advice responses based on actual plan state
 */
export function generateCoachInsights(planInputs, simulationResult, mcResult) {
  const insights = [];
  const { personal, accounts, income } = planInputs;

  // 1. Success Rate Insight
  if (mcResult.successRate >= 85) {
    insights.push({
      type: 'success',
      title: 'Strong Financial Foundation',
      category: 'Plan Health',
      message: `Your plan has a ${mcResult.successRate}% probability of success through age ${personal.longevityAge}. You have substantial cushion for unexpected market volatility.`,
      action: 'Explore retiring 1-2 years earlier or expanding travel goals.'
    });
  } else {
    insights.push({
      type: 'warning',
      title: 'Plan Vulnerability Detected',
      category: 'Plan Health',
      message: `Your probability of success is ${mcResult.successRate}%. In historical down markets, portfolio depletion occurs around age ${simulationResult.fundedUntilAge}.`,
      action: 'Consider adjusting retirement age to 66 or reducing discretionary spending.'
    });
  }

  // 2. Roth Conversion Gap Window
  const gapYears = 73 - personal.retirementAge;
  if (gapYears > 2 && accounts.taxDeferred > 400000) {
    insights.push({
      type: 'opportunity',
      title: 'Prime Roth Conversion Window',
      category: 'Tax Optimization',
      message: `You have an optimal ${gapYears}-year window between retirement at ${personal.retirementAge} and RMDs at age 73. Converting tax-deferred balances in lower tax brackets can save tens of thousands in lifetime taxes.`,
      action: 'Open Roth Explorer to model filling the 12% or 22% bracket.'
    });
  }

  // 3. Social Security Strategy
  if (income.socialSecurityClaimAge < 70) {
    const boost = Math.round((getSocialSecurityFactor(70) - getSocialSecurityFactor(income.socialSecurityClaimAge)) * 100);
    insights.push({
      type: 'tip',
      title: 'Social Security Longevity Hedge',
      category: 'Guaranteed Income',
      message: `Claiming Social Security at 70 instead of ${income.socialSecurityClaimAge} increases your annual guaranteed COLA-adjusted benefit by approximately ${boost}%.`,
      action: 'Compare the Delay Social Security scenario.'
    });
  }

  // 4. Asset Location & Taxable Liquidity
  const liquidTotal = accounts.taxDeferred + accounts.taxFree + accounts.taxable + accounts.cash;
  const taxableRatio = accounts.taxable / (liquidTotal || 1);
  if (taxableRatio < 0.15) {
    insights.push({
      type: 'neutral',
      title: 'Taxable Liquidity Flexibility',
      category: 'Account Diversification',
      message: `Most of your wealth is locked in tax-advantaged accounts. Having more taxable brokerage liquidity provides tax-efficient flexibility for early retirement pre-59½.`,
      action: 'Review annual taxable savings contribution.'
    });
  }

  return insights;
}
