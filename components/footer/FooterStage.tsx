'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/motion';

const CREAM = '#F8F6F1';
const RED = '#E22424';
const SHAPES = 'path, polyline, line, ellipse, circle, rect, polygon';

export default function FooterStage({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const still = prefersReducedMotion();
      const wordmark = el.querySelector<HTMLElement>('[data-wordmark]');
      const swirl = el.querySelector<SVGSVGElement>('[data-swirl]');

      /* ---------- the swirl, drawn as you scroll ---------- */
      if (swirl && wordmark) {
        swirl.querySelectorAll('[data-halo]').forEach((n) => n.remove());

        const shapes = Array.from(swirl.querySelectorAll<SVGGeometryElement>(SHAPES));
        const unit = (swirl.viewBox.baseVal.width || 1000) * 0.004;
        const lineMode = shapes.length > 0 && shapes.every((s) => getComputedStyle(s).fill === 'none');
        

        const scrub = { trigger: wordmark, start: 'top 60%', end: 'bottom bottom', scrub: 1.2 };

        if (lineMode) {
         
            const halos = shapes.map((s) => {
                const h = s.cloneNode(true) as SVGGeometryElement;
                h.setAttribute('data-halo', '');
                s.before(h);
                return h;
            });

          halos.forEach((h) => {
            h.style.stroke = RED;
            h.style.strokeWidth = String(unit * 3.4);
          });
          shapes.forEach((s) => {
            s.style.stroke = CREAM;
            s.style.strokeWidth = String(unit);
          });

          const all = [...halos, ...shapes];
          const lens = all.map((p) => p.getTotalLength());

          all.forEach((p, i) => {
            p.style.fill = 'none';
            p.style.strokeLinecap = 'round';
            p.style.strokeLinejoin = 'round';
            p.style.strokeDasharray = `${lens[i]} ${lens[i] * 3}`;
            p.style.strokeDashoffset = '0';
          });

          if (!still) {
            gsap.fromTo(
              all,
              { strokeDashoffset: (i: number) => lens[i] * 1.02 },
              { strokeDashoffset: 0, ease: 'none', scrollTrigger: scrub },
            );
          }
        } else {
          // traced outline: cream fill with a red edge, revealed left to right
          shapes.forEach((s) => {
            s.style.fill = CREAM;
            s.style.stroke = RED;
            s.style.strokeWidth = String(unit * 1.6);
            s.style.strokeLinejoin = 'round';
            s.style.paintOrder = 'stroke';
          });

          if (!still) {
            gsap.fromTo(
              swirl,
              { clipPath: 'inset(0% 100% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: scrub },
            );
          }
        }
      }

      if (!still) {
        gsap.fromTo(
          '[data-wordmark-art]',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          },
        );

        gsap.from('[data-rise]', {
          y: 24,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 70%', once: true },
        });

        gsap.utils
          .toArray<HTMLElement>('[data-bird-parallax]')
          .forEach((bird , index) => {
            const xDistance = 180 + index * 36;
            const yDistance = 70 + index * 16;

            gsap.fromTo(
              bird,
              {
                x : xDistance,
                y : yDistance,
              },
              {
                x : -xDistance,
                y : -yDistance,
                ease : 'none',
                scrollTrigger : {
                  trigger : el,
                  start : 'top bottom',
                  end : 'bottom top',
                  scrub : true, 
                },
              },
            );
          });

      }

      return () => {
        swirl?.querySelectorAll('[data-halo]').forEach((n) => n.remove());
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      {children}
    </div>
  );
}
