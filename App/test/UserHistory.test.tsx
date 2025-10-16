// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, afterAll, afterEach, describe, it, expect } from 'vitest';
import { server, lastRequests } from '../test/msw/server';
import UserHistory from '../src/components/User_history/UserHistory';

// Start/stop/reset MSW
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('UserHistory integration (MSW)', () => {
  it('loads history from API, renders the row, expands details, and sends the bearer token', async () => {
    localStorage.setItem('token', 'test-token');
    //This is for rendering the page even though the container is never used
    const { container } = render(<UserHistory />);
    expect(screen.getByText(/loading charging history/i)).toBeInTheDocument();
    const rowTitle = await screen.findByText(/Tidaholm gasstation/i);
    expect(rowTitle).toBeInTheDocument();

    expect(lastRequests.history).not.toBeNull();
    const authHeader = lastRequests.history?.headers.get('authorization');
    expect(authHeader).toBe('Bearer test-token');
    const rowContainer = rowTitle.closest('.motherDivH');
    expect(rowContainer).not.toBeNull();

    const arrow = rowContainer!.querySelector('.arrowHover') as HTMLElement;
    expect(arrow).toBeTruthy();
    await userEvent.click(arrow);

    const details = rowContainer!.querySelector('.normalText3') as HTMLElement;
    expect(details).toBeTruthy();
    const detailsScreen = within(details);

    expect(screen.getByText(/Price:/i)).toBeInTheDocument();
    expect(screen.getByText(/Duration:/i)).toBeInTheDocument();
    expect(screen.getByText(/^Kwh:$/i)).toBeInTheDocument();
    expect(screen.getByText(/^kr\/kWh:$/i)).toBeInTheDocument();

    expect(detailsScreen.getByText(/145\.00 SEK/i)).toBeInTheDocument();
    expect(detailsScreen.getByText(/30 min 0 sec/i)).toBeInTheDocument();
    expect(detailsScreen.getByText(/12\.3 kWh/i)).toBeInTheDocument();
    expect(detailsScreen.getByText(/5\.2 kr\/kWh/i)).toBeInTheDocument();

    const prevBtn = screen.getByRole('button', { name: /previous/i });
    const nextBtn = screen.getByRole('button', { name: /next/i });
    expect(prevBtn).toBeDisabled();
    expect(nextBtn).toBeDisabled();
  });
});
