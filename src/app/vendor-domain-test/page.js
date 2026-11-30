import { withSocial } from '@/lib/seo'
import VendorTest from './VendorTest'

export const metadata = withSocial({
  title: { absolute: 'Score Your AI Vendors: 5-Layer Domain Test for Manufacturing | StratAI™' },
  description: 'Free scorecard for manufacturing leaders. Rate up to three AI vendors on five layers of domain knowledge and get a ranked verdict, your biggest domain risk and follow-up questions for your next meeting.',
  keywords: ['ai vendor selection manufacturing', 'ai vendor evaluation', '5-layer domain test', 'ai vendor scorecard', 'domain expertise ai vendor'],
}, '/vendor-domain-test/')

export default function VendorDomainTestPage() {
  return <VendorTest />
}
