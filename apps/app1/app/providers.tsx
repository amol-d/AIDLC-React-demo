'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { I18nextProvider } from 'react-i18next';
import { container } from '../lib/container';
import { i18n } from '../lib/i18n';
import { setLanguage } from '../lib/store/settings-slice';
import { makeStore, type AppStore } from '../lib/store/store';

export function Providers({ children }: { children: ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  if (storeRef.current === null) {
    storeRef.current = makeStore();
  }

  useEffect(() => {
    // Apply the persisted language after mount (client-only) so the
    // server-rendered HTML (default language) hydrates cleanly.
    const language = container.useCases.getLanguage.execute();
    if (language !== i18n.language) {
      void i18n.changeLanguage(language);
    }
    storeRef.current?.dispatch(setLanguage(language));
  }, []);

  return (
    <Provider store={storeRef.current}>
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    </Provider>
  );
}
