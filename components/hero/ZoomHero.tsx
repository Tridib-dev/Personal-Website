
"use client";

import { useEffect, useRef } from "react";
import Image from 'next/image';
import { gsap, ScrollTrigger } from "@/lib/gsap";
import HeroScene from "./HeroScene";
import { COPY, LAYOUT, PHASE, REEL, clamp, ease, easeOut, lerp, range } from "./heroTimeline";

const ART = {
  w: 3840,
  h: 2160, 
};
const CRT_SCALE = 2000 / 2500;
const CRT = {
  x : 920,
  y: 420,
  w : 2000,
  h : 2000,
};

const SCREEN = {
  x : CRT.x + 745 * CRT_SCALE, 
  y : CRT.y + 278 * CRT_SCALE, 
  w : 970 * CRT_SCALE,
  h : 595 * CRT_SCALE,
};

const mod = (n : number , m : number) => (
  ((n % m) + m) % m
);

export default function ZoomHero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const sectionEl = section.current;
    const stageEl = stage.current;
    const worldEl = world.current;
    const sceneEl = scene.current;
    if(!sectionEl || !stageEl || !worldEl || !sceneEl ) return;
    
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const one = <T extends HTMLElement | SVGElement>(sel : string) => sceneEl.querySelector(sel) as T;
    const all = <T extends HTMLElement | SVGElement>(sel : string) => Array.from(sceneEl.querySelectorAll(sel)) as T[];

    const welcome = one<HTMLElement>('[data-welcome]');
    const crt = one<HTMLElement>('[data-crt]');
    
    const marks = all('[data-mark]');
    const typedEl = one<HTMLElement>('[data-typed]');
    
    const wordL = one<HTMLElement>('[data-word-l]');
    const wordR = one<HTMLElement>('[data-word-r]');
    
    const riseL = one<HTMLElement>('[data-rise-l]');
    const riseR = one<HTMLElement>('[data-rise-r]');
    
    const portrait = one<HTMLElement>('[data-portrait]');
    
    const sides = all('[data-side]');
    
    const reelEl = one<HTMLElement>('[data-reel]');
    const reelSvg = one<SVGSVGElement>('[data-reel-svg]');
    
    const body = one<SVGPathElement>('[data-reel-body]');
    
    const holesA = one<SVGPathElement>('[data-reel-holes-a]');
    const holesB = one<SVGPathElement>('[data-reel-holes-b]');

    const tiles = all<HTMLElement>('[data-tile]');

    let vw = 0;
    let vh = 0;
    let u = 1;
    let startScale = 1;
    let endScale = 1;
    let gapMax = 0;
    let leftTitleShift = 0;


    let reelH =0;
    let pitch = 0;
    let loop = 0;
    let photoW = 0;
    let photoH = 0;
    let rise = 0;
    let travelMax = 0;


    let centreY : (x : number) => number = () => 0;
    let slopeAt : (x : number) => number = () => 0;

    let target = reduce ? 1 : 0;
    let shown = target;
    let last = -1;
    let typedCount = 0;
    let typing = false;
    let lastTyped = '\u0000';
    let lastBlink = -1;
    let covered = false


    const buildReel = () => {
      pitch = REEL.pitch * u;
      photoW = REEL.photoW * u;
      photoH = REEL.photoH * u;
      loop = pitch* REEL.tiles;
      reelH = REEL.height * u;
      rise = REEL.rise * u;
      travelMax = REEL.travel * u;

      const stripH = REEL.stripH * u;
      const band = REEL.band * u;
      const off = stripH / 2 - band / 2;
      const y0 = reelH + REEL.baseline * u;
      const amp = REEL.amp * u;
      const w = (Math.PI * 2) / (REEL.wave * u);

      centreY = (x) => y0 - REEL.slope * x + amp * Math.sin(w * x + REEL.phase);
      slopeAt = (x) => -REEL.slope + amp * w * Math.cos(w * x + REEL.phase);

      reelEl.style.height = `${reelH}px`;
      reelSvg.setAttribute('width', String(vw));
      reelSvg.setAttribute('height',String(reelH));

      let d0 = '';
      let d1 = '';
      let d2 = '';

      for(let x = -pitch ; x <= vw + pitch ; x += 12) {
        const y = centreY(x);
        const m = slopeAt(x);
        const n = Math.hypot(1, m);
        const nx = -m / n;
        const ny = 1 / n ;
        const c = d0 ? 'L' : 'M';


        d0 += `${c}${x.toFixed(1)} ${y.toFixed(1)}`;
        d1 += `${c}${(x - nx * off).toFixed(1)} ${(y - ny * off).toFixed(1)}`;
        d2 += `${c}${(x + nx * off).toFixed(1)} ${(y + ny * off).toFixed(1)}`;

      }

      body.setAttribute('d' , d0);
      body.setAttribute('stroke-width', String(stripH));
      holesA.setAttribute('d',d1);
      holesB.setAttribute('d',d2);


      for (const hole of [holesA , holesB]) {
        hole.setAttribute('stroke-width', String(band * 0.58));
        hole.setAttribute('stroke-dasharray',   `${REEL.holeW * u} ${REEL.holeGap * u}`);
      }

      tiles.forEach((t) => {
        t.style.width = `${photoW}px`;
        t.style.height = `${photoH}px`;
      });
    };


    const measure = () => {
      vw = stageEl.clientWidth;
      vh = stageEl.clientHeight;
      u = Math.min(vw / 100, (vh * 16) / 9 / 100);

      startScale = Math.max(vw / ART.w , vh / ART.h);
      endScale = Math.max(vw / SCREEN.w , vh / SCREEN.h);

      sceneEl.style.width = `${vw}px`;
      sceneEl.style.height = `${vh}px`;
      sceneEl.style.setProperty('--u' , `${u}px`);

      const wL = wordL.offsetWidth;
      const wR = wordR.offsetWidth;

      gapMax = Math.max(
        (LAYOUT.gap0 + 2) * u,
        Math.min(LAYOUT.gap1 * u , 2 * (LAYOUT.edge * u - wL) , 2 * (LAYOUT.edge * u - wR)),
      );

      leftTitleShift = Math.max(0, 6.3 * u - (50 * u - gapMax / 2 - wL));

      const pw = Math.min(vw * 0.225, 370, gapMax - 1.6 * u);
      portrait.style.width = `${pw}px`;
      portrait.style.height = `${pw * 6 / 5}px`;

      buildReel();

    };
    
    const applyTyped = ()=> {
      const caretOn = reduce || typedCount < COPY.typed.length || Math.floor(performance.now() / 500) %2 === 0;
      const text = typing ? COPY.typed.slice(0, typedCount) + ( caretOn ? '_' : "\u00A0") :  "";
      
      if(text !== lastTyped) {
        lastTyped = text;
        typedEl.textContent = text;
      }
    };


    const placeReel = (travel : number) => {
      for(let i = 0; i< tiles.length ; i++) {
        const x = mod(i * pitch + 3 * u - travel + pitch, loop) - pitch;
        const xc = x + pitch / 2;
        const y = centreY(xc);
        const a = (Math.atan(slopeAt(xc)) * 180) /  Math.PI;
        tiles[i].style.transform = `translate3d(${xc - photoW / 2}px, ${y - photoH / 2}px , 0) rotate(${a.toFixed(3)}deg)`;     
      }
      holesA.style.strokeDashoffset = String(travel);
      holesB.style.strokeDashoffset = String(travel);
    };

    const render = ( progress : number ) => {
      const zoom = ease(range(progress, PHASE.zoom));
      const look = ease(range(progress, PHASE.look));
      const scale = startScale * Math.pow(endScale / startScale, zoom);
      const cx = lerp(ART.w / 2 , SCREEN.x + SCREEN.w / 2, look);
      const cy = lerp(ART.h / 2 , SCREEN.y + SCREEN.h / 2, look);

      worldEl.style.transform = `translate3d(${vw / 2 - cx * scale}px, ${vh/2 - cy * scale}px, 0) scale(${scale})`;
      
      if(zoom >= 1 && look >= 1) {
        sceneEl.style.transform = 'none';

      }else {
        const gx = vw / 2 + (SCREEN.x + SCREEN.w / 2 - cx) * scale; 
        const gy = vh / 2 + (SCREEN.y + SCREEN.h / 2 - cy) * scale;
        const sx = (SCREEN.w * scale) / vw; 
        const sy = (SCREEN.h * scale) / vh;
        sceneEl.style.transform = `translate3d(${gx - (vw * sx ) / 2}px, ${gy - (vh * sy) / 2}px , 0) scale(${sx}, ${sy})`; 
      }

      const nowCovered = zoom >= 1 && look >= 1;
      if(nowCovered !== covered) {
        covered = nowCovered;
        worldEl.style.visibility = covered ? 'hidden' : 'visible';
      }

      crt.style.opacity = String(1 - ease(range(p,PHASE.settle)));

      const out = ease(range(p, PHASE.welcomeOut));
      welcome.style.opacity = String(1 - out);
      welcome.style.transform = `translate3d(0 , ${-out * 2 * u}px , 0)`;

      const typeP = range(p , PHASE.type);
      typing = typeP > 0;
      typedCount = Math.floor(typeP * (COPY.typed.length + 1));
      applyTyped();

      const markOn = String(range(p, PHASE.marks));
      marks.forEach((m) => (m.style.opacity = markOn));

      const tL = easeOut(range(p , PHASE.titleL));
      const tR = easeOut(range(p , PHASE.titleR));
      riseL.style.transform = `translate3d(0, ${(1-tL) * 38}% , 0)`;
      riseR.style.transform = `translate3d(0, ${(1-tR) * 38}% , 0)`;
      riseL.style.opacity = String(tL);
      riseR.style.opacity = String(tR);


      const g = ease(range(p, PHASE.gap));
      const gap= lerp(LAYOUT.gap0 * u , gapMax , g);
      wordL.style.transform = `translate3d(${-gap / 2 + leftTitleShift * g}px, 0, 0)`;
      wordR.style.transform = `translate3d(${gap / 2}px, 0, 0)`;
      portrait.style.transform = `scale(${lerp(0.03, 1, g)})`;
      portrait.style.opacity = String(clamp(g * 5, 0, 1));

      sides.forEach((el , i) => {
        const s = easeOut(range(p, [PHASE.side[0] + i * 0.012, PHASE.side[1] + i * 0.012]));
        el.style.opacity = String(s);
        el.style.transform = `translate3d(0 , ${(1 - s) * 1.2 * u}px, 0)`;
      });

      const enter = ease(range(p, PHASE.reelIn));
      const climb = ease(range(p,PHASE.rise)) * rise;
      reelEl.style.transform = `translate3d(0, ${(1 - enter) * (reelH + 6 * u) - climb}px, 0)`;
      placeReel(range(p,PHASE.flow) * travelMax);
    };

    measure();
    render(shown);
    last = shown;


    let alive = true;
    document.fonts.ready.then(() => {
      if(!alive) return;
      measure();
      render(shown);
      last=shown;
    });

    const tick = (_time : number, dt : number) => {
      shown += (target - shown) * ( 1 - Math.exp((-dt / 1000) * 12));
      if(Math.abs(target - shown) * 0.0002) shown = target;

      if(shown !==  last){
        last = shown;
        render(shown);
      }
      const blink = Math.floor(performance.now() / 500) % 2;
      if(blink !== lastBlink) {
        lastBlink = blink;
        applyTyped();
      }
    };

    let running = false;
    const run = (on : boolean) => {
      if(on === running) return;
      running = on;
      if(on) {
        shown = target;
        last = -1;
        gsap.ticker.add(tick);
      }
    };

    const io = new IntersectionObserver(([e]) => (
      run(e.isIntersecting) , 
      { rootMargin : "20% opx" }
    ));
    io.observe(sectionEl);

    const trigger = ScrollTrigger.create({

      trigger : sectionEl,
      start : 'top top',
      end : 'bottom bottom',
      
      onUpdate: (self) => {
        target = self.progress;
      },

      onRefresh: (self) => {
        measure();
        if(!reduce) target = shown = self.progress;
        last = -1;

      },
    });


    
    return () => {
      alive = false;
      run(false);
      io.disconnect()
      trigger.kill();
    };

  },[]);


  return (
    <section ref={section} id='gate' aria-label="welcome" className="relative bg-paper motion-safe:h-[420vh]">
      <div ref={stage} className="sticky top-0 h-screen overflow-hidden bg-paper">
        <div
          ref={world}
          className="absolute left-0 top-0 origin-top-left will-change-transform"
          style={{ width: ART.w, height: ART.h }}
        >
          <Image
            src="/illustrations/1.webp"
            alt=""
            fill
            sizes="100vw"
            priority
            draggable={false}
            className="object-cover select-none"
          />
          <Image
            src="/illustrations/crt.webp"
            alt=""
            aria-hidden
            width={2500}
            height={2500}
            priority
            draggable={false}
            className="absolute max-w-none select-none"
            style={{
              left : CRT.x,
              top : CRT.y,
              width : CRT.w,
              height : CRT.h,
              filter : 'drop-shadow(0 36px 32px rgba(32, 28, 20, 0.4)) brightness(0.92) saturate(0.88)',
            }}
          />

          <div
            className="absolute origin-top-left overflow-hidden bg-alps text-paper"
            style={{
              left : SCREEN.x,
              top: SCREEN.y,
              width : SCREEN.w,
              height : SCREEN.h,
            }}
          >
            <div ref={scene} className="absolute left-0 top-0 origin-top-left bg-alps text-paper opacity-0">
              <div
                ref={crt}
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  background : 
                    'repeating-linear-gradient(0deg, rgba(0,0,0,0.1) 0 1px, transparent 1px 3px), radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.28) 100%)',
                }}
              />
              <div
                ref={ui}
                inert
                className="pointer-events-none absolute inset-0 z-20 flex -translate-y-[3%] flex-col items-center justify-center gap-7 px-6 text-center"
              >
                <h3 className="font-mono text-[clamp(1.4rem,2vw,1.9rem)] font-medium uppercase tracking-[0.1em] text-paper/90">
                  Welcome folks
                </h3>
                <h1
                  className="w-full max-w-none whitespace-nowrap font-serif text-[clamp(2rem,4.5vw,5rem)] leading-[1.05]"
                >
                  Wanna jump into my story
                </h1>
                <h1
                  className="w-full max-w-none whitespace-nowrap font-serif text-[clamp(2rem,4.5vw,5rem)] leading-[1.05]"
                >
                  ^_^
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
