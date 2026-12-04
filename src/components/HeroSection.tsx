import { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';
import {
  HERO_TYPING_INTERVAL_MS,
  HERO_TYPING_PAUSE_MS,
  cleanField,
  resolveFocalPoint,
  shouldDisplayHeroComparison,
  shouldDisplayHeroPhoto,
  sliceHighlightSegments,
  splitHighlightSegments,
  type HighlightSegment,
} from '../utils/workshopHelpers';
import { HeroComparisonSlider } from './HeroComparisonSlider';

interface HeroSectionProps {
  hero: SiteConfig['hero'];
  onViewSteps: () => void;
}

function renderHighlightSegments(segments: HighlightSegment[]) {
  return segments.map((segment, index) =>
    segment.highlighted ? (
      <span
        key={index}
        className="underline decoration-brick decoration-2 underline-offset-[7px]"
      >
        {segment.text}
      </span>
    ) : (
      <span key={index}>{segment.text}</span>
    )
  );
}

export function HeroSection({ hero, onViewSteps }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const eyebrow = cleanField(hero.eyebrow);
  const firstQuestion = cleanField(hero.firstQuestion);
  const questionSegments = useMemo(
    () =>
      firstQuestion
        ? splitHighlightSegments(firstQuestion, hero.highlightPhrase)
        : [],
    [firstQuestion, hero.highlightPhrase]
  );
  const totalQuestionChars = useMemo(
    () => (firstQuestion ? Array.from(firstQuestion).length : 0),
    [firstQuestion]
  );

  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    setTypedCount(0);
  }, [firstQuestion]);

  useEffect(() => {
    if (totalQuestionChars <= 0) {
      return;
    }

    const isComplete = typedCount >= totalQuestionChars;
    const delay = isComplete ? HERO_TYPING_PAUSE_MS : HERO_TYPING_INTERVAL_MS;
    const timerId = window.setTimeout(() => {
      setTypedCount((prev) => (prev >= totalQuestionChars ? 0 : prev + 1));
    }, delay);

    return () => window.clearTimeout(timerId);
  }, [typedCount, totalQuestionChars]);

  const typedSegments = useMemo(
    () => sliceHighlightSegments(questionSegments, typedCount),
    [questionSegments, typedCount]
  );

  const showComparison = shouldDisplayHeroComparison(hero.comparison);
  const showPhoto = !showComparison && shouldDisplayHeroPhoto(hero.photo, imageFailed);
  const showRightVisual = showComparison || showPhoto;
  const photoCaption = cleanField(hero.photo.caption);
  const photoAlt = cleanField(hero.photo.alt) ?? '변형연구소 워크숍 현장';
  const focalPoint = resolveFocalPoint(hero.photo.focalPoint);

  return (
    <section
      id="top"
      className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          className={
            showRightVisual
              ? 'grid grid-cols-1 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-6 items-center'
              : 'max-w-3xl'
          }
        >
          {/* 1. 첫 헤더 문구 / 첫 질문 자리 */}
          <div
            className={
              showRightVisual
                ? 'lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end'
                : ''
            }
          >
            {eyebrow && (
              <p className="mb-3 sm:mb-4 text-sm sm:text-[15px] font-medium tracking-[-0.01em] text-brick">
                {eyebrow}
              </p>
            )}

            {firstQuestion ? (
              <h1
                aria-label={firstQuestion}
                className="relative font-serif text-[1.75rem] sm:text-[2.25rem] lg:text-[2.625rem] font-bold leading-[1.42] tracking-[-0.02em] text-ink-primary [text-wrap:wrap]"
              >
                {/* 전체 문구 길이에 맞춰 높이를 고정해 타이핑 중 아래 영역이 밀리지 않도록 함 */}
                <span aria-hidden="true" className="invisible block select-none">
                  {renderHighlightSegments(questionSegments)}
                  <span className="inline-block ml-0.5 font-normal">|</span>
                </span>
                <span aria-hidden="true" className="absolute inset-0 block">
                  {renderHighlightSegments(typedSegments)}
                  <span className="hero-typing-cursor inline-block ml-0.5 font-normal text-brick">
                    |
                  </span>
                </span>
              </h1>
            ) : (
              !eyebrow && <div className="h-5 sm:h-7" aria-hidden="true" />
            )}
          </div>

          {/* 2. 오른쪽 비주얼 (인터랙티브 비교 슬라이드 우선, 미설정 시 원형 사진) */}
          {showComparison && hero.comparison && (
            <div className="mt-8 mb-8 lg:my-0 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
              <HeroComparisonSlider comparison={hero.comparison} />
            </div>
          )}

          {showPhoto && (
            <figure className="mt-8 mb-8 lg:my-0 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 flex flex-col items-center">
              <div className="relative w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[420px] aspect-square">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-6 sm:right-8 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-brick/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 -left-2 sm:-left-3 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-ochre-dot/85"
                />
                <div className="w-full h-full rounded-full overflow-hidden border border-sand-border bg-sand-subtle">
                  <img
                    src={cleanField(hero.photo.src) ?? ''}
                    alt={photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: focalPoint }}
                  />
                </div>
              </div>

              {photoCaption && (
                <figcaption className="mt-5 max-w-[360px] text-center text-sm leading-relaxed text-ink-muted">
                  {photoCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* 3. 소개 문구 및 '워크숍 진행 순서 보기' 버튼 */}
          <div
            className={
              showRightVisual
                ? 'lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start'
                : ''
            }
          >
            {firstQuestion ? (
              <p
                className={`mt-4 sm:mt-5 ${
                  showRightVisual ? 'lg:mt-0' : ''
                } text-base sm:text-lg lg:text-[1.1875rem] leading-[1.75] text-ink-secondary`}
              >
                {hero.introCopy}
              </p>
            ) : (
              <h1 className="font-serif text-[1.6875rem] sm:text-[2.25rem] lg:text-[2.625rem] font-bold leading-[1.48] tracking-[-0.02em] text-ink-primary">
                {hero.introCopy}
              </h1>
            )}

            <div className="mt-8 sm:mt-10">
              <button
                type="button"
                onClick={onViewSteps}
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-full border border-ink-primary bg-transparent text-ink-primary text-[15px] font-medium transition-colors duration-200 hover:bg-ink-primary hover:text-sand-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick whitespace-nowrap cursor-pointer"
              >
                <span>{hero.stepsCtaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
