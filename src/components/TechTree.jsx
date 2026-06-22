import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useFocusStore } from '../store/useFocusStore';
import { technologies, divisions } from '../utils/techData';
import { Lock, Check, Play, BookOpen, Layers, Cpu, Zap, Activity, Sparkles, Database, Network, Server, HardDrive, Atom, Settings, Bot, Eye, ShieldAlert, UserCheck } from 'lucide-react';

const iconMap = {
  ml_foundations: BookOpen,
  neural_networks: Layers,
  deep_learning: Cpu,
  transformers: Zap,
  multimodal: Activity,
  agi: Sparkles,
  basic_servers: Database,
  dist_systems: Network,
  gpu_computing: Cpu,
  data_centers: Server,
  hpc: HardDrive,
  quantum_comp: Atom,
  automation: Settings,
  industrial_robotics: Bot,
  research_assistants: Eye,
  autonomous_systems: ShieldAlert,
  synthetic_researchers: UserCheck,
};

export default function TechTree() {
  const {
    unlockedProjects,
    activeProject,
    projectProgress,
    setActiveProject,
    researchUnits
  } = useFocusStore();

  const [selectedDivision, setSelectedDivision] = useState('AI');

  const getTechStatus = (tech) => {
    if (unlockedProjects.includes(tech.id)) return 'unlocked';
    if (activeProject === tech.id) return 'active';
    const prereqsMet = tech.prerequisites.every(p => unlockedProjects.includes(p));
    return prereqsMet ? 'available' : 'locked';
  };

  const getDivisionColor = (div) => {
    if (div === 'AI') return 'border-primary-accent text-primary-accent shadow-primary-accent/15';
    if (div === 'INFRASTRUCTURE') return 'border-secondary-accent text-secondary-accent shadow-secondary-accent/15';
    return 'border-success-accent text-success-accent shadow-success-accent/15';
  };

  const getStatusClasses = (status, div) => {
    const accents = {
      AI: {
        unlocked: 'border-primary-accent bg-primary-accent/10 text-primary-accent shadow-primary-accent/5',
        active: 'border-primary-accent bg-primary-accent/5 text-text-main shadow-primary-accent/20 animate-pulse border-2 cursor-pointer',
        available: 'border-border-custom hover:border-primary-accent/60 bg-bg-secondary hover:bg-bg-secondary/70 text-text-main cursor-pointer',
        locked: 'border-border-custom bg-bg-secondary/40 text-text-muted opacity-50 cursor-not-allowed'
      },
      INFRASTRUCTURE: {
        unlocked: 'border-secondary-accent bg-secondary-accent/10 text-secondary-accent shadow-secondary-accent/5',
        active: 'border-secondary-accent bg-secondary-accent/5 text-text-main shadow-secondary-accent/20 animate-pulse border-2 cursor-pointer',
        available: 'border-border-custom hover:border-secondary-accent/60 bg-bg-secondary hover:bg-bg-secondary/70 text-text-main cursor-pointer',
        locked: 'border-border-custom bg-bg-secondary/40 text-text-muted opacity-50 cursor-not-allowed'
      },
      ROBOTICS: {
        unlocked: 'border-success-accent bg-success-accent/10 text-success-accent shadow-success-accent/5',
        active: 'border-success-accent bg-success-accent/5 text-text-main shadow-success-accent/20 animate-pulse border-2 cursor-pointer',
        available: 'border-border-custom hover:border-success-accent/60 bg-bg-secondary hover:bg-bg-secondary/70 text-text-main cursor-pointer',
        locked: 'border-border-custom bg-bg-secondary/40 text-text-muted opacity-50 cursor-not-allowed'
      }
    };
    return accents[div][status];
  };

  const getDivisionLabel = (key) => divisions[key].name;

  return (
    <div className="bg-bg-card border border-border-custom rounded-xl p-5 flex flex-col h-[520px]">
      {/* Title + Current Balance */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border-custom">
        <h3 className="font-display font-bold text-base text-text-main flex items-center gap-2">
          <span>Technology Tree</span>
        </h3>
        <div className="flex items-center gap-1.5 bg-bg-secondary px-3 py-1 rounded border border-border-custom">
          <span className="text-[10px] text-text-muted uppercase font-display font-semibold tracking-wider">Unallocated RU:</span>
          <span className="text-xs font-bold font-mono text-secondary-accent">{researchUnits} RU</span>
        </div>
      </div>

      {/* Tab Navigation for Divisions */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {Object.keys(divisions).map((divKey) => {
          const isSelected = selectedDivision === divKey;
          return (
            <button
              key={divKey}
              onClick={() => setSelectedDivision(divKey)}
              className={`py-1.5 px-2 rounded-lg text-xs font-display font-semibold transition-all cursor-pointer border ${
                isSelected
                  ? getDivisionColor(divKey) + ' bg-bg-main/60 font-bold'
                  : 'border-transparent text-text-muted hover:text-text-main hover:bg-bg-secondary'
              }`}
            >
              {divKey}
            </button>
          );
        })}
      </div>

      {/* Tree Content */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-3">
        {technologies
          .filter((t) => t.division === selectedDivision)
          .map((tech) => {
            const status = getTechStatus(tech);
            const Icon = iconMap[tech.id] || BookOpen;
            const progress = projectProgress[tech.id] || 0;
            const percentage = Math.min((progress / tech.cost) * 100, 100);

            return (
              <motion.div
                key={tech.id}
                whileHover={status === 'available' || status === 'active' ? { scale: 1.01 } : {}}
                whileTap={status === 'available' || status === 'active' ? { scale: 0.99 } : {}}
                onClick={() => {
                  if (status === 'available' || status === 'active') {
                    setActiveProject(tech.id);
                  }
                }}
                className={`relative flex flex-col p-3 rounded-lg border text-left transition-all ${getStatusClasses(
                  status,
                  selectedDivision
                )}`}
              >
                {/* Node Top Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-md bg-bg-main border border-border-custom">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold font-display text-text-main">
                        {tech.name}
                      </h4>
                      <p className="text-[10px] text-text-muted line-clamp-1 mt-0.5">
                        {tech.description}
                      </p>
                    </div>
                  </div>

                  {/* Status Indicator Icon */}
                  <div className="flex-shrink-0">
                    {status === 'unlocked' && (
                      <span className="p-1 rounded-full bg-success-accent/15 border border-success-accent/30 text-success-accent block">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                    {status === 'active' && (
                      <span className="px-2 py-0.5 text-[9px] uppercase font-mono border border-primary-accent bg-primary-accent/15 text-primary-accent rounded font-bold animate-pulse">
                        Active
                      </span>
                    )}
                    {status === 'available' && (
                      <span className="p-1 rounded-full bg-border-custom hover:bg-primary-accent/10 border hover:border-primary-accent/40 text-text-muted hover:text-primary-accent block">
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </span>
                    )}
                    {status === 'locked' && (
                      <span className="p-1 rounded-full bg-bg-main border border-border-custom text-text-muted block">
                        <Lock className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Progress Details when Active/In-Progress */}
                {status === 'active' && (
                  <div className="mt-3 pt-2 border-t border-border-custom/50">
                    <div className="flex justify-between items-center text-[9px] font-mono text-text-muted mb-1.5">
                      <span>Researching Module</span>
                      <span>
                        {progress} / {tech.cost} RU ({Math.round(percentage)}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-bg-main rounded-full overflow-hidden border border-border-custom">
                      <motion.div
                        className="h-full bg-primary-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                )}

                {/* Unspent progress or partial progress shown when not active */}
                {status === 'available' && progress > 0 && (
                  <div className="mt-2.5">
                    <div className="flex justify-between items-center text-[9px] font-mono text-text-muted mb-1">
                      <span>Saved Progress</span>
                      <span>
                        {progress} / {tech.cost} RU
                      </span>
                    </div>
                    <div className="w-full h-1 bg-bg-main rounded-full overflow-hidden border border-border-custom">
                      <div
                        className="h-full bg-secondary-accent/60"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Prerequisite requirements if locked */}
                {status === 'locked' && (
                  <div className="mt-2 flex items-center gap-1 text-[8px] font-mono text-warning-accent uppercase tracking-wider">
                    <span>Requires: </span>
                    <span className="font-semibold">
                      {tech.prerequisites
                        .map((pid) => technologies.find((t) => t.id === pid)?.name)
                        .join(', ')}
                    </span>
                  </div>
                )}

                {/* Unlock trigger notification labels */}
                {tech.unlocks && status !== 'unlocked' && (
                  <div className="absolute bottom-1 right-2 text-[8px] font-mono text-secondary-accent uppercase tracking-wider">
                    Unlocks Stage {tech.unlocks.stage}
                  </div>
                )}
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}
