'use client';

import React, { useState, useEffect } from 'react';
import { WashroomCard } from '@/components/Dashboard/WashroomCard';
import { FoodCourtCard } from '@/components/Dashboard/FoodCourtCard';
import { LiveSchedule } from '@/components/Dashboard/LiveSchedule';
import { CrowdFlowCard, CrowdZone } from '@/components/Dashboard/CrowdFlowCard';
import { Activity } from 'lucide-react';

const initialEvents = [
  { id: 'e1', name: 'Pre-Game Show', type: 'Entertainment', time: '18:00', status: 'completed' as const },
  { id: 'e2', name: 'First Half', type: 'Match', time: '19:00', status: 'live' as const },
  { id: 'e3', name: 'Halftime Show', type: 'Entertainment', time: '19:45', status: 'upcoming' as const },
  { id: 'e4', name: 'Second Half', type: 'Match', time: '20:00', status: 'upcoming' as const }
];

const initialWashrooms = [
  { id: 'w1', name: 'North Wing A', cleanLevel: 85, requiresMaintenance: false, waitTimeMinutes: 2 },
  { id: 'w2', name: 'East Wing B', cleanLevel: 45, requiresMaintenance: true, waitTimeMinutes: 12 },
  { id: 'w3', name: 'VIP Lounge', cleanLevel: 98, requiresMaintenance: false, waitTimeMinutes: 0 }
];

const initialFoodVendors = [
  { id: 'f1', name: 'Stadium Grill', waitTimeMinutes: 15, isOpen: true, activeOrders: 32 },
  { id: 'f2', name: 'Quick Bites', waitTimeMinutes: 5, isOpen: true, activeOrders: 12 },
  { id: 'f3', name: 'Late Night Pizza', waitTimeMinutes: 0, isOpen: false, activeOrders: 0 }
];

const initialCrowdZones: CrowdZone[] = [
  { id: 'z1', name: 'Main Concourse', capacity: 10000, currentCount: 8500, status: 'high' },
  { id: 'z2', name: 'Gate A Entry', capacity: 2000, currentCount: 1950, status: 'critical' },
  { id: 'z3', name: 'VIP Deck', capacity: 500, currentCount: 150, status: 'low' },
  { id: 'z4', name: 'South Food Hall', capacity: 3000, currentCount: 1800, status: 'medium' }
];

import { SentinelTicker } from '@/components/Dashboard/SentinelTicker';

// Helper to calculate status based on percentage
const getStatus = (count: number, capacity: number): CrowdZone['status'] => {
  const p = count / capacity;
  if (p < 0.5) return 'low';
  if (p < 0.8) return 'medium';
  if (p < 0.95) return 'high';
  return 'critical';
};

export default function Home() {
  const [washrooms, setWashrooms] = useState(initialWashrooms);
  const [foodVendors, setFoodVendors] = useState(initialFoodVendors);
  const [crowdZones, setCrowdZones] = useState(initialCrowdZones);

  // Simulation Engine Loop
  useEffect(() => {
    const timer = setInterval(() => {
      // 1. Randomize Crowd Zones (+/- 5% capacity swings)
      setCrowdZones(prev => prev.map(zone => {
        const delta = Math.floor(zone.capacity * 0.05 * (Math.random() * 2 - 1));
        const newCount = Math.max(0, Math.min(zone.capacity, zone.currentCount + delta));
        return { ...zone, currentCount: newCount, status: getStatus(newCount, zone.capacity) };
      }));

      // 2. Randomize Food Vendors
      setFoodVendors(prev => prev.map(v => {
        if (!v.isOpen) return v;
        const oDelta = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const activeOrders = Math.max(0, v.activeOrders + oDelta);
        const waitTimeMinutes = Math.max(0, Math.floor(activeOrders * 0.5)); // rough ratio
        return { ...v, activeOrders, waitTimeMinutes };
      }));

      // 3. Randomize Washrooms Cleanliness dropping & wait times
      setWashrooms(prev => prev.map(w => {
        const drop = Math.floor(Math.random() * 3);
        const newClean = Math.max(0, w.cleanLevel - drop);
        const wDelta = Math.floor(Math.random() * 3) - 1; // -1 to +1
        return { 
          ...w, 
          cleanLevel: newClean, 
          requiresMaintenance: newClean < 30 ? true : w.requiresMaintenance,
          waitTimeMinutes: Math.max(0, w.waitTimeMinutes + wDelta)
        };
      }));

    }, 3500); // UI updates every 3.5 seconds

    return () => clearInterval(timer);
  }, []);

  const totalCapacity = crowdZones.reduce((acc, z) => acc + z.capacity, 0);
  const totalCount = crowdZones.reduce((acc, z) => acc + z.currentCount, 0);
  const overallAttendance = Math.round((totalCount / totalCapacity) * 100);

  return (
    <main className="container animate-in delay-1">
      <header className="mb-10 flex flex-col md:flex-row md:justify-between items-start md:items-center">
        <div>
          <h1 className="flex items-center gap-3">
            <Activity className="text-[var(--primary)] animate-pulse" size={32} />
            StadiumX
          </h1>
          <p className="text-[var(--text-muted)] text-lg mt-1 font-light tracking-tight">Real-time crowd and venue intelligence.</p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-3">
          <div className="dashboard-card px-4 py-2 text-center min-w-[100px]">
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-bold mb-1">Attendance</div>
            <div className="text-xl font-bold text-[var(--text-main)] transition-all duration-300">
              {overallAttendance}%
            </div>
          </div>
          <div className="dashboard-card px-4 py-2 text-center min-w-[100px] border-[var(--success)] shadow-[0_0_15px_rgba(16,185,129,0.15)]">
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-bold mb-1">Status</div>
            <div className="text-xl font-bold text-[var(--success)] flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 bg-[var(--success)] rounded-full animate-pulse shadow-[0_0_8px_var(--success)]"></span>
              LIVE
            </div>
          </div>
        </div>
      </header>

      <SentinelTicker zones={crowdZones} vendors={foodVendors} washrooms={washrooms} />

      <div className="grid-dashboard">
        <div className="space-y-6">
          <LiveSchedule events={initialEvents} />
          <CrowdFlowCard zones={crowdZones} />
        </div>
        
        <div className="space-y-6">
          <FoodCourtCard 
            vendors={foodVendors} 
            onOrderClick={(id) => alert(`Navigating to order ahead for vendor ${id}`)} 
          />
          <WashroomCard blocks={washrooms} />
        </div>
      </div>
    </main>
  );
}
