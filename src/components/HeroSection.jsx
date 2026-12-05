import React, { useRef, useState, useEffect } from "react";

export function HeroSection({ isVideoPlaying, onStartPlayback, onOpeningEnded }) {
  const videoRef = useRef(null);
  const endedRef = useRef(false);
  const scrollUnlockTimerRef = useRef(null);
  const [showHeroArtwork, setShowHeroArtwork] = useState(false);
  const [showScrollArtwork, setShowScrollArtwork] = useState(false);
  const [scrollReady, setScrollReady] = useState(false);
  const scrollShownRef = useRef(false);
  const [showGuruBlessing, setShowGuruBlessing] = useState(true);
  const [fadeGuruBlessing, setFadeGuruBlessing] = useState(false);
  const assetBase = import.meta.env.BASE_URL;

  const handleHeroClick = () => {
    if (!isVideoPlaying && onStartPlayback) {
      onStartPlayback();
      window.setTimeout(() => setFadeGuruBlessing(true), 2000);
      window.setTimeout(() => setShowGuruBlessing(false), 3900);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video && isVideoPlaying) {
      video.play().catch(() => {});
    }
  }, [isVideoPlaying]);

  // Couple artwork fades in at 9 seconds; Scroll artwork appears at 12 seconds.
  // Scrolling is enabled after the Scroll artwork has finished fading in.
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.currentTime >= 9 && !showHeroArtwork) {
      setShowHeroArtwork(true);
    }

    if (video.currentTime >= 12 && !scrollShownRef.current) {
      scrollShownRef.current = true;
      setShowScrollArtwork(true);
      scrollUnlockTimerRef.current = window.setTimeout(() => {
        setScrollReady(true);
      }, 1800);
    }
  };

  const handleOpeningEnded = () => {
    if (endedRef.current) return;
    endedRef.current = true;

    // Fallback for devices that skip a final timeupdate near the end.
    setShowHeroArtwork(true);
    if (!scrollShownRef.current) {
      scrollShownRef.current = true;
      setShowScrollArtwork(true);
      scrollUnlockTimerRef.current = window.setTimeout(() => {
        setScrollReady(true);
      }, 1800);
    }

    if (onOpeningEnded) onOpeningEnded();

    const video = videoRef.current;
    if (video) {
      video.src = `${assetBase}assets/background.mp4`;
      video.loop = true;
      video.play().catch(() => {});
    }
  };

  // Keep the page still during the opening sequence. Scrolling is released
  // only after the Scroll artwork has completed its fade-in.
  useEffect(() => {
    if (!isVideoPlaying || scrollReady) return;

    const preventScroll = (event) => {
      event.preventDefault();
    };
    const preventScrollKeys = (event) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKeys, { passive: false });

    return () => {
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKeys);
    };
  }, [isVideoPlaying, scrollReady]);

  useEffect(() => {
    return () => {
      if (scrollUnlockTimerRef.current) {
        window.clearTimeout(scrollUnlockTimerRef.current);
      }
    };
  }, []);

  return (
    <section className="hero-viewport" onClick={handleHeroClick}>
      <video
        ref={videoRef}
        src={`${assetBase}assets/opening.mp4`}
        poster={`${assetBase}assets/opening-poster.jpg`}
        className="absolute inset-0 h-full w-full object-cover"
        playsInline
        muted
        preload="auto"
        controls={false}
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
        onContextMenu={(e) => e.preventDefault()}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleOpeningEnded}
      />

      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
          showHeroArtwork ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.08) 45%, rgba(0,0,0,0.38) 100%)",
        }}
      />

      <div
        className={`hero-artwork-stage relative z-10 flex w-full items-center justify-center px-3 ${
          showHeroArtwork ? "hero-artwork-visible" : "hero-artwork-hidden"
        }`}
        aria-hidden={!showHeroArtwork}
      >
        <img
          src={`${assetBase}assets/mojaforever-hero.png`}
          alt="With love and blessings, Mokshita and Jatin — #MoJaForever"
          className="hero-artwork-image"
          draggable="false"
        />
      </div>

      {showGuruBlessing && (
        <div
          className={`absolute inset-x-0 z-30 flex justify-center px-4 pointer-events-none transition-opacity duration-[1900ms] ease-in-out ${
            fadeGuruBlessing ? "opacity-0" : "opacity-100"
          }`}
          aria-label="Blessings always Guru Ji"
          style={{ top: "20%" }}
        >
          <p
            className="rounded-full px-4 py-1.5 text-center"
            style={{
              fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
              fontSize: "clamp(1rem, 3.8vw, 1.25rem)",
              fontWeight: 600,
              letterSpacing: "0.035em",
              lineHeight: 1.15,
              color: "#f0c879",
              background:
                "linear-gradient(180deg, rgba(24,15,12,0.66), rgba(24,15,12,0.42))",
              border: "1px solid rgba(255,225,163,0.58)",
              boxShadow:
                "0 3px 18px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.12)",
              textShadow: "0 1px 5px rgba(0,0,0,0.9)",
              backdropFilter: "blur(5px)",
              WebkitBackdropFilter: "blur(5px)",
            }}
          >
            Blessings always Guru Ji
          </p>
        </div>
      )}

      {!isVideoPlaying && (
        <div className="absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2 pointer-events-none animate-pulse-slow">
          <div
            className="px-4 py-1.5 rounded-full border backdrop-blur-md text-xs font-display tracking-widest uppercase"
            style={{
              color: "#f2d39a",
              background: "rgba(83, 30, 49, .78)",
              borderColor: "rgba(230, 194, 135, .55)",
            }}
          >
            Tap anywhere to open
          </div>
        </div>
      )}

      {showScrollArtwork && (
        <img
          src={`${assetBase}assets/scroll-overlay.webp`}
          alt="Scroll down"
          className="hero-scroll-canvas hero-scroll-visible"
          draggable="false"
          aria-hidden="true"
        />
      )}
    </section>
  );
}
