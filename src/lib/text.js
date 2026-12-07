// Shorten text for cards and lists without cutting a word in half.
// Prefers to end on a full sentence (no "…" then). Otherwise keeps whole words up to `max` characters, drops trailing
// punctuation that would look odd before the ellipsis (including a full stop, so never "word.…"), and adds "…" only
// when something was removed.
export function cutAtWord(text = '', max = 120) {
  const s = String(text || '').replace(/\s+/g, ' ').trim()
  if (s.length <= max) return s
  const head = s.slice(0, max)
  const stop = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '))
  if (stop > max * 0.55) return head.slice(0, stop + 1)
  // Cut at the last space, unless that would throw away most of the text (one very long word).
  const space = head.lastIndexOf(' ')
  const cut = space > max * 0.6 ? head.slice(0, space) : head
  return cut.replace(/[\s,;:.\-–—(“"‘']+$/, '') + '…'
}
