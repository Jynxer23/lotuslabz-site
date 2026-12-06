(() => {
  const video = document.querySelector('.wl-preview video');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function showPoster() {
    if (video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
  }

  function updatePreview() {
    if (reducedMotion.matches) {
      showPoster();
    } else {
      video.src = video.dataset.src;
    }
  }

  video.addEventListener('error', showPoster);
  reducedMotion.addEventListener('change', updatePreview);
  updatePreview();
})();
