import React from 'react';
import { render, screen } from '@testing-library/react';
import { CrowdFlowCard } from '../src/components/Dashboard/CrowdFlowCard';
import '@testing-library/jest-dom';

describe('CrowdFlowCard', () => {
  const mockZones = [
    { id: '1', name: 'Main Concourse', capacity: 1000, currentCount: 950, status: 'critical' as const },
    { id: '2', name: 'VIP', capacity: 100, currentCount: 20, status: 'low' as const }
  ];

  it('renders zone names and limits', () => {
    render(<CrowdFlowCard zones={mockZones} />);
    expect(screen.getByText('Main Concourse')).toBeInTheDocument();
    expect(screen.getByText('VIP')).toBeInTheDocument();
  });

  it('displays diverting tag on critical status', () => {
    render(<CrowdFlowCard zones={mockZones} />);
    expect(screen.getByText(/Diverting/i)).toBeInTheDocument();
  });
});
