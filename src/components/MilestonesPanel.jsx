import React from 'react';
import { useFocusStore, achievementsList } from '../store/useFocusStore';
import * as Icons from 'lucide-react';

export default function MilestonesPanel() {
  const { achievements } = useFocusStore();

  const getIcon = (iconName, colorClass) => {
    const LucideIcon = Icons[iconName] || Icons.Award;
    return <LucideIcon className={`w-5 h-5 ${colorClass}`} />;
  };

  return (
    <div className="bg-bg-card border border-border-custom rounded-xl p-5 flex flex-col h-full min-h-[300px]">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border-custom">
        <Icons.Award className="w-5 h-5 text-primary-accent" />
        <h3 className="font-display font-bold text-base text-text-main text-left">Facility Milestones</h3>
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-left">
          {achievementsList.map((ach) => {
            const isUnlocked = achievements.includes(ach.id);
            
            const borderClass = isUnlocked 
              ? 'border-primary-accent bg-primary-accent/5 shadow-md shadow-primary-accent/5' 
              : 'border-border-custom/50 bg-bg-secondary/40 opacity-60';
            const textClass = isUnlocked ? 'text-text-main' : 'text-text-muted';
            const iconColor = isUnlocked ? 'text-primary-accent' : 'text-text-muted';

            return (
              <div
                key={ach.id}
                className={`p-3.5 rounded-lg border transition-all relative flex items-start gap-3 ${borderClass}`}
                title={ach.description}
              >
                <div className="flex-shrink-0 p-2 rounded bg-bg-main border border-border-custom">
                  {getIcon(ach.icon, iconColor)}
                </div>
                <div className="min-w-0">
                  <h4 className={`text-xs font-bold font-display line-clamp-1 leading-tight ${textClass}`}>
                    {ach.name}
                  </h4>
                  <p className="text-[10px] text-text-muted mt-1 leading-normal line-clamp-2">
                    {ach.description}
                  </p>
                </div>

                {isUnlocked && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-primary-accent rounded-full animate-ping" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
