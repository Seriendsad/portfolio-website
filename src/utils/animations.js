import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ── Reveal: section label (clip-path slide-in from left) ──
export function sectionLabelReveal(el, delay = 0) {
  gsap.fromTo(
    el,
    { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
    {
      clipPath: 'inset(0 0% 0 0)',
      opacity: 1,
      duration: 0.8,
      delay,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    }
  );
}

// ── Reveal: heading text — scale from 1.15 + clip reveal ──
export function headingReveal(el, delay = 0.15) {
  gsap.fromTo(
    el,
    { y: 30, scale: 1.12, opacity: 0 },
    {
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 1.0,
      delay,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 82%' },
    }
  );
}

// ── Reveal: image — clip-path from bottom ──
export function imageReveal(el, delay = 0) {
  gsap.fromTo(
    el,
    { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
    {
      clipPath: 'inset(0% 0 0 0)',
      opacity: 1,
      duration: 1.2,
      delay,
      ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 80%' },
    }
  );
}

// ── Reveal: parallax image (subtle y-shift on scroll) ──
export function parallaxImage(el, speed = -30) {
  gsap.fromTo(
    el,
    { y: -speed },
    {
      y: speed,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      },
    }
  );
}

// ── Reveal: card stagger — slide up + clip ──
export function cardStagger(container, cardSelector, stagger = 0.12) {
  const cards = container.querySelectorAll(cardSelector);
  if (!cards.length) return;

  gsap.fromTo(
    cards,
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
      },
    }
  );
}

// ── Hero: mask reveal (vertical clip from bottom) ──
export function maskRevealUp(el, delay = 0, duration = 1.2) {
  gsap.fromTo(
    el,
    { clipPath: 'inset(100% 0 0 0)', y: 60 },
    {
      clipPath: 'inset(0% 0 0 0)',
      y: 0,
      duration,
      delay,
      ease: 'power4.out',
    }
  );
}

// ── Hero: compression snap (scale down → overshoot → settle) ──
export function compressionSnap(el, delay = 0) {
  const tl = gsap.timeline({ delay });
  tl.fromTo(el, { scaleY: 1.35, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.7, ease: 'power4.out' })
    .to(el, { scaleY: 0.92, duration: 0.15, ease: 'power3.in' })
    .to(el, { scaleY: 1.03, duration: 0.25, ease: 'power2.out' })
    .to(el, { scaleY: 1, duration: 0.2, ease: 'power2.out' });
}

// ── Hero: character stagger reveal ──
export function charStagger(el, delay = 0) {
  const chars = el.querySelectorAll('.anim-char');
  if (!chars.length) return;

  gsap.fromTo(
    chars,
    { y: 24, opacity: 0, rotateX: -30 },
    {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration: 0.6,
      delay,
      stagger: 0.04,
      ease: 'power3.out',
    }
  );
}

// ── Simple fade-slide-up ──
export function fadeSlideUp(el, delay = 0, y = 24) {
  gsap.fromTo(
    el,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      delay,
      ease: 'power3.out',
    }
  );
}

// ── Scale pop in ──
export function scaleIn(el, delay = 0) {
  gsap.fromTo(
    el,
    { scale: 0.6, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: 0.7,
      delay,
      ease: 'power4.out',
    }
  );
}

// ── Contact section specific animations ──
export function contactStagger(container, stagger = 0.1) {
  const rows = container.querySelectorAll('.contact-row');
  gsap.fromTo(
    rows,
    { x: -30, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 0.7,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 88%',
      },
    }
  );
}

// ── Scroll-triggered batch section animation ──
export function sectionEntrance(sectionEl, {
  labelSelector = '.section-label',
  headingSelector,
  cardSelector,
  imageSelector,
  cardStaggerDelay = 0.12,
} = {}) {
  // Section label
  if (labelSelector) {
    const label = sectionEl.querySelector(labelSelector);
    if (label) sectionLabelReveal(label);
  }

  // Heading
  if (headingSelector) {
    const heading = sectionEl.querySelector(headingSelector);
    if (heading) headingReveal(heading);
  }

  // Cards stagger
  if (cardSelector) {
    const cards = sectionEl.querySelectorAll(cardSelector);
    if (cards.length) {
      gsap.fromTo(
        cards,
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: cardStaggerDelay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 78%',
          },
        }
      );
    }
  }

  // Images
  if (imageSelector) {
    const images = sectionEl.querySelectorAll(imageSelector);
    images.forEach((img) => imageReveal(img));
  }
}
