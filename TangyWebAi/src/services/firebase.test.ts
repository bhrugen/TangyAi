import { describe, expect, it } from 'vitest'
import { getSafeErrorMessage } from './firebase'

describe('getSafeErrorMessage', () => {
  it('returns a setup message without exposing configuration details', () => {
    expect(getSafeErrorMessage(new Error('Firebase is not configured. Missing environment values: apiKey'), 'Fallback')).toBe(
      'Firebase is not configured. Add the required values to your environment file and restart the dev server.',
    )
  })

  it('returns an actionable permission message', () => {
    expect(getSafeErrorMessage({ code: 'permission-denied' }, 'Fallback')).toBe(
      'Firebase denied this request. Publish the Firestore rules from this project, then refresh the page.',
    )
  })

  it('returns an actionable index message', () => {
    expect(getSafeErrorMessage({ code: 'failed-precondition' }, 'Fallback')).toBe(
      'Firestore needs an index for this query. Open the index link in the browser console error to create it.',
    )
  })

  it('uses the supplied fallback for unknown errors', () => {
    expect(getSafeErrorMessage(new Error('Network unavailable'), 'Try again later')).toBe('Try again later')
  })
})