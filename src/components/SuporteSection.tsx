'use client'

import BgCards from './BgCards'
import { useBurgerContext } from './BurgerContext'
import SectionBadge from './SectionBadge'

export default function SuporteSection() {
  const { content: fullContent, suporteBanner } = useBurgerContext()
  const content = fullContent.suporte

  return (
    <section className="v2-suporte">
      <BgCards section="suporte" />

      <div className="v2-suporte-content">
        <div className="v2-section-title-block">
          <SectionBadge text={content.badge} />
          <h2 className="v2-section-title">{content.title}</h2>
        </div>

        <div className="v2-suporte-banner-wrapper">
          <img
            src={suporteBanner}
            alt="Suporte pelo WhatsApp"
            className="v2-suporte-banner"
            loading="lazy"
            decoding="async"
          />
        </div>

        <p className="v2-section-desc">{content.desc}</p>
      </div>
    </section>
  )
}
