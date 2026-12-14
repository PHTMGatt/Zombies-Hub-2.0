import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import steps from '../data/revGuideSteps';

// Old bookmarks, search results and shared links open the same step in the consolidated guide.
export default function StepDetailsPage() {
  const { hash, search } = useLocation();
  const id = hash.slice(1);
  const numbered = /^step-(\d+)$/.exec(id);
  const from = new URLSearchParams(search).get('from');
  const step = (numbered && steps[Number(numbered[1]) - 1])
    || steps.find(item => item.id === id) || steps.find(item => item.id === from) || steps[0];
  return <Navigate replace to={'/maps/revelations#' + step.id} />;
}
