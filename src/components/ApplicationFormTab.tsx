import { ArrowLeft, Check, ExternalLink, FileText } from 'lucide-react';
import type { SiteConfig, WorkshopProgram } from '../data/siteConfig';
import { resolveGoogleFormUrls } from '../utils/workshopHelpers';

interface ApplicationFormTabProps {
  programs: WorkshopProgram[];
  selectedProgram: WorkshopProgram;
  applicationTab: SiteConfig['applicationTab'];
  selectedBadgeLabel: string;
  onSelectProgram: (programId: string) => void;
  onBackToOverview: () => void;
}

export function ApplicationFormTab({
  programs,
  selectedProgram,
  applicationTab,
  selectedBadgeLabel,
  onSelectProgram,
  onBackToOverview,
}: ApplicationFormTabProps) {
  const googleForm = resolveGoogleFormUrls(
    selectedProgram.applyUrl,
    applicationTab.sharedGoogleFormUrl
  );

  return (
    <section
      id="workshop-application-tab"
      aria-labelledby="application-tab-heading"
      className="py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackToOverview}
          className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-ink-muted hover:text-ink-primary underline underline-offset-4 decoration-sand-border hover:decoration-ink-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{applicationTab.backToOverviewLabel}</span>
        </button>

        <div className="mt-5 max-w-2xl">
          <h1
            id="application-tab-heading"
            className="font-serif text-[1.75rem] sm:text-[2.25rem] font-bold leading-snug tracking-[-0.02em] text-ink-primary"
          >
            {applicationTab.heading}
          </h1>
          <p className="mt-3 text-[15px] sm:text-base leading-[1.8] text-ink-secondary">
            {applicationTab.description}
          </p>
        </div>

        {/* 신청 대상 워크숍 선택 */}
        <div className="mt-8 sm:mt-10">
          <p className="text-xs sm:text-[13px] font-medium text-ink-muted">
            {applicationTab.programSelectorLabel}
          </p>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
            {programs.map((program) => {
              const isSelected = program.id === selectedProgram.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectProgram(program.id)}
                  className={`text-left rounded-xl p-4 sm:p-5 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick ${
                    isSelected
                      ? 'bg-sand-surface border-2 border-ink-primary'
                      : 'bg-sand-surface/65 border border-sand-border hover:bg-sand-surface hover:border-ink-muted'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-ink-muted">
                      {program.category}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 font-semibold text-brick shrink-0 whitespace-nowrap">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{selectedBadgeLabel}</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-serif text-base sm:text-lg font-bold text-ink-primary">
                    {program.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 구글 폼 연결 영역 */}
        <article className="mt-8 bg-sand-surface border border-sand-border rounded-2xl overflow-hidden">
          <div className="px-6 py-6 sm:px-10 sm:py-8 border-b border-sand-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs sm:text-[13px] font-medium text-ink-muted">
                {selectedProgram.category}
              </p>
              <h2 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-ink-primary">
                {selectedProgram.title}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                {selectedProgram.cardSummary}
              </p>
            </div>

            {googleForm && (
              <a
                href={googleForm.openUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-brick text-sand-surface text-sm sm:text-[15px] font-medium hover:bg-brick-hover transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick"
              >
                <span>{applicationTab.openExternalLabel}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>

          {googleForm?.embedUrl ? (
            <div className="bg-white">
              <iframe
                key={googleForm.embedUrl}
                src={googleForm.embedUrl}
                title={`${selectedProgram.title} 구글 폼 신청서`}
                className="w-full min-h-[760px] border-0 block"
                loading="lazy"
              >
                구글 폼 신청서를 불러오고 있습니다.
              </iframe>
            </div>
          ) : googleForm ? (
            <div className="px-6 py-10 sm:px-10 sm:py-12">
              <p className="text-[15px] sm:text-base leading-[1.8] text-ink-secondary">
                아래 버튼을 누르면 연결된 구글 폼 신청 페이지가 새 창에서 열립니다.
              </p>
              <div className="mt-6">
                <a
                  href={googleForm.openUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-7 py-3 rounded-lg bg-brick text-sand-surface text-[15px] font-medium hover:bg-brick-hover transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick"
                >
                  <span>{applicationTab.openExternalLabel}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <div className="px-6 py-10 sm:px-10 sm:py-12">
              <div className="rounded-xl bg-sand-canvas border border-sand-border/80 px-5 py-7 sm:px-7 sm:py-8 max-w-2xl">
                <div className="flex items-start gap-3.5">
                  <FileText
                    className="w-5 h-5 text-brick shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base sm:text-[17px] font-semibold text-ink-primary">
                      {applicationTab.preparingTitle}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.8] text-ink-secondary">
                      {applicationTab.preparingDescription}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
