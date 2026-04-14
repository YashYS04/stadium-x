import React from 'react';
import { render, screen } from '@testing-library/react';
import { FoodCourtCard } from '../src/components/Dashboard/FoodCourtCard';
import '@testing-library/jest-dom';

describe('FoodCourtCard', () => {
  const mockVendors = [
    { id: '1', name: 'Grill', waitTimeMinutes: 10, isOpen: true, activeOrders: 5 },
    { id: '2', name: 'Pizza', waitTimeMinutes: 0, isOpen: false, activeOrders: 0 }
  ];

  it('renders vendors properly', () => {
    render(<FoodCourtCard vendors={mockVendors} />);
    expect(screen.getByText('Grill')).toBeInTheDocument();
    expect(screen.getByText('Pizza')).toBeInTheDocument();
  });

  it('shows closed status correctly avoiding order buttons', () => {
    render(<FoodCourtCard vendors={mockVendors} />);
    expect(screen.getByText('CLOSED')).toBeInTheDocument();
    // Only one order ahead button since Pizza is closed
    expect(screen.getAllByRole('button', { name: /Order ahead/i })).toHaveLength(1);
  });
});
