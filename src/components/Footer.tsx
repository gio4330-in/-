import { ArrowUpRight } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function Footer() {
  return (
    <footer className="bg-[#1C1917] text-[#D6D3D1] py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-2 max-w-md">
            <p className="font-editorial text-xl font-bold text-white">
              {SALON_INFO.brandName} {SALON_INFO.branchName}
            </p>
            <p className="text-xs sm:text-sm text-[#A8A29E] leading-relaxed">
              서울 관악구 낙성대역 경력 디자이너 1:1 책임제 헤어살롱.
              <br />
              {SALON_INFO.address} · 예약 및 상담{' '}
              <a
                href={SALON_INFO.telHref}
                className="font-num text-white hover:text-[#E0B995] underline underline-offset-2"
              >
                {SALON_INFO.phone}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm">
            <a href="#services" className="hover:text-white transition-colors">
              시그니처 시술
            </a>
            <a href="#estimator" className="hover:text-white transition-colors">
              투명 가격표
            </a>
            <a href="#style-log" className="hover:text-white transition-colors">
              스타일 로그
            </a>
            <a href="#designers" className="hover:text-white transition-colors">
              디자이너
            </a>
            <a
              href={SALON_INFO.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E0B995] hover:text-white transition-colors"
            >
              <span>공식 네이버 블로그</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A8A29E]">
          <p>
            © {new Date().getFullYear()} {SALON_INFO.brandName} {SALON_INFO.branchName}. All rights reserved.
          </p>
          <p>
            {SALON_INFO.hoursWeekday} · {SALON_INFO.hoursWeekend} · {SALON_INFO.holiday}
          </p>
        </div>
      </div>
    </footer>
  );
}
