import { describe, expect, it } from 'vitest'
import { getStorageItem, setStorageItem } from '../utils/storage'

describe('storage utils', () => {
  it('returns fallback when key is missing', () => {
    expect(getStorageItem('missing-key', [])).toEqual([])
  })

  it('persists and reads values', () => {
    setStorageItem('test-key', [1, 2, 3])
    expect(getStorageItem('test-key', [])).toEqual([1, 2, 3])
  })
})
