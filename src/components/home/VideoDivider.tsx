

import LazyVideo from "@/components/motion/LazyVideo";

export default function VideoDivider() {
  return (
    <section className="video-divider">
      <LazyVideo
        className="video-divider__background"
        src="/aurelle-studio/videos/discover-divider.mp4"
      />
    </section>
  );
}
