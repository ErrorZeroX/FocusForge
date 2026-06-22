import React from 'react';
import { motion } from 'framer-motion';
import { useFocusStore, achievementsList } from '../store/useFocusStore';
import * as Icons from 'lucide-react';

export default function MissionsAchievements() {
  const { dailyMissions, achievements, unlockedProjects } = useFocusStore();

  const getIcon = (iconName, colorClass) => {
    const LucideIcon = Icons[iconName] || Icons.Award;
    return <LucideIcon className={`w-5 h-5 ${colorClass}`} />;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-full">
      {/* LEFT PANEL: DAILY MISSIONS */}
      <div className="bg-bg-card border border-border-custom rounded-xl p-5 flex flex-col h-[320px]">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border-custom">
          <Icons.CalendarRange className="w-5 h-5 text-secondary-accent" />
          <h3 className="font-display font-bold text-base text-text-main text-left">Daily Operations</h3>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-left">
          {dailyMissions.map((mission) => {
            const pct = Math.min((mission.current / mission.target) * 100, 100);
            return (
              <div
                key={mission.id}
                className={`p-3 rounded-lg border transition-all ${
                  mission.completed
                    ? 'border-success-accent/30 bg-success-accent/5 opacity-80'
                    : 'border-border-custom bg-bg-secondary'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h4 className={`text-xs font-semibold ${mission.completed ? 'text-success-accent line-through' : 'text-text-main'}`}>
                      {mission.text}
                    </h4>
                    <span className="text-[9px] font-mono text-text-muted mt-1 block">
                      Progress: {mission.current} / {mission.target}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono font-bold text-secondary-accent block">
                      +{mission.reward} RU
                    </span>
                    {mission.completed && (
                      <span className="text-[8px] font-display font-bold text-success-accent uppercase tracking-wider block mt-1">
                        Completed
                      </span>
                    )}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1 bg-bg-main rounded-full overflow-hidden border border-border-custom">
                  <div
                    className={`h-full ${mission.completed ? 'bg-success-accent' : 'bg-secondary-accent'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT PANEL: RESEARCH ACHIEVEMENTS */}
      <div className="bg-bg-card border border-border-custom rounded-xl p-5 flex flex-col h-[320px]">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border-custom">
          <Icons.Award className="w-5 h-5 text-primary-accent" />
          <h3 className="font-display font-bold text-base text-text-main text-left">Facility Milestones</h3>
        </div>

        <div className="flex-1 overflow-y-auto pr-1">
          <div className="grid grid-cols-2 gap-2 text-left">
            {achievementsList.map((ach) => {
              const isUnlocked = achievements.includes(ach.id);
              
              // Map colors based on unlock status
              const borderClass = isUnlocked ? 'border-primary-accent bg-primary-accent/5' : 'border-border-custom/50 bg-bg-secondary/40 opacity-50';
              const textClass = isUnlocked ? 'text-text-main' : 'text-text-muted';
              const iconColor = isUnlocked ? 'text-primary-accent' : 'text-text-muted';

              return (
                <div
                  key={ach.id}
                  className={`p-2.5 rounded-lg border transition-all relative group flex items-start gap-2.5 ${borderClass}`}
                  title={ach.description}
                >
                  <div className="flex-shrink-0 p-1.5 rounded bg-bg-main border border-border-custom">
                    {getIcon(ach.icon, iconColor)}
                  </div>
                  <div>
                    <h4 className={`text-[10px] font-bold font-display line-clamp-1 ${textClass}`}>
                      {ach.name}
                    </h4>
                    <p className="text-[8px] text-text-muted line-clamp-2 mt-0.5 leading-tight">
                      {ach.description}
                    </p>
                  </div>

                  {isUnlocked && (
                    <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-primary-accent rounded-full animate-ping" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
