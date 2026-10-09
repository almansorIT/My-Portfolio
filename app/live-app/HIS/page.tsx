import HisPage from '@/components/LiveApp/HisPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'HIS — Hospital Information System · Almansoor Mukhawi',
  description:
    'About HIS, the bilingual hospital information system designed and built by Almansoor Mukhawi — and how hospital administrators and IT staff can reach me for support.',
  openGraph: {
    title: 'HIS — Hospital Information System',
    description:
      'About HIS and how hospital administrators and IT staff can reach its developer for support.',
    type: 'website',
  },
}

// The HIS app can link here with ?lang=ar so Arabic users land on the Arabic version
export default async function Page(props: PageProps<'/live-app/HIS'>) {
  const { lang } = await props.searchParams
  return <HisPage initialLang={lang === 'ar' ? 'ar' : 'en'} />
}
