import { useRef, useState } from 'react';
import { ArrowRight, Check, Clock, ImageOff } from 'lucide-react';
import type { SiteConfig, WorkshopProgram } from '../data/siteConfig';
import { formatPilotPrice, resolveProgramImage } from '../utils/workshopHelpers';

interface ProgramListSectionProps {
  programs: WorkshopProgram[];
  selectedProgramId: string;
  sectionCopy: SiteConfig['sectionCopy'];
  onSelectProgram: (programId: string) => void;
}

interface FlipProgramCardProps {
  program: WorkshopProgram;
  isSelected: boolean;
  sectionCopy: SiteConfig['sectionCopy'];
  onSelectProgram: (programId: string) => void;
}

function FlipProgramCard({
  program,
  isSelected,
  sectionCopy,
  onSelectProgram,
}: FlipProgramCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');

  const programImage = resolveProgramImage(program.image, failedImageSrc);
  const formattedPrice = formatPilotPrice(
    program.pilotPrice,
    sectionCopy.pilotPriceFallback
  );

  const borderStyleClass = isSelected
    ? 'border-2 border-ink-primary'
    : 'border border-sand-border hover:border-ink-muted';

  const handleCardPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    lastPointerTypeRef.current = event.pointerType;
  };

  const handleCardPointerEnter = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'touch') {
      setIsFlipped(true);
    }
  };

  const handleCardPointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'touch') {
      setIsFlipped(false);
    }
  };

  const handleCardClick = () => {
    if (lastPointerTypeRef.current === 'touch') {
      setIsFlipped((prev) => !prev);
      return;
    }
    onSelectProgram(program.id);
  };

  const handleSelectAction = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onSelectProgram(program.id);
  };

  return (
    <article
      id={`program-card-${program.id}`}
      onPointerDown={handleCardPointerDown}
      onPointerEnter={handleCardPointerEnter}
      onPointerLeave={handleCardPointerLeave}
      onClick={handleCardClick}
      className="scroll-mt-24 flip-card-perspective h-full cursor-pointer select-none"
    >
      <div
        className={`flip-card-inner h-full w-full grid grid-cols-1 grid-rows-1 ${
          isFlipped ? 'is-flipped' : ''
        }`}
      >
        {/* 앞면: 큰 이미지와 프로그램명 */}
        <div
          aria-hidden={isFlipped}
          className={`flip-card-face col-start-1 row-start-1 h-full w-full rounded-xl overflow-hidden bg-sand-surface flex flex-col transition-colors duration-200 ${borderStyleClass} ${
            isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <div className="relative flex-1 min-h-[220px] sm:min-h-[240px] w-full overflow-hidden bg-sand-subtle">
            {programImage ? (
              <img
                src={programImage.src}
                alt={programImage.alt}
                referrerPolicy="no-referrer"
                onError={() => setFailedImageSrc(programImage.src)}
                className="h-full w-full object-cover"
                style={{ objectPosition: programImage.focalPoint }}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-ink-muted">
                <ImageOff className="h-7 w-7" aria-hidden="true" />
                <span className="text-xs">워크숍 이미지</span>
              </div>
            )}

            {isSelected && (
              <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-md border border-sand-border bg-sand-surface/95 px-2.5 py-1 text-xs font-semibold text-brick">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{sectionCopy.selectedBadgeLabel}</span>
              </span>
            )}
          </div>

          <div className="px-5 py-4 sm:px-6 sm:py-5 border-t border-sand-border/80 bg-sand-surface flex items-center justify-between gap-3">
            <h3 className="font-serif text-lg sm:text-[1.25rem] font-bold leading-snug text-ink-primary">
              {program.title}
            </h3>
            <span className="lg:hidden text-xs font-medium text-ink-muted shrink-0">
              눌러서 보기
            </span>
          </div>
        </div>

        {/* 뒷면: 상세 요약 카드 구성 */}
        <div
          aria-hidden={!isFlipped}
          className={`flip-card-face flip-card-back col-start-1 row-start-1 h-full w-full rounded-xl bg-sand-surface p-5 sm:p-6 flex flex-col justify-between text-left transition-colors duration-200 ${borderStyleClass} ${
            isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div>
            {/* 1. 상단 줄: 왼쪽 배지, 오른쪽 선택 상태 */}
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center rounded-md border border-sand-border bg-sand-subtle px-2.5 py-1 font-medium text-ink-secondary">
                {program.badge}
              </span>

              {isSelected && (
                <span className="inline-flex items-center gap-1 font-semibold text-brick shrink-0 whitespace-nowrap">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{sectionCopy.selectedBadgeLabel}</span>
                </span>
              )}
            </div>

            {/* 2. 프로그램명 + 간략 설명 (2줄 이내) */}
            <h3 className="mt-4 font-serif text-xl sm:text-[1.3rem] font-bold leading-snug text-ink-primary">
              {program.title}
            </h3>
            <p className="mt-2 text-[14px] sm:text-[14.5px] leading-[1.6] text-ink-secondary line-clamp-2">
              {program.cardSummary}
            </p>

            {/* 3. 추천 대상 박스 */}
            <div className="mt-3.5 rounded-lg bg-[#F7F4EF] border border-sand-border/70 px-3.5 py-2.5">
              <p className="text-[12.5px] leading-[1.45] text-ink-secondary">
                “{program.cardQuote}”
              </p>
            </div>

            {/* 4. 핵심 스펙 요약 */}
            <div className="mt-3.5 flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-ink-muted">
              <Clock className="w-3.5 h-3.5 text-brick/80 shrink-0" aria-hidden="true" />
              <span>{program.specSummary}</span>
            </div>
          </div>

          {/* 5. 구분선 아래 하단 줄: 왼쪽 파일럿 특별가 + 가격, 오른쪽 액션 문구 */}
          <div className="mt-5 pt-4 border-t border-sand-border/80 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <span className="block text-[11px] font-medium text-ink-muted">
                {sectionCopy.pilotPriceLabel}
              </span>
              <span className="mt-0.5 block text-[13px] sm:text-sm font-semibold text-ink-primary">
                {formattedPrice}
              </span>
            </div>

            <button
              type="button"
              aria-pressed={isSelected}
              onClick={handleSelectAction}
              className={`inline-flex items-center gap-1 py-1 text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm transition-colors ${
                isSelected
                  ? 'text-brick'
                  : 'text-ink-primary hover:text-brick'
              }`}
            >
              <span>
                {isSelected ? '아래에서 상세 보기' : '이 프로그램 살펴보기'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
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

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {programs.map((program) => (
            <FlipProgramCard
              key={program.id}
              program={program}
              isSelected={program.id === selectedProgramId}
              sectionCopy={sectionCopy}
              onSelectProgram={onSelectProgram}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
