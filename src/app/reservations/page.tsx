import ReservationsClientPage from '@/components/ReservationsClientPage'

export default function ReservationsPage({
  searchParams,
}: {
  searchParams?: { location?: string }
}) {
  return <ReservationsClientPage initialLocation={searchParams?.location} />
}
