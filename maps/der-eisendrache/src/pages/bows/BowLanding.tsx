import React from 'react';
import BowGuide from '../../components/BowGuide';
import { bowGuides } from '../../data/bowGuides';
import { read } from '../../../../../shared/storage';

export default function BowLanding() {
  const saved = read('zh-de-last-bow', 'storm');
  const bow = typeof saved === 'string' && Object.hasOwn(bowGuides, saved) ? saved : 'storm';
  return <BowGuide guide={bowGuides[bow as keyof typeof bowGuides]} />;
}
