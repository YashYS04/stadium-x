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

export const FoodCourtCard: React.FC<FoodCourtCardProps> = React.memo(({ vendors, onOrderClick }) => {
  return (
    <article 
      className="dashboard-card animate-in delay-3"
      aria-labelledby="foodcourt-heading"
    >
      <div className="p-6">
        <header className="flex justify-between items-center mb-6 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <h2 id="foodcourt-heading" className="text-xl font-semibold tracking-tight">Food & Beverage</h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">Live queues & order ahead</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[rgba(59,130,246,0.1)] flex items-center justify-center" aria-hidden="true">
            <UtensilsCrossed className="text-primary" size={20} />
          </div>
        </header>

        <div className="flex flex-col gap-4">
          {vendors.map(vendor => (
            <div 
              key={vendor.id}
              className={`flex flex-col gap-3 bg-[rgba(255,255,255,0.02)] p-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] transition-colors ${vendor.isOpen ? 'hover:bg-[rgba(255,255,255,0.04)] focus-within:ring-2 focus-within:ring-[var(--primary)]' : 'opacity-60'}`}
              aria-label={`${vendor.name} - ${vendor.isOpen ? 'Open' : 'Closed'}`}
              tabIndex={vendor.isOpen ? 0 : -1}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-medium tracking-tight">{vendor.name}</h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`badge ${vendor.isOpen ? 'badge-success' : 'badge-danger'}`}>
                      {vendor.isOpen ? 'OPEN' : 'CLOSED'}
                    </span>
                    {vendor.isOpen && (
                      <span className="text-sm text-[var(--text-muted)] flex items-center gap-1 font-medium">
                        <ShoppingBag size={14} /> {vendor.activeOrders} orders
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <span className="flex items-center gap-1 text-xs uppercase tracking-wider font-bold text-[var(--text-muted)]">
                    <Clock size={14} aria-hidden="true" /> Wait
                  </span>
                  <span className="text-2xl font-bold" aria-live="polite">
                    {vendor.isOpen ? `${vendor.waitTimeMinutes}m` : '-'}
                  </span>
                </div>
              </div>

              {vendor.isOpen && (
                <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] text-right">
                  <button 
                    className="text-sm font-semibold tracking-wide text-[var(--primary)] hover:text-white transition-colors py-1.5 px-3 rounded-md hover:bg-[rgba(59,130,246,0.15)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                    onClick={() => onOrderClick && onOrderClick(vendor.id)}
                    aria-label={`Order ahead from ${vendor.name}`}
                  >
                    ORDER AHEAD →
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
});
