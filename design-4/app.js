{
  const $ = (s, e = document) => [...e.querySelectorAll(s)];
  document.documentElement.classList.add('js');
  // Texte gleiten ein, Listenpunkte nacheinander, Fotos öffnen sich wie ein Vorhang
  const bereiche = $('.v').flatMap(v => v.id === 'leistungen' ? [v.querySelector('.lh'), ...$('article', v)].map(e => (e.classList.add('teil'), e)) : [v]);
  bereiche.forEach(v => {
    $('h1,h2,h3,p,li,details,.b,.big', v).filter(e => !e.closest('.band') && !(e.matches('p') && e.closest('details')))
      .forEach((e, i) => { e.classList.add('a1'); e.style.setProperty('--z', Math.min(i * .07, .8) + 's'); });
    $('.im', v).filter(e => !e.closest('.band')).forEach((e, i) => { e.classList.add('a2'); e.style.setProperty('--z', i * .15 + 's'); });
    if (v.matches('.lh')) v.classList.add('a1');
  });
  const io = new IntersectionObserver(l => l.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); e.target.classList.add('an');
    setTimeout(() => e.target.classList.add('fertig'), 2600);
  }), { threshold: .12 });
  bereiche.forEach(v => io.observe(v));
}
