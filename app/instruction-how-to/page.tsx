import PageLayout from '@/components/PageLayout'
import Guide from './Guide'

export const metadata = { title: 'User guide — how to buy, activate and use VEHICLETAG', description: 'Step-by-step guide: buy your tag, how activation works, install the sticker, and what people see when they scan it.' }

export default function Page() {
  return (
    <PageLayout title="How to use VEHICLETAG" description="Buy, install and use your tag — plus what the person scanning sees.">
      <Guide />
    </PageLayout>
  )
}
