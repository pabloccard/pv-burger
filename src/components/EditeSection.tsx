'use client'

import BgCards from './BgCards'
import { useBurgerContext } from './BurgerContext'

export default function EditeSection() {
  const { content: fullContent, mockupSrc } = useBurgerContext()
  const content = fullContent.edite

  return (
    <section className="v2-edite">
      <BgCards section="edite" />
      <div className="v2-edite-content">
        <div className="v2-section-title-block">
          <div className="v2-badge">
            <span className="v2-badge-icon v2-badge-icon--blue">
              <img src="/images/shared/icon-rocket.png" alt="" />
            </span>
            <span className="v2-badge-text">{content.badge}</span>
          </div>
          <h2 className="v2-section-title">
            {content.titleBefore} <br />
            {content.titleFor}{' '}
            <span className="v2-highlight">
              {content.highlight1} <br />
              {content.highlight2}
            </span>
          </h2>
        </div>

        <img
          src={mockupSrc}
          alt="Mockup de edição em Canva e Photoshop"
          className="v2-edite-mockup"
          loading="lazy"
          decoding="async"
        />

        <p className="v2-section-desc">{content.desc}</p>
      </div>
    </section>
  )
}
