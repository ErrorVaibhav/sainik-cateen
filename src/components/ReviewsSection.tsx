import { Star, ExternalLink, RefreshCw, MessageSquareQuote } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeConfig';
import { ScrollReveal } from './ScrollReveal';
import type { GoogleMapsPlaceSyncState, LiveReview } from '../hooks/useGoogleMapsPlace';

interface ReviewsSectionProps {
  mapsEnabled: boolean;
  mapsSync: GoogleMapsPlaceSyncState;
}

function StarRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const iconClass = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  const rounded = Math.round(rating);
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((num) => (
        <Star
          key={num}
          className={`${iconClass} ${
            num <= rounded
              ? 'fill-[#E5B54D] text-[#E5B54D]'
              : 'fill-transparent text-[#CFC8B9]'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function AuthorAvatar({ review }: { review: LiveReview }) {
  const initial = review.authorName.trim().charAt(0).toUpperCase() || 'G';

  if (review.authorPhotoUri) {
    return (
      <img
        src={review.authorPhotoUri}
        alt={review.authorName}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="w-10 h-10 rounded-full object-cover border border-[#E4DFD4] bg-[#F2EFE8] shrink-0"
      />
    );
  }

  return (
    <div
      className="w-10 h-10 rounded-full bg-[#EAF3ED] border border-[#1B5E3A]/15 text-[#1B5E3A] font-bold text-sm flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}

export function ReviewsSection({ mapsEnabled, mapsSync }: ReviewsSectionProps) {
  const { data, status, hasLibrary, syncNow } = mapsSync;
  const mapsUrl = data.googleMapsUri ?? STORE_CONFIG.maps.directionsUrl;

  // Use live Google Maps 4–5★ reviews first; fall back to owner-provided real reviews on static builds
  const staticReviews: LiveReview[] = STORE_CONFIG.featuredReviews
    .filter((r) => r.rating >= 4 && r.rating <= 5)
    .map((r, index) => ({
      id: `static-review-${index}-${r.authorName}`,
      authorName: r.authorName,
      authorUri: r.authorUri ?? null,
      authorPhotoUri: null,
      rating: r.rating,
      text: r.text,
      relativeTime: r.relativeTime ?? null,
      publishTimeMs: 0,
    }));

  const isShowingLiveReviews = data.reviews.length > 0;
  const topReviews = isShowingLiveReviews ? data.reviews : staticReviews;

  return (
    <section
      id="reviews"
      aria-label="Customer reviews from Google Maps"
      className="scroll-mt-20 py-20 sm:py-24 bg-[#FAF8F4] border-t border-[#E4DFD4]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Overall Live Rating Summary */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[2px] w-8 bg-[#D96B27]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1B5E3A]">
                Customer Reviews · Live Sync
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141914] leading-tight">
              Latest 4★ &amp; 5★ Reviews from Google Maps
            </h2>
            <p className="mt-3 text-sm sm:text-[16px] text-[#4A4F47] leading-relaxed">
              Automatically updated with the newest 4-star and 5-star reviews from shoppers at{' '}
              {data.displayName ?? STORE_CONFIG.brand.name}.
            </p>
          </div>

          {/* Live Rating Box + Actions */}
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            {data.rating !== null && (
              <div className="flex items-center gap-3.5 px-5 py-3 rounded-2xl bg-white border border-[#E4DFD4] shadow-[0_6px_18px_rgba(20,25,20,0.04)]">
                <span className="text-3xl font-extrabold tracking-tight text-[#141914] leading-none tabular-nums">
                  {data.rating.toFixed(1)}
                </span>
                <div>
                  <StarRow rating={data.rating} size="sm" />
                  <p className="text-xs font-medium text-[#4A4F47] mt-1">
                    {data.userRatingCount !== null
                      ? `${data.userRatingCount} Google ${data.userRatingCount === 1 ? 'review' : 'reviews'}`
                      : 'Google Maps rating'}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              {mapsEnabled && (
                <button
                  type="button"
                  onClick={() => void syncNow()}
                  disabled={status === 'loading' || !hasLibrary}
                  aria-label="Refresh reviews and store details from Google Maps"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#F2EFE8] text-[#141914] border border-[#D4CEC0] text-xs sm:text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer disabled:cursor-wait"
                >
                  <RefreshCw
                    className={`w-4 h-4 text-[#1B5E3A] shrink-0 ${
                      status === 'loading' ? 'animate-spin' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span>{status === 'loading' ? 'Syncing…' : 'Refresh'}</span>
                </button>
              )}

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1B5E3A] hover:text-[#D96B27] underline underline-offset-4 transition-colors px-2 py-2"
              >
                <span>See all on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Live Review Cards */}
        {topReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topReviews.map((review, index) => (
              <ScrollReveal key={review.id} delayMs={Math.min(index * 60, 240)}>
                <article className="h-full flex flex-col bg-white border border-[#E4DFD4] rounded-2xl p-6 shadow-[0_6px_20px_rgba(20,25,20,0.04)] hover:border-[#C9C2B3] transition-colors">
                  {/* Author Attribution Header */}
                  <div className="flex items-center gap-3.5">
                    <AuthorAvatar review={review} />
                    <div className="min-w-0">
                      {review.authorUri ? (
                        <a
                          href={review.authorUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-sm font-bold text-[#141914] hover:text-[#1B5E3A] hover:underline truncate"
                        >
                          {review.authorName}
                        </a>
                      ) : (
                        <p className="text-sm font-bold text-[#141914] truncate">
                          {review.authorName}
                        </p>
                      )}
                      {review.relativeTime && (
                        <p className="text-xs text-[#6B7066] mt-0.5">
                          {review.relativeTime}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="mt-4">
                    <StarRow rating={review.rating} size="sm" />
                  </div>

                  {/* Review Body */}
                  {review.text ? (
                    <p className="mt-3.5 text-[14.5px] text-[#353A33] leading-relaxed flex-1">
                      “{review.text}”
                    </p>
                  ) : (
                    <p className="mt-3.5 text-sm italic text-[#6B7066] flex-1">
                      Rated {review.rating} out of 5 stars on Google Maps.
                    </p>
                  )}

                  {/* Source attribution */}
                  <div className="mt-5 pt-3.5 border-t border-[#ECE7DC] flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B7066]">
                    <span>{isShowingLiveReviews ? 'Google Maps Review' : 'Customer Review'}</span>
                    {isShowingLiveReviews && (
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1B5E3A] hover:underline"
                      >
                        View
                      </a>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#E4DFD4] rounded-2xl p-10 sm:p-12 text-center flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#EAF3ED] flex items-center justify-center">
              {status === 'loading' ? (
                <RefreshCw className="w-5 h-5 text-[#1B5E3A] animate-spin" aria-hidden="true" />
              ) : (
                <MessageSquareQuote className="w-5 h-5 text-[#1B5E3A]" aria-hidden="true" />
              )}
            </div>
            <h3 className="text-lg font-bold text-[#141914]">
              {status === 'loading'
                ? 'Loading latest 4★ & 5★ reviews…'
                : status === 'error'
                  ? mapsSync.errorMessage || 'Unable to load reviews right now'
                  : 'Latest customer reviews coming right up'}
            </h3>
            <p className="text-sm text-[#4A4F47] max-w-md leading-relaxed">
              {mapsEnabled
                ? 'No 4-star or 5-star reviews were returned yet. Tap Try Again to check for new reviews.'
                : 'Verified 4-star and 5-star customer reviews appear right here on this page once live sync is active.'}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              {mapsEnabled && status !== 'loading' && (
                <button
                  type="button"
                  onClick={() => void syncNow()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1B5E3A] hover:bg-[#154A2E] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Try Again</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Quiet Auto-Sync Footnote */}
        {mapsEnabled && status === 'synced' && mapsSync.lastSyncedAt && (
          <p className="mt-7 text-xs text-[#6B7066] text-center sm:text-left">
            Live from Google Maps · Auto-refreshes every 10 minutes while open (last updated{' '}
            {new Date(mapsSync.lastSyncedAt).toLocaleTimeString([], {
              hour: 'numeric',
              minute: '2-digit',
            })}
            ).
          </p>
        )}
      </div>
    </section>
  );
}
