import React from 'react';
import MobSectionPage from '../components/MobSectionPage';
import { retrieverSteps } from '../data/mobGuide';

export default function RetrieverSkulls() {
  return (
    <MobSectionPage
      title="Hell's Retriever + Skulls + Spoons"
      description="Feed the hounds to claim the Retriever. Use it for the skulls and both spoons."
      stepLinks={["3 hounds", "5 skulls", "2 spoons"]}
      steps={retrieverSteps}
    />
  );
}
