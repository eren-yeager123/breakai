/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { 
  Zap, 
  Activity, 
  Play, 
  Menu, 
  X,
  Monitor,
  Plus,
  ArrowUpRight,
  Shield,
  Cpu,
  Target,
  Trophy,
  Wifi,
  Radio,
  Eye,
  Layers,
  ChevronRight,
  RefreshCw,
  Loader2,
  Newspaper,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import Lenis from 'lenis';
import { cn } from '@/src/lib/utils';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// --- Smooth Scroll Wrapper ---

const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
  useLayoutEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};

// --- Horizontal Scroll Section ---

const HorizontalSection = ({ onExplore }: { onExplore: () => void }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  const items = [
    { 
      id: '01', 
      title: "Match Decider", 
      desc: "Emotional surge detected in Mumbai. Ready for high-impact insertion.",
      tag: "Live: IPL Final",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      id: '02', 
      title: "Rain Delay", 
      desc: "Audience sentiment shifting to frustration. Optimizing for comfort brands.",
      tag: "Alert: Weather Delay",
      color: "from-amber-500 to-orange-600"
    },
    { 
      id: '03', 
      title: "Wicket Hysteria", 
      desc: "High adrenaline detected. Deploying premium beverage campaign.",
      tag: "Moment: Critical Wicket",
      color: "from-emerald-500 to-green-500"
    },
    { 
      id: '04', 
      title: "Umpire Review", 
      desc: "Suspense peaking. 88% focus on screen detected.",
      tag: "Live: DRS Check",
      color: "from-purple-500 to-indigo-600"
    }
  ];

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 px-20">
          <div className="flex-shrink-0 w-[60vw] flex flex-col justify-center pr-20">
            <span className="micro-label mb-6 text-cyber-blue">Case Studies</span>
            <h2 className="text-7xl font-display font-black leading-[0.85] uppercase">
              Moment-Driven <br />
              <span className="text-white/10 italic">Optimization</span>
            </h2>
            <p className="text-white/40 mt-10 max-w-sm text-lg leading-relaxed">
              We transform emotional volatility into deterministic ROI through real-time phase synchronization.
            </p>
          </div>
          {items.map((item) => (
            <div 
              key={item.id} 
              onClick={onExplore}
              className="group relative flex-shrink-0 w-[85vw] md:w-[45vw] h-[65vh] cyber-card overflow-hidden cursor-pointer"
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-5 transition-opacity duration-700 group-hover:opacity-20", item.color)} />
              <div className="absolute top-10 left-10">
                <span className="text-xl font-display font-bold text-cyber-blue mb-4 block">{item.id}</span>
                <span className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">
                  {item.tag}
                </span>
              </div>
              <div className="absolute bottom-10 left-10 right-10">
                <h3 className="text-4xl font-display font-black mb-6 uppercase leading-tight group-hover:text-cyber-blue transition-colors">{item.title}</h3>
                <p className="text-white/40 text-base leading-relaxed mb-10 max-w-xs">{item.desc}</p>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-cyber-blue group-hover:border-cyber-blue group-hover:text-white transition-all duration-500">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              <div className="absolute bottom-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="w-32 h-32 bg-white/5 blur-2xl rounded-full" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// --- Mood Graph Component ---

const MoodGraph = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [points, setPoints] = useState<number[]>(Array(40).fill(50));
  
    useEffect(() => {
      const interval = setInterval(() => {
        setPoints(prev => {
          const next = [...prev, Math.random() * 60 + 20];
          if (next.length > 40) return next.slice(1);
          return next;
        });
      }, 400);
      return () => clearInterval(interval);
    }, []);
  
    useEffect(() => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
  
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
          const y = (canvas.height / 4) * i;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
        }
  
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#3B82F6';
        const segmentWidth = canvas.width / (points.length - 1);
        points.forEach((p, i) => {
          const x = i * segmentWidth;
          const y = canvas.height - (p / 100) * canvas.height;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
  
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, 'rgba(59, 130, 246, 0.1)');
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = grad;
        ctx.fill();
  
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#3B82F6';
        ctx.stroke();
        ctx.shadowBlur = 0;
      };
  
      draw();
    }, [points]);
  
    return <canvas ref={canvasRef} width={800} height={200} className="w-full h-full" />;
};

// --- Engine Simulation Dashboard ---

// --- Dashboard View (Formerly EngineSimulation) ---

const Dashboard = ({ onBack }: { onBack: () => void }) => {
  const [matchData, setMatchData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isForcing, setIsForcing] = useState(false);
  const [logs, setLogs] = useState<string[]>(["[SYSTEM] Initializing BreakIQ Neural Core...", "[SYSTEM] Satellite link established.", "[SYSTEM] Monitoring Live Match Feed..."]);
  const [sentimentHistory, setSentimentHistory] = useState<number[]>(Array(20).fill(50));
  const [isTabActive, setIsTabActive] = useState(true);

  const addLog = (msg: string) => {
    setLogs(prev => [msg, ...prev].slice(0, 50));
  };

  const fetchMatchUpdate = async (force = false) => {
    setIsLoading(true);
    if (force) setIsForcing(true);
    try {
      addLog(`[AI] Activating Neural Grounding...`);
      const res = await fetch(`/api/current-status${force ? '?force=true' : ''}`);
      const data = await res.json();
      setMatchData(data);
      addLog(`[FEED] Retrieved Score: ${data.score}`);
      addLog(`[AI] Real-time Search Grounding: Verified via Google Generative AI.`);
      addLog(`[FEED] Last Action: ${data.event}`);
      addLog(`[FEED] News Synced: ${data.news?.length || 0} items found.`);
      setSentimentHistory(prev => [...prev.slice(1), Math.random() * 40 + 40]);
      addLog(`[AI] Optimized Ad Inventory for ${data.adSuggestions?.length || 0} categories.`);
    } catch (err) {
      addLog(`[ERROR] Network sync failed. Check API connectivity.`);
    } finally {
      setIsLoading(false);
      setIsForcing(false);
    }
  };

  useEffect(() => {
    fetchMatchUpdate();

    const handleVisibilityChange = () => {
      setIsTabActive(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Initial timers
    let intervalId: any;

    const setupTimers = () => {
      clearInterval(intervalId);
      // Inactive: 1 hour (3600000ms), Active: 2 hours (7200000ms)
      const duration = document.hidden ? 3600000 : 7200000;
      intervalId = setInterval(() => fetchMatchUpdate(false), duration);
      addLog(`[SYSTEM] Auto-refresh set to ${duration / 3600000}h mode.`);
    };

    setupTimers();

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearInterval(intervalId);
    };
  }, [isTabActive]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyber-blue p-6 md:p-10">
      <header className="max-w-[1400px] mx-auto flex justify-between items-center mb-12 border-b border-white/10 pb-8">
        <div className="flex items-center gap-4">
          <div onClick={onBack} className="w-12 h-12 bg-cyber-blue flex items-center justify-center cursor-pointer hover:rotate-90 transition-all">
            <Zap className="text-white w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-black uppercase flex items-center gap-3">
              Live Engine <span className="text-cyber-blue">Active</span>
              <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
            </h2>
            <span className="text-[10px] text-white/30 uppercase tracking-widest">{matchData?.venue || "Monitoring Feed..."}</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
           <button 
             onClick={() => fetchMatchUpdate(true)} 
             disabled={isLoading}
             className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors rounded text-[10px] font-bold uppercase tracking-widest text-white/60"
           >
             {isForcing ? <RefreshCw className="w-3 h-3 animate-spin text-cyber-blue" /> : <RefreshCw className="w-3 h-3 text-cyber-blue" />}
             Refresh
           </button>
           <button onClick={onBack} className="p-4 hover:bg-white/5 transition-colors border border-white/10">
             <X className="w-8 h-8" />
           </button>
        </div>
      </header>
      
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-8">
        {/* Left: Feed & Fanbase */}
        <div className="lg:col-span-4 space-y-8">
          <div className="cyber-card p-6 h-[320px] relative overflow-hidden">
             <div className="flex justify-between items-center mb-6">
               <span className="micro-label">Live Match Context</span>
               <Wifi className="w-4 h-4 text-cyber-blue" />
             </div>
             <div className="space-y-6">
                {matchData ? (
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }} 
                    animate={{ x: 0, opacity: 1 }}
                    className="relative z-10"
                  >
                     {/* Background Image for context */}
                     <div className="absolute -inset-6 opacity-10 pointer-events-none">
                        <img 
                          src={matchData.matchImageUrl} 
                          alt="Match Context" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                     </div>

                     <div className="flex justify-between items-end mb-4">
                        <h3 className="text-3xl font-display font-black uppercase">{matchData.teams.home} vs {matchData.teams.away}</h3>
                        <span className="text-cyber-blue font-mono text-xs mb-1">{matchData.score}</span>
                     </div>

                     <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-3 bg-white/5 border border-white/10 flex flex-col justify-center">
                           <span className="micro-label block mb-1 opacity-50">Total Runs</span>
                           <span className="text-2xl font-display font-bold text-white tracking-widest">{matchData.runs || "0"}</span>
                        </div>
                        <div className="p-3 bg-white/5 border border-white/10 flex flex-col justify-center">
                           <span className="micro-label block mb-1 opacity-50">Run Rate</span>
                           <span className="text-2xl font-display font-bold text-cyber-blue tracking-widest">{matchData.runRate || "0.0"}</span>
                        </div>
                     </div>
                     
                     <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-white/40">
                           <span>{matchData.teams.home} Fans</span>
                           <span>{matchData.teams.away} Fans</span>
                        </div>
                        <div className="h-2 bg-white/5 flex">
                           <motion.div 
                             initial={{ width: 0 }} 
                             animate={{ width: `${matchData.fanbaseWeight.home}%` }} 
                             className="h-full bg-cyber-blue" 
                           />
                           <div className="flex-1 bg-white/10" />
                        </div>
                        <div className="flex justify-between text-[10px] font-bold">
                           <span className="text-cyber-blue">{matchData.fanbaseWeight.home}%</span>
                           <span className="text-white/40">{matchData.fanbaseWeight.away}%</span>
                        </div>
                     </div>

                     <div className="p-3 bg-white/5 border-l-2 border-cyber-blue text-xs text-white/60">
                       <span className="font-bold text-cyber-blue uppercase mr-2">{matchData.moment}:</span>
                       {matchData.event}
                     </div>
                  </motion.div>
                ) : (
                  <div className="h-full flex items-center justify-center opacity-20">
                    <Loader2 className="animate-spin" />
                  </div>
                )}
             </div>
          </div>

          <div className="cyber-card p-6 h-[380px] flex flex-col font-mono text-[10px]">
             <div className="flex justify-between items-center mb-6">
               <span className="micro-label">Neural Log Output</span>
               <Radio className="w-4 h-4 text-cyber-green" />
             </div>
             <div className="flex-1 overflow-y-auto space-y-2 text-white/40 custom-scrollbar pr-4">
                {logs.map((log, i) => (
                  <div key={i} className={cn(
                    log.includes('[FEED]') && "text-white/80", 
                    log.includes('[AI]') && "text-cyber-blue font-bold", 
                    log.includes('[ERROR]') && "text-cyber-red"
                  )}>
                    {log}
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Middle: Audience Graph */}
        <div className="lg:col-span-3 space-y-8">
           <div className="cyber-card p-8 h-[732px] relative flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue/5 via-transparent to-transparent" />
              <div className="relative z-10">
                 <div className="flex justify-between items-start mb-10">
                    <span className="micro-label">Audience Resonance</span>
                    <Radio className="w-3 h-3 text-cyber-blue animate-pulse" />
                 </div>
                 <div className="flex items-center gap-6 mb-12">
                    <div className="w-16 h-16 rounded-full border border-cyber-blue/30 flex items-center justify-center">
                       <Eye className="w-6 h-6 text-cyber-blue" />
                    </div>
                    <div>
                      <span className="text-2xl font-display font-black uppercase text-white tracking-tight block">
                        {matchData?.moment || "Calculating..."}
                      </span>
                      <div className="flex gap-1 mt-2">
                          {[1,2,3,4,5].map(i => <div key={i} className={cn("h-1 w-6 bg-cyber-blue", i > 3 && "opacity-20")} />)}
                      </div>
                    </div>
                 </div>
              </div>
              <div className="flex-1 relative my-8">
                 <ResponsiveGraph points={sentimentHistory} />
              </div>
              <div className="space-y-4">
                 <div className="p-4 bg-white/2 border border-white/5 rounded">
                    <span className="micro-label block mb-2 opacity-50 text-[8px]">Who is watching?</span>
                    <span className="text-xl font-display font-black uppercase">Urban + Global</span>
                 </div>
                 <div className="p-4 bg-white/2 border border-white/5 rounded">
                    <span className="micro-label block mb-2 opacity-50 text-[8px]">Key Region</span>
                    <span className="text-xl font-display font-black uppercase">Tamil Nadu (42%)</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Right: Ads */}
        <div className="lg:col-span-5 space-y-8">
           <div className="cyber-card p-8 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-10">
                 <Shield className="w-5 h-5 text-cyber-blue" />
                 <span className="micro-label">Recommended Ads</span>
              </div>
              <div className="flex-1 grid md:grid-cols-2 gap-4">
                {matchData?.adSuggestions?.map((ad: any, i: number) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 bg-white/5 border border-white/10 rounded-xl flex flex-col justify-between hover:border-cyber-blue transition-colors group"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-4">
                       <span className="px-2 py-0.5 bg-cyber-blue/20 text-cyber-blue text-[8px] font-black uppercase tracking-widest rounded">
                         {ad.category}
                       </span>
                       <span className="text-[8px] font-mono text-white/20">{ad.brand}</span>
                      </div>
                      <h5 className="text-lg font-display font-bold uppercase mb-2 leading-tight group-hover:text-cyber-blue transition-colors">
                        {ad.copy}
                      </h5>
                      <p className="text-[10px] text-white/40 leading-relaxed">
                        {ad.logic}
                      </p>
                    </div>
                    <button className="mt-6 w-full py-2 bg-white/5 hover:bg-cyber-blue text-[8px] font-black uppercase tracking-widest transition-all border border-white/10">
                      Deploy Creative
                    </button>
                  </motion.div>
                )) || (
                  <div className="col-span-2 flex items-center justify-center py-20 opacity-20">
                    <Loader2 className="animate-spin" />
                  </div>
                )}
              </div>
           </div>
        </div>

        {/* News Feed Section */}
        <div className="lg:col-span-12 mt-8">
           <div className="cyber-card p-8">
              <div className="flex items-center gap-3 mb-8">
                 <Newspaper className="w-5 h-5 text-cyber-blue" />
                 <span className="micro-label">Realtime Cricket News Feed</span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {matchData?.news?.length > 0 ? matchData.news.map((n: any, i: number) => (
                   <motion.a 
                     key={i}
                     href={n.url}
                     target="_blank"
                     rel="noopener noreferrer"
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: i * 0.1 }}
                     className="group flex flex-col bg-white/5 border border-white/10 overflow-hidden hover:border-cyber-blue transition-all"
                   >
                     <div className="h-40 overflow-hidden relative">
                        <img 
                          src={n.imageUrl} 
                          alt={n.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                     </div>
                     <div className="p-4 flex-1">
                        <h4 className="text-sm font-display font-bold uppercase leading-snug group-hover:text-cyber-blue transition-colors line-clamp-2">
                          {n.title}
                        </h4>
                        <div className="mt-4 flex items-center justify-between opacity-40 text-[8px] uppercase font-bold tracking-[0.2em]">
                           <span>Live Match Report</span>
                           <TrendingUp className="w-3 h-3" />
                        </div>
                     </div>
                   </motion.a>
                 )) : (
                   <div className="col-span-4 py-20 flex flex-col items-center justify-center opacity-20">
                     <Loader2 className="w-10 h-10 animate-spin mb-4" />
                     <p className="micro-label">Aggregating Global Feeds...</p>
                   </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const ResponsiveGraph = ({ points }: { points: number[] }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
  
    useEffect(() => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
  
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 10; i++) {
          const y = (canvas.height / 10) * i;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
        }
  
        ctx.beginPath();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#3B82F6';
        const segmentWidth = canvas.width / (points.length - 1);
        points.forEach((p, i) => {
          const x = i * segmentWidth;
          const y = canvas.height - (p / 100) * canvas.height;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
  
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = grad;
        ctx.fill();
        
        // Data points
        points.forEach((p, i) => {
            const x = i * segmentWidth;
            const y = canvas.height - (p / 100) * canvas.height;
            ctx.fillStyle = '#3B82F6';
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            ctx.stroke();
        });
      };
  
      draw();
    }, [points]);
  
    return <canvas ref={canvasRef} width={1000} height={400} className="w-full h-full" />;
};

// --- Hero Section ---

const Hero = ({ onExplore }: { onExplore: () => void }) => {
  const [matchData, setMatchData] = useState<any>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch("/api/current-status");
        const data = await res.json();
        setMatchData(data);
      } catch (e) {
        console.error("Hero fetch error", e);
      }
    };
    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-cyber-blue)_0%,_transparent_70%)] blur-3xl opacity-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Live Audience Engine v4.0</span>
            </div>
            
            <h1 className="text-7xl md:text-8xl font-display font-black leading-[0.9] uppercase tracking-tighter mb-8 text-white">
              IPL Real-time <br />
              Ad <span className="text-cyber-blue italic">Targeting</span> <br />
              Powered by AI.
            </h1>
            
            <p className="text-xl text-white/40 max-w-lg mb-12 leading-relaxed font-light">
              The ultimate <span className="text-white font-bold underline decoration-cyber-blue decoration-2 underline-offset-8 decoration-dashed">Cricket Fanbase Analytics Engine</span>. Weaponize fanbase emotional shifts during live broadcasts with <span className="text-white italic font-bold">Live Sports Dynamic Creative Optimization</span>.
            </p>
            
            <div className="flex flex-wrap gap-6 items-center">
              <button 
                onClick={onExplore}
                className="px-10 py-5 bg-cyber-blue text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-black transition-all shadow-[0_20px_50px_-12px_rgba(59,130,246,0.5)]"
              >
                Start Optimizing Today
              </button>
              <button onClick={onExplore} className="flex items-center gap-3 group text-xs font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyber-blue">
                  <Play className="w-3 h-3 fill-white" />
                </div>
                See How It Works
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative"
          >
            <div className="cyber-card p-1 pb-0 overflow-hidden relative group">
               <img 
                 src={matchData?.matchImageUrl || "https://images.unsplash.com/photo-1540747913346-19e3adca174f?auto=format&fit=crop&q=80&w=1200"} 
                 alt={matchData ? `${matchData.teams.home} vs ${matchData.teams.away}` : "Stadium Lights"} 
                 className="w-full aspect-[4/3] object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0C0E14] via-transparent to-transparent" />
               
               <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="p-6 bg-black/40 backdrop-blur-md border border-white/10 rounded-xl">
                     <div className="flex justify-between items-center mb-6">
                        <span className="micro-label opacity-60">Fanbase Engagement</span>
                        <div className="flex items-center gap-2">
                           <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse" />
                           <span className="text-[8px] font-bold text-cyber-blue uppercase tracking-widest">Live Metric</span>
                        </div>
                     </div>
                     <h4 className="text-2xl text-white font-display font-black uppercase mb-4">
                       {matchData ? `${matchData.teams.home} vs ${matchData.teams.away}` : "Fetching Match..."}
                     </h4>
                     {matchData && (
                       <>
                         <div className="h-2 bg-white/5 rounded-full overflow-hidden flex mb-3">
                            <motion.div 
                              initial={{ width: 0 }} 
                              animate={{ width: `${matchData.fanbaseWeight.home}%` }} 
                              className="h-full bg-cyber-blue" 
                            />
                            <div className="flex-1 bg-white/10" />
                         </div>
                         <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                            <span className="text-cyber-blue">{matchData.teams.home} ({matchData.fanbaseWeight.home}%)</span>
                            <span className="text-white/40">{matchData.teams.away} ({matchData.fanbaseWeight.away}%)</span>
                         </div>
                       </>
                     )}
                  </div>
               </div>
            </div>
            
            {/* Abstract UI elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyber-blue/10 blur-3xl rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-purple-500/10 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Features (Core Inputs) Section ---

const CoreInputs = () => {
  const inputs = [
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Contextual Advertising",
      desc: "Live Cricket Contextual Advertising that dynamically detects the dominant fanbase per region to swap creative."
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "Regional Strategy",
      desc: "Regional Language Ad Strategy India powered by hyper-local targeting that shifts as the match progresses."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Sentiment Analysis",
      desc: "IPL Fan Sentiment Analysis for Brands. Our AI senses collective frustration or joy based on match conditions."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Momentum Insertion",
      desc: "Match Momentum Ad Insertion precisely during Wickets, Timeouts, or the Final Over tension peak."
    }
  ];

  return (
    <section className="py-32 bg-stadium-bg">
      <div className="container mx-auto px-6">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-10">
          <div>
            <span className="micro-label text-cyber-blue mb-6 block">The Algorithmic Core</span>
            <h2 className="text-6xl md:text-7xl font-display font-black uppercase leading-[0.9] text-white">
              Turning Emotion into <br />
              <span className="text-cyber-blue underline decoration-white/10 decoration-4 underline-offset-8">Direct Attribution.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/40 text-lg leading-relaxed">
            Our engine ingests thousands of data points per second, weighing every crowd cheer and every boundary to ensure your ad hits when the dopamine is highest.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {inputs.map((input, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="cyber-card p-10 group"
            >
              <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-cyber-blue group-hover:border-cyber-blue transition-colors">
                {React.cloneElement(input.icon as React.ReactElement, { className: "w-6 h-6 text-cyber-blue group-hover:text-white transition-colors" })}
              </div>
              <h3 className="text-2xl font-display font-black uppercase mb-6 text-white">{input.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm">{input.desc}</p>
              
              {input.title === "Match Moment" && (
                <div className="mt-8 flex flex-wrap gap-2">
                  {["Wicket", "Rain Delay", "Final Over"].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[8px] font-bold uppercase tracking-widest text-white/30 flex items-center gap-2">
                       {tag === "Final Over" && <div className="w-1 h-1 rounded-full bg-cyber-blue animate-pulse" />}
                       {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- App Component ---

// --- Technology Page View ---
const TechnologyPage = ({ onBack }: { onBack: () => void }) => (
  <div className="min-h-screen bg-black text-white p-10 pt-24 font-sans max-w-[1400px] mx-auto">
    <div className="mb-20">
      <button onClick={onBack} className="flex items-center gap-2 mb-10 text-cyber-blue font-bold uppercase tracking-widest text-[10px] hover:translate-x-[-10px] transition-transform">
        <ArrowUpRight className="w-5 h-5 rotate-[225deg]" /> Back to Headquarters
      </button>
      <h1 className="text-8xl font-display font-black uppercase mb-6 leading-tight">
        The Stack behind <br />the <span className="text-cyber-blue">Moments.</span>
      </h1>
      <p className="text-2xl text-white/40 max-w-2xl leading-relaxed">
        Our architecture is built for sub-millisecond decisioning in the highest stakes environment: <span className="text-white italic">Live Sports Broadcasting.</span>
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      {[
        { 
          title: "Computer Vision Core", 
          desc: "Real-time analysis of broadcast frames to identify boundary shots, wickets, and crowd intensity.",
          tag: "Visual Recon"
        },
        { 
          title: "Audio Sentiment Pulse", 
          desc: "Processing stadium acoustics to detect 'The Roar'—the deterministic signal for high-retainment ad slots.",
          tag: "Sonic Analysis"
        },
        { 
          title: "Programmatic Yield OS", 
          desc: "Bidding and swapping creatives across OTT and TV streams in less than 12ms.",
          tag: "Latency Zero"
        }
      ].map((tech, i) => (
        <div key={i} className="p-10 bg-white/5 border border-white/10 hover:border-cyber-blue transition-colors group">
          <span className="text-cyber-blue font-mono text-xs mb-8 block uppercase tracking-widest">[{tech.tag}]</span>
          <h3 className="text-3xl font-display font-black uppercase mb-6 group-hover:text-cyber-blue transition-colors">
            {tech.title}
          </h3>
          <p className="text-white/40 leading-relaxed">
            {tech.desc}
          </p>
        </div>
      ))}
    </div>

    <div className="mt-32 p-16 bg-white/5 border border-white/10 relative overflow-hidden">
       <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-blue/10 blur-[100px]" />
       <h2 className="text-4xl font-display font-black uppercase mb-10">Integration Pipeline</h2>
       <div className="grid md:grid-cols-4 gap-10">
          {["Broadcast Feed", "Neural Inference", "Creative Asset Repo", "Ad Insertion API"].map((step, i) => (
            <div key={i} className="relative">
               <div className="text-cyber-blue text-4xl font-display font-black mb-4">0{i+1}</div>
               <div className="text-sm font-bold uppercase tracking-widest text-white/60">{step}</div>
               {i < 3 && <div className="hidden md:block absolute top-6 -right-5 text-white/10"><ChevronRight /></div>}
            </div>
          ))}
       </div>
    </div>
  </div>
);

// --- Audiences Page View ---
const AudiencesPage = ({ onBack }: { onBack: () => void }) => (
  <div className="min-h-screen bg-black text-white p-10 pt-24 font-sans max-w-[1400px] mx-auto">
    <div className="mb-20">
      <button onClick={onBack} className="flex items-center gap-2 mb-10 text-cyber-blue font-bold uppercase tracking-widest text-[10px] hover:translate-x-[-10px] transition-transform">
        <ArrowUpRight className="w-5 h-5 rotate-[225deg]" /> Back to HQ
      </button>
      <h1 className="text-8xl font-display font-black uppercase mb-10">Who's <br />Watching?</h1>
    </div>
    
    <div className="grid md:grid-cols-3 gap-8">
       {[
         { name: "The Ultra-Fan", reach: "42M+", traits: "Sticks through timeouts, high emotional response." },
         { name: "The Casual Streamer", reach: "115M+", traits: "Multi-tasking, high sensitivity to repetitive ads." },
         { name: "Regional Loyalist", reach: "88M+", traits: "Language specific, responds to hyper-local symbols." }
       ].map(s => (
         <div key={s.name} className="p-12 border border-white/10 bg-white/5 relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-4 font-mono text-cyber-blue opacity-20 group-hover:opacity-100 transition-opacity">{s.reach}</div>
            <h3 className="text-3xl font-display font-black mb-6 uppercase">{s.name}</h3>
            <p className="text-white/40 leading-relaxed mb-6 italic">"{s.traits}"</p>
            <div className="h-1 w-0 bg-cyber-blue group-hover:w-full transition-all duration-700" />
         </div>
       ))}
    </div>
  </div>
);

// --- Partners Page View ---
const PartnersPage = ({ onBack }: { onBack: () => void }) => (
  <div className="min-h-screen bg-black text-white p-10 pt-24 font-sans max-w-[1400px] mx-auto">
    <div className="mb-20">
      <button onClick={onBack} className="flex items-center gap-2 mb-10 text-cyber-blue font-bold uppercase tracking-widest text-[10px] hover:translate-x-[-10px] transition-transform">
        <ArrowUpRight className="w-5 h-5 rotate-[225deg]" /> Back to HQ
      </button>
      <h1 className="text-8xl font-display font-black uppercase mb-10">Trusted by <br /><span className="text-cyber-blue">The Titans.</span></h1>
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {["RELIANCE", "TATA", "DREAM11", "CEAT", "JIO", "VIVO", "STAR SPORTS", "DISNEY+"].map(brand => (
        <div key={brand} className="h-32 flex items-center justify-center border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors grayscale hover:grayscale-0">
           <span className="text-xl font-display font-black tracking-widest opacity-30">{brand}</span>
        </div>
      ))}
    </div>
  </div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [view, setView] = useState<'landing' | 'dashboard' | 'tech' | 'audiences' | 'partners'>('landing');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update hash for "new page" feel
  useEffect(() => {
    if (view !== 'landing') {
      window.history.pushState(null, '', `#${view}`);
      window.scrollTo(0, 0);
    } else {
      window.history.pushState(null, '', '/');
    }
  }, [view]);

  if (view === 'dashboard') return <Dashboard onBack={() => setView('landing')} />;
  if (view === 'tech') return <TechnologyPage onBack={() => setView('landing')} />;
  if (view === 'audiences') return <AudiencesPage onBack={() => setView('landing')} />;
  if (view === 'partners') return <PartnersPage onBack={() => setView('landing')} />;

  const seoKeywords = [
    "IPL Real-time Ad Targeting", "Cricket Fanbase Analytics Engine", "Live Sports Dynamic Creative Optimization",
    "Indian Premier League Media Buying AI", "Contextual Advertising for Live Cricket", "AI-Powered Sports Broadcast Monetization",
    "Hyper-local Cricket Audience Segmentation", "Match Momentum Ad Insertion", "IPL Fan Sentiment Analysis for Brands",
    "Regional Language Ad Strategy India", "Second Screen Engagement for Cricket", "Programmatic Advertising Indian Sports",
    "Cricket Viewership Demographic Insights", "Live Match Emotional Trigger Marketing", "OTT Advertising AI for IPL 2026"
  ];

  return (
    <SmoothScroll>
      <div className="bg-stadium-bg min-h-screen selection:bg-cyber-blue selection:text-white">
        {/* SEO Hidden Keywords */}
        <section className="sr-only">
          {seoKeywords.map(k => <span key={k}>{k}</span>)}
        </section>

        {/* Navigation */}
        <nav className={cn(
          "fixed top-0 w-full z-50 py-8 transition-all duration-700",
          isScrolled ? "bg-stadium-bg/90 backdrop-blur-3xl border-b border-white/5 py-5" : "bg-transparent"
        )}>
          <div className="max-w-[1400px] mx-auto px-10 flex justify-between items-center text-white">
            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setView('landing')}>
              <div className="w-10 h-10 bg-cyber-blue flex items-center justify-center rounded-none group-hover:rotate-90 transition-all duration-700">
                <Zap className="text-white w-6 h-6 fill-current" />
              </div>
              <span className="text-2xl font-display font-black tracking-tight uppercase">Break<span className="text-cyber-blue">IQ</span></span>
            </div>

            <div className="hidden md:flex items-center gap-16 text-[10px] uppercase font-bold tracking-[0.3em] text-white/40">
              <button 
                onClick={() => setView('tech')}
                className="hover:text-white transition-colors relative group"
              >
                Technology
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-cyber-blue group-hover:w-full transition-all duration-500" />
              </button>
              <button 
                onClick={() => setView('audiences')}
                className="hover:text-white transition-colors relative group"
              >
                Audiences
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-cyber-blue group-hover:w-full transition-all duration-500" />
              </button>
              <button 
                onClick={() => setView('partners')}
                className="hover:text-white transition-colors relative group"
              >
                Partners
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-cyber-blue group-hover:w-full transition-all duration-500" />
              </button>
              <button 
                onClick={() => setView('dashboard')}
                className="px-8 py-3 bg-white text-black hover:bg-cyber-blue hover:text-white transition-all duration-500 font-black"
              >
                Get Access
              </button>
            </div>

            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(true)}>
              <Menu className="w-8 h-8" />
            </button>
          </div>
        </nav>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-[60] bg-black p-10 flex flex-col"
            >
              <div className="flex justify-between items-center mb-20">
                <span className="text-2xl font-display font-black uppercase">Break<span className="text-cyber-blue">IQ</span></span>
                <button onClick={() => setIsMenuOpen(false)}><X className="w-10 h-10" /></button>
              </div>
              <div className="flex flex-col gap-10 text-5xl font-display font-black uppercase">
              <button className="text-left" onClick={() => { setIsMenuOpen(false); setView('tech'); }}>Technology</button>
              <button className="text-left" onClick={() => { setIsMenuOpen(false); setView('audiences'); }}>Audiences</button>
              <button className="text-left" onClick={() => { setIsMenuOpen(false); setView('partners'); }}>Partners</button>
            </div>
              <button 
                onClick={() => { setIsMenuOpen(false); setView('dashboard'); }}
                className="mt-auto py-8 bg-cyber-blue text-white font-black uppercase tracking-widest text-lg"
              >
                Get Started
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Section */}
        <Hero onExplore={() => setView('dashboard')} />
        
        {/* Features Section */}
        <CoreInputs />

        {/* Global Stats Grid - Simplified and refined */}
        <section className="px-10 py-0 overflow-hidden">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid md:grid-cols-3 gap-0 border-y border-white/5">
               {[
                 { label: "Processing Latency", value: "<12ms", desc: "Sub-visual decisions in live streams." },
                 { label: "Retention Delta", value: "+84%", desc: "Viewership sustained during breaks." },
                 { label: "Ecosystem Yield", value: "11.4x", desc: "Average advertiser ROI multiplier." }
               ].map((stat, i) => (
                 <motion.div 
                   key={i} 
                   whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                   className="py-24 px-12 md:px-20 border-r last:border-r-0 border-white/5 group transition-all duration-700"
                 >
                   <span className="micro-label mb-16 block text-white/20 group-hover:text-cyber-blue transition-colors tracking-[0.4em]">{stat.label}</span>
                   <span className="text-7xl lg:text-8xl font-display font-black block mb-8 leading-[0.8] tracking-tighter text-white">{stat.value}</span>
                   <p className="text-sm text-white/30 max-w-[200px] group-hover:text-white/60 transition-colors leading-relaxed font-light">{stat.desc}</p>
                 </motion.div>
               ))}
            </div>
          </div>
        </section>

        {/* Horizontal Case Studies */}
        <HorizontalSection onExplore={() => setView('dashboard')} />

        {/* Dynamic CTA */}
        <section className="px-10 py-60 relative overflow-hidden bg-[#050505]">
           <div className="absolute inset-0 z-0 overflow-hidden opacity-10 flex items-center">
              <span className="text-[30vh] font-display font-black uppercase whitespace-nowrap text-white/5 animate-marquee select-none">
                SYNC THE STADIUM • SYNC THE STADIUM • SYNC THE STADIUM • 
              </span>
           </div>
           
           <div className="max-w-[1400px] mx-auto text-center relative z-10">
              <span className="micro-label text-cyber-blue mb-12 block select-none">Next Generation Media</span>
              <h2 className="text-7xl md:text-huge mb-16 text-white uppercase font-black leading-[0.9] tracking-tighter">Ready to <br /><span className="text-cyber-blue italic">own the</span> moment?</h2>
              <div className="flex flex-col md:flex-row items-center justify-center gap-10">
                 <button onClick={() => setView('dashboard')} className="px-20 py-10 bg-cyber-blue text-white font-black uppercase tracking-[0.4em] text-xs hover:bg-white hover:text-black transition-all duration-500 shadow-[0_20px_50px_-12px_rgba(59,130,246,0.3)]">
                   Experience Engine 4.0
                 </button>
                 <button className="px-12 py-10 border border-white/10 text-white font-black uppercase tracking-[0.4em] text-xs hover:bg-white/5 transition-all">
                   Talk to an Architect
                 </button>
              </div>
           </div>
        </section>

        {/* Footer */}
        <footer className="px-10 py-32 border-t border-white/5 bg-neutral-950">
           <div className="max-w-[1400px] mx-auto">
              <div className="grid md:grid-cols-12 gap-24 mb-32">
                 <div className="md:col-span-4">
                    <div className="flex items-center gap-3 mb-12">
                      <div className="w-8 h-8 bg-cyber-blue flex items-center justify-center rounded-none">
                        <Zap className="text-white w-5 h-5 fill-current" />
                      </div>
                      <span className="text-2xl font-display font-black tracking-tight uppercase">Break<span className="text-cyber-blue">IQ</span></span>
                    </div>
                    <p className="text-lg text-white/20 leading-relaxed font-light">
                      Real-time audience orchestration for the next generation of sports media. Built in Bengaluru, scaling the world.
                    </p>
                 </div>

                 <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-12">
                    {[
                      { title: "Engine", links: ["Pulse Matrix", "Programmatic", "Yield OS", "Safety"] },
                      { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
                      { title: "Resources", links: ["Documentation", "Case Studies", "Blog", "Whitepaper"] },
                      { title: "Legal", links: ["Privacy", "Terms", "Security", "Ethics"] }
                    ].map((group, i) => (
                      <div key={i}>
                        <h4 className="micro-label mb-10 text-white/50">{group.title}</h4>
                        <ul className="space-y-6">
                           {group.links.map((link, j) => (
                             <li key={j}>
                               <a href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-white/20 hover:text-cyber-blue transition-colors">
                                 {link}
                               </a>
                             </li>
                           ))}
                        </ul>
                      </div>
                    ))}
                 </div>
              </div>
              
              <div className="flex flex-col md:flex-row justify-between items-center py-12 border-t border-white/5 gap-8">
                 <span className="text-[10px] text-white/5 uppercase tracking-[0.4em]">&copy; 2026 BreakIQ Artificial Intelligence. All Rights Reserved.</span>
                 <div className="flex gap-12">
                    <a href="#" className="text-[10px] text-white/10 hover:text-white transition-colors uppercase tracking-[0.4em]">Twitter</a>
                    <a href="#" className="text-[10px] text-white/10 hover:text-white transition-colors uppercase tracking-[0.4em]">LinkedIn</a>
                    <a href="#" className="text-[10px] text-white/10 hover:text-white transition-colors uppercase tracking-[0.4em]">YouTube</a>
                 </div>
              </div>
           </div>
        </footer>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </SmoothScroll>
  );
}
