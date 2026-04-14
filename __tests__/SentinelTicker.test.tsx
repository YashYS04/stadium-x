import React from 'react';
import { render, screen } from '@testing-library/react';
import { SentinelTicker } from '../src/components/Dashboard/SentinelTicker';
import '@testing-library/jest-dom';

describe('SentinelTicker', () => {
  it('renders initial state without crashing', () => {
    // Suppress fetch errors from mocked component hooks
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve({ success: true, text: 'Custom Mock Directive' }),
      })
    ) as jest.Mock;

    render(<SentinelTicker zones={[]} vendors={[]} washrooms={[]} />);
    expect(screen.getByText(/SYSTEM ONLINE/i)).toBeInTheDocument();
  });
});
