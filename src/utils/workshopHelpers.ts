import type {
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
