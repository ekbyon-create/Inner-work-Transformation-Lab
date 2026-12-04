import type {
  HeroComparisonConfig,
  HeroPhotoConfig,
  ProgramImageConfig,
  WorkshopProgram,
} from '../data/siteConfig';

const PLACEHOLDER_TOKEN = '[입력 필요]';

/**
 * Returns true if the value is missing, whitespace-only, or left as '[입력 필요]'.
 */
export function isPlaceholderOrEmpty(value?: string | null): boolean {
  if (typeof value !== 'string') {
    return true;
  }
  const trimmed = value.trim();
  return trimmed.length === 0 || trimmed === PLACEHOLDER_TOKEN;
}

/**
 * Returns a trimmed non-placeholder string, or null when missing.
 */
export function cleanField(value?: string | null): string | null {
  if (isPlaceholderOrEmpty(value)) {
    return null;
  }
  return value!.trim();
}

/**
 * Validates and returns a safe external http(s) URL, or null when unset/invalid.
 * Never falls back to another program's URL.
 */
export function resolveExternalUrl(rawUrl?: string | null): string | null {
  const cleaned = cleanField(rawUrl);
  if (!cleaned) {
    return null;
  }
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export interface HighlightSegment {
  text: string;
  highlighted: boolean;
}

/**
 * Splits a question string so that at most ONE phrase receives the brick-red underline highlight.
 */
export function splitHighlightSegments(
  question: string,
  highlightPhrase?: string | null
): HighlightSegment[] {
  const cleanedQuestion = cleanField(question);
  if (!cleanedQuestion) {
    return [];
  }

  const cleanedPhrase = cleanField(highlightPhrase);
  if (!cleanedPhrase) {
    return [{ text: cleanedQuestion, highlighted: false }];
  }

  const index = cleanedQuestion.indexOf(cleanedPhrase);
  if (index === -1) {
    return [{ text: cleanedQuestion, highlighted: false }];
  }

  const segments: HighlightSegment[] = [];
  const before = cleanedQuestion.slice(0, index);
  const after = cleanedQuestion.slice(index + cleanedPhrase.length);

  if (before.length > 0) {
    segments.push({ text: before, highlighted: false });
  }
  segments.push({ text: cleanedPhrase, highlighted: true });
  if (after.length > 0) {
    segments.push({ text: after, highlighted: false });
  }

  return segments;
}

/**
 * Appends '(예시)' immediately next to an operator-provided practice value.
 * Returns null if the value is unset or left as '[입력 필요]'.
 */
export function formatExampleValue(value?: string | null): string | null {
  const cleaned = cleanField(value);
  if (!cleaned) {
    return null;
  }
  if (cleaned.endsWith('(예시)')) {
    return cleaned;
  }
  return `${cleaned} (예시)`;
}

/**
 * Determines whether the hero circular photo and its caption should be shown.
 * Collapses both when photo src is empty/placeholder or failed to load.
 */
export function shouldDisplayHeroPhoto(
  photo: HeroPhotoConfig,
  imageFailed: boolean
): boolean {
  if (imageFailed) {
    return false;
  }
  return cleanField(photo.src) !== null;
}

/**
 * Resolves a program image config if a valid src is set and has not failed to load.
 */
export function resolveProgramImage(
  image: ProgramImageConfig | undefined,
  failedSrc: string | null
): { src: string; alt: string; caption: string | null; focalPoint: string } | null {
  if (!image) {
    return null;
  }
  const src = cleanField(image.src);
  if (!src || failedSrc === src) {
    return null;
  }
  return {
    src,
    alt: cleanField(image.alt) ?? '워크숍 현장 사진',
    caption: cleanField(image.caption),
    focalPoint: resolveFocalPoint(image.focalPoint),
  };
}

/**
 * Resolves the focal point CSS object-position safely.
 */
export function resolveFocalPoint(focalPoint?: string | null): string {
  const cleaned = cleanField(focalPoint);
  return cleaned ?? '50% 50%';
}

/**
 * Selects a program by id, falling back to the first program (representative).
 */
export function getProgramById(
  programs: WorkshopProgram[],
  id: string
): WorkshopProgram {
  return programs.find((program) => program.id === id) ?? programs[0];
}

export interface GoogleFormLinks {
  openUrl: string;
  embedUrl: string | null;
}

/**
 * Resolves a public Google Form URL (or external application URL) into a safe
 * external open URL and, when hosted on docs.google.com/forms, an embeddable URL.
 */
export function resolveGoogleFormUrls(
  programApplyUrl?: string | null,
  sharedGoogleFormUrl?: string | null
): GoogleFormLinks | null {
  const validUrl =
    resolveExternalUrl(programApplyUrl) ?? resolveExternalUrl(sharedGoogleFormUrl);
  if (!validUrl) {
    return null;
  }

  try {
    const openParsed = new URL(validUrl);
    if (
      openParsed.hostname === 'docs.google.com' &&
      openParsed.pathname.startsWith('/forms/')
    ) {
      if (openParsed.pathname.endsWith('/edit')) {
        openParsed.pathname = openParsed.pathname.replace(/\/edit$/, '/viewform');
      }
      openParsed.searchParams.delete('embedded');
      const openUrl = openParsed.toString();

      const embedParsed = new URL(openUrl);
      embedParsed.searchParams.set('embedded', 'true');
      return {
        openUrl,
        embedUrl: embedParsed.toString(),
      };
    }

    return {
      openUrl: validUrl,
      embedUrl: null,
    };
  } catch {
    return null;
  }
}

/**
 * Clamps a split comparison slider percentage between 0 and 100 with 0.1 precision.
 */
export function clampSplitPercent(value: number): number {
  if (!Number.isFinite(value)) {
    return 50;
  }
  const rounded = Math.round(value * 10) / 10;
  return Math.min(100, Math.max(0, rounded));
}

/**
 * Determines whether the corner overlay labels should stay visible at the given split percent.
 */
export function getComparisonBadgeVisibility(splitPercent: number): {
  showBeforeBadge: boolean;
  showAfterBadge: boolean;
} {
  return {
    showBeforeBadge: splitPercent >= 15,
    showAfterBadge: splitPercent <= 85,
  };
}

/**
 * Returns true when both before and after comparison images have valid non-placeholder sources.
 */
export function shouldDisplayHeroComparison(
  comparison?: HeroComparisonConfig | null
): comparison is HeroComparisonConfig {
  if (!comparison) {
    return false;
  }
  return (
    cleanField(comparison.before?.src) !== null &&
    cleanField(comparison.after?.src) !== null
  );
}

export const HERO_TYPING_INTERVAL_MS = 120;
export const HERO_TYPING_PAUSE_MS = 2000;

/**
 * Slices highlight segments up to `charCount` Unicode characters while preserving highlight flags.
 */
export function sliceHighlightSegments(
  segments: HighlightSegment[],
  charCount: number
): HighlightSegment[] {
  if (charCount <= 0 || segments.length === 0) {
    return [];
  }

  let remaining = charCount;
  const sliced: HighlightSegment[] = [];

  for (const segment of segments) {
    if (remaining <= 0) {
      break;
    }
    const chars = Array.from(segment.text);
    if (chars.length <= remaining) {
      sliced.push(segment);
      remaining -= chars.length;
    } else {
      sliced.push({
        text: chars.slice(0, remaining).join(''),
        highlighted: segment.highlighted,
      });
      remaining = 0;
    }
  }

  return sliced;
}

/**
 * Formats a program's pilot price, falling back to '참가비 안내 예정' when empty or '[입력 필요]'.
 */
export function formatPilotPrice(
  value?: string | null,
  fallback = '참가비 안내 예정'
): string {
  return cleanField(value) ?? fallback;
}

export interface YoutubeShortsUrls {
  embedUrl: string;
  directUrl: string;
}

/**
 * Builds YouTube Shorts embed and direct share URLs from a sanitized YouTube video ID.
 */
export function buildYoutubeShortsUrls(
  videoId?: string | null
): YoutubeShortsUrls | null {
  const cleaned = cleanField(videoId);
  if (!cleaned || !/^[A-Za-z0-9_-]{6,20}$/.test(cleaned)) {
    return null;
  }
  return {
    embedUrl: `https://www.youtube.com/embed/${cleaned}?rel=0&modestbranding=1&playsinline=1`,
    directUrl: `https://youtube.com/shorts/${cleaned}?feature=share`,
  };
}
