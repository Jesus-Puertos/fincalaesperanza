const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  Array.from(r.querySelectorAll<T>(s));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* ---------- Enlaces internos ---------- */
const distancia = (el: HTMLElement) => {
  // Si el destino aún no se revela, está desplazado: se descuenta para no quedar bajo la barra
  const { transform, scrollMarginTop } = getComputedStyle(el);
  const corrido = transform === 'none' ? 0 : new DOMMatrix(transform).m42;
  return el.getBoundingClientRect().top - corrido - (parseFloat(scrollMarginTop) || 0);
};
let viaje: AbortController | null = null;
function irA(el: HTMLElement) {
  viaje?.abort();
  viaje = new AbortController();
  const { signal } = viaje;
  const cancelar = () => viaje?.abort();
  // Si la persona toma el control, no se corrige nada
  for (const ev of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
    addEventListener(ev, cancelar, { signal, passive: true });
  }
  // Lo que cargó durante el viaje pudo mover el destino: se ajusta al llegar
  addEventListener(
    'scrollend',
    () => {
      cancelar();
      const d = distancia(el);
      if (Math.abs(d) > 2) scrollBy({ top: d, behavior: reduced ? 'auto' : 'smooth' });
    },
    { signal },
  );
  scrollBy({ top: distancia(el), behavior: reduced ? 'auto' : 'smooth' });
}
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a) return;
  const url = new URL(a.href);
  if (url.pathname !== location.pathname || !url.hash) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  e.preventDefault();
  closeMenu();
  irA(target);
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  if (url.hash !== location.hash) history.pushState(null, '', url.hash);
});

/* ---------- Entrada de la portada ---------- */
requestAnimationFrame(() => document.body.classList.add('is-loaded'));

/* ---------- Revelado al entrar en pantalla ---------- */
const io = new IntersectionObserver(
  (entries) => {
    for (const en of entries) {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      }
    }
  },
  { rootMargin: '0px 0px -12% 0px', threshold: 0.01 },
);
$$('[data-reveal]').forEach((el) => io.observe(el));

/* ---------- Contadores ---------- */
const countIO = new IntersectionObserver(
  (entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      const el = en.target as HTMLElement;
      countIO.unobserve(el);
      const to = Number(el.dataset.count);
      if (reduced) {
        el.textContent = String(to);
        continue;
      }
      const t0 = performance.now();
      const d = 1800;
      const step = (t: number) => {
        const p = clamp((t - t0) / d, 0, 1);
        el.textContent = Math.round((1 - Math.pow(1 - p, 4)) * to).toLocaleString('es-MX');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  },
  { threshold: 0.6 },
);
$$('[data-count]').forEach((el) => countIO.observe(el));

/* ---------- Navegación ---------- */
const nav = $('[data-nav]');
const burger = $('[data-burger]');
const burgerTxt = $('[data-burger-txt]');
const avance = $('[data-avance]');
const fueraDelMenu = $$('main, footer');
function setMenu(open: boolean) {
  if (!nav || nav.classList.contains('menu-abierto') === open) return;
  nav.classList.toggle('menu-abierto', open);
  burger?.setAttribute('aria-expanded', String(open));
  if (burgerTxt) burgerTxt.textContent = open ? 'Cerrar' : 'Menú';
  // Con el menú abierto, el teclado y los lectores no salen hacia la página
  fueraDelMenu.forEach((el) => (el.inert = open));
  document.documentElement.style.overflow = open ? 'hidden' : '';
}
function closeMenu() {
  setMenu(false);
  closeDrops();
}
burger?.addEventListener('click', () => setMenu(!nav!.classList.contains('menu-abierto')));
matchMedia('(min-width: 1024px)').addEventListener('change', closeMenu);

// Submenús: abren con clic, teclado o al pasar el cursor
const drops = $$('[data-drop]');
function setDrop(li: HTMLElement, open: boolean) {
  li.classList.toggle('is-open', open);
  li.querySelector('button')?.setAttribute('aria-expanded', String(open));
}
function closeDrops(menos?: HTMLElement) {
  drops.forEach((d) => d !== menos && setDrop(d, false));
}
for (const li of drops) {
  const btn = li.querySelector('button')!;
  let espera = 0;
  let porCursor = 0;
  btn.addEventListener('click', () => {
    // Si el cursor acaba de abrirlo, el clic no lo cierra
    const abrir = !li.classList.contains('is-open') || performance.now() - porCursor < 500;
    closeDrops(li);
    setDrop(li, abrir);
  });
  li.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !li.contains(e.relatedTarget as Node)) setDrop(li, false);
  });
  if (finePointer) {
    li.addEventListener('pointerenter', () => {
      clearTimeout(espera);
      espera = window.setTimeout(() => {
        if (li.classList.contains('is-open')) return;
        closeDrops(li);
        setDrop(li, true);
        porCursor = performance.now();
      }, 90);
    });
    li.addEventListener('pointerleave', () => {
      clearTimeout(espera);
      espera = window.setTimeout(() => setDrop(li, false), 220);
    });
  }
}
document.addEventListener('pointerdown', (e) => {
  if (!(e.target as HTMLElement).closest('[data-drop]')) closeDrops();
});
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const abierto = drops.find((d) => d.classList.contains('is-open'));
  if (abierto) {
    setDrop(abierto, false);
    abierto.querySelector('button')?.focus();
  } else if (nav?.classList.contains('menu-abierto')) {
    setMenu(false);
    burger?.focus();
  }
});

// Sección actual en la barra y en los accesos de celular
const navLinks = $$('[data-navlink]').map((el) => ({ el, ids: el.dataset.navlink!.split(' '), fijo: 'fijo' in el.dataset }));
let seccion = '';
function marcar() {
  for (const { el, ids, fijo } of navLinks) {
    const on = fijo || ids.includes(seccion);
    el.classList.toggle('is-current', on);
    if (on) el.setAttribute('aria-current', 'location');
    else el.removeAttribute('aria-current');
  }
}
const secIO = new IntersectionObserver(
  (entries) => {
    for (const en of entries) {
      if (en.isIntersecting) seccion = en.target.id;
      else if (seccion === en.target.id) seccion = '';
    }
    marcar();
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
$$('[data-section]').forEach((s) => secIO.observe(s));

/* ---------- Bucle de scroll (un solo rAF) ---------- */
let updateTours: () => void = () => {};
const hero = $('[data-hero]');
const parallax = $$('[data-parallax]', hero ?? document);
const depth = $$('[data-depth]', hero ?? document);
const words = $$('[data-words] .w');
const trail = $('[data-trail]');
let mx = 0,
  my = 0,
  cmx = 0,
  cmy = 0;
let ticking = false;

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(update);
}
function update() {
  ticking = false;
  const y = scrollY;
  const vh = innerHeight;

  // Avance del recorrido
  if (avance) {
    const max = document.documentElement.scrollHeight - vh;
    avance.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1).toFixed(4) : 0})`;
  }

  if (!reduced) {
    // Parallax del hero
    if (hero && y < hero.offsetHeight * 1.2) applyHero(y);
  }

  updateTours();

  // Frase palabra por palabra
  if (words.length) {
    const line = vh * 0.72;
    for (const w of words) {
      const top = w.getBoundingClientRect().top;
      w.classList.toggle('on', top < line);
    }
  }

  // Sendero de los pasos
  if (trail) {
    const r = trail.getBoundingClientRect();
    const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0, 1);
    trail.style.setProperty('--p', `${(p * 102).toFixed(1)}%`);
  }
}
function applyHero(y = scrollY) {
  for (const el of parallax) {
    const f = Number(el.dataset.parallax);
    const d = Number(el.dataset.depth || 0);
    el.style.translate = `${(cmx * d * 24).toFixed(2)}px ${(y * f + cmy * d * 14).toFixed(2)}px`;
  }
  for (const el of depth) {
    if (el.dataset.parallax) continue;
    const d = Number(el.dataset.depth);
    el.style.translate = `${(cmx * d * 24).toFixed(2)}px ${(cmy * d * 14).toFixed(2)}px`;
  }
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
update();

// Movimiento del ratón sobre el hero
if (hero && finePointer && !reduced) {
  hero.addEventListener('pointermove', (e) => {
    mx = (e.clientX / innerWidth - 0.5) * -2;
    my = (e.clientY / innerHeight - 0.5) * -2;
  });
  const loop = () => {
    cmx += (mx - cmx) * 0.06;
    cmy += (my - cmy) * 0.06;
    if (scrollY < hero.offsetHeight) applyHero();
    requestAnimationFrame(loop);
  };
  loop();
}

/* ---------- Expediciones: carrusel arrastrable ---------- */
const toursSec = $('[data-tours]');
const rail = $('[data-carousel]');
if (toursSec && rail) {
  const cards = $$('[data-card]', toursSec);
  const arts = $$('[data-art]', toursSec);
  const prev = $<HTMLButtonElement>('[data-prev]', toursSec);
  const next = $<HTMLButtonElement>('[data-next]', toursSec);
  const bar = $('[data-progress]', toursSec);
  const label = $('[data-count-label]', toursSec);
  const setUI = (p: number) => {
    if (bar) bar.style.transform = `scaleX(${0.2 + p * 0.8})`;
    const idx = Math.round(p * (cards.length - 1));
    if (label) label.textContent = `0${idx + 1} / 0${cards.length}`;
    if (prev) prev.disabled = p < 0.01;
    if (next) next.disabled = p > 0.99;
  };

  updateTours = () => {
    const m = rail.scrollWidth - rail.clientWidth;
    setUI(m > 0 ? rail.scrollLeft / m : 1);
    // Revelado según la posición real de cada tarjeta (también al moverse de lado)
    for (const c of cards) {
      const r = c.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0 && r.left < innerWidth * 0.96 && r.right > 0) c.classList.add('is-in');
    }
    // Parallax de la ilustración dentro de cada tarjeta
    if (!reduced) {
      const vw = innerWidth;
      for (const a of arts) {
        const r = a.getBoundingClientRect();
        if (r.right < -100 || r.left > vw + 100) continue;
        const c = r.left + r.width / 2 - vw / 2;
        a.style.translate = `${(c * -0.06).toFixed(1)}px 0`;
      }
    }
  };

  const go = (dir: 1 | -1) => {
    const step = cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : rail.clientWidth;
    rail.scrollBy({ left: step * dir, behavior: reduced ? 'auto' : 'smooth' });
  };
  prev?.addEventListener('click', () => go(-1));
  next?.addEventListener('click', () => go(1));
  rail.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  rail.addEventListener('scroll', () => requestAnimationFrame(updateTours), { passive: true });
  addEventListener('resize', updateTours);
  updateTours();

  // Arrastrar con el ratón
  let down = false,
    moved = false,
    sx = 0,
    sl = 0,
    vel = 0,
    lx = 0;
  rail.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true;
    moved = false;
    sx = lx = e.clientX;
    sl = rail.scrollLeft;
    vel = 0;
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 4 && !moved) {
      moved = true;
      rail.classList.add('is-dragging');
    }
    vel = e.clientX - lx;
    lx = e.clientX;
    rail.scrollLeft = sl - dx;
  });
  addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    if (moved) {
      let v = vel * 1.6;
      const glide = () => {
        rail.scrollLeft -= v;
        v *= 0.9;
        if (Math.abs(v) > 0.5) requestAnimationFrame(glide);
        else rail.classList.remove('is-dragging');
      };
      glide();
    }
  });
  rail.addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    },
    true,
  );

}

/* ---------- Cómo llegar: pasos ↔ mapa, copiar coordenadas ---------- */
const rutaMapa = $('[data-ruta-mapa]');
const pasos = $$<HTMLElement>('[data-paso]');
if (rutaMapa && pasos.length) {
  const marcas = $$<SVGGElement>('[data-marca]', rutaMapa);
  const activar = (i: number | null) => {
    pasos.forEach((p, k) => p.classList.toggle('is-active', k === i));
    marcas.forEach((m, k) => m.classList.toggle('is-active', k === i));
  };
  pasos.forEach((p, i) => {
    p.addEventListener('mouseenter', () => activar(i));
    p.addEventListener('focus', () => activar(i));
    p.addEventListener('mouseleave', () => activar(null));
    p.addEventListener('blur', () => activar(null));
  });
}
$$<HTMLButtonElement>('[data-copy]').forEach((b) => {
  const label = $('[data-copy-label]', b);
  const original = label?.textContent ?? '';
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy!);
      if (label) label.textContent = '¡Copiadas!';
    } catch {
      if (label) label.textContent = b.dataset.copy!;
    }
    setTimeout(() => label && (label.textContent = original), 2200);
  });
});

/* ---------- Chispas de la fogata ---------- */
const fire = $('[data-fire]');
const canvas = $<HTMLCanvasElement>('[data-sparks]');
if (fire && canvas && !reduced) {
  const ctx = canvas.getContext('2d')!;
  const img = $<HTMLImageElement>('.fire__bg img', fire) ?? $<HTMLImageElement>('img', fire);
  const IW = 1672,
    IH = 941,
    FX = 0.807, // posición del fuego dentro de la foto
    FY = 0.63;
  type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; h: number; ph: number };
  let parts: P[] = [];
  let running = false;
  let dpr = 1;
  let fx = 0,
    fy = 0;

  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = fire.clientWidth * dpr;
    canvas.height = fire.clientHeight * dpr;
  };
  const firePoint = () => {
    if (!img) return;
    const fr = fire.getBoundingClientRect();
    const ir = img.getBoundingClientRect();
    const [px, py] = getComputedStyle(img)
      .objectPosition.split(' ')
      .map((v) => parseFloat(v) / 100);
    const s = Math.max(ir.width / IW, ir.height / IH);
    const dw = IW * s,
      dh = IH * s;
    fx = ir.left - fr.left + (ir.width - dw) * px + FX * dw;
    fy = ir.top - fr.top + (ir.height - dh) * py + FY * dh;
  };
  const spawn = () => {
    const max = 70 + Math.random() * 110;
    parts.push({
      x: fx + (Math.random() - 0.5) * 40,
      y: fy + (Math.random() - 0.5) * 16,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -(1 + Math.random() * 2.4),
      life: max,
      max,
      r: 0.8 + Math.random() * 1.8,
      h: 22 + Math.random() * 22,
      ph: Math.random() * Math.PI * 2,
    });
  };
  const frame = () => {
    if (!running) return;
    firePoint();
    const n = Math.random() < 0.6 ? 2 : 1;
    for (let i = 0; i < n; i++) spawn();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'lighter';
    parts = parts.filter((p) => p.life > 0);
    for (const p of parts) {
      p.life--;
      p.ph += 0.06;
      p.x += p.vx + Math.sin(p.ph) * 0.45;
      p.y += p.vy;
      p.vy *= 0.995;
      const a = p.life / p.max;
      ctx.fillStyle = `hsla(${p.h}, 100%, 62%, ${a * 0.25})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `hsla(${p.h + 10}, 100%, 75%, ${a})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  };
  size();
  addEventListener('resize', size);
  new IntersectionObserver(([en]) => {
    const was = running;
    running = en.isIntersecting;
    if (running && !was) requestAnimationFrame(frame);
  }).observe(fire);
}

/* ---------- Inclinación 3D ---------- */
if (finePointer && !reduced) {
  $$('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${(px * 12).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-py * 12).toFixed(2)}deg`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    });
  });
}
