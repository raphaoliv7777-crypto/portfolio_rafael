import { useEffect, useRef } from "react";
import bgLight from "../assets/background-light.jpg";
import bgVideo from "../assets/movimento_suave_natural,_loop_3f9f66dd_1080p.mp4";

export default function ParallaxBackground({ isDark }) {
  const bgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;
      const maxOffset = window.innerHeight * 0.12;
      const offset = Math.min(window.scrollY * 0.15, maxOffset);
      bgRef.current.style.transform = `translateY(-${offset}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div
        ref={bgRef}
        className="h-full w-full scale-125 will-change-transform"
      >
        {isDark ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          >
            <source src={bgVideo} type="video/mp4" />
          </video>
        ) : (
          <img
            src={bgLight}
            alt=""
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-gray-300/25 via-gray-300/45 to-gray-700/50 dark:from-black/20 dark:via-black/55 dark:to-black/90" />
    </div>
  );
}
