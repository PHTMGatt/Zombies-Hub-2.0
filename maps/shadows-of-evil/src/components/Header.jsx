import React from 'react';
import Tabs from './Tabs';
import '../styles/Shadows.css';
import '../styles/Header.css';

// One thin playbill strip: the title and the three tabs. The scene below gets the rest of the screen.
export default function Header() {
  return (
    <header className="soe-bill">
      <h1>Shadows <i>of</i> Evil</h1>
      <Tabs />
    </header>
  );
}
