'use client'

import type { SectionBgName } from '@/data/burgerContent'
import { useBurgerContext } from './BurgerContext'

export default function BgCards({ section }: { section: SectionBgName }) {
  const { sectionBgCards } = useBurgerContext()
  const cardList = sectionBgCards[section] || []

  return (
    <div className="v2-bg-wrapper">
      <div className="v2-bg-cards-container">
        <div className="v2-bg-cards-rotated">
          <div className="v2-bg-cards-grid">
            {cardList.map((src, i) => (
              <div key={i} className={`v2-bg-card v2-bg-card-${i + 1}`}>
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="v2-bg-shadow v2-bg-shadow-1" />
      <div className="v2-bg-shadow v2-bg-shadow-2" />
    </div>
  )
}
