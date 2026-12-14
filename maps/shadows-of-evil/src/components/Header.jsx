import React, { useEffect, useRef } from 'react';
import city from '../assets/morg-city.webp';
import near from '../assets/morg-city-near.webp';
import '../styles/Shadows.css';
import '../styles/Header.css';

// The street has depth. The two near buildings move more than the far city as you scroll or move the mouse.
function useDepth(header) {
  useEffect(() => {
    const node = header.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0, x = 0, y = 0;
    const draw = () => { frame = 0; node.style.setProperty('--mx', x.toFixed(3)); node.style.setProperty('--sy', y.toFixed(3)); };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    const move = event => { if (event.pointerType !== 'mouse') return; x = event.clientX / window.innerWidth * 2 - 1; ask(); };
    const rest = () => { x = 0; ask(); };
    const scroll = () => { y = Math.min(1, window.scrollY / (node.offsetHeight || 1)); ask(); };
    scroll();
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', rest);
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', rest);
      window.removeEventListener('scroll', scroll);
    };
  }, [header]);
}

export default function Header() {
  const header = useRef(null);
  useDepth(header);
  return (
    <header className="soe-header" ref={header}>
      <div className="soe-city" aria-hidden="true">
        <img className="soe-city__far" src={city} alt="" fetchPriority="high" />
        <img className="soe-city__flash" src={city} alt="" />
        <img className="soe-city__near soe-city__near--left" src={near} alt="" />
        <img className="soe-city__near soe-city__near--right" src={near} alt="" />
      </div>
      <div className="soe-header__content">
        <div className="soe-title-sign">
          <p>Black Ops III <span aria-hidden="true">◆</span> Morg City</p>
          <h1>Shadows <i>of</i> Evil</h1>
          <div className="soe-marquee-rule" aria-hidden="true"><span /></div>
        </div>
      </div>
    </header>
  );
}
