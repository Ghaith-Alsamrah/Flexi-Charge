import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../test/msw/server';
import Login from '../src/components/LogIn/LogIn';
import { vi, describe, it, expect, beforeEach } from 'vitest';
//The comment below is to ensure the "any" type is not raising errors 
/* eslint-disable @typescript-eslint/no-explicit-any */

// Mocking the router, the vi.fn() function is a logger
//The mod keeping the rest of the imports, and the userNavigate is being mocked to remove its functionality
//as it is not needed for this test
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async (orig) => {
  const mod: any = await orig();
  return {
    ...mod,
    useNavigate: () => mockNavigate,
  };
});

// Same as the previous one, it is to remove the functionality of button as it is not needed.
vi.mock('../Button/Button', () => ({
  default: (props: any) => (
    <button onClick={props.onClick} className={props.className} type="button">
      {props.children ?? props.text ?? 'Log in'}
    </button>
  ),
}));

describe('Login', () => {
  beforeEach(() => {
    //Removing the previous tests to keep this test isloted from the rest to reduce conflicts
    mockNavigate.mockClear();
    localStorage.clear();
  });

  it('logs in successfully, navigates to my-pages, and calls onSuccess', async () => {
    const onSuccess = vi.fn();
    //Rendering the page, checking for its elements and checking the log in integration with the mocked API to prove its succefullness.
    render(<Login onSuccess={onSuccess} />);

    await userEvent.type(screen.getByLabelText(/email/i), 'jane@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'supersecret');

    await userEvent.click(screen.getByRole('button', { name: /log in/i }));


    // Component should navigate and call onSuccess after getting response code 200
    await screen.findByText(/sign in/i); 

    expect(mockNavigate).toHaveBeenCalledWith('my-pages');
    expect(onSuccess).toHaveBeenCalledTimes(1);
    // No error displayed
    expect(screen.queryByText(/wrong email or password/i)).toBeNull();
  });

  it('shows form error on 401', async () => {
    // overriding the msw to ensure the error code of 401
    server.use(
      http.post('*/users/login', async () => {
        return HttpResponse.json({ message: 'unauthorized' }, { status: 401 });
      }),
    );

    render(<Login />);

    await userEvent.type(screen.getByLabelText(/email/i), 'bad@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'wrong');
    screen.debug();
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));

    // Expect error message from component
    expect(
      await screen.findByText(/wrong email or password!/i),
    ).toBeInTheDocument();

    // Should not navigate
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('toggles Remember me checkbox', async () => {
    render(<Login />);
    const checkbox = screen.getByRole('checkbox', { name: /remember me/i });
    expect(checkbox).not.toBeChecked();

    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    await userEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });
});
