import Image from 'next/image'
import Link from 'next/link'

export default function Logo({ variant = 'dark', height = 40 }: { variant?: 'dark' | 'light'; height?: number }) {
  return (
    <Link href="/" aria-label="VEHICLETAG home" className="inline-block">
      <Image
        src={variant === 'light' ? '/images/logo-white.png' : '/images/logo.png'}
        alt="VEHICLETAG"
        width={Math.round(height * 5.3)}
        height={height}
        priority
        style={{ height, width: 'auto' }}
      />
    </Link>
  )
}
