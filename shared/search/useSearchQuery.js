import { useLayoutEffect, useState } from 'react';
import { useLocation, useNavigationType, useSearchParams } from 'react-router-dom';

// The URL remembers the search. A local draft keeps fast typing independent of router transitions.
export default function useSearchQuery() {
  const [params, setParams] = useSearchParams();
  const saved = params.get('q') ?? '';
  const [query, setDraft] = useState(saved);
  const location = useLocation();
  const action = useNavigationType();

  useLayoutEffect(() => {
    if (action !== 'REPLACE' || !location.state?.archiveSearch) setDraft(saved);
  }, [action, location.key, location.state, saved]);

  function setQuery(value) {
    setDraft(value);
    setParams(previous => {
      const next = new URLSearchParams(previous);
      if (value) next.set('q', value);
      else next.delete('q');
      return next;
    }, { replace: true, preventScrollReset: true, state: { ...location.state, archiveSearch: true } });
  }

  return [query, setQuery];
}
