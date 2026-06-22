import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFocusStore } from '../store/useFocusStore';
import { Play, Pause, RotateCcw, SkipForward, Settings, Volume2, VolumeX, Eye, EyeOff, Wrench, Plus, CheckSquare, Trash } from 'lucide-react';

export default function Timer() {
  const {
    currentTime,
    isActive,
    isPaused,
    mode,
    focusMinutes,
    breakMinutes,
    longBreakMinutes,
    soundEnabled,
    ambientModeEnabled,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    skipBreak,
    toggleSound,
    toggleAmbient,
    updateSettings,
    researchUnits,
    facilityStage,
    setOblivionActive
  } = useFocusStore();

  const [showSettings, setShowSettings] = useState(false);
  const [customFocus, setCustomFocus] = useState(focusMinutes);
  const [customBreak, setCustomBreak] = useState(breakMinutes);
  const [customLong, setCustomLong] = useState(longBreakMinutes);

  // Calculate percentage remaining for circular progress
  const totalSeconds = (mode === 'focus' ? focusMinutes : mode === 'shortBreak' ? breakMinutes : longBreakMinutes) * 60;
  const percentage = totalSeconds > 0 ? (currentTime / totalSeconds) : 0;
  const strokeDashoffset = 2 * Math.PI * 90 * (1 - percentage);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSaveSettings = () => {
    updateSettings(Number(customFocus), Number(customBreak), Number(customLong));
    setShowSettings(false);
  };

  const getModeLabel = () => {
    if (mode === 'focus') return 'Focus Phase';
    if (mode === 'shortBreak') return 'Short Break';
    return 'Long Break';
  };

  const getModeColor = () => {
    if (mode === 'focus') return 'text-primary-accent border-primary-accent/30 bg-primary-accent/5';
    if (mode === 'shortBreak') return 'text-secondary-accent border-secondary-accent/30 bg-secondary-accent/5';
    return 'text-success-accent border-success-accent/30 bg-success-accent/5';
  };

  return (
    <div className="flex flex-col items-center bg-bg-card border border-border-custom rounded-xl p-6 neon-glow-purple relative overflow-hidden h-full">
      {/* Background Tech Line Grid Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      {/* Mode Indicator Pill */}
      <motion.div
        key={mode}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`px-4 py-1.5 rounded-full border text-xs font-semibold tracking-wider font-display uppercase mb-6 ${getModeColor()}`}
      >
        {getModeLabel()}
      </motion.div>

      {/* Circular Progress + Digital Clock */}
      <div className="relative w-56 h-56 flex items-center justify-center mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="112"
            cy="112"
            r="90"
            className="stroke-bg-secondary fill-transparent"
            strokeWidth="8"
          />
          <motion.circle
            cx="112"
            cy="112"
            r="90"
            className="fill-transparent stroke-current"
            strokeWidth="8"
            strokeDasharray={2 * Math.PI * 90}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.3, ease: "linear" }}
            style={{
              color: mode === 'focus' ? '#8B5CF6' : mode === 'shortBreak' ? '#06B6D4' : '#10B981',
              strokeLinecap: 'round'
            }}
          />
        </svg>

        <div className="absolute flex flex-col items-center select-none">
          <span className="text-4xl font-bold font-mono tracking-wider text-text-main neon-text-purple">
            {formatTime(currentTime)}
          </span>
          <span className="text-[10px] text-text-muted font-display tracking-widest uppercase mt-1">
            {isActive ? (isPaused ? 'Paused' : 'Active') : 'Standby'}
          </span>
        </div>
      </div>

      {/* Primary Timer Controls */}
      <div className="flex items-center gap-4 mb-6 z-10">
        {/* Reset */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetTimer}
          className="p-3 rounded-lg border border-border-custom bg-bg-secondary hover:bg-bg-card text-text-muted hover:text-text-main transition-colors cursor-pointer"
          title="Reset Timer"
        >
          <RotateCcw className="w-5 h-5" />
        </motion.button>

        {/* Start / Pause / Resume */}
        {!isActive ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startTimer}
            className="px-6 py-3 rounded-lg bg-primary-accent hover:bg-primary-accent/90 text-white font-display font-semibold shadow-lg hover:shadow-primary-accent/30 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Engage</span>
          </motion.button>
        ) : isPaused ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resumeTimer}
            className="px-6 py-3 rounded-lg bg-secondary-accent hover:bg-secondary-accent/90 text-bg-main font-display font-semibold shadow-lg hover:shadow-secondary-accent/30 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Resume</span>
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={pauseTimer}
            className="px-6 py-3 rounded-lg bg-bg-secondary border border-border-custom hover:bg-bg-card text-text-main font-display font-semibold shadow-lg transition-all flex items-center gap-2 cursor-pointer"
          >
            <Pause className="w-5 h-5 fill-current" />
            <span>Pause</span>
          </motion.button>
        )}

        {/* Skip Break */}
        {mode !== 'focus' && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={skipBreak}
            className="p-3 rounded-lg border border-border-custom bg-bg-secondary hover:bg-bg-card text-text-muted hover:text-text-main transition-colors cursor-pointer"
            title="Skip Break"
          >
            <SkipForward className="w-5 h-5" />
          </motion.button>
        )}
      </div>

      {/* Utility Config Bar */}
      <div className="w-full border-t border-border-custom pt-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded hover:bg-bg-secondary transition-colors cursor-pointer ${soundEnabled ? 'text-primary-accent' : 'text-text-muted'}`}
            title={soundEnabled ? "Mute Sounds" : "Unmute Sounds"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Ambient Rain Toggle */}
          <button
            onClick={toggleAmbient}
            className={`p-2 rounded hover:bg-bg-secondary transition-colors cursor-pointer ${ambientModeEnabled ? 'text-secondary-accent' : 'text-text-muted'}`}
            title={ambientModeEnabled ? "Disable Rain Effect" : "Enable Rain Effect"}
          >
            {ambientModeEnabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>

        {/* Config Modal Trigger */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`p-2 rounded hover:bg-bg-secondary transition-colors cursor-pointer ${showSettings ? 'text-primary-accent' : 'text-text-muted'}`}
          title="Configure System Timers"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Settings Sub-Panel Drawer */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="w-full bg-bg-secondary rounded-lg border border-border-custom p-4 mt-4 z-10 text-left overflow-hidden"
          >
            <h4 className="text-xs font-display tracking-widest text-text-muted uppercase mb-3 flex items-center justify-between">
              <span>System Calibrations</span>
            </h4>

            {/* Timers Settings */}
            <div className="grid grid-cols-3 gap-2 mb-4 text-xs font-mono">
              <div>
                <label className="text-[10px] text-text-muted block mb-1">Focus (min)</label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={customFocus}
                  onChange={(e) => setCustomFocus(e.target.value)}
                  className="w-full bg-bg-card border border-border-custom rounded px-2 py-1 text-text-main focus:outline-none focus:border-primary-accent"
                />
              </div>
              <div>
                <label className="text-[10px] text-text-muted block mb-1">Break (min)</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={customBreak}
                  onChange={(e) => setCustomBreak(e.target.value)}
                  className="w-full bg-bg-card border border-border-custom rounded px-2 py-1 text-text-main focus:outline-none focus:border-secondary-accent"
                />
              </div>
              <div>
                <label className="text-[10px] text-text-muted block mb-1">L-Break (min)</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={customLong}
                  onChange={(e) => setCustomLong(e.target.value)}
                  className="w-full bg-bg-card border border-border-custom rounded px-2 py-1 text-text-main focus:outline-none focus:border-success-accent"
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end mt-4">
              <button
                onClick={() => setShowSettings(false)}
                className="px-3 py-1.5 rounded text-xs hover:bg-bg-card text-text-muted transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSettings}
                className="px-3 py-1.5 rounded text-xs bg-primary-accent text-white font-semibold transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>

            <div className="mt-4 pt-3 border-t border-border-custom/50 flex justify-center">
              <button
                onClick={() => {
                  setOblivionActive(true);
                  setShowSettings(false);
                }}
                className="w-full py-2 rounded text-xs bg-red-500/10 border border-red-500/20 hover:bg-red-500 hover:text-white text-red-400 font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Trash className="w-3.5 h-3.5" />
                <span>Reset Progress</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sparkles in Stage 7 */}
      {facilityStage === 7 && (
        <div className="absolute top-2 right-2 flex gap-1">
          <span className="w-1.5 h-1.5 bg-secondary-accent rounded-full animate-ping led-fast" />
          <span className="w-1.5 h-1.5 bg-primary-accent rounded-full animate-ping led-slow" />
        </div>
      )}
    </div>
  );
}
