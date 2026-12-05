import ProductPage from '@/components/ProductPage'

export const metadata = { title: 'Bike Tag' }

export default function BikeTag() {
  return (
    <ProductPage vehicle="bike" title="VEHICLETAG for Bikes" tagline="A QR sticker for your two-wheeler — so people can reach you when it matters."
      points={[
        ['Contact without your number', 'Scanners message or call you through the VEHICLETAG page.'],
        ['Parking problems solved', 'Blocked or being towed? They can let you know instantly.'],
        ['Reasons to choose from', 'Lights on, no-parking, towing, open parts or anything wrong.'],
        ['Emergency button', 'Scan page includes a one-tap emergency call.'],
        ['One-time payment', 'No subscription. Linked to your vehicle number.'],
      ]} />
  )
}
