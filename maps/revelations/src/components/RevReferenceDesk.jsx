import React from 'react';

export default function RevReferenceDesk({ media, children, panelId }) {
  return (
    <div className="rev-workspace">
      <div className="rev-workspace__media">{media}</div>
      <div className="rev-workspace__panel" id={panelId}>{children}</div>
    </div>
  );
}
