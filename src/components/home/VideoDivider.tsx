export default function VideoDivider() {
  return (
    <section className="video-divider">
      <video
        className="video-divider__background"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source
          src="/aurelle-studio/videos/discover-divider.mp4"
          type="video/mp4"
        />
      </video>
    </section>
  );
}