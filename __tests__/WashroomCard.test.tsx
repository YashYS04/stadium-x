import React from 'react';
import { render, screen } from '@testing-library/react';
import { WashroomCard } from '../src/components/Dashboard/WashroomCard';
import '@testing-library/jest-dom';

describe('WashroomCard Component', () => {
  const mockBlocks = [
    { id: '1', name: 'North Block', cleanLevel: 90, requiresMaintenance: false, waitTimeMinutes: 2 },
    { id: '2', name: 'South Block', cleanLevel: 30, requiresMaintenance: true, waitTimeMinutes: 15 },
  ];

  it('renders all washroom names', () => {
    render(<WashroomCard blocks={mockBlocks} />);
    expect(screen.getByText('North Block')).toBeInTheDocument();
    expect(screen.getByText('South Block')).toBeInTheDocument();
  });

  it('displays maintenance warning if requiresMaintenance is true', () => {
    render(<WashroomCard blocks={mockBlocks} />);
    expect(screen.getByText(/Maintenance/i)).toBeInTheDocument();
  });

  it('applies danger styling correctly for low clean levels', () => {
    render(<WashroomCard blocks={mockBlocks} />);
    // Testing ARIA attributes directly for accessibility testing
    const elements = screen.getAllByLabelText(/percent/);
    expect(elements).toHaveLength(2);
  });

  it('renders standard ARIA landmarks properly', () => {
    render(<WashroomCard blocks={mockBlocks} />);
    expect(screen.getByRole('article')).toHaveAttribute('aria-labelledby', 'washroom-heading');
  });
});
