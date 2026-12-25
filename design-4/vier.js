{
  const nav = document.getElementById('nav'), m = document.getElementById('menue');
  const setze = a => { nav.classList.toggle('auf', a); m.setAttribute('aria-expanded', a); };
  m.addEventListener('click', () => setze(!nav.classList.contains('auf')));
  nav.addEventListener('click', () => setze(false));
  document.documentElement.classList.add('js');
  const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const zaehl = b => { const z = +b.dataset.n, s = performance.now(); const f = n => { const p = Math.min((n - s) / 1500, 1); b.textContent = Math.round(z * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const io = new IntersectionObserver(l => l.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); e.target.classList.add('an');
    const b = e.target.querySelector('[data-n]'); if (b && !ruhig) zaehl(b);
  }), { threshold: .1 });
  document.querySelectorAll('.r').forEach(r => { const g = [...r.parentNode.children].filter(x => x.classList.contains('r')); r.style.setProperty('--z', g.indexOf(r) * .1 + 's'); io.observe(r); });
}
