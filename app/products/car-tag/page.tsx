import ProductPage from '@/components/ProductPage'

export const metadata = { title: 'Car Tag' }

export default function CarTag() {
  return (
    <ProductPage vehicle="car" title="VEHICLETAG for Cars" tagline="Let people reach you about parking, lights or emergencies — without your number on the dashboard."
      points={[
        ['Contact without your number', 'Scanners message or call you through the VEHICLETAG page.'],
        ['Wrong-parking friendly', 'Blocked in? They scan, pick “no parking zone” and you are alerted.'],
        ['Lights, windows, towing', 'Quick reasons to choose from, so you know what is wrong.'],
        ['Emergency button', 'Scan page includes a one-tap emergency call.'],
        ['One-time payment', 'No subscription. Linked to your vehicle number.'],
      ]} />
  )
}
