import React from 'react';
import NotFound from '../../../shared/ui/NotFound';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import MobMain from '../src/pages/MobMain';
import Plane from '../src/pages/Plane';
import RetrieverSkulls from '../src/pages/RetrieverSkulls';
import Ending from '../src/pages/Ending';
import '../src/styles/global.css';
import BackToStep from '../../../shared/guide/BackToStep';
import mobGuideSteps from '../src/data/mobGuideSteps';

const BASE = '/maps/mob-of-the-dead';

// The Step details tab is gone (Bryen 2026-11-17: the main guide carries the steps). Its old links (#step-N)
// land on the same step of the main guide.
function StepDetailsRedirect() {
  const { hash } = useLocation();
  const number = Number(/^#step-(\d+)$/.exec(hash)?.[1]);
  const step = mobGuideSteps[number - 1];
  return <Navigate to={step ? `${BASE}#${step.id}` : BASE} replace />;
}

export default function MobRoutes() {
  return (
    <section className="map-module mob-module">
      <div className="bg-blur" />
      <div className="bg-tint" />
      <Header />
      <div className="app-main">
        <BackToStep guidePath={BASE} steps={mobGuideSteps} />
        <Routes>
          <Route index element={<MobMain />} />
          <Route path="plane" element={<Plane />} />
          <Route path="retriever-skulls" element={<RetrieverSkulls />} />
          <Route path="ending" element={<Ending />} />
          <Route path="step-details" element={<StepDetailsRedirect />} />

          {/* Old links: the Codes and Final Fight tabs became Ending; 1.0 links go to their new tab. */}
          <Route path="codes" element={<Navigate to="../ending" replace />} />
          <Route path="final-step" element={<Navigate to="../ending" replace />} />
          <Route path="free-blundergat" element={<Navigate to="../retriever-skulls" replace />} />
          <Route path="spoon" element={<Navigate to="../retriever-skulls" replace />} />
          <Route path="redeemer" element={<Navigate to="../retriever-skulls" replace />} />
          <Route path="logs" element={<Navigate to="../ending" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </section>
  );
}
