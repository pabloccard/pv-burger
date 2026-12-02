'use client'

import BgCards from './BgCards'
import { useBurgerContext } from './BurgerContext'

export default function NovaOfertaSection() {
  const { content: fullContent } = useBurgerContext()
  const content = fullContent.oferta

  const selos = [
    {
      key: 'security',
      className: 'v2-nova-selo-icon--security',
      icon: '/images/shared/selo-security.png',
      text: content.selos.segura,
    },
    {
      key: 'guaranteed',
      className: 'v2-nova-selo-icon--guaranteed',
      icon: '/images/shared/selo-guaranteed.png',
      text: content.selos.garantia,
    },
    {
      key: 'lock',
      className: 'v2-nova-selo-icon--lock',
      icon: '/images/shared/selo-lock.png',
      text: content.selos.privacidade,
    },
  ]

  return (
    <section className="v2-nova-oferta">
      <BgCards section="ofertas" />

      <div className="v2-nova-oferta-content">
        <div className="v2-section-title-block">
          <div className="v2-badge">
            <span className="v2-badge-icon v2-badge-icon--green">
              <img src="/images/shared/icon-rocket.png" alt="" />
            </span>
            <span className="v2-badge-text">{content.badge}</span>
          </div>
          <h2 className="v2-section-title">
            {content.titleBefore} <br />
            {content.titleMid} <br />
            <span className="v2-highlight">{content.highlight}</span>
          </h2>
        </div>

        <div className="v2-nova-oferta-benefits">
          {content.benefits.map((text, i) => (
            <div key={i} className="v2-nova-oferta-benefit">
              <span className="v2-nova-oferta-benefit-icon">
                <img src="/images/shared/icon-check-green.png" alt="" />
              </span>
              <p className="v2-nova-oferta-benefit-text">{text}</p>
            </div>
          ))}
        </div>

        <div className="v2-nova-oferta-price">
          <p
            className="v2-nova-oferta-price-old"
            dangerouslySetInnerHTML={{ __html: content.priceOld }}
          />
          <p className="v2-nova-oferta-price-current">{content.priceCurrent}</p>
          <p className="v2-nova-oferta-price-unique">{content.priceUnique}</p>
        </div>

        <a
          href={content.checkoutUrl}
          className="v2-nova-oferta-cta"
          target="_blank"
          rel="noopener noreferrer"
        >
          {content.ctaText}
        </a>

        <div className="v2-nova-selos">
          {selos.map((selo) => (
            <div key={selo.key} className="v2-nova-selo">
              <span className={`v2-nova-selo-icon ${selo.className}`}>
                <img src={selo.icon} alt="" loading="lazy" />
              </span>
              <p className="v2-nova-selo-text">
                {selo.text.split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
