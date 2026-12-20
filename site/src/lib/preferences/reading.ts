export type ThemePreference = 'system' | 'light' | 'dark';
export type ContentWidth = 'compact' | 'comfortable' | 'wide';
export type ReadingFontSize = 14 | 16 | 18 | 20;
export type ReadingLineHeight = 1.5 | 1.7 | 1.9;

export interface ReadingPreferences {
  theme: ThemePreference;
  contentWidth: ContentWidth;
  fontSize: ReadingFontSize;
  lineHeight: ReadingLineHeight;
}

export const DEFAULT_READING_PREFERENCES: ReadingPreferences = {
  theme: 'system',
  contentWidth: 'comfortable',
  fontSize: 16,
  lineHeight: 1.7
};

const widthValues: Record<ContentWidth, string> = {
  compact: '62ch',
  comfortable: '70ch',
  wide: '82ch'
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseReadingPreferences(raw: string | null): ReadingPreferences {
  if (!raw) return { ...DEFAULT_READING_PREFERENCES };

  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value)) return { ...DEFAULT_READING_PREFERENCES };

    return {
      theme: value.theme === 'light' || value.theme === 'dark' ? value.theme : 'system',
      contentWidth:
        value.contentWidth === 'compact' || value.contentWidth === 'wide'
          ? value.contentWidth
          : 'comfortable',
      fontSize:
        value.fontSize === 14 || value.fontSize === 18 || value.fontSize === 20
          ? value.fontSize
          : 16,
      lineHeight:
        value.lineHeight === 1.5 || value.lineHeight === 1.9 ? value.lineHeight : 1.7
    };
  } catch {
    return { ...DEFAULT_READING_PREFERENCES };
  }
}

export function getReadingCssProperties(preferences: ReadingPreferences): {
  fontSize: string;
  lineHeight: string;
  contentWidth: string;
} {
  return {
    fontSize: preferences.fontSize + 'px',
    lineHeight: String(preferences.lineHeight),
    contentWidth: widthValues[preferences.contentWidth]
  };
}

export function resolveTheme(
  preference: ThemePreference,
  systemPrefersDark: boolean
): 'light' | 'dark' {
  if (preference === 'system') return systemPrefersDark ? 'dark' : 'light';
  return preference;
}
