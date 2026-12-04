import { ArrowUpRight, Phone } from 'lucide-react';
import { useState } from 'react';
import { SALON_INFO, TRUST_METRICS } from '../data/salonData';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-[#E5DFD6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Asymmetric 2-Column Hero Split with matched stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Proposition */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#8B5E3C] mb-4">
                서울 관악구 낙성대역 8번 출구 · 경력 디자이너 1:1 책임제
              </p>

              <h1
                className="font-editorial text-[#1C1917] font-bold tracking-tight leading-[1.22] mb-6"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)', textWrap: 'balance' }}
              >
                극손상모까지 살리는
                <br />
                낙성대 12년 책임 살롱
              </h1>

              <p className="text-[15px] sm:text-base text-[#57534E] leading-[1.7] max-w-md mb-8">
                시세이도 매직세팅과 르미네상스 복구크리닉, 손질 편한 젤리펌까지.
                불필요한 시술 권유 없이 모질에 맞는 정확한 해결책만 제안하고,
                13~17년 경력 디자이너가 처음부터 마무리까지 직접 시술합니다.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#292524] hover:bg-[#8B5E3C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5E3C]"
                >
                  실시간 예약 · 모발 상담
                </button>

                <a
                  href={SALON_INFO.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 text-sm font-medium text-[#1C1917] bg-[#F2EFEA] hover:bg-[#E5DFD6] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5E3C]"
                >
                  <span>공식 블로그 시술 사례</span>
                  <ArrowUpRight className="w-4 h-4 text-[#8B5E3C]" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#57534E] pt-1">
                <a
                  href={SALON_INFO.telHref}
                  className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] hover:text-[#8B5E3C] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#8B5E3C]" />
                  <span className="font-num">{SALON_INFO.phone}</span>
                </a>
                <span aria-hidden="true">·</span>
                <span>{SALON_INFO.hoursWeekday}</span>
                <span aria-hidden="true">·</span>
                <span>{SALON_INFO.holiday}</span>
              </div>
            </div>
          </div>

          {/* Right Dominant Visual Anchor (16:9 Architectural Salon Photo) */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#E5DFD6] bg-[#F2EFEA]">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_salon_refined_1796358830477.jpg"
                  alt="앤비스토리헤어 낙성대역점 인테리어 및 리셉션 전경"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F2EFEA] to-[#E5DFD6]">
                  <p className="font-editorial text-2xl text-[#1C1917] mb-2">
                    {SALON_INFO.brandName} {SALON_INFO.branchName}
                  </p>
                  <p className="text-sm text-[#57534E]">{SALON_INFO.address}</p>
                </div>
              )}

              {/* Subtle scrim & clean editorial caption inside media frame */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-white">
                  <p className="text-xs sm:text-sm font-medium">
                    앤비스토리헤어 낙성대역점 — 1:1 프라이빗 책임 시술 공간
                  </p>
                  <span className="text-xs text-white/85 font-num">
                    서울 관악구 남부순환로 1949, 2F
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Proof Strip directly below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#E5DFD6] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] font-num">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#1C1917]">{metric.label}</p>
              <p className="text-xs text-[#57534E] leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
