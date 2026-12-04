export type StyleCategory = 'all' | 'magic' | 'perm' | 'color' | 'mens';

export type PriceTabCategory = 'all' | 'cut-dry' | 'perm' | 'color' | 'clinic-pkg';

export interface PriceMenuItem {
  id: string;
  name: string;
  subText?: string;
  extraNote?: string;
  badge?: '추천' | '추천 할인';
  priceDisplay: string;
  originalPriceDisplay?: string;
  estimatorPrice?: number;
  isRangePrice?: boolean;
  noLengthAdd?: boolean;
  durationMin?: number;
  estimatorCategory?: string;
}

export interface PriceSubGroup {
  subTitle?: string;
  items: PriceMenuItem[];
}

export interface PriceSection {
  id: string;
  tab: Exclude<PriceTabCategory, 'all'>;
  title: string;
  subtitle?: string;
  subGroups: PriceSubGroup[];
}

export interface BlogStylePost {
  id: string;
  category: Exclude<StyleCategory, 'all'>;
  categoryLabel: string;
  title: string;
  date: string;
  blogUrl: string;
  image?: string;
  imageAlt?: string;
  designer: string;
  duration: string;
  hairCondition: string;
  treatmentRecipe: string;
  careTip: string;
  summary: string;
  recommendedServiceId: string;
}

export interface EstimatorService {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  durationMin: number;
  note: string;
  isRecommended?: boolean;
  isRangePrice?: boolean;
  noLengthAdd?: boolean;
}

export interface HairLengthOption {
  id: 'none' | 'jaw' | 'shoulder' | 'chest' | 'waist';
  label: string;
  subLabel: string;
  addPrice: number;
}

export interface AddonCareOption {
  id: string;
  name: string;
  price: number;
  durationMin: number;
}

export interface DesignerProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  consultationStyle: string;
  signatureTags: string[];
  workDays: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  visitType: string;
  service: string;
  designer: string;
  quote: string;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SALON_INFO = {
  brandName: '앤비스토리헤어',
  branchName: '낙성대역점',
  phone: '02-888-0350',
  telHref: 'tel:028880350',
  address: '서울 관악구 남부순환로 1949, 금산빌딩 2층',
  jibunAddress: '서울 관악구 봉천동 1688-128',
  subwayGuide: '2호선 낙성대역 8번 출구 도보 약 2분',
  hoursWeekday: '평일 11:00 – 20:30',
  hoursWeekend: '주말·공휴일 10:00 – 20:00',
  holiday: '매주 목요일 정기휴무',
  blogUrl: 'https://blog.naver.com/djf8389',
  naverMapSearchUrl:
    'https://map.naver.com/p/search/%EC%95%A4%EB%B9%84%EC%8A%A4%ED%86%A0%EB%A6%AC%ED%97%A4%EC%96%B4%20%EB%82%99%EC%84%B1%EB%8C%80',
  naverPlaceUrl:
    'https://map.naver.com/p/search/%EC%95%A4%EB%B9%84%EC%8A%A4%ED%86%A0%EB%A6%AC%ED%97%A4%EC%96%B4%20%EB%82%99%EC%84%B1%EB%8C%80%EC%97%AD%EC%A0%90',
  googleMapsFallbackUrl:
    'https://www.google.com/maps/search/?api=1&query=%EC%95%A4%EB%B9%84%EC%8A%A4%ED%86%A0%EB%A6%AC%ED%97%A4%EC%96%B4+%EC%84%9C%EC%9A%B8+%EA%B4%80%EC%95%85%EA%B5%AC+%EB%82%A8%EB%B6%80%EC%88%9C%ED%99%98%EB%A1%9C+1949',
};

export const TRUST_METRICS = [
  {
    value: '12주년+',
    label: '관악구 낙성대 로컬 헤리티지',
    detail: '2014년 오픈 이후 한자리에서 검증된 단골 살롱',
  },
  {
    value: '4.9 / 5.0',
    label: '누적 리뷰 1,400+ 평점',
    detail: '손질 편의성과 정직한 모발 상담으로 높은 재방문율',
  },
  {
    value: '1:1 책임제',
    label: '13~17년 경력 디자이너 직접 시술',
    detail: '스탭 교체 없이 처음 상담부터 마무리까지 전담',
  },
  {
    value: '도보 2분',
    label: '낙성대역 8번 출구 인근',
    detail: '예약 우선제 운영 · 민생지원금 사용 가능 매장',
  },
];

export const SIGNATURE_PILLARS = [
  {
    index: '01',
    title: '시세이도 매직셋팅 · 극손상 복구펌',
    subtitle: '곱슬 모발은 깔끔하게 펴고 끝선은 여리여리한 C·CS컬로',
    description:
      '반복된 펌과 뿌리매직으로 누적 손상이 심한 모발도 르미네상스 크리닉 6단계(55,000원·기장추가없음) 전처리 후 시세이도 정품 약제로 굵은 윤기와 볼륨을 동시에 잡습니다.',
    keywords: '시세이도 매직셋팅 · 르미네상스 6단계 · 극손상 복구',
  },
  {
    index: '02',
    title: '크리스탈·시세이도 열펌 & 젤리펌',
    subtitle: '툴툴 털어 말려도 자연스럽게 살아나는 탄력 웨이브',
    description:
      '건강모 베이직열펌부터 손상모 크리스탈열펌, 극손상모 시세이도 열펌까지 모발 손상도별 맞춤 약제와 온도 설계로 부스스함은 줄이고 손질 편한 컬을 구현합니다.',
    keywords: '맞춤 열펌(컷포함) · 애드펌 뿌리볼륨 · 젤리·물결펌',
  },
  {
    index: '03',
    title: '웰라 프리미엄 · 크리스탈 염색 & 탈염',
    subtitle: '얼룩 없이 맑은 톤업과 블랙빼기·호일워크까지',
    description:
      '뿌리염색(2cm 이하)부터 트렌드 컬러, 웰라 프리미엄 염색, 크리스탈 블랙빼기 및 무제한 탈색 픽메뉴까지 피부 톤과 모발 상태에 맞춰 정교하게 조색합니다.',
    keywords: '웰라 프리미엄 염색 · 크리스탈 블랙빼기 · 무제한 탈색 픽메뉴',
  },
  {
    index: '04',
    title: '맨즈 바버 커트 · 추천 다운펌컷',
    subtitle: '뜨는 옆머리는 차분히 누르고 윗볼륨은 살리는 맞춤 핏',
    description:
      '샴푸·스타일링이 포함된 남성컷(17,000원)부터 뜨는 옆머리와 모발 고민을 해결하는 추천 다운펌컷(29,000원), 아이롱다운펌까지 출근 준비가 편해지는 핏을 완성합니다.',
    keywords: '남성컷(샴푸포함) · 추천 다운펌컷 · 아이롱다운펌',
  },
];

export const OFFICIAL_PRICE_SECTIONS: PriceSection[] = [
  {
    id: 'cut',
    tab: 'cut-dry',
    title: '컷 (Cut)',
    subGroups: [
      {
        items: [
          {
            id: 'cut-bangs',
            name: '앞머리컷',
            priceDisplay: '3,000',
            estimatorPrice: 3000,
            noLengthAdd: true,
            durationMin: 15,
            estimatorCategory: '컷',
          },
          {
            id: 'cut-mens',
            name: '남성컷',
            subText: '샴푸, 스타일링 포함',
            priceDisplay: '17,000',
            estimatorPrice: 17000,
            noLengthAdd: true,
            durationMin: 40,
            estimatorCategory: '컷',
          },
          {
            id: 'cut-womens',
            name: '여성컷',
            subText: '샴푸별도',
            priceDisplay: '18,000',
            estimatorPrice: 18000,
            noLengthAdd: true,
            durationMin: 45,
            estimatorCategory: '컷',
          },
          {
            id: 'cut-student',
            name: '학생컷',
            priceDisplay: '15,000',
            estimatorPrice: 15000,
            noLengthAdd: true,
            durationMin: 35,
            estimatorCategory: '컷',
          },
          {
            id: 'cut-downperm',
            name: '다운펌컷',
            subText: '또는 모발고민해결',
            extraNote: '뒷머리 시술시 10,000추가',
            badge: '추천',
            priceDisplay: '29,000',
            estimatorPrice: 29000,
            noLengthAdd: true,
            durationMin: 50,
            estimatorCategory: '컷',
          },
          {
            id: 'cut-scalp',
            name: '스켈프컷',
            subText: '각질제거, 두피강화',
            priceDisplay: '남 39,000 / 여 45,000',
            estimatorPrice: 39000,
            noLengthAdd: true,
            durationMin: 55,
            estimatorCategory: '컷',
          },
          {
            id: 'cut-shampoo',
            name: '샴푸',
            priceDisplay: '8,000',
            estimatorPrice: 8000,
            noLengthAdd: true,
            durationMin: 15,
            estimatorCategory: '컷',
          },
          {
            id: 'cut-extra-shampoo',
            name: '추가샴푸',
            priceDisplay: '5,000',
            estimatorPrice: 5000,
            noLengthAdd: true,
            durationMin: 10,
            estimatorCategory: '컷',
          },
          {
            id: 'cut-extension-shampoo',
            name: '붙임머리샴푸',
            priceDisplay: '10,000',
            estimatorPrice: 10000,
            noLengthAdd: true,
            durationMin: 20,
            estimatorCategory: '컷',
          },
        ],
      },
    ],
  },
  {
    id: 'dry',
    tab: 'cut-dry',
    title: '드라이 (Dry)',
    subtitle: '*샴푸별도',
    subGroups: [
      {
        items: [
          {
            id: 'dry-blow',
            name: '블로우 드라이',
            priceDisplay: '18,000',
            estimatorPrice: 18000,
            noLengthAdd: true,
            durationMin: 30,
            estimatorCategory: '드라이',
          },
          {
            id: 'dry-iron',
            name: '아이롱 드라이',
            priceDisplay: '20,000',
            estimatorPrice: 20000,
            noLengthAdd: true,
            durationMin: 35,
            estimatorCategory: '드라이',
          },
          {
            id: 'dry-special',
            name: '특수 드라이',
            subText: '붙임머리 등',
            priceDisplay: '30,000',
            estimatorPrice: 30000,
            noLengthAdd: true,
            durationMin: 45,
            estimatorCategory: '드라이',
          },
          {
            id: 'dry-mens-styling',
            name: '남성 스타일링',
            subText: '샴푸포함',
            priceDisplay: '15,000',
            estimatorPrice: 15000,
            noLengthAdd: true,
            durationMin: 25,
            estimatorCategory: '드라이',
          },
        ],
      },
    ],
  },
  {
    id: 'perm',
    tab: 'perm',
    title: '펌 (Perm)',
    subtitle: '*컷포함',
    subGroups: [
      {
        subTitle: '일반펌',
        items: [
          {
            id: 'perm-basic',
            name: '베이직펌',
            subText: '건강모',
            priceDisplay: '39,000',
            estimatorPrice: 39000,
            durationMin: 100,
            estimatorCategory: '일반펌',
          },
          {
            id: 'perm-protein',
            name: '단백질수분펌',
            subText: '손상모',
            priceDisplay: '57,000',
            estimatorPrice: 57000,
            durationMin: 110,
            estimatorCategory: '일반펌',
          },
          {
            id: 'perm-special',
            name: '특수펌',
            subText: '스핀스왈로우/호일펌 등',
            priceDisplay: '80,000',
            estimatorPrice: 80000,
            noLengthAdd: true,
            durationMin: 130,
            estimatorCategory: '일반펌',
          },
          {
            id: 'perm-bangs',
            name: '앞머리 펌',
            priceDisplay: '15,000',
            estimatorPrice: 15000,
            noLengthAdd: true,
            durationMin: 30,
            estimatorCategory: '일반펌',
          },
          {
            id: 'perm-mens-down',
            name: '남성 다운펌',
            extraNote: '*컷별도',
            priceDisplay: '25,000',
            estimatorPrice: 25000,
            noLengthAdd: true,
            durationMin: 40,
            estimatorCategory: '일반펌',
          },
          {
            id: 'perm-all-down',
            name: '올 다운펌',
            priceDisplay: '39,000',
            estimatorPrice: 39000,
            noLengthAdd: true,
            durationMin: 60,
            estimatorCategory: '일반펌',
          },
          {
            id: 'perm-add',
            name: '애드펌',
            subText: '볼륨빵빵뿌리펌',
            badge: '추천',
            priceDisplay: '55,000',
            estimatorPrice: 55000,
            noLengthAdd: true,
            durationMin: 60,
            estimatorCategory: '일반펌',
          },
        ],
      },
      {
        subTitle: '열펌',
        items: [
          {
            id: 'heat-basic',
            name: '베이직열펌',
            subText: '건강모',
            priceDisplay: '59,000',
            estimatorPrice: 59000,
            durationMin: 120,
            estimatorCategory: '열펌',
          },
          {
            id: 'heat-crystal',
            name: '크리스탈열펌',
            subText: '손상모',
            priceDisplay: '79,000',
            estimatorPrice: 79000,
            durationMin: 130,
            estimatorCategory: '열펌',
          },
          {
            id: 'heat-shiseido',
            name: '시세이도 열펌',
            subText: '극손상모',
            priceDisplay: '109,000',
            estimatorPrice: 109000,
            durationMin: 140,
            estimatorCategory: '열펌',
          },
        ],
      },
      {
        subTitle: '매직 & 볼륨매직',
        items: [
          {
            id: 'magic-basic',
            name: '베이직(볼륨)매직',
            subText: '건강모',
            priceDisplay: '79,000',
            estimatorPrice: 79000,
            durationMin: 130,
            estimatorCategory: '매직·볼륨매직',
          },
          {
            id: 'magic-crystal',
            name: '크리스탈(볼륨)매직',
            subText: '손상모',
            priceDisplay: '99,000',
            estimatorPrice: 99000,
            durationMin: 140,
            estimatorCategory: '매직·볼륨매직',
          },
          {
            id: 'magic-shiseido',
            name: '시세이도(볼륨)매직',
            subText: '극손상모',
            priceDisplay: '129,000',
            estimatorPrice: 129000,
            durationMin: 150,
            estimatorCategory: '매직·볼륨매직',
          },
          {
            id: 'magic-bangs',
            name: '앞머리매직',
            subText: '시세이도',
            priceDisplay: '25,000',
            estimatorPrice: 25000,
            noLengthAdd: true,
            durationMin: 40,
            estimatorCategory: '매직·볼륨매직',
          },
          {
            id: 'magic-iron-down',
            name: '아이롱다운펌',
            priceDisplay: '79,000',
            estimatorPrice: 79000,
            noLengthAdd: true,
            durationMin: 90,
            estimatorCategory: '매직·볼륨매직',
          },
        ],
      },
      {
        subTitle: '여신강림 매직셋팅',
        items: [
          {
            id: 'ms-basic',
            name: '베이직 매직셋팅',
            subText: '건강모',
            priceDisplay: '139,000',
            estimatorPrice: 139000,
            durationMin: 150,
            estimatorCategory: '매직셋팅',
          },
          {
            id: 'ms-crystal',
            name: '크리스탈 매직셋팅',
            subText: '손상모',
            priceDisplay: '159,000',
            estimatorPrice: 159000,
            durationMin: 160,
            estimatorCategory: '매직셋팅',
          },
          {
            id: 'ms-shiseido',
            name: '시세이도 매직셋팅',
            subText: '극손상모',
            priceDisplay: '179,000',
            estimatorPrice: 179000,
            durationMin: 170,
            estimatorCategory: '매직셋팅',
          },
        ],
      },
    ],
  },
  {
    id: 'color',
    tab: 'color',
    title: '염색 (Color)',
    subtitle: '*컷별도',
    subGroups: [
      {
        items: [
          {
            id: 'color-basic-root',
            name: '베이직뿌리염색',
            subText: '2cm이하',
            priceDisplay: '29,000',
            estimatorPrice: 29000,
            noLengthAdd: true,
            durationMin: 70,
            estimatorCategory: '염색',
          },
          {
            id: 'color-basic',
            name: '베이직염색',
            subText: '기본컬러',
            priceDisplay: '39,000 ~',
            estimatorPrice: 39000,
            isRangePrice: true,
            durationMin: 80,
            estimatorCategory: '염색',
          },
          {
            id: 'color-crystal-root',
            name: '크리스탈 뿌리염색',
            subText: '2cm이하',
            priceDisplay: '45,000',
            estimatorPrice: 45000,
            noLengthAdd: true,
            durationMin: 75,
            estimatorCategory: '염색',
          },
          {
            id: 'color-crystal',
            name: '크리스탈 염색',
            subText: '트렌드컬러',
            priceDisplay: '55,000 ~',
            estimatorPrice: 55000,
            isRangePrice: true,
            durationMin: 90,
            estimatorCategory: '염색',
          },
          {
            id: 'color-wella-root',
            name: '웰라 프리미엄 뿌리염색',
            subText: '2cm이하',
            priceDisplay: '60,000',
            estimatorPrice: 60000,
            noLengthAdd: true,
            durationMin: 80,
            estimatorCategory: '염색',
          },
          {
            id: 'color-wella',
            name: '웰라 프리미엄 염색',
            priceDisplay: '70,000 ~',
            estimatorPrice: 70000,
            isRangePrice: true,
            durationMin: 95,
            estimatorCategory: '염색',
          },
          {
            id: 'color-bleach',
            name: '탈색',
            subText: '뿌리탈색',
            priceDisplay: '49,000 ~',
            estimatorPrice: 49000,
            isRangePrice: true,
            durationMin: 90,
            estimatorCategory: '염색',
          },
          {
            id: 'color-black-out',
            name: '크리스탈 블랙빼기',
            priceDisplay: '69,000 ~',
            estimatorPrice: 69000,
            isRangePrice: true,
            durationMin: 110,
            estimatorCategory: '염색',
          },
          {
            id: 'color-foil',
            name: '호일워크',
            priceDisplay: '79,000 ~',
            estimatorPrice: 79000,
            isRangePrice: true,
            durationMin: 120,
            estimatorCategory: '염색',
          },
        ],
      },
    ],
  },
  {
    id: 'pick',
    tab: 'color',
    title: '추천 픽메뉴',
    subGroups: [
      {
        items: [
          {
            id: 'pick-unlimited-bleach',
            name: '무제한 탈색 + 크리스탈염색 + 영양',
            extraNote: '[ 개성표현에 끝판왕!! 예약제 입니다. ]',
            badge: '추천',
            priceDisplay: '230,000 ~',
            estimatorPrice: 230000,
            isRangePrice: true,
            durationMin: 210,
            estimatorCategory: '추천 픽메뉴',
          },
        ],
      },
    ],
  },
  {
    id: 'clinic',
    tab: 'clinic-pkg',
    title: '크리닉 (Clinic)',
    subtitle: '*컷별도',
    subGroups: [
      {
        items: [
          {
            id: 'clinic-waterful',
            name: '워터풀 크리닉',
            subText: '3단계',
            priceDisplay: '33,000',
            estimatorPrice: 33000,
            durationMin: 35,
            estimatorCategory: '크리닉',
          },
          {
            id: 'clinic-lumi',
            name: '르미네상스 크리닉 6단계',
            extraNote: '*기장추가없음',
            badge: '추천 할인',
            priceDisplay: '55,000',
            estimatorPrice: 55000,
            noLengthAdd: true,
            durationMin: 45,
            estimatorCategory: '크리닉',
          },
          {
            id: 'clinic-scaling',
            name: '앙포레 스케일링',
            subText: '각질제거, 두피강화',
            priceDisplay: '30,000',
            estimatorPrice: 30000,
            noLengthAdd: true,
            durationMin: 35,
            estimatorCategory: '크리닉',
          },
        ],
      },
    ],
  },
  {
    id: 'package',
    tab: 'clinic-pkg',
    title: '패키지',
    subGroups: [
      {
        items: [
          {
            id: 'pkg-lumi-6',
            name: '르미네상스크리닉 6회',
            originalPriceDisplay: '33만',
            priceDisplay: '30만원',
            estimatorPrice: 300000,
            noLengthAdd: true,
            durationMin: 45,
            estimatorCategory: '패키지',
          },
          {
            id: 'pkg-root-6',
            name: '크리스탈뿌리염색 6회',
            originalPriceDisplay: '27만',
            priceDisplay: '23만원',
            estimatorPrice: 230000,
            noLengthAdd: true,
            durationMin: 75,
            estimatorCategory: '패키지',
          },
        ],
      },
    ],
  },
];

export const LENGTH_ADD_GUIDE = [
  { label: '턱선아래', priceText: '10,000추가', addPrice: 10000 },
  { label: '어깨아래', priceText: '20,000추가', addPrice: 20000 },
  { label: '가슴아래', priceText: '30,000추가', addPrice: 30000 },
  { label: '허리아래', priceText: '40,000추가', addPrice: 40000 },
];

export const SALON_SERVICE_POLICIES = [
  '* 모든 시술 경력 디자이너 1:1 책임제',
  '* 저가, 저품질 제품을 사용하지 않습니다.',
  '* 모든 시술은 우선 예약제 입니다.',
];

// Core curated list built directly from the official price table for fast dropdown & calculator selection
export const ESTIMATOR_SERVICES: EstimatorService[] = [
  {
    id: 'ms-shiseido',
    name: '시세이도 매직셋팅 (극손상모 · 컷포함)',
    category: '매직셋팅',
    basePrice: 179000,
    durationMin: 170,
    note: '여신강림 매직셋팅 · 극손상모 복구 & 탄력 컬 (컷 포함)',
    isRecommended: true,
  },
  {
    id: 'ms-crystal',
    name: '크리스탈 매직셋팅 (손상모 · 컷포함)',
    category: '매직셋팅',
    basePrice: 159000,
    durationMin: 160,
    note: '곱슬 교정과 모발 끝 굵은 웨이브를 동시에 (컷 포함)',
  },
  {
    id: 'ms-basic',
    name: '베이직 매직셋팅 (건강모 · 컷포함)',
    category: '매직셋팅',
    basePrice: 139000,
    durationMin: 150,
    note: '건강모 기준 매직셋팅 (컷 포함)',
  },
  {
    id: 'heat-shiseido',
    name: '시세이도 열펌 (극손상모 · 컷포함)',
    category: '열펌',
    basePrice: 109000,
    durationMin: 140,
    note: '극손상모를 위한 시세이도 정품 디지털·셋팅 열펌 (컷 포함)',
  },
  {
    id: 'heat-crystal',
    name: '크리스탈 열펌 (손상모 · 컷포함)',
    category: '열펌',
    basePrice: 79000,
    durationMin: 130,
    note: '손상모 맞춤 탄력 열펌 · 젤리펌·물결펌 (컷 포함)',
  },
  {
    id: 'magic-shiseido',
    name: '시세이도(볼륨)매직 (극손상모 · 컷포함)',
    category: '매직·볼륨매직',
    basePrice: 129000,
    durationMin: 150,
    note: '윤기 있고 자연스러운 극손상 악성곱슬 볼륨매직 (컷 포함)',
  },
  {
    id: 'magic-crystal',
    name: '크리스탈(볼륨)매직 (손상모 · 컷포함)',
    category: '매직·볼륨매직',
    basePrice: 99000,
    durationMin: 140,
    note: '손상모 볼륨매직 (컷 포함)',
  },
  {
    id: 'perm-protein',
    name: '단백질수분펌 (손상모 · 컷포함)',
    category: '일반펌',
    basePrice: 57000,
    durationMin: 110,
    note: '손상모를 위한 수분 단백질 일반펌 (컷 포함)',
  },
  {
    id: 'perm-add',
    name: '[추천] 애드펌 (볼륨빵빵뿌리펌 · 컷포함)',
    category: '일반펌',
    basePrice: 55000,
    durationMin: 60,
    note: '가라앉는 정수리·옆볼륨을 자연스럽게 세워주는 뿌리펌',
    isRecommended: true,
    noLengthAdd: true,
  },
  {
    id: 'cut-downperm',
    name: '[추천] 다운펌컷 (또는 모발고민해결)',
    category: '컷',
    basePrice: 29000,
    durationMin: 50,
    note: '남성 맞춤 커트 + 뜨는 옆머리 다운펌 (뒷머리 시술 시 10,000원 추가)',
    isRecommended: true,
    noLengthAdd: true,
  },
  {
    id: 'color-wella',
    name: '웰라 프리미엄 염색 (컷별도)',
    category: '염색',
    basePrice: 70000,
    durationMin: 95,
    note: '투명한 발색과 윤기를 주는 웰라 프리미엄 컬러',
    isRangePrice: true,
  },
  {
    id: 'color-crystal',
    name: '크리스탈 염색 (트렌드컬러 · 컷별도)',
    category: '염색',
    basePrice: 55000,
    durationMin: 90,
    note: '트렌드 컬러 · 선명한 톤 체인지',
    isRangePrice: true,
  },
  {
    id: 'pick-unlimited-bleach',
    name: '[추천 픽메뉴] 무제한 탈색 + 크리스탈염색 + 영양',
    category: '추천 픽메뉴',
    basePrice: 230000,
    durationMin: 210,
    note: '개성표현에 끝판왕 · 예약제 운영 시술',
    isRecommended: true,
    isRangePrice: true,
  },
  {
    id: 'clinic-lumi',
    name: '[추천 할인] 르미네상스 크리닉 6단계 (기장추가없음)',
    category: '크리닉',
    basePrice: 55000,
    durationMin: 45,
    note: '극손상 모발 단백질·수분 집중 복구 6단계 (기장추가 없음 · 컷별도)',
    isRecommended: true,
    noLengthAdd: true,
  },
  {
    id: 'cut-womens',
    name: '여성컷 (샴푸별도)',
    category: '컷',
    basePrice: 18000,
    durationMin: 45,
    note: '얼굴형과 두상 비율을 고려한 1:1 디자인 커트',
    noLengthAdd: true,
  },
  {
    id: 'cut-mens',
    name: '남성컷 (샴푸, 스타일링 포함)',
    category: '컷',
    basePrice: 17000,
    durationMin: 40,
    note: '모류 교정 커트 + 샴푸 + 마무리 스타일링 포함',
    noLengthAdd: true,
  },
];

export const HAIR_LENGTHS: HairLengthOption[] = [
  { id: 'none', label: '기본', subLabel: '턱선 위 기본 기장', addPrice: 0 },
  { id: 'jaw', label: '턱선아래', subLabel: '턱선 아래 기장', addPrice: 10000 },
  { id: 'shoulder', label: '어깨아래', subLabel: '어깨 아래 기장', addPrice: 20000 },
  { id: 'chest', label: '가슴아래', subLabel: '가슴 아래 기장', addPrice: 30000 },
  { id: 'waist', label: '허리아래', subLabel: '허리 아래 기장', addPrice: 40000 },
];

export const ADDON_CARES: AddonCareOption[] = [
  { id: 'clinic-lumi', name: '르미네상스 크리닉 6단계 (기장추가없음)', price: 55000, durationMin: 30 },
  { id: 'clinic-waterful', name: '워터풀 크리닉 (3단계)', price: 33000, durationMin: 20 },
  { id: 'clinic-scaling', name: '앙포레 스케일링 (각질제거·두피강화)', price: 30000, durationMin: 20 },
  { id: 'perm-bangs', name: '앞머리 펌', price: 15000, durationMin: 15 },
  { id: 'cut-bangs', name: '앞머리컷', price: 3000, durationMin: 10 },
  { id: 'cut-shampoo', name: '샴푸 추가 (컷·드라이 별도 시)', price: 8000, durationMin: 10 },
];

export const BLOG_STYLE_POSTS: BlogStylePost[] = [
  {
    id: '224501379492',
    category: 'magic',
    categoryLabel: '시세이도 매직셋팅',
    title: '반복 시술 극손상 곱슬모발 복구 매직셋팅 & CS컬 웨이브',
    date: '2026.12.02',
    blogUrl: 'https://blog.naver.com/djf8389/224501379492',
    image: '/src/assets/images/style_magic_setting_1796262266292.jpg',
    imageAlt: '시세이도 매직셋팅과 CS컬 웨이브 시술 후 윤기 있는 모발',
    designer: '보혜 원장',
    duration: '약 2시간 50분',
    hairCondition: '반복된 뿌리펌과 열기구 사용으로 극손상 상태, 모발 안쪽 곱슬기 심함',
    treatmentRecipe: '르미네상스 크리닉 6단계 전처리 → 시세이도 매직 약제 윗곱슬 정리 → 끝단 CS컬 셋팅',
    careTip: '찬바람과 따뜻한 바람을 번갈아 말린 뒤 끝부분만 손가락으로 살짝 돌려 말려주세요.',
    summary:
      '부스스한 위쪽 곱슬은 차분하게 정돈하고, 아래쪽은 과하지 않은 볼륨과 여리여리한 CS컬을 넣어 아침 손질 시간을 크게 줄인 시술 사례입니다.',
    recommendedServiceId: 'ms-shiseido',
  },
  {
    id: '224236058590',
    category: 'perm',
    categoryLabel: '열펌 · 젤리펌',
    title: '털어 말리기만 해도 풍성한 손질 편한 젤리펌',
    date: '2026.03.31',
    blogUrl: 'https://blog.naver.com/djf8389/224236058590',
    image: '/src/assets/images/style_jelly_perm_1796262266849.jpg',
    imageAlt: '자연스러운 볼륨과 컬이 살아있는 미디움 젤리펌 스타일',
    designer: '보혜 원장',
    duration: '약 2시간 10분',
    hairCondition: '가늘고 힘없이 가라앉는 직모, 얼굴형 보완이 필요한 미디움 기장',
    treatmentRecipe: '가벼운 레이어드 커트 + 애드펌 뿌리 볼륨 → 크리스탈 열펌 젤리컬 웨이브',
    careTip: '수건 드라이 후 수분 에센스나 컬크림을 바르고 80% 건조 상태에서 자연 건조하세요.',
    summary:
      '고데기 없이도 뿌리부터 탄력 있는 물결 리듬이 살아나며, 앞머리 사이드뱅으로 얼굴 라인을 자연스럽게 감싸주는 내돈내산 인기 스타일입니다.',
    recommendedServiceId: 'heat-crystal',
  },
  {
    id: '223720784872',
    category: 'color',
    categoryLabel: '탈염 · 웰라 프리미엄',
    title: '얼룩 없는 블랙빼기 컬러체인지 & 애쉬 베이지 광채 염색',
    date: '2025.01.10',
    blogUrl: 'https://blog.naver.com/djf8389/223720784872',
    image: '/src/assets/images/style_color_shine_1796262268142.jpg',
    imageAlt: '맑은 애쉬 베이지 톤의 윤기 있는 염색 스타일',
    designer: '보혜 원장',
    duration: '약 2시간',
    hairCondition: '셀프 다크 염색 이력으로 인한 얼룩 및 붉은 기 잔존 모발',
    treatmentRecipe: '크리스탈 블랙빼기 잔여 색소 정돈 → 웰라 프리미엄 애쉬 베이지 + 르미네상스 6단계 크리닉',
    careTip: '염색 후 48시간 이내에는 미온수 샴푸를 권장하며 컬러 전용 트리트먼트를 병행하세요.',
    summary:
      '무작정 탈색을 반복하지 않고 모발 손상도를 측정해 필요한 만큼만 톤을 정리한 뒤, 빛을 받았을 때 부드럽게 반사되는 맑은 애쉬 컬러를 입혔습니다.',
    recommendedServiceId: 'color-wella',
  },
  {
    id: '222836900479',
    category: 'mens',
    categoryLabel: '추천 다운펌컷 · 단백질펌',
    title: '뜨는 옆머리 완벽 밀착, 남성 다운펌컷 & 단백질 볼륨펌',
    date: '인기 상시 시술',
    blogUrl: 'https://blog.naver.com/djf8389/222836900479',
    image: '/src/assets/images/style_mens_downperm_1796262268599.jpg',
    imageAlt: '옆머리가 깔끔하게 정리되고 윗볼륨이 살아있는 남성 다운펌 스타일',
    designer: '설하 디자이너',
    duration: '약 1시간 30분',
    hairCondition: '옆머리가 심하게 뜨고 윗머리는 힘없이 갈라지는 직모',
    treatmentRecipe: '맞춤 남성컷 → 두상 맞춤형 사이드 다운펌컷 + 윗머리 단백질수분펌',
    careTip: '앞머리를 털어 말린 후 가벼운 매트 왁스나 컬 로션 소량만 발라도 형태가 유지됩니다.',
    summary:
      '두상 굴곡을 보완하는 정교한 커트 라인과 자극 적은 다운펌을 병행해, 툴툴 털어 말려도 깔끔한 포마드·댄디 실루엣을 유지합니다.',
    recommendedServiceId: 'cut-downperm',
  },
  {
    id: '224393251228',
    category: 'magic',
    categoryLabel: '시세이도 볼륨매직',
    title: '습한 장마철에도 무너지지 않는 악성 곱슬모발 윤기 매직',
    date: '2026.08.28',
    blogUrl: 'https://blog.naver.com/djf8389/224393251228',
    designer: '보혜 원장',
    duration: '약 2시간 30분',
    hairCondition: '모발을 기르는 중이며 잦은 매직으로 모발 끝 손상 및 습기에 약한 곱슬기',
    treatmentRecipe: '워터풀·르미네상스 크리닉 병행 + 시세이도(볼륨)매직 연화 시간 정밀 제어',
    careTip: '모발 뿌리부터 위에서 아래 방향으로 바람을 쏘여 큐티클 결을 따라 건조하세요.',
    summary:
      '무조건 강하게 펴서 딱딱해지는 매직이 아니라, 모발 탄력과 자연스러운 윤기를 살려 기르는 과정까지 편하게 유지할 수 있는 시그니처 매직입니다.',
    recommendedServiceId: 'magic-shiseido',
  },
  {
    id: '223819761591',
    category: 'perm',
    categoryLabel: '시세이도 열펌',
    title: '극손상 모발 결합 케어로 완성한 탄력 있는 물결 열펌',
    date: '2025.04.02',
    blogUrl: 'https://blog.naver.com/djf8389/223819761591',
    designer: '설하 디자이너',
    duration: '약 2시간 20분',
    hairCondition: '모발 내부 결합력이 약해져 컬이 금방 풀리는 극손상 모발',
    treatmentRecipe: '르미네상스 6단계 크리닉 전처리 → 시세이도 열펌 물결 와인딩 → 산성 린스 마무리',
    careTip: '젖은 상태에서 빗질을 피하고, 손가락으로 컬 방향을 잡아주며 말리면 탄력이 오래갑니다.',
    summary:
      '손상 때문에 펌을 망설이던 고객을 위해 르미네상스 복구 케어와 시세이도 열펌을 적용, 컬 탄력과 모발 부드러움을 동시에 끌어올린 사례입니다.',
    recommendedServiceId: 'heat-shiseido',
  },
];

export const DESIGNERS: DesignerProfile[] = [
  {
    id: 'bohey',
    name: '보혜 원장',
    role: '대표 원장 · 매직셋팅 & 복구펌·웰라 컬러 전문',
    experience: '경력 17년+',
    specialty: '시세이도 매직셋팅 · 르미네상스 6단계 크리닉 · 젤리펌 · 웰라 프리미엄 염색',
    consultationStyle:
      '모발의 손상도와 곱슬 정도를 정확히 진단한 뒤, 가능한 스타일과 무리한 시술의 경계를 솔직하고 명료하게 안내합니다.',
    signatureTags: ['시세이도 매직셋팅', '르미네상스 복구펌', '블랙빼기·웰라컬러'],
    workDays: '월·화·수·금·토·일 (매주 목요일 휴무)',
    image: '/src/assets/images/blog_designer_bohey_work.jpg',
    imageAlt: '보혜 원장의 시세이도 매직셋팅 및 CS컬 복구 시술 실제 블로그 사진',
    imageCaption: '공식 블로그(djf8389) 실제 시술 · 시세이도 매직셋팅 CS컬',
  },
  {
    id: 'seolha',
    name: '설하 디자이너',
    role: '수석 디자이너 · 맨즈 다운펌컷 & 레이어드 열펌 전문',
    experience: '경력 13년+',
    specialty: '남성 다운펌컷 · 아이롱다운펌 · 레이어드컷 · 크리스탈·시세이도 열펌',
    consultationStyle:
      '과도한 대화 없이 차분하고 편안한 분위기 속에서 빠르고 야무진 손길로 두상에 딱 맞는 손질 편한 핏을 완성합니다.',
    signatureTags: ['추천 다운펌컷', '아이롱다운펌', '레이어드 열펌'],
    workDays: '월·화·수·금·토·일 (매주 목요일 휴무)',
    image: '/src/assets/images/blog_designer_seolha_work.jpg',
    imageAlt: '설하 디자이너의 맨즈 투블럭 가르마 및 다운펌 실제 블로그 사진',
    imageCaption: '공식 블로그(djf8389) 실제 시술 · 맨즈 볼륨·다운펌컷',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: '김** 고객님',
    visitType: '네이버 예약 재방문',
    service: '시세이도 매직셋팅 + 르미네상스 크리닉 6단계',
    designer: '보혜 원장',
    quote:
      '극손상모에 안쪽 곱슬이 심해서 다른 곳에서는 펌이 어렵다고 했는데, 가능한 범위를 솔직히 설명해 주시고 크리닉 전처리 후 매직셋팅을 너무 깔끔하게 해주셨어요. 말리기만 해도 CS컬이 예쁘게 잡힙니다.',
    date: '2026.11',
  },
  {
    id: 'rev-2',
    author: '박** 고객님',
    visitType: '낙성대 5년차 단골',
    service: '[추천] 다운펌컷 + 단백질수분펌',
    designer: '설하 디자이너',
    quote:
      '관악구 미용실 여러 곳 다녀봤지만 여기가 손이 제일 빠르고 야무집니다. 불필요한 시술 추가 권유나 부담스러운 스몰토크 없이 조용하고 편하게 시술받고 올 수 있어서 계속 찾게 되네요.',
    date: '2026.10',
  },
  {
    id: 'rev-3',
    author: '이** 고객님',
    visitType: '네이버 플레이스 첫 방문',
    service: '크리스탈 염색 + 여성컷 + 르미네상스 6단계',
    designer: '보혜 원장',
    quote:
      '홈페이지 가격표에서 투명하게 가격 보고 예약했는데 기장 추가 기준도 정확하고 추가금 강요가 전혀 없었어요. 1:1 책임제라 처음부터 끝까지 원장님이 직접 봐주셔서 믿음이 갔습니다.',
    date: '2026.09',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '예약 없이 당일 방문도 가능한가요?',
    answer:
      '앤비스토리헤어는 모든 시술이 경력 디자이너 1:1 책임제 및 우선 예약제로 운영됩니다. 당일 방문도 좌석 여유 시 가능하지만, 대기 없이 꼼꼼한 모발 진단 상담을 받으시려면 전화(02-888-0350) 또는 예약 상담 폼으로 사전 예약하시는 것을 권장합니다.',
  },
  {
    id: 'faq-2',
    question: '기장 추가 비용 기준과 컷/샴푸 포함 여부가 궁금해요.',
    answer:
      '기장 추가는 턱선아래(+10,000원), 어깨아래(+20,000원), 가슴아래(+30,000원), 허리아래(+40,000원) 기준으로 투명하게 적용되며, 르미네상스 크리닉 6단계(55,000원)는 기장 추가가 없습니다. 모든 펌 메뉴는 컷이 포함되어 있고, 염색·크리닉·드라이·여성컷은 별도 안내 기준을 따릅니다.',
  },
  {
    id: 'faq-3',
    question: '6회 패키지나 추천 픽메뉴(무제한 탈색)는 어떻게 예약하나요?',
    answer:
      '르미네상스크리닉 6회(30만원) · 크리스탈뿌리염색 6회(23만원) 패키지 및 무제한 탈색+크리스탈염색+영양(230,000원~) 픽메뉴는 충분한 시술 시간 확보를 위해 사전 예약제로 진행됩니다. 전화 또는 예약 상담 폼으로 문의해 주세요.',
  },
  {
    id: 'faq-4',
    question: '영업시간, 정기휴무, 민생지원금 사용 여부가 궁금해요.',
    answer:
      '평일은 오전 11시~오후 8시 30분, 주말·공휴일은 오전 10시~오후 8시까지 운영하며 매주 목요일은 정기 휴무입니다. 또한 관악구 민생지원금 및 네이버페이 현장 결제가 가능한 매장입니다.',
  },
];
