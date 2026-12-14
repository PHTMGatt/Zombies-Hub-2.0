import React, { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import HubHeader from '../components/HubHeader';
import HubFooter from '../components/HubFooter';
import { isDedicatedMapPath } from '../data/dedicatedGuides';
import { isRetiredGame } from '../data/mapVariant';
import { routeDescription, routeTitle } from './routeMetadata';
import { rememberGuide } from './lastGuide';
import { plainGuideAddress } from './guideAddress';
import RouteBoundary from '../../../../shared/ui/RouteBoundary';
import AchievementToast from '../../../../shared/achievements/AchievementToast';
import { backfillLegacyMainAchievements } from '../../../../shared/achievements/achievements';
import useHashLanding, { useTabSectionLanding } from '../../../../shared/guide/useHashLanding';

// Keeps the head in step with the route: search engines that run JS and in-app link previews read these.
function setHeadTag(tag, key, value, attribute = 'content') {
  const [name, id] = key;
  let element = document.head.querySelector(`${tag}[${name}="${id}"]`);
  if (!element) {
    element = document.createElement(tag);
    element.setAttribute(name, id);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

function syncHead(pathname) {
  const title = routeTitle(pathname);
  const description = routeDescription(pathname);
  const url = `${window.location.origin}${pathname.replace(/\/+$/, '') || '/'}`;
  document.title = title;
  setHeadTag('meta', ['name', 'description'], description);
  setHeadTag('meta', ['property', 'og:title'], title);
  setHeadTag('meta', ['property', 'og:description'], description);
  setHeadTag('meta', ['property', 'og:url'], url);
  setHeadTag('link', ['rel', 'canonical'], url, 'href');
}

// While a route's code loads, the footer is left out: drawn under the short loading note, it would jump
// once the page arrives (a layout shift). The note reports when it is on screen.
function RouteLoading({ onShow }) {
  useLayoutEffect(() => {
    onShow(true);
    return () => onShow(false);
  }, [onShow]);
  return <div className="zh-status-page" role="status" aria-live="polite">Loading your guide…</div>;
}

const catalogues = new Set(['/', '/search', '/allmaps', '/easter-eggs', '/side-easter-eggs']);
const cardSelector = '.maps-eras a, a.map-card, a[data-home-entry], a.home-card, a.home-resume, a.side-ee-card, a.side-runs__link, .zh-search__results a';

function GuideVisit() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => { rememberGuide({ pathname, search, hash }); }, [pathname, search, hash]);
  return null;
}

// The World at War entries left the catalogue, but readers still hold their addresses. Without the game, the same
// address opens the map's Black Ops page.
function RetiredEdition() {
  const { pathname, search, hash } = useLocation();
  const params = new URLSearchParams(search);
  params.delete('game');
  return <Navigate replace to={{ pathname, search: params.toString(), hash }} />;
}

// Every guide renders under its plain address only, so nothing below has to decode or fold one.
function PlainAddress({ to }) {
  const { search, state } = useLocation();
  return <Navigate replace state={state} to={{ ...to, search }} />;
}

function RootLayout() {
  const { pathname, hash, search, state, key } = useLocation();
  const navigate = useNavigate();
  const plainAddress = plainGuideAddress({ pathname, hash });
  const isDedicatedMapRoute = isDedicatedMapPath(plainAddress?.pathname ?? pathname);
  const retiredEdition = /^\/(maps|info|easter-eggs|side-easter-eggs)\//.test(pathname)
    && isRetiredGame(new URLSearchParams(search).get('game'));
  const movingOn = Boolean(plainAddress) || retiredEdition;
  const mainRef = useRef(null);
  const cardVisits = useRef(new Map());
  const navigationType = useNavigationType();
  const returningCard = navigationType === 'POP' && catalogues.has(pathname)
    ? cardVisits.current.get(key) ?? window.history?.state?.zhReturningCard : null;

  // On Back, restore the actual tile. A fresh Featured link lands after display fonts settle.
  useHashLanding(pathname === '/' && !returningCard ? ['featured-routes-title'] : []);

  function rememberCard(event) {
    if (!catalogues.has(pathname) || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const card = event.target.closest?.(cardSelector);
    if (!card) return;
    const visits = cardVisits.current;
    if (visits.size >= 30 && !visits.has(key)) visits.delete(visits.keys().next().value);
    const visit = { href: card.getAttribute('href'), entry: card.getAttribute('data-home-entry'), top: card.getBoundingClientRect().top };
    visits.set(key, visit);
    // Keep the destination with this history entry if the browser recreates the document on Back.
    try { window.history.replaceState({ ...window.history.state, zhReturningCard: visit }, ''); }
    catch { /* The in-memory record still handles same-document navigation. */ }
  }

  const previousPathRef = useRef(pathname);
  const [routeLoading, setRouteLoading] = useState(false);
  const scrollEntry = useRef(null);
  useTabSectionLanding(scrollEntry);

  // Links from before step anchors (/maps/<map>?ref=<stepId>) land on the same step.
  useLayoutEffect(() => {
    const params = new URLSearchParams(search);
    const legacyRef = pathname.startsWith('/maps/') ? params.get('ref') : null;
    if (!legacyRef || movingOn) return;
    params.delete('ref');
    navigate({ pathname, search: params.toString(), hash: encodeURIComponent(legacyRef) }, { replace: true });
  }, [pathname, search, navigate, movingOn]);

  useLayoutEffect(() => {
    // A local picker shares its fragment with external deep links. Only the in-page interaction
    // opts out of landing. A fresh document and a return from another route still land normally.
    const previous = scrollEntry.current;
    if (previous?.key !== key) {
      scrollEntry.current = {
        key, pathname, hash,
        inPlace: previous?.pathname === pathname && state?.inPlaceSelection === true,
      };
    }
    if (scrollEntry.current.inPlace || (previous?.pathname === pathname && previous.hash === hash)) return;
    syncHead(pathname);
    if (returningCard) return;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ block: 'start' });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash, state, key, returningCard]);

  // A lazy catalogue has to mount before its original card can be lined up under the cursor.
  useLayoutEffect(() => {
    if (!returningCard || routeLoading) return;
    const main = mainRef.current;
    let observer;
    function restore() {
      const card = Array.from(main.querySelectorAll(cardSelector)).find(link =>
        link.getAttribute('href') === returningCard.href && link.getAttribute('data-home-entry') === returningCard.entry);
      if (!card) return false;
      window.scrollBy({ top: card.getBoundingClientRect().top - returningCard.top, behavior: 'instant' });
      card.focus({ preventScroll: true });
      return true;
    }
    // The browser can apply its fragment scroll after React commits a POP.
    // Wait a frame, and wait for the card itself when the outlet is still loading.
    const frame = requestAnimationFrame(() => {
      if (restore()) return;
      observer = new MutationObserver(() => { if (restore()) observer.disconnect(); });
      observer.observe(main, { childList: true, subtree: true });
    });
    return () => { cancelAnimationFrame(frame); observer?.disconnect(); };
  }, [returningCard, routeLoading]);

  // Runs finished under the old step tracker are credited once, silently.
  useEffect(() => {
    backfillLegacyMainAchievements();
  }, []);

  useEffect(() => {
    const pathChanged = previousPathRef.current !== pathname;
    previousPathRef.current = pathname;
    // Search focuses its input on mount so a player can type immediately.
    if (pathChanged && pathname !== '/search' && !hash && !returningCard) {
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [pathname, hash, returningCard]);

  // Following the link would put #zh-main in the address, where guides look for the step to show.
  function skipToGuide(event) {
    event.preventDefault();
    mainRef.current.focus({ preventScroll: true });
  }

  return (
    <div className="zh-app">
      <a className="zh-skip-link" href="#zh-main" onClick={skipToGuide}>Skip to guide</a>
      <HubHeader />
      <main ref={mainRef} onClickCapture={rememberCard} className="zh-main" id="zh-main" tabIndex="-1">
        <div className={isDedicatedMapRoute ? 'map-route-host' : 'hub-content'}>
          <RouteBoundary key={pathname}>
            <Suspense fallback={<RouteLoading onShow={setRouteLoading} />}>
              {plainAddress ? <PlainAddress to={plainAddress} /> : retiredEdition ? <RetiredEdition /> : <Outlet />}
              {isDedicatedMapRoute && !movingOn && <GuideVisit />}
            </Suspense>
          </RouteBoundary>
        </div>
      </main>
      {!isDedicatedMapRoute && !routeLoading && <HubFooter />}
      <AchievementToast />
    </div>
  );
}

export default function App() {
  return <AppRoutes RootLayout={RootLayout} />;
}
