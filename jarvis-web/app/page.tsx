'use client';

import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

// ==========================================
// 📊 VISTA: DASHBOARD (Resumen General)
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
// 🏥 VISTA: BIOMETRICS (Hardware Real)
// ==========================================
const BiometricsView = ({ stats }: { stats: any }) => (
  <div className="animate-in slide-in-from-bottom-6 duration-700">
    <div className="flex justify-between items-end mb-6 border-b-[0.5px] border-cyan-500/30 pb-2">
      <h1 className="font-headline-md text-cyan-400 glow-text tracking-[0.3em] text-3xl uppercase">Bio-Metrics</h1>
      <p className="font-label-mono text-cyan-700 text-xs uppercase">Core Ultra 9 & 5070 Ti // Active</p>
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
          <div className="font-label-mono text-cyan-700 text-xs tracking-[0.2em] uppercase">VRAM_LOAD (12GB)</div>
        </div>
      </div>
      <div className="lg:col-span-4 glass-panel p-8 flex flex-col justify-center relative">
        <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[PWR_STATE]</span>
        <div className="font-label-mono text-cyan-700 mb-2 uppercase text-xs">Power Source</div>
        <div className="font-headline-md text-cyan-300 tracking-widest text-xl mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-cyan-400">energy_program_saving</span> ARC_REACTOR
        </div>
        <div className="text-5xl text-cyan-400 font-bold mb-4 tracking-tighter">1.21<span className="text-xl ml-1 text-cyan-800">GW</span></div>
        <div className="w-full h-1 bg-cyan-900/40 overflow-hidden"><div className="h-full bg-cyan-400 shadow-[0_0_15px_cyan]" style={{ width: '95%' }}></div></div>
      </div>
    </div>
  </div>
);

// ==========================================
// 🛰️ VISTA: NETWORK (Topology)
// ==========================================
const NetworkView = ({ stats }: { stats: any }) => (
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
          <div className="absolute w-full h-[1px] bg-primary/20 top-1/2 -z-10 shadow-[0_0_10px_rgba(0,210,255,0.3)]"></div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        <div className="glass-panel p-8 relative flex-1">
          <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[BND-WTH]</span>
          <h3 className="font-label-mono text-cyan-700 text-xs uppercase mb-8">Bandwidth Telemetry</h3>
          <div className="space-y-10">
            <div>
              <div className="flex justify-between text-[10px] font-label-mono text-cyan-600 mb-3"><span>DOWNLOAD</span><span className="text-primary font-bold">750 MB/S</span></div>
              <div className="w-full h-1.5 bg-cyan-900/30"><div className="h-full bg-primary shadow-[0_0_10px_cyan] w-[85%]"></div></div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-label-mono text-cyan-600 mb-3"><span>UPLOAD</span><span className="text-secondary font-bold">250 MB/S</span></div>
              <div className="w-full h-1.5 bg-cyan-900/30"><div className="h-full bg-secondary shadow-[0_0_10px_orange] w-[35%]"></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// 📄 VISTA: LOGS (Terminal Output)
// ==========================================
const LogsView = () => (
  <div className="animate-in fade-in duration-1000">
    <div className="glass-panel h-[700px] flex flex-col overflow-hidden relative">
      <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[SYS-STREAM]</span>
      <div className="bg-cyan-500/10 px-8 py-4 border-b border-cyan-500/20 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">terminal</span>
          <span className="font-label-mono text-primary font-bold tracking-[0.2em] uppercase text-xs">Telemetry Stream // Root_Access</span>
        </div>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-error/40"></div>
          <div className="w-2 h-2 rounded-full bg-secondary/40"></div>
          <div className="w-2 h-2 rounded-full bg-primary/40"></div>
        </div>
      </div>
      <div className="flex-1 p-10 font-mono text-[13px] overflow-y-auto bg-black/50 text-cyan-100/60 leading-relaxed custom-scrollbar">
        <div className="space-y-1 mb-8 opacity-80">
          <p className="text-cyan-800">[14:02:45.102] SYSTEM STARTUP INITIATED. BOOT SEQUENCE ALPHA.</p>
          <p className="text-cyan-800">[14:02:45.330] LOADING CORE MODULES...</p>
          <p className="text-primary-fixed-dim bg-primary/5 border-l border-primary/30 pl-4 py-1">[14:02:46.015] MISTRAL MODEL LOADING... [ALLOCATING 16GB VRAM]</p>
          <p className="text-primary font-bold">[14:02:47.892] VOSK MIC INITIALIZED 🎤</p>
        </div>
        <div className="space-y-2">
          <p className="text-cyan-700">[14:03:10.005] AWAITING USER INPUT_</p>
          <p className="text-cyan-700">[14:03:12.440] USER COMMAND RECEIVED: EXECUTE BROWSER</p>
          <div className="bg-primary/5 border-l-2 border-primary p-4 mt-6">
            <p className="text-primary-container font-black drop-shadow-[0_0_5px_cyan] text-sm tracking-tighter">{"> powershell start chrome"}</p>
          </div>
          <div className="bg-error/10 border-l-2 border-error p-5 mt-4 text-[11px] font-bold">
            <p className="text-error mb-2 tracking-widest uppercase">Exception: Chrome failed to open. Process timeout.</p>
            <p className="opacity-60 font-normal">at System.Diagnostics.Process.StartWithShellExecuteEx(ProcessStartInfo startInfo)</p>
          </div>
          <p className="animate-pulse text-primary mt-12 text-lg">_</p>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// 🧠 VISTA: INTELLIGENCE (Threat & AI)
// ==========================================
const IntelligenceView = () => (
  <div className="animate-in fade-in duration-1000">
    <div className="flex justify-between items-end mb-6 border-b-[0.5px] border-cyan-500/30 pb-2">
      <h1 className="font-headline-lg text-cyan-100 tracking-[0.2em] text-3xl uppercase">Intelligence</h1>
      <div className="text-right">
        <div className="text-secondary font-label-mono text-[10px] animate-pulse">SYS_ONLINE</div>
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
        <div className="mt-8 space-y-2 w-full text-[10px] font-label-mono">
          <div className="flex justify-between text-error"><span>SECTOR ALPHA</span><span>CRITICAL</span></div>
          <div className="flex justify-between text-secondary"><span>SECTOR BRAVO</span><span>WARNING</span></div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-8 glass-panel p-10 relative overflow-hidden h-[400px]">
        <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[SYS-LOG]</span>
        <h2 className="text-primary font-bold text-xs tracking-widest uppercase mb-6 border-b border-cyan-500/20 pb-2">Intelligence Stream</h2>
        <div className="font-mono text-xs text-cyan-500 space-y-2 opacity-80 h-full overflow-hidden">
          <p>{">"} AUTHENTICATING USER...</p>
          <p className="text-primary">{">"} ACCESS GRANTED. LEVEL 5 CLEARANCE.</p>
          <p>{">"} INITIATING GLOBAL THREAT SCAN...</p>
          <p>{">"} CHECKING NETWORK NODES: [OK]</p>
          <p className="text-secondary">{">"} WARNING: UNAUTHORIZED PING DETECTED ON PORT 8080</p>
          <p className="animate-pulse mt-8">{">"} AWAITING INPUT_</p>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================
// ⚙️ VISTA: CONFIG (Protocol Settings)
// ==========================================
const ConfigView = () => (
  <div className="animate-in slide-in-from-right-10 duration-700">
    <div className="flex justify-between items-end mb-6 border-b-[0.5px] border-cyan-500/30 pb-2">
      <h1 className="font-headline-lg text-primary uppercase tracking-widest text-3xl">Config_Protocol</h1>
      <p className="font-label-mono text-cyan-800 text-[10px] uppercase">[SEC-01] Override Clearance Granted</p>
    </div>
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-8 space-y-8">
        <section className="glass-panel p-10 relative">
          <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[WGT-01]</span>
          <h2 className="text-primary font-bold tracking-[0.2em] uppercase mb-10 flex items-center gap-4 text-sm">
            <span className="material-symbols-outlined text-sm">tune</span> Agent Parameters
          </h2>
          <div className="grid grid-cols-2 gap-12 mb-10">
            {[ {l: 'Processing_Power', v: '75%'}, {l: 'Creativity_Index', v: '0.4'} ].map(p => (
              <div key={p.l} className="space-y-4">
                <div className="flex justify-between"><label className="text-[10px] font-label-mono text-cyan-500 uppercase">{p.l}</label><span className="text-primary text-[10px] font-bold">{p.v}</span></div>
                <input type="range" className="w-full accent-primary h-1 bg-cyan-900/40 appearance-none cursor-pointer" />
              </div>
            ))}
          </div>
          <div className="space-y-4">
             <label className="text-[10px] font-label-mono text-cyan-500 uppercase tracking-widest">Directive_Prompt</label>
             <textarea className="w-full bg-black/50 border border-cyan-900/40 p-5 text-xs text-primary font-mono outline-none focus:border-primary transition-all shadow-inner" rows={4} placeholder="ENTER PRIMARY DIRECTIVES..."></textarea>
          </div>
        </section>
      </div>
      <div className="col-span-12 lg:col-span-4 space-y-8">
        <section className="glass-panel p-10 relative">
          <span className="absolute top-2 right-2 font-label-mono text-[10px] text-cyan-700">[WGT-04]</span>
          <h2 className="text-primary font-bold tracking-[0.2em] uppercase mb-8 text-xs border-b border-cyan-900/30 pb-3">Sub-Routines</h2>
          <div className="space-y-6">
            {[ {l: 'Auto_Start', s: true}, {l: 'Voice_Recognition', s: true}, {l: 'Cloud_Sync', s: false} ].map(item => (
              <div key={item.l} className="flex justify-between items-center group cursor-pointer">
                <span className="text-[10px] font-label-mono text-cyan-600 group-hover:text-primary transition-colors tracking-widest">{item.l.toUpperCase()}</span>
                <div className={`w-10 h-5 border ${item.s ? 'border-primary bg-primary/20 shadow-[0_0_10px_rgba(0,210,255,0.2)]' : 'border-cyan-900 bg-black/40'} relative`}>
                  <div className={`absolute top-[3px] w-3 h-3 ${item.s ? 'right-[3px] bg-primary shadow-[0_0_8px_cyan]' : 'left-[3px] bg-cyan-900'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  </div>
);

// ==========================================
// 🖥️ COMPONENTE MAESTRO
// ==========================================
export default function AegisInterface() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ cpu: 0, ramPercent: 0, vramPercent: 0, cpuTemp: 0, gpuTemp: 0 });

  useEffect(() => {
    // PEGÁ ACÁ TU URL DE CLOUDFLARE (.trycloudflare.com)
    const socket = io("https://tu-url-de-cloudflare-aca.trycloudflare.com");

    socket.on('telemetry-update', (data) => setStats(data));
    return () => socket.disconnect();
  }, []);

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
      case 'network': return <NetworkView stats={stats} />;
      case 'intelligence': return <IntelligenceView />;
      case 'logs': return <LogsView />;
      case 'config': return <ConfigView />;
      default: return <DashboardView stats={stats} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-on-background font-body-base selection:bg-cyan-500/30 overflow-hidden relative">
      <div className="absolute inset-0 scanline opacity-[0.15] pointer-events-none z-10"></div>
      <div className="absolute inset-0 bg-grid opacity-[0.03] pointer-events-none"></div>

      <nav className="fixed top-0 w-full h-16 bg-black/60 backdrop-blur-3xl border-b border-cyan-500/20 flex justify-between items-center px-10 z-50 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-5">
          <span className="text-2xl font-black tracking-tighter text-cyan-400 drop-shadow-[0_0_15px_rgba(0,210,255,0.8)] font-headline-md italic">AEGIS_INTEL</span>
          <span className="font-label-mono text-[10px] text-cyan-800 tracking-[0.4em] uppercase ml-6 border-l border-cyan-900/50 pl-6 hidden md:block">J.A.R.V.I.S. // NODE_MAXGA</span>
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
                <span className={`material-symbols-outlined text-[20px] transition-transform group-hover:scale-110 ${activeTab === item.id ? 'text-primary' : 'text-cyan-900'}`}>{item.icon}</span>
                {item.label.toUpperCase()}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-12 overflow-y-auto relative custom-scrollbar z-20 bg-radial-gradient from-transparent to-black/40">
          <div className="max-w-[1440px] mx-auto pb-24">
            {renderContent()}
          </div>
        </main>
      </div>

      <div className="fixed bottom-8 right-10 pointer-events-none font-label-mono text-[9px] text-cyan-900 flex flex-col items-end gap-2 tracking-[0.3em] z-50">
        <div className="flex gap-6 mb-2 opacity-50 font-bold">
           <span>CPU: {stats.cpu}%</span>
           <span>GPU: {stats.vramPercent}%</span>
           <span>MEM: 32GB</span>
        </div>
        <span className="text-cyan-700 font-black uppercase border-r-2 border-cyan-800 pr-3">Ultra 9 // RTX 5070 Ti</span>
        <span className="text-primary/30 font-black uppercase">V.4.2.0-HUD // HUDSON_CORE</span>
      </div>

      <style jsx global>{`
        @keyframes scanline { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }
        .scanline { background: linear-gradient(to bottom, transparent, rgba(0, 210, 255, 0.2), transparent); height: 120px; animation: scanline 10s linear infinite; }
        .bg-grid { background-image: linear-gradient(rgba(0, 210, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 210, 255, 0.1) 1px, transparent 1px); background-size: 40px 40px; }
        .glass-panel { background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(30px); border: 0.5px solid rgba(0, 210, 255, 0.2); border-top: 1px solid rgba(0, 210, 255, 0.4); border-left: 1px solid rgba(0, 210, 255, 0.4); box-shadow: inset 0 0 25px rgba(0, 0, 0, 0.8), 0 15px 50px rgba(0, 0, 0, 0.7); }
        .glow-text { text-shadow: 0 0 20px rgba(0, 210, 255, 0.7); }
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0, 210, 255, 0.2); border-radius: 10px; }
      `}</style>
    </div>
  );
}
