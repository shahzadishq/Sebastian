{
  const texte = [
    'Ein reinigendes Fußbad, gekürzte und gefräste Nägel, eine gepflegte Fußsohle. Die Behandlung für jeden Fuß.',
    'Bei Diabetes, Blutverdünnern, Dialyse oder Wundverbänden behandle ich Sie mit dem Wissen einer Krankenschwester.',
    'Eingewachsene Nägel korrigiere ich mit der 3-TO-Technik oder mit einer Nagelspange.',
    'Fußreflexzonenmassage und Paraffinbehandlung: Zeit, in der Sie und Ihre Füße zur Ruhe kommen.',
    'Zum Abschluss lackiere ich Ihre Nägel auf Wunsch. Die Farbauswahl in der Praxis ist groß.'];
  const knoepfe = [...document.querySelectorAll('.wahl button')], zehen = [...document.querySelectorAll('#zehen ellipse')], fotos = [...document.querySelectorAll('#fotos image')];
  const lade = f => { if (f.dataset.href) { f.setAttribute('href', f.dataset.href); delete f.dataset.href; } };
  const zeige = n => {
    lade(fotos[n]);
    knoepfe.forEach((k, i) => k.setAttribute('aria-pressed', i === n));
    [zehen, fotos].forEach(l => l.forEach((e, i) => e.classList.toggle('an', i === n)));
    document.getElementById('info').textContent = texte[n];
  };
  [knoepfe, zehen].forEach(l => l.forEach((e, i) => e.addEventListener('click', () => zeige(i))));
  addEventListener('load', () => fotos.forEach(lade));

  // Schritte und Balken erscheinen beim Scrollen
  const teile = document.querySelectorAll('.ablauf li,.jahre div');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const i = [...e.target.parentNode.children].indexOf(e.target);
      setTimeout(() => e.target.classList.add('da'), i * 220); io.unobserve(e.target);
    }), { threshold: .2 });
    teile.forEach(t => io.observe(t));
  } else teile.forEach(t => t.classList.add('da'));
}
