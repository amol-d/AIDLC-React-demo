'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { supportedLanguages, type SupportedLanguage } from '@aidlc/shared';
import { VersionLabel } from '../../components/version-label';
import { container } from '../../lib/container';
import { logout } from '../../lib/store/auth-slice';
import { setLanguage } from '../../lib/store/settings-slice';
import { useAppDispatch, useAppSelector } from '../../lib/store/hooks';

export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const language = useAppSelector((state) => state.settings.language);

  const onSelectLanguage = (next: SupportedLanguage) => {
    void i18n.changeLanguage(next);
    dispatch(setLanguage(next));
    container.useCases.setLanguage.execute(next);
  };

  const onLogout = async () => {
    await dispatch(logout());
    router.push('/login');
  };

  return (
    <section className="card" aria-labelledby="settings-title">
      <h1 id="settings-title">{t('settings.title')}</h1>

      <fieldset className="field">
        <legend>{t('settings.language')}</legend>
        {supportedLanguages.map((lng) => (
          <label key={lng} className="radio">
            <input
              type="radio"
              name="language"
              value={lng}
              checked={language === lng}
              onChange={() => onSelectLanguage(lng)}
              data-testid={`language-${lng}`}
            />
            <span>
              {lng === 'en' ? t('settings.english') : t('settings.hindi')}
            </span>
          </label>
        ))}
      </fieldset>

      <p className="version">
        {t('settings.version')}: <VersionLabel bold />
      </p>

      <nav className="actions">
        <Link href="/home">{t('home.title')}</Link>
        <button type="button" onClick={onLogout} data-testid="settings-logout">
          {t('settings.logout')}
        </button>
      </nav>
    </section>
  );
}
