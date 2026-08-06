import { ArrowUpRight, Star } from "lucide-react";
import { googleReviews } from "@/content/reviews";

export function GoogleReviewsBanner() {
  return (
    <section className="google-review-section" aria-labelledby="google-reviews-title">
      <div className="container">
        <a
          className="google-review-card"
          href={googleReviews.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Přečíst ${googleReviews.count} recenzí Blejskárny na Googlu`}
        >
          <span className="google-review-brand" aria-hidden="true">G</span>
          <div className="google-review-rating">
            <strong>{googleReviews.rating}</strong>
            <span>z 5</span>
          </div>
          <div className="google-review-content">
            <span className="google-stars" aria-label="5 hvězdiček">
              {Array.from({ length: 5 }, (_, index) => <Star key={index} />)}
            </span>
            <h2 id="google-reviews-title">Nově otevřeno. Už teď plné hodnocení.</h2>
            <p>{googleReviews.count} recenzí na Googlu od našich prvních zákazníků.</p>
          </div>
          <span className="google-review-link">Přečíst recenze <ArrowUpRight /></span>
        </a>
      </div>
    </section>
  );
}
