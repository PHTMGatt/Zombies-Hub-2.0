import React from 'react';
import '@fontsource/rajdhani/latin-500.css';
import '@fontsource/rajdhani/latin-600.css';
import '@fontsource/rajdhani/latin-700.css';
import NotFound from '../../../shared/ui/NotFound';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import MainGuide from '../src/Pages/MainGuide';
import FireStaff from '../src/Pages/FireStaff';
import IceStaff from '../src/Pages/IceStaff';
import WindStaff from '../src/Pages/WindStaff';
import LightningStaff from '../src/Pages/LightningStaff';
import SpeedRunLayout from '../src/Pages/SpeedRun/SpeedRunLayout';
import SpeedRunRoute from '../src/Pages/SpeedRun/SpeedRunRoute';
import SpeedRunPrep from '../src/Pages/SpeedRun/SpeedRunPrep';
import SpeedRunLightning from '../src/Pages/SpeedRun/SpeedRunLightning';
import RobotBg from '../public/images/Robot.webp?url';
import '../src/Styles/origins-tokens.css';
import '../styles/origins-shell.css';
import BackToStep from '../../../shared/guide/BackToStep';
import originsGuide from '../src/data/originsGuide';
function LegacyStep() {
  const { hash, search } = useLocation();
  const fragment = hash.slice(1) || new URLSearchParams(search).get('ref') || '';
  const match = /^step-(\d+)$/.exec(fragment);
  const id = match ? originsGuide[Number(match[1]) - 1]?.id : fragment;
  return <Navigate replace to={`/maps/origins${id ? '#' + id : ''}`} />;
}
// The gravestone spots an old #map link asks for are listed on the original guide's Ice Staff page only.
function IceStaffPage() {
  return useLocation().hash === '#map' ? <Navigate replace to="/maps/origins/og/ice-staff#map" /> : <IceStaff />;
}
function StaffAlias({ staff }) {
  const { hash, search } = useLocation();
  return <Navigate replace to={`/maps/origins/${staff}-staff${search}${hash}`} />;
}

export default function OriginsRoutes() {
  const { pathname, search, hash } = useLocation();
  if (pathname.replace(/\/$/, '') === '/maps/origins' && new URLSearchParams(search).get('game') === 'Black Ops 2') {
    return <Navigate replace to={'/maps/origins/og' + hash} />;
  }
  return (
    // Main's Main Guide and OG pages paint the robot backdrop from --origins-bg (merge with main, 2026-11-15).
    <section className="map-module origins-module" style={{ '--origins-bg': `url(${RobotBg})` }}>
      <Header />
      <div className="origins-route-content">
        <BackToStep guidePath="/maps/origins" steps={originsGuide} />
        <Routes>
          <Route index element={<MainGuide />} />
          <Route path="step-details" element={<LegacyStep />} />
          <Route path="fire-staff" element={<FireStaff />} />
          <Route path="ice-staff" element={<IceStaffPage />} />
          <Route path="wind-staff" element={<WindStaff />} />
          <Route path="lightning-staff" element={<LightningStaff />} />
          <Route path="speed-run" element={<SpeedRunLayout />}>
            <Route index element={<SpeedRunRoute />} />
            <Route path="prep" element={<SpeedRunPrep />} />
            <Route path="lightning" element={<SpeedRunLightning />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Compatibility with the original standalone route names. */}
          <Route path="FireStaff" element={<StaffAlias staff="fire" />} />
          <Route path="IceStaff" element={<StaffAlias staff="ice" />} />
          <Route path="WindStaff" element={<StaffAlias staff="wind" />} />
          <Route path="LightningStaff" element={<StaffAlias staff="lightning" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </section>
  );
}
