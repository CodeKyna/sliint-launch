"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [showLogos, setShowLogos] = useState(false);
  const [logoPhase, setLogoPhase] = useState<"none" | "in" | "out">("none");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showLoadingBar, setShowLoadingBar] = useState(false);
  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [particles, setParticles] = useState<
    { left: string; duration: string; delay: string }[]
  >([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const launchAudioRef = useRef<HTMLAudioElement | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);

  // Sri Lankan Tourism Places Slideshow
  const sriLankanPlaces = [
    {
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2600&auto=format&fit=crop",
      alt: "Sigiriya Rock Fortress",
    },
    {
      url: "https://images.unsplash.com/photo-1588612143465-a489146ec78c?q=80&w=2600&auto=format&fit=crop",
      alt: "Ancient Temple",
    },
    {
      url: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2600&auto=format&fit=crop",
      alt: "Tea Plantations",
    },
    {
      url: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=2600&auto=format&fit=crop",
      alt: "Tropical Beach",
    },
    {
      url: "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?q=80&w=2600&auto=format&fit=crop",
      alt: "Buddhist Temple",
    },
    {
      url: "https://images.unsplash.com/photo-1594907874578-7b3e0c2d8f11?q=80&w=2600&auto=format&fit=crop",
      alt: "Wildlife Safari",
    },
  ];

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

  // Slideshow auto-advance effect
  useEffect(() => {
    if (isRedirecting) return;

    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sriLankanPlaces.length);
    }, 8000); // Change slide every 8 seconds

    return () => clearInterval(slideInterval);
  }, [isRedirecting, sriLankanPlaces.length]);

  const handleFirstInteraction = () => {
    if (hasInteracted || isRedirecting) return;
    setHasInteracted(true);

    if (ambientAudioRef.current) {
      ambientAudioRef.current
        .play()
        .then(() => {
          setAmbientPlaying(true);
        })
        .catch((err) => console.log("Ambient Audio Play Failed:", err));
    }
  };

  const toggleAmbient = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!ambientAudioRef.current || isRedirecting) return;

    if (ambientPlaying) {
      ambientAudioRef.current.pause();
      setAmbientPlaying(false);
    } else {
      ambientAudioRef.current
        .play()
        .then(() => {
          setAmbientPlaying(true);
        })
        .catch((err) => console.log("Ambient Play Failed:", err));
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
      launchAudioRef.current
        .play()
        .catch((err) => console.error("Launch Audio failed", err));
    }

    // Phase 1: Show loading bar with smooth progress
    setTimeout(() => {
      setShowLoadingBar(true);

      // Smoothly animate loading progress
      const duration = 3000; // 3 seconds
      const steps = 60;
      const increment = 100 / steps;
      const stepDuration = duration / steps;

      let currentProgress = 0;
      const progressInterval = setInterval(() => {
        currentProgress += increment;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(progressInterval);
        }
        setLoadingProgress(currentProgress);
      }, stepDuration);
    }, 300);

    // Phase 2: After loading completes, show logos zoom in
    setTimeout(() => {
      setShowLoadingBar(false);
      setShowLogos(true);
      setLogoPhase("in");
    }, 3800);

    // Phase 3: Logos zoom out
    setTimeout(() => {
      setLogoPhase("out");
    }, 6500);

    // Phase 4: Redirect to main website
    setTimeout(() => {
      window.location.href = "https://slintgl.com";
    }, 8500);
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
        <div
          className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] animate-glow-drift"
          style={{ "--duration": "25s" } as any}
        />
        <div
          className="absolute bottom-[10%] right-[15%] w-[500px] h-[500px] bg-nature-green/10 rounded-full blur-[120px] animate-glow-drift"
          style={{ "--duration": "35s" } as any}
        />
      </div>

      {/* Optical Flare Layers */}
      {!isRedirecting && (
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden opacity-30">
          <div
            className="absolute top-0 left-[-100%] w-full h-[500px] bg-gradient-to-r from-transparent via-gold/10 to-transparent animate-flare"
            style={{ "--delay": "0s" } as any}
          />
          <div
            className="absolute bottom-0 left-[-100%] w-full h-[300px] bg-gradient-to-r from-transparent via-gold/5 to-transparent animate-flare"
            style={{ "--delay": "6s" } as any}
          />
        </div>
      )}

      {/* Decorative Floating Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute bottom-[-10vh] w-[2px] h-[2px] bg-gold/30 rounded-full blur-[1px] animate-float"
            style={
              {
                left: p.left,
                "--duration": p.duration,
                "--delay": p.delay,
              } as any
            }
          />
        ))}
      </div>

      {/* Background - Sri Lankan Tourism Slideshow */}
      <div className="absolute inset-0 z-0 text-[0px]">
        {sriLankanPlaces.map((place, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-[3000ms] ease-in-out ${currentSlide === index ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={place.url}
              alt={place.alt}
              fill
              className={`object-cover animate-slow-pan ${isRedirecting ? "scale-[2.5] blur-3xl" : "scale-100"}`}
              priority={index === 0}
              unoptimized
            />
          </div>
        ))}
        {/* Darker overlay for more subtle background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010805] via-[#010805]/70 to-[#010805] z-10" />
        <div className="absolute inset-0 bg-black/40 z-10" />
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
                className={`w-1 bg-gold transition-all duration-300 ${ambientPlaying ? "animate-music-bar" : "h-1 opacity-30"}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
          <span className="text-gold/60 text-[10px] tracking-[0.3em] uppercase font-bold group-hover:text-gold transition-colors">
            {ambientPlaying ? "Melody On" : "Melody Off"}
          </span>
        </div>
      )}

      {/* Brand Logos - Left */}
      {!isRedirecting && (
        <div
          className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex animate-reveal-slow opacity-0"
          style={{ animationDelay: "1500ms" }}
        >
          <div className="relative w-[360px] h-[360px] flex items-center justify-center glass-panel-refined rounded-3xl p-8 hover:bg-white/5 transition-all duration-700 group">
            {/* Elegant golden ring accent */}
            <div className="absolute inset-0 rounded-3xl border-2 border-gold/20 group-hover:border-gold/40 transition-all duration-700 animate-pulse-slow" />
            <div className="absolute inset-2 rounded-[22px] border border-gold/10 group-hover:border-gold/20 transition-all duration-700" />

            <Image
              src="/logo-y.png"
              alt="SLINTGL"
              width={360}
              height={360}
              className="object-contain filter drop-shadow-[0_0_50px_rgba(197,160,33,0.6)] group-hover:drop-shadow-[0_0_80px_rgba(197,160,33,0.8)] group-hover:scale-110 transition-all duration-700 animate-logo-glow"
            />
          </div>
        </div>
      )}

      {/* Brand Logos - Right */}
      {!isRedirecting && (
        <div
          className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex animate-reveal-slow opacity-0"
          style={{ animationDelay: "1800ms" }}
        >
          <div className="relative w-[280px] h-[280px] flex items-center justify-center glass-panel-refined rounded-3xl p-8 hover:bg-white/5 transition-all duration-700 group">
            <Image
              src="/wftga-logo.png"
              alt="WFTGA"
              width={280}
              height={280}
              className="object-contain filter drop-shadow-[0_0_25px_rgba(197,160,33,0.25)] group-hover:scale-110 transition-transform duration-700"
            />
          </div>
        </div>
      )}

      {/* Top Decoration */}
      <div className="relative z-20 mt-12 flex flex-col items-center gap-2 opacity-50">
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
        <span className="text-gold/60 text-[10px] tracking-[1.5em] uppercase font-light ml-[1.5em]">
          {" "}
          Colombo{" "}
        </span>
      </div>

      {/* Main Elegant Content Area */}
      <div
        className={`relative z-20 flex flex-col items-center text-center px-6 max-w-6xl transition-all duration-[1500ms] ease-in-out ${isRedirecting ? "opacity-0 scale-90 translate-y-20" : "opacity-100 scale-100"}`}
      >
        {/* Dynamic Spotlight Effects */}
        {!isRedirecting && (
          <>
            <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-gold/15 via-gold/5 to-transparent rounded-full blur-3xl animate-spotlight-pulse pointer-events-none" />
            <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-radial from-gold/10 to-transparent rounded-full blur-2xl animate-light-drift-left pointer-events-none" />
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-radial from-sandalwood/10 to-transparent rounded-full blur-2xl animate-light-drift-right pointer-events-none" />

            {/* Animated Light Rays */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[600px] bg-gradient-to-b from-transparent via-gold/20 to-transparent rotate-[-15deg] animate-ray-1" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[600px] bg-gradient-to-b from-transparent via-gold/15 to-transparent rotate-[15deg] animate-ray-2" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-[500px] bg-gradient-to-b from-transparent via-sandalwood/10 to-transparent rotate-[0deg] animate-ray-3" />
            </div>
          </>
        )}

        <div
          className="mb-10 animate-reveal-slow opacity-0"
          style={{ animationDelay: "300ms" }}
        >
          <h2 className="text-gold/50 text-sm md:text-base font-medium tracking-[0.6em] uppercase mb-4 animate-heartbeat-soft relative">
            <span className="relative z-10">Ayubowan</span>
            <div className="absolute inset-0 blur-xl bg-gold/30 animate-text-glow" />
          </h2>
          <div className="w-16 h-[1px] bg-gold/20 mx-auto" />
        </div>

        <div
          className="space-y-12 animate-reveal-slow opacity-0 relative"
          style={{ animationDelay: "600ms" }}
        >
          {/* Floating Light Particles around Title */}
          {!isRedirecting && (
            <>
              <div className="absolute -left-20 top-10 w-3 h-3 bg-gold/40 rounded-full blur-sm animate-float-particle-1" />
              <div className="absolute -right-16 top-20 w-2 h-2 bg-gold/30 rounded-full blur-sm animate-float-particle-2" />
              <div className="absolute left-10 -top-10 w-2 h-2 bg-sandalwood/40 rounded-full blur-sm animate-float-particle-3" />
              <div className="absolute right-10 top-0 w-3 h-3 bg-gold/20 rounded-full blur-sm animate-float-particle-4" />
            </>
          )}

          <h1 className="text-6xl md:text-[10rem] font-serif font-black tracking-tight text-gradient-majestic leading-[0.85] relative group transition-all duration-700 hover:scale-105">
            <span className="relative z-10 inline-block animate-shimmer-text">
              SLINTGL
            </span>
            {/* Glowing Edge Effect */}
            <div className="absolute inset-0 blur-2xl bg-gradient-to-b from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </h1>
          <div className="space-y-6">
            <div className="text-zinc-400 text-lg md:text-xl font-light tracking-[0.3em] max-w-4xl mx-auto uppercase relative group">
              <span className="relative z-10 transition-colors duration-500 group-hover:text-zinc-300">
                Sri Lanka Institute of <br />
                National Tourist Guide Lecturers
              </span>
              <div className="absolute inset-0 blur-lg bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
            <div className="h-[2px] w-24 bg-sandalwood/10 mx-auto rounded-full relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/50 to-transparent animate-shimmer-line" />
            </div>
            <div className="text-zinc-500 text-xs md:text-sm font-light italic tracking-[0.4em] leading-relaxed uppercase">
              Establishing a legacy of excellence in global tourism.
            </div>
          </div>
        </div>

        <div
          className="mt-28 group relative cursor-pointer animate-reveal-slow opacity-0"
          style={{ animationDelay: "1200ms" }}
          onClick={(e) => {
            e.stopPropagation();
            handleRedirect();
          }}
        >
          {/* Pulsing Aura Effect */}
          <div className="absolute inset-0 -m-8 rounded-full bg-gradient-radial from-gold/10 to-transparent blur-2xl opacity-0 group-hover:opacity-100 animate-pulse-aura transition-all duration-700" />

          <div className="flex flex-col items-center gap-6">
            <div className="relative px-20 py-7 overflow-hidden rounded-full border border-gold/20 group-hover:border-gold/50 group-hover:shadow-[0_0_60px_rgba(197,160,33,0.1)] transition-all duration-700">
              {/* Animated Sweep Light */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gold/5 backdrop-blur-md group-hover:bg-gold/10 transition-all duration-700" />

              {/* Corner Lights */}
              <div className="absolute top-0 left-0 w-2 h-2 bg-gold/0 group-hover:bg-gold/60 rounded-full transition-all duration-500 blur-sm" />
              <div className="absolute top-0 right-0 w-2 h-2 bg-gold/0 group-hover:bg-gold/60 rounded-full transition-all duration-500 delay-100 blur-sm" />
              <div className="absolute bottom-0 left-0 w-2 h-2 bg-gold/0 group-hover:bg-gold/60 rounded-full transition-all duration-500 delay-200 blur-sm" />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-gold/0 group-hover:bg-gold/60 rounded-full transition-all duration-500 delay-300 blur-sm" />

              <span className="relative z-10 text-gold text-xs md:text-sm font-bold tracking-[1em] uppercase inline-block transition-transform group-hover:scale-105 ml-[1em] drop-shadow-[0_0_10px_rgba(197,160,33,0)] group-hover:drop-shadow-[0_0_20px_rgba(197,160,33,0.6)]">
                Enter Gateway
              </span>
            </div>
            <span className="text-zinc-600 text-[9px] tracking-[0.6em] uppercase group-hover:text-zinc-300 transition-colors relative">
              <span className="relative z-10">
                press enter to ceremonial launch
              </span>
              <div className="absolute inset-0 blur-md bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </span>
          </div>
        </div>
      </div>

      {/* Ceremonial Overlay */}
      {(showLoadingBar || showLogos) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-12 backdrop-blur-3xl animate-in fade-in duration-1000">
          {/* Phase 1: Elegant Loading Bar */}
          {showLoadingBar && (
            <div className="flex flex-col items-center gap-12 w-full max-w-2xl animate-reveal-slow">
              <div className="flex flex-col items-center gap-6">
                <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
                <h3 className="text-2xl md:text-4xl font-serif font-light text-gold/80 tracking-[0.5em] uppercase animate-pulse">
                  Launching
                </h3>
              </div>

              {/* Loading Bar Container */}
              <div className="relative w-full h-2 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-gold/10">
                {/* Animated Glow Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent animate-shimmer" />

                {/* Progress Bar */}
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-gold/60 via-gold to-gold/60 rounded-full transition-all duration-100 ease-out shadow-[0_0_20px_rgba(197,160,33,0.5)]"
                  style={{ width: `${loadingProgress}%` }}
                >
                  {/* Inner glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                </div>

                {/* Particle effects at the edge */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-gold rounded-full blur-sm transition-all duration-100 ease-out"
                  style={{
                    left: `${loadingProgress}%`,
                    opacity: loadingProgress > 0 ? 1 : 0,
                  }}
                />
              </div>

              {/* Progress Percentage */}
              <div className="text-gold/50 text-sm tracking-[0.3em] uppercase font-light">
                {Math.round(loadingProgress)}%
              </div>
            </div>
          )}

          {/* Phase 2: Dual Logos Zoom Animation */}
          {showLogos && (
            <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32 w-full max-w-7xl">
              {/* Main Logo - SLINTGL - Enhanced */}
              <div
                className={`relative w-[320px] h-[320px] md:w-[520px] md:h-[520px] flex items-center justify-center ${logoPhase === "in" ? "animate-main-logo-in" : "animate-main-logo-out"}`}
              >
                {/* Elegant golden halo effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 via-gold/5 to-transparent blur-3xl animate-pulse-slow" />
                <div className="absolute inset-4 rounded-full border-2 border-gold/30 animate-pulse-slow" />

                <Image
                  src="/logo-y.png"
                  alt="SLINTGL"
                  width={550}
                  height={550}
                  className="object-contain filter drop-shadow-[0_0_120px_rgba(197,160,33,0.7)] relative z-10"
                  priority
                />
              </div>

              {/* Partner Logo - WFTGA */}
              <div
                className={`relative w-[260px] h-[260px] md:w-[420px] md:h-[420px] flex items-center justify-center ${logoPhase === "in" ? "animate-logo-in" : "animate-logo-out"}`}
                style={{ animationDelay: "0.3s" }}
              >
                <Image
                  src="/wftga-logo.png"
                  alt="WFTGA"
                  width={450}
                  height={450}
                  className="object-contain filter drop-shadow-[0_0_60px_rgba(197,160,33,0.35)]"
                  priority
                />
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
