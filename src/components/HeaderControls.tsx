import { useLocale } from '../hooks/useLocale';
import { useTheme } from '../hooks/useTheme';
import { LOCALES } from '../i18n/translations';
import type { Locale, ThemePreference } from '../types';
import { Icon, type IconName } from './Icon';

const THEME_ICONS: Record<ThemePreference, IconName> = { light: 'sun', dark: 'moon', system: 'monitor' };
const THEMES: readonly ThemePreference[] = ['light', 'dark', 'system'];

/** Theme and language switchers, always visible in the header. */
export function HeaderControls() {
  const { preference, setPreference } = useTheme();
  const { locale, setLocale, t } = useLocale();

  return (
    <div className="header-controls">
      <div className="control-group" role="group" aria-label={t('theme.group')}>
        {THEMES.map((theme) => (
          <button
            key={theme}
            type="button"
            aria-pressed={preference === theme}
            aria-label={t(`theme.${theme}`)}
            title={t(`theme.${theme}`)}
            onClick={() => setPreference(theme)}
          >
            <Icon name={THEME_ICONS[theme]} size={16} />
          </button>
        ))}
      </div>
      <div className="control-group" role="group" aria-label={t('language.group')}>
        {LOCALES.map((code: Locale) => (
          <button
            key={code}
            type="button"
            aria-pressed={locale === code}
            lang={code}
            title={t(`language.${code}`)}
            onClick={() => setLocale(code)}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
