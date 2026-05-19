export type SidebarMode = 'places' | 'projects';

interface SidebarModeToggleProps {
  mode: SidebarMode;
  onChange: (mode: SidebarMode) => void;
}

export function SidebarModeToggle({ mode, onChange }: SidebarModeToggleProps) {
  return (
    <div className="flex shrink-0 gap-1 border-b border-surface-2 p-2" role="tablist">
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'places'}
        onClick={() => onChange('places')}
        className={`flex-1 rounded-lg py-2 text-xs font-medium transition-colors ${
          mode === 'places'
            ? 'bg-accent text-white'
            : 'text-muted hover:bg-surface-2 hover:text-text'
        }`}
      >
        🍬 Sweet spots
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'projects'}
        onClick={() => onChange('projects')}
        className={`flex-1 rounded-lg py-2 text-xs font-medium transition-colors ${
          mode === 'projects'
            ? 'bg-accent text-white'
            : 'text-muted hover:bg-surface-2 hover:text-text'
        }`}
      >
        🧁 My projects
      </button>
    </div>
  );
}
