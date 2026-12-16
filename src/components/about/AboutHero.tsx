


import Image from "next/image";
import { useTranslations } from "next-intl";
import LazyVideo from "@/components/motion/LazyVideo";

export default function AboutHero() {
  const t = useTranslations("about.hero");

  return (
    <section className="about-hero">
      <div className="about-hero__video">
        <LazyVideo
          className="about-hero__background"
          src="/aurelle-studio/images/about/hero-background.mp4"
        />

        <div className="about-hero__overlay" />

        <h1>{t("title")}</h1>
      </div>

      <div className="about-hero__portrait">
        <Image
          src="/aurelle-studio/images/about/hero-portrait.webp"
          alt="Aurelle Studio portrait"
          fill
          priority
          sizes="(max-width: 768px) 75vw, 320px"
        />
      </div>
    </section>
  );
}



// "use client";

// import { useEffect, useRef } from "react";

// type LazyVideoProps = {
//   src: string;
//   className?: string;
// };

// export default function LazyVideo({
//   src,
//   className,
// }: LazyVideoProps) {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   useEffect(() => {
//     const video = videoRef.current;
//     if (!video) return;

//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     let loaded = false;

//     const loadVideo = () => {
//       if (loaded) return;

//       loaded = true;
//       video.src = src;
//       video.load();
//     };

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           loadVideo();

//           if (!reduceMotion) {
//             video.play().catch(() => {});
//           }
//         } else {
//           video.pause();
//         }
//       },
//       {
//         rootMargin: "300px 0px",
//       }
//     );

//     observer.observe(video);

//     return () => {
//       observer.disconnect();
//       video.pause();
//     };
//   }, [src]);

//   return (
//     <video
//       ref={videoRef}
//       className={className}
//       muted
//       loop
//       playsInline
//       preload="none"
//       aria-hidden="true"
//     />
//   );
// }
