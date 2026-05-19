import type { Place } from '../types';
import { PlaceDetails } from './PlaceDetails';

interface DetailPanelProps {
  place: Place;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  variant?: 'overlay' | 'inline';
}

export function DetailPanel({
  place,
  index,
  total,
  onClose,
  onPrev,
  onNext,
  variant = 'overlay',
}: DetailPanelProps) {
  if (variant === 'inline') {
    return (
      <div className="shrink-0 overflow-y-auto overscroll-contain border-b border-surface-2 bg-bg/50 p-4">
        <PlaceDetails
          place={place}
          index={index}
          total={total}
          onPrev={onPrev}
          onNext={onNext}
          onClose={onClose}
        />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="fixed inset-0 z-[999] bg-black/40 backdrop-blur-[2px] lg:hidden"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        className="candy-panel fixed inset-x-0 bottom-0 z-[1000] max-h-[min(85dvh,560px)] overflow-y-auto overscroll-contain rounded-t-3xl border-2 border-surface-2 border-b-0 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-8px_40px_rgba(255,107,157,0.3)]"
      >
        <div
          className="mx-auto mb-3 h-1 w-10 shrink-0 rounded-full bg-surface-2 lg:hidden"
          aria-hidden
        />
        <PlaceDetails
          place={place}
          index={index}
          total={total}
          onPrev={onPrev}
          onNext={onNext}
          onClose={onClose}
        />
      </div>
    </>
  );
}
