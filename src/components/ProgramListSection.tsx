import { ArrowRight, Check } from 'lucide-react';
import type { SiteConfig, WorkshopProgram } from '../data/siteConfig';

interface ProgramListSectionProps {
  programs: WorkshopProgram[];
  selectedProgramId: string;
  sectionCopy: SiteConfig['sectionCopy'];
  onSelectProgram: (programId: string) => void;
}

export function ProgramListSection({
  programs,
  selectedProgramId,
  sectionCopy,
  onSelectProgram,
}: ProgramListSectionProps) {
  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      className="scroll-mt-16 py-11 sm:py-14 border-t border-sand-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="programs-heading"
            className="font-serif text-2xl sm:text-[1.75rem] font-bold tracking-[-0.015em] text-ink-primary"
          >
            {sectionCopy.programListHeading}
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-ink-secondary">
            {sectionCopy.programListHelper}
          </p>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
          {programs.map((program) => {
            const isSelected = program.id === selectedProgramId;

            return (
              <button
                key={program.id}
                id={`program-card-${program.id}`}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectProgram(program.id)}
                className={`scroll-mt-24 group text-left w-full rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick ${
                  isSelected
                    ? 'bg-sand-surface border-2 border-ink-primary'
                    : 'bg-sand-surface/65 border border-sand-border hover:bg-sand-surface hover:border-ink-muted'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs sm:text-[13px]">
                    <span className="font-medium text-ink-muted">
                      {program.category}
                    </span>

                    {isSelected && (
                      <span className="inline-flex items-center gap-1 font-semibold text-brick shrink-0 whitespace-nowrap">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{sectionCopy.selectedBadgeLabel}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-serif text-xl sm:text-[1.35rem] font-bold leading-snug text-ink-primary">
                    {program.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-secondary">
                    {program.cardSummary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-sand-border/80 flex items-center justify-between text-sm">
                  <span
                    className={
                      isSelected
                        ? 'font-medium text-ink-primary'
                        : 'text-ink-muted group-hover:text-ink-primary transition-colors'
                    }
                  >
                    {isSelected ? '아래에서 상세 보기' : '이 프로그램 살펴보기'}
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'text-ink-primary'
                        : 'text-ink-muted group-hover:text-ink-primary group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
