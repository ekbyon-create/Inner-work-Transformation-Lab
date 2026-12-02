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
  isRepresentative?: boolean;
  standaloneNote?: string;
  cardSummary: string;
  recommendedFor: string;
  whatWeDo: string;
  takeaway: string;
  image?: ProgramImageConfig;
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

export interface PracticeExampleInfo {
  /**
   * 이번 버전에서는 표시하지 않습니다.
   * 운영자가 연습용 값을 직접 입력할 때만 값 바로 옆에 '(예시)'를 붙여 표시합니다.
   */
  price: string;
  contact: string;
}

export interface SiteConfig {
  brandName: string;
  navigation: {
    browseLabel: string;
    participationLabel: string;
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
  };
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
  },
  programs: [
    {
      id: 'year-end-reflection',
      title: '연말 회고 워크숍',
      category: '대표 프로그램 · 4시간',
      isRepresentative: true,
      standaloneNote: '연말 회고는 단독으로도 참여해 완료할 수 있어요.',
      cardSummary: '올해의 장면을 돌아보고, 2027년에 우선할 일을 정해요.',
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
      applyUrl: '[입력 필요]',
      noticeUrl: '[입력 필요]',
    },
    {
      id: 'self-transformation-game',
      title: '자기변형게임 워크숍',
      category: '후속 파일럿',
      cardSummary: '살고 싶은 방향을 떠올리며, 게임 속 선택에서 내 마음을 살펴봐요.',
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
      steps: [],
      applyUrl: '[입력 필요]',
      noticeUrl: '[입력 필요]',
    },
    {
      id: 'lego-self-exploration',
      title: '레고 자기탐색 워크숍',
      category: '후속 파일럿',
      cardSummary: '말로 설명하기 어려운 ‘내가 살고 싶은 하루’를 손으로 만들어 봐요.',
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
      applyUrl: '[입력 필요]',
      noticeUrl: '[입력 필요]',
    },
  ],
  practiceInfo: {
    price: '[입력 필요]',
    contact: '[입력 필요]',
  },
  footerNotice: '연습용 예시 페이지',
};
