import React from 'react';
import { useSyncExternalStore } from 'react';
import { loadingStore } from '../services/loadingStore';

const TopLoadingBar: React.FC = () => {
  const isLoading = useSyncExternalStore(
    (l) => loadingStore.subscribe(l),
    () => loadingStore.getSnapshot(),
    () => false,
  );

  if (!isLoading) return null;

  return (
    <div className="fixed left-0 right-0 top-0 z-[60]" aria-label="Global loading">
      <div className="h-1 w-full bg-amber-500/20 overflow-hidden">
        <div className="h-1 w-1/3 bg-amber-500 animate-pulse" />
      </div>
    </div>
  );
};

export default TopLoadingBar;


