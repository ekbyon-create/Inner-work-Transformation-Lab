import { useState } from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import type {
  PracticeExampleInfo,
  SiteConfig,
  WorkshopProgram,
} from '../data/siteConfig';
import {
  buildYoutubeShortsUrls,
  cleanField,
  formatExampleValue,
  resolveExternalUrl,
  resolveProgramImage,
} from '../utils/workshopHelpers';

interface ProgramDetailSectionProps {
  program: WorkshopProgram;
  sectionCopy: SiteConfig['sectionCopy'];
  practiceInfo: PracticeExampleInfo;
  onBackToList: () => void;
}

export function ProgramDetailSection({
  program,
  sectionCopy,
  practiceInfo,
  onBackToList,
}: ProgramDetailSectionProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);

  const applyHref = resolveExternalUrl(program.applyUrl);
  const noticeHref = resolveExternalUrl(program.noticeUrl);
  const formattedPrice = formatExampleValue(practiceInfo.price);
  const formattedContact = formatExampleValue(practiceInfo.contact);
  const hasPracticeInfo = formattedPrice !== null || formattedContact !== null;
  const programImage = resolveProgramImage(program.image, failedImageSrc);
  const youtubeShorts = program.shortsVideo
    ? buildYoutubeShortsUrls(program.shortsVideo.videoId)
    : null;

  return (
    <section
      id="program-detail"
      aria-labelledby="detail-program-title"
      className="scroll-mt-20 pb-10 sm:pb-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <article className="bg-sand-surface border border-sand-border rounded-2xl px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* 상세 상단 메타 및 목록 복귀 */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink-muted">
              <span className="font-medium">{program.category}</span>
              {program.standaloneNote && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{program.standaloneNote}</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onBackToList}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-ink-muted hover:text-ink-primary underline underline-offset-4 decoration-sand-border hover:decoration-ink-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
            >
              <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{sectionCopy.backToListLabel}</span>
            </button>
          </div>

          {/* 선택한 프로그램 이름 */}
          <h2
            id="detail-program-title"
            className="mt-4 font-serif text-[1.625rem] sm:text-[2rem] lg:text-[2.25rem] font-bold leading-snug tracking-[-0.02em] text-ink-primary"
          >
            {program.title}
          </h2>

          {/* 프로그램 설명 (이런 분께 권해요 / 워크숍에서 하는 일 / 가져가는 것) + 프로그램 이미지 */}
          <div className="mt-8 sm:mt-10 pt-8 sm:pt-10 border-t border-sand-border">
            <div
              className={
                programImage
                  ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'
                  : ''
              }
            >
              <div
                className={
                  programImage
                    ? 'order-last lg:order-first lg:col-span-7 divide-y divide-sand-border'
                    : 'divide-y divide-sand-border'
                }
              >
                <div className="pb-6 sm:pb-7">
                  <h3 className="text-sm sm:text-[15px] font-semibold text-ink-muted">
                    {sectionCopy.recommendedForHeading}
                  </h3>
                  <p className="mt-2.5 text-[15px] sm:text-base leading-[1.82] text-ink-primary">
                    {program.recommendedFor}
                  </p>
                </div>

                <div className="py-6 sm:py-7">
                  <h3 className="text-sm sm:text-[15px] font-semibold text-ink-muted">
                    {sectionCopy.whatWeDoHeading}
                  </h3>
                  <p className="mt-2.5 text-[15px] sm:text-base leading-[1.82] text-ink-primary">
                    {program.whatWeDo}
                  </p>
                </div>

                <div className="pt-6 sm:pt-7">
                  <h3 className="text-sm sm:text-[15px] font-semibold text-ink-muted">
                    {sectionCopy.takeawayHeading}
                  </h3>
                  <p className="mt-2.5 text-[15px] sm:text-base leading-[1.82] text-ink-primary">
                    {program.takeaway}
                  </p>
                </div>
              </div>

              {programImage && (
                <figure className="order-first lg:order-last lg:col-span-5 w-full">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-sand-border bg-sand-subtle">
                    <img
                      key={programImage.src}
                      src={programImage.src}
                      alt={programImage.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImageSrc(programImage.src)}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: programImage.focalPoint }}
                    />
                  </div>
                  {programImage.caption && (
                    <figcaption className="mt-3 text-[13px] leading-relaxed text-ink-muted">
                      {programImage.caption}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          </div>

          {/* 25초 유튜브 쇼츠 소개 영상 ('자기변형게임 워크숍' 선택 시에만 진행 순서 위에 노출) */}
          {program.shortsVideo && youtubeShorts && (
            <div className="mt-10 pt-10 border-t border-sand-border">
              <div className="rounded-2xl border border-sand-border bg-sand-canvas/70 p-5 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-9 lg:gap-10 items-center">
                  <div className="order-2 md:order-1 md:col-span-5 lg:col-span-4 flex flex-col items-center">
                    <div className="w-full max-w-[280px] aspect-[9/16] overflow-hidden rounded-2xl border border-sand-border bg-ink-primary shadow-md">
                      <iframe
                        src={youtubeShorts.embedUrl}
                        title={program.shortsVideo.iframeTitle}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>

                    <p className="mt-3 text-center text-xs sm:text-[13px] font-medium text-ink-muted">
                      {program.shortsVideo.caption}
                    </p>
                    <a
                      href={youtubeShorts.directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 min-h-[36px] text-xs sm:text-[13px] font-medium text-ink-secondary hover:text-brick underline underline-offset-4 decoration-sand-border hover:decoration-brick transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
                    >
                      {program.shortsVideo.directLinkLabel}
                    </a>
                  </div>

                  <div className="order-1 md:order-2 md:col-span-7 lg:col-span-8 flex flex-col items-start text-left">
                    <p className="text-xs sm:text-[13px] font-semibold tracking-[-0.01em] text-brick">
                      {program.shortsVideo.eyebrow}
                    </p>

                    <h3 className="mt-2.5 font-serif text-[1.35rem] sm:text-[1.75rem] lg:text-[1.95rem] font-bold leading-[1.42] tracking-[-0.02em] text-ink-primary">
                      {program.shortsVideo.title}
                    </h3>

                    <p className="mt-4 max-w-xl text-[15px] sm:text-base leading-[1.82] text-ink-secondary">
                      {program.shortsVideo.description}
                    </p>

                    <ul
                      aria-label="자기변형게임 워크숍 키워드"
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {program.shortsVideo.hashtags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-sand-border bg-sand-surface px-3 py-1.5 text-xs sm:text-[13px] font-medium text-ink-secondary"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 워크숍 진행 순서 */}
          <div
            id="workshop-steps"
            className="scroll-mt-16 pt-10 sm:pt-12 mt-4 border-t border-sand-border"
          >
            <h3 className="font-serif text-xl sm:text-[1.5rem] font-bold tracking-[-0.015em] text-ink-primary">
              {sectionCopy.stepsHeading}
            </h3>

            {program.steps.length > 0 ? (
              <ol className="mt-7 divide-y divide-sand-border/80">
                {program.steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="py-5 sm:py-6 first:pt-0 last:pb-0 flex items-start gap-4 sm:gap-6"
                  >
                    <span className="font-serif text-lg sm:text-xl font-bold text-brick tabular-nums w-8 sm:w-10 shrink-0 leading-[1.5]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 max-w-2xl">
                      <p className="text-base sm:text-[17px] font-semibold leading-snug text-ink-primary">
                        {step.title}
                      </p>
                      <p className="mt-2 text-[15px] sm:text-base leading-[1.8] text-ink-secondary">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-6 rounded-xl bg-sand-canvas px-5 py-6 text-[15px] sm:text-base leading-relaxed text-ink-secondary">
                {sectionCopy.stepsPreparingMessage}
              </p>
            )}
          </div>

          {/* 참여 안내 */}
          <div
            id="participation"
            className="scroll-mt-24 pt-10 sm:pt-12 mt-10 sm:mt-12 border-t border-sand-border"
          >
            <p className="text-xs sm:text-[13px] font-medium text-ink-muted">
              {sectionCopy.participationHeading}
            </p>
            <h3 className="mt-1.5 font-serif text-xl sm:text-[1.5rem] font-bold text-ink-primary">
              {program.title}
            </h3>

            {hasPracticeInfo && (
              <dl className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-2 text-sm sm:text-[15px] text-ink-secondary">
                {formattedPrice && (
                  <div className="flex items-baseline gap-2">
                    <dt className="font-medium text-ink-muted">
                      {sectionCopy.examplePriceLabel}
                    </dt>
                    <dd>{formattedPrice}</dd>
                  </div>
                )}
                {formattedContact && (
                  <div className="flex items-baseline gap-2">
                    <dt className="font-medium text-ink-muted">
                      {sectionCopy.exampleContactLabel}
                    </dt>
                    <dd>{formattedContact}</dd>
                  </div>
                )}
              </dl>
            )}

            <div className="mt-7 flex flex-col items-start gap-4">
              {applyHref ? (
                <div className="flex flex-col items-start gap-2.5 w-full sm:w-auto">
                  <a
                    href={applyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${program.title} ${sectionCopy.applyButtonLabel}`}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-7 py-3 rounded-lg bg-[#A64B38] text-sand-surface text-[15px] font-medium hover:bg-[#8E3D2D] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A64B38]"
                  >
                    <span>{sectionCopy.applyButtonLabel}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  {cleanField(sectionCopy.applyHelperNotice) && (
                    <p className="text-[13px] leading-relaxed text-ink-muted">
                      {sectionCopy.applyHelperNotice}
                    </p>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-7 py-3 rounded-lg bg-sand-subtle text-ink-secondary border border-sand-border text-[15px] font-medium cursor-not-allowed whitespace-nowrap"
                >
                  <span>{sectionCopy.applyButtonLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{sectionCopy.linkPreparingLabel}</span>
                </button>
              )}

              {noticeHref ? (
                <a
                  href={noticeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-medium text-ink-primary underline underline-offset-4 decoration-ink-muted hover:decoration-ink-primary transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
                >
                  <span>{sectionCopy.noticeLinkLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 min-h-[40px] text-sm sm:text-[15px] text-ink-muted cursor-default"
                >
                  <span className="underline underline-offset-4 decoration-sand-border">
                    {sectionCopy.noticeLinkLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{sectionCopy.linkPreparingLabel}</span>
                </span>
              )}
            </div>

            <div className="mt-10 pt-6 border-t border-sand-border/70">
              <button
                type="button"
                onClick={onBackToList}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-ink-muted hover:text-ink-primary underline underline-offset-4 decoration-sand-border hover:decoration-ink-primary transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick rounded-sm"
              >
                <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{sectionCopy.backToListLabel}</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
