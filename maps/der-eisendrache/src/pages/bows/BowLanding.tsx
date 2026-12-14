import React from 'react';
import { useLocation } from 'react-router-dom';
import BowNav from '../../components/BowNav';
import BowGuide from '../../components/BowGuide';
import { bowGuides } from '../../data/bowGuides';
import { read } from '../../../../../shared/storage';

export default function BowLanding() {
  const { hash } = useLocation();
  // Older bookmarks on the unsuffixed route referred to the last viewed bow.
  if (hash.startsWith('#bow-')) {
    const stored = read('zh-de-last-bow', 'storm');
    const last = typeof stored === 'string' && Object.hasOwn(bowGuides, stored) ? stored : 'storm';
    return <BowGuide guide={bowGuides[last as keyof typeof bowGuides]} />;
  }
  return <BowNav />;
}
