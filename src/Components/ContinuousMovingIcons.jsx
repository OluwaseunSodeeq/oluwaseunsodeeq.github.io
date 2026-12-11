import { useEffect, useRef } from "react";
import { skillsets } from "./Skillsets";

export default function ContinuousMovingIcons() {
  const trackRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let start = null;
    let x = 0;
    const speed = 40; 
    const width = track.scrollWidth / 2;

    const animate = (time) => {
      if (!start) start = time;
      const delta = (time - start) / 1000;

      x = -(delta * speed) % width;
      track.style.transform = `translateX(${x}px)`;

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="overflow-hidden w-full bg-text-color-two py-3 text-blue-text lg:text-xl">
      <div
        ref={trackRef}
        className="flex whitespace-nowrap will-change-transform"
      >
        {[...skillsets, ...skillsets].map((each, i) => (
          <span
            key={`${each.skill}-${i}`}
            className="inline-block flex-shrink-0 px-6"
          >
            {each.skill}
          </span>
        ))}
      </div>
    </div>
  );
}

