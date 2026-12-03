import { ArrowUpRight, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  BLOG_STYLE_POSTS,
  SALON_INFO,
  type BlogStylePost,
  type StyleCategory,
} from '../data/salonData';

interface BlogStyleArchiveProps {
  onBookStyle: (post: BlogStylePost) => void;
}

const FILTER_TABS: { id: StyleCategory; label: string }[] = [
  { id: 'all', label: '전체 시술 로그' },
  { id: 'magic', label: '매직 · 복구펌' },
  { id: 'perm', label: '젤리 · 열펌' },
  { id: 'color', label: '컬러 · 탈염' },
  { id: 'mens', label: '맨즈 · 커트' },
];

export default function BlogStyleArchive({ onBookStyle }: BlogStyleArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<StyleCategory>('all');
  const [selectedPost, setSelectedPost] = useState<BlogStylePost | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPosts = useMemo(() => {
    if (activeFilter === 'all') return BLOG_STYLE_POSTS;
    return BLOG_STYLE_POSTS.filter((post) => post.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="style-log" className="py-16 sm:py-20 bg-[#F2EFEA]/60 border-b border-[#E5DFD6] scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header + Official Blog Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8B5E3C] mb-2">
              03 · 스타일 로그 — blog.naver.com/djf8389 아카이브
            </p>
            <h2
              className="font-editorial text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight leading-snug mb-2"
              style={{ textWrap: 'balance' }}
            >
              실제 고객 모발 진단과 시술 전후 레시피
            </h2>
            <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
              앤비스토리헤어 공식 네이버 블로그(djf8389)에 기록된 실제 시술 케이스를
              카테고리별로 정리했습니다. 카드를 클릭하면 시술 레시피와 홈케어 팁을 확인할 수 있습니다.
            </p>
          </div>

          <a
            href={SALON_INFO.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1917] hover:text-[#8B5E3C] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4"
          >
            <span>네이버 블로그 전체 포스팅 보기</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="시술 카테고리 필터"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E5DFD6] rounded-lg mb-8"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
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

        {/* Style Case Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => {
            const hasImage = Boolean(post.image) && !failedImages[post.id];

            return (
              <article
                key={post.id}
                className="bg-white border border-[#E5DFD6] rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {hasImage ? (
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2EFEA] border-b border-[#E5DFD6]">
                      <img
                        src={post.image}
                        alt={post.imageAlt ?? post.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [post.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="px-6 pt-6 pb-4 bg-[#FAF8F5] border-b border-[#E5DFD6]">
                      <p className="text-xs font-medium text-[#8B5E3C] mb-1">
                        모발 진단 리포트
                      </p>
                      <p className="text-xs text-[#57534E] leading-relaxed">
                        {post.hairCondition}
                      </p>
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    {/* Unboxed Metadata with typographic separator */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-medium text-[#8B5E3C]">{post.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.designer}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-num">{post.date}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#1C1917] leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-sm text-[#57534E] leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#E5DFD6]/60 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="text-xs font-semibold text-[#1C1917] hover:text-[#8B5E3C] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    시술 레시피 상세 보기
                  </button>

                  <a
                    href={post.blogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#57534E] hover:text-[#1C1917] transition-colors whitespace-nowrap"
                  >
                    <span>블로그 원문</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="style-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-[#FAF8F5] border border-[#E5DFD6] rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#57534E] mb-1.5">
                  <span className="font-medium text-[#8B5E3C]">
                    {selectedPost.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPost.designer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-num">{selectedPost.duration}</span>
                </div>
                <h3
                  id="style-modal-title"
                  className="font-editorial text-xl sm:text-2xl font-bold text-[#1C1917] leading-snug"
                >
                  {selectedPost.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="상세 창 닫기"
                onClick={() => setSelectedPost(null)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#57534E] hover:text-[#1C1917] hover:bg-[#E5DFD6]/50 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedPost.image && !failedImages[selectedPost.id] && (
              <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#E5DFD6]">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.imageAlt ?? selectedPost.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-4 text-sm">
              <div className="p-4 bg-white border border-[#E5DFD6] rounded-lg space-y-1">
                <p className="text-xs font-semibold text-[#8B5E3C]">
                  시술 전 모발 진단
                </p>
                <p className="text-[#1C1917] leading-relaxed">
                  {selectedPost.hairCondition}
                </p>
              </div>

              <div className="p-4 bg-white border border-[#E5DFD6] rounded-lg space-y-1">
                <p className="text-xs font-semibold text-[#8B5E3C]">
                  적용 시술 레시피
                </p>
                <p className="text-[#1C1917] leading-relaxed">
                  {selectedPost.treatmentRecipe}
                </p>
              </div>

              <div className="p-4 bg-white border border-[#E5DFD6] rounded-lg space-y-1">
                <p className="text-xs font-semibold text-[#8B5E3C]">
                  집에서의 손질 팁
                </p>
                <p className="text-[#57534E] leading-relaxed">
                  {selectedPost.careTip}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedPost.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#1C1917] bg-[#F2EFEA] hover:bg-[#E5DFD6] rounded-lg transition-colors"
              >
                <span>네이버 블로그 원문 확인</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => {
                  const postToBook = selectedPost;
                  setSelectedPost(null);
                  onBookStyle(postToBook);
                }}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#292524] hover:bg-[#8B5E3C] rounded-lg transition-colors cursor-pointer"
              >
                이 스타일로 예약 문의하기
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
