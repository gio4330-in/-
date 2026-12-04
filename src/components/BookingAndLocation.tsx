import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  MapPin,
  Phone,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  DESIGNERS,
  ESTIMATOR_SERVICES,
  FAQ_ITEMS,
  SALON_INFO,
} from '../data/salonData';
import SalonLocationMap from './SalonLocationMap';
import type { EstimateSelection } from './ServicesAndEstimator';

export interface BookingPrefill {
  designerName?: string;
  serviceName?: string;
  noteSummary?: string;
}

interface BookingAndLocationProps {
  prefill: BookingPrefill | null;
  estimate: EstimateSelection | null;
}

const HAIR_CONDITIONS = [
  '곱슬기 심함',
  '극손상 · 잦은 열펌',
  '탈색 · 탈염 이력',
  '새치 커버 필요',
  '옆머리 뜸 (남성)',
];

const TIME_SLOTS = [
  '11:00 (오전)',
  '13:00 (오후)',
  '15:00 (오후)',
  '17:00 (오후)',
  '19:00 (저녁 · 평일)',
];

export default function BookingAndLocation({
  prefill,
  estimate,
}: BookingAndLocationProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [designer, setDesigner] = useState('담당자 무관 (가장 빠른 시간)');
  const [serviceName, setServiceName] = useState(ESTIMATOR_SERVICES[0].name);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[1]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    designer: string;
    serviceName: string;
    date: string;
    time: string;
  } | null>(null);

  const [copiedAddress, setCopiedAddress] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [googleMapsUri, setGoogleMapsUri] = useState<string>(
    SALON_INFO.googleMapsFallbackUrl
  );

  // Sync incoming prefill from estimator / style log / designer cards
  useEffect(() => {
    if (!prefill) return;
    if (prefill.designerName) setDesigner(prefill.designerName);
    if (prefill.serviceName) setServiceName(prefill.serviceName);
    if (prefill.noteSummary) setNotes(prefill.noteSummary);
    setSubmittedData(null);
  }, [prefill]);

  const isThursday = (() => {
    if (!preferredDate) return false;
    const parsed = new Date(`${preferredDate}T00:00:00`);
    return !Number.isNaN(parsed.getTime()) && parsed.getDay() === 4;
  })();

  const toggleCondition = (label: string) => {
    setSelectedConditions((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SALON_INFO.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('성함을 2글자 이상 입력해 주세요.');
      return;
    }

    if (digits.length < 9 || digits.length > 11) {
      setFormError('연락 가능한 전화번호를 정확히 입력해 주세요. (예: 010-1234-5678)');
      return;
    }

    if (!preferredDate) {
      setFormError('희망 방문 날짜를 선택해 주세요.');
      return;
    }

    if (isThursday) {
      setFormError('매주 목요일은 정기 휴무일입니다. 다른 요일을 선택해 주세요.');
      return;
    }

    setSubmittedData({
      name: trimmedName,
      phone: phone.trim(),
      designer,
      serviceName,
      date: preferredDate,
      time: preferredTime,
    });
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section id="booking" className="py-16 sm:py-20 bg-[#F2EFEA]/60 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
        {/* Booking & Location Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Reservation Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E5DFD6] rounded-xl p-6 sm:p-8">
            <div className="mb-6">
              <p className="text-xs font-medium text-[#8B5E3C] mb-1.5">
                05 · 실시간 예약 및 모발 사전 상담
              </p>
              <h2
                className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight mb-2"
                style={{ textWrap: 'balance' }}
              >
                대기 없는 1:1 예약 상담 신청
              </h2>
              <p className="text-sm text-[#57534E]">
                예약 우선제 매장입니다. 원하시는 시술과 현재 모발 상태를 남겨주시면
                확인 후 빠르게 안내해 드립니다. (전화 즉시 예약:{' '}
                <a
                  href={SALON_INFO.telHref}
                  className="font-num font-semibold text-[#1C1917] underline underline-offset-2"
                >
                  {SALON_INFO.phone}
                </a>
                )
              </p>
            </div>

            {estimate && !submittedData && (
              <div className="mb-6 p-4 rounded-lg bg-[#FAF8F5] border border-[#E5DFD6] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-semibold text-[#8B5E3C]">적용된 예상 견적</span>
                  <span className="mx-2 text-[#D6D3D1]">|</span>
                  <span className="text-[#1C1917] font-medium">
                    {estimate.serviceName} ({estimate.lengthLabel})
                  </span>
                </div>
                <span className="font-num font-bold text-[#1C1917]">
                  약 {estimate.totalPrice.toLocaleString()}원
                </span>
              </div>
            )}

            {submittedData ? (
              <div className="p-6 sm:p-8 rounded-xl bg-[#FAF8F5] border border-[#E5DFD6] space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#8B5E3C]">
                    사전 예약 상담 접수 완료
                  </p>
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917]">
                    {submittedData.name}님의 상담 요청이 준비되었습니다
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    예약 우선제 매장으로 운영되어 담당 디자이너 스케줄 확인 후 연락드리며,
                    당일 즉시 확정 예약을 원하실 경우 매장 직통 전화 또는 네이버 예약을 이용해 주세요.
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-white p-4 rounded-lg border border-[#E5DFD6]">
                  <div>
                    <dt className="text-xs text-[#57534E]">희망 시술</dt>
                    <dd className="font-semibold text-[#1C1917] mt-0.5">
                      {submittedData.serviceName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#57534E]">희망 디자이너</dt>
                    <dd className="font-semibold text-[#1C1917] mt-0.5">
                      {submittedData.designer}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#57534E]">희망 일시</dt>
                    <dd className="font-num font-semibold text-[#1C1917] mt-0.5">
                      {submittedData.date} · {submittedData.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#57534E]">연락처</dt>
                    <dd className="font-num font-semibold text-[#1C1917] mt-0.5">
                      {submittedData.phone}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={SALON_INFO.naverPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-semibold text-white bg-[#292524] hover:bg-[#8B5E3C] rounded-lg transition-colors"
                  >
                    <span>네이버 플레이스 예약 바로가기</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={SALON_INFO.telHref}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#1C1917] bg-white border border-[#E5DFD6] hover:bg-[#F2EFEA] rounded-lg transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8B5E3C]" />
                    <span className="font-num">{SALON_INFO.phone} 전화 연결</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="text-xs font-medium text-[#57534E] hover:text-[#1C1917] underline underline-offset-4 ml-auto cursor-pointer"
                  >
                    내용 수정하기
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#1C1917]">
                      성함 *
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="예: 홍길동"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD6] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#8B5E3C]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#1C1917]">
                      연락처 *
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="예: 010-1234-5678"
                      className="w-full px-3.5 py-2.5 text-sm font-num bg-[#FAF8F5] border border-[#E5DFD6] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#8B5E3C]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#1C1917]">
                      담당 디자이너 선택
                    </span>
                    <select
                      value={designer}
                      onChange={(e) => setDesigner(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD6] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#8B5E3C]"
                    >
                      <option value="담당자 무관 (가장 빠른 시간)">
                        담당자 무관 (가장 빠른 시간)
                      </option>
                      {DESIGNERS.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name} ({d.experience})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#1C1917]">
                      희망 시술 메뉴
                    </span>
                    <select
                      value={serviceName}
                      onChange={(e) => setServiceName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD6] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#8B5E3C]"
                    >
                      {ESTIMATOR_SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                      <option value="1:1 모발 진단 후 결정">
                        1:1 모발 진단 후 현장 결정
                      </option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#1C1917] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#8B5E3C]" />
                      희망 방문일 * (매주 목요일 휴무)
                    </span>
                    <input
                      type="date"
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-sm font-num bg-[#FAF8F5] border rounded-lg text-[#1C1917] focus:outline-none ${
                        isThursday
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#E5DFD6] focus:border-[#8B5E3C]'
                      }`}
                    />
                    {isThursday && (
                      <p className="text-xs text-red-700 font-medium">
                        선택하신 날짜는 매주 목요일 정기 휴무일입니다.
                      </p>
                    )}
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#1C1917]">
                      희망 시간대
                    </span>
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD6] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#8B5E3C]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Hair Condition Checkboxes */}
                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-[#1C1917]">
                    현재 모발 고민 · 시술 이력 (중복 선택 가능)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {HAIR_CONDITIONS.map((cond) => {
                      const active = selectedConditions.includes(cond);
                      return (
                        <button
                          key={cond}
                          type="button"
                          onClick={() => toggleCondition(cond)}
                          className={`px-3 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#292524] text-white border-[#292524]'
                              : 'bg-[#FAF8F5] text-[#57534E] border-[#E5DFD6] hover:border-[#8B5E3C]'
                          }`}
                        >
                          {cond}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#1C1917]">
                    추가 상담 메모 (원하는 스타일 · 최근 펌/염색 시기 등)
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="예: 6개월 전 매직 시술 이력이 있고, 어깨 기장에서 손질 편한 CS컬을 원합니다."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD6] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#8B5E3C]"
                  />
                </label>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#57534E]">
                    실제 예약 확정은 매장 연락 또는 네이버 예약을 통해 최종 진행됩니다.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-sm font-semibold text-white bg-[#292524] hover:bg-[#8B5E3C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5E3C]"
                  >
                    예약 상담 접수하기
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Gwanak-gu Location, Directions & Hours */}
          <div id="location" className="lg:col-span-5 space-y-6 scroll-mt-20">
            <div className="bg-white border border-[#E5DFD6] rounded-xl overflow-hidden">
              <div className="w-full border-b border-[#E5DFD6] overflow-hidden">
                <SalonLocationMap onPlaceUriChange={setGoogleMapsUri} />
              </div>
              <div className="p-6 sm:p-7 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#8B5E3C] mb-1.5">
                  오시는 길 · 관악구 낙성대역점
                </p>
                <h3 className="font-editorial text-xl font-bold text-[#1C1917]">
                  {SALON_INFO.brandName} {SALON_INFO.branchName}
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E5DFD6]">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#57534E] inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#8B5E3C]" />
                      도로명 주소
                    </p>
                    <p className="font-medium text-[#1C1917]">{SALON_INFO.address}</p>
                    <p className="text-xs text-[#57534E]">
                      지번: {SALON_INFO.jibunAddress} · {SALON_INFO.subwayGuide}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-[#FAF8F5] hover:bg-[#F2EFEA] border border-[#E5DFD6] rounded-md text-[#1C1917] shrink-0 cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#8B5E3C]" />
                        <span>복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#57534E]" />
                        <span>복사</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pb-4 border-b border-[#E5DFD6] space-y-2">
                  <p className="text-xs font-semibold text-[#57534E]">영업시간 안내</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#E5DFD6]">
                      <span className="block text-[#57534E]">평일 (월·화·수·금)</span>
                      <span className="font-num font-semibold text-[#1C1917] mt-0.5 block">
                        11:00 – 20:30
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#E5DFD6]">
                      <span className="block text-[#57534E]">주말 · 공휴일</span>
                      <span className="font-num font-semibold text-[#1C1917] mt-0.5 block">
                        10:00 – 20:00
                      </span>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-[#8B5E3C]">
                    * {SALON_INFO.holiday} (예약 우선제 운영)
                  </p>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#57534E]">
                    빠른 연결 · 길찾기
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <a
                      href={SALON_INFO.telHref}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[#1C1917] bg-[#FAF8F5] hover:bg-[#E5DFD6]/60 border border-[#E5DFD6] rounded-lg transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#8B5E3C]" />
                      <span className="font-num">{SALON_INFO.phone}</span>
                    </a>
                    <a
                      href={googleMapsUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs font-semibold text-white bg-[#292524] hover:bg-[#8B5E3C] rounded-lg transition-colors"
                    >
                      <span>구글 지도 길찾기</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={SALON_INFO.naverMapSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs font-semibold text-[#1C1917] bg-[#FAF8F5] hover:bg-[#E5DFD6]/60 border border-[#E5DFD6] rounded-lg transition-colors"
                    >
                      <span>네이버 지도</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#8B5E3C]" />
                    </a>
                  </div>
                </div>
              </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="bg-white border border-[#E5DFD6] rounded-xl p-6 sm:p-7 space-y-4">
              <h3 className="font-editorial text-lg font-bold text-[#1C1917]">
                방문 전 자주 묻는 질문
              </h3>
              <div className="divide-y divide-[#E5DFD6]">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="w-full flex items-center justify-between gap-3 text-left text-sm font-semibold text-[#1C1917] hover:text-[#8B5E3C] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-[#57534E] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
