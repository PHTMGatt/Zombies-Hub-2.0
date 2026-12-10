import React from 'react';
import '@fontsource/rajdhani/latin-700.css';
import NotFound from '../../../shared/ui/NotFound';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { IslandRun } from '../src/components/IslandRun';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import MainGuide from '../src/pages/MainGuide';
import Prerequisites from '../src/pages/Prerequisites';
import RevealBlueprint from '../src/pages/RevealBlueprint';
import Skull from '../src/pages/Skull';
import Cogs from '../src/pages/Cogs';
import Buildables from '../src/pages/Buildables';
import ElevatorBattle from '../src/pages/ElevatorBattle';
import Extras from '../src/pages/Extras';
import StepDetailsPage from '../src/pages/StepDetailsPage';
import CogOne from '../src/components/CogSteps/CogOne';
import CogTwo from '../src/components/CogSteps/CogTwo';
import CogThree from '../src/components/CogSteps/CogThree';
import '../src/styles/Global.css';
import '../src/styles/DetailCompact.css';
import BackToStep from '../../../shared/guide/BackToStep';
import zetsGuideSteps from '../src/data/zetsGuideSteps';
import { BASE, fieldTools } from '../src/components/IslandField';

export default function ZetsubouRoutes() {
  const { pathname, search } = useLocation();
  const from = new URLSearchParams(search).get('from');
  const tool = pathname.replace(/\/$/, '') !== BASE && fieldTools.get(from);
  return (
    <section className="map-module zets-module">
      <IslandRun>
        <Header />
        {tool
          ? <Link className="guide-back-to-step" to={BASE + '#' + from}><span aria-hidden="true">←</span> Back to {tool}</Link>
          : <BackToStep guidePath={BASE} steps={zetsGuideSteps} />}
        <Routes>
          <Route index element={<MainGuide />} />
          <Route path="prerequisites" element={<Prerequisites />} />
          <Route path="reveal-blueprint" element={<RevealBlueprint />} />
          <Route path="skull" element={<Skull />} />
          <Route path="cogs" element={<Cogs />} />
          <Route path="cogs/1" element={<CogOne />} />
          <Route path="cogs/2" element={<CogTwo />} />
          <Route path="cogs/3" element={<CogThree />} />
          <Route path="buildables" element={<Buildables />} />
          <Route path="elevator-battle" element={<ElevatorBattle />} />
          <Route path="extras" element={<Extras />} />
          <Route path="step-details" element={<StepDetailsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </IslandRun>
    </section>
  );
}
