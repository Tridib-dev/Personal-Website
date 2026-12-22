"use client";

import { regGsap } from "@/lib/gsap";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type PointerEvent as ReactPointerEvent , useEffect, useRef, useState } from "react";
import Placeholder from "../ui/PlaceHolder";



const QUOTES = [
  "I started programming in phases, not at one particular time. After learning the basics, I stopped waiting for the perfect moment. Now I know what I was missing.",
  "I fell in love with Python programming, building RAG pipelines, data analysis, and full-stack development. I’m looking forward to getting my feet wet in computer vision and machine learning.",
  "I’m living a life in harmony with the music and logic of programming, and the groove of school.",
];

const BLOCKS = [
  {
    id: "01",
    title: "Love",
    body: "I love meaningful projects that help people and stand out through thoughtful, creative design.",
  },
  {
    id: "02",
    title: "Experience",
    body: "I’m a builder, designer, and lifelong learner exploring the space where code, design, and art meet.",
  },
  {
    id: "03",
    title: "Approach",
    body: "I believe in thoughtful design, building with purpose, and experimenting with ideas while keeping things simple to use.",
  },
  {
    id: "04",
    title: "Exploration",
    body: "I’m learning front-end development while exploring machine learning, deep learning, and computer vision.",
  },
];


const QUOTE_DURATION = 6000;
const OUTRO_MESSAGE =  "Here are some of the projects I’ve put time into over the last two years, alongside my GitHub contributions.";
const OUTRO_WORDS = OUTRO_MESSAGE.split(" ");
const OUTRO_EMPHASIS = new Set(["projects", "last", "two", "years", "GitHub", "contributions"]);


export default function AboutSection() {
  const root = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [activeQuote , setActiveQuote] = useState(0);
  const [quoteProgress , setQuoteProgress] = useState(0);
  const [paused , setPaused] = useState(false);
  const  reduceMotion = useReducedMotion();
  
  const goToQuote = ( direction : -1 | 1) => {
    progressRef.current = 0;
    setQuoteProgress(0);
    setActiveQuote((current) => (current + direction + QUOTES.length) % QUOTES.length);
  };

  const attractArrow = (event : ReactPointerEvent<HTMLButtonElement>) => {
    if(reduceMotion || event.pointerType !== 'mouse' ) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    event.currentTarget.style.transform = `translate3d(${dx * 0.22}px , ${dy*0.22}px, 0) scale(1.06)`;
  };

  const  resetArrow = (button:HTMLButtonElement) => {
    button.style.transform = "translate3d(0, 0, 0) scale(1)";
  } ;

  useEffect(() => {
      if(paused || reduceMotion) return;

      let frame = 0;
      const startedAt = performance.now() - (progressRef.current / 100) * QUOTE_DURATION;

      const tick = (now : number) => {
        const progress = Math.min(((now - startedAt) / QUOTE_DURATION) * 100, 100);
        progressRef.current = progress;
        setQuoteProgress(progress);

        if(progress >= 100) {
          progressRef.current = 0;
          setQuoteProgress(0);
          setActiveQuote((current) => (current + 1) % QUOTES.length);
          return;
        }
        frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);

      return () => cancelAnimationFrame(frame);
    },[activeQuote,paused,reduceMotion]);

    useEffect(() => {
      const section = root.current;
      if(!section) return;

      const { gsap } = regGsap();

      const ctx = gsap.context(() => {
        const wash = section.querySelector<HTMLElement>("[data-dark-wash]");
        const layout = section.querySelector<HTMLElement>('[data-editorial-layout]');
        const track = section.querySelector<HTMLElement>("[data-story-track]");
        const verticalRule = section.querySelector<HTMLElement>("[data-intro-vline]");
        const horizontalRule  = section.querySelector<HTMLElement>("[data-intro-hline]");
        const crosshair = section.querySelector<HTMLElement>("[data-intro-cross]");
        const sidebar = section.querySelector<HTMLElement>("[data-about-sidebar]");
        const mainPane = section.querySelector<HTMLElement>("[data-about-main-pane]");
        const outroScene = section.querySelector<HTMLElement>("[data-about-outro]");
        const githubPlaceholder = section.querySelector<HTMLElement>("[data-github-placeeholder]");

        if(
          !wash || !layout || !track || !verticalRule ||
        !horizontalRule || !crosshair || !sidebar || !mainPane || !outroScene ||
        !githubPlaceholder
        ) return;

        gsap.set(wash , {
          scaleY : 0,
          transformOrigin : "top center",
        });
        gsap.set(layout , { autoAlpha : 0 , y : 42 });
        gsap.set(outroScene, {
          xPercent : -50,
          yPercent : 100,
          width : "58%",
          height : "72vh",
        });
        gsap.set(
          outroScene.querySelectorAll("[data-outro-word]"), { 
          autoAlpha : 0, 
          y : 14
        });
        gsap.set(githubPlaceholder, {
          autoAlpha : 0,
          y : 24,
        });
        gsap.set(horizontalRule, { scaleX: 0 , transformOrigin : "50% 50%" });
        gsap.set(verticalRule, { scaleY: 0 , transformOrigin : "50% 20%" });
        gsap.set(crosshair , { autoAlpha : 0, scale : 0.35 , transformOrigin : "center center"});

        const timeline = gsap.timeline({
          defaults : { ease : "none"},
          scrollTrigger : {
            trigger : section,
            start : "top top",
            end : "bottom bottom",
            scrub : true,
            invalidateOnRefresh : true,
          },
        });
        
        
        // intro
        timeline.to(wash , {
          scaleY : 1,
          duration : 0.45,
        }, 0);

        timeline.to(horizontalRule, { 
          scaleX: 1, 
          duration: 0.42 
        }, 0.05);
        
        timeline.to(verticalRule, { 
          scaleY: 1, 
          duration: 0.42 
        }, 0.05);
        
        timeline.to(crosshair, { 
          autoAlpha: 1, 
          scale: 1, 
          duration: 0.16 
        }, 0.05);
        
        timeline.to(verticalRule, { 
          left: "29%", 
          duration: 0.35 
        }, 0.35);

        timeline.to(crosshair, { 
          left: "29%", 
          top: "20%", 
          duration: 0.35 
        }, 0.35);

        timeline.to(horizontalRule, { 
          autoAlpha: 0, 
          duration: 0.2 
        }, 0.9);

        timeline.to(crosshair, { 
          autoAlpha: 0, 
          duration: 0.2 
        }, 0.9);
        
        timeline.to(layout, { 
          autoAlpha: 1, 
          y: 0, 
          duration: 0.38 
        }, 0.55);
        

        timeline.to(
          track,
          {
            y : () => -(track.scrollHeight - window.innerHeight * 0.9),
            duration : 2.3,
          },
          1,
        );
        section.querySelectorAll<HTMLElement>("[data-editorial-image]").forEach((image, index) => {
          timeline.fromTo(
            image,
            { yPercent : index % 2 === 0 ? -4 : 4 },
            { yPercent : index % 2 === 0 ? 4 : -4 , duration : 2.3 },
            1,
          );
        });



        timeline.to(mainPane, {
          left : "0%",
          duration : 0.55,
        },3.55);

        timeline.to(
          track,
          { y : "-=12vh" , duration : 0.55 },
          3.44,
        );

        timeline.to(verticalRule, {
          left : "0%",
          duration : 0.65,
        },3.35);

        timeline.to(
          outroScene,
          { 
            xPercent : -50 ,
            yPercent : 0, 
            width : "100%" , 
            height : "100vh" , 
            duration : 0.8 
          },
          3.95,
        );

        timeline.fromTo(
          outroScene.querySelectorAll("[data-outro-word]"),
          { 
            autoAlpha : 0,
            y : 20,
          },
          {
            autoAlpha : 1,
            y : 0,
            stagger : 0.055,
            duration : 0.3,
            ease : "poweer2.out",
          },
          4,
        );

        timeline.to(
          githubPlaceholder,
          {
            autoAlpha : 1,
            y: 0,
            duration : 0.75,
          },
          5,
        );
      }, section);

      return () => ctx.revert();
    },[]);


  return (
    <section
      id="about"
      ref={root}
      className="relative mt-[-55vh] min-h-[320vh] bg-transparent pt-[55vh] text-[#191918]"
    >
      <div className="sticky top-0 h-dvh overflow-hidden bg-tundra">
        <div
          data-dark-wash
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-ink"
        />

        {/* lineees */}

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40 text-white/40 mix-blend-difference">
          <div
            data-intro-vline
            className="absolute inset-y-0 left-1/2 border-l border-current/25"
          />
          <div
            data-intro-hline
            className="absolute left-0 right-0 top-[20%] origin-center scale-x-0 border-t border-current/25"
          />
          <div
            data-intro-cross
            className="absolute left-1/2 top-[20%] grid size-14 -translate-x-1/2 -translate-y-1/2 scale-50 place-items-center opacity-0"
          >
            <span className="absolute h-px w-full bg-current" />
            <span className="absolute h-full w-px bg-current" />
          </div>
        </div>

        {/* the actualk dark layout */}
        <div
          data-editorial-layout
          className="absolute inset-0 z-30 text-[#f2f0ec]"
        > 
          {/* left sideebar */}

          <aside
            data-about-sidebar
            className="absolute inset-y-0 left-0 z-10 flex w-[29%] flex-col px-[2.2vw] pb-7 pt-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={(e) => {
              if(!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
            }}
          >
            <h2 className="mb-4 font-serif text-[clamp(2.5rem,5vw,5rem)] leading-none txet-white">
              About
            </h2>

            <div className="mt-auto">
              <div className="mb-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => goToQuote(-1)}
                  onPointerMove={attractArrow}
                  onPointerLeave={(e) => resetArrow(e.currentTarget)}
                  onBlur={(e) => resetArrow(e.currentTarget)}
                  aria-label="Show prev quote"
                  className="grid size-10 place-items-center rounded-full border border-white/35 bg-white text-[#151515] transition-[transform,color,background-color] duration-200 ease-out hover:bg-[#151515] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <ArrowLeft aria-hidden="true" className="size-4"/>
                </button>
                <button
                  type="button"
                  onClick={() => goToQuote(1)}
                  onPointerMove={attractArrow}
                  onPointerLeave={(e) => resetArrow(e.currentTarget)}
                  onBlur={(e) => resetArrow(e.currentTarget)}
                  aria-label="Show nxt quote"
                  className="grid size-10 place-items-center rounded-full border border-white/35 bg-white text-[#151515] transition-[transform,color,background-color] duration-200 ease-out hover:bg-[#151515] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <ArrowRight aria-hidden="true" className="size-4"/>
                </button>

              </div>
              <div>
                <p className="font-mono text-xs teext-white/55">
                  {String(activeQuote + 1).padStart(2, "0")} / {String(QUOTES.length).padStart(2, "0")}
                </p>

                <AnimatePresence
                  mode="wait"
                  initial={false}
                >
                  <motion.p
                    key={activeQuote}
                    initial={reduceMotion ? false : { opacity : 0 , x : 16 }}
                    animate={{ opacity : 1 , x : 0 }}
                    exit={reduceMotion ? undefined : { opacity : 0, x : -12 }}
                    transition={{ duration : reduceMotion ? 0 : 0.35 }}
                    aria-live="off"
                    className="mt-3 text-[clamp(.9rem,1.1vw,1.15rem)] font-medium leading-[1.35]"
                  >
                    &quot;{QUOTES[activeQuote]}&quot;
                  </motion.p>
                </AnimatePresence>
                <div aria-hidden="true" className="mt-5 h-px w-full overflow-hidden bg-white/10">
                  <div className="h-full origin-left bg-white" style={{ transform: `scaleX(${quoteProgress / 100})` }} />
                </div>
              </div>
            </div>

            <div className="mt-5 h-[24vh] shrink-0 overflow-hidden">
              <Placeholder label="Portrait — will bee replaced with my photo" className="h-full w-full border-white/10 bg-white/[0.03] text-white/40" />
            </div>
          </aside>


          {/* right side main container */}

          
        </div>
      </div>
    </section>
  )
}