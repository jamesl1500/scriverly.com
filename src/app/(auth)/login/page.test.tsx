import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const push = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ push, replace: push }) }));

const loginUser = vi.fn();
vi.mock('@/services/authService', () => ({
  loginUser: (...args: unknown[]) => loginUser(...args),
  getAuthError: () => 'Invalid credentials',
}));

import LoginPage from './page';

describe('LoginPage', () => {
  const assign = vi.fn();

  beforeEach(() => {
    push.mockReset();
    loginUser.mockReset();
    assign.mockReset();
    vi.stubGlobal('location', { ...window.location, assign });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('does a full navigation to /dashboard after login (not a cached client push)', async () => {
    loginUser.mockResolvedValue({});
    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText(/^email/i, { selector: 'input' }), 'a@b.co');
    await userEvent.type(screen.getByLabelText(/^password/i, { selector: 'input' }), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(assign).toHaveBeenCalledWith('/dashboard');
    expect(push).not.toHaveBeenCalled();
  });

  it('stays on the page and shows the error when login fails', async () => {
    loginUser.mockRejectedValue(new Error('nope'));
    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText(/^email/i, { selector: 'input' }), 'a@b.co');
    await userEvent.type(screen.getByLabelText(/^password/i, { selector: 'input' }), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByText('Invalid credentials')).toBeTruthy();
    expect(assign).not.toHaveBeenCalled();
  });

  it('does not link the logo to the protected dashboard', () => {
    render(<LoginPage />);
    const hrefs = screen.getAllByRole('link').map(a => a.getAttribute('href'));
    expect(hrefs).not.toContain('/dashboard');
  });
});
