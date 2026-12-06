/* Keep offscreen previews quiet and honor the visitor's motion preference. */
(() => {
  const gallery = document.getElementById('world-preview-list');
  const toggle = document.getElementById('world-preview-toggle');
  const videos = Array.from(gallery.querySelectorAll('video'));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  let paused = motion.matches;

  function updatePlayback() {
    toggle.textContent = paused ? 'Play previews' : 'Pause previews';
    for (const video of videos) {
      if (paused || document.hidden || !visible.has(video)) {
        video.pause();
      } else if (video.paused) {
        video.play().catch(error => {
          if (error.name === 'NotAllowedError' && !paused) {
            paused = true;
            updatePlayback();
          }
        });
      }
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    updatePlayback();
  });
  for (const video of videos) observer.observe(video);
  toggle.addEventListener('click', () => {
    paused = !paused;
    updatePlayback();
  });
  motion.addEventListener('change', () => {
    paused = motion.matches;
    updatePlayback();
  });
  document.addEventListener('visibilitychange', updatePlayback);
  updatePlayback();
  toggle.hidden = false;
})();
