import React, { useEffect, useRef, useState } from 'react';
import { useFocusStore } from '../store/useFocusStore';
import { Terminal, Cpu, HardDrive } from 'lucide-react';

export default function ResearchLogs() {
  const logs = useFocusStore(state => state.researchLogs);
  const facilityStage = useFocusStore(state => state.facilityStage);
  const terminalEndRef = useRef(null);
  const [sysTemp, setSysTemp] = useState(38.4);
  const [cpuUsage, setCpuUsage] = useState(12);

  // Auto-scroll to bottom of terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Simulate active computer metrics updating
  useEffect(() => {
    const interval = setInterval(() => {
      setSysTemp(prev => {
        const stageModifier = facilityStage * 1.5;
        const target = 35 + stageModifier + Math.random() * 5;
        return parseFloat((prev + (target - prev) * 0.15).toFixed(1));
      });

      setCpuUsage(prev => {
        const target = Math.floor(Math.random() * 25) + (facilityStage * 4);
        return Math.min(Math.max(Math.floor(prev + (target - prev) * 0.2), 5), 98);
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [facilityStage]);

  return (
    <div className="bg-bg-secondary border border-border-custom rounded-xl p-4 flex flex-col h-[280px] font-mono text-xs shadow-inner relative overflow-hidden">
      {/* Glossy terminal scanline overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] pointer-events-none" />

      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-border-custom/50 pb-2 mb-3 text-text-muted select-none">
        <div className="flex items-center gap-1.5 font-display font-semibold">
          <Terminal className="w-3.5 h-3.5 text-primary-accent" />
          <span className="text-[10px] uppercase tracking-wider text-text-main">Underground Terminal Core</span>
        </div>
        <div className="flex items-center gap-3 text-[9px]">
          {/* Temperature */}
          <div className="flex items-center gap-1">
            <Cpu className="w-3 h-3 text-warning-accent" />
            <span className="text-text-muted">CORE TEMP:</span>
            <span className={sysTemp > 50 ? "text-warning-accent font-bold" : "text-success-accent font-bold"}>
              {sysTemp}°C
            </span>
          </div>
          {/* CPU usage */}
          <div className="flex items-center gap-1">
            <HardDrive className="w-3 h-3 text-secondary-accent" />
            <span className="text-text-muted">CPU:</span>
            <span className="text-secondary-accent font-bold">{cpuUsage}%</span>
          </div>
        </div>
      </div>

      {/* Logs Display Screen */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-2 select-text scrollbar-thin text-left">
        {logs.map((log) => {
          let textClass = "text-text-main";
          if (log.text.includes("[ACHIEVEMENT UNLOCKED]")) {
            textClass = "text-warning-accent font-semibold";
          } else if (log.text.includes("[SYSTEM LOG]")) {
            textClass = "text-secondary-accent";
          } else if (log.text.includes("Breakthrough")) {
            textClass = "text-success-accent font-bold";
          }

          return (
            <div key={log.id || log.timestamp} className="leading-5 flex items-start gap-1">
              <span className="text-[9px] text-text-muted select-none">[{log.timestamp}]</span>
              <span className={textClass}>{log.text}</span>
            </div>
          );
        })}
        
        {/* Active Command Line Indicator */}
        <div className="flex items-center gap-1 text-text-muted leading-5">
          <span className="text-[9px] select-none">[{new Date().toLocaleTimeString()}]</span>
          <span>forge_facility:stage_{facilityStage}_active$</span>
          <span className="w-1.5 h-3.5 bg-primary-accent/80 animate-pulse ml-0.5" />
        </div>

        {/* Ref for auto scrolling */}
        <div ref={terminalEndRef} />
      </div>
    </div>
  );
}
