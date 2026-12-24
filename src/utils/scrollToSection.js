export function scrollToSection(id, delayMs = 0) {
  const runScroll = () => {
    if (!id || id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const headerEl = document.querySelector('header');
        const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 72;
        const targetTop = Math.max(
          0,
          el.getBoundingClientRect().top + window.scrollY - headerHeight + 2
        );
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    }

    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
  };

  if (delayMs > 0) {
    window.setTimeout(runScroll, delayMs);
  } else {
    runScroll();
  }
}
