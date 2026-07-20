'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { logout } from '../../lib/store/auth-slice';
import { useGetCurrentUserQuery } from '../../lib/store/api';
import { useAppDispatch } from '../../lib/store/hooks';

export default function HomePage() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { data: user, isLoading, isError } = useGetCurrentUserQuery();

  const onLogout = async () => {
    await dispatch(logout());
    router.push('/login');
  };

  if (isLoading) {
    return <p className="card">{t('common.loading')}</p>;
  }

  if (isError || !user) {
    return (
      <section className="card">
        <p className="error" role="alert">
          {t('login.error')}
        </p>
        <Link href="/login">{t('login.title')}</Link>
      </section>
    );
  }

  return (
    <section className="card" aria-labelledby="home-title">
      <h1 id="home-title">{t('home.title')}</h1>
      <div className="profile">
        {user.image ? (
          <Image
            src={user.image}
            alt={user.username}
            width={72}
            height={72}
            className="avatar"
            unoptimized
          />
        ) : null}
        <div>
          <p className="profile__name" data-testid="home-welcome">
            {t('home.welcome', {
              name:
                `${user.firstName} ${user.lastName}`.trim() || user.username,
            })}
          </p>
          <p className="profile__email">
            {t('home.email')}: {user.email}
          </p>
        </div>
      </div>
      <nav className="actions">
        <Link href="/settings">{t('settings.title')}</Link>
        <button type="button" onClick={onLogout} data-testid="home-logout">
          {t('home.logout')}
        </button>
      </nav>
    </section>
  );
}
