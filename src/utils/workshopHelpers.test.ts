import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  HERO_TYPING_INTERVAL_MS,
  HERO_TYPING_PAUSE_MS,
  buildYoutubeShortsUrls,
  clampSplitPercent,
  cleanField,
  formatExampleValue,
  formatPilotPrice,
  getComparisonBadgeVisibility,
  getProgramById,
  isPlaceholderOrEmpty,
  resolveExternalUrl,
  resolveFocalPoint,
  resolveGoogleFormUrls,
  resolveProgramImage,
  shouldDisplayHeroComparison,
  shouldDisplayHeroPhoto,
  sliceHighlightSegments,
  splitHighlightSegments,
} from './workshopHelpers';
import { buildSeoUrls } from './seoMetadata';

test('isPlaceholderOrEmpty treats empty strings, whitespace, null, and [입력 필요] as unset', () => {
  assert.equal(isPlaceholderOrEmpty(undefined), true);
  assert.equal(isPlaceholderOrEmpty(null), true);
  assert.equal(isPlaceholderOrEmpty(''), true);
  assert.equal(isPlaceholderOrEmpty('   '), true);
  assert.equal(isPlaceholderOrEmpty('[입력 필요]'), true);
  assert.equal(isPlaceholderOrEmpty('  [입력 필요]  '), true);
  assert.equal(isPlaceholderOrEmpty('실제 값'), false);
});

test('cleanField trims valid values and returns null for placeholders', () => {
  assert.equal(cleanField('[입력 필요]'), null);
  assert.equal(cleanField('  올해의 장면  '), '올해의 장면');
});

test('resolveExternalUrl accepts valid http(s) URLs and rejects placeholders or unsafe schemes', () => {
  assert.equal(resolveExternalUrl('[입력 필요]'), null);
  assert.equal(resolveExternalUrl(''), null);
  assert.equal(resolveExternalUrl('javascript:alert(1)'), null);
  assert.equal(resolveExternalUrl('not-a-url'), null);
  assert.equal(
    resolveExternalUrl('https://example.com/apply'),
    'https://example.com/apply'
  );
  assert.equal(
    resolveExternalUrl('http://example.com/notice?id=1'),
    'http://example.com/notice?id=1'
  );
});

test('splitHighlightSegments underlines only the first matching phrase once', () => {
  const segments = splitHighlightSegments(
    '올해 내가 지켜낸 것과 내년에도 지키고 싶은 것은 무엇인가요?',
    '지켜낸 것'
  );
  assert.deepEqual(segments, [
    { text: '올해 내가 ', highlighted: false },
    { text: '지켜낸 것', highlighted: true },
    { text: '과 내년에도 지키고 싶은 것은 무엇인가요?', highlighted: false },
  ]);

  const noHighlight = splitHighlightSegments('올해를 돌아보는 질문', '[입력 필요]');
  assert.deepEqual(noHighlight, [{ text: '올해를 돌아보는 질문', highlighted: false }]);

  const emptyQuestion = splitHighlightSegments('[입력 필요]', '질문');
  assert.deepEqual(emptyQuestion, []);
});

test('formatExampleValue hides unset values and appends (예시) to operator-provided values', () => {
  assert.equal(formatExampleValue('[입력 필요]'), null);
  assert.equal(formatExampleValue(''), null);
  assert.equal(formatExampleValue('50,000원'), '50,000원 (예시)');
  assert.equal(formatExampleValue('hello@example.com'), 'hello@example.com (예시)');
  assert.equal(formatExampleValue('50,000원 (예시)'), '50,000원 (예시)');
});

test('shouldDisplayHeroPhoto collapses photo when unset or load fails', () => {
  assert.equal(
    shouldDisplayHeroPhoto(SITE_CONFIG.hero.photo, false),
    false
  );
  assert.equal(
    shouldDisplayHeroPhoto(
      { src: '/images/scene.jpg', alt: '현장', caption: '활동 모습', focalPoint: '50% 40%' },
      false
    ),
    true
  );
  assert.equal(
    shouldDisplayHeroPhoto(
      { src: '/images/scene.jpg', alt: '현장', caption: '활동 모습', focalPoint: '50% 40%' },
      true
    ),
    false
  );
});

test('resolveFocalPoint falls back to center when unset', () => {
  assert.equal(resolveFocalPoint('[입력 필요]'), '50% 50%');
  assert.equal(resolveFocalPoint('40% 30%'), '40% 30%');
});

test('default SITE_CONFIG has year-end-reflection first with 4 steps and unset placeholders for optional fields', () => {
  assert.equal(SITE_CONFIG.programs.length, 3);
  assert.equal(SITE_CONFIG.programs[0].id, 'year-end-reflection');
  assert.equal(SITE_CONFIG.programs[0].steps.length, 4);
  assert.equal(SITE_CONFIG.programs[1].steps.length, 0);
  assert.equal(SITE_CONFIG.programs[2].steps.length, 0);
  assert.equal(cleanField(SITE_CONFIG.hero.eyebrow), '깨어 품는 시간, 변형연구소');
  assert.equal(
    cleanField(SITE_CONFIG.hero.firstQuestion),
    '보이는 만큼 바뀝니다. 관점이, 선택이, 그리고 삶이'
  );
  assert.equal(formatExampleValue(SITE_CONFIG.practiceInfo.price), null);
  assert.equal(formatExampleValue(SITE_CONFIG.practiceInfo.contact), null);
  assert.equal(SITE_CONFIG.footerNotice, '연습용 예시 페이지');

  const expectedGoogleFormUrl =
    'https://docs.google.com/forms/d/e/1FAIpQLSc3aduyDhICD1JX3_Ks9qYDuTSxJn9MfHqBZmgUmrbtsGhPFw/viewform';
  for (const program of SITE_CONFIG.programs) {
    assert.equal(resolveExternalUrl(program.applyUrl), expectedGoogleFormUrl);
    assert.equal(resolveExternalUrl(program.noticeUrl), null);
  }

  const lego = getProgramById(SITE_CONFIG.programs, 'lego-self-exploration');
  assert.equal(lego.title, '레고 자기탐색 워크숍');

  const fallback = getProgramById(SITE_CONFIG.programs, 'unknown-id');
  assert.equal(fallback.id, 'year-end-reflection');
});

test('resolveProgramImage returns image details for configured programs and collapses on failure or placeholder', () => {
  for (const program of SITE_CONFIG.programs) {
    const resolved = resolveProgramImage(program.image, null);
    assert.ok(resolved);
    assert.ok(resolved.src.startsWith('/assets/aistudio/'));
    assert.equal(resolveProgramImage(program.image, resolved.src), null);
  }

  assert.equal(
    resolveProgramImage({ src: '[입력 필요]', alt: '테스트' }, null),
    null
  );
  assert.equal(resolveProgramImage(undefined, null), null);
});

test('buildSeoUrls builds canonical and absolute og:image URLs', () => {
  assert.deepEqual(buildSeoUrls('https://example.vercel.app/', '/'), {
    canonicalUrl: 'https://example.vercel.app/',
    ogImageUrl: 'https://example.vercel.app/og-image.png',
  });
});

test('resolveGoogleFormUrls builds embeddable URL for docs.google.com/forms and handles short links', () => {
  assert.equal(resolveGoogleFormUrls('[입력 필요]', '[입력 필요]'), null);

  const fullForm = resolveGoogleFormUrls(
    'https://docs.google.com/forms/d/e/1FAIpQLScExample/viewform',
    '[입력 필요]'
  );
  assert.deepEqual(fullForm, {
    openUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScExample/viewform',
    embedUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScExample/viewform?embedded=true',
  });

  const sharedShort = resolveGoogleFormUrls(
    '[입력 필요]',
    'https://forms.gle/abc123Example'
  );
  assert.deepEqual(sharedShort, {
    openUrl: 'https://forms.gle/abc123Example',
    embedUrl: null,
  });
});

test('hero comparison helpers clamp split percentages, toggle edge labels, and validate config', () => {
  assert.equal(clampSplitPercent(-12), 0);
  assert.equal(clampSplitPercent(145), 100);
  assert.equal(clampSplitPercent(42.34), 42.3);
  assert.equal(clampSplitPercent(Number.NaN), 50);

  assert.deepEqual(getComparisonBadgeVisibility(50), {
    showBeforeBadge: true,
    showAfterBadge: true,
  });
  assert.deepEqual(getComparisonBadgeVisibility(10), {
    showBeforeBadge: false,
    showAfterBadge: true,
  });
  assert.deepEqual(getComparisonBadgeVisibility(90), {
    showBeforeBadge: true,
    showAfterBadge: false,
  });

  assert.equal(shouldDisplayHeroComparison(SITE_CONFIG.hero.comparison), true);
  assert.equal(shouldDisplayHeroComparison(undefined), false);
});

test('hero typing helpers enforce 120ms/2000ms cadence and slice segments safely', () => {
  assert.equal(HERO_TYPING_INTERVAL_MS, 120);
  assert.equal(HERO_TYPING_PAUSE_MS, 2000);

  const segments = splitHighlightSegments(
    '보이는 만큼 바뀝니다. 관점이, 선택이, 그리고 삶이',
    '선택이'
  );
  assert.deepEqual(sliceHighlightSegments(segments, 0), []);
  assert.deepEqual(sliceHighlightSegments(segments, 5), [
    { text: '보이는 만', highlighted: false },
  ]);
  assert.deepEqual(sliceHighlightSegments(segments, 20), [
    { text: '보이는 만큼 바뀝니다. 관점이, ', highlighted: false },
    { text: '선택', highlighted: true },
  ]);
  assert.deepEqual(sliceHighlightSegments(segments, 100), segments);
});

test('formatPilotPrice falls back to 참가비 안내 예정 when unset and SITE_CONFIG cards include specs', () => {
  assert.equal(formatPilotPrice('[입력 필요]'), '참가비 안내 예정');
  assert.equal(formatPilotPrice('  '), '참가비 안내 예정');
  assert.equal(formatPilotPrice('90,000원'), '90,000원');

  assert.equal(SITE_CONFIG.programs[0].badge, '회고 + 생각작업');
  assert.equal(SITE_CONFIG.programs[0].specSummary, '4시간 · 소규모 4~6명 · 오프라인');
  assert.equal(SITE_CONFIG.programs[1].badge, '단독 풀세션');
  assert.equal(SITE_CONFIG.programs[1].specSummary, '4.5~5시간 · 소규모 4명 · 오프라인');
  assert.equal(SITE_CONFIG.programs[2].badge, '손으로 외재화');
  assert.equal(SITE_CONFIG.programs[2].specSummary, '3시간 · 소규모 4~6명 · 오프라인');
});

test('YouTube Shorts embed is attached only to self-transformation-game with valid embed & share URLs', () => {
  assert.equal(SITE_CONFIG.programs[0].shortsVideo, undefined);
  assert.equal(SITE_CONFIG.programs[2].shortsVideo, undefined);

  const gameShorts = SITE_CONFIG.programs[1].shortsVideo;
  assert.ok(gameShorts);
  assert.equal(gameShorts.videoId, 'rtTsuqNmggk');
  assert.deepEqual(buildYoutubeShortsUrls(gameShorts.videoId), {
    embedUrl: 'https://www.youtube.com/embed/rtTsuqNmggk?rel=0&modestbranding=1&playsinline=1',
    directUrl: 'https://youtube.com/shorts/rtTsuqNmggk?feature=share',
  });
  assert.equal(buildYoutubeShortsUrls('[입력 필요]'), null);
  assert.equal(buildYoutubeShortsUrls('bad/id?x=1'), null);
  assert.deepEqual(gameShorts.hashtags, [
    '#안전한대화',
    '#자기변형게임',
    '#안개가걷힌느낌',
  ]);
});
