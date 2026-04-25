'use client';

import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

// ==========================================
// 📊 VISTA: DASHBOARD
// ==========================================
const DashboardView = ({ stats }: { stats: any }) => (
  <div className="animate-in fade-in duration-700">
    <div className="flex justify-between items-end mb-6 border-b-[0.5px] border-cyan-500/30 pb-2">
      <h1 className="font-headline-lg text-primary uppercase tracking-widest text-4xl">System Overview</h1>
      <div className="font-label-mono text-cyan-500/60 flex gap-6 hidden md:flex">
        <span>LAT: 34.0522° N</span><span>LON: 118.2437° W</span>
        <span className="text-primary glow animate-pulse">SYS_ONLINE</span>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
      <div className="glass-panel col-span-1 md:col-span-8 p-12 flex flex-col items-center justify-center min-h-[450px] relative overflow-hidden">
        <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[MOD-01]</span>
        <div className="w-[220px] h-[220px] rounded-full border-2 border-cyan-400 shadow-[0_0_30px_rgba(0,210,255,0.4)] flex items-center justify-center relative">
          <div className="absolute w-[180px] h-[180px] rounded-full border-2 border-dashed border-cyan-400/30 animate-[spin_30s_linear_infinite]"></div>
          <div className="w-[110px] h-[110px] rounded-full bg-radial-gradient from-white via-cyan-400 to-cyan-900 shadow-[0_0_50px_rgba(0,210,255,1)]"></div>
        </div>
        <div className="text-center mt-10">
          <div className="font-label-mono text-cyan-500/70 mb-2 tracking-[0.3em] text-xs">CORE STABILITY</div>
          <div className="font-headline-md text-primary flex items-center justify-center gap-4">
            <span className="text-5xl font-bold tracking-tighter">98.4%</span>
            <span className="text-primary-container px-4 py-1 border border-primary-container/30 bg-primary-container/10 text-xs font-bold rounded-sm">OPTIMAL</span>
          </div>
        </div>
      </div>
      <div className="col-span-1 md:col-span-4 flex flex-col gap-gutter">
        <div className="glass-panel p-8 flex-1 flex flex-col justify-center relative">
          <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[MOD-02]</span>
          <div className="font-label-mono text-cyan-500/70 mb-2 text-xs uppercase tracking-widest">Session Uptime</div>
          <div className="font-headline-md text-primary tracking-[0.2em] font-mono text-3xl">14:04:22:09</div>
          <div className="w-full h-[1px] bg-cyan-500/20 mt-4 mb-2"></div>
          <div className="flex justify-between font-label-mono text-[9px] text-cyan-700"><span>DD</span><span>HH</span><span>MM</span><span>SS</span></div>
        </div>
        <div className="glass-panel p-6 relative">
          <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[MOD-03]</span>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-cyan-400 text-3xl">wifi_tethering</span>
            <div>
              <div className="font-label-mono text-[10px] text-cyan-500/70 tracking-widest">LOCAL_IP_NODE</div>
              <div className="font-data-point text-primary text-lg">192.168.1.104</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// 🏥 VISTA: BIOMETRICS
// ==========================================
const BiometricsView = ({ stats }: { stats: any }) => (
  <div className="animate-in slide-in-from-bottom-6 duration-700">
    <div className="flex justify-between items-end mb-6 border-b-[0.5px] border-cyan-500/30 pb-2">
      <h1 className="font-headline-md text-cyan-400 glow-text tracking-[0.3em] text-3xl uppercase">Bio-Metrics</h1>
      <p className="font-label-mono text-cyan-700 text-xs uppercase">System Hardware // Active</p>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 glass-panel p-10 flex flex-col md:flex-row justify-around items-center min-h-[350px] relative">
        <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[UTILIZATION]</span>
        <div className="text-center relative">
          <div className="text-6xl text-cyan-400 font-bold mb-2 drop-shadow-[0_0_20px_rgba(0,210,255,0.6)]">{stats.cpu}%</div>
          <div className="font-label-mono text-cyan-700 text-xs tracking-[0.2em] uppercase">CPU_LOAD</div>
        </div>
        <div className="w-[1px] h-32 bg-cyan-900/30 hidden md:block"></div>
        <div className="text-center relative">
          <div className="text-6xl text-cyan-400 font-bold mb-2 drop-shadow-[0_0_20px_rgba(0,210,255,0.6)]">{stats.vramPercent}%</div>
          <div className="font-label-mono text-cyan-700 text-xs tracking-[0.2em] uppercase">VRAM_LOAD</div>
        </div>
      </div>
      <div className="lg:col-span-4 glass-panel p-8 flex flex-col justify-center relative">
        <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[THERMALS]</span>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-[10px] font-label-mono text-cyan-500 mb-2"><span>CPU_TEMP</span><span>{stats.cpuTemp}°C</span></div>
            <div className="w-full h-1.5 bg-cyan-900/30 overflow-hidden"><div className="h-full bg-cyan-400 transition-all duration-500" style={{ width: `${stats.cpuTemp}%` }}></div></div>
          </div>
          <div>
            <div className="flex justify-between text-[10px] font-label-mono text-cyan-500 mb-2"><span>GPU_TEMP</span><span>{stats.gpuTemp}°C</span></div>
            <div className="w-full h-1.5 bg-cyan-900/30 overflow-hidden"><div className="h-full bg-cyan-400 transition-all duration-500" style={{ width: `${stats.gpuTemp}%` }}></div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// 🛰️ VISTA: NETWORK
// ==========================================
const NetworkView = () => (
  <div className="animate-in zoom-in-95 duration-700">
    <div className="flex justify-between items-end mb-6 border-b-[0.5px] border-cyan-500/30 pb-2">
      <h1 className="font-headline-md text-primary tracking-[0.3em] text-3xl uppercase">Network_Topology</h1>
      <div className="px-4 py-1 bg-primary/10 border border-primary text-primary font-label-mono text-[10px] rounded-sm">CLOUD CLAW ACTIVE</div>
    </div>
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8 glass-panel p-16 min-h-[450px] flex items-center justify-center relative overflow-hidden">
        <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[NET-NODE-01]</span>
        <div className="flex justify-between w-full max-w-2xl relative z-10">
          {[ {l: 'Local Agent', i: 'laptop_mac'}, {l: 'Gateway', i: 'router', p: true}, {l: 'Mainframe', i: 'cloud'} ].map((node, i) => (
            <div key={i} className={`flex flex-col items-center gap-6 ${node.p ? '-mt-12' : ''}`}>
              <div className={`w-20 h-20 border-2 ${node.p ? 'border-primary bg-primary/10 shadow-[0_0_25px_rgba(0,210,255,0.6)]' : 'border-primary bg-black/40'} rotate-45 flex items-center justify-center`}>
                <span className={`material-symbols-outlined -rotate-45 ${node.p ? 'text-4xl' : 'text-3xl'} text-primary`}>{node.i}</span>
              </div>
              <span className={`font-label-mono text-[10px] tracking-widest uppercase ${node.p ? 'text-primary font-bold' : 'text-cyan-600'}`}>{node.l}</span>
            </div>
          ))}
          <div className="absolute w-full h-[1px] bg-primary/20 top-1/2 -z-10"></div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-4 glass-panel p-8 relative">
        <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[BND-WTH]</span>
        <div className="space-y-10 mt-6">
          <div>
            <div className="flex justify-between text-[10px] font-label-mono text-cyan-600 mb-3"><span>DOWNLOAD</span><span className="text-primary font-bold">750 MB/S</span></div>
            <div className="w-full h-1.5 bg-cyan-900/30"><div className="h-full bg-primary shadow-[0_0_10px_cyan]" style={{ width: '85%' }}></div></div>
          </div>
          <div>
            <div className="flex justify-between text-[10px] font-label-mono text-cyan-600 mb-3"><span>UPLOAD</span><span className="text-secondary font-bold">250 MB/S</span></div>
            <div className="w-full h-1.5 bg-cyan-900/30"><div className="h-full bg-secondary shadow-[0_0_10px_orange]" style={{ width: '35%' }}></div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// 🧠 VISTA: INTELLIGENCE (ACTUALIZADA)
// ==========================================
const IntelligenceView = ({ onSend, lastResponse }: { onSend: (val: string) => void, lastResponse: string }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input);
    setInput('');
  };

  return (
    <div className="animate-in fade-in duration-1000">
      <div className="flex justify-between items-end mb-6 border-b-[0.5px] border-cyan-500/30 pb-2">
        <h1 className="font-headline-lg text-cyan-100 tracking-[0.2em] text-3xl uppercase">Intelligence</h1>
        <div className="text-right">
          <div className="text-secondary font-label-mono text-[10px] animate-pulse">AI_CORE_ACTIVE</div>
          <div className="text-cyan-700 font-data-point text-[10px]">T-MINUS 04:12:00</div>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 glass-panel p-10 relative flex flex-col items-center justify-center min-h-[400px]">
          <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[TRT-MON]</span>
          <h2 className="text-secondary font-bold text-xs tracking-widest uppercase mb-10 border-b border-secondary/20 pb-2 w-full text-center">Threat Level</h2>
          <div className="w-48 h-48 rounded-full border-4 border-secondary/20 flex items-center justify-center relative shadow-[0_0_50px_rgba(255,183,0,0.2)]">
             <div className="absolute inset-2 border border-secondary/30 rounded-full border-dashed animate-[spin_15s_linear_infinite]"></div>
             <span className="text-5xl font-black text-secondary tracking-tighter drop-shadow-[0_0_15px_rgba(255,183,0,0.6)]">ELEV</span>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-8 glass-panel p-10 relative overflow-hidden h-[400px] flex flex-col">
          <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[SYS-LOG]</span>
          <h2 className="text-primary font-bold text-xs tracking-widest uppercase mb-6 border-b border-cyan-500/20 pb-2">Command Interface</h2>
          <div className="flex-1 font-mono text-xs text-cyan-500 space-y-2 opacity-80 overflow-y-auto mb-4 custom-scrollbar">
            <p>{">"} INITIALIZING NEURAL LINK...</p>
            <p className="text-primary">{">"} CONNECTION STABLE. AWAITING COMMANDS.</p>
            {lastResponse && <p className="text-primary-container bg-primary/10 p-2 mt-4 border-l border-primary">{">"} J.A.R.V.I.S: {lastResponse}</p>}
            <p className="animate-pulse">{">"} _</p>
          </div>
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="ENTER PRIMARY DIRECTIVE..." 
              className="flex-1 bg-black/40 border border-cyan-900/50 p-4 text-xs text-primary font-mono outline-none focus:border-primary"
            />
            <button type="submit" className="px-8 py-2 bg-primary/20 border border-primary text-primary font-bold text-[10px] hover:bg-primary/40 transition-colors">SEND</button>
          </form>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 📄 VISTA: LOGS
// ==========================================
const LogsView = () => (
  <div className="animate-in fade-in duration-1000">
    <div className="glass-panel h-[700px] flex flex-col overflow-hidden relative">
      <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[SYS-STREAM]</span>
      <div className="bg-cyan-500/10 px-8 py-4 border-b border-cyan-500/20 flex justify-between items-center">
        <span className="font-label-mono text-primary font-bold tracking-[0.2em] uppercase text-xs">Telemetry Stream // Root_Access</span>
      </div>
      <div className="flex-1 p-10 font-mono text-[13px] overflow-y-auto bg-black/50 text-cyan-100/60 leading-relaxed custom-scrollbar">
        <p className="text-cyan-800">[14:02:45.102] SYSTEM STARTUP INITIATED...</p>
        <p className="text-primary">[14:02:47.892] VOSK MIC INITIALIZED 🎤</p>
        <p className="text-primary-container font-black mt-6 tracking-tighter ml-4">{"> powershell ready."}</p>
      </div>
    </div>
  </div>
);

// ==========================================
// ⚙️ VISTA: CONFIG
// ==========================================
const ConfigView = () => (
  <div className="animate-in slide-in-from-right-10 duration-700">
    <div className="flex justify-between items-end mb-6 border-b-[0.5px] border-cyan-500/30 pb-2">
      <h1 className="font-headline-lg text-primary uppercase tracking-widest text-3xl">Config_Protocol</h1>
    </div>
    <div className="glass-panel p-10 relative">
      <h2 className="text-primary font-bold tracking-[0.2em] uppercase mb-10 text-sm">System Parameters</h2>
      <div className="grid grid-cols-2 gap-12">
        <div className="space-y-4">
          <label className="text-[10px] font-label-mono text-cyan-500 uppercase">Processing_Priority</label>
          <input type="range" className="w-full accent-primary h-1 bg-cyan-900/40 appearance-none cursor-pointer" />
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// 🖥️ COMPONENTE MAESTRO: AEGIS INTERFACE
// ==========================================
export default function AegisInterface() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ cpu: 0, ramPercent: 0, vramPercent: 0, cpuTemp: 0, gpuTemp: 0 });
  const [aiResponse, setAiResponse] = useState('');
  const socketRef = useRef<any>(null);

  useEffect(() => {
    // CAMBIAR POR TU URL DE CLOUDFLARE (.trycloudflare.com)
    socketRef.current = io("http://localhost:3001");

    socketRef.current.on('telemetry-update', (data: any) => setStats(data));
    socketRef.current.on('ai-response', (msg: string) => setAiResponse(msg));

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  const handleAiCommand = (cmd: string) => {
    if (socketRef.current) {
      socketRef.current.emit('ai-command', cmd);
    }
  };

  const navItems = [
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
    { id: 'biometrics', icon: 'monitor_heart', label: 'Bio-Metrics' },
    { id: 'network', icon: 'hub', label: 'Network' },
    { id: 'intelligence', icon: 'psychology', label: 'Intelligence' },
    { id: 'logs', icon: 'receipt_long', label: 'Logs' },
    { id: 'config', icon: 'settings', label: 'Config' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView stats={stats} />;
      case 'biometrics': return <BiometricsView stats={stats} />;
      case 'network': return <NetworkView />;
      case 'intelligence': return <IntelligenceView onSend={handleAiCommand} lastResponse={aiResponse} />;
      case 'logs': return <LogsView />;
      case 'config': return <ConfigView />;
      default: return <DashboardView stats={stats} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-on-background font-body-base selection:bg-cyan-500/30 overflow-hidden relative">
      <div className="absolute inset-0 scanline opacity-[0.15] pointer-events-none z-10"></div>
      <div className="absolute inset-0 bg-grid opacity-[0.03] pointer-events-none"></div>

      <nav className="fixed top-0 w-full h-16 bg-black/60 backdrop-blur-3xl border-b border-cyan-500/20 flex justify-between items-center px-10 z-50">
        <div className="flex items-center gap-5">
          <span className="text-2xl font-black tracking-tighter text-cyan-400 drop-shadow-[0_0_15px_rgba(0,210,255,0.8)] font-headline-md italic">AEGIS_INTEL</span>
          <span className="font-label-mono text-[10px] text-cyan-800 tracking-[0.4em] uppercase ml-6 border-l border-cyan-900/50 pl-6 hidden md:block">J.A.R.V.I.S. // NODE_LOCAL</span>
        </div>
        <div className="flex items-center gap-4 px-5 py-2 bg-cyan-500/10 border border-cyan-500/40 rounded-sm">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_12px_cyan]"></div>
          <span className="font-label-mono text-[10px] tracking-[0.2em] text-cyan-400 font-bold uppercase">System_Online</span>
        </div>
      </nav>

      <div className="flex pt-16 h-screen overflow-hidden">
        <aside className="w-64 bg-black/60 backdrop-blur-2xl border-r border-cyan-500/20 hidden md:flex flex-col py-8 z-40 shadow-2xl">
          <nav className="flex-1 px-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-5 px-6 py-4 text-[10px] tracking-[0.2em] font-bold transition-all duration-300 border-l-2 relative overflow-hidden group ${
                  activeTab === item.id 
                  ? 'bg-cyan-500/15 text-cyan-300 border-primary shadow-[inset_20px_0_30px_-20px_rgba(0,210,255,0.3)]' 
                  : 'text-cyan-900 border-transparent hover:bg-cyan-500/5 hover:text-cyan-600'
                }`}
              >
                <span className={`material-symbols-outlined text-[20px] ${activeTab === item.id ? 'text-primary' : 'text-cyan-900'}`}>{item.icon}</span>
                {item.label.toUpperCase()}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-12 overflow-y-auto relative custom-scrollbar z-20">
          <div className="max-w-[1440px] mx-auto pb-24">
            {renderContent()}
          </div>
        </main>
      </div>

      <div className="fixed bottom-8 right-10 pointer-events-none font-label-mono text-[9px] text-cyan-900 flex flex-col items-end gap-2 tracking-[0.3em] z-50">
        <div className="flex gap-6 mb-2 opacity-50 font-bold">
           <span>CPU: {stats.cpu}%</span>
           <span>VRAM: {stats.vramPercent}%</span>
           <span>RAM: {stats.ramPercent}%</span>
        </div>
        <span className="text-cyan-700 font-black uppercase border-r-2 border-cyan-800 pr-3">HUDSON_CORE_ACTIVE</span>
        <span className="text-primary/30 font-black uppercase">V.4.2.0-HUD // AEGIS_INTEL</span>
      </div>
    </div>
  );
}
