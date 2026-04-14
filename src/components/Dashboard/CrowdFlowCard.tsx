import React from 'react';
import { UsersRound, ArrowRight } from 'lucide-react';

export interface CrowdZone {
  id: string;
  name: string;
  capacity: number;
  currentCount: number;
  status: 'low' | 'medium' | 'high' | 'critical';
}

interface CrowdFlowCardProps {
  zones: CrowdZone[];
}

export const CrowdFlowCard: React.FC<CrowdFlowCardProps> = React.memo(({ zones }) => {
  return (
    <article 
      className="dashboard-card animate-in delay-2"
      aria-labelledby="crowdflow-heading"
    >
      <div className="p-6">
        <header className="flex justify-between items-center mb-6 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <h2 id="crowdflow-heading" className="text-xl font-semibold tracking-tight">Crowd Flow Manager</h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">Live density tracking</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[var(--surface-active)] flex items-center justify-center" aria-hidden="true">
            <UsersRound className="text-[var(--primary)]" size={20} />
          </div>
        </header>

        <div className="space-y-5">
          {zones.map((zone) => {
            const fillPercentage = Math.min(100, Math.max(0, (zone.currentCount / zone.capacity) * 100));
            const isCritical = zone.status === 'critical';
            
            return (
              <section key={zone.id} className="group" aria-label={`${zone.name} is at ${Math.round(fillPercentage)}% capacity`}>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h3 className="font-medium text-[var(--text-main)] flex items-center gap-2">
                      {zone.name}
                      {isCritical && (
                        <span className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-[var(--danger)] bg-[rgba(239,68,68,0.1)] px-2 py-0.5 rounded-full">
                          Diverting <ArrowRight size={10} />
                        </span>
                      )}
                    </h3>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold">{zone.currentCount.toLocaleString()}</span>
                    <span className="text-[var(--text-muted)]"> / {zone.capacity.toLocaleString()}</span>
                  </div>
                </div>
                
                {/* Progress Track */}
                <div className="h-1.5 w-full bg-[var(--surface-active)] rounded-full overflow-hidden" aria-hidden="true">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${
                      zone.status === 'low' ? 'bg-[var(--success)]' :
                      zone.status === 'medium' ? 'bg-[var(--primary)]' :
                      zone.status === 'high' ? 'bg-[var(--warning)]' : 'bg-[var(--danger)]'
                    }`}
                    style={{ width: `${fillPercentage}%` }}
                  />
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </article>
  );
});
