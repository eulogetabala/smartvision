import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { onPage, onScroll, setLoaderExit, setLoaderFormat, setTransition, stopScroll, startScroll, ease, prefersReducedMotion } from '../engine';

export function setupMotion() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  setLoaderFormat((p) => {
    // les trois anneaux se tracent au rythme du chargement réel
    document.querySelectorAll<SVGCircleElement>('.loader__rings circle').forEach((c, i) => {
      c.style.strokeDashoffset = String(1 - Math.min(1, (p / 100) * (1 + i * 0.12)));
    });
    return `${Math.round(p * 3.6)}°`;
  });
  setLoaderExit((root) =>
    gsap.timeline()
      .to(root.querySelector('.loader__count'), { autoAlpha: 0, duration: 0.2 })
      .to(root.querySelector('.loader__rings'), { scale: 9, rotation: 120, autoAlpha: 0, duration: 0.9, ease: 'expo.in' }, 0)
      .to(root, { autoAlpha: 0, duration: 0.35 }, 0.65));

  // Transition de page : un disque orange s'ouvre depuis le bas puis se referme vers le haut.
  setTransition({
    leave: (c) => gsap.timeline().set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'circle(0% at 50% 100%)' }, { clipPath: 'circle(150% at 50% 100%)', duration: 0.65, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .fromTo(c.querySelector('.curtain__panel'), { clipPath: 'circle(150% at 50% 0%)' }, { clipPath: 'circle(0% at 50% 0%)', duration: 0.75, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  onPage(header);
  onPage(effects);
}

function header() {
  const top = document.querySelector<HTMLElement>('.top')!;
  const btn = top.querySelector<HTMLButtonElement>('.burger')!;
  const menu = document.getElementById('menu')!;
  const set = (open: boolean, focus = true) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.hidden = !open;
    document.querySelector('#main')!.toggleAttribute('inert', open);
    document.querySelector('.foot')!.toggleAttribute('inert', open);
    if (open) {
      stopScroll();
      if (!prefersReducedMotion()) gsap.from(menu.querySelectorAll('li, :scope > a'), { yPercent: 60, autoAlpha: 0, stagger: 0.05, duration: 0.7, ease: 'expo.out' });
      menu.querySelector('a')?.focus();
    } else { startScroll(); if (focus) btn.focus(); }
  };
  const click = () => set(menu.hidden);
  const key = (e: KeyboardEvent) => { if (e.key === 'Escape' && !menu.hidden) set(false); };
  btn.addEventListener('click', click);
  addEventListener('keydown', key);
  let last = 0;
  const off = onScroll(({ y }) => {
    top.classList.toggle('is-hidden', y > last && y > 160 && menu.hidden);
    top.classList.toggle('is-solid', y > 40);
    last = y;
  });
  return () => { btn.removeEventListener('click', click); removeEventListener('keydown', key); off(); if (!menu.hidden) set(false, false); };
}

function effects() {
  if (prefersReducedMotion()) return;
  const mm = gsap.matchMedia();

  // Phrase qui s'allume mot à mot
  document.querySelectorAll<HTMLElement>('[data-light]').forEach((el) => {
    const s = SplitText.create(el, { type: 'words' });
    gsap.fromTo(s.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: true } });
  });

  // Bandeaux défilants : vitesse liée au scroll, jamais à l'arrêt
  const loops = [...document.querySelectorAll<HTMLElement>('[data-loop]')].map((el) =>
    gsap.fromTo(el, { xPercent: el.dataset.loop === 'back' ? -50 : 0 }, { xPercent: el.dataset.loop === 'back' ? 0 : -50, ease: 'none', duration: 38, repeat: -1 }));
  const off = loops.length ? onScroll(({ velocity }) => {
    loops.forEach((l) => gsap.to(l, { timeScale: 1 + Math.min(5, Math.abs(velocity) / 6), duration: 0.3, overwrite: true, onComplete: () => { gsap.to(l, { timeScale: 1, duration: 1 }); } }));
  }) : null;

  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, { v: Number(el.dataset.count), duration: 1.8, ease: 'expo.out', onUpdate: () => { el.textContent = String(Math.round(o.v)); }, scrollTrigger: { trigger: el, start: 'top 92%' } });
  });

  // Entrée des cartes : elles se relèvent en 3D
  ScrollTrigger.batch('.bento__grid li, .work__grid li, .posts li, .team li, .stats > div, .duo article, .videos li, .foot__cols > *', {
    start: 'top 94%', once: true,
    onEnter: (els) => gsap.fromTo(els, { y: 90, rotationX: -40, autoAlpha: 0, transformPerspective: 900 }, { y: 0, rotationX: 0, autoAlpha: 1, duration: 1.1, stagger: 0.07, ease: 'expo.out', overwrite: true }),
  });

  // Inclinaison vers le pointeur
  const tilts: (() => void)[] = [];
  if (matchMedia('(hover: hover)').matches) document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const t = (el.firstElementChild as HTMLElement) ?? el;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      gsap.to(t, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 9, rotationX: -((e.clientY - r.top) / r.height - 0.5) * 9, transformPerspective: 900, duration: 0.5, ease: 'power3.out' });
    };
    const out = () => { gsap.to(t, { rotationX: 0, rotationY: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' }); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', out);
    tilts.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', out); });
  });

  // Décor vivant : anneaux qui tournent, carrés qui respirent, halo qui suit le défilement
  document.querySelectorAll<HTMLElement>('.deco').forEach((d) => {
    const stage = d.parentElement!;
    const rings = d.querySelector('.deco__rings');
    if (rings) gsap.fromTo(rings, { rotation: -120, scale: 0.6 }, { rotation: 120, scale: 1.15, ease: 'none', scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.to(d.querySelectorAll('.deco__tiles i'), { opacity: 0.2, scale: 0.7, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: { each: 0.35, from: 'random' } });
    gsap.to(d.querySelector('.deco__glow'), { scale: 1.3, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });
  gsap.utils.toArray<HTMLElement>('.stage').forEach((el) => {
    if (el.closest('.phead') || el.tagName === 'LI' || el.tagName === 'ARTICLE') return;
    gsap.fromTo(el, { clipPath: 'inset(8% 7% 8% 7% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: true } });
  });
  // Portraits : ils montent dans leur scène
  document.querySelectorAll<HTMLElement>('[data-who]').forEach((img) => {
    if (img.closest('.phead')) gsap.fromTo(img, { yPercent: 35, scale: 1.15, autoAlpha: 0 }, { yPercent: 0, scale: 1, autoAlpha: 1, duration: 1.5, delay: 0.25, ease: 'expo.out' });
    else gsap.fromTo(img, { yPercent: 30, scale: 0.92 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top 85%', end: 'center 55%', scrub: 1 } });
  });
  gsap.to('[data-float], .phead__note', { y: -14, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });

  // Méthode : le paquet de cartes se déploie
  mm.add('(min-width: 900px)', () => {
    const list = document.querySelector<HTMLElement>('.method__cards');
    if (!list) return;
    const cards = gsap.utils.toArray<HTMLElement>('li', list);
    gsap.from(cards, {
      x: (_i, c: HTMLElement) => list.clientWidth / 2 - (c.offsetLeft + c.offsetWidth / 2),
      y: (i) => 140 + i * 10, rotation: (i) => (i - 1.5) * 9, ease: 'none',
      scrollTrigger: { trigger: list, start: 'top 92%', end: 'top 48%', scrub: 1, invalidateOnRefresh: true },
    });
  });
  gsap.utils.toArray<HTMLElement>('.method__dial').forEach((d) => {
    gsap.from(d.querySelector('circle + circle'), { strokeDasharray: '0 1', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: d, start: 'top 85%' } });
  });

  // Services : la carte suivante recouvre la précédente, qui recule
  const svc = matchMedia('(min-width: 801px)').matches ? gsap.utils.toArray<HTMLElement>('.svc__item') : [];
  svc.slice(0, -1).forEach((item, i) => {
    gsap.to(item.firstElementChild, { scale: 0.9, filter: 'brightness(0.45)', ease: 'none', scrollTrigger: { trigger: svc[i + 1], start: 'top 85%', end: 'top 20%', scrub: true } });
  });

  // Équipe : défilement horizontal épinglé sur grand écran
  mm.add('(min-width: 900px)', () => {
    const track = document.querySelector<HTMLElement>('.team__track');
    if (!track) return;
    const dist = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    track.parentElement!.classList.add('is-pinned');
    const tween = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.team', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, refreshPriority: 0.5 } });
    // au clavier, on amène le portrait focalisé à l'écran
    const focus = (e: FocusEvent) => {
      const st = tween.scrollTrigger!, li = (e.target as HTMLElement);
      const x = gsap.utils.clamp(0, dist(), li.offsetLeft - 80);
      window.scrollTo(0, st.start + x);
    };
    track.addEventListener('focusin', focus);
    return () => { track.removeEventListener('focusin', focus); track.parentElement!.classList.remove('is-pinned'); };
  });

  ScrollTrigger.sort();
  return () => { off?.(); mm.revert(); tilts.forEach((t) => t()); };
}
