export type ActiveTab = 'overview' | 'apply';

interface HeaderProps {
  brandName: string;
  browseLabel: string;
  participationLabel: string;
  applicationTabLabel: string;
  activeTab: ActiveTab;
  onNavigateToTop: () => void;
  onNavigateToPrograms: () => void;
  onNavigateToParticipation: () => void;
  onSelectApplicationTab: () => void;
}

export function Header({
  brandName,
  browseLabel,
  participationLabel,
  applicationTabLabel,
  activeTab,
  onNavigateToTop,
  onNavigateToPrograms,
  onNavigateToParticipation,
  onSelectApplicationTab,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-sand-canvas border-b border-sand-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            onNavigateToTop();
          }}
          className="font-serif text-lg sm:text-xl font-bold tracking-tight text-ink-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
        >
          {brandName}
        </a>

        <nav aria-label="주요 메뉴" className="flex items-center gap-4 sm:gap-7 shrink-0">
          <a
            href="#programs"
            onClick={(event) => {
              event.preventDefault();
              onNavigateToPrograms();
            }}
            className="inline-flex items-center min-h-[44px] text-[13px] sm:text-[15px] font-medium text-ink-secondary hover:text-ink-primary hover:underline underline-offset-4 decoration-ink-muted transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
          >
            {browseLabel}
          </a>

          <a
            href="#participation"
            onClick={(event) => {
              event.preventDefault();
              onNavigateToParticipation();
            }}
            className="hidden md:inline-flex items-center min-h-[44px] text-[15px] font-medium text-ink-secondary hover:text-ink-primary hover:underline underline-offset-4 decoration-ink-muted transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
          >
            {participationLabel}
          </a>

          <button
            type="button"
            aria-current={activeTab === 'apply' ? 'page' : undefined}
            onClick={onSelectApplicationTab}
            className={`inline-flex items-center min-h-[44px] text-[13px] sm:text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm ${
              activeTab === 'apply'
                ? 'text-brick underline underline-offset-8 decoration-2 decoration-brick font-semibold'
                : 'text-ink-primary hover:text-brick hover:underline underline-offset-4 decoration-brick/60'
            }`}
          >
            {applicationTabLabel}
          </button>
        </nav>
      </div>
    </header>
  );
}
