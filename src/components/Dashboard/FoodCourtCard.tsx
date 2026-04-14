import React from 'react';
import { UtensilsCrossed, Clock, ShoppingBag } from 'lucide-react';

interface FoodVendor {
  id: string;
  name: string;
  waitTimeMinutes: number;
  isOpen: boolean;
  activeOrders: number;
}

interface FoodCourtCardProps {
  vendors: FoodVendor[];
  onOrderClick?: (vendorId: string) => void;
}

export const FoodCourtCard: React.FC<FoodCourtCardProps> = ({ vendors, onOrderClick }) => {
  return (
    <article 
      className="glass-panel animate-in delay-3"
      aria-labelledby="foodcourt-heading"
    >
      <div className="p-6">
        <header className="card-header">
          <div>
            <h2 id="foodcourt-heading">Food & Beverage</h2>
            <p className="text-muted text-sm mt-1">Live queues & order ahead</p>
          </div>
          <div className="card-header-icon" aria-hidden="true">
            <UtensilsCrossed className="text-primary" size={24} />
          </div>
        </header>

        <div className="flex flex-col gap-4">
          {vendors.map(vendor => (
            <div 
              key={vendor.id}
              className={`flex flex-col gap-3 bg-[rgba(255,255,255,0.03)] p-4 rounded-[var(--radius-md)] border border-[var(--glass-border)] transition-colors ${vendor.isOpen ? 'hover:bg-[rgba(255,255,255,0.06)]' : 'opacity-60'}`}
              aria-label={`${vendor.name} - ${vendor.isOpen ? 'Open' : 'Closed'}`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">{vendor.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`badge ${vendor.isOpen ? 'badge-success' : 'badge-danger'}`}>
                      {vendor.isOpen ? 'OPEN' : 'CLOSED'}
                    </span>
                    {vendor.isOpen && (
                      <span className="text-sm text-[var(--text-muted)] flex items-center gap-1">
                        <ShoppingBag size={14} /> {vendor.activeOrders} orders
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className="flex items-center gap-1 text-sm text-[var(--text-muted)]">
                    <Clock size={16} aria-hidden="true" /> Wait Time
                  </span>
                  <span className="text-2xl font-bold font-display" aria-live="polite">
                    {vendor.isOpen ? `${vendor.waitTimeMinutes}m` : '-'}
                  </span>
                </div>
              </div>

              {vendor.isOpen && (
                <div className="mt-2 text-right">
                  <button 
                    className="glass-button text-sm focus-ring"
                    onClick={() => onOrderClick && onOrderClick(vendor.id)}
                    aria-label={`Order ahead from ${vendor.name}`}
                  >
                    Order Ahead
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};
