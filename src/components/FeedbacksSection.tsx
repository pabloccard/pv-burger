'use client'

import { useBurgerContext } from './BurgerContext'

export default function FeedbacksSection() {
  const { content: fullContent, feedbackCards } = useBurgerContext()
  const content = fullContent.feedbacks
  const duplicated = [...feedbackCards, ...feedbackCards]

  return (
    <section className="v2-feedbacks">
      <div className="v2-feedbacks-content">
        <div className="v2-section-title-block">
          <div className="v2-badge">
            <span className="v2-badge-icon v2-badge-icon--blue">
              <img src="/images/shared/icon-rocket.png" alt="" />
            </span>
            <span className="v2-badge-text">{content.badge}</span>
          </div>
          <h2 className="v2-section-title">{content.title}</h2>
        </div>

        <div className="v2-feedback-carousel-container">
          <div className="v2-feedback-carousel-track">
            {duplicated.map((src, i) => (
              <div key={i} className="v2-feedback-card">
                <img
                  src={src}
                  alt={`Feedback de cliente ${(i % feedbackCards.length) + 1}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>

        <p className="v2-section-desc">{content.desc}</p>
      </div>
    </section>
  )
}
