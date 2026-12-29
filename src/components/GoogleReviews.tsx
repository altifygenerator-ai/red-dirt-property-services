"use client";

import { useRef } from "react";
import FadeIn from "@/components/FadeIn";
import { siteData } from "@/data/site";

type CustomerReview = { name: string; source: string; text: string; rating?: number };

function Stars({ rating }: { rating: number }) {
  return (
    <span className="rd-review-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }, (_, index) => (
        <span key={index} aria-hidden="true">★</span>
      ))}
    </span>
  );
}

export default function GoogleReviews() {
  const strip = useRef<HTMLDivElement>(null);
  const reviews: CustomerReview[] = siteData.googleReviews.flatMap((review, index) => {
    const facebook = siteData.facebookReviews[index];
    return facebook ? [review, facebook] : [review];
  });

  function scrollReviews(direction: -1 | 1) {
    const region = strip.current;
    const card = region?.querySelector<HTMLElement>(".rd-review-card");
    if (!region || !card) return;
    const distance = card.getBoundingClientRect().width + 16;
    region.scrollBy({
      left: distance * direction,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className="rd-reviews-section" aria-label="Red Dirt Google and Facebook customer reviews">
      <div className="container">
        <FadeIn className="rd-reviews-head">
          <div>
            <p className="eyebrow">Customer Reviews</p>
            <h2>Local Folks Back The Work.</h2>
          </div>
          <div className="rd-reviews-score">
            <span className="rd-reviews-score-stars" aria-hidden="true">★★★★★</span>
            <strong>{siteData.reviewStats.ratingValue.toFixed(1)} out of 5 on Google</strong>
            <span>{siteData.reviewStats.reviewCount} Google reviews</span>
            <a className="rd-review-source-link" href={siteData.reviewStats.url} target="_blank" rel="noopener noreferrer">Read reviews on Google ↗</a>
            <div className="rd-facebook-summary">
              <strong>{siteData.facebookReviews.length} Facebook recommendations</strong>
            </div>
          </div>
        </FadeIn>
        <div className="rd-review-controls">
          <span>Browse all {reviews.length} reviews</span>
          <div>
            <button type="button" onClick={() => scrollReviews(-1)} aria-label="Previous customer review">‹</button>
            <button type="button" onClick={() => scrollReviews(1)} aria-label="Next customer review">›</button>
          </div>
        </div>
      </div>
      <div ref={strip} className="rd-review-marquee" tabIndex={0} role="region" aria-label="Customer reviews">
        <div className="rd-review-track">
          {reviews.map((review) => (
            <article className="rd-review-card" key={`${review.source}:${review.name}`}>
              <div className="rd-review-card-top">
                {typeof review.rating === "number" ? <Stars rating={review.rating} /> :
                  <span className="rd-review-recommended">✓ Recommended</span>}
                <span>{review.source}</span>
              </div>
              {review.text ? <p>“{review.text}”</p> : <p className="rd-review-rating-only">Rated {review.rating} stars on Google.</p>}
              <footer>
                <strong>{review.name}</strong>
                <span>{review.source}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
