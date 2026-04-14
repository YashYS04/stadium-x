import React from 'react';
import { Droplets, Wrench, Users } from 'lucide-react';

interface WashroomBlock {
  id: string;
  name: string;
  cleanLevel: number; // 0 to 100
  requiresMaintenance: boolean;
  waitTimeMinutes: number;
}

interface WashroomCardProps {
  blocks: WashroomBlock[];
}

export const WashroomCard: React.FC<WashroomCardProps> = React.memo(({ blocks }) => {
  return (
    <article 
      className="glass-panel animate-in delay-2" 
      aria-labelledby="washroom-heading"
    >
      <div className="p-6">
        <header className="card-header">
          <div>
            <h2 id="washroom-heading">Washroom Metrics</h2>
            <p className="text-muted text-sm mt-1">Live status of amenities</p>
          </div>
          <div className="card-header-icon" aria-hidden="true">
            <Droplets className="text-secondary" size={24} />
          </div>
        </header>

        <div className="flex flex-col gap-4">
          {blocks.map((block) => (
            <section 
              key={block.id} 
              className="flex justify-between items-center bg-[rgba(255,255,255,0.03)] p-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] transition-colors hover:bg-[rgba(255,255,255,0.06)] focus-within:ring-2 focus-within:ring-[var(--primary)]"
              aria-label={`Status for ${block.name}`}
              tabIndex={0}
            >
              <div>
                <h3 className="text-lg font-semibold">{block.name}</h3>
                <div className="flex items-center gap-3 mt-2 text-sm">
                  <span className={`badge ${block.cleanLevel > 70 ? 'badge-success' : block.cleanLevel > 40 ? 'badge-warning' : 'badge-danger'}`} aria-label={`CleanLevel: ${block.cleanLevel} percent`}>
                    Clean: {block.cleanLevel}%
                  </span>
                  {block.requiresMaintenance && (
                    <span className="badge badge-warning flex items-center gap-1" aria-label="Requires Maintenance">
                      <Wrench size={12} /> Maintenance
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="flex items-center gap-1 text-sm text-[var(--text-muted)]">
                  <Users size={16} aria-hidden="true" /> Wait Time
                </span>
                <span className="text-2xl font-bold font-display" aria-live="polite">{block.waitTimeMinutes}m</span>
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
});
