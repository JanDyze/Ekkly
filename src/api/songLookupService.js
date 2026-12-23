import { auth } from './firebase'
import { churchHeaders } from './church'

// Talks to /api/song-lookup, which asks Claude to search the web for a song's
// details. Like /api/notify and /api/email it only exists on Vercel, so this
// cannot be exercised from `npm run dev`.

/**
 * Identifies a song's structure — which lines make up which section, which
 * sections repeat an earlier one, which lines are ad-libs — and recapitalises
 * the lines whose words address God, the way a worship sheet should read.
 *
 * `lines` are the sung lines alone, numbered by their position in the array.
 * The structure comes back as line numbers and labels, never text, so applying
 * it is the app's job (see applyStructure in utils/songUtils.js). `recased`
 * does carry text — a line number against that line rewritten — but only for
 * lines the server has already checked to be the same words in a different
 * case, so a line that came back reworded is not in it at all.
 *
 * @returns {{ sections: Array, adlibLines: number[], recased: Record<string, string>,
 *   recasedRefused: number, covered: number, total: number }}
 */
export const analyseStructure = async (lines) => {
  const token = await auth.currentUser?.getIdToken()
  if (!token) throw new Error('Sign in required')

  const response = await fetch('/api/lyrics-structure', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...churchHeaders() },
    body: JSON.stringify({ lines }),
  })

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.error || `Analysis failed (HTTP ${response.status})`)
  }

  return response.json()
}
