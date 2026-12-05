import React from "react";
import { HeartIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function RSVPSection() {
  return (
    <section className="family-section py-16 md:py-20 px-6 relative overflow-hidden text-center">
      <div className="max-w-md mx-auto relative z-10">
        <HeartIcon className="w-7 h-7 mx-auto text-primary mb-3" />
        <p className="event-eyebrow">We would be delighted to have you with us</p>
        <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-2">RSVP</h2>
        <div className="mx-auto mt-6 max-w-xs rounded-2xl border border-primary/25 bg-white/40 px-8 py-6 shadow-sm backdrop-blur-sm">
          <p className="font-display text-2xl text-primary">{WEDDING_DATA.rsvpName}</p>
          <div className="mx-auto mt-5 h-px w-16 bg-primary/40" />
          <p className="mt-5 text-sm italic text-primary/80">Your presence will mean the world to us</p>
        </div>
      </div>
    </section>
  );
}
