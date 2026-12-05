import React, { useEffect, useRef, useState } from "react";
import { OrnateDivider, MapPinIcon, NavigationIcon, ExternalLinkIcon } from "./common/Icons";

const venueDetails = [
  {
    title: "22 January 2027 · 7:00 PM",
    events: "Engagement",
    name: "Iris Banquet",
    address: "HUDA Gymkhana Club, Sector 4, Gurugram",
    maps: "https://www.google.com/maps/search/?api=1&query=Iris+Banquet+HUDA+Gymkhana+Club+Sector+4+Gurugram",
  },
  {
    title: "23 January 2027 · 7:00 PM",
    events: "Wedding · Reception of Baarat",
    name: "The Club House",
    address: "HUDA Gymkhana Club, Sector 4, Gurugram",
    maps: "https://maps.app.goo.gl/LDemTj824oiStsQW7?g_st=ic",
  },
];

export function VenueSection() {
  const sectionRef = useRef(null);
  const [journeyProgress, setJourneyProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const frame = section.closest(".mobile-phone-frame");
    const scrollTarget = frame && window.matchMedia("(min-width: 768px)").matches ? frame : window;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const sectionRect = section.getBoundingClientRect();
        const viewportTop = frame && scrollTarget === frame ? frame.getBoundingClientRect().top : 0;
        const viewportHeight = scrollTarget === frame ? frame.clientHeight : window.innerHeight;
        const progress = (viewportTop + viewportHeight * 0.68 - sectionRect.top) / Math.max(sectionRect.height, 1);
        setJourneyProgress(Math.max(0, Math.min(1, progress)));
      });
    };
    scrollTarget.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(raf);
      scrollTarget.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={sectionRef} className="venue-luxe-section py-16 md:py-24 px-5 relative overflow-hidden text-center" style={{ "--journey-progress": `${journeyProgress * 100}%` }}>
      <div className="max-w-xl mx-auto relative z-10">
        <MapPinIcon className="w-7 h-7 mx-auto text-primary mb-3" />
        <p className="event-eyebrow">Follow the journey of our celebrations</p>
        <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-2">The Venues</h2>
        <OrnateDivider />
        <div className="venue-journey">
          <div className="venue-journey-track" aria-hidden="true"><span /></div>
          <div className="venue-luxe-list">
            {venueDetails.map((venue) => (
              <article className="venue-luxe-card" key={venue.name}>
                <span className="venue-date">{venue.title}</span>
                <span className="venue-events">{venue.events}</span>
                <h3>{venue.name}</h3>
                <p>{venue.address}</p>
                {venue.maps && <a href={venue.maps} target="_blank" rel="noreferrer">
                  <NavigationIcon className="w-4 h-4" /> View on map <ExternalLinkIcon className="w-3.5 h-3.5" />
                </a>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
