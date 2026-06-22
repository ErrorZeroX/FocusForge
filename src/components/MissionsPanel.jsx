import React from 'react';
import { useFocusStore } from '../store/useFocusStore';
import { CalendarRange, CheckCircle2 } from 'lucide-react';

export default function MissionsPanel() {
  const { dailyMissions } = useFocusStore();

  return (
    <div className="bg-bg-card border border-border-custom rounded-xl p-5 flex flex-col h-full min-h-[300px]">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border-custom">
        <CalendarRange className="w-5 h-5 text-secondary-accent" />
        <h3 className="font-display font-bold text-base text-text-main text-left">Daily Operations</h3>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-left">
        {dailyMissions.map((mission) => {
          const pct = Math.min((mission.current / mission.target) * 100, 100);
          return (
            <div
              key={mission.id}
              className={`p-4 rounded-lg border transition-all ${
                mission.completed
                  ? 'border-success-accent/30 bg-success-accent/5 opacity-80'
                  : 'border-border-custom bg-bg-secondary hover:border-border-custom/80'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-2.5">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    {mission.completed && <CheckCircle2 className="w-4 h-4 text-success-accent flex-shrink-0" />}
                    <h4 className={`text-xs font-semibold ${mission.completed ? 'text-success-accent line-through' : 'text-text-main'}`}>
                      {mission.text}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-text-muted mt-1.5 block">
                    Progress: {mission.current} / {mission.target}
                  </span>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-xs font-mono font-bold text-secondary-accent block bg-secondary-accent/10 px-2 py-0.5 rounded border border-secondary-accent/20">
                    +{mission.reward} RU
                  </span>
                  {mission.completed && (
                    <span className="text-[9px] font-display font-bold text-success-accent uppercase tracking-wider block mt-1.5">
                      Completed
                    </span>
                  )}
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-bg-main rounded-full overflow-hidden border border-border-custom/50">
                <div
                  className={`h-full transition-all duration-500 ${mission.completed ? 'bg-success-accent' : 'bg-secondary-accent'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
