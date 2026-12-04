import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import type { HeroComparisonConfig } from '../data/siteConfig';
import {
  clampSplitPercent,
  cleanField,
  getComparisonBadgeVisibility,
  resolveFocalPoint,
} from '../utils/workshopHelpers';

interface HeroComparisonSliderProps {
  comparison: HeroComparisonConfig;
}

export function HeroComparisonSlider({ comparison }: HeroComparisonSliderProps) {
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [animateTransition, setAnimateTransition] = useState<boolean>(false);
  const [beforeFailed, setBeforeFailed] = useState<boolean>(false);
  const [afterFailed, setAfterFailed] = useState<boolean>(false);

  const frameRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<HTMLButtonElement | null>(null);
  const activePointerIdRef = useRef<number | null>(null);

  const roundedSplit = Math.round(splitPercent);
  const { showBeforeBadge, showAfterBadge } =
    getComparisonBadgeVisibility(splitPercent);

  const beforeSrc = cleanField(comparison.before.src) ?? '';
  const afterSrc = cleanField(comparison.after.src) ?? '';
  const beforeFocalPoint = resolveFocalPoint(comparison.before.focalPoint);
  const afterFocalPoint = resolveFocalPoint(comparison.after.focalPoint);

  const applySplit = (nextValue: number, animate: boolean) => {
    setAnimateTransition(animate);
    setSplitPercent(clampSplitPercent(nextValue));
  };

  const updateFromClientX = (clientX: number) => {
    const frameEl = frameRef.current;
    if (!frameEl) {
      return;
    }
    const rect = frameEl.getBoundingClientRect();
    if (rect.width <= 0) {
      return;
    }
    const percent = ((clientX - rect.left) / rect.width) * 100;
    applySplit(percent, false);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') {
      return;
    }
    setIsDragging(true);
    activePointerIdRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
    handleRef.current?.focus({ preventScroll: true });
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== event.pointerId) {
      return;
    }
    updateFromClientX(event.clientX);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== event.pointerId) {
      return;
    }
    setIsDragging(false);
    activePointerIdRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      applySplit(splitPercent - 5, true);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      applySplit(splitPercent + 5, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      applySplit(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      applySplit(100, true);
    }
  };

  const transitionClass = animateTransition
    ? 'transition-[clip-path,left] duration-200 ease-out'
    : '';

  return (
    <figure className="w-full rounded-2xl border border-sand-border bg-sand-surface p-3.5 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-xs sm:text-[13px] font-semibold tracking-[-0.01em] text-brick">
          {comparison.heading}
        </span>
        <span
          aria-live="polite"
          className="text-xs font-medium tabular-nums text-ink-muted"
        >
          {roundedSplit}% : {100 - roundedSplit}%
        </span>
      </div>

      {/* 인터랙티브 Before / After 비교 프레임 */}
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-xl border border-sand-border bg-sand-subtle touch-none cursor-ew-resize"
      >
        {/* After 레이어 (오른쪽/배경) */}
        <div className="absolute inset-0 h-full w-full">
          {!afterFailed ? (
            <img
              src={afterSrc}
              alt={comparison.after.alt}
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setAfterFailed(true)}
              className="pointer-events-none h-full w-full select-none object-cover"
              style={{ objectPosition: afterFocalPoint }}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-sand-subtle p-6 text-center text-ink-muted">
              <ImageOff className="h-7 w-7 text-ink-muted" aria-hidden="true" />
              <p className="text-xs font-medium">이미지를 불러오지 못했습니다</p>
              <span className="text-[11px]">{comparison.after.badgeLabel}</span>
            </div>
          )}
        </div>

        {/* Before 레이어 (왼쪽/상단 clip-path) */}
        <div
          className={`absolute inset-0 h-full w-full ${transitionClass}`}
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
        >
          {!beforeFailed ? (
            <img
              src={beforeSrc}
              alt={comparison.before.alt}
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setBeforeFailed(true)}
              className="pointer-events-none h-full w-full select-none object-cover"
              style={{ objectPosition: beforeFocalPoint }}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-sand-canvas p-6 text-center text-ink-muted">
              <ImageOff className="h-7 w-7 text-ink-muted" aria-hidden="true" />
              <p className="text-xs font-medium">이미지를 불러오지 못했습니다</p>
              <span className="text-[11px]">{comparison.before.badgeLabel}</span>
            </div>
          )}
        </div>

        {/* 좌측 하단 라벨 */}
        <div
          aria-hidden={!showBeforeBadge}
          className={`pointer-events-none absolute bottom-3 left-3 z-10 rounded-md bg-ink-primary/80 px-2.5 py-1 text-[11px] sm:text-xs font-medium text-sand-surface transition-opacity duration-200 ${
            showBeforeBadge ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {comparison.before.badgeLabel}
        </div>

        {/* 우측 하단 라벨 */}
        <div
          aria-hidden={!showAfterBadge}
          className={`pointer-events-none absolute bottom-3 right-3 z-10 rounded-md bg-brick/90 px-2.5 py-1 text-[11px] sm:text-xs font-medium text-sand-surface transition-opacity duration-200 ${
            showAfterBadge ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {comparison.after.badgeLabel}
        </div>

        {/* 중앙 세로 분할선 및 드래그 핸들 */}
        <div
          className={`pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 ${transitionClass}`}
          style={{ left: `${splitPercent}%` }}
        >
          <div className="mx-auto h-full w-0.5 bg-sand-surface shadow-[0_0_8px_rgba(34,30,27,0.45)]" />

          <button
            ref={handleRef}
            type="button"
            role="slider"
            aria-label="두 워크숍 장면 비교 슬라이더"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={roundedSplit}
            aria-valuetext={`${comparison.before.badgeLabel} ${roundedSplit}%`}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto absolute left-1/2 top-1/2 flex h-10 w-10 sm:h-11 sm:w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-brick bg-sand-surface text-brick shadow-md transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick cursor-ew-resize"
          >
            <span className="inline-flex items-center -space-x-1" aria-hidden="true">
              <ChevronLeft className="h-4 w-4 stroke-[2.4]" />
              <ChevronRight className="h-4 w-4 stroke-[2.4]" />
            </span>
          </button>
        </div>
      </div>
    </figure>
  );
}
