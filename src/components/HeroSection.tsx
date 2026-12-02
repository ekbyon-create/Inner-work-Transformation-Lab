import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';
import {
  cleanField,
  resolveFocalPoint,
  shouldDisplayHeroPhoto,
  splitHighlightSegments,
} from '../utils/workshopHelpers';

interface HeroSectionProps {
  hero: SiteConfig['hero'];
  onViewSteps: () => void;
}

export function HeroSection({ hero, onViewSteps }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const eyebrow = cleanField(hero.eyebrow);
  const firstQuestion = cleanField(hero.firstQuestion);
  const questionSegments = firstQuestion
    ? splitHighlightSegments(firstQuestion, hero.highlightPhrase)
    : [];
  const showPhoto = shouldDisplayHeroPhoto(hero.photo, imageFailed);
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
            showPhoto
              ? 'grid grid-cols-1 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-6 items-center'
              : 'max-w-3xl'
          }
        >
          {/* 1. 첫 헤더 문구 / 첫 질문 자리 */}
          <div
            className={
              showPhoto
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
              <h1 className="font-serif text-[1.75rem] sm:text-[2.25rem] lg:text-[2.625rem] font-bold leading-[1.42] tracking-[-0.02em] text-ink-primary">
                {questionSegments.map((segment, index) =>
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
                )}
              </h1>
            ) : (
              !eyebrow && <div className="h-5 sm:h-7" aria-hidden="true" />
            )}
          </div>

          {/* 2. 현장 원형 사진 및 원 밖의 설명 (미입력 또는 로딩 실패 시 함께 접힘) */}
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
              showPhoto
                ? 'lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start'
                : ''
            }
          >
            {firstQuestion ? (
              <p
                className={`mt-4 sm:mt-5 ${
                  showPhoto ? 'lg:mt-0' : ''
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
