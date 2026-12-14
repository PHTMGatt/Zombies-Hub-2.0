// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Layout
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import MainGuide from "./Pages/MainGuide";
import FireStaff from "./Pages/FireStaff";
import IceStaff from "./Pages/IceStaff";
import WindStaff from "./Pages/WindStaff";
import LightningStaff from "./Pages/LightningStaff";

// Global Styles
import "./Styles/global.css";

// Owner’s preserved OG guide from gw/zh-sunday-1206, descended from PHTMGatt/Origins-Guide d64023e.
import '@fontsource/rajdhani/latin-700.css';
import NotFound from '../../../shared/ui/NotFound';
function App() {
  return (
    <div className="origins-classic-module">
      <Header />
      <div>
        <Routes>
          <Route index element={<MainGuide />} />
          <Route path="fire-staff" element={<FireStaff />} />
          <Route path="ice-staff" element={<IceStaff />} />
          <Route path="wind-staff" element={<WindStaff />} />
          <Route path="lightning-staff" element={<LightningStaff />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
