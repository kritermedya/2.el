import { notFound } from 'next/navigation'
import { exampleListings } from '../../example-listings'
import VehicleDetail from '../../VehicleDetail'
import PropertyDetail from '../../PropertyDetail'

export const dynamicParams = false

export function generateStaticParams() {
  return exampleListings.map(item => ({ id: item.id }))
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const item = exampleListings.find(entry => entry.id === id)
  if (!item) notFound()
  if (item.category === 'emlak') return <PropertyDetail item={item}/>
  return <VehicleDetail item={item}/>
}
