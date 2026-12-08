import HeaderNav from './HeaderNav'

// Server wrapper for the client menu. (It used to look up the newest published guide for a "Latest guide" card in the Knowledge Hub menu;
// that card was removed on 2026-12-08, so the menu no longer reads the database.)
export default function Header() {
  return <HeaderNav />
}
