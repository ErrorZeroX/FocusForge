import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFocusStore } from './store/useFocusStore';
import { technologies } from './utils/techData';
import AmbientRain from './components/AmbientRain';
import Timer from './components/Timer';
import TechTree from './components/TechTree';
import FacilityVisualizer from './components/FacilityVisualizer';
import ResearchLogs from './components/ResearchLogs';
import MissionsPanel from './components/MissionsPanel';
import MilestonesPanel from './components/MilestonesPanel';
import StatsPanel from './components/StatsPanel';
import ProjectOblivion from './components/ProjectOblivion';
import { Atom, Award, Info, X, Zap, Cpu } from 'lucide-react';

export default function App() {
  const {
    tick,
    notifications,
    removeNotification,
    facilityStage,
    activeProject,
    projectProgress,
    unlockedProjects,
    oblivionActive
  } = useFocusStore();

  // Core Timer Ticker loop
  useEffect(() => {
    const timerInterval = setInterval(() => {
      tick();
    }, 1000);
    return () => clearInterval(timerInterval);
  }, [tick]);

  // Determine User Rank based on stage
  const getRank = (stage) => {
    switch (stage) {
      case 1: return "Apprentice Researcher";
      case 2: return "ML Systems Technician";
      case 3: return "Infrastructure Engineer";
      case 4: return "Deep Learning Specialist";
      case 5: return "Autonomous Systems Lead";
      case 6: return "Director of Operations";
      case 7: return "AGI Core Architect";
      default: return "Lead Scientist";
    }
  };

  const getRankColor = (stage) => {
    if (stage <= 2) return "text-text-muted border-border-custom bg-bg-secondary";
    if (stage <= 4) return "text-secondary-accent border-secondary-accent/30 bg-secondary-accent/5";
    if (stage <= 6) return "text-primary-accent border-primary-accent/30 bg-primary-accent/5";
    return "text-warning-accent border-warning-accent/30 bg-warning-accent/5 animate-pulse";
  };

  const getActiveProjectDetails = () => {
    if (!activeProject) return null;
    const tech = technologies.find(t => t.id === activeProject);
    const prog = projectProgress[activeProject] || 0;
    const pct = Math.min((prog / tech.cost) * 100, 100);
    return { name: tech.name, progress: prog, cost: tech.cost, percentage: pct };
  };

  const activeProj = getActiveProjectDetails();

  return (
    <div className="relative min-h-screen bg-bg-main text-text-main font-sans overflow-x-hidden flex flex-col pb-8 z-10 selection:bg-primary-accent selection:text-white">
      {/* Canvas-Based Rain Effect */}
      <AmbientRain />

      {/* TOP NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 w-full border-b border-border-custom bg-bg-main/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo Title */}
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-primary-accent/15 border border-primary-accent/30 rounded-lg text-primary-accent shadow-lg shadow-primary-accent/15">
              <Atom className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-bold font-display tracking-tight text-text-main m-0 leading-none">
                FocusForge
              </h1>
              <span className="text-[10px] text-text-muted font-mono tracking-widest uppercase">
                Underground Facility v1.0.8
              </span>
            </div>
          </div>

          {/* Active Research Status Header (Desktop Only) */}
          <div className="hidden md:flex items-center gap-3 bg-bg-secondary border border-border-custom rounded-lg px-4 py-1.5 max-w-sm lg:max-w-md flex-1">
            <Cpu className="w-4 h-4 text-secondary-accent flex-shrink-0" />
            <div className="flex-1 text-left text-xs min-w-0">
              {activeProj ? (
                <>
                  <div className="flex justify-between font-mono mb-0.5">
                    <span className="text-text-main truncate font-semibold">{activeProj.name}</span>
                    <span className="text-secondary-accent font-bold">{Math.round(activeProj.percentage)}%</span>
                  </div>
                  <div className="w-full h-1 bg-bg-main rounded-full overflow-hidden border border-border-custom/50">
                    <div className="h-full bg-secondary-accent" style={{ width: `${activeProj.percentage}%` }} />
                  </div>
                </>
              ) : (
                <span className="text-text-muted italic">No active research project. Choose one from the tech tree below.</span>
              )}
            </div>
          </div>

          {/* User Rank Card */}
          <div className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold flex items-center gap-2 ${getRankColor(facilityStage)}`}>
            <Award className="w-4 h-4" />
            <span>{getRank(facilityStage)}</span>
          </div>

        </div>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex-1 flex flex-col gap-6 relative z-10">
        
        {/* Active Research Status (Mobile Header) */}
        {activeProj && (
          <div className="md:hidden flex items-center gap-3 bg-bg-secondary border border-border-custom rounded-lg px-4 py-2 text-left">
            <Cpu className="w-4 h-4 text-secondary-accent" />
            <div className="flex-1 text-xs">
              <div className="flex justify-between font-mono mb-1">
                <span className="text-text-main truncate font-semibold">{activeProj.name}</span>
                <span className="text-secondary-accent font-bold">{Math.round(activeProj.percentage)}%</span>
              </div>
              <div className="w-full h-1 bg-bg-main rounded-full overflow-hidden">
                <div className="h-full bg-secondary-accent" style={{ width: `${activeProj.percentage}%` }} />
              </div>
            </div>
          </div>
        )}

        {/* 3-COLUMN DASHBOARD LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Column 1: Pomodoro Controls (Left - 3/12 width) */}
          <section className="lg:col-span-3 flex flex-col h-full min-h-[460px]">
            <Timer />
          </section>

          {/* Column 2: Research Progress & Tech Tree (Center - 5/12 width) */}
          <section className="lg:col-span-5 flex flex-col h-full min-h-[460px]">
            <TechTree />
          </section>

          {/* Column 3: Facility Visualizer (Right - 4/12 width) */}
          <section className="lg:col-span-4 flex flex-col h-full min-h-[460px]">
            <FacilityVisualizer />
          </section>

        </div>

        {/* BOTTOM SECTION - Row 1: Analytics (7/12) & Daily Operations (5/12) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <section className="xl:col-span-7 flex flex-col h-full">
            <StatsPanel />
          </section>
          <section className="xl:col-span-5 flex flex-col h-full">
            <MissionsPanel />
          </section>
        </div>

        {/* BOTTOM SECTION - Row 2: Facility Milestones (7/12) & Terminal (5/12) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <section className="xl:col-span-7 flex flex-col h-full">
            <MilestonesPanel />
          </section>
          <section className="xl:col-span-5 flex flex-col h-full">
            <ResearchLogs />
          </section>
        </div>

      </main>

      {/* FLOATING TOAST NOTIFICATION CONTAINER */}
      <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {notifications.map((notif) => {
            let icon = <Info className="w-4 h-4 text-blue-400" />;
            let borderTheme = "border-blue-500 bg-blue-500/10 text-blue-200";
            if (notif.type === 'success') {
              icon = <Zap className="w-4 h-4 text-green-400" />;
              borderTheme = "border-success-accent bg-success-accent/15 text-green-200";
            } else if (notif.type === 'warning') {
              icon = <Info className="w-4 h-4 text-yellow-400" />;
              borderTheme = "border-warning-accent bg-warning-accent/15 text-yellow-200";
            }

            return (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: 50, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: 50, scale: 0.9 }}
                className={`p-3.5 rounded-lg border backdrop-blur-md shadow-lg flex items-center justify-between gap-3 pointer-events-auto ${borderTheme}`}
              >
                <div className="flex items-center gap-2">
                  {icon}
                  <span className="text-xs font-mono font-medium">{notif.message}</span>
                </div>
                <button
                  onClick={() => removeNotification(notif.id)}
                  className="hover:opacity-70 p-0.5 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* DECOMMISSION OVERLAY MODAL */}
      <AnimatePresence>
        {oblivionActive && <ProjectOblivion />}
      </AnimatePresence>

    </div>
  );
}
