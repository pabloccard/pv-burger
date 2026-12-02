import type { Metadata } from 'next'
import { Urbanist } from 'next/font/google'
import { BurgerProvider } from './BurgerContext'
import HeroSection from './HeroSection'
import EditeSection from './EditeSection'
import FaixaSection from './FaixaSection'
import FacilEdicaoSection from './FacilEdicaoSection'
import SuporteSection from './SuporteSection'
import FeedbacksSection from './FeedbacksSection'
import NovaOfertaSection from './NovaOfertaSection'
import AutoralSection from './AutoralSection'
import FaqSection from './FaqSection'
import { BURGER_CONFIG, getBurgerContent } from '@/data/burgerContent'
import '@/styles/vendas.css'

const urbanist = Urbanist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-urbanist',
})

export function buildBurgerMetadata(lang: 'pt' | 'es'): Metadata {
  const isEs = lang === 'es'
  const content = getBurgerContent(lang)
  const ogImage = isEs ? BURGER_CONFIG.ogImages.es : BURGER_CONFIG.ogImages.pt

  return {
    title: content.metadata.title,
    description: content.metadata.description,
    openGraph: {
      title: content.metadata.title,
      description: content.metadata.description,
      siteName: 'Pack Hamburgueria',
      locale: isEs ? 'es_ES' : 'pt_BR',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 980,
          height: 745,
          alt: content.metadata.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metadata.title,
      description: content.metadata.description,
      images: [ogImage],
    },
  }
}

export default function BurgerSalesPage({ lang = 'pt' }: { lang?: 'pt' | 'es' }) {
  const isEs = lang === 'es'
  const content = getBurgerContent(lang)

  return (
    <BurgerProvider lang={lang}>
      <main
        className={`vendas-page ${isEs ? 'vendas-page--es' : ''} ${urbanist.className} ${urbanist.variable}`}
      >
        <div className="vendas-container">
          {/* 1. HERO (com carrossel de artes integrado) */}
          <HeroSection />

          {/* 2. EDITE ONDE QUISER (Canva e Photoshop) */}
          <EditeSection />

          {/* FAIXA: FÁCIL EDIÇÃO */}
          <FaixaSection text={content.faixaEdicao} variant="light" />

          {/* 3. FÁCIL EDIÇÃO */}
          <FacilEdicaoSection />

          {/* 4. SUPORTE WHATSAPP */}
          <SuporteSection />

          {/* FAIXA: FEEDBACKS */}
          <FaixaSection text={content.faixaFeedbacks} variant="light" />

          {/* 5. FEEDBACKS */}
          <FeedbacksSection />

          {/* 6. NOVA OFERTA */}
          <NovaOfertaSection />

          {/* FAIXA: CRIAÇÃO 100% AUTORAL */}
          <FaixaSection text={content.faixaAutoral} variant="dark" />

          {/* 7. 100% AUTORAL */}
          <AutoralSection />

          {/* 8. FAQ (Perguntas Frequentes) */}
          <FaqSection />
        </div>
      </main>
    </BurgerProvider>
  )
}
