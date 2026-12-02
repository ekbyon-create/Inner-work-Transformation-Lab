interface HeaderProps {
  brandName: string;
  browseLabel: string;
  participationLabel: string;
  onNavigateToPrograms: () => void;
  onNavigateToParticipation: () => void;
}

export function Header({
  brandName,
  browseLabel,
  participationLabel,
  onNavigateToPrograms,
  onNavigateToParticipation,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-sand-canvas border-b border-sand-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl font-bold tracking-tight text-ink-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
        >
          {brandName}
        </a>

        <nav aria-label="주요 메뉴" className="flex items-center gap-7 shrink-0">
          <a
            href="#programs"
            onClick={(event) => {
              event.preventDefault();
              onNavigateToPrograms();
            }}
            className="inline-flex items-center min-h-[44px] text-sm sm:text-[15px] font-medium text-ink-secondary hover:text-ink-primary hover:underline underline-offset-4 decoration-ink-muted transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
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
        </nav>
      </div>
    </header>
  );
}
