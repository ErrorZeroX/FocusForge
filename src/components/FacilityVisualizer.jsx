import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useFocusStore } from '../store/useFocusStore';
import { Activity, Shield, Maximize2, Minimize2, X, Cpu, Info } from 'lucide-react';

export default function FacilityVisualizer() {
  const facilityStage = useFocusStore(state => state.facilityStage);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [isMaximized, setIsMaximized] = useState(false);

  const getStageName = (stage) => {
    switch (stage) {
      case 1: return "The Garage";
      case 2: return "Developer Workspace";
      case 3: return "Engineering Lab";
      case 4: return "Research Center";
      case 5: return "Advanced AI Facility";
      case 6: return "Global Research Complex";
      case 7: return "Supercomputing Facility";
      default: return "Research Station";
    }
  };

  const getStageDescription = (stage) => {
    switch (stage) {
      case 1: return "A simple garage start. A single desk, laptop, and lamp.";
      case 2: return "Dual-displays, mechanical keys, and workspace blueprints installed.";
      case 3: return "Basic server towers, whiteboards, and router setups added.";
      case 4: return "Mass GPU arrays and liquid cooling systems online.";
      case 5: return "Advanced robotic assembly arms and biological fluid arrays online.";
      case 6: return "High-bandwidth satellite radar array and main server hub established.";
      case 7: return "Superconducting quantum array stabilized. Ultimate compute achieved.";
      default: return "";
    }
  };

  const diagnosticsData = {
    laptop: { 
      name: "Researcher Console", 
      desc: "A workstation compiling foundation matrices, gradient weights, and localized training logs.", 
      metrics: { load: "24%", temp: "42.1°C", state: "STABLE", voltage: "12.1V", fan: "1100 RPM" } 
    },
    monitors: { 
      name: "Dual Matrix Screens", 
      desc: "Extended visual terminals running backpropagation logs, visual loss gradients, and spatial clusters.", 
      metrics: { load: "62%", temp: "38.5°C", state: "ACTIVE", resolution: "4K DUAL", fps: "60 FPS" } 
    },
    server1: { 
      name: "Base Server Tower", 
      desc: "A localized CPU stack hosting data scrapers, automated backups, and background runtime processes.", 
      metrics: { load: "14%", temp: "41.2°C", state: "IDLE", throughput: "1.2 Gbps", fan: "1200 RPM" } 
    },
    gpus: { 
      name: "GPU Supercompute Rack", 
      desc: "A cluster of high-speed parallel tensor cores executing Transformer and Deep Learning layers.", 
      metrics: { load: "88%", temp: "68.4°C", state: "TRAINING", vram: "22GB/24GB", flops: "120 TFLOPS" } 
    },
    cooling: { 
      name: "Liquid Coolant Loop", 
      desc: "Fluorocarbon-based closed cooling line regulating processor core temperatures under heavy training cycles.", 
      metrics: { pressure: "2.1 bar", tempIn: "18.4°C", tempOut: "36.8°C", state: "OPERATIONAL", flow: "4.8 L/min" } 
    },
    roboarm: { 
      name: "Pneumatic Robotic Arm", 
      desc: "Automates silicon board micro-assembly, networking swaps, and localized hardware storage sweeps.", 
      metrics: { load: "2.3kg", temp: "32.0°C", state: "CALIBRATED", position: "X:-12 Y:40 Z:8", speed: "100%" } 
    },
    biochamb: { 
      name: "Synthetic Growth Tube", 
      desc: "Holds fluid-cooled bio-synthetic processors and organic computing models testing latent spatial alignments.", 
      metrics: { pH: "7.2", temp: "36.9°C", state: "BALANCED", stability: "99.8%", fluid: "100%" } 
    },
    satellite: { 
      name: "Satellite Link Dish", 
      desc: "Transfers raw weight matrix indices and security tokens to orbital research satellites.", 
      metrics: { load: "45%", temp: "22.5°C", state: "TRANSMITTING", frequency: "24.8 GHz", latency: "12ms" } 
    },
    quantum: { 
      name: "Superconducting Qubit Core", 
      desc: "Dilution refrigerator cooling superconducting quantum logic gates to establish absolute entanglement coordinates.", 
      metrics: { load: "94%", temp: "14mK", state: "ENTANGLED", coherence: "99.98%", qubits: "128 ACTIVE" } 
    },
    aicore: { 
      name: "Holographic AI Core", 
      desc: "The central coordinate hub housing the self-reflecting meta-learning logic layers.", 
      metrics: { load: "99%", temp: "26.4°C", state: "SELF-AWARE", synapseRate: "4.8 P/s", error: "0.000%" } 
    }
  };

  const handleEntityClick = (entity, e) => {
    e.stopPropagation();
    if (!isMaximized) return; // Clicks disabled outside of full modal view
    setSelectedEntity(prev => prev === entity ? null : entity);
  };

  // Render the core isometric SVG
  const renderSvgMap = () => {
    const isInteractive = isMaximized;
    const roomClass = isInteractive ? "cursor-pointer hover-glitch" : "";

    return (
      <svg
        viewBox="0 0 600 400"
        className="w-full h-full max-h-[420px] select-none"
        onClick={() => setSelectedEntity(null)}
        style={{ shapeRendering: 'geometricPrecision' }}
      >
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="100%" stopColor="#0B1120" />
          </linearGradient>
          <linearGradient id="purpleGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cyanGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="greenGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.1" />
          </linearGradient>
          <radialGradient id="quantumGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0B1120" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 3D Wireframe Blueprint Grid lines */}
        <g opacity="0.35">
          {Array.from({ length: 17 }).map((_, i) => (
            <line
              key={`grid-x-${i}`}
              x1={50 + i * 35} y1={20 + i * 17.5}
              x2={250 + i * 35} y2={120 + i * 17.5}
              stroke="#1e293b"
              strokeWidth="0.8"
            />
          ))}
          {Array.from({ length: 17 }).map((_, i) => (
            <line
              key={`grid-y-${i}`}
              x1={250 - i * 35} y1={120 + i * 17.5}
              x2={450 - i * 35} y2={220 + i * 17.5}
              stroke="#1e293b"
              strokeWidth="0.8"
            />
          ))}
        </g>

        {/* ========================================================
            WING A: Always Operational
           ======================================================== */}
        <g id="wing_a" className={roomClass}>
          <polygon points="120,240 260,170 320,200 180,270" fill="url(#floorGrad)" stroke="#334155" strokeWidth="1.5" />
          <polygon points="120,240 120,130 260,60 260,170" fill="url(#wallGrad)" stroke="#334155" strokeWidth="1" />
          <polygon points="260,170 260,60 320,90 320,200" fill="#1E293B" stroke="#334155" strokeWidth="1" />
          <line x1="140" y1="130" x2="220" y2="90" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" className="led-slow" style={{ filter: 'drop-shadow(0 0 3px #8B5CF6)' }} />

          {/* Desk */}
          <g id="desk" onClick={(e) => handleEntityClick('laptop', e)}>
            <polygon points="180,225 230,200 250,210 200,235" fill="#334155" />
            <line x1="180" y1="225" x2="180" y2="245" stroke="#1E293B" strokeWidth="3" />
            <line x1="230" y1="200" x2="230" y2="220" stroke="#1E293B" strokeWidth="3" />
            <line x1="250" y1="210" x2="250" y2="230" stroke="#1E293B" strokeWidth="3" />
            <line x1="200" y1="235" x2="200" y2="255" stroke="#1E293B" strokeWidth="3" />
            <polygon points="200,215 215,207 220,210 205,218" fill="#94A3B8" />
            <polygon points="215,207 215,195 220,198 220,210" fill="#06B6D4" opacity="0.8" className="led-fast" />
            <line x1="235" y1="205" x2="230" y2="195" stroke="#F59E0B" strokeWidth="2.5" />
            <circle cx="230" cy="195" r="3" fill="#F59E0B" style={{ filter: 'drop-shadow(0 0 4px #F59E0B)' }} />
          </g>

          {/* Chair */}
          <g id="chair">
            <polygon points="175,235 190,227 195,230 180,238" fill="#111827" />
            <line x1="185" y1="233" x2="185" y2="250" stroke="#0F172A" strokeWidth="2.5" />
          </g>
        </g>

        {/* STAGE 2 */}
        {facilityStage >= 2 && (
          <g id="stage_2_upgrades" className={roomClass} onClick={(e) => handleEntityClick('monitors', e)}>
            <polygon points="280,120 305,132 305,152 280,140" fill="#1E3A8A" opacity="0.6" stroke="#06B6D4" strokeWidth="1" />
            <line x1="285" y1="128" x2="300" y2="135" stroke="#60A5FA" strokeWidth="0.8" />
            <line x1="285" y1="138" x2="300" y2="145" stroke="#60A5FA" strokeWidth="0.8" />
            <polygon points="222,192 222,205 230,209 230,196" fill="#8B5CF6" opacity="0.75" className="led-slow" style={{ filter: 'drop-shadow(0 0 2px #8B5CF6)' }} />
            <line x1="222" y1="205" x2="225" y2="208" stroke="#1E293B" strokeWidth="2" />
          </g>
        )}

        {/* STAGE 3 */}
        {facilityStage >= 3 && (
          <g id="stage_3_servers" className={roomClass} onClick={(e) => handleEntityClick('server1', e)}>
            <polygon points="265,160 290,148 290,100 265,112" fill="#111827" stroke="#334155" strokeWidth="1.5" />
            <polygon points="290,148 310,158 310,110 290,100" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
            <circle cx="272" cy="120" r="1.5" fill="#10B981" className="led-fast" />
            <circle cx="278" cy="117" r="1.5" fill="#F59E0B" className="led-slow" />
            <circle cx="272" cy="128" r="1.5" fill="#10B981" className="led-slow" />
            <circle cx="278" cy="125" r="1.5" fill="#EF4444" className="led-fast" />
            <circle cx="272" cy="136" r="1.5" fill="#10B981" className="led-fast" />
            <circle cx="278" cy="133" r="1.5" fill="#10B981" className="led-slow" />
          </g>
        )}

        {/* STAGE 4 */}
        {facilityStage >= 4 && (
          <g id="stage_4_gpus" className={roomClass} onClick={(e) => handleEntityClick('gpus', e)}>
            <polygon points="292,159 317,147 317,99 292,111" fill="#0F172A" stroke="#8B5CF6" strokeWidth="1" />
            <polygon points="317,147 337,157 337,109 317,99" fill="url(#purpleGlow)" stroke="#334155" />
            <rect x="298" y="112" width="12" height="2" fill="#06B6D4" className="led-fast" style={{ filter: 'drop-shadow(0 0 2px #06B6D4)' }} transform="skewY(26)" />
            <rect x="298" y="122" width="12" height="2" fill="#8B5CF6" className="led-slow" style={{ filter: 'drop-shadow(0 0 2px #8B5CF6)' }} transform="skewY(26)" />
            <rect x="298" y="132" width="12" height="2" fill="#06B6D4" className="led-slow" style={{ filter: 'drop-shadow(0 0 2px #06B6D4)' }} transform="skewY(26)" />

            <g onClick={(e) => handleEntityClick('cooling', e)}>
              <path d="M 120,110 L 260,40 L 320,70" fill="none" stroke="#F59E0B" strokeWidth="3" opacity="0.8" />
              <path d="M 120,105 L 260,35 L 320,65" fill="none" stroke="#06B6D4" strokeWidth="3" opacity="0.8" />
            </g>
          </g>
        )}

        {/* ========================================================
            WING B: Robotics Bay
           ======================================================== */}
        {facilityStage >= 5 ? (
          <g id="wing_b" className={roomClass}>
            <polygon points="320,200 460,130 520,160 380,230" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
            <polygon points="460,130 460,20 520,50 520,160" fill="url(#wallGrad)" stroke="#334155" strokeWidth="1" />
            
            <g id="robo_bay" onClick={(e) => handleEntityClick('roboarm', e)}>
              <polygon points="370,185 390,175 410,185 390,195" fill="#334155" stroke="#1E293B" />
              <line x1="390" y1="185" x2="390" y2="200" stroke="#0F172A" strokeWidth="4" />
              <line x1="390" y1="175" x2="410" y2="155" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
              <line x1="410" y1="155" x2="400" y2="135" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
              <circle cx="400" cy="135" r="2.5" fill="#10B981" className="led-fast" style={{ filter: 'drop-shadow(0 0 3px #10B981)' }} />
            </g>

            <g id="bio_chamber" onClick={(e) => handleEntityClick('biochamb', e)}>
              <polygon points="440,165 465,153 480,160 455,172" fill="#111827" stroke="#334155" />
              <rect x="448" y="125" width="22" height="30" fill="url(#greenGlow)" stroke="#10B981" strokeWidth="1.5" className="led-slow" style={{ filter: 'drop-shadow(0 0 5px #10B981)' }} />
              <polygon points="440,125 465,113 480,120 455,132" fill="#334155" />
            </g>
          </g>
        ) : (
          <g id="wing_b_blueprint" opacity="0.25">
            <polygon points="320,200 460,130 520,160 380,230" fill="rgba(6,182,212,0.01)" stroke="#06B6D4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="460" y1="130" x2="460" y2="20" stroke="#06B6D4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="460" y1="20" x2="520" y2="50" stroke="#06B6D4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="520" y1="50" x2="520" y2="160" stroke="#06B6D4" strokeWidth="1" strokeDasharray="3 3" />
          </g>
        )}

        {/* ========================================================
            WING C: Operations Core
           ======================================================== */}
        {facilityStage >= 6 ? (
          <g id="wing_c" className={roomClass}>
            <polygon points="180,270 320,200 380,230 240,300" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
            
            <g id="satellite_terminal" onClick={(e) => handleEntityClick('satellite', e)}>
              <polygon points="210,250 225,243 235,247 220,255" fill="#334155" />
              <line x1="222" y1="247" x2="222" y2="235" stroke="#111827" strokeWidth="3" />
              <ellipse cx="222" cy="225" rx="12" ry="7" fill="#64748B" stroke="#475569" strokeWidth="1" />
              <line x1="222" y1="225" x2="216" y2="215" stroke="#06B6D4" strokeWidth="2" />
              <circle cx="216" cy="215" r="2" fill="#06B6D4" className="led-fast" style={{ filter: 'drop-shadow(0 0 3px #06B6D4)' }} />
            </g>

            <g id="ops_displays">
              <polygon points="260,240 280,230 285,232 265,242" fill="#111827" />
              <polygon points="263,222 263,235 273,239 273,226" fill="#06B6D4" opacity="0.8" className="led-slow" />
            </g>
          </g>
        ) : (
          <g id="wing_c_blueprint" opacity="0.25">
            <polygon points="180,270 320,200 380,230 240,300" fill="rgba(139,92,246,0.01)" stroke="#8B5CF6" strokeWidth="1" strokeDasharray="3 3" />
          </g>
        )}

        {/* Quantum Wing */}
        {facilityStage >= 7 ? (
          <g id="quantum_bay" className={roomClass} onClick={(e) => handleEntityClick('quantum', e)}>
            <polygon points="295,255 330,238 355,250 320,268" fill="#1E293B" stroke="#06B6D4" strokeWidth="1.5" />
            <line x1="295" y1="255" x2="295" y2="200" stroke="#06B6D4" strokeWidth="1" opacity="0.6" />
            <line x1="330" y1="238" x2="330" y2="183" stroke="#06B6D4" strokeWidth="1" opacity="0.4" />
            <line x1="355" y1="250" x2="355" y2="195" stroke="#06B6D4" strokeWidth="1" opacity="0.6" />
            <line x1="320" y1="268" x2="320" y2="213" stroke="#06B6D4" strokeWidth="1" opacity="0.8" />
            <polygon points="295,200 330,183 355,195 320,213" fill="none" stroke="#06B6D4" strokeWidth="1.5" />

            <circle cx="325" cy="225" r="14" fill="url(#quantumGlow)" className="led-slow" style={{ filter: 'drop-shadow(0 0 10px #06B6D4)' }} />
            <circle cx="325" cy="225" r="6" fill="#FFFFFF" className="led-fast" style={{ filter: 'drop-shadow(0 0 6px #8B5CF6)' }} />

            <g onClick={(e) => handleEntityClick('aicore', e)}>
              <polygon points="340,165 352,170 352,180 340,175" fill="#8B5CF6" opacity="0.5" />
              <text x="343" y="172" fill="#FFFFFF" fontSize="4" fontFamily="monospace">AGI</text>
            </g>
          </g>
        ) : (
          <g id="quantum_blueprint" opacity="0.2">
            <polygon points="295,255 330,238 355,250 320,268" fill="rgba(6,182,212,0.01)" stroke="#06B6D4" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="295" y1="255" x2="295" y2="200" stroke="#06B6D4" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="330" y1="238" x2="330" y2="183" stroke="#06B6D4" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="355" y1="250" x2="355" y2="195" stroke="#06B6D4" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="320" y1="268" x2="320" y2="213" stroke="#06B6D4" strokeWidth="0.8" strokeDasharray="3 3" />
            <polygon points="295,200 330,183 355,195 320,213" fill="none" stroke="#06B6D4" strokeWidth="0.8" strokeDasharray="3 3" />
          </g>
        )}
      </svg>
    );
  };

  const renderDiagnosticsSidebar = () => {
    return (
      <AnimatePresence>
        {selectedEntity && diagnosticsData[selectedEntity] && (
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 120 }}
            className="w-80 bg-[#090F1D]/95 border border-border-custom rounded-lg p-5 flex flex-col justify-between text-left backdrop-blur-md z-30"
          >
            <div className="space-y-4">
              {/* Sidebar Header */}
              <div className="flex justify-between items-start border-b border-border-custom pb-2.5">
                <div className="flex items-center gap-1.5 text-secondary-accent">
                  <Activity className="w-4 h-4 animate-pulse" />
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Telemetry HUD</span>
                </div>
                <button 
                  onClick={() => setSelectedEntity(null)}
                  className="p-1 rounded hover:bg-bg-secondary text-text-muted hover:text-text-main cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Entity Info */}
              <div className="space-y-2 select-text">
                <h4 className="text-sm font-display font-bold text-text-main">
                  {diagnosticsData[selectedEntity].name}
                </h4>
                <p className="text-xs text-text-muted leading-relaxed font-sans">
                  {diagnosticsData[selectedEntity].desc}
                </p>
              </div>

              {/* Heart rate SVG indicator */}
              <div className="border border-border-custom bg-bg-main/60 rounded-lg p-2 h-14 overflow-hidden relative flex items-center justify-center">
                <span className="absolute top-1 left-2 text-[8px] font-mono text-text-muted">SENSOR PULSE FEED</span>
                <svg className="w-full h-8 stroke-current text-success-accent" viewBox="0 0 100 20">
                  <path
                    d="M0,10 L30,10 L35,2 L40,18 L45,10 L50,10 L55,4 L60,16 L65,10 L100,10"
                    fill="none"
                    strokeWidth="1.5"
                    strokeDasharray="100"
                    strokeDashoffset="0"
                    className="animate-[led-blink-fast_1.5s_infinite]"
                  />
                </svg>
              </div>

              {/* Metrics Table */}
              <div className="space-y-2 select-text font-mono text-[11px]">
                <span className="text-[9px] text-text-muted uppercase tracking-wider font-semibold block">Metrics Report</span>
                <div className="bg-bg-main border border-border-custom rounded-lg p-3 space-y-2">
                  {Object.entries(diagnosticsData[selectedEntity].metrics).map(([key, val]) => (
                    <div key={key} className="flex justify-between border-b border-border-custom/30 pb-1.5 last:border-0 last:pb-0">
                      <span className="text-text-muted uppercase text-[9px]">{key}:</span>
                      <span className="text-text-main font-bold">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Shield State Footer */}
            <div className="bg-success-accent/15 border border-success-accent/30 rounded-lg p-2.5 flex items-center gap-2.5 text-xs text-green-300">
              <Shield className="w-4 h-4 flex-shrink-0" />
              <span className="font-mono">Signal Integrity Normal</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  return (
    <div className="bg-bg-card border border-border-custom rounded-xl p-5 flex flex-col h-[520px] relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(6,182,212,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Visualizer Header */}
      <div className="flex items-center justify-between mb-4 z-10">
        <div>
          <span className="text-[10px] uppercase font-mono tracking-widest text-primary-accent block text-left">Facility Monitor</span>
          <h3 className="font-display font-bold text-base text-text-main text-left">
            Stage {facilityStage}: {getStageName(facilityStage)}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-primary-accent/10 border border-primary-accent/30 text-primary-accent text-[10px] font-mono px-2 py-0.5 rounded">
            <Cpu className="w-3 h-3" />
            <span>{7 - facilityStage} Stages to AGI</span>
          </div>
          <button
            onClick={() => setIsMaximized(true)}
            className="p-1.5 rounded bg-bg-secondary border border-border-custom hover:border-primary-accent text-text-muted hover:text-primary-accent transition-all cursor-pointer"
            title="Expand Fullscreen Diagnostics Map"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Normal Preview Viewport (Click details disabled) */}
      <div className="relative flex-1 flex items-center justify-center bg-[#070b14] rounded-lg border border-border-custom/50 overflow-hidden">
        {renderSvgMap()}
      </div>

      {/* Normal View Diagnostics Feed placeholder */}
      <div className="mt-3 p-3 bg-bg-secondary rounded-lg border border-border-custom/50 flex items-center justify-between text-left z-10">
        <div className="flex items-center gap-2.5">
          <Activity className="w-4 h-4 text-secondary-accent" />
          <div>
            <span className="text-[10px] text-text-muted uppercase tracking-wider block">Diagnostics Feed</span>
            <span className="text-xs text-text-main font-mono">
              Hologram Preview Mode. Click Maximize for telemetry.
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <span className="text-[9px] text-text-muted font-mono uppercase block">Shield Status</span>
          <span className="text-xs text-success-accent font-bold flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 fill-current" />
            100%
          </span>
        </div>
      </div>

      {/* ========================================================
          FULLSCREEN POPUP MODAL OVERLAY (Rendered via React Portal at body level)
         ======================================================== */}
      {isMaximized && createPortal(
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#070b14]/98 backdrop-blur-lg flex flex-col p-6 text-left"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-border-custom pb-4 mb-4 select-none">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-primary-accent block">SYSTEM DIAGNOSTICS CONTROL</span>
                <h2 className="font-display font-bold text-xl text-text-main">
                  Facility Map Monitor - Stage {facilityStage}: {getStageName(facilityStage)}
                </h2>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    setSelectedEntity(null);
                    setIsMaximized(false);
                  }}
                  className="p-2 rounded bg-bg-secondary border border-border-custom hover:border-red-500 text-text-muted hover:text-red-400 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                >
                  <Minimize2 className="w-4 h-4" />
                  <span>Exit Diagnostics</span>
                </button>
              </div>
            </div>

            {/* Main Interactive Screen with Sidebar Grid */}
            <div className="flex-1 flex gap-6 items-stretch min-h-0 relative">
              {/* Left Canvas Panel */}
              <div className="flex-1 relative bg-[#070b14] rounded-lg border border-border-custom/50 overflow-hidden flex items-center justify-center">
                {renderSvgMap()}
              </div>

              {/* Right Diagnostic Sidebar Panel */}
              {renderDiagnosticsSidebar()}
            </div>

            {/* Modal Footer Info */}
            <div className="mt-4 p-3 bg-bg-secondary rounded-lg border border-border-custom/50 flex items-center justify-between text-left select-none">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-secondary-accent" />
                <span className="text-xs text-text-muted font-sans">
                  Interactive Mode Active. Click any equipment/room nodes in 3D perspective to trigger the diagnostic telemetry sidebar.
                </span>
              </div>
              <span className="text-xs font-mono text-secondary-accent">DIAG_STABLE_V1.0.8</span>
            </div>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
