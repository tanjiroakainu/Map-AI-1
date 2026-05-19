import { DEVELOPER } from '../data/developerContext';
import { DEVELOPER_PROJECTS } from '../data/developerProjects';

interface DeveloperCreditProps {
  onShowProjects?: () => void;
}

export function DeveloperCredit({ onShowProjects }: DeveloperCreditProps) {
  return (
    <footer className="shrink-0 border-t border-surface-2 px-4 py-2.5 text-center">
      <p className="m-0 text-[0.65rem] leading-relaxed text-muted">
        Developed by{' '}
        <a
          href={DEVELOPER.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent hover:underline"
        >
          {DEVELOPER.name}
        </a>
      </p>
      <p className="m-0 mt-0.5 text-[0.6rem] text-muted">{DEVELOPER.tagline}</p>
      {onShowProjects && (
        <button
          type="button"
          onClick={onShowProjects}
          className="mt-2 text-[0.65rem] font-medium text-accent hover:underline"
        >
          View {DEVELOPER_PROJECTS.length} mockup projects →
        </button>
      )}
    </footer>
  );
}
