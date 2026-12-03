/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import BlogStyleArchive from './components/BlogStyleArchive';
import BookingAndLocation, {
  type BookingPrefill,
} from './components/BookingAndLocation';
import DesignersAndReviews from './components/DesignersAndReviews';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ServicesAndEstimator, {
  type EstimateSelection,
} from './components/ServicesAndEstimator';
import {
  ESTIMATOR_SERVICES,
  type BlogStylePost,
  type DesignerProfile,
} from './data/salonData';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);
  const [activeEstimate, setActiveEstimate] = useState<EstimateSelection | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectEstimateForBooking = (estimate: EstimateSelection) => {
    setActiveEstimate(estimate);
    const addonSummary =
      estimate.addonNames.length > 0
        ? ` / 추가 케어: ${estimate.addonNames.join(', ')}`
        : '';
    setBookingPrefill({
      serviceName: estimate.serviceName,
      noteSummary: `[예상 견적 연동] 기장: ${estimate.lengthLabel}${addonSummary} (예상 금액 ${estimate.totalPrice.toLocaleString()}원)`,
    });
    scrollToBooking();
  };

  const handleBookStyle = (post: BlogStylePost) => {
    const matchedService = ESTIMATOR_SERVICES.find(
      (s) => s.id === post.recommendedServiceId
    );
    setBookingPrefill({
      designerName: post.designer,
      serviceName: matchedService?.name,
      noteSummary: `[블로그 스타일 참고] "${post.title}" (${post.categoryLabel}) 스타일 상담 희망`,
    });
    scrollToBooking();
  };

  const handleSelectDesigner = (designer: DesignerProfile) => {
    setBookingPrefill({
      designerName: designer.name,
      noteSummary: `${designer.name} 지정 예약 상담을 희망합니다.`,
    });
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar onOpenBooking={scrollToBooking} />
      <main className="flex-1">
        <HeroSection onOpenBooking={scrollToBooking} />
        <ServicesAndEstimator
          onSelectEstimateForBooking={handleSelectEstimateForBooking}
        />
        <BlogStyleArchive onBookStyle={handleBookStyle} />
        <DesignersAndReviews onSelectDesigner={handleSelectDesigner} />
        <BookingAndLocation
          prefill={bookingPrefill}
          estimate={activeEstimate}
        />
      </main>
      <Footer />
    </div>
  );
}
