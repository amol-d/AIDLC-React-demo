import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VersionLabel } from './version-label';
import { APP_VERSION } from '../lib/version';

describe('VersionLabel', () => {
  it('renders the version resolved through the use case', () => {
    render(<VersionLabel />);
    expect(screen.getByTestId('version-label')).toHaveTextContent(
      `v${APP_VERSION}`
    );
  });

  it('renders bold when requested', () => {
    render(<VersionLabel bold />);
    expect(screen.getByTestId('version-label')).toHaveStyle({
      fontWeight: '700',
    });
  });
});
