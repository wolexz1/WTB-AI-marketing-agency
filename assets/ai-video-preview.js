const videoBrief = document.querySelector('input[name="source_page"][value="/blog/ai-video-marketing-nigeria-2027/"]')?.form;
const videoService = videoBrief?.querySelector('select[name="service"]');
if (videoService) {
  videoService.add(new Option('AI video production and marketing', 'AI video production and marketing', true, true));
  videoService.value = 'AI video production and marketing';
}

document.querySelectorAll('[data-motion-preview]').forEach((video) => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !reducedMotion.matches) video.play().catch(() => {});
      else video.pause();
    });
  }, { threshold: 0.25 });
  observer.observe(video);
  reducedMotion.addEventListener('change', (event) => { if (event.matches) video.pause(); });
});
