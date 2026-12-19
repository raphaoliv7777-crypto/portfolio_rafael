import { useEffect, useRef } from "react";
import bgVideo from "../assets/movimento_suave_natural,_loop_3f9f66dd_1080p.mp4";

export default function ParallaxBackground({ isDark }) {
  const bgRef = useRef(null);

  useEffect(() => {
    if (!isDark) return;

    const handleScroll = () => {
      if (!bgRef.current) return;
      const maxOffset = window.innerHeight * 0.12;
      const offset = Math.min(window.scrollY * 0.15, maxOffset);
      bgRef.current.style.transform = `translateY(-${offset}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDark]);

  if (!isDark) return null;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div
        ref={bgRef}
        className="h-full w-full scale-125 will-change-transform"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/55 to-black/90" />
    </div>
  );
}
