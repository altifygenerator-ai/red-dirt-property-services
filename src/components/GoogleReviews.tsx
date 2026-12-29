import FadeIn from "@/components/FadeIn";
import { siteData } from "@/data/site";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="rd-review-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }, (_, index) => (
        <span key={index} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

export default function GoogleReviews() {
  const reviews = siteData.googleReviews;

  return (
    <section className="rd-reviews-section" aria-label="Red Dirt Google reviews">
      <div className="container">
        <FadeIn className="rd-reviews-head">
          <div>
            <p className="eyebrow">Customer Reviews</p>
            <h2>Local Folks Back The Work.</h2>
          </div>

          <div className="rd-reviews-score" aria-label={`${siteData.reviewStats.ratingValue} out of 5 stars, ${siteData.reviewStats.reviewCount} Google reviews`}>
            <span className="rd-reviews-score-stars" aria-hidden="true">★★★★★</span>
            <strong>{siteData.reviewStats.label}</strong>
            <span>
              {siteData.reviewStats.reviewCount} reviews on Google with a {siteData.reviewStats.ratingValue.toFixed(1)}-star average.
            </span>
            <a className="rd-review-source-link" href={siteData.reviewStats.url} target="_blank" rel="noopener noreferrer">Read reviews on Google ↗</a>
          </div>
        </FadeIn>
      </div>

      <div className="rd-review-marquee" tabIndex={0} role="region" aria-label="Customer reviews">
        <div className="rd-review-track">
          {reviews.map((review) => (
            <article className="rd-review-card" key={review.name}>
              <div className="rd-review-card-top">
                <Stars rating={review.rating} />
                <span>{review.source}</span>
              </div>
              {review.text ? <p>“{review.text}”</p> : <p className="rd-review-rating-only">Rated {review.rating} stars on Google.</p>}
              <footer>
                <strong>{review.name}</strong>
                <span>Google review</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
