import { Check, Clock } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ADDON_CARES,
  ESTIMATOR_SERVICES,
  HAIR_LENGTHS,
  LENGTH_ADD_GUIDE,
  OFFICIAL_PRICE_SECTIONS,
  SALON_SERVICE_POLICIES,
  SIGNATURE_PILLARS,
  type HairLengthOption,
  type PriceMenuItem,
  type PriceTabCategory,
} from '../data/salonData';

export interface EstimateSelection {
  serviceId: string;
  serviceName: string;
  lengthLabel: string;
  addonNames: string[];
  totalPrice: number;
  totalMinutes: number;
}

interface ServicesAndEstimatorProps {
  onSelectEstimateForBooking: (estimate: EstimateSelection) => void;
}

interface ActiveEstimatorMenu {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  durationMin: number;
  noLengthAdd: boolean;
  isRangePrice: boolean;
}

const PRICE_TABS: { id: PriceTabCategory; label: string }[] = [
  { id: 'all', label: '전체 가격표' },
  { id: 'cut-dry', label: '컷 · 드라이' },
  { id: 'perm', label: '펌 · 매직셋팅' },
  { id: 'color', label: '염색 · 픽메뉴' },
  { id: 'clinic-pkg', label: '크리닉 · 패키지' },
];

const DEFAULT_MENU: ActiveEstimatorMenu = {
  id: ESTIMATOR_SERVICES[0].id,
  name: ESTIMATOR_SERVICES[0].name,
  category: ESTIMATOR_SERVICES[0].category,
  basePrice: ESTIMATOR_SERVICES[0].basePrice,
  durationMin: ESTIMATOR_SERVICES[0].durationMin,
  noLengthAdd: Boolean(ESTIMATOR_SERVICES[0].noLengthAdd),
  isRangePrice: Boolean(ESTIMATOR_SERVICES[0].isRangePrice),
};

export default function ServicesAndEstimator({
  onSelectEstimateForBooking,
}: ServicesAndEstimatorProps) {
  const [activePriceTab, setActivePriceTab] = useState<PriceTabCategory>('all');
  const [selectedMenu, setSelectedMenu] = useState<ActiveEstimatorMenu>(DEFAULT_MENU);
  const [selectedLengthId, setSelectedLengthId] =
    useState<HairLengthOption['id']>('shoulder');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const visibleSections = useMemo(() => {
    if (activePriceTab === 'all') return OFFICIAL_PRICE_SECTIONS;
    return OFFICIAL_PRICE_SECTIONS.filter((sec) => sec.tab === activePriceTab);
  }, [activePriceTab]);

  const selectedLength = useMemo(
    () => HAIR_LENGTHS.find((l) => l.id === selectedLengthId) ?? HAIR_LENGTHS[0],
    [selectedLengthId]
  );

  const calculation = useMemo(() => {
    const lengthCost = selectedMenu.noLengthAdd ? 0 : selectedLength.addPrice;
    const addonsList = ADDON_CARES.filter((a) => selectedAddons.includes(a.id));
    const addonsCost = addonsList.reduce((acc, item) => acc + item.price, 0);
    const addonsTime = addonsList.reduce((acc, item) => acc + item.durationMin, 0);

    return {
      basePrice: selectedMenu.basePrice,
      lengthCost,
      addonsCost,
      totalPrice: selectedMenu.basePrice + lengthCost + addonsCost,
      totalMinutes: selectedMenu.durationMin + addonsTime,
      addonNames: addonsList.map((a) => a.name),
    };
  }, [selectedMenu, selectedLength, selectedAddons]);

  const handleSelectPriceItem = (item: PriceMenuItem, sectionTitle: string) => {
    if (item.estimatorPrice === undefined) return;
    const fullName = item.subText ? `${item.name} (${item.subText})` : item.name;
    setSelectedMenu({
      id: item.id,
      name: fullName,
      category: item.estimatorCategory ?? sectionTitle,
      basePrice: item.estimatorPrice,
      durationMin: item.durationMin ?? 60,
      noLengthAdd: Boolean(item.noLengthAdd),
      isRangePrice: Boolean(item.isRangePrice),
    });
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formatDuration = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h === 0) return `약 ${m}분`;
    if (m === 0) return `약 ${h}시간`;
    return `약 ${h}시간 ${m}분`;
  };

  const handleTransferToBooking = () => {
    onSelectEstimateForBooking({
      serviceId: selectedMenu.id,
      serviceName: selectedMenu.name,
      lengthLabel: selectedMenu.noLengthAdd
        ? '기장 추가 없음'
        : `${selectedLength.label} (${selectedLength.subLabel})`,
      addonNames: calculation.addonNames,
      totalPrice: calculation.totalPrice,
      totalMinutes: calculation.totalMinutes,
    });
  };

  return (
    <section id="services" className="py-16 sm:py-20 border-b border-[#E5DFD6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Part 1: Numbered Editorial Signature Pillars */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-[#8B5E3C] mb-2">
              01 · 시그니처 시술 안내
            </p>
            <h2
              className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight leading-snug mb-3"
              style={{ textWrap: 'balance' }}
            >
              관악구 고객들이 가장 많이 찾는 앤비스토리 대표 시술
            </h2>
            <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
              정품 시세이도·웰라·르미네상스 약제만을 사용하며, 1:1 모발 진단 후
              손상도를 고려한 맞춤 열펌과 컬러를 설계합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {SIGNATURE_PILLARS.map((pillar, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              const surfaceClass =
                idx === 0
                  ? 'bg-[#292524] text-white border-[#292524]'
                  : 'bg-white text-[#1C1917] border-[#E5DFD6]';
              const mutedText = idx === 0 ? 'text-[#D6D3D1]' : 'text-[#57534E]';
              const accentText = idx === 0 ? 'text-[#E0B995]' : 'text-[#8B5E3C]';

              return (
                <article
                  key={pillar.index}
                  className={`${spanClass} ${surfaceClass} border rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-5`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-3">
                      <span className={`font-num text-xs font-medium ${accentText}`}>
                        {pillar.index}.
                      </span>
                      <span className={`text-xs ${mutedText}`}>{pillar.keywords}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-2">
                      {pillar.title}
                    </h3>
                    <p className={`text-sm font-medium mb-3 ${accentText}`}>
                      {pillar.subtitle}
                    </p>
                    <p className={`text-sm leading-relaxed ${mutedText}`}>
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Part 2: Official Price Board & Interactive Estimate Calculator */}
        <div id="estimator" className="scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#8B5E3C] mb-2">
                02 · 정찰제 공식 가격표 & 실시간 예상 견적
              </p>
              <h2
                className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight leading-snug"
                style={{ textWrap: 'balance' }}
              >
                앤비스토리 헤어 정식 메뉴 가격표
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#57534E]">
              원하시는 메뉴를 클릭하면 우측 예상 견적 계산기에 바로 반영됩니다
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="가격표 카테고리 선택"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E5DFD6] rounded-lg mb-8"
          >
            {PRICE_TABS.map((tab) => {
              const active = activePriceTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActivePriceTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#292524] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Complete Official Price Table */}
            <div className="lg:col-span-7 space-y-6">
              {visibleSections.map((section) => (
                <div
                  key={section.id}
                  className="bg-white border border-[#E5DFD6] rounded-xl overflow-hidden"
                >
                  <div className="px-6 py-4 bg-[#F2EFEA] border-b border-[#E5DFD6] flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2.5">
                      <h3 className="font-editorial text-base sm:text-lg font-bold text-[#1C1917]">
                        {section.title}
                      </h3>
                      {section.subtitle && (
                        <span className="text-xs font-semibold text-[#8B5E3C]">
                          {section.subtitle}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#57534E]">클릭 시 견적 반영</span>
                  </div>

                  <div className="divide-y divide-[#E5DFD6]">
                    {section.subGroups.map((group, gIdx) => (
                      <div key={`${section.id}-group-${gIdx}`}>
                        {group.subTitle && (
                          <div className="px-6 py-2.5 bg-[#FAF8F5] border-b border-[#E5DFD6]/80">
                            <span className="text-xs font-bold text-[#8B5E3C]">
                              {group.subTitle}
                            </span>
                          </div>
                        )}
                        <div className="divide-y divide-[#E5DFD6]/70">
                          {group.items.map((item) => {
                            const isSelected = selectedMenu.id === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleSelectPriceItem(item, section.title)}
                                className={`w-full text-left px-6 py-3.5 flex items-start sm:items-center justify-between gap-4 transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#8B5E3C]/10'
                                    : 'bg-white hover:bg-[#FAF8F5]'
                                }`}
                              >
                                <div className="min-w-0 space-y-0.5">
                                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                    {item.badge && (
                                      <span className="text-xs font-bold text-[#B45309]">
                                        [{item.badge}]
                                      </span>
                                    )}
                                    <span className="text-sm font-semibold text-[#1C1917]">
                                      {item.name}
                                    </span>
                                    {item.subText && (
                                      <span className="text-xs text-[#57534E]">
                                        ({item.subText})
                                      </span>
                                    )}
                                  </div>
                                  {item.extraNote && (
                                    <p className="text-xs text-[#8B5E3C] font-medium">
                                      {item.extraNote}
                                    </p>
                                  )}
                                </div>

                                <div className="shrink-0 text-right">
                                  <div className="flex items-baseline justify-end gap-2">
                                    {item.originalPriceDisplay && (
                                      <span className="font-num text-xs text-[#78716C] line-through">
                                        {item.originalPriceDisplay}
                                      </span>
                                    )}
                                    <span className="font-num text-sm sm:text-[15px] font-bold text-[#1C1917]">
                                      {item.priceDisplay}
                                      {item.priceDisplay.includes('원') ? '' : '원'}
                                    </span>
                                  </div>
                                  {isSelected && (
                                    <span className="text-[11px] font-medium text-[#8B5E3C] block">
                                      견적 적용 중
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Length Surcharge Guide & Salon Policies Card */}
              <div className="bg-white border border-[#E5DFD6] rounded-xl p-6 space-y-5">
                <div>
                  <h3 className="font-editorial text-base font-bold text-[#1C1917] mb-3">
                    기장추가 기준 안내
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {LENGTH_ADD_GUIDE.map((item) => (
                      <div
                        key={item.label}
                        className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E5DFD6]"
                      >
                        <p className="text-xs font-semibold text-[#1C1917]">{item.label}</p>
                        <p className="font-num text-xs font-bold text-[#8B5E3C] mt-1">
                          +{item.addPrice.toLocaleString()}원
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5DFD6] space-y-1.5 text-xs text-[#57534E]">
                  {SALON_SERVICE_POLICIES.map((policy) => (
                    <p key={policy} className="font-medium text-[#1C1917]">
                      {policy}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Interactive Estimator Summary Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#E5DFD6] rounded-xl p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="text-base font-bold text-[#1C1917] mb-1">
                  내 모발 기준 예상 견적 계산기
                </h3>
                <p className="text-xs text-[#57534E]">
                  좌측 가격표에서 시술을 클릭하거나 아래에서 기장·추가 케어를 선택하세요.
                </p>
              </div>

              {/* Selected Base Service Box */}
              <div className="p-4 rounded-lg bg-[#FAF8F5] border border-[#E5DFD6] space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#8B5E3C]">
                  <span className="font-semibold">{selectedMenu.category}</span>
                  <span className="font-num text-[#57534E]">
                    기본 {selectedMenu.basePrice.toLocaleString()}원
                    {selectedMenu.isRangePrice ? ' ~' : ''}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#1C1917]">{selectedMenu.name}</p>
              </div>

              {/* Hair Length Selector (5 exact levels matching price board) */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1C1917]">
                    모발 기장 선택
                  </span>
                  {selectedMenu.noLengthAdd && (
                    <span className="text-xs font-medium text-[#8B5E3C]">
                      해당 메뉴는 기장 추가 없음
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {HAIR_LENGTHS.map((length) => {
                    const active = selectedLengthId === length.id && !selectedMenu.noLengthAdd;
                    return (
                      <button
                        key={length.id}
                        type="button"
                        disabled={selectedMenu.noLengthAdd}
                        onClick={() => setSelectedLengthId(length.id)}
                        className={`px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                          active
                            ? 'border-[#8B5E3C] bg-[#8B5E3C]/10 text-[#1C1917]'
                            : 'border-[#E5DFD6] bg-[#FAF8F5] text-[#57534E] hover:border-[#8B5E3C]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-[#1C1917]">
                            {length.label}
                          </span>
                          <span className="font-num text-[11px] font-medium text-[#8B5E3C]">
                            +{length.addPrice.toLocaleString()}원
                          </span>
                        </div>
                        <p className="text-[11px] text-[#57534E] mt-0.5">
                          {length.subLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Add-on Care Checkboxes */}
              <div className="space-y-2.5">
                <span className="block text-xs font-semibold text-[#1C1917]">
                  크리닉 · 부분 시술 · 샴푸 추가
                </span>
                <div className="space-y-2">
                  {ADDON_CARES.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full px-3.5 py-2.5 rounded-lg border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                          checked
                            ? 'border-[#8B5E3C] bg-[#8B5E3C]/10'
                            : 'border-[#E5DFD6] bg-[#FAF8F5] hover:border-[#8B5E3C]/50'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-xs font-medium text-[#1C1917]">
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                              checked
                                ? 'bg-[#8B5E3C] border-[#8B5E3C] text-white'
                                : 'border-[#D6D3D1] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          {addon.name}
                        </span>
                        <span className="font-num text-xs font-medium text-[#57534E] shrink-0">
                          +{addon.price.toLocaleString()}원
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Total Output */}
              <div className="pt-4 border-t border-[#E5DFD6] space-y-3">
                <div className="flex items-center justify-between text-xs text-[#57534E]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#8B5E3C]" />
                    예상 소요 시간
                  </span>
                  <span className="font-num font-semibold text-[#1C1917]">
                    {formatDuration(calculation.totalMinutes)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between pt-2 border-t border-[#E5DFD6]/70">
                  <span className="text-sm font-semibold text-[#1C1917]">
                    예상 시술 금액
                  </span>
                  <span className="font-num text-2xl font-bold text-[#8B5E3C]">
                    {calculation.totalPrice.toLocaleString()}원
                    {selectedMenu.isRangePrice ? ' ~' : ''}
                  </span>
                </div>
                <p className="text-[11px] text-[#57534E] leading-relaxed">
                  * 모발 숱·손상 정도 및 추가 시술(예: 다운펌컷 뒷머리 +10,000원) 여부에 따라
                  현장 1:1 상담 후 최종 확정됩니다.
                </p>

                <button
                  type="button"
                  onClick={handleTransferToBooking}
                  className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#292524] hover:bg-[#8B5E3C] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5E3C]"
                >
                  이 구성으로 예약 상담 신청하기
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
