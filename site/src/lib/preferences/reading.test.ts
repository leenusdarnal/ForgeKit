import { describe, expect, it } from 'vitest';
import {
  DEFAULT_READING_PREFERENCES,
  getReadingCssProperties,
  parseReadingPreferences,
  resolveTheme
} from './reading';

describe('reading preferences', () => {
  it('returns comfortable defaults for a new reader', () => {
    expect(parseReadingPreferences(null)).toEqual(DEFAULT_READING_PREFERENCES);
  });

  it('restores supported settings without trusting unknown persisted values', () => {
    expect(
      parseReadingPreferences(
        JSON.stringify({
          theme: 'dark',
          contentWidth: 'wide',
          fontSize: 20,
          lineHeight: 1.9,
          injected: '<script>'
        })
      )
    ).toEqual({
      theme: 'dark',
      contentWidth: 'wide',
      fontSize: 20,
      lineHeight: 1.9
    });
  });

  it('falls back safely for malformed JSON and unsupported values', () => {
    expect(parseReadingPreferences('{')).toEqual(DEFAULT_READING_PREFERENCES);
    expect(
      parseReadingPreferences(
        JSON.stringify({ theme: 'neon', contentWidth: 'infinite', fontSize: 999, lineHeight: 0 })
      )
    ).toEqual(DEFAULT_READING_PREFERENCES);
  });

  it('maps reading controls to CSS values', () => {
    expect(
      getReadingCssProperties({
        theme: 'light',
        contentWidth: 'compact',
        fontSize: 18,
        lineHeight: 1.5
      })
    ).toEqual({ fontSize: '18px', lineHeight: '1.5', contentWidth: '62ch' });
  });

  it('resolves system theme while preserving explicit reader choices', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });
});
