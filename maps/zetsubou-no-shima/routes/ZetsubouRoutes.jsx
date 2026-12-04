import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import '@fontsource/rajdhani/latin-700.css';
import NotFound from '../../../shared/ui/NotFound';
import BackToStep from '../../../shared/guide/BackToStep';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import MainGuide from '../src/pages/MainGuide';
import Skull from '../src/pages/Skull';
import Buildables from '../src/pages/Buildables';
import Cogs from '../src/pages/Cogs';
import ElevatorBattle from '../src/pages/ElevatorBattle';
import zetsGuideSteps from '../src/data/zetsGuideSteps';
import '../src/styles/Global.css';

const BASE = '/maps/zetsubou-no-shima';

// The old Step details tab (#step-N) folded into the main guide (decision:no-step-details:2026-11-17): an old
// link lands on its step.
function StepDetailsRedirect() {
  const { hash } = useLocation();
  const step = zetsGuideSteps[Number(hash.match(/^#step-(\d+)$/)?.[1]) - 1];
  return <Navigate to={`${BASE}${step ? `#${step.id}` : ''}`} replace />;
}

// Five tabs, shaped by the egg: the steps, the Trials altar (Trials, skulls, Keepers), the 12 build parts, the
// three cogs, the elevator and boss. The pages they replaced keep their URLs and land on the fact's new home.
export default function ZetsubouRoutes() {
  return (
    <section className="map-module zets-module">
      <Header />
      <div className="zns-back">
        <BackToStep guidePath={BASE} steps={zetsGuideSteps} />
      </div>
      <Routes>
        <Route index element={<MainGuide />} />
        <Route path="skull" element={<Skull />} />
        <Route path="buildables" element={<Buildables />} />
        <Route path="cogs" element={<Cogs />} />
        <Route path="elevator-battle" element={<ElevatorBattle />} />
        <Route path="prerequisites" element={<Navigate to="/maps/zetsubou-no-shima" replace />} />
        <Route path="reveal-blueprint" element={<Navigate to="/maps/zetsubou-no-shima/cogs#reveal" replace />} />
        <Route path="cogs/1" element={<Navigate to="/maps/zetsubou-no-shima/cogs#cog-1" replace />} />
        <Route path="cogs/2" element={<Navigate to="/maps/zetsubou-no-shima/cogs#cog-2" replace />} />
        <Route path="cogs/3" element={<Navigate to="/maps/zetsubou-no-shima/cogs#cog-3" replace />} />
        <Route path="extras" element={<Navigate to="/maps/zetsubou-no-shima/elevator-battle#rewards" replace />} />
        <Route path="step-details" element={<StepDetailsRedirect />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </section>
  );
}
