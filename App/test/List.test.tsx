// @vitest-environment jsdom
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import List from '../src/components/List/List';
import { StationsProvider } from '../src/globalComponents/ListOfStations/StationsContext';

// Mock the overlay and window components used in List component for simplicity in tests 
vi.mock('../src/components/Overlay/Overlay', () => ({
  default: ({ show }: { show: boolean }) =>
    show ? <div data-testid="overlay">Overlay visible</div> : null,
}));

vi.mock('../src/components/Window/Window', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="window">{children}</div>
  ),
}));


describe('List component integration test', () => {
  it('fetches and displays stations from API', async () => {
    render(
      <StationsProvider>
        <List />
      </StationsProvider>
    );

    expect(await screen.findByText(/Main Street 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Second Avenue 10/i)).toBeInTheDocument();
    expect(screen.getByText(/Old Town 5/i)).toBeInTheDocument();



    //Verify that the test displays available chargers
    expect(
      screen.getByText((_, element) =>
        element?.textContent === '3 available chargers'
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText((_, element) =>
        element?.textContent === '1 available chargers'
      )
    ).toBeInTheDocument();

    expect(
      screen.getByText((_, element) =>
        element?.textContent === '0 available chargers'
      )
    ).toBeInTheDocument();
  });
});
