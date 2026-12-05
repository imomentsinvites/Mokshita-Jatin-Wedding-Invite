import React, { useEffect, useRef, useState } from "react";
import { HeartIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function WelcomeSection() {
  const frameRef = useRef(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const element = frameRef.current;
    if (!element || !("IntersectionObserver" in window)) {
      setEntered(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="welcome-luxe-section relative px-6 py-20 md:py-24 overflow-hidden text-center">
      <div className="welcome-glow welcome-glow-one" aria-hidden="true" />
      <div className="welcome-glow welcome-glow-two" aria-hidden="true" />
      <div ref={frameRef} className={`welcome-frame max-w-2xl mx-auto relative z-10 ${entered ? "welcome-entered" : ""}`}>
        <div className="welcome-topline">A joyful union · January 2027</div>
        <div className="luxe-ornament"><span /> <HeartIcon size={17} /> <span /></div>
        <p className="welcome-blessing">Mrs. Reema &amp; Mr. Nishan Chhabra</p>
        <p className="welcome-invite">invite you to celebrate the wedding ceremony of their daughter</p>
        <h3 className="welcome-couple">Mokshita</h3>
        <div className="welcome-with"><span /> with <span /></div>
        <h3 className="welcome-couple">Jatin</h3>
        <p className="welcome-parent-line">son of Mrs. Suman &amp; Mr. Mahinder Kapoor</p>
        <div className="luxe-ornament welcome-bottom-ornament"><span /> <HeartIcon size={14} /> <span /></div>
        <p className="welcome-closing">Your presence will make our celebrations even more special</p>
      </div>
    </section>
  );
}
