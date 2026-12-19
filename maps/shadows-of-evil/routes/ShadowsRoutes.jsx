import React from 'react';
import NotFound from '../../../shared/ui/NotFound';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import MainGuide from '../src/pages/MainGuide';
import StepDetailsPage from '../src/pages/StepDetailsPage';
import SwordPage from '../src/pages/SwordPage';
import SpeedRunPage from '../src/pages/SpeedRunPage';
import BackToStep from '../../../shared/guide/BackToStep';
import soeGuideSteps from '../src/data/soeGuideSteps';
import '../src/styles/Shadows.css';

export default function ShadowsRoutes() {
  const { pathname } = useLocation();
  return (
    <section className="map-module shadows-module">
      <Header />
      {/* The sword page has its own way back. */}
      {!/\/sword\/?$/i.test(pathname) && <BackToStep guidePath="/maps/shadows-of-evil" steps={soeGuideSteps} />}
      <Routes>
        <Route index element={<MainGuide />} />
        <Route path="sword" element={<SwordPage />} />
        <Route path="step-details" element={<StepDetailsPage />} />
        <Route path="speed-run" element={<SpeedRunPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </section>
  );
}
