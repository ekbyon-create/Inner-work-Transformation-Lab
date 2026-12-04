import { useState } from 'react';
import { VideoOff } from 'lucide-react';
import type { ShortsConfig } from '../data/siteConfig';
import { cleanField } from '../utils/workshopHelpers';

interface ShortsSectionProps {
  shorts: ShortsConfig;
}

export function ShortsSection({ shorts }: ShortsSectionProps) {
  const [videoFailed, setVideoFailed] = useState(false);

  const primarySrc = cleanField(shorts.videoSrc);
  const fallbackSrc = cleanField(shorts.fallbackVideoSrc);
  const hasVideo = primarySrc !== null || fallbackSrc !== null;

  return (
    <section
      id="shorts"
      aria-labelledby="shorts-heading"
      className="pb-11 sm:pb-14"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-2xl border border-sand-border bg-sand-surface p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-center">
            {/* 왼쪽(데스크톱) / 아래(모바일): 9:16 세로 영상 플레이어 */}
            <div className="order-2 md:order-1 md:col-span-5 lg:col-span-4 flex flex-col items-center">
              <div className="w-full max-w-[300px] aspect-[9/16] overflow-hidden rounded-2xl border border-sand-border bg-ink-primary shadow-md">
                {hasVideo && !videoFailed ? (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={shorts.title}
                    className="h-full w-full object-cover"
                  >
                    {primarySrc && (
                      <source
                        src={primarySrc}
                        type="video/mp4"
                        onError={!fallbackSrc ? () => setVideoFailed(true) : undefined}
                      />
                    )}
                    {fallbackSrc && (
                      <source
                        src={fallbackSrc}
                        type="video/mp4"
                        onError={() => setVideoFailed(true)}
                      />
                    )}
                  </video>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-sand-subtle p-6 text-center text-ink-muted">
                    <VideoOff className="h-8 w-8" aria-hidden="true" />
                    <p className="text-sm font-medium text-ink-secondary">
                      영상을 준비하고 있어요
                    </p>
                    <p className="text-xs leading-relaxed">
                      연결된 영상 파일이 확인되면 이곳에서 바로 재생됩니다.
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-3 text-center text-xs sm:text-[13px] font-medium text-ink-muted">
                {shorts.caption}
              </p>
            </div>

            {/* 오른쪽(데스크톱) / 위(모바일): 영상 소개 텍스트 */}
            <div className="order-1 md:order-2 md:col-span-7 lg:col-span-8 flex flex-col items-start text-left">
              <p className="text-xs sm:text-[13px] font-semibold tracking-[-0.01em] text-brick">
                {shorts.eyebrow}
              </p>

              <h2
                id="shorts-heading"
                className="mt-3 font-serif text-[1.45rem] sm:text-[1.875rem] lg:text-[2.1rem] font-bold leading-[1.42] tracking-[-0.02em] text-ink-primary"
              >
                {shorts.title}
              </h2>

              <p className="mt-4 sm:mt-5 max-w-xl text-[15px] sm:text-base leading-[1.85] text-ink-secondary">
                {shorts.description}
              </p>

              <ul
                aria-label="워크숍 키워드"
                className="mt-6 sm:mt-7 flex flex-wrap gap-2"
              >
                {shorts.hashtags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-sand-border bg-sand-canvas px-3 py-1.5 text-xs sm:text-[13px] font-medium text-ink-secondary"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
