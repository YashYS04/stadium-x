import React, { useEffect, useState } from 'react';
import { Calendar, PlayCircle, CheckCircle2 } from 'lucide-react';

export interface EventSchedule {
  id: string;
  name: string;
  type: string;
  time: string;
  status: 'upcoming' | 'live' | 'completed';
}

interface LiveScheduleProps {
  events: EventSchedule[];
}

export const LiveSchedule: React.FC<LiveScheduleProps> = React.memo(({ events }) => {
  const [currentDateTime, setCurrentDateTime] = useState<Date | null>(null);

  // Sync date dynamically
  useEffect(() => {
    setCurrentDateTime(new Date());
    const timer = setInterval(() => setCurrentDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentDateTime
    ? new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(currentDateTime)
    : 'Loading date...';

  const formattedTime = currentDateTime
    ? new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' }).format(currentDateTime)
    : '--:--:--';

  return (
    <article 
      className="dashboard-card animate-in delay-1"
      aria-labelledby="schedule-heading"
    >
      <div className="p-6">
        <header className="flex justify-between items-center mb-6 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <h2 id="schedule-heading" className="text-xl font-semibold tracking-tight">Event Schedule</h2>
            <div className="flex items-center gap-3 mt-1.5 text-sm font-medium text-[var(--text-muted)]">
              <span aria-live="polite">{formattedDate}</span>
              <span className="w-1 h-1 rounded-full bg-[var(--border-subtle)]" aria-hidden="true"></span>
              <span className="font-mono text-[var(--text-main)]" aria-live="polite" aria-atomic="true">
                {formattedTime}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-[rgba(139,92,246,0.1)] flex items-center justify-center" aria-hidden="true">
            <Calendar className="text-[var(--secondary)]" size={20} />
          </div>
        </header>

        <div className="relative border-l-2 border-[var(--border-subtle)] ml-4 pl-6 space-y-6">
          {events.map((evt) => (
            <div key={evt.id} className="relative group focus-within:ring-2 focus-within:ring-[var(--primary)] p-2 -ml-2 rounded-md outline-none transition-colors hover:bg-[rgba(255,255,255,0.02)]" tabIndex={0} aria-label={`${evt.name} at ${evt.time} - Status: ${evt.status}`}>
              {/* Timeline dot */}
              <div 
                className={`absolute -left-[35px] top-2 w-4 h-4 rounded-full border-4 border-[var(--surface)] transition-all duration-300 ${
                  evt.status === 'live' ? 'bg-[var(--danger)] shadow-[0_0_12px_var(--danger)] animate-pulse' :
                  evt.status === 'completed' ? 'bg-[var(--success)]' :
                  'bg-[var(--border-subtle)]'
                }`}
                aria-hidden="true"
              ></div>
              
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-bold tracking-wide text-[var(--text-muted)]">
                  {evt.time}
                </span>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-[var(--text-main)] tracking-tight">{evt.name}</h3>
                  {evt.status === 'live' && (
                    <span className="badge badge-danger flex items-center gap-1.5 py-0.5">
                      <PlayCircle size={10} /> LIVE
                    </span>
                  )}
                  {evt.status === 'completed' && (
                    <span className="badge badge-success flex items-center gap-1.5 py-0.5 opacity-60">
                      <CheckCircle2 size={10} /> DONE
                    </span>
                  )}
                </div>
                <span className="text-sm text-[var(--text-muted)] font-medium">{evt.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
});
