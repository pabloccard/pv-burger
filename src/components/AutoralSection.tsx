'use client'

import { useBurgerContext } from './BurgerContext'

export default function AutoralSection() {
  const { content: fullContent, autoralBg } = useBurgerContext()
  const content = fullContent.autoral

  return (
    <section className="v2-autoral">
      <div className="v2-autoral-bg">
        <img src={autoralBg} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="v2-autoral-shadow" />
      <div className="v2-autoral-shadow2" />

      <div className="v2-autoral-content">
        <div className="v2-section-title-block">
          <div className="v2-badge">
            <span className="v2-badge-icon v2-badge-icon--blue">
              <img src="/images/shared/icon-rocket.png" alt="" />
            </span>
            <span className="v2-badge-text">{content.badge}</span>
          </div>
          <h2 className="v2-section-title">
            {content.titleBefore} <br />
            {content.titleBy} <br />
            <span className="v2-highlight">{content.highlight}</span>
          </h2>
        </div>

        <p className="v2-autoral-desc">
          <span className="white">{content.intro}</span>
          <span className="white-bold">{content.name}</span>
          {content.desc}
        </p>
      </div>
    </section>
  )
}
