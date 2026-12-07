import React from 'react';
import Nav from './Nav';
import '../Styles/ComponentStyles/Header.css';

export default function Header() {
  return <>
    <header className="origins-masthead">
      <div className="origins-masthead__inner origins-width">
        <h1><span>Origins</span> <small>Little Lost Girl</small></h1>
      </div>
    </header>
    <div className="origins-staff-rail"><Nav /></div>
  </>;
}
