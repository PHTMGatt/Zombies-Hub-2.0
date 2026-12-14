import React from 'react';
import { elementTabs } from './elementTabs';

export default function PlateHeading({ element = 'guide', id, children }: {
  element?: string; id?: string; children: React.ReactNode;
}) {
  const { Icon } = elementTabs.find(tab => tab.id === element) ?? elementTabs[0];
  return <h2 id={id} className="origins-plate-heading">
    <span className="origins-stamp" aria-hidden="true"><Icon /></span>
    {children}
  </h2>;
}
