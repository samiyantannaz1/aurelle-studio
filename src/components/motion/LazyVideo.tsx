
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

//     let loaded = false;

//     const loadVideo = () => {
//       if (loaded) return;

//       loaded = true;
//       video.src = src;
//       video.load();

//       video.play().catch(() => {
//         // Autoplay may be blocked by the browser.
//       });
//     };

//     if (!("IntersectionObserver" in window)) {
//       loadVideo();
//       return;
//     }

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           loadVideo();
//           observer.disconnect();
//         }
//       },
//       {
//         rootMargin: "300px",
//       }
//     );

//     observer.observe(video);

//     return () => observer.disconnect();
//   }, [src]);

//   return (
//     <video
//       ref={videoRef}
//       className={className}
//       autoPlay
//       muted
//       loop
//       playsInline
//       preload="none"
//       aria-hidden="true"
//     />
//   );
// }


"use client";

import { useEffect, useRef } from "react";

type LazyVideoProps = {
  src: string;
  className?: string;
};

export default function LazyVideo({
  src,
  className,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let loaded = false;

    const loadVideo = () => {
      if (loaded) return;

      loaded = true;
      video.src = src;
      video.load();
    };

    const playVideo = () => {
      loadVideo();

      if (!reduceMotion) {
        video.play().catch(() => {});
      }
    };

    if (!("IntersectionObserver" in window)) {
      playVideo();
      return () => video.pause();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          playVideo();
        } else {
          video.pause();
        }
      },
      {
        rootMargin: "300px 0px",
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  );
}
