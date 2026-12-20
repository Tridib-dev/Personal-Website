'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import type { IconType } from 'react-icons';
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiGsap,
  SiPostgresql, SiMongodb, SiFastapi, SiNodedotjs,
  SiPython, SiNumpy, SiPandas, SiLangchain, SiLanggraph,
  SiGit, SiLinux, SiFigma, SiDocker,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { gsap, useGSAP } from '@/lib/gsap';

type Skill = { name: string; Icon: IconType; color: string };

type Group = {
  id: string;
  title: string;
  x: number; 
  y: number; 
  w: string; 
  cols: number; 
  tilt: number; 
  sx: number; 
  sy: number;
  sr: number
  skills: Skill[];
};

const START_SCALE = 0.45; // how small the stack starts. Lower = tighter, but softer mid-growth.

const GROUPS: Group[] = [
  {
    id: '01', title: 'Frontend',
    x: 17, y: 30, w: 'clamp(280px,27vw,420px)', cols: 3, tilt: -2, sx: -14, sy: -10, sr: -7,
    skills: [
      { name: 'React', Icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', Icon: SiNextdotjs, color: '#000000' },
      { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
      { name: 'Tailwind', Icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'GSAP', Icon: SiGsap, color: '#88CE02' },
    ],
  },
  {
    id: '02', title: 'Backend & data',
    x: 83, y: 30, w: 'clamp(230px,21vw,330px)', cols: 2, tilt: 2, sx: 14, sy: -6, sr: 6,
    skills: [
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
      { name: 'FastAPI', Icon: SiFastapi, color: '#009688' },
      { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
    ],
  },
  {
    id: '03', title: 'AI / ML',
    x: 17, y: 72, w: 'clamp(280px,27vw,420px)', cols: 3, tilt: 1.5, sx: -8, sy: 10, sr: 5,
    skills: [
      { name: 'Python', Icon: SiPython, color: '#3776AB' },
      { name: 'NumPy', Icon: SiNumpy, color: '#4D77CF' },
      { name: 'pandas', Icon: SiPandas, color: '#150458' },
      { name: 'LangChain', Icon: SiLangchain, color: '#1C3C3C' },
      { name: 'LangGraph', Icon: SiLanggraph, color: '#1C3C3C' },
    ],
  },
  {
    id: '04', title: 'Tools',
    x: 83, y: 72, w: 'clamp(230px,21vw,330px)', cols: 3, tilt: -1.5, sx: 10, sy: 12, sr: -5,
    skills: [
      { name: 'Git', Icon: SiGit, color: '#F05032' },
      { name: 'Linux', Icon: SiLinux, color: '#242424' },
      { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
      { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
      { name: 'VS code', Icon: VscVscode, color: '#1f79c2' },
    ],
  },
];

const TOTAL = GROUPS.reduce((n, g) => n + g.skills.length, 0);

/* ---------- a traffic-light button ---------- */
function Light({
  label, color, glyph, onClick,
}: { label: string; color: string; glyph: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{ backgroundColor: color }}
      className="relative grid size-3 place-items-center rounded-full ring-1 ring-black/20 before:absolute before:-inset-1.5 before:content-['']"
    >
      <span
        aria-hidden
        className="text-[9px] font-bold leading-none text-black/55 opacity-0 transition-opacity group-hover/lights:opacity-100 group-focus-within/lights:opacity-100"
      >
        {glyph}
      </span>
    </button>
  );
}

/* ---------- one mac-style window ---------- */
function Window({
  g, focused, dimmed, closed, onClose, onZoom,
}: {
  g: Group;
  focused: boolean;
  dimmed: boolean;
  closed: boolean;
  onClose: () => void;
  onZoom: () => void;
}) {
  const [min, setMin] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const spots = useRef<{ el: HTMLElement; cx: number; cy: number }[]>([]);
  const raf = useRef(0);

  // measure icon centres once when the pointer enters, never per move
  const measure = () => {
    spots.current = Array.from(list.current?.children ?? []).map((node) => {
      const el = node as HTMLElement;
      const r = el.getBoundingClientRect();
      return { el, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
    });
  };

  // dock-style magnification: icons near the cursor grow
  const onMove = (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      for (const { el, cx, cy } of spots.current) {
        const t = Math.max(0, 1 - Math.hypot(clientX - cx, clientY - cy) / 110);
        el.style.setProperty('--s', (1 + 0.5 * t * t).toFixed(3));
      }
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(raf.current);
    for (const { el } of spots.current) el.style.setProperty('--s', '1');
  };

  return (
    <div
      data-group
      data-x={g.x}
      data-y={g.y}
      data-sx={g.sx}
      data-sy={g.sy}
      data-sr={g.sr}
      style={{ '--x': `${g.x}%`, '--y': `${g.y}%`, '--w': g.w, '--tilt': `${g.tilt}deg` } as CSSProperties}
      className={`mt-10 lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:mt-0 lg:size-0 ${
        focused ? 'lg:z-30' : 'lg:z-10'
      } ${closed ? 'max-lg:hidden' : ''}`}
    >
      {/* GSAP moves the anchor above. This layer centres and tilts the window, and is cached at full size. */}
      <div className="mx-auto w-full max-w-[22rem] lg:absolute lg:left-0 lg:top-0 lg:w-[var(--w)] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-[var(--tilt)] lg:will-change-transform">
        <div
          onPointerEnter={measure}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className={`overflow-hidden rounded-[10px] bg-paper shadow-[0_1px_1px_rgba(0,0,0,0.12),0_12px_24px_-14px_rgba(0,0,0,0.55)] ring-1 ring-black/15 transition-[scale,opacity] duration-300 ease-out ${
            closed
              ? 'lg:pointer-events-none lg:scale-75 lg:opacity-0'
              : focused
                ? 'lg:scale-[1.16]'
                : dimmed
                  ? 'lg:opacity-50'
                  : ''
          }`}
        >
          {/* title bar */}
          <div className="flex items-center gap-3 border-b border-black/10 bg-linear-to-b from-white to-tundra px-3 py-2">
            <div className="group/lights flex shrink-0 gap-1.5">
              <Light label={`Close ${g.title}`} color="#FF5F57" glyph="×" onClick={onClose} />
              <Light
                label={min ? `Expand ${g.title}` : `Minimise ${g.title}`}
                color="#FEBC2E"
                glyph="−"
                onClick={() => setMin((m) => !m)}
              />
              <Light
                label={focused ? 'Exit zoom' : `Zoom ${g.title}`}
                color="#28C840"
                glyph="+"
                onClick={onZoom}
              />
            </div>
            <p className="min-w-0 flex-1 truncate text-center font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
              {g.id} — {g.title}
            </p>
            <span aria-hidden className="w-[3.2rem] shrink-0" />
          </div>

          {/* body */}
          <div
            className={`grid transition-[grid-template-rows] duration-300 ease-out ${
              min ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'
            }`}
          >
            <div className="overflow-hidden" inert={min}>
              <ul
                ref={list}
                role="list"
                aria-label={g.title}
                className="grid gap-3 p-3.5"
                style={{ gridTemplateColumns: `repeat(${g.cols}, minmax(0, 1fr))` }}
              >
                {g.skills.map((s) => (
                  <li
                    key={s.name}
                    style={{ '--c': s.color } as CSSProperties}
                    className="group/tile flex scale-[var(--s,1)] flex-col items-center gap-1.5 transition-[scale] duration-150 ease-out"
                  >
                    <span className="grid aspect-square w-full place-items-center rounded-[22%] bg-linear-to-b from-white to-[#ECE8E2] shadow-[0_1px_2px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-black/10 transition-shadow duration-200 group-hover/tile:shadow-[0_10px_18px_-8px_var(--c),inset_0_1px_0_rgba(255,255,255,0.9)]">
                      <s.Icon aria-hidden color={s.color} className="h-[46%] w-[46%]" />
                    </span>
                    <span className="font-mono text-[clamp(9px,0.7vw,11px)] leading-none text-ink/70">
                      {s.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- the section ---------- */
export default function SkillsSection() {
  const root = useRef<HTMLElement>(null);
  const [closed, setClosed] = useState<string[]>([]);
  const [focus, setFocus] = useState<string | null>(null);

  useEffect(() => {
    if (!focus) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocus(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focus]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const stage = root.current!.querySelector<HTMLElement>('[data-stage]')!;
        const groups = gsap.utils.toArray<HTMLElement>('[data-group]', stage);

        // weaker machines skip the scale and spin, which is the expensive part
        const lite = (navigator.hardwareConcurrency || 8) <= 4;
        const base = gsap.parseEase('sine.inOut');
        const clamp = gsap.utils.clamp(0 , 1);
        const LEAD = 0.11;
        const SPAN = 0.62;
 
        const tl = gsap.timeline({
          defaults : {
            duration : 1,
          },
          scrollTrigger : {
            trigger : root.current,
            start : 'top top',
            end : 'bottom bottom',
            scrub : 1,
            invalidateOnRefresh : true,
            onRefresh: () => {
              stage.dataset.skillsAnimationReady = 'true';
            },
          },
        });

        groups.forEach((el , i) => {
          const turn = (t : number ) => clamp((t - i* LEAD) / SPAN);

          tl.fromTo(
            el,
            {
              x: () => ((50 - Number(el.dataset.x)) / 100) * stage.clientWidth + Number(el.dataset.sx),
              y: () => ((50 - Number(el.dataset.y)) / 100) * stage.clientHeight + Number(el.dataset.sy),
              scale: lite ? 1 : START_SCALE,
              rotation: lite ? 0 : Number(el.dataset.sr),
            },
            {
              x : 0 ,
              y : 0,
              scale: 1,
              rotation : 0,
              ease : ( t : number ) => base(turn(t)),
            },
            0,
          ).fromTo(
            el,
            { 
              opacity: 0 
            },
            { 
              opacity: 1, 
              ease: (t: number) => clamp(turn(t) / 0.35) 
            },
            0,
          );
        });
      }); 

      //   gsap
      //     .timeline({
      //       scrollTrigger: {
      //         trigger: root.current,
      //         start: 'top top',
      //         end: 'bottom bottom', // the sticky runway is the "pin"
      //         scrub: 0.8,
      //         invalidateOnRefresh: true,
      //         onRefresh : () => {
      //           stage.dataset.skillsAnimationReady  = 'true';
      //         }
      //       },
      //     })
      //     .fromTo(
      //       groups,
      //       {
      //         x: (_i: number, el: HTMLElement) =>
      //           ((50 - Number(el.dataset.x)) / 100) * stage.clientWidth + Number(el.dataset.sx),
      //         y: (_i: number, el: HTMLElement) =>
      //           ((50 - Number(el.dataset.y)) / 100) * stage.clientHeight + Number(el.dataset.sy),
      //         scale: lite ? 1 : START_SCALE,
      //         rotation: lite ? 0 : (_i: number, el: HTMLElement) => Number(el.dataset.sr),
      //       },
      //       { 
      //         x: 0, 
      //         y: 0,
      //         scale: 1, 
      //         rotation: 0, 
      //         duration: 1, 
      //         ease: 'power3.inOut', 
      //         stagger: 0.1 
      //       },
      //       0,
      //     )
      //     .fromTo(groups, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'none', stagger: 0.1 }, 0.08)
      //     .to({}, { duration: 0.35 });
      // });

      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-group]', root.current).forEach((g) => {
          gsap.from(g, {
            y: 32,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: g, start: 'top 85%', once: true },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="skills" ref={root} className="relative bg-paper motion-safe:lg:h-[320vh]">
      <div
        data-stage
        className="relative overflow-hidden px-6 py-section lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:justify-center lg:px-0 lg:py-0"
      >
        {/* the centre: heading and meta text */}
        <div className="relative z-20 mx-auto max-w-[34rem] text-center lg:mx-0 lg:max-w-[min(34rem,28vw)]">
          <h2 className="mt-3 font-pixel-square text-h2 text-alps whitespace-nowrap">My Skills </h2>
          <p className="mx-auto mt-4 max-w-[36ch] text-body text-ink/80">
            A toolkit of technologies, frameworks and creative tools I work with.
          </p>

        </div>

        {GROUPS.map((g) => (
          <Window
            key={g.id}
            g={g}
            closed={closed.includes(g.id)}
            focused={focus === g.id}
            dimmed={focus !== null && focus !== g.id}
            onClose={() => {
              setClosed((c) => [...c, g.id]);
              setFocus((f) => (f === g.id ? null : f));
            }}
            onZoom={() => setFocus((f) => (f === g.id ? null : g.id))}
          />
        ))}

        {/* closed windows wait here */}
        {closed.length > 0 && (
          <div className="absolute inset-x-0 bottom-5 z-30 flex flex-wrap justify-center gap-2 px-4">
            {closed.map((id) => {
              const g = GROUPS.find((x) => x.id === id)!;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setClosed((c) => c.filter((x) => x !== id))}
                  className="rounded-full bg-paper px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink ring-1 ring-black/15 transition-colors hover:bg-sun"
                >
                  ↺ {g.title}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}