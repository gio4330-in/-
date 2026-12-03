import { ArrowUpRight, Star } from 'lucide-react';
import { useState } from 'react';
import {
  CUSTOMER_REVIEWS,
  DESIGNERS,
  SALON_INFO,
  type DesignerProfile,
} from '../data/salonData';

interface DesignersAndReviewsProps {
  onSelectDesigner: (designer: DesignerProfile) => void;
}

export default function DesignersAndReviews({
  onSelectDesigner,
}: DesignersAndReviewsProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="designers" className="py-16 sm:py-20 border-b border-[#E5DFD6] scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
        {/* Designers Header & 1:1 Responsibility System */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#8B5E3C] mb-2">
              04 · 경력 디자이너 1:1 책임제
            </p>
            <h2
              className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight leading-snug mb-3"
              style={{ textWrap: 'balance' }}
            >
              상담부터 마무리 드라이까지, 경력 디자이너가 끝까지 책임집니다
            </h2>
            <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
              공장형 미용실처럼 중간에 담당자가 바뀌지 않습니다. 13~17년 이상 경력을 갖춘
              전담 디자이너가 고객의 두상과 모발 이력을 직접 파악해 시술합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DESIGNERS.map((designer) => {
              const hasImgError = failedImages[designer.id];

              return (
                <div
                  key={designer.id}
                  className="bg-white border border-[#E5DFD6] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Real Blog Photo Frame */}
                    <div className="relative aspect-[4/3] w-full bg-[#F2EFEA] border-b border-[#E5DFD6] overflow-hidden">
                      {!hasImgError ? (
                        <img
                          src={designer.image}
                          alt={designer.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [designer.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#57534E]">
                          {designer.name} · {designer.experience}
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-5 py-3.5">
                        <p className="text-xs text-white/95 font-medium">
                          {designer.imageCaption}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 space-y-4">
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#E5DFD6] pb-4">
                        <div>
                          <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917]">
                            {designer.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#8B5E3C] font-medium mt-1">
                            {designer.role}
                          </p>
                        </div>
                        <span className="font-num text-xs font-semibold text-[#1C1917] shrink-0">
                          {designer.experience}
                        </span>
                      </div>

                      <div className="space-y-2.5 text-sm">
                        <div>
                          <span className="text-xs font-semibold text-[#57534E] block mb-1">
                            주력 시술 분야
                          </span>
                          <p className="text-[#1C1917] font-medium">{designer.specialty}</p>
                        </div>

                        <div>
                          <span className="text-xs font-semibold text-[#57534E] block mb-1">
                            상담 및 시술 스타일
                          </span>
                          <p className="text-[#57534E] leading-relaxed">
                            {designer.consultationStyle}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E] pt-1">
                        {designer.signatureTags.map((tag, i) => (
                          <span key={tag} className="inline-flex items-center gap-2">
                            <span>{tag}</span>
                            {i < designer.signatureTags.length - 1 && (
                              <span aria-hidden="true">·</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-[#E5DFD6] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#57534E]">{designer.workDays}</span>
                    <button
                      type="button"
                      onClick={() => onSelectDesigner(designer)}
                      className="px-4 py-2.5 text-xs font-semibold text-white bg-[#292524] hover:bg-[#8B5E3C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {designer.name}으로 예약하기
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Adjacent Social Proof & Local Customer Reviews */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#8B5E3C] mb-1.5">
                검증된 관악구 고객 후기
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917]">
                평점 4.9 / 5.0 · 누적 리뷰 1,400건 이상이 증명하는 만족도
              </h3>
            </div>
            <a
              href={SALON_INFO.naverPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1917] hover:text-[#8B5E3C] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>네이버 플레이스 리뷰 보기</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CUSTOMER_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-[#FAF8F5] border border-[#E5DFD6] rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#57534E]">
                    <span className="inline-flex items-center gap-1 font-medium text-[#8B5E3C]">
                      <Star className="w-3.5 h-3.5 fill-[#8B5E3C] text-[#8B5E3C]" />
                      5.0
                    </span>
                    <span>{review.visitType}</span>
                  </div>
                  <p className="text-sm text-[#1C1917] leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>

                <footer className="pt-3 border-t border-[#E5DFD6]/80 text-xs text-[#57534E] space-y-0.5">
                  <p className="font-semibold text-[#1C1917]">
                    {review.author} · {review.designer}
                  </p>
                  <p>
                    {review.service} ({review.date})
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* First Visit & Naver Place Conversion Strip */}
          <div className="bg-[#292524] text-white rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-medium text-[#E0B995]">
                네이버 예약 · 첫 방문 고객 혜택 안내
              </p>
              <h3 className="font-editorial text-lg sm:text-xl font-bold">
                사전 예약 방문 시 1:1 모발 손상 진단 및 맞춤 전처리 케어 안내
              </h3>
              <p className="text-xs sm:text-sm text-[#D6D3D1] leading-relaxed">
                관악구 민생지원금 및 네이버페이 현장 결제가 가능하며, 예약 우선제로 대기 없이 바로 시술을 시작합니다.
              </p>
            </div>
            <a
              href="#booking"
              className="inline-flex items-center justify-center px-5 py-3 text-xs sm:text-sm font-semibold text-[#1C1917] bg-[#FAF8F5] hover:bg-[#E0B995] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              지금 예약 시간 확인하기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
