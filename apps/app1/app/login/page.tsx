'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { VersionLabel } from '../../components/version-label';
import { setUser } from '../../lib/store/auth-slice';
import { useLoginMutation } from '../../lib/store/api';
import { useAppDispatch } from '../../lib/store/hooks';

const schema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});
type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading, error }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { username: 'emilys', password: 'emilyspass' },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const user = await login(values).unwrap();
      dispatch(setUser(user));
      router.push('/home');
    } catch {
      // Failure is surfaced via the `error` returned by the mutation hook.
    }
  });

  return (
    <section className="card" aria-labelledby="login-title">
      <h1 id="login-title">{t('login.title')}</h1>
      <form onSubmit={onSubmit} noValidate>
        <label className="field">
          <span>{t('login.username')}</span>
          <input
            type="text"
            autoComplete="username"
            {...register('username')}
            aria-invalid={errors.username ? 'true' : 'false'}
          />
        </label>
        <label className="field">
          <span>{t('login.password')}</span>
          <input
            type="password"
            autoComplete="current-password"
            {...register('password')}
            aria-invalid={errors.password ? 'true' : 'false'}
          />
        </label>

        {error ? (
          <p className="error" role="alert" data-testid="login-error">
            {t('login.error')}
          </p>
        ) : null}

        <button type="submit" disabled={isLoading} data-testid="login-submit">
          {isLoading ? t('common.loading') : t('login.submit')}
        </button>
      </form>
      <p className="hint">{t('login.hint')}</p>
      <p className="version">
        <VersionLabel />
      </p>
    </section>
  );
}
