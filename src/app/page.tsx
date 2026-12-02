import BurgerSalesPage, { buildBurgerMetadata } from '@/components/BurgerSalesPage'

export const metadata = buildBurgerMetadata('pt')

export default function HomePage() {
  return <BurgerSalesPage lang="pt" />
}
