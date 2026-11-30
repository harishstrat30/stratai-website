import { supabase } from '@/lib/supabase'
import HeaderNav from './HeaderNav'

// Server wrapper: looks up the newest published guide for the Resources menu card, then renders the client menu.
async function getLatestGuide() {
  try {
    const { data } = await supabase
      .from('resources')
      .select('title,slug')
      .eq('resource_type', 'guide')
      .eq('status', 'published')
      .order('published_at', { ascending: false, nullsFirst: false })
      .limit(1)
    return data?.[0] ? { title: data[0].title, href: `/knowledge-hub/${data[0].slug}/` } : null
  } catch {
    return null
  }
}

export default async function Header() {
  const latestGuide = await getLatestGuide()
  return <HeaderNav latestGuide={latestGuide} />
}
