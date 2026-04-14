import React, { useEffect, useState, memo } from 'react';
import { Cpu } from 'lucide-react';
import { CrowdZone } from './CrowdFlowCard';

interface SentinelProps {
  zones: CrowdZone[];
  washrooms: any[];
  vendors: any[];
}

const SentinelTickerComponent: React.FC<SentinelProps> = ({ zones, washrooms, vendors }) => {
  const [directive, setDirective] = useState<string>("SYSTEM ONLINE: Analyzing initial crowd flow...");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    // Only attempt to generate AI insights every 15 seconds to prevent spam and rate limits
    const fetchAI = async () => {
      setIsUpdating(true);
      try {
        const res = await fetch('/api/sentinel', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ zones, washrooms, vendors })
        });
        const data = await res.json();
        if (data.success && data.text) {
          setDirective(data.text);
        }
      } catch (e) {
        // Silent catch for optimal UX during network drops
      }
      setIsUpdating(false);
    };

    const timer = setInterval(fetchAI, 15000);
    return () => clearInterval(timer);
  }, [zones, washrooms, vendors]);

  return (
    <div 
      className="dashboard-card mb-6 p-3 flex items-center gap-4 bg-[rgba(16,185,129,0.05)] border-[rgba(16,185,129,0.2)]"
      aria-live="polite"
    >
      <div className="flex items-center gap-2 text-[var(--success)] shrink-0 font-bold tracking-widest text-xs uppercase">
        <Cpu className={isUpdating ? "animate-pulse" : ""} size={16} aria-hidden="true" />
        Sentinel AI <span className="hidden md:inline">Directive</span>
      </div>
      <div className="h-4 w-[1px] bg-[var(--border-subtle)] shrink-0"></div>
      <div className="flex-1 overflow-hidden relative h-5">
        <div className={`absolute whitespace-nowrap text-sm font-semibold transition-opacity duration-300 ${isUpdating ? 'opacity-50' : 'opacity-100'} animate-marquee`}>
          {directive}
        </div>
      </div>
    </div>
  );
};

export const SentinelTicker = memo(SentinelTickerComponent);
