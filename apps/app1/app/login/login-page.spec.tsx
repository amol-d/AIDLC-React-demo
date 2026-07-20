import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { i18n } from '../../lib/i18n';
import { makeStore } from '../../lib/store/store';
import LoginPage from './page';

const push = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
}));

function renderLogin() {
  return render(
    <Provider store={makeStore()}>
      <I18nextProvider i18n={i18n}>
        <LoginPage />
      </I18nextProvider>
    </Provider>
  );
}

describe('LoginPage', () => {
  beforeEach(() => push.mockClear());

  it('renders the form with demo credentials prefilled', () => {
    renderLogin();
    expect(screen.getByTestId('login-submit')).toBeInTheDocument();
    expect(screen.getByDisplayValue('emilys')).toBeInTheDocument();
    expect(screen.getByText(/emilys \/ emilyspass/)).toBeInTheDocument();
  });

  it('does not navigate when required fields are cleared (validation blocks submit)', async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.clear(screen.getByDisplayValue('emilys'));
    await user.clear(screen.getByDisplayValue('emilyspass'));
    await user.click(screen.getByTestId('login-submit'));
    expect(push).not.toHaveBeenCalled();
  });
});
