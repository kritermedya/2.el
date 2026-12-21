import { notFound } from 'next/navigation'
import { exampleListings } from '../../example-listings'
import { ListingDetail } from '../../DemoModules'
import VehicleDetail from '../../VehicleDetail'

export const dynamicParams = false

export function generateStaticParams() {
  return exampleListings.map(item => ({ id: item.id }))
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const item = exampleListings.find(entry => entry.id === id)
  if (!item) notFound()
  if (id === 'oto-1') return <VehicleDetail/>
  return <main className="demo-detail-page"><ListingDetail item={item}/></main>
}
