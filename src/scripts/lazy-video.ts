/**
 * Lazy-load and viewport-gate looping background videos (`<video data-lazy-video>`).
 *
 * Keeps offscreen reels from competing with above-the-fold LCP assets on initial
 * load, and pauses them once scrolled out of view to free decoder/compositor memory.
 *
 * Usage: put `data-lazy-video`, `preload="none"`, and `data-src="..."` (or
 * `<source data-src="..." type="...">` children) on the `<video>`, without `autoplay`.
 */
const loadVideo = (video: HTMLVideoElement) => {
  if (video.dataset.lazyLoaded === '1') return;
  video.dataset.lazyLoaded = '1';
  const sources = video.querySelectorAll<HTMLSourceElement>('source[data-src]');
  if (sources.length > 0) {
    sources.forEach((source) => {
      if (source.dataset.src) {
        source.src = source.dataset.src;
        delete source.dataset.src;
      }
    });
    video.preload = 'metadata';
    video.load();
  } else if (video.dataset.src) {
    video.preload = 'metadata';
    video.src = video.dataset.src;
    delete video.dataset.src;
  }
};

export function initLazyVideos(root: ParentNode = document) {
  const videos = [...root.querySelectorAll<HTMLVideoElement>('video[data-lazy-video]')];
  if (videos.length === 0) return;

  // Start fetching a full viewport before the video comes into view (both axes,
  // so horizontal-scroll reels buffer before sliding onto the stage).
  const loadObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const video = entry.target as HTMLVideoElement;
        loadVideo(video);
        loadObserver.unobserve(video);
      }
    },
    { rootMargin: '100% 100%' },
  );

  // Play as the video nears the viewport; pause once it leaves.
  const playObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          loadVideo(video);
          video.muted = true;
          video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      }
    },
    { rootMargin: '200px 200px' },
  );

  for (const video of videos) {
    loadObserver.observe(video);
    playObserver.observe(video);
  }
}
