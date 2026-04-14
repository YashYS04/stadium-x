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

export const LiveSchedule: React.FC<LiveScheduleProps> = ({ events }) => {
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
      className="glass-panel animate-in delay-1"
      aria-labelledby="schedule-heading"
    >
      <div className="p-6">
        <header className="card-header pb-4 border-b border-[var(--glass-border)]">
          <div>
            <h2 id="schedule-heading">Event Schedule</h2>
            <div className="flex items-center gap-3 mt-2 text-sm text-[var(--text-muted)]">
              <span aria-live="polite">{formattedDate}</span>
              <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" aria-hidden="true"></span>
              <span className="font-mono text-[var(--text-main)]" aria-live="polite" aria-atomic="true">
                {formattedTime}
              </span>
            </div>
          </div>
          <div className="card-header-icon" aria-hidden="true">
            <Calendar className="text-info" size={24} />
          </div>
        </header>

        <div className="mt-6 border-l-2 border-[var(--glass-border)] ml-3 pl-6 relative space-y-6">
          {events.map((evt, idx) => (
            <div key={evt.id} className="relative group focus-within:ring-2 focus-within:ring-[var(--primary)] p-2 rounded-md outline-none" tabIndex={0} aria-label={`${evt.name} at ${evt.time} - Status: ${evt.status}`}>
              {/* Timeline dot */}
              <div 
                className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[var(--background)] transition-colors ${
                  evt.status === 'live' ? 'bg-danger shadow-[0_0_10px_var(--danger)] animate-pulse' :
                  evt.status === 'completed' ? 'bg-[var(--success)]' :
                  'bg-[var(--text-muted)]'
                }`}
                aria-hidden="true"
              ></div>
              
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold tracking-wide text-[var(--text-muted)]">
                  {evt.time}
                </span>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-[var(--text-main)]">{evt.name}</h3>
                  {evt.status === 'live' && (
                    <span className="badge badge-danger flex items-center gap-1 text-[0.65rem]">
                      <PlayCircle size={10} /> LIVE
                    </span>
                  )}
                  {evt.status === 'completed' && (
                    <span className="badge badge-success flex items-center gap-1 text-[0.65rem]">
                      <CheckCircle2 size={10} /> DONE
                    </span>
                  )}
                </div>
                <span className="text-sm text-[var(--text-muted)]">{evt.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};
