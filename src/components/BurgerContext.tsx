'use client'

import React, { createContext, useContext } from 'react'
import {
  BURGER_CONFIG,
  BURGER_I18N,
  SECTION_COVER_IDS,
  getBurgerContent,
  type BurgerContent,
  type SectionBgName,
} from '@/data/burgerContent'

interface BurgerContextValue {
  lang: 'pt' | 'es'
  artesFolder: string
  mockupSrc: string
  facilEdicaoScreenshot: string
  suporteBanner: string
  autoralBg: string
  carrosselArtes: string[]
  sectionBgCards: Record<SectionBgName, string[]>
  feedbackCards: string[]
  content: BurgerContent
}

const defaultContent = BURGER_I18N.pt

const BurgerContext = createContext<BurgerContextValue>({
  lang: 'pt',
  artesFolder: '/images/pt/artes',
  mockupSrc: '/images/pt/mockup.webp',
  facilEdicaoScreenshot: '/images/pt/facil-edicao-screenshot.webp',
  suporteBanner: '/images/shared/suporte-banner-pt.webp',
  autoralBg: '/images/shared/autoral-bg.webp',
  carrosselArtes: [],
  sectionBgCards: {
    hero: [],
    edite: [],
    ofertas: [],
    suporte: [],
    faq: [],
  },
  feedbackCards: [],
  content: defaultContent,
})

export function BurgerProvider({
  children,
  lang = 'pt',
}: {
  children: React.ReactNode
  lang?: 'pt' | 'es'
}) {
  const isEs = lang === 'es'
  const baseFolder = isEs ? '/images/es' : '/images/pt'
  const artesFolder = `${baseFolder}/artes`
  const content = getBurgerContent(lang)

  const carrosselArtes = Array.from(
    { length: BURGER_CONFIG.artesCount },
    (_, i) => `${artesFolder}/${i + 1}.webp`
  )

  const sectionBgCards: Record<SectionBgName, string[]> = Object.fromEntries(
    Object.entries(SECTION_COVER_IDS).map(([section, ids]) => [
      section,
      ids.map((id) => `${artesFolder}/${id}.webp`),
    ])
  ) as Record<SectionBgName, string[]>

  const feedbackCount = isEs
    ? BURGER_CONFIG.esFeedbackCount
    : BURGER_CONFIG.ptFeedbackCount
  const feedbackCards = Array.from(
    { length: feedbackCount },
    (_, i) => `${baseFolder}/feedbacks/feedback-${i + 1}.webp`
  )

  return (
    <BurgerContext.Provider
      value={{
        lang,
        artesFolder,
        mockupSrc: `${baseFolder}/mockup.webp`,
        facilEdicaoScreenshot: `${baseFolder}/facil-edicao-screenshot.webp`,
        suporteBanner: isEs
          ? '/images/shared/suporte-banner-es.webp'
          : '/images/shared/suporte-banner-pt.webp',
        autoralBg: '/images/shared/autoral-bg.webp',
        carrosselArtes,
        sectionBgCards,
        feedbackCards,
        content,
      }}
    >
      {children}
    </BurgerContext.Provider>
  )
}

export function useBurgerContext() {
  return useContext(BurgerContext)
}
