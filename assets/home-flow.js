(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || motion.matches) return;

  // The HTML is always visible. Only sections reached later receive an entrance.
  // Wait for initial fragment navigation before deciding what is already in view.
  const start = () => requestAnimationFrame(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (motion.matches || target.contains(document.activeElement)) return;
        target.classList.add('has-arrived');
      });
    }, { threshold: 0.08 });
    const fragment = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    document.querySelectorAll('[data-reveal]').forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < innerHeight || (fragment && (fragment.contains(element) || element.contains(fragment)))) return;
      observer.observe(element);
    });
    motion.addEventListener('change', ({ matches }) => {
      if (matches) observer.disconnect();
    });
  });
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();
