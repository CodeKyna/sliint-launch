"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [showLogos, setShowLogos] = useState(false);
  const [logoPhase, setLogoPhase] = useState<"none" | "in" | "out">("none");
  const [countdown, setCountdown] = useState<number | null>(null);
  const [showLaunchMessage, setShowLaunchMessage] = useState(false);
  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [particles, setParticles] = useState<{left: string, duration: string, delay: string}[]>([]);

  const launchAudioRef = useRef<HTMLAudioElement | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Generate particles on client start
    const newParticles = [...Array(20)].map(() => ({
      left: `${Math.random() * 100}%`,
      duration: `${15 + Math.random() * 25}s`,
      delay: `${Math.random() * 10}s`,
    }));
    setParticles(newParticles);

    const handleKeyPress = (e: KeyboardEvent) => {
      if (!hasInteracted && !isRedirecting) {
        handleFirstInteraction();
      }

      if (e.key === "Enter") {
        handleRedirect();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [hasInteracted, isRedirecting]);

  const handleFirstInteraction = () => {
    if (hasInteracted || isRedirecting) return;
    setHasInteracted(true);
    
    if (ambientAudioRef.current) {
      ambientAudioRef.current.play().then(() => {
        setAmbientPlaying(true);
      }).catch(err => console.log("Ambient Audio Play Failed:", err));
    }
  };

  const toggleAmbient = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!ambientAudioRef.current || isRedirecting) return;

    if (ambientPlaying) {
      ambientAudioRef.current.pause();
      setAmbientPlaying(false);
    } else {
      ambientAudioRef.current.play().then(() => {
        setAmbientPlaying(true);
      }).catch(err => console.log("Ambient Play Failed:", err));
    }
    
    if (!hasInteracted) setHasInteracted(true);
  };

  const handleRedirect = () => {
    if (isRedirecting) return;
    
    setIsRedirecting(true);
    
    // Audio control
    if (ambientAudioRef.current) {
      ambientAudioRef.current.pause();
      setAmbientPlaying(false);
    }
    if (launchAudioRef.current) {
      launchAudioRef.current.play().catch(err => console.error("Launch Audio failed", err));
    }

    // Sequence for ceremonial launch
    setTimeout(() => {
      setShowLogos(true);
      setLogoPhase("in");
    }, 500);

    setTimeout(() => {
      setLogoPhase("out");
    }, 3500);

    setTimeout(() => {
      setShowLogos(false);
      setCountdown(3);
    }, 4500);

    setTimeout(() => setCountdown(2), 5700);
    setTimeout(() => setCountdown(1), 6900);

    setTimeout(() => {
      setCountdown(null);
      setShowLaunchMessage(true);
    }, 8100);

    setTimeout(() => {
      window.location.href = "https://slintgl.com";
    }, 10500); 
  };

  return (
    <div 
      className="relative min-h-screen w-full flex flex-col items-center justify-between overflow-hidden font-sans bg-[#010805] page-transition"
      onClick={!hasInteracted ? handleFirstInteraction : undefined}
    >
      {/* Audio Elements */}
      <audio ref={ambientAudioRef} src="/ambient.mp3" loop preload="auto" />
      <audio ref={launchAudioRef} src="/launch.mp3" preload="auto" />

      {/* Cinematic Overlays */}
      <div className="noise-texture" />
      
      {/* Drifting Background Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] animate-glow-drift" style={{ '--duration': '25s' } as any} />
        <div className="absolute bottom-[10%] right-[15%] w-[500px] h-[500px] bg-nature-green/10 rounded-full blur-[120px] animate-glow-drift" style={{ '--duration': '35s' } as any} />
      </div>

      {/* Optical Flare Layers */}
      {!isRedirecting && (
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden opacity-30">
          <div className="absolute top-0 left-[-100%] w-full h-[500px] bg-gradient-to-r from-transparent via-gold/10 to-transparent animate-flare" style={{ '--delay': '0s' } as any} />
          <div className="absolute bottom-0 left-[-100%] w-full h-[300px] bg-gradient-to-r from-transparent via-gold/5 to-transparent animate-flare" style={{ '--delay': '6s' } as any} />
        </div>
      )}

      {/* Decorative Floating Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {particles.map((p, i) => (
          <div 
            key={i}
            className="absolute bottom-[-10vh] w-[2px] h-[2px] bg-gold/30 rounded-full blur-[1px] animate-float"
            style={{ 
              left: p.left,
              '--duration': p.duration,
              '--delay': p.delay,
            } as any}
          />
        ))}
      </div>

      {/* Background - Nature Base */}
      <div className="absolute inset-0 z-0 text-[0px]">
        <Image
          src="https://images.unsplash.com/photo-1588612143465-a489146ec78c?q=80&w=2600&auto=format&fit=crop"
          alt="Ancient Sri Lanka Nature"
          fill
          className={`object-cover animate-slow-pan transition-all duration-[5000ms] ease-in-out ${isRedirecting ? 'scale-[2.5] blur-3xl opacity-10' : 'scale-100 opacity-50'}`}
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#010805] via-transparent to-[#010805] z-10" />
      </div>

      {/* Ambient Sound Toggle */}
      {!isRedirecting && (
        <div 
          onClick={toggleAmbient}
          className="fixed top-12 right-12 z-40 flex items-center gap-4 glass-panel-refined px-6 py-3 rounded-full cursor-pointer hover:bg-white/5 transition-all duration-500 group"
        >
          <div className="flex items-center gap-1">
             {[1, 2, 3].map((i) => (
               <div 
                 key={i}
                 className={`w-1 bg-gold transition-all duration-300 ${ambientPlaying ? 'animate-music-bar' : 'h-1 opacity-30'}`}
                 style={{ animationDelay: `${i * 0.1}s` }}
               />
             ))}
          </div>
          <span className="text-gold/60 text-[10px] tracking-[0.3em] uppercase font-bold group-hover:text-gold transition-colors">
            {ambientPlaying ? 'Melody On' : 'Melody Off'}
          </span>
        </div>
      )}

      {/* Brand Logos - Left */}
      {!isRedirecting && (
        <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex animate-reveal-slow opacity-0" style={{ animationDelay: '1500ms' }}>
          <div className="relative w-[300px] h-[300px] flex items-center justify-center glass-panel-refined rounded-3xl p-8 hover:bg-white/5 transition-all duration-700 group">
            <Image 
              src="/logo-y.png" 
              alt="SLINTGL" 
              width={300} 
              height={300} 
              className="object-contain filter drop-shadow-[0_0_30px_rgba(197,160,33,0.3)] group-hover:scale-110 transition-transform duration-700" 
            />
          </div>
        </div>
      )}

      {/* Brand Logos - Right */}
      {!isRedirecting && (
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex animate-reveal-slow opacity-0" style={{ animationDelay: '1800ms' }}>
          <div className="relative w-[300px] h-[300px] flex items-center justify-center glass-panel-refined rounded-3xl p-8 hover:bg-white/5 transition-all duration-700 group">
            <Image 
              src="/wftga-logo.png" 
              alt="WFTGA" 
              width={300} 
              height={300} 
              className="object-contain filter drop-shadow-[0_0_30px_rgba(197,160,33,0.3)] group-hover:scale-110 transition-transform duration-700" 
            />
          </div>
        </div>
      )}

      {/* Top Decoration */}
      <div className="relative z-20 mt-12 flex flex-col items-center gap-2 opacity-50">
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
        <span className="text-gold/60 text-[10px] tracking-[1.5em] uppercase font-light ml-[1.5em]"> Colombo </span>
      </div>

      {/* Main Elegant Content Area */}
      <div 
        className={`relative z-20 flex flex-col items-center text-center px-6 max-w-6xl transition-all duration-[1500ms] ease-in-out ${isRedirecting ? 'opacity-0 scale-90 translate-y-20' : 'opacity-100 scale-100'}`}
      >
        <div className="mb-10 animate-reveal-slow opacity-0" style={{ animationDelay: '300ms' }}>
          <h2 className="text-gold/50 text-sm md:text-base font-medium tracking-[0.6em] uppercase mb-4 animate-heartbeat-soft">
            Ayubowan
          </h2>
          <div className="w-16 h-[1px] bg-gold/20 mx-auto" />
        </div>

        <div className="space-y-12 animate-reveal-slow opacity-0" style={{ animationDelay: '600ms' }}>
          <h1 className="text-6xl md:text-[10rem] font-serif font-black tracking-tight text-gradient-majestic leading-[0.85]">
            SLINTGL
          </h1>
          <div className="space-y-6">
            <p className="text-zinc-400 text-lg md:text-xl font-light tracking-[0.3em] max-w-4xl mx-auto uppercase">
               Sri Lanka Institute of <br />
               National Tourist Guide Lecturers
            </p>
            <div className="h-[2px] w-24 bg-sandalwood/10 mx-auto rounded-full" />
            <p className="text-zinc-500 text-xs md:text-sm font-light italic tracking-[0.4em] leading-relaxed uppercase">
              Establishing a legacy of excellence in global tourism.
            </p>
          </div>
        </div>

        <div 
          className="mt-28 group relative cursor-pointer animate-reveal-slow opacity-0" 
          style={{ animationDelay: '1200ms' }}
          onClick={(e) => { e.stopPropagation(); handleRedirect(); }}
        >
          <div className="flex flex-col items-center gap-6">
            <div className="relative px-20 py-7 overflow-hidden rounded-full border border-gold/20 group-hover:border-gold/50 group-hover:shadow-[0_0_60px_rgba(197,160,33,0.1)] transition-all duration-700">
               <div className="absolute inset-0 bg-gold/5 backdrop-blur-md group-hover:bg-gold/10 transition-all duration-700" />
               <span className="relative z-10 text-gold text-xs md:text-sm font-bold tracking-[1em] uppercase inline-block transition-transform group-hover:scale-105 ml-[1em]">
                 Enter Gateway
               </span>
            </div>
            <span className="text-zinc-600 text-[9px] tracking-[0.6em] uppercase group-hover:text-zinc-300 transition-colors">
              press enter to ceremonial launch
            </span>
          </div>
        </div>
      </div>

      {/* Ceremonial Overlay */}
      {(showLogos || countdown !== null || showLaunchMessage) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-12 backdrop-blur-3xl animate-in fade-in duration-1000">
          
          {/* Phase 1: Dual Logos */}
          {showLogos && (
            <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32 w-full max-w-7xl">
              <div className={`relative w-[280px] h-[280px] md:w-[450px] md:h-[450px] flex items-center justify-center ${logoPhase === 'in' ? 'animate-logo-in' : 'animate-logo-out'}`}>
                <Image src="/logo-y.png" alt="SLINTGL" width={500} height={500} className="object-contain filter drop-shadow-[0_0_80px_rgba(0,0,0,0.8)]" priority />
              </div>
              <div className={`relative w-[280px] h-[280px] md:w-[450px] md:h-[450px] flex items-center justify-center ${logoPhase === 'in' ? 'animate-logo-in' : 'animate-logo-out'}`} style={{ animationDelay: '0.2s' }}>
                <Image src="/wftga-logo.png" alt="WFTGA" width={500} height={500} className="object-contain filter drop-shadow-[0_0_80px_rgba(0,0,0,0.8)]" priority />
              </div>
            </div>
          )}

          {/* Phase 2: Countdown */}
          {countdown !== null && (
            <div className="flex flex-col items-center gap-12">
               <span className="text-gold/60 text-lg md:text-2xl tracking-[1.5em] uppercase font-light animate-pulse">Launching</span>
               <div className="relative flex items-center justify-center">
                 <span key={countdown} className="text-8xl md:text-[15rem] font-serif font-black text-white drop-shadow-[0_0_100px_rgba(255,255,255,0.2)] animate-countdown">
                   {countdown}
                 </span>
               </div>
            </div>
          )}

          {/* Phase 3: Launch Message */}
          {showLaunchMessage && (
            <div className="flex flex-col items-center text-center max-w-4xl space-y-12 animate-launch-text">
               <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-gold to-transparent animate-pulse" />
               <h3 className="text-3xl md:text-6xl font-serif font-black text-gradient-majestic tracking-tight leading-tight">
                 Unveiling the Golden Gateway <br /> to Our Heritage
               </h3>
               <div className="w-24 h-24 border border-gold/40 rounded-full flex items-center justify-center animate-spin-slow">
                  <div className="w-16 h-16 border border-gold/20 rounded-full animate-ping" />
               </div>
            </div>
          )}
        </div>
      )}

      {/* Footer Decoration */}
      <div className="relative z-20 mb-12 flex flex-col items-center gap-6 opacity-30 text-center">
        <div className="w-64 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent mx-auto" />
        <div className="flex gap-16 text-[9px] text-[#2d4d3e] tracking-[1em] uppercase font-bold">
           <span>Ancient Roots</span>
           <span>Global Future</span>
        </div>
      </div>
    </div>
  );
}
