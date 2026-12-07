import { useEffect, useRef, useState } from 'react';

export function useSaveWorkbenchProgress<T>(key: string, progress: ReadonlySet<T>, open: boolean) {
  const saved = useRef(progress);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open || saved.current === progress) return;
    try {
      localStorage.setItem(key, JSON.stringify([...progress]));
      saved.current = progress;
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [key, progress, open]);

  return failed;
}
