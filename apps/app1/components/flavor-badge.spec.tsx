import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FlavorBadge } from './flavor-badge';

describe('FlavorBadge', () => {
  it('renders the active flavor label (DEV by default)', () => {
    render(<FlavorBadge />);
    expect(screen.getByTestId('flavor-badge')).toHaveTextContent('DEV');
  });
});
