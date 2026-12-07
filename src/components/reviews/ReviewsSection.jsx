import { REVIEWS } from "@/data/community";
import { SectionHeader } from "@/components/common/SectionHeader";

function getInitials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function ReviewsSection() {
  return (
    <section className="section section-reviews" id="reviews">
      <div className="container">
        <SectionHeader
          eyebrow="Trusted by Buyers &amp; Farmers"
          title="What Our Trade Partners Say"
          description="Verified feedback from flour mills, exporters, FPO coordinators, and commercial farmers trading through our desk."
          centered
        />

        <div className="reviews-grid">
          {REVIEWS.map((review, index) => (
            <article className={`review-card accent-${index % 4}`} key={review.id}>
              <div className="review-top">
                <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                  {"★".repeat(review.rating)}
                </div>
                <span className="review-badge">{review.tradeType}</span>
              </div>

              <blockquote className="review-quote">“{review.quote}”</blockquote>

              <div className="review-author">
                <span className="review-avatar" aria-hidden="true">
                  {getInitials(review.name)}
                </span>
                <div>
                  <strong>{review.name}</strong>
                  <span>
                    {review.role} &bull; {review.location}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
