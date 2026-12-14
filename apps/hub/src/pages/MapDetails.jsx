import React from 'react';
import { Navigate, useParams, useSearchParams } from 'react-router-dom';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import { canonicalSlug, requestedGame } from '../data/mapVariant';
import MapInfo from './MapInfo';

export default function MapDetails() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const route = getDedicatedGuideRoute(canonicalSlug(slug), requestedGame(slug, params.get('game')));
  return route ? <Navigate to={route} replace /> : <MapInfo />;
}
