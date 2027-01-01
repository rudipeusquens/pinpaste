import { expect, it } from 'vitest'
import { ARCHIVE_DB } from '@/lib/voice/archive'
import { KEY_DB } from '@/lib/voice/key'

it('keeps the database names from before the extension was called Pinpaste', () => {
  // Under another name, the saved API key and the archived dictations would be lost.
  expect(KEY_DB.name).toBe('webdev-browser-extension')
  expect(ARCHIVE_DB.name).toBe('webdev-browser-extension-archive')
})
