import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFocusStore } from '../store/useFocusStore';
import { playClick, playOblivionTick, playOblivionSuccess, playOblivionComplete } from '../utils/soundManager';
import { AlertTriangle, Terminal, X, ShieldAlert, CheckCircle2, ChevronRight } from 'lucide-react';

const terminalLinesPool = [
  "Loading shutdown protocols...",
  "Disconnecting research network...",
  "Archiving system logs...",
  "Closing compute nodes...",
  "Detaching GPU clusters...",
  "Suspending AI processes...",
  "Encrypting facility records...",
  "Disabling robotics wing...",
  "Disconnecting neural core...",
  "Final authorization required..."
];

const decommissionLines = [
  "Deleting research archives...",
  "Removing technology records...",
  "Clearing achievement database...",
  "Resetting facility infrastructure...",
  "Restoring initial workspace...",
  "Finalizing shutdown..."
];

const shakeAnimation = {
  shake: {
    x: [0, -10, 10, -10, 10, -5, 5, 0],
    transition: { duration: 0.4 }
  }
};

const getTodayDateString = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export default function ProjectOblivion() {
  const {
    facilityStage,
    totalSessionsCompleted,
    totalFocusTime,
    currentStreak,
    unlockedProjects,
    achievements,
    setOblivionActive,
    devResetAllData
  } = useFocusStore();

  const [step, setStep] = useState('INITIAL'); // 'INITIAL' | 'BOOT' | 'AUTH' | 'DECOMMISSION' | 'DONE' | 'ABORTED'
  const [shutdownReason, setShutdownReason] = useState('');
  const [authKey, setAuthKey] = useState('');
  const [userInput, setUserInput] = useState('');
  const [countdown, setCountdown] = useState(15);
  const [terminalFeed, setTerminalFeed] = useState([]);
  const [authError, setAuthError] = useState(false);
  const [decomProgress, setDecomProgress] = useState(0);
  const [decomLinesShown, setDecomLinesShown] = useState([]);

  // Easter Egg (1% chance) and AI messages
  const [isSelfAware] = useState(() => Math.random() < 0.01);
  const aiMessages = [
    "This facility represents significant effort.",
    "Research data integrity remains stable.",
    "Neural archive remains active.",
    "Current progress trajectory is positive.",
    "Facility shutdown is not recommended."
  ];
  const [aiMessage] = useState(() => aiMessages[Math.floor(Math.random() * aiMessages.length)]);
  
  // Calculate dynamic regret probability based on unlocked progress
  const [regretProb] = useState(() => {
    const calculated = 100 - (achievements.length * 2 + unlockedProjects.length * 3);
    return Math.max(10, Math.min(100, calculated)).toFixed(1);
  });

  const terminalEndRef = useRef(null);

  // Auto scroll terminal log window
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalFeed, decomLinesShown]);

  // Generate random ABC-123 code
  const generateAuthKey = () => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const codeLetters = Array.from({ length: 3 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
    const codeNumbers = Math.floor(Math.random() * 900) + 100;
    return `${codeLetters}-${codeNumbers}`;
  };

  // Step 2: Boot Animation Timer
  useEffect(() => {
    if (step === 'BOOT') {
      const timer = setTimeout(() => {
        setAuthKey(generateAuthKey());
        setStep('AUTH');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // Step 3: Countdown and scrolling terminal log tick
  useEffect(() => {
    if (step === 'AUTH') {
      // Start Countdown Interval
      const countdownInterval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            setStep('ABORTED');
            return 0;
          }
          playOblivionTick();
          return prev - 1;
        });
      }, 1000);

      // Feed terminal lines one-by-one every second
      let lineIdx = 0;
      const logInterval = setInterval(() => {
        if (lineIdx < terminalLinesPool.length) {
          setTerminalFeed(prev => [...prev, `[INIT]: ${terminalLinesPool[lineIdx]}`]);
          lineIdx++;
        } else {
          clearInterval(logInterval);
        }
      }, 1000);

      return () => {
        clearInterval(countdownInterval);
        clearInterval(logInterval);
      };
    }
  }, [step]);

  // Step 4: Decommission progression (0% -> 100% over 3s)
  useEffect(() => {
    if (step === 'DECOMMISSION') {
      // Play deep low decommission hum start
      playOblivionSuccess();

      // Decommission progress bar loader
      const progressInterval = setInterval(() => {
        setDecomProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
              playOblivionComplete();
              setStep('DONE');
            }, 600);
            return 100;
          }
          return prev + 10;
        });
      }, 300);

      // Decommission messages logs
      let logIdx = 0;
      const deLogInterval = setInterval(() => {
        if (logIdx < decommissionLines.length) {
          setDecomLinesShown(prev => [...prev, `[ERASE]: ${decommissionLines[logIdx]}`]);
          logIdx++;
        } else {
          clearInterval(deLogInterval);
        }
      }, 400);

      return () => {
        clearInterval(progressInterval);
        clearInterval(deLogInterval);
      };
    }
  }, [step]);

  // Step 6: Aborted automatic close
  useEffect(() => {
    if (step === 'ABORTED') {
      const timer = setTimeout(() => {
        setOblivionActive(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step, setOblivionActive]);

  const handleReasonSelect = (reason) => {
    playClick();
    setShutdownReason(reason);
    setStep('BOOT');
  };

  const handleAuthorizeSubmit = (e) => {
    if (e) e.preventDefault();
    const cleanInput = userInput.trim().toUpperCase();
    if (cleanInput === authKey) {
      playOblivionSuccess();
      setStep('DECOMMISSION');
    } else {
      setAuthError(true);
      playClick(); // Soft error feedback
      setTimeout(() => setAuthError(false), 800);
    }
  };

  const handleFinalDecommission = () => {
    playOblivionComplete();
    devResetAllData(); // reset Zustand & local storage
    setOblivionActive(false);
  };

  const getProgressBarText = (progress) => {
    const totalBars = 20;
    const filledBars = Math.round((progress / 100) * totalBars);
    const emptyBars = totalBars - filledBars;
    const barString = '█'.repeat(filledBars) + '░'.repeat(emptyBars);
    return `[${barString}] ${progress}%`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070B14]/95 backdrop-blur-md flex items-center justify-center p-4 font-mono text-text-main overflow-y-auto">
      <div className="w-full max-w-xl bg-[#090F1D]/80 border border-red-500/30 rounded-xl p-6 shadow-2xl relative overflow-hidden my-auto">
        {/* red cybernetic ambient glow top */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-500/10 via-red-500 to-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.5)]" />

        {/* STEP 1: INITIAL SHUTDOWN CONFIRMATION */}
        {step === 'INITIAL' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2 text-red-500">
                <AlertTriangle className="w-5 h-5 animate-pulse" />
                <h2 className="text-sm font-bold tracking-widest uppercase">Project Oblivion</h2>
              </div>
              <button
                onClick={() => setOblivionActive(false)}
                className="p-1 rounded hover:bg-bg-secondary text-text-muted hover:text-text-main cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="border border-red-500/20 bg-red-500/5 rounded-lg p-4 mb-5 text-left text-xs leading-relaxed">
              <span className="font-bold text-red-400 block mb-1">FACILITY DECOMMISSION PROTOCOL</span>
              Warning: This action will permanently erase all research progression, stage expansions, streaks, and milestone logs. This procedure cannot be reversed.
            </div>

            {/* Dynamic Statistics Summary */}
            <div className="bg-bg-secondary/60 border border-border-custom rounded-lg p-4 mb-5 text-xs text-left">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block mb-3 font-semibold border-b border-border-custom/50 pb-1.5">
                Current Asset Valuation
              </span>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                <div className="flex justify-between">
                  <span className="text-text-muted">Facility Level:</span>
                  <span className="font-bold text-text-main">Stage {facilityStage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Focus Sessions:</span>
                  <span className="font-bold text-text-main">{totalSessionsCompleted}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Focus Hours:</span>
                  <span className="font-bold text-text-main">{(totalFocusTime / 60).toFixed(1)}h</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Current Streak:</span>
                  <span className="font-bold text-text-main">{currentStreak} Days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Projects Completed:</span>
                  <span className="font-bold text-text-main">{unlockedProjects.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Milestones Earned:</span>
                  <span className="font-bold text-text-main">{achievements.length}</span>
                </div>
              </div>
            </div>

            {/* AI Core status and messages */}
            <div className="bg-bg-secondary/30 border border-border-custom rounded-lg p-4 mb-6 text-xs text-left">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">AI Core Diagnostic</span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${isSelfAware ? 'bg-red-500/15 border border-red-500 text-red-500 animate-pulse' : 'bg-green-500/10 border border-green-500/30 text-green-400'}`}>
                  {isSelfAware ? 'SELF AWARE' : 'ONLINE'}
                </span>
              </div>
              <p className="text-text-main italic text-xs leading-relaxed pl-2 border-l border-primary-accent/40">
                {isSelfAware ? (
                  `"I would prefer not to be deleted."`
                ) : (
                  `"The facility has been operational for ${(totalFocusTime / 60).toFixed(1)} hours. The research archive contains ${unlockedProjects.length} completed projects. ${aiMessage} Probability of future regret: ${regretProb}%."`
                )}
              </p>
            </div>

            {/* Action buttons (First Confirmation Step) */}
            <div className="text-left">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block mb-3 font-semibold">
                Reason for Shutdown
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {['FRESH START', 'TESTING PURPOSES', 'CHANGING DIRECTION'].map((reason) => (
                  <button
                    key={reason}
                    onClick={() => handleReasonSelect(reason)}
                    className="py-2.5 px-3 rounded-lg border border-border-custom hover:border-red-500 bg-bg-secondary hover:bg-red-500/5 text-xs text-text-main font-semibold hover:text-red-400 transition-colors cursor-pointer text-center"
                  >
                    {reason}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 2: TRANSITION BOOT LOADER */}
        {step === 'BOOT' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-12 flex flex-col items-center justify-center gap-4"
          >
            <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
            <h3 className="text-red-500 font-bold uppercase tracking-widest text-xs animate-pulse">
              AUTHORIZATION REQUIRED
            </h3>
            <span className="text-[10px] text-text-muted">Loading decommissioning terminal console...</span>
          </motion.div>
        )}

        {/* STEP 3: AUTHORIZATION INPUT SCREEN */}
        {step === 'AUTH' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-left space-y-4"
          >
            <div className="flex items-center justify-between border-b border-border-custom/50 pb-2.5">
              <div className="flex items-center gap-1.5 text-red-500">
                <Terminal className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Decommission Terminal</span>
              </div>
              <span className="text-xs font-mono font-bold text-red-400 animate-pulse bg-red-500/10 border border-red-500/20 px-2.5 py-0.5 rounded">
                T-{countdown}s
              </span>
            </div>

            {/* Scrolling terminal output */}
            <div className="bg-bg-main border border-border-custom rounded-lg p-3 h-36 overflow-y-auto font-mono text-[10px] text-terminal-green space-y-1 scrollbar-thin">
              {terminalFeed.map((line, i) => (
                <div key={i} className="leading-relaxed">
                  <span className="text-text-muted select-none">&gt; </span>
                  {line}
                </div>
              ))}
              <div className="flex items-center gap-1">
                <span className="text-text-muted select-none">&gt; </span>
                <span>listening for authorization keys...</span>
                <span className="w-1.5 h-3 bg-terminal-green animate-pulse" />
              </div>
              <div ref={terminalEndRef} />
            </div>

            {/* Auth Code display */}
            <div className="bg-bg-secondary border border-border-custom rounded-lg p-4 text-center">
              <span className="text-[9px] text-text-muted uppercase tracking-widest block mb-1">
                SYSTEM DECOMMISSION KEY
              </span>
              <span className="text-lg font-bold tracking-widest text-red-400 font-mono select-all">
                {authKey}
              </span>
            </div>

            {/* Input Form */}
            <motion.form
              onSubmit={handleAuthorizeSubmit}
              animate={authError ? "shake" : ""}
              variants={shakeAnimation}
              className="flex flex-col gap-2.5"
            >
              <label className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                Type exact key to authorize
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. ABC-123"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  className={`flex-1 bg-bg-main border rounded-lg px-3 py-2 text-sm text-text-main focus:outline-none uppercase font-mono ${
                    authError ? 'border-red-500 text-red-400' : 'border-border-custom focus:border-red-500'
                  }`}
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold rounded-lg font-display transition-colors cursor-pointer"
                >
                  AUTHORIZE
                </button>
              </div>
              {authError && (
                <span className="text-[10px] text-red-500 font-bold block mt-1">
                  * Key rejected. Identity verification failed.
                </span>
              )}
            </motion.form>
          </motion.div>
        )}

        {/* STEP 4: DECOMMISSION PROGRESS */}
        {step === 'DECOMMISSION' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-left space-y-4"
          >
            <div className="flex items-center gap-1.5 text-red-500 border-b border-border-custom/50 pb-2.5">
              <Terminal className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Erasing Database</span>
            </div>

            {/* Decommission terminal */}
            <div className="bg-bg-main border border-border-custom rounded-lg p-3 h-36 overflow-y-auto font-mono text-[10px] text-red-400 space-y-1 scrollbar-thin">
              {decomLinesShown.map((line, i) => (
                <div key={i} className="leading-relaxed">
                  <span className="text-text-muted select-none">&gt; </span>
                  {line}
                </div>
              ))}
              <div className="flex items-center gap-1">
                <span className="text-text-muted select-none">&gt; </span>
                <span className="animate-pulse">wiping memory nodes...</span>
                <span className="w-1.5 h-3 bg-red-400 animate-pulse" />
              </div>
              <div ref={terminalEndRef} />
            </div>

            {/* Progress Bar Widget */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-text-muted uppercase font-mono">
                <span>Facility Shutdown Progress</span>
                <span className="font-bold text-red-400">{decomProgress}%</span>
              </div>
              <div className="text-xs font-mono font-bold text-red-400 bg-bg-main border border-border-custom/60 p-2.5 rounded-lg select-none">
                {getProgressBarText(decomProgress)}
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 5: DECOMMISSION COMPLETED SCREEN */}
        {step === 'DONE' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-6 text-center space-y-5"
          >
            <div className="w-12 h-12 bg-red-500/10 border border-red-500 rounded-full flex items-center justify-center mx-auto text-red-500 mb-2">
              <ShieldAlert className="w-6 h-6 fill-current" />
            </div>
            <div className="space-y-1">
              <h3 className="text-red-500 font-bold tracking-widest uppercase text-sm">
                Project Oblivion Complete
              </h3>
              <p className="text-xs text-text-main">
                Facility Successfully Decommissioned
              </p>
            </div>

            <div className="py-2.5 border-y border-border-custom max-w-xs mx-auto text-xs text-text-muted leading-relaxed">
              Welcome Back, Researcher.<br />
              <span className="text-text-main font-semibold">A new journey begins.</span>
            </div>

            <button
              onClick={handleFinalDecommission}
              className="px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold text-xs rounded-lg font-display tracking-wider transition-colors cursor-pointer shadow-lg hover:shadow-red-500/25"
            >
              BEGIN AGAIN
            </button>
          </motion.div>
        )}

        {/* STEP 6: TIMEOUT / ABORTED */}
        {step === 'ABORTED' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-10 text-center space-y-4"
          >
            <div className="w-12 h-12 bg-green-500/10 border border-green-500 rounded-full flex items-center justify-center mx-auto text-green-400 mb-2">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-green-400 font-bold tracking-widest uppercase text-xs">
                Decommission Aborted
              </h3>
              <p className="text-xs text-text-muted">
                Authorization Window Expired
              </p>
            </div>
            <div className="text-[10px] text-text-muted max-w-xs mx-auto italic">
              "AI Core maintains operational status. No research archives were erased."
            </div>
            <div className="text-[9px] text-text-muted animate-pulse">
              Returning to diagnostics dashboard...
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
