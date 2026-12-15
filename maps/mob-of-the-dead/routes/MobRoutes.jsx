import React from 'react';
import NotFound from '../../../shared/ui/NotFound';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import MobTrips from '../src/pages/MobTrips';
import Plane from '../src/pages/Plane';
import RetrieverSkulls from '../src/pages/RetrieverSkulls';
import Codes from '../src/pages/Codes';
import FinalStep from '../src/pages/FinalStep';
import StepDetailsPage from '../src/pages/StepDetailsPage';
import '../src/styles/global.css';

function LegacyRedirect({ page, defaultHash = '' }) {
  const { hash, search } = useLocation();
  const target = page || (['#flight', '#showdown'].includes(hash) ? 'final-step' : 'codes');
  return <Navigate to={{ pathname: `/maps/mob-of-the-dead/${target}`, search, hash: hash || defaultHash }} replace />;
}

export default function MobRoutes() {
  return (
    <section className="map-module mob-module">
      <div className="bg-blur" />
      <Header />
      <div className="app-main">
        <Routes>
          <Route index element={<MobTrips />} />
          <Route path="plane" element={<Plane />} />
          <Route path="retriever-skulls" element={<RetrieverSkulls />} />
          <Route path="codes" element={<Codes />} />
          <Route path="final-step" element={<FinalStep />} />
          <Route path="step-details" element={<StepDetailsPage />} />

          {/* Preserve old 1.0 links while routing them into the corrected 2.0 flow. */}
          <Route path="free-blundergat" element={<LegacyRedirect page="retriever-skulls" defaultHash="#skulls" />} />
          <Route path="spoon" element={<LegacyRedirect page="retriever-skulls" defaultHash="#spoon" />} />
          <Route path="redeemer" element={<LegacyRedirect page="retriever-skulls" />} />
          <Route path="ending" element={<LegacyRedirect />} />
          <Route path="logs" element={<LegacyRedirect page="codes" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </section>
  );
}
