import { useEffect, useReducer } from 'react';
import { read, write } from '../../../../shared/storage';
import { bowRoutes } from './bowRoutes';

const noteChanged = 'zh-de-bow-note-change';

// Keep controls on the same page and in other open guide tabs in sync.
export default function useBowNote(key: string) {
  const [, refresh] = useReducer((revision: number) => revision + 1, 0);
  useEffect(() => {
    const local = (event: Event) => {
      if ((event as CustomEvent<string>).detail === key) refresh();
    };
    const external = (event: StorageEvent) => {
      if (event.key === key || event.key === null) refresh();
    };
    window.addEventListener(noteChanged, local);
    window.addEventListener('storage', external);
    return () => {
      window.removeEventListener(noteChanged, local);
      window.removeEventListener('storage', external);
    };
  }, [key]);
  const save = (value: unknown) => {
    write(key, value);
    window.dispatchEvent(new CustomEvent(noteChanged, { detail: key }));
  };
  return [read(key, null), save] as const;
}

export function useBowStage(bow: string, path: keyof typeof bowRoutes) {
  const [seen] = useBowNote('zh-de-bow-place-' + bow);
  return bowRoutes[path].stages.find(stage => stage.id === seen)?.id;
}
