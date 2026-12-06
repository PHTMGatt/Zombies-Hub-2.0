import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import '@fontsource/rajdhani/latin-700.css';
import NotFound from '../../../shared/ui/NotFound';
import BackToStep from '../../../shared/guide/BackToStep';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import MainGuide from '../src/pages/MainGuide';
import ValveSolver from '../src/pages/ValveSolver';
import TrophyChallenges from '../src/pages/TrophyChallenges';
import BossFight from '../src/pages/BossFight';
import gorodGuideSteps from '../src/data/gorodGuideSteps';
import '../src/styles/Global.css';

/*
 * Love and War needs four tabs (Bryen 2026-11-17: the egg shapes the guide, max 5 tabs, no Step details):
 * Guide (every step with its glance facts), Valves (the solver), Trophies + Challenges, Boss Fight.
 * Old links keep working: /step-details lands on the guide (its #step-N on that step), /buildables (its parts are steps 1-4) lands on step 1.
 */
const BASE = '/maps/gorod-krovi';

// The old Step details tab (#step-N) folded into the guide: an old link lands on its step, like Mob and Zetsubou.
function StepDetailsRedirect() {
  const { hash } = useLocation();
  const step = gorodGuideSteps[Number(hash.match(/^#step-(\d+)$/)?.[1]) - 1];
  return <Navigate to={`${BASE}${step ? `#${step.id}` : ''}`} replace />;
}

export default function GorodRoutes() {
  return (
    <section className="map-module gorod-module">
      <Header />
      <div className="gorod-content">
        <BackToStep guidePath="/maps/gorod-krovi" steps={gorodGuideSteps} className="guide-back-to-step gk-back" />
        <Routes>
          <Route index element={<MainGuide />} />
          <Route path="valves" element={<ValveSolver />} />
          <Route path="trophies" element={<TrophyChallenges />} />
          <Route path="boss" element={<BossFight />} />
          <Route path="step-details" element={<StepDetailsRedirect />} />
          <Route path="buildables" element={<Navigate to="/maps/gorod-krovi#shield" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </section>
  );
}
