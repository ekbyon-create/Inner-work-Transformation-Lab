/**
 * 자기변형게임 워크숍 25초 유튜브 쇼츠 영상 ID (한 곳에서 교체 가능)
 */
export const SELF_TRANSFORMATION_SHORTS_VIDEO_ID = 'rtTsuqNmggk';

export interface WorkshopStep {
  title: string;
  description: string;
}

export interface ProgramImageConfig {
  /** 워크숍 설명 옆에 표시할 이미지 경로 */
  src: string;
  /** 이미지 대체 텍스트 */
  alt: string;
  /** 이미지 아래에 놓을 짧은 현장 설명 (선택) */
  caption?: string;
  /** CSS object-position 초점 값 */
  focalPoint?: string;
}

export interface WorkshopProgram {
  id: string;
  title: string;
  category: string;
  /** 카드 상단 왼쪽 성격/도구 배지 */
  badge: string;
  isRepresentative?: boolean;
  standaloneNote?: string;
  cardSummary: string;
  /** 카드 내 추천 대상 박스 한 줄 따옴표 문구 */
  cardQuote: string;
  /** 카드 내 핵심 스펙 요약 (시간 · 정원 · 진행 방식) */
  specSummary: string;
  /** 카드 하단 파일럿 특별가 (미입력 또는 '[입력 필요]' 시 '참가비 안내 예정' 표시) */
  pilotPrice: string;
  recommendedFor: string;
  whatWeDo: string;
  takeaway: string;
  image?: ProgramImageConfig;
  /** 프로그램 상세(진행 순서 위)에 노출할 25초 유튜브 쇼츠 블록 설정 */
  shortsVideo?: ProgramShortsVideoConfig;
  steps: WorkshopStep[];
  /**
   * 프로그램별 실제 신청 외부 주소.
   * 비워 두거나 '[입력 필요]'로 두면 화면에 '링크 준비 중'으로 표시되며 클릭되지 않습니다.
   */
  applyUrl: string;
  /**
   * 프로그램별 다음 모집 소식 외부 주소.
   * 비워 두거나 '[입력 필요]'로 두면 화면에 '링크 준비 중'으로 표시되며 클릭되지 않습니다.
   * 다른 프로그램의 주소로 자동 대체되지 않습니다.
   */
  noticeUrl: string;
}

export interface HeroPhotoConfig {
  /** 현장 사진 경로 또는 URL (예: '/images/workshop-scene.jpg'). 미입력 시 사진과 설명이 함께 접힙니다. */
  src: string;
  /** 사진 대체 텍스트 */
  alt: string;
  /** 원형 사진 밖(모래색 바탕)에 표시할 활동 설명 */
  caption: string;
  /** CSS object-position 초점 값 (예: '50% 50%', '50% 35%', '60% 45%') */
  focalPoint: string;
}

export interface HeroComparisonSide {
  /** 비교 프레임 이미지 경로 또는 URL */
  src: string;
  /** 이미지 대체 텍스트 */
  alt: string;
  /** 이미지 모서리 라벨 */
  badgeLabel: string;
  /** 빠른 전환 버튼 문구 */
  presetLabel: string;
  /** CSS object-position 초점 값 */
  focalPoint?: string;
}

export interface HeroComparisonConfig {
  /** 비교 카드 상단 작은 제목 */
  heading: string;
  /** 왼쪽(Before) 이미지 설정 */
  before: HeroComparisonSide;
  /** 오른쪽(After) 이미지 설정 */
  after: HeroComparisonSide;
  /** 중앙 50:50 비교 버튼 문구 */
  balancedLabel: string;
  /** 카드 하단 안내 문구 */
  helperCaption: string;
}

export interface PracticeExampleInfo {
  /**
   * 이번 버전에서는 표시하지 않습니다.
   * 운영자가 연습용 값을 직접 입력할 때만 값 바로 옆에 '(예시)'를 붙여 표시합니다.
   */
  price: string;
  contact: string;
}

export interface ApplicationTabConfig {
  heading: string;
  description: string;
  /**
   * 모든 워크숍 공통으로 연결할 구글 폼 주소 (선택).
   * 프로그램별 applyUrl이 우선 적용되며, 둘 다 '[입력 필요]'이면 준비 중 안내가 표시됩니다.
   */
  sharedGoogleFormUrl: string;
  programSelectorLabel: string;
  openExternalLabel: string;
  preparingTitle: string;
  preparingDescription: string;
  backToOverviewLabel: string;
}

export interface ProgramShortsVideoConfig {
  /** 유튜브 쇼츠 영상 ID */
  videoId: string;
  /** iframe title 속성 */
  iframeTitle: string;
  /** 상단 벽돌색 작은 라벨 */
  eyebrow: string;
  /** 제목 */
  title: string;
  /** 본문 설명 */
  description: string;
  /** 영상 아래 안내 문구 */
  caption: string;
  /** 유튜브 원본 링크 문구 */
  directLinkLabel: string;
  /** 하단 해시태그 키워드 목록 */
  hashtags: string[];
}

export interface SiteConfig {
  brandName: string;
  navigation: {
    browseLabel: string;
    participationLabel: string;
    applicationTabLabel: string;
  };
  hero: {
    /** 브랜드 태그라인 / 헤더 상단 문구 */
    eyebrow?: string;
    /** 첫 질문 또는 대표 헤드라인 문장. 미입력('[입력 필요]' 또는 빈 문자열) 시 짧은 여백만 남깁니다. */
    firstQuestion: string;
    /** 첫 질문 안에서 벽돌색 밑줄을 줄 한 구절. 첫 질문이 입력된 경우에만 적용됩니다. */
    highlightPhrase: string;
    /** 확정된 첫 화면 소개 문구 */
    introCopy: string;
    /** 첫 화면 주 버튼 문구 */
    stepsCtaLabel: string;
    photo: HeroPhotoConfig;
    /** 히어로 오른쪽 인터랙티브 비교 슬라이드 설정 (설정 시 원형 사진 대신 표시됩니다) */
    comparison?: HeroComparisonConfig;
  };
  sectionCopy: {
    programListHeading: string;
    programListHelper: string;
    selectedBadgeLabel: string;
    backToListLabel: string;
    recommendedForHeading: string;
    whatWeDoHeading: string;
    takeawayHeading: string;
    stepsHeading: string;
    stepsPreparingMessage: string;
    participationHeading: string;
    applyButtonLabel: string;
    noticeLinkLabel: string;
    linkPreparingLabel: string;
    examplePriceLabel: string;
    exampleContactLabel: string;
    pilotPriceLabel: string;
    pilotPriceFallback: string;
    applyHelperNotice: string;
  };
  applicationTab: ApplicationTabConfig;
  programs: WorkshopProgram[];
  practiceInfo: PracticeExampleInfo;
  footerNotice: string;
}

/**
 * 변형연구소 워크숍 안내 페이지의 모든 문구, 사진, 외부 링크를 한곳에서 관리합니다.
 * 값이 비어 있거나 '[입력 필요]'로 남아 있으면 자동으로 미입력 처리됩니다.
 */
export const SITE_CONFIG: SiteConfig = {
  brandName: '변형연구소',
  navigation: {
    browseLabel: '프로그램 둘러보기',
    participationLabel: '참여 안내',
    applicationTabLabel: '워크샵 신청서',
  },
  hero: {
    eyebrow: '깨어 품는 시간, 변형연구소',
    firstQuestion: '보이는 만큼 바뀝니다. 관점이, 선택이, 그리고 삶이',
    highlightPhrase: '[입력 필요]',
    introCopy: '내가 왜 비슷하게 반응하는지, 그 순간 무엇을 원했는지 함께 살펴봅니다.',
    stepsCtaLabel: '워크숍 진행 순서 보기',
    photo: {
      src: '[입력 필요]',
      alt: '[입력 필요]',
      caption: '[입력 필요]',
      focalPoint: '50% 50%',
    },
    comparison: {
      heading: '워크숍 현장 장면 비교',
      before: {
        src: '/assets/aistudio/ce0c79b617b1a15b40befc180156b711_b09e3bd1.jpg',
        alt: '연말 회고 워크숍에서 참여자들이 한 해를 돌아보며 작성한 활동지를 들고 있는 모습',
        badgeLabel: '연말 회고 · 기록',
        presetLabel: '연말 회고만',
        focalPoint: '50% 55%',
      },
      after: {
        src: '/assets/aistudio/DSC05677_662b2dfb.jpg',
        alt: '자기변형게임 워크숍에서 참여자들이 보드판 위로 주사위를 던지며 활동하는 모습',
        badgeLabel: '자기변형게임 · 선택',
        presetLabel: '자기변형게임만',
        focalPoint: '50% 45%',
      },
      balancedLabel: '50 : 50 비교',
      helperCaption: '좌우로 드래그하거나 슬라이더를 움직여 두 워크숍 장면을 비교해 보세요.',
    },
  },
  sectionCopy: {
    programListHeading: '프로그램 둘러보기',
    programListHelper: '프로그램을 고르면 아래에서 어떤 활동을 하고 무엇을 가져가는지 바로 확인할 수 있어요.',
    selectedBadgeLabel: '선택됨',
    backToListLabel: '프로그램 목록으로',
    recommendedForHeading: '이런 분께 권해요',
    whatWeDoHeading: '워크숍에서 하는 일',
    takeawayHeading: '가져가는 것',
    stepsHeading: '워크숍 진행 순서',
    stepsPreparingMessage: '세부 진행 순서를 준비하고 있어요.',
    participationHeading: '참여 안내',
    applyButtonLabel: '워크숍 신청하기',
    noticeLinkLabel: '다음 모집 소식 보기',
    linkPreparingLabel: '링크 준비 중',
    examplePriceLabel: '참가비',
    exampleContactLabel: '문의',
    pilotPriceLabel: '파일럿 특별가',
    pilotPriceFallback: '참가비 안내 예정',
    applyHelperNotice: '신청서 작성 후 개별 연락처로 참가비 입금 안내와 상세 일정을 보내드립니다.',
  },
  applicationTab: {
    heading: '워크샵 신청서',
    description: '참여를 원하는 워크숍을 고른 뒤 연결된 구글 폼으로 신청서를 작성해 주세요.',
    sharedGoogleFormUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSc3aduyDhICD1JX3_Ks9qYDuTSxJn9MfHqBZmgUmrbtsGhPFw/viewform',
    programSelectorLabel: '신청할 워크숍',
    openExternalLabel: '새 창에서 구글 폼 열기',
    preparingTitle: '구글 폼 신청서를 준비하고 있어요',
    preparingDescription:
      '아직 연결된 구글 폼 링크가 없습니다. 구글 폼 공유 주소를 설정하면 이 화면에서 바로 신청서를 작성하거나 새 창으로 열 수 있어요.',
    backToOverviewLabel: '워크숍 안내로 돌아가기',
  },
  programs: [
    {
      id: 'year-end-reflection',
      title: '연말 회고 워크숍',
      category: '대표 프로그램 · 4시간',
      badge: '회고 + 생각작업',
      isRepresentative: true,
      standaloneNote: '연말 회고는 단독으로도 참여해 완료할 수 있어요.',
      cardSummary: '올해의 장면을 돌아보고, 2027년에 우선할 일을 정해요.',
      cardQuote: '올 한 해를 차분히 정리하고 새해 방향을 세우고 싶은 분',
      specSummary: '4시간 · 소규모 4~6명 · 오프라인',
      pilotPrice: '[입력 필요]',
      recommendedFor: '새해 계획을 쓰기 전에, 올해 내가 소중히 여긴 것부터 돌아보고 싶은 분.',
      whatWeDo:
        '『Your Best Year Yet!』를 참고한 4시간 회고입니다. 달력과 사진을 들여다보며 올해를 펼치고, 유독 마음이 가는 순간 하나를 골라 그때의 나를 돌아봅니다.',
      takeaway:
        '2027년에 살고 싶은 하루, 우선할 일 하나, 앞으로 7일 안에 해볼 작은 행동 하나를 담은 나만의 한 장 계획.',
      image: {
        src: '/assets/aistudio/ce0c79b617b1a15b40befc180156b711_b09e3bd1.jpg',
        alt: '연말 회고 워크숍에서 참여자들이 한 해를 돌아보며 작성한 활동지를 들고 있는 모습',
        caption: '한 해의 장면을 돌아보고 내년에 우선할 일을 한 장에 정리하는 시간',
        focalPoint: '50% 50%',
      },
      steps: [
        {
          title: '한 해를 펼쳐봅니다.',
          description:
            '달력·사진·메모를 보며 기억나는 장면을 시간순으로 놓습니다. 해낸 일뿐 아니라 지켜낸 일, 내려놓은 일도 담습니다.',
        },
        {
          title: '한 장면에 머뭅니다.',
          description:
            '지금도 마음이 가는 순간 하나를 골라, 그때 내가 한 선택과 그 선택으로 지키고 싶었던 것을 적습니다.',
        },
        {
          title: '내년에 살고 싶은 하루를 그립니다.',
          description:
            '그때 발견한 가치를 소중히 여긴다면 2027년의 평범한 하루가 어떤 모습일지 내 말로 씁니다.',
        },
        {
          title: '첫 행동을 정합니다.',
          description:
            '내년에 우선할 일 하나와 앞으로 7일 안에 해볼 작은 행동 하나를 정해, 한 장의 계획으로 가져갑니다.',
        },
      ],
      applyUrl:
        'https://docs.google.com/forms/d/e/1FAIpQLSc3aduyDhICD1JX3_Ks9qYDuTSxJn9MfHqBZmgUmrbtsGhPFw/viewform',
      noticeUrl: '[입력 필요]',
    },
    {
      id: 'self-transformation-game',
      title: '자기변형게임 워크숍',
      category: '후속 파일럿',
      badge: '단독 풀세션',
      cardSummary: '살고 싶은 방향을 떠올리며, 게임 속 선택에서 내 마음을 살펴봐요.',
      cardQuote: '반복되는 선택의 패턴을 깊이 들여다보고 싶은 분',
      specSummary: '4.5~5시간 · 소규모 4명 · 오프라인',
      pilotPrice: '[입력 필요]',
      recommendedFor: '살고 싶은 방향은 떠오르지만 실제 선택 앞에서 내가 어떻게 반응하는지 궁금한 분.',
      whatWeDo:
        '탐색하고 싶은 의도를 가지고 게임에 참여합니다. 마음에 남는 장면을 돌아보며 그때 내가 어떤 선택을 했는지 이야기합니다.',
      takeaway: '게임에서 마음에 남은 장면과, 일상에서 시도해 보고 싶은 선택 하나.',
      image: {
        src: '/assets/aistudio/DSC05677_662b2dfb.jpg',
        alt: '자기변형게임 워크숍에서 참여자들이 보드판 위로 주사위를 던지며 활동하는 모습',
        caption: '게임 속 선택과 장면 앞에서 나의 반응을 살펴보는 시간',
        focalPoint: '50% 45%',
      },
      shortsVideo: {
        videoId: SELF_TRANSFORMATION_SHORTS_VIDEO_ID,
        iframeTitle: '자기변형게임 워크숍 25초 소개 영상',
        eyebrow: '25초로 먼저 보는 자기변형게임',
        title: '“마음이 개운해요. 보이는 만큼 바뀔 수 있어요.”',
        description:
          '뭘 해도 시큰둥하고 지쳐 있던 마음이, 보드판 위의 카드 한 장과 안전한 대화를 만나 천천히 풀려가는 순간을 담았습니다. 말로 꺼내기 어려웠던 마음을 게임 속 선택과 질문으로 마주할 때 찾아오는 개운함을 미리 살펴보세요.',
        caption: '🔊 소리를 켜고 25초만 들어보세요',
        directLinkLabel: '유튜브에서 직접 보기 →',
        hashtags: ['#안전한대화', '#자기변형게임', '#안개가걷힌느낌'],
      },
      steps: [],
      applyUrl:
        'https://docs.google.com/forms/d/e/1FAIpQLSc3aduyDhICD1JX3_Ks9qYDuTSxJn9MfHqBZmgUmrbtsGhPFw/viewform',
      noticeUrl: '[입력 필요]',
    },
    {
      id: 'lego-self-exploration',
      title: '레고 자기탐색 워크숍',
      category: '후속 파일럿',
      badge: '손으로 외재화',
      cardSummary: '말로 설명하기 어려운 ‘내가 살고 싶은 하루’를 손으로 만들어 봐요.',
      cardQuote: '머리로만 맴도는 고민을 부담 없이 꺼내보고 싶은 분',
      specSummary: '3시간 · 소규모 4~6명 · 오프라인',
      pilotPrice: '[입력 필요]',
      recommendedFor: '원하는 일상을 머릿속으로만 그려 왔고, 직접 만들어 보며 생각을 정리하고 싶은 분.',
      whatWeDo:
        '레고로 살고 싶은 하루의 한 장면을 만듭니다. 내가 만든 모형을 설명하면서, 그 하루가 가능하려면 무엇이 필요한지 살펴봅니다.',
      takeaway: '내가 만든 장면에 내 말로 붙인 의미와, 일상에서 먼저 바꿔 볼 한 가지.',
      image: {
        src: '/assets/aistudio/Theirry-Gregorius-LEGO-SERIOUS-PLAY-Workshop-Photo-02_5517fe88.jpg',
        alt: '레고 자기탐색 워크숍에서 참여자들이 손으로 레고 모형을 조립하는 모습',
        caption: '손으로 모형을 만들며 내가 살고 싶은 하루를 구체화하는 시간',
        focalPoint: '50% 45%',
      },
      steps: [],
      applyUrl:
        'https://docs.google.com/forms/d/e/1FAIpQLSc3aduyDhICD1JX3_Ks9qYDuTSxJn9MfHqBZmgUmrbtsGhPFw/viewform',
      noticeUrl: '[입력 필요]',
    },
  ],
  practiceInfo: {
    price: '[입력 필요]',
    contact: '[입력 필요]',
  },
  footerNotice: '연습용 예시 페이지',
};
