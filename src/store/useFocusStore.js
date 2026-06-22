import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { technologies } from '../utils/techData';
import { setMuted, playClick, playStart, playComplete, playUpgrade, playNotification } from '../utils/soundManager';

const getTodayDateString = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const defaultMissions = [
  { id: 'm1', text: "Complete 2 Focus Sessions", type: "session_complete", target: 2, current: 0, reward: 100, completed: false },
  { id: 'm2', text: "Focus for 50 Minutes", type: "focus_time", target: 50, current: 0, reward: 200, completed: false },
  { id: 'm3', text: "Complete 2 Breaks", type: "break_complete", target: 2, current: 0, reward: 75, completed: false }
];

const allMissionsPool = [
  { text: "Complete 3 Focus Sessions", type: "session_complete", target: 3, reward: 150 },
  { text: "Focus for 90 Minutes", type: "focus_time", target: 90, reward: 300 },
  { text: "Complete 2 Breaks", type: "break_complete", target: 2, reward: 75 },
  { text: "Complete 1 Research Project", type: "research_complete", target: 1, reward: 250 },
  { text: "Earn 100 Research Units", type: "earn_units", target: 100, reward: 100 },
  { text: "Complete 1 Long Break", type: "long_break_complete", target: 1, reward: 100 },
  { text: "Focus for 25 Minutes", type: "focus_time", target: 25, reward: 75 }
];

const achievementsList = [
  { id: "first_session", name: "First Session", description: "Complete your first focus session.", icon: "Check" },
  { id: "deep_focus", name: "Deep Focus", description: "Complete a focus session of 45+ minutes.", icon: "Zap" },
  { id: "research_apprentice", name: "Research Apprentice", description: "Unlock your first technology.", icon: "BookOpen" },
  { id: "lead_scientist", name: "Lead Scientist", description: "Unlock 5 technologies.", icon: "Binary" },
  { id: "chief_architect", name: "Chief Architect", description: "Unlock 10 technologies.", icon: "Cpu" },
  { id: "streak_master", name: "Streak Master", description: "Maintain a 7-day focus streak.", icon: "Calendar" },
  { id: "forge_master", name: "Forge Master", description: "Complete 100 total focus sessions.", icon: "Flame" },
  { id: "quantum_leap", name: "Quantum Leap", description: "Research Quantum Computing.", icon: "Atom" },
  { id: "industrial_revolution", name: "Industrial Revolution", description: "Research Synthetic Researchers.", icon: "Bot" },
  { id: "agi_pioneer", name: "AGI Pioneer", description: "Achieve Artificial General Intelligence.", icon: "Sparkles" }
];

export const useFocusStore = create()(
  persist(
    (set, get) => ({
      // --- Timer Settings ---
      focusMinutes: 25,
      breakMinutes: 5,
      longBreakMinutes: 15,
      
      // --- Timer State ---
      currentTime: 25 * 60, // in seconds
      isActive: false,
      isPaused: false,
      mode: 'focus', // 'focus' | 'shortBreak' | 'longBreak'
      totalSessionsCompleted: 0,
      
      // --- Progress State ---
      researchUnits: 0,
      activeProject: null, // tech ID
      unlockedProjects: [], // list of tech IDs
      projectProgress: {}, // map of { techId: progressAmount }
      facilityStage: 1,
      
      // --- Logs, Missions, & Achievements ---
      researchLogs: [
        { text: "System Bootloaded. Undergound terminal initialized. Current Stage: The Garage.", timestamp: new Date().toLocaleTimeString(), id: 'initial-log' }
      ],
      dailyMissions: defaultMissions,
      achievements: [], // list of unlocked achievement IDs
      
      // --- Stats ---
      totalFocusTime: 0, // in minutes
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: "",
      dailyHistory: {}, // { 'YYYY-MM-DD': minutesFocused }
      
      // --- App Settings & Notifications ---
      soundEnabled: true,
      ambientModeEnabled: true,
      notifications: [], // array of { id, message, type }
      oblivionActive: false,

      // --- Actions ---
      
      // Timer Core Actions
      startTimer: () => {
        playStart();
        set({ isActive: true, isPaused: false });
      },
      
      pauseTimer: () => {
        playClick();
        set({ isPaused: true });
      },
      
      resumeTimer: () => {
        playClick();
        set({ isPaused: false });
      },
      
      resetTimer: () => {
        playClick();
        const { mode, focusMinutes, breakMinutes, longBreakMinutes } = get();
        let targetTime = focusMinutes * 60;
        if (mode === 'shortBreak') targetTime = breakMinutes * 60;
        if (mode === 'longBreak') targetTime = longBreakMinutes * 60;
        set({ isActive: false, isPaused: false, currentTime: targetTime });
      },
      
      skipBreak: () => {
        playClick();
        const { focusMinutes } = get();
        set({
          mode: 'focus',
          isActive: false,
          isPaused: false,
          currentTime: focusMinutes * 60
        });
        get().addNotification("Break skipped. Ready to focus.", "info");
      },

      tick: () => {
        const { currentTime, isActive, isPaused, mode } = get();
        if (!isActive || isPaused) return;

        if (currentTime > 1) {
          set({ currentTime: currentTime - 1 });
        } else {
          // Timer finished!
          set({ currentTime: 0, isActive: false });
          get().handleSessionCompletion();
        }
      },

      handleSessionCompletion: () => {
        const { mode, focusMinutes, breakMinutes, longBreakMinutes } = get();
        const today = getTodayDateString();

        if (mode === 'focus') {
          playComplete();
          const earnedRU = focusMinutes; // RU equals focus duration
          
          set(state => {
            const nextHistory = { ...state.dailyHistory };
            nextHistory[today] = (nextHistory[today] || 0) + focusMinutes;

            const nextSessions = state.totalSessionsCompleted + 1;
            const nextTotalMinutes = state.totalFocusTime + focusMinutes;

            return {
              totalSessionsCompleted: nextSessions,
              totalFocusTime: nextTotalMinutes,
              dailyHistory: nextHistory,
              mode: 'shortBreak', // automatically go to break
              currentTime: breakMinutes * 60
            };
          });

          // Check streak on focus completion
          get().updateStreak();
          // Add RU
          get().addResearchUnits(earnedRU);
          get().addNotification(`Focus Session Complete! Earned +${earnedRU} RU`, "success");

          // Trigger mission progress
          get().triggerDailyMissionProgress('session_complete', 1);
          get().triggerDailyMissionProgress('focus_time', focusMinutes);

          // Check achievements
          get().checkAchievements();

        } else {
          // Break finished
          playNotification();
          const nextMode = 'focus';
          set({
            mode: nextMode,
            currentTime: focusMinutes * 60
          });
          get().addNotification("Break complete. Time to start the next research phase.", "info");

          // Trigger mission progress
          get().triggerDailyMissionProgress('break_complete', 1);
          if (mode === 'longBreak') {
            get().triggerDailyMissionProgress('long_break_complete', 1);
          }
        }
      },

      updateStreak: () => {
        const today = getTodayDateString();
        const { lastActiveDate, currentStreak, longestStreak, dailyHistory } = get();
        
        if (lastActiveDate === today) return; // already calculated for today

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

        let nextStreak = currentStreak;
        if (lastActiveDate === yesterdayStr) {
          nextStreak += 1;
        } else if (lastActiveDate === "") {
          nextStreak = 1;
        } else {
          // Check if there was study yesterday
          if (dailyHistory[yesterdayStr]) {
            nextStreak += 1;
          } else {
            nextStreak = 1; // streak broke, reset to 1 since they completed a session today
          }
        }

        const nextLongest = Math.max(longestStreak, nextStreak);
        set({
          currentStreak: nextStreak,
          longestStreak: nextLongest,
          lastActiveDate: today
        });
      },

      // Research Progression Actions
      setActiveProject: (techId) => {
        playClick();
        const { activeProject } = get();
        if (activeProject === techId) {
          set({ activeProject: null });
          get().addNotification("Research project paused (disengaged).", "info");
          return;
        }

        const tech = technologies.find(t => t.id === techId);
        if (!tech) return;

        // Verify if prerequisites are met
        const { unlockedProjects } = get();
        const met = tech.prerequisites.every(p => unlockedProjects.includes(p));
        if (!met) {
          get().addNotification("Core dependencies not met for this project.", "warning");
          return;
        }

        set({ activeProject: techId });
        get().addNotification(`Active project set: ${tech.name}`, "info");
      },

      addResearchUnits: (amount) => {
        const { activeProject, projectProgress, unlockedProjects } = get();
        
        set(state => ({ researchUnits: state.researchUnits + amount }));
        get().triggerDailyMissionProgress('earn_units', amount);

        if (activeProject) {
          const tech = technologies.find(t => t.id === activeProject);
          const currentProg = projectProgress[activeProject] || 0;
          const target = tech.cost;
          const added = Math.min(amount, target - currentProg);
          const nextProg = currentProg + added;

          set(state => {
            const nextProgress = { ...state.projectProgress };
            nextProgress[activeProject] = nextProg;
            return { projectProgress: nextProgress };
          });

          if (nextProg >= target) {
            get().completeResearch(activeProject);
          }
        }
      },

      completeResearch: (techId) => {
        playUpgrade(); // Play futuristic chime
        const tech = technologies.find(t => t.id === techId);
        if (!tech) return;

        set(state => {
          const nextUnlocked = [...state.unlockedProjects, techId];
          const nextLogs = [
            ...state.researchLogs,
            ...tech.logs.map((logText, i) => ({
              id: `${techId}-log-${i}-${Date.now()}`,
              text: `[SYSTEM LOG]: ${logText}`,
              timestamp: new Date().toLocaleTimeString()
            }))
          ];

          // Check if this project unlocks a new facility stage
          let nextStage = state.facilityStage;
          if (tech.unlocks && tech.unlocks.stage > state.facilityStage) {
            nextStage = tech.unlocks.stage;
          }

          return {
            unlockedProjects: nextUnlocked,
            researchLogs: nextLogs,
            activeProject: null,
            facilityStage: nextStage
          };
        });

        get().addNotification(`Technology Breakthrough: ${tech.name}!`, "success");
        if (tech.unlocks && tech.unlocks.stage) {
          get().addNotification(`Facility Expanded: Stage ${tech.unlocks.stage} (${tech.unlocks.label})`, "success");
        }

        // Trigger mission and achievement checks
        get().triggerDailyMissionProgress('research_complete', 1);
        get().checkAchievements();
      },

      // Daily Missions Engine
      generateDailyMissions: () => {
        const today = getTodayDateString();
        const { lastActiveDate } = get();
        
        // Reset daily focus stats if date changes
        if (lastActiveDate !== today) {
          // Select 3 random missions from pool
          const pool = [...allMissionsPool];
          const shuffled = pool.sort(() => 0.5 - Math.random());
          const selected = shuffled.slice(0, 3).map((item, idx) => ({
            id: `m-${idx}-${Date.now()}`,
            text: item.text,
            type: item.type,
            target: item.target,
            current: 0,
            reward: item.reward,
            completed: false
          }));

          set({
            dailyMissions: selected,
            // Keep lastActiveDate updated
          });
        }
      },

      triggerDailyMissionProgress: (type, amount) => {
        set(state => {
          const updatedMissions = state.dailyMissions.map(m => {
            if (m.type === type && !m.completed) {
              const nextVal = Math.min(m.current + amount, m.target);
              const completedNow = nextVal >= m.target;
              if (completedNow) {
                // Instantly grant reward units in state addition
                setTimeout(() => {
                  get().addResearchUnits(m.reward);
                  get().addNotification(`Daily Mission Complete! +${m.reward} RU`, "success");
                  playNotification();
                }, 50);
              }
              return { ...m, current: nextVal, completed: completedNow || m.completed };
            }
            return m;
          });
          return { dailyMissions: updatedMissions };
        });
      },

      // Achievements Engine
      claimAchievement: (achId) => {
        const ach = achievementsList.find(a => a.id === achId);
        if (!ach) return;

        set(state => {
          if (state.achievements.includes(achId)) return {};
          playComplete();
          return {
            achievements: [...state.achievements, achId],
            researchLogs: [
              ...state.researchLogs,
              {
                id: `ach-log-${achId}-${Date.now()}`,
                text: `[ACHIEVEMENT UNLOCKED]: ${ach.name} - ${ach.description}`,
                timestamp: new Date().toLocaleTimeString()
              }
            ]
          };
        });

        get().addNotification(`Achievement Earned: ${ach.name}`, "warning");
      },

      checkAchievements: () => {
        const {
          totalSessionsCompleted,
          totalFocusTime,
          unlockedProjects,
          currentStreak,
          achievements
        } = get();

        const claim = (id) => {
          if (!achievements.includes(id)) {
            get().claimAchievement(id);
          }
        };

        if (totalSessionsCompleted >= 1) claim("first_session");
        if (totalSessionsCompleted >= 100) claim("forge_master");
        
        // Deep Focus: check history for a single session > 45 mins.
        // Or if we check custom session durations, we can set a flag.
        // For safety, let's claim if totalFocusTime > 0 and focusMinutes >= 45.
        const { focusMinutes } = get();
        if (totalSessionsCompleted >= 1 && focusMinutes >= 45) claim("deep_focus");

        if (unlockedProjects.length >= 1) claim("research_apprentice");
        if (unlockedProjects.length >= 5) claim("lead_scientist");
        if (unlockedProjects.length >= 10) claim("chief_architect");

        if (currentStreak >= 7) claim("streak_master");

        if (unlockedProjects.includes("quantum_comp")) claim("quantum_leap");
        if (unlockedProjects.includes("synthetic_researchers")) claim("industrial_revolution");
        if (unlockedProjects.includes("agi")) claim("agi_pioneer");
      },

      // Notifications Engine
      addNotification: (message, type = 'info') => {
        const id = `notif-${Date.now()}-${Math.random()}`;
        set(state => ({
          notifications: [...state.notifications, { id, message, type }]
        }));
        setTimeout(() => {
          set(state => ({
            notifications: state.notifications.filter(n => n.id !== id)
          }));
        }, 5000);
      },

      removeNotification: (id) => {
        set(state => ({
          notifications: state.notifications.filter(n => n.id !== id)
        }));
      },

      // Settings and Developer Helpers
      toggleSound: () => {
        const next = !get().soundEnabled;
        set({ soundEnabled: next });
        setMuted(!next);
        playClick();
      },

      toggleAmbient: () => {
        playClick();
        set(state => ({ ambientModeEnabled: !state.ambientModeEnabled }));
      },

      updateSettings: (focus, breakM, longB) => {
        const { mode } = get();
        let targetTime = focus * 60;
        if (mode === 'shortBreak') targetTime = breakM * 60;
        if (mode === 'longBreak') targetTime = longB * 60;

        set({
          focusMinutes: focus,
          breakMinutes: breakM,
          longBreakMinutes: longB,
          currentTime: targetTime,
          isActive: false,
          isPaused: false
        });
        get().addNotification("Focus timings updated.", "info");
      },

      // --- DEVELOPER PANEL HELPERS ---
      devAddResearchUnits: (amount) => {
        get().addResearchUnits(amount);
      },
      devUnlockAllTech: () => {
        technologies.forEach(tech => {
          if (!get().unlockedProjects.includes(tech.id)) {
            get().completeResearch(tech.id);
          }
        });
      },
      devResetAllData: () => {
        set({
          researchUnits: 0,
          unlockedProjects: [],
          projectProgress: {},
          facilityStage: 1,
          totalSessionsCompleted: 0,
          totalFocusTime: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastActiveDate: "",
          dailyHistory: {},
          achievements: [],
          activeProject: null,
          currentTime: get().focusMinutes * 60,
          isActive: false,
          isPaused: false,
          researchLogs: [
            { text: "System Bootloaded. Undergound terminal initialized. Current Stage: The Garage.", timestamp: new Date().toLocaleTimeString(), id: 'initial-log' }
          ]
        });
        get().generateDailyMissions();
        get().addNotification("All systems reset to Stage 1.", "warning");
      },
      setOblivionActive: (active) => {
        set({ oblivionActive: active });
      }
    }),
    {
      name: 'focus-forge-storage',
      partialize: (state) => ({
        focusMinutes: state.focusMinutes,
        breakMinutes: state.breakMinutes,
        longBreakMinutes: state.longBreakMinutes,
        totalSessionsCompleted: state.totalSessionsCompleted,
        researchUnits: state.researchUnits,
        activeProject: state.activeProject,
        unlockedProjects: state.unlockedProjects,
        projectProgress: state.projectProgress,
        facilityStage: state.facilityStage,
        researchLogs: state.researchLogs,
        dailyMissions: state.dailyMissions,
        achievements: state.achievements,
        totalFocusTime: state.totalFocusTime,
        currentStreak: state.currentStreak,
        longestStreak: state.longestStreak,
        lastActiveDate: state.lastActiveDate,
        dailyHistory: state.dailyHistory,
        soundEnabled: state.soundEnabled,
        ambientModeEnabled: state.ambientModeEnabled
      }),
      onRehydrateStorage: () => (state) => {
        // Initialize sound manager muted state after rehydration
        if (state) {
          setMuted(!state.soundEnabled);
          state.generateDailyMissions();
        }
      }
    }
  )
);
export { achievementsList };
