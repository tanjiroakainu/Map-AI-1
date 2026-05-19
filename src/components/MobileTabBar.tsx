import type { MobileView } from '../types';

const tabs: { id: MobileView; label: string; icon: string }[] = [
  { id: 'map', label: 'Map', icon: '🗺️' },
  { id: 'list', label: 'Spots', icon: '🍬' },
  { id: 'projects', label: 'Work', icon: '🧁' },
  { id: 'filters', label: 'Filter', icon: '🍭' },
];

interface MobileTabBarProps {
  active: MobileView;
  onChange: (view: MobileView) => void;
  placeCount: number;
}

export function MobileTabBar({ active, onChange, placeCount }: MobileTabBarProps) {
  return (
    <nav
      className="candy-panel fixed inset-x-0 bottom-0 z-[1100] flex border-t-2 border-surface-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 lg:hidden"
      role="tablist"
      aria-label="Main navigation"
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={`relative flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[0.6rem] font-medium transition-colors touch-manipulation sm:min-h-12 sm:px-2 sm:text-[0.65rem] ${
              isActive ? 'text-accent' : 'text-muted active:text-text'
            }`}
          >
            <span className="text-lg leading-none sm:text-xl" aria-hidden>
              {tab.icon}
            </span>
            <span>{tab.label}</span>
            {tab.id === 'list' && placeCount > 0 && (
              <span className="absolute right-[calc(50%-1.75rem)] top-0.5 min-w-[1.1rem] rounded-full bg-accent px-1 text-center text-[0.6rem] font-bold leading-4 text-white">
                {placeCount > 99 ? '99+' : placeCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
