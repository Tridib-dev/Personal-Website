'use client';

import {  useRef } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import type { IconType } from 'react-icons';
import Image from 'next/image';
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiGsap,
  SiPostgresql, SiMongodb, SiFastapi, SiNodedotjs,
  SiPython, SiNumpy, SiPandas, SiLangchain, SiLanggraph,
  SiGit, SiLinux, SiFigma, SiDocker,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { gsap, useGSAP } from '@/lib/gsap';

type Skill = { name: string; Icon: IconType; color: string };
type StampArt = { src?: string , pos : string; zoom: number; }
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
  sr: number;
  stamp : StampArt;
  skills: Skill[];
};

const START_SCALE = 0.45; // the stack ssstarts with this scale [more simpler]


const GROUPS: Group[] = [
  {
    id: '01', title: 'Frontend',
    x: 17, y: 30, w: 'clamp(300px,25vw,440px)', cols: 5, tilt: -2, sx: -14, sy: -10, sr: -7,
    stamp: { src: '/skills/stamp-1.jpg', pos: '50% 50%', zoom: 1 },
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
    x: 83, y: 30, w: 'clamp(250px,20vw,360px)', cols: 4, tilt: 2, sx: 14, sy: -6, sr: 6,
    stamp: { src: '/skills/stamp-2.jpg', pos: '50% 50%', zoom: 1 },
    skills: [
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
      { name: 'FastAPI', Icon: SiFastapi, color: '#009688' },
      { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
    ],
  },
  {
    id: '03', title: 'AI / ML',
    x: 17, y: 72, w: 'clamp(300px,25vw,440px)', cols: 5, tilt: 1.5, sx: -8, sy: 10, sr: 5,
    stamp: { src: '/skills/stamp-3.jpg', pos: '50% 50%', zoom: 1 },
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
    x: 83, y: 72, w: 'clamp(300px,25vw,440px)', cols: 5, tilt: -1.5, sx: 10, sy: 12, sr: -5,
    stamp: { src: '/skills/stamp-4.jpg', pos: '50% 50%', zoom: 1 },
    skills: [
      { name: 'Git', Icon: SiGit, color: '#F05032' },
      { name: 'Linux', Icon: SiLinux, color: '#242424' },
      { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
      { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
      { name: 'VS code', Icon: VscVscode, color: '#1f79c2' },
    ],
  },
];



/* ---------- the stampo in thee middle windows top ryt corneer ---------- */
function Stamp({ art } : {art: StampArt}) {
  return (
    <div 
      aria-hidden
      className='absolute -right-3 -top-5 z-20 rotate-[5deg] drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)] '
    >
      <div className='stamp-edge h-20 w-16' >
        <div 
          className='relative h-full w-full'
          style={{
            backgroundImage : `url("${art.src ?? '/skills/bg.webp'}")`,
            backgroundSize :`${art.zoom * 100}% auto`,
            backgroundPosition : art.pos,
          }}
        />
        
      </div>
    </div>
  )
}



/* ---------- one mac-style window ---------- */
function Window({ g }: { g: Group }) {
  return (
    <div
      data-group
      data-x={g.x}
      data-y={g.y}
      data-sx={g.sx}
      data-sy={g.sy}
      data-sr={g.sr}
      style={{ '--x': `${g.x}%`, '--y': `${g.y}%`, '--w': g.w, '--tilt': `${g.tilt}deg` } as CSSProperties}
      className="mt-14 lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:z-10 lg:mt-0 lg:size-0"
    >
    
      <div className="mx-auto w-full max-w-[26rem] lg:absolute lg:left-0 lg:top-0 lg:w-[var(--w)] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-[var(--tilt)] lg:will-change-transform">
        <article aria-labelledby={`skills-${g.id}`} className="relative">
          <div className="overflow-hidden rounded-[5px] shadow-[0_2px_3px_rgba(0,0,0,0.3),0_22px_30px_-16px_rgba(0,0,0,0.6)]">
            {/*  title bar */}
            <header className="wood-bar flex items-center gap-3 px-3.5 py-2.5">
              <div aria-hidden className="flex shrink-0 gap-1.5">
                {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
                  <span
                    key={c}
                    className="size-3 rounded-full ring-1 ring-black/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <span aria-hidden className="w-[3.2rem] shrink-0" />
            </header>

            {/*  parchment body...  */}
            <ul
              role="list"
              className="parchment grid gap-x-1 gap-y-5 px-4 pb-5 pt-5"
              style={{ gridTemplateColumns: `repeat(${g.cols}, minmax(0, 1fr))` }}
            >
              {g.skills.map((s) => (
                <li
                  key={s.name}
                  className="flex flex-col items-center gap-2 transition-[translate] duration-200 hover:-translate-y-0.5"
                >
                  <s.Icon aria-hidden color={s.color} className="size-[clamp(28px,2.4vw,42px)]" />
                  <span className="whitespace-nowrap font-serif text-[clamp(9.5px,0.72vw,13px)] italic text-[#4a3520]">
                    {s.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* wooden ledge... */}
          <div aria-hidden className="wood-ledge -mx-2 -mt-px h-3.5 rounded-[3px]" />

          <Stamp art={g.stamp} />
        </article>
      </div>
    </div>
  );
}


/* ---------- the section ---------- */
export default function SkillsSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const stage = root.current!.querySelector<HTMLElement>('[data-stage]')!;
        const groups = gsap.utils.toArray<HTMLElement>('[data-group]', stage);
        const bg = stage.querySelector<HTMLElement>('[data-bg]');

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

        if(bg && !lite) {
          tl.fromTo(
            bg,
            {
              yPercent : 3,
              scale : 1.06,

            },
            {
              yPercent : -3,
              scale : 1,
              ease : 'none' , 
            },
            0,
          );
        }
        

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
    <section id="skills" ref={root} className="relative bg-transparent motion-safe:lg:h-[320vh]">
      <div
        data-stage
        className="relative overflow-hidden px-6 py-section lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:justify-center lg:px-0 lg:py-0"
      >
        <div 
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden]"
        >
          <div data-bg className='absolute inset-y-[-6%] inset-x-0 will-change-transform'>
            <Image
              src="/skills/bg.webp"
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              className="object-cover object-[50%_72%]"
            />
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-14 bg-[#f1e5ce] drop-shadow-[0_2px_2px_rgba(32,32,29,0.12)]"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 48%, 98.4% 60%, 96.8% 44%, 94.5% 73%, 92.7% 56%, 90.3% 82%, 88.8% 62%, 86.1% 70%, 83.9% 43%, 81.7% 78%, 79.4% 55%, 77.2% 88%, 75.5% 66%, 73.1% 48%, 70.8% 76%, 68.6% 58%, 66.2% 84%, 64.7% 51%, 62.1% 72%, 59.8% 43%, 57.5% 90%, 55.4% 63%, 53.2% 76%, 50.8% 48%, 48.6% 82%, 46.1% 57%, 43.8% 70%, 41.4% 39%, 39.2% 78%, 36.9% 55%, 34.6% 91%, 32.4% 64%, 30.1% 76%, 27.8% 46%, 25.6% 83%, 23.1% 58%, 20.7% 72%, 18.4% 43%, 16.2% 88%, 13.8% 61%, 11.4% 77%, 9.1% 49%, 6.8% 81%, 4.5% 56%, 2.3% 72%, 0 52%)',
          }}
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -inset-y-24 z-10 "
        />

        {/* the centre: heading and meta text */}
        <div className="relative z-20 mx-auto max-w-136 text-center lg:mx-0 lg:max-w-[min(34rem,28vw)]">
          <h2 className="mt-3 font-pixel-square text-h2 text-mauve-300 whitespace-nowrap">My Skills </h2>
          <p className="mx-auto mt-4 max-w-[36ch] text-md text-paper/70">
            A toolkit of technologies, frameworks and creative tools I work with.
          </p>

        </div>

        {GROUPS.map((g) => (
          <Window
            key={g.id}
            g={g}
          />
        ))}
      </div>
    </section>
  );
}
