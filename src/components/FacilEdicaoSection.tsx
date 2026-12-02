'use client'

import { useBurgerContext } from './BurgerContext'
import SectionBadge from './SectionBadge'

export default function FacilEdicaoSection() {
  const { content: fullContent, facilEdicaoScreenshot } = useBurgerContext()
  const content = fullContent.facilEdicao

  return (
    <section className="v2-facil-edicao">
      <div className="v2-facil-edicao-content">
        <div className="v2-section-title-block">
          <SectionBadge text={content.badge} />
          <h2 className="v2-section-title">
            {content.titleBefore} <br />
            <span className="v2-highlight">
              {content.highlight1} <br />
              {content.highlight2}
            </span>
          </h2>
        </div>

        <div className="v2-facil-edicao-img-wrapper">
          <img
            src={facilEdicaoScreenshot}
            alt="Screenshot de edição no Canva com camadas organizadas"
            loading="lazy"
            decoding="async"
          />
        </div>

        <p className="v2-section-desc">{content.desc}</p>
      </div>
    </section>
  )
}
