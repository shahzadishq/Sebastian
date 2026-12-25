{
  const nav = document.getElementById('nav'), knopf = document.getElementById('menue');
  const setze = auf => { nav.classList.toggle('auf', auf); knopf.setAttribute('aria-expanded', auf); };
  knopf.addEventListener('click', () => setze(!nav.classList.contains('auf')));
  nav.addEventListener('click', e => e.target.closest('a') && setze(false));
  addEventListener('keydown', e => e.key === 'Escape' && setze(false));

  // Inhalte gleiten beim Scrollen sanft ein
  const teile = document.querySelectorAll('.collage,.ueber .in>div:last-child,.kopf,article,.t,figure,.box,.fragen .in>*,.nummer,.drei');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }), { threshold: .12 });
    teile.forEach(t => { t.classList.add('r'); io.observe(t); });
  }
}
