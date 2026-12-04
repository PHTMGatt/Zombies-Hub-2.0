import React from 'react';
import '@fontsource/rajdhani/latin-600.css';
import '@fontsource/rajdhani/latin-700.css';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import NotFound from '../../../shared/ui/NotFound';
import BackToStep from '../../../shared/guide/BackToStep';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import MainGuide from '../src/pages/MainGuide';
import BowPage from '../src/pages/BowPage';
import deGuideSteps from '../src/data/deGuideSteps';
// Griffin Castle key art (the repo's own, read-only import from the hub): darkened behind the whole guide.
import castleBackdrop from '../../../apps/hub/src/assets/images/Featured/DE.webp';
import '../src/styles/global.css';

/*
 * Five tabs from the egg (Bryen 2026-11-17, max 5): the Main Guide and the Storm, Fire, Wolf and Void quests.
 * The old tabs keep working: each sends the reader to the Main Guide step that now holds its facts
 * (Bows -> step 2, Base bow -> 1, Gear -> 3, Wisps -> 4, Boss -> 11; Step details #step-N -> step N).
 */
const BASE = '/maps/der-eisendrache';

function StepDetailsRedirect() {
  const { hash } = useLocation();
  const number = Number(/^#step-(\d+)$/.exec(hash)?.[1]);
  const step = deGuideSteps[number - 1];
  return <Navigate to={step ? `${BASE}#${step.id}` : BASE} replace />;
}

export default function DerEisendracheRoutes() {
  return (
    <section className="map-module de-module" style={{ '--de-backdrop': `url(${castleBackdrop})` }}>
      <Header />
      <div className="de-page-shell">
        <BackToStep guidePath={BASE} steps={deGuideSteps} className="guide-back-to-step de-back" />
        <Routes>
          <Route index element={<MainGuide />} />
          <Route path="bows">
            <Route index element={<Navigate to={`${BASE}#upgrade-bow`} replace />} />
            <Route path="base" element={<Navigate to={`${BASE}#base-bow`} replace />} />
            <Route path="electric" element={<BowPage bow="storm" />} />
            <Route path="fire" element={<BowPage bow="fire" />} />
            <Route path="wolf" element={<BowPage bow="wolf" />} />
            <Route path="void" element={<BowPage bow="void" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="wisps" element={<Navigate to={`${BASE}#first-wisps`} replace />} />
          <Route path="parts" element={<Navigate to={`${BASE}#gear`} replace />} />
          <Route path="boss" element={<Navigate to={`${BASE}#keeper-boss`} replace />} />
          <Route path="step-details" element={<StepDetailsRedirect />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </section>
  );
}
