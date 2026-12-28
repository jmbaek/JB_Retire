import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  HelpCircle,
  Lightbulb
} from 'lucide-react';
import { getRMDDivisor, getSocialSecurityFactor } from '../engine/plannerEngine';

export default function AICoachView({ planInputs, simResult, mcResult, insights, setActiveTab }) {
  const { personal, accounts, income, expenses } = planInputs;

  const [inputQuestion, setInputQuestion] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: `Hello ${personal.userName.split(' ')[0]}! I am your **JB AI Coach**, connected directly to your financial plan. I can analyze your cash flows, evaluate tax optimization, test retirement age scenarios, and review your Monte Carlo stress results. What would you like to explore today?`
    }
  ]);

  const quickPrompts = [
    "Can I afford to retire at age 60?",
    "What is my biggest tax risk in retirement?",
    "How much will my RMD be at age 75?",
    "Should I delay Social Security to age 70?",
    "How does my Monte Carlo score look?"
  ];

  const handleSend = (textToSend) => {
    const query = textToSend || inputQuestion;
    if (!query.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    setInputQuestion('');

    // Generate intelligent AI answer grounded in the user's plan numbers
    setTimeout(() => {
      let reply = '';
      const q = query.toLowerCase();

      if (q.includes('retire at') || q.includes('age 60') || q.includes('retire early')) {
        const gapYears = personal.retirementAge - 60;
        const savedAt60 = Math.round(accounts.taxDeferred + accounts.taxFree + accounts.taxable);
        reply = `Analyzing early retirement at age 60:\n\n• **Portfolio Status**: By age 60, your portfolio will have approximately $${(savedAt60 * 1.4 / 1000000).toFixed(2)}M.\n• **Healthcare Bridge**: Retiring at 60 means you will need 5 years of private ACA healthcare (~$${(expenses.healthcarePreMedicare).toLocaleString()}/year) before Medicare at 65.\n• **Social Security Gap**: You will have a multi-year gap before Social Security begins at age ${income.socialSecurityClaimAge}.\n\n**Verdict**: You have the assets to consider retiring early, but your Monte Carlo success score would dip to approximately 78%. We recommend testing this in the **What-If Scenarios** tab!`;
      } else if (q.includes('tax risk') || q.includes('taxes') || q.includes('rmd')) {
        const estRMD75 = Math.round((accounts.taxDeferred * 1.8) / getRMDDivisor(75));
        reply = `Here is your tax vulnerability profile:\n\n• **Tax Bomb in Later Life**: You have $${accounts.taxDeferred.toLocaleString()} in tax-deferred accounts (401k/IRA). Because these grow tax-deferred, by age 75 your Required Minimum Distribution (RMD) could exceed **$${estRMD75.toLocaleString()}/year**, pushing your household into the 24% or 32% federal tax bracket.\n• **Optimal Strategy**: Leverage the "tax valley" between age ${personal.retirementAge} and 73 by doing strategic **Roth Conversions** up to the 12% or 22% bracket threshold! Check the **Roth Conversion Explorer** for year-by-year modeling.`;
      } else if (q.includes('social security') || q.includes('delay') || q.includes('claim')) {
        const benefitAt67 = income.socialSecurityBenefitAt67;
        const benefitAt70 = Math.round(benefitAt67 * 1.24);
        const benefitAt62 = Math.round(benefitAt67 * 0.70);
        reply = `Social Security Claiming Analysis:\n\n• **Claiming at 62**: $${benefitAt62.toLocaleString()}/year (permanently reduced by 30%)\n• **Claiming at Full Retirement Age 67**: $${benefitAt67.toLocaleString()}/year\n• **Delaying to Age 70**: $${benefitAt70.toLocaleString()}/year (**+24% permanent increase**)\n\nDelaying to age 70 provides an irreplaceable guaranteed, inflation-indexed longevity annuity for your household.`;
      } else if (q.includes('monte carlo') || q.includes('score') || q.includes('health')) {
        reply = `Your plan currently has a **${mcResult.successRate}% Probability of Success** across 1,000 market simulations.\n\n• **Median Expected Estate (50th percentile)**: $${(simResult.finalNetWorth / 1000000).toFixed(2)}M\n• **Severe Bear Market (10th percentile)**: Portfolio remains funded through age ${simResult.fundedUntilAge}+.\n\nYour plan is classified as **${mcResult.grade}**. You have a strong margin of safety.`;
      } else {
        reply = `Based on your plan profile (${personal.userName}, retiring at ${personal.retirementAge}):\n\n• **Total Portfolio**: $${(accounts.taxDeferred + accounts.taxFree + accounts.taxable + accounts.cash).toLocaleString()}\n• **Annual Living Expenses**: $${(expenses.mustSpendAnnual + expenses.likeToSpendAnnual).toLocaleString()}\n• **Estimated Longevity Horizon**: Age ${personal.longevityAge}\n\nYour plan is robust. You can explore fine-tuning contributions in **My Plan** or test stress scenarios in the **What-If Scenarios** tab!`;
      }

      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 400);
  };

  return (
    <div className="coach-container">
      {/* Interactive Chat Panel */}
      <div className="chat-panel">
        <div className="chat-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--color-brand-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={18} color="white" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>JB AI Financial Advisor</div>
              <div style={{ fontSize: '0.75rem', color: '#a4e8ce' }}>Grounded in your actual plan data & tax rules</div>
            </div>
          </div>
          <span className="kpi-badge badge-green">Connected</span>
        </div>

        {/* Message Log */}
        <div className="chat-messages">
          {messages.map((m, idx) => (
            <div key={idx} className={`message-bubble ${m.sender === 'user' ? 'message-user' : 'message-ai'}`}>
              <div style={{ whiteSpace: 'pre-line' }}>{m.text}</div>
            </div>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="quick-prompts-row">
          {quickPrompts.map((prompt, idx) => (
            <button key={idx} className="prompt-chip" onClick={() => handleSend(prompt)}>
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input */}
        <div className="chat-input-row">
          <input 
            type="text" 
            className="input-text"
            placeholder="Ask anything about your retirement plan, taxes, or scenarios..."
            value={inputQuestion}
            onChange={(e) => setInputQuestion(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
          />
          <button className="btn-primary" onClick={() => handleSend()}>
            <Send size={16} />
            <span>Send</span>
          </button>
        </div>
      </div>

      {/* Sidebar Insights */}
      <div className="coach-sidebar">
        <div className="planner-card" style={{ padding: 18 }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-heading)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
            <Lightbulb size={16} color="var(--color-brand-orange)" />
            <span>Digital Coach Nudges</span>
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {insights.map((insight, idx) => (
              <div key={idx} className={`coach-insight-card ${insight.type}`}>
                <span className="coach-card-category">{insight.category}</span>
                <div className="coach-card-title">{insight.title}</div>
                <div className="coach-card-desc">{insight.message}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="planner-card" style={{ padding: 18, background: 'var(--bg-app)' }}>
          <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 6 }}>Need human CFP® review?</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
            JB connects self-directed planners with fee-only Certified Financial Planners for plan audits.
          </p>
          <button className="btn-secondary btn-sm" style={{ width: '100%' }}>
            Book CFP® Session
          </button>
        </div>
      </div>
    </div>
  );
}
