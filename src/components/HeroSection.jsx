
import React, { useRef, useState, useEffect } from "react";

export function HeroSection({ isVideoPlaying, onStartPlayback, onOpeningEnded }) {
  const videoRef = useRef(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [showGuruBlessing, setShowGuruBlessing] = useState(true);
  const [fadeGuruBlessing, setFadeGuruBlessing] = useState(false);
  const assetBase = import.meta.env.BASE_URL;

  const handleHeroClick = () => {
    if (!isVideoPlaying && onStartPlayback) {
      onStartPlayback();
      setTimeout(() => setFadeGuruBlessing(true), 2000);
      setTimeout(() => setShowGuruBlessing(false), 3900);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVideoPlaying) {
      video.play().catch(() => {});
      const timer = setTimeout(() => {
        setShowOverlay(true);
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [isVideoPlaying]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.currentTime >= 8.0 && !showOverlay) {
      setShowOverlay(true);
    }
  };

  const handleOpeningEnded = () => {
    setShowOverlay(true);
    if (onOpeningEnded) onOpeningEnded();

    const video = videoRef.current;
    if (video) {
      video.src = `${assetBase}assets/background.mp4`;
      video.loop = true;
      video.play().catch(() => {});
    }
  };

  // Clean, subtle shadow for premium text visibility
  const cleanTextShadow =
    "0 1px 3px rgba(0,0,0,.8), 0 0 2px rgba(255,255,255,.55)";

  return (
    <section
      className="hero-viewport"
      onClick={handleHeroClick}
    >
      {/* Opening Video */}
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

      {/* Cinematic Vignette */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
          showOverlay ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Couple Artwork */}
      <div
        className={`hero-artwork-stage relative z-10 flex w-full items-center justify-center px-3 transition-all duration-1000 transform ${
          showOverlay
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
        }`}
        aria-hidden={!showOverlay}
      >
        <img
          src={`${assetBase}assets/mojaforever-hero.png`}
          alt="With love and blessings, Mokshita and Jatin — #MoJaForever"
          className="hero-artwork-image"
          draggable="false"
        />
      </div>

      {/* Guru Ji Blessing */}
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

      {/* Tap Anywhere to Open */}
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

  {showOverlay && (
    <img
      src={`${assetBase}assets/scroll-overlay.webp`}
      alt="Scroll"
      className="hero-scroll-canvas"
      draggable="false"
      aria-hidden="true"
    />
  )}
    </section>
  );
}
