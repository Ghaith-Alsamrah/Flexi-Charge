// test/Profile.test.tsx
// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { server, lastRequests } from '../test/msw/server';
import { vi, describe, it, expect, beforeEach } from 'vitest';
/* eslint-disable @typescript-eslint/no-explicit-any */
// Import the component (adjust path if different in your repo)
import Profile from '../src/components/Profile/Profile';

function resetLastRequests() {
  for (const k of Object.keys(lastRequests) as Array<
    keyof typeof lastRequests
  >) {
    lastRequests[k] = null;
  }
}

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async (orig) => {
  const mod: any = await orig();
  return {
    ...mod,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('../Button/Button', () => ({
  default: (props: any) => (
    <button onClick={props.onClick} className={props.className} type="button">
      {props.children ?? props.text ?? 'Button'}
    </button>
  ),
}));

describe('Profile', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    localStorage.clear();

    localStorage.setItem('token', 'test-token');
    resetLastRequests();
  });

  it('loads user data and pre-fills the form fields', async () => {
    render(<Profile />);

    // Initial loading
    expect(screen.getByText(/loading\.\.\./i)).toBeInTheDocument();
    expect(await screen.findByDisplayValue('Jane')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Doe')).toBeInTheDocument();
    expect(screen.getByDisplayValue('jane@example.com')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Main St 1')).toBeInTheDocument();
    expect(screen.getByDisplayValue('55311')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Jönköping')).toBeInTheDocument();
    expect(screen.getByDisplayValue('SE')).toBeInTheDocument();

    expect(lastRequests.getUser).not.toBeNull();
    expect(lastRequests.getUser?.headers.get('authorization')).toBe(
      'Bearer test-token',
    );
  });

  it('updates profile and shows confirmation', async () => {
    render(<Profile />);

    const firstNameInput = await screen.findByDisplayValue('Jane');

    await userEvent.clear(firstNameInput);
    await userEvent.type(firstNameInput, 'Janet');

    await userEvent.click(
      screen.getByRole('button', { name: /update profile/i }),
    );

    expect(
      await screen.findByText(/your profile has been updated/i),
    ).toBeInTheDocument();

    expect(lastRequests.updateUser).not.toBeNull();
    expect(lastRequests.updateUser?.headers.get('authorization')).toBe(
      'Bearer test-token',
    );
  });

  it('navigates to Change Password screen when clicking the header', async () => {
    render(<Profile />);

    // Wait until loaded
    await screen.findByDisplayValue('Jane');

    await userEvent.click(
      screen.getByRole('heading', { name: /change password/i }),
    );
    expect(mockNavigate).toHaveBeenCalledWith('/change-password');
  });

  it('shows delete confirmation, deletes, and navigates home on confirm', async () => {
    render(<Profile />);

    await screen.findByDisplayValue('Jane');

    await userEvent.click(
      screen.getByRole('heading', { name: /delete account/i }),
    );

    expect(
      await screen.findByText(
        /are you sure you want to delete your account\?/i,
      ),
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /yes, delete/i }));

    expect(lastRequests.deleteUser).not.toBeNull();
    expect(lastRequests.deleteUser?.headers.get('authorization')).toBe(
      'Bearer test-token',
    );
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  it('allows canceling delete confirmation', async () => {
    render(<Profile />);

    await screen.findByDisplayValue('Jane');

    await userEvent.click(
      screen.getByRole('heading', { name: /delete account/i }),
    );
    expect(
      await screen.findByText(
        /are you sure you want to delete your account\?/i,
      ),
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /cancel/i }));

    expect(
      screen.queryByText(/are you sure you want to delete your account\?/i),
    ).toBeNull();
    expect(lastRequests.deleteUser).toBeNull();
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
