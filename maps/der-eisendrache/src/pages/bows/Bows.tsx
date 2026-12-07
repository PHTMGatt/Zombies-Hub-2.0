import React from 'react';
import { Outlet, useMatch } from 'react-router-dom';
import BowNav from '../../components/BowNav';
import '../../styles/pages/Bows.css';

export default function Bows() {
  const overview = useMatch('/maps/der-eisendrache/bows');
  return (
    <div className="bows-page">
      {!overview && <BowNav />}
      <Outlet />
    </div>
  );
}
