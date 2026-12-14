import React from 'react';
import QuestReferenceLink from './QuestReferenceLink';
import './flat-guide.css';
import { stepLinkHref } from './stepLinks';
import useHashFocus from './useHashFocus';

/*
 * The main guide for an Easter Egg: a flat, ordered list. Each step is visible at once and shows only
 *   number · title · one short line (step.goal) · optional small "details →" links into the owning tab.
 * No expand/collapse, chips, images or header bars. Detail lives on the nav tabs; step.links point there.
 * Each <li> keeps id={step.id} so "Back to step N" and #step-id links land on it, and each link keeps
 * data-step-link. Colours come from --flat-* variables so every map can set its own palette.
 */
// Links that share one suffix ("Ice Staff: build", "Fire Staff: build") collapse to "Details: Ice Staff · Fire Staff".
const grouped = (links) => links.length > 1 && links.every((l) => l.label.includes(': '));
const linkText = (link, group) => (group ? link.label.split(': ')[0] : link.label);

export default function FlatGuide({ steps, label, footer, detailRoute, references, photos, map, renderStepLead, renderStepTools, start = 1, className = '' }) {
  useHashFocus();
  return (
    <div className={`flat-guide ${className}`.trim()}>
      <ol className="flat-guide__list" aria-label={label} start={start}>
        {steps.map((step, i) => {
          const detail = detailRoute && step.links?.find(link => link.to === detailRoute);
          const reference = references?.find(item => item.id === step.id);
          const links = detail ? step.links.filter(link => link !== detail) : step.links;
          return (
            <li className="flat-guide__step" id={step.id} key={step.id}>
              {renderStepLead?.(step)}
              <span className="flat-guide__num" aria-hidden="true">{String(start + i).padStart(2, '0')}</span>
              <div className="flat-guide__body">
                <h2 className="flat-guide__title"><span className="flat-guide__sr">Step {start + i}: </span>{detail ? (
                  <QuestReferenceLink reference={reference} map={map} photo={photos?.[step.id]} to={stepLinkHref(detail, step.id)} data-step-link={detail.section}>{step.title}</QuestReferenceLink>
                ) : step.title}</h2>
                {step.goal && <p className="flat-guide__line">{step.goal}</p>}
                {links?.length > 0 && (
                  <p className="flat-guide__links">
                    {grouped(links) && <span className="flat-guide__links-label">Details:</span>}
                    {links.map((link) => (
                      <QuestReferenceLink
                        reference={link.to.endsWith('/step-details') ? reference : undefined}
                        map={map} photo={photos?.[step.id]}
                        key={`${link.to}#${link.section ?? ''}`}
                        to={stepLinkHref(link, step.id)}
                        data-step-link={link.section ?? ''}
                        aria-label={`${linkText(link, grouped(links))}, step ${start + i}: ${step.title}`}
                        style={link.tone ? { '--flat-tone': link.tone } : undefined}
                      >
                        {linkText(link, grouped(links))} <span aria-hidden="true">→</span>
                      </QuestReferenceLink>
                    ))}
                  </p>
                )}
                {renderStepTools?.(step)}
              </div>
            </li>
          );
        })}
      </ol>
      {footer}
    </div>
  );
}
