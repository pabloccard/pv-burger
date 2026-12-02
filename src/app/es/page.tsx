import BurgerSalesPage, { buildBurgerMetadata } from '@/components/BurgerSalesPage'

export const metadata = buildBurgerMetadata('es')

export default function EsHomePage() {
  return <BurgerSalesPage lang="es" />
}
