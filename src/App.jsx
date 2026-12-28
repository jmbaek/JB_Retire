import React, { useState, useMemo, useEffect } from 'react';
import './styles/theme.css';
import Header from './components/Header';
import DashboardOverview from './components/DashboardOverview';
import MyPlanInputs from './components/MyPlanInputs';
import ProjectionsView from './components/ProjectionsView';
import MonteCarloView from './components/MonteCarloView';
import RothExplorerView from './components/RothExplorerView';
import ScenariosView from './components/ScenariosView';
import AICoachView from './components/AICoachView';
import MedicareGuideView from './components/MedicareGuideView';
import ReportModal from './components/ReportModal';
import { CheckCircle2 } from 'lucide-react';

import { 
  defaultPlanData, 
  simulatePlan, 
  runMonteCarlo, 
  SCENARIOS, 
  generateCoachInsights 
} from './engine/plannerEngine';

const STORAGE_KEY_PLAN = 'jb_planner_saved_default_plan';
const STORAGE_KEY_TIMESTAMP = 'jb_planner_saved_at';
const VALID_TABS = new Set([
  'overview',
  'my-plan',
  'projections',
  'monte-carlo',
  'roth-explorer',
  'scenarios',
  'medicare',
  'ai-coach',
]);

function getTabFromLocation() {
  if (typeof window === 'undefined') return 'overview';
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return VALID_TABS.has(slug) ? slug : 'overview';
}

export default function App() {
  // Load saved plan from localStorage on launch, otherwise fallback to defaultPlanData
  const [planInputs, setPlanInputs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PLAN);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load saved plan from storage', e);
    }
    return defaultPlanData;
  });

  const [lastSavedAt, setLastSavedAt] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_TIMESTAMP) || null;
    } catch (e) {
      return null;
    }
  });

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);

  const [activeTab, setActiveTabState] = useState(getTabFromLocation);
  const [activeScenarioId, setActiveScenarioId] = useState('baseline');
  const [isReportOpen, setIsReportOpen] = useState(false);

  const setActiveTab = (tab) => {
    const nextTab = VALID_TABS.has(tab) ? tab : 'overview';
    setActiveTabState(nextTab);
    if (typeof window !== 'undefined') {
      const targetPath = nextTab === 'overview' ? '/' : `/${nextTab}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ tab: nextTab }, '', targetPath);
      }
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setActiveTabState(getTabFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Active scenario modifier
  const activeScenario = SCENARIOS.find(s => s.id === activeScenarioId) || SCENARIOS[0];

  // Core Simulation & Monte Carlo calculations
  const simResult = useMemo(() => {
    return simulatePlan(planInputs, activeScenario.modifier);
  }, [planInputs, activeScenario]);

  const [mcResult, setMcResult] = useState(() => runMonteCarlo(planInputs, 1000));

  // Re-run Monte Carlo when inputs or scenario changes
  const handleRunMonteCarlo = (customInputs = planInputs) => {
    const res = runMonteCarlo(customInputs, 1000);
    setMcResult(res);
  };

  // Generate Digital Coach Insights
  const insights = useMemo(() => {
    return generateCoachInsights(planInputs, simResult, mcResult);
  }, [planInputs, simResult, mcResult]);

  // Update specific plan field
  const handleUpdatePlan = (category, field, value) => {
    setHasUnsavedChanges(true);
    setPlanInputs(prev => {
      const updated = {
        ...prev,
        [category]: {
          ...prev[category],
          [field]: value
        }
      };
      return updated;
    });
  };

  // Save current values as the new default
  const handleSavePlan = () => {
    try {
      localStorage.setItem(STORAGE_KEY_PLAN, JSON.stringify(planInputs));
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      const dateStr = now.toLocaleDateString([], { month: 'short', day: 'numeric' });
      const formatted = `${dateStr}, ${timeStr}`;
      localStorage.setItem(STORAGE_KEY_TIMESTAMP, formatted);
      setLastSavedAt(formatted);
      setHasUnsavedChanges(false);

      // Trigger visual toast
      setShowSaveToast(true);
      setTimeout(() => {
        setShowSaveToast(false);
      }, 3200);
    } catch (err) {
      console.error('Failed to save default plan', err);
    }
  };

  // Reset to saved default values
  const handleResetToSaved = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PLAN);
      if (saved) {
        const parsed = JSON.parse(saved);
        setPlanInputs(parsed);
        setHasUnsavedChanges(false);
        setActiveScenarioId('baseline');
        handleRunMonteCarlo(parsed);
        return;
      }
    } catch (e) {
      console.error(e);
    }
    handleResetToOriginal();
  };

  // Restore factory original sample template
  const handleResetToOriginal = () => {
    try {
      localStorage.removeItem(STORAGE_KEY_PLAN);
      localStorage.removeItem(STORAGE_KEY_TIMESTAMP);
    } catch (e) {
      console.error(e);
    }
    setPlanInputs(defaultPlanData);
    setLastSavedAt(null);
    setHasUnsavedChanges(false);
    setActiveScenarioId('baseline');
    handleRunMonteCarlo(defaultPlanData);
  };

  return (
    <div className="app-container">
      {/* Top Header & Tab Navigation */}
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        planInputs={planInputs}
        onReset={handleResetToSaved}
        onResetToOriginal={handleResetToOriginal}
        onSavePlan={handleSavePlan}
        hasUnsavedChanges={hasUnsavedChanges}
        lastSavedAt={lastSavedAt}
        mcResult={mcResult}
        activeScenarioId={activeScenarioId}
        setActiveScenarioId={setActiveScenarioId}
        scenarios={SCENARIOS}
        onOpenReport={() => setIsReportOpen(true)}
      />

      {/* Main Tab Views */}
      <main className="main-wrapper">
        {activeTab === 'overview' && (
          <DashboardOverview 
            planInputs={planInputs}
            simResult={simResult}
            mcResult={mcResult}
            insights={insights}
            setActiveTab={setActiveTab}
            onUpdatePlan={handleUpdatePlan}
          />
        )}

        {activeTab === 'my-plan' && (
          <MyPlanInputs 
            planInputs={planInputs}
            onUpdatePlan={handleUpdatePlan}
            onSavePlan={handleSavePlan}
            hasUnsavedChanges={hasUnsavedChanges}
            lastSavedAt={lastSavedAt}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'projections' && (
          <ProjectionsView 
            planInputs={planInputs}
            simResult={simResult}
          />
        )}

        {activeTab === 'monte-carlo' && (
          <MonteCarloView 
            planInputs={planInputs}
            mcResult={mcResult}
            onRunSimulation={() => handleRunMonteCarlo(planInputs)}
            onUpdatePlan={handleUpdatePlan}
          />
        )}

        {activeTab === 'roth-explorer' && (
          <RothExplorerView 
            planInputs={planInputs}
            onUpdatePlan={handleUpdatePlan}
          />
        )}

        {activeTab === 'scenarios' && (
          <ScenariosView 
            planInputs={planInputs}
            scenarios={SCENARIOS}
            activeScenarioId={activeScenarioId}
            setActiveScenarioId={setActiveScenarioId}
            onApplyScenario={(scId) => setActiveScenarioId(scId)}
          />
        )}

        {activeTab === 'medicare' && (
          <MedicareGuideView 
            planInputs={planInputs}
            onUpdatePlan={handleUpdatePlan}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'ai-coach' && (
          <AICoachView 
            planInputs={planInputs}
            simResult={simResult}
            mcResult={mcResult}
            insights={insights}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Footer */}
      <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-color)', padding: '24px 28px', marginTop: 'auto', textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontWeight: 800, color: 'var(--color-brand-teal-dark)' }}>JB Retirement Platform</span>
            <span>•</span>
            <span>Comprehensive Financial & Monte Carlo Modeling</span>
          </div>
          <div>
            Built with deterministic cash flow models, IRS Uniform Lifetime Tables, and stochastic sequence risk simulation.
          </div>
        </div>
      </footer>

      {/* Printable Executive Report Modal */}
      {isReportOpen && (
        <ReportModal 
          planInputs={planInputs}
          simResult={simResult}
          mcResult={mcResult}
          onClose={() => setIsReportOpen(false)}
        />
      )}

      {/* Save Confirmation Toast */}
      {showSaveToast && (
        <div className="save-toast-notification">
          <CheckCircle2 size={20} color="var(--color-brand-mint)" />
          <span>Plan saved as your new default values!</span>
        </div>
      )}
    </div>
  );
}
