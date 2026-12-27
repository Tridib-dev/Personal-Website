"use client";

import { regGsap } from "@/lib/gsap";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type PointerEvent as ReactPointerEvent , useEffect, useRef, useState } from "react";
import Placeholder from "../ui/PlaceHolder";
import Image from "next/image";
import PixelDissolve from "../PixelDissolve";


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
  const [quoteInView , setQuoteInView] = useState(false);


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
    event.currentTarget.style.transform = `translate3d(${dx * 0.36}px , ${dy*0.36}px, 0) scale(1.10)`;
  };

  const  resetArrow = (button:HTMLButtonElement) => {
    button.style.transform = "translate3d(0, 0, 0) scale(1)";
  } ;


  useEffect(() => {
    const section = root.current;
    if(!section) return;

    const observer = new IntersectionObserver(([e]) => {
      setQuoteInView(e.isIntersecting);
    });

    observer.observe(section);
    return () =>  observer.disconnect();
  } ,[]);


  useEffect(() => {
      if(paused || reduceMotion || !quoteInView ) return;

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
    },[activeQuote,paused,reduceMotion , quoteInView ]);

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
        const githubPlaceholder = section.querySelector<HTMLElement>("[data-github-placeholder]");
        const introPrompt = section.querySelector<HTMLElement>("[data-intro-prompt]");
        

        

        if(
          !wash || !layout || !track || !verticalRule ||
          !horizontalRule || !crosshair || !sidebar || !mainPane || !outroScene ||
          !githubPlaceholder || !introPrompt
        ) return;
        const introWords = introPrompt.querySelectorAll<HTMLElement>("[data-intro-word]");

        gsap.set(introWords, { autoAlpha: 0, y: 18 });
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
        
        const introStart = 0.75;

        timeline.fromTo(
          introWords,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.2,
            stagger: 0.035,
            ease: "power2.out",
          },
          0,
        );

        timeline.to(
          introWords,
          {
            autoAlpha: 0,
            y: -10,
            duration: 0.2,
            stagger: 0.012,
          },
          0.5,
        );

        // intro
        timeline.to(wash , {
          scaleY : 1,
          duration : 0.45,
        }, introStart);

        timeline.to(horizontalRule, { 
          scaleX: 1, 
          duration: 0.42 
        }, introStart  +  0.05);

        timeline.to(verticalRule, { 
          scaleY: 1, 
          duration: 0.42 
        },introStart +  0.05);

        timeline.to(crosshair, { 
          autoAlpha: 1, 
          scale: 1, 
          duration: 0.16 
        }, introStart +  0.05);

        timeline.to(verticalRule, { 
          left: "29%", 
          duration: 0.35 
        }, introStart + 0.35);

        timeline.to(crosshair, { 
          left: "29%", 
          top: "20%", 
          duration: 0.35 
        },introStart +  0.35);

        timeline.to(horizontalRule, { 
          autoAlpha: 0, 
          duration: 0.2 
        },introStart +  0.7);

        timeline.to(crosshair, { 
          autoAlpha: 0, 
          duration: 0.2 
        },introStart +  0.9);

        timeline.to(layout, { 
          autoAlpha: 1, 
          y: 0, 
          duration: 0.38 
        }, introStart + 0.95);


        timeline.to(
          track,
          {
            y : () => -(track.scrollHeight - window.innerHeight * 0.9),
            duration : 2.3,
          },
          introStart + 1,
        );
        section.querySelectorAll<HTMLElement>("[data-editorial-image]").forEach((image, index) => {
          timeline.fromTo(
            image,
            { yPercent : index % 2 === 0 ? -4 : 4 },
            { yPercent : index % 2 === 0 ? 4 : -4 , duration : 2.3 },
            introStart + 1,
          );
        });



        timeline.to(
          [mainPane, verticalRule],
          { left: "0%", duration: 0.55 },
          introStart + 3.35,
        );

        timeline.to(
          track,
          { y : "-=12vh" , duration : 0.55 },
          introStart + 3.44,
        );

        

        timeline.to(
          outroScene,
          { 
            xPercent : -50 ,
            yPercent : 0, 
            width : "100%" , 
            height : "100vh" , 
            duration : 0.8 
          },
          introStart + 3.95,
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
            ease : "power2.out",
          },
          introStart + 4,
        );

        timeline.to(
          githubPlaceholder,
          {
            autoAlpha : 1,
            y: 0,
            duration : 0.75,
          },
          introStart + 5,
        );
      }, section);

      return () => ctx.revert();
    },[]);


  return (
      <section
        id="about"
        ref={root}
        className="relative -mt-[55vh] min-h-[340vh] bg-transparent pt-[55vh] text-ink"
      >
        <PixelDissolve
          color="var(--color-alps)"
          cell={8}
          rows={32}
          direction="down"
          mode="dissolve"
          className="absolute left-0 top-[55vh] z-[60] w-full"
        />
        <div className="sticky top-0 h-dvh overflow-hidden bg-transparent">
          <div
            data-dark-wash
            aria-hidden="true"
            className="absolute inset-0 z-0 bg-ink"
          />

          {/* These lines draw together, then the vertical one becomes the rail edge. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40 text-paper/40 mix-blend-difference">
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

          <p
            data-intro-prompt
            aria-label="So, you wanna know more about me? ^_^"
            className="pointer-events-none absolute left-0 right-0 top-[28%] z-20 -translate-y-1/2 px-6 text-center font-serif text-4xl text-moss"
          >
            {"So, you wanna know more about me  ^_^".split(" ").map((word, index) => (
              <span
                key={`${word}-${index}`}
                data-intro-word
                aria-hidden="true"
                className="mr-[0.22em] inline-block"
              >
                {word}
              </span>
            ))}
          </p>

          {/* Final dark About layout. */}
          <div data-editorial-layout className="absolute inset-0 z-30 text-paper">
            {/* Left sidebar: About heading, controls, portrait, quote, progress. */}
            <aside
              data-about-sidebar
              className="absolute inset-y-0 left-0 z-10 flex w-[29%] flex-col px-[2.2vw] pb-7 pt-16"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
              }}
            >
              <h2 className="mb-4 font-serif text-[clamp(2.5rem,5vw,5rem)] leading-none text-paper">
                About
              </h2>
              <div className="mt-auto">
                <div className="mb-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => goToQuote(-1)}
                    onPointerMove={attractArrow}
                    onPointerLeave={(event) => resetArrow(event.currentTarget)}
                    onBlur={(event) => resetArrow(event.currentTarget)}
                    aria-label="Show previous quote"
                    className="grid size-10 place-items-center rounded-full border border-paper/35 bg-paper text-ink transition-[transform,color,background-color] duration-200 ease-out hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToQuote(1)}
                    onPointerMove={attractArrow}
                    onPointerLeave={(event) => resetArrow(event.currentTarget)}
                    onBlur={(event) => resetArrow(event.currentTarget)}
                    aria-label="Show next quote"
                    className="grid size-10 place-items-center rounded-full border border-paper/35 bg-paper text-ink transition-[transform,color,background-color] duration-200 ease-out hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                  >
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
                <div>
                  <p className="font-mono text-xs text-paper/55">
                    {String(activeQuote + 1).padStart(2, "0")} / {String(QUOTES.length).padStart(2, "0")}
                  </p>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={activeQuote}
                      initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
                      transition={{ duration: reduceMotion ? 0 : 0.35 }}
                      aria-live="off"
                      className="mt-3 text-[clamp(.9rem,1.1vw,1.15rem)] font-medium leading-[1.35]"
                    >
                      “{QUOTES[activeQuote]}”
                    </motion.p>
                  </AnimatePresence>
                  <div aria-hidden="true" className="mt-5 h-px w-full overflow-hidden bg-paper/10">
                    <div className="h-full origin-left bg-paper" style={{ transform: `scaleX(${quoteProgress / 100})` }} />
                  </div>
                </div>
              </div>

              <div className="mt-5 h-[24vh] shrink-0 overflow-hidden">
                <Placeholder label="Portrait — replace with your photo" className="h-full w-full border-paper/10 bg-paper/[0.03] text-paper/40" />
              </div>
            </aside>

            {/* Right side contains your existing About blocks and varied images. */}
            <div data-about-main-pane className="absolute inset-y-0 left-[29%] right-0 z-20 overflow-hidden bg-ink">
              <div data-story-track className="px-[3.2vw] pb-[12vh] pt-[27vh]">
                <div className="grid min-h-[58vh] grid-cols-12 items-start gap-x-6 gap-y-6 py-6">
                  <div className="col-span-5 pt-4">
                    <p className="font-mono text-xs text-paper/50">{BLOCKS[0].id} / {BLOCKS[0].title}</p>
                    <p className="mt-5 max-w-[29ch] text-[clamp(1rem,1.3vw,1.3rem)] leading-snug">{BLOCKS[0].body}</p>
                  </div>
                  <div data-editorial-image className="col-span-7 col-start-6">
                    <Placeholder label="Wide image — project, artwork, or something you made" className="aspect-[1.45] w-full border-paper/[0.08] bg-paper/[0.03] text-paper/40" />
                  </div>
                </div>

                <div className="grid min-h-[64vh] grid-cols-12 items-start gap-x-6 gap-y-6 py-6">
                  <div data-editorial-image className="col-span-7 col-start-1">
                    <Placeholder label="Image — Python, RAG, data analysis, or full-stack work" className="aspect-[1.2] w-full border-paper/[0.08] bg-paper/[0.03] text-paper/40" />
                  </div>
                  <div className="col-span-5 col-start-8">
                    <p className="font-mono text-xs text-paper/50">{BLOCKS[1].id} / {BLOCKS[1].title}</p>
                    <p className="mt-5 max-w-[29ch] text-[clamp(1rem,1.3vw,1.3rem)] leading-snug">{BLOCKS[1].body}</p>
                  </div>
                  <div className="col-span-5 col-start-1 pt-4">
                    <p className="font-mono text-xs text-paper/50">{BLOCKS[2].id} / {BLOCKS[2].title}</p>
                    <p className="mt-5 max-w-[29ch] text-[clamp(1rem,1.3vw,1.3rem)] leading-snug">{BLOCKS[2].body}</p>
                  </div>
                  <div data-editorial-image className="col-span-7 col-start-6 pt-6">
                    <Placeholder label="Image — another shape or detail from your work" className="aspect-[1.55] w-full border-paper/[0.08] bg-paper/[0.03] text-paper/40" />
                  </div>
                </div>

                <div className="grid min-h-[66vh] grid-cols-12 items-start gap-x-6 gap-y-6 py-6">
                  <div className="col-span-5 col-start-1">
                    <p className="font-mono text-xs text-paper/50">{BLOCKS[3].id} / {BLOCKS[3].title}</p>
                    <p className="mt-5 max-w-[29ch] text-[clamp(1rem,1.3vw,1.3rem)] leading-snug">{BLOCKS[3].body}</p>
                  </div>
                  <div data-editorial-image className="col-span-7 col-start-6">
                    <Placeholder label="Wide image — music, school, learning, or a personal detail" className="aspect-[1.7] w-full border-paper/[0.08] bg-paper/[0.03] text-paper/40" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            data-about-outro
            className="absolute bottom-0 left-1/2 z-40 h-[62vh] w-[58%] overflow-hidden paper-desk px-[7vw] py-[11vh] text-ink"
          >
            <div className="mx-auto grid h-full w-full grid-cols-12 content-start gap-y-10">
              <div 
                aria-label="Stamp or GIF placeholder"
                className="absolute right-[7vw] top-[12vh] grid aspect-square w-[clamp(9rem,20vw,23rem)] place-items-center border border-dashed border-ink/25 bg-paper/20 font-mono text-xs text-ink/45"
              >
                <Placeholder label="Stamp or GIF placeholder"/>
              </div>
              <div className="col-span-10 col-start-1 lg:col-span-8">
                <p
                  aria-label={OUTRO_MESSAGE}
                  className="max-w-[27ch] font-serif text-[clamp(2rem,4.6vw,5rem)] leading-[0.98]"
                >
                  {OUTRO_WORDS.map((word, index) => (
                    <span
                      key={`${word}-${index}`}
                      data-outro-word
                      aria-hidden="true"
                      className={`mr-[0.22em] inline-block ${OUTRO_EMPHASIS.has(word.replace(/[.,]/g, "")) ? "font-semibold text-ink" : "text-ink/40"}`}
                    >
                      {word}
                    </span>
                  ))}
                </p>
              </div>

              <div data-github-placeholder className="col-span-10 col-start-1 lg:col-span-8 pt-20 lg:col-start-1">
                
                <Image
                  src="/illustrations/github.com_Tridib-dev.png"
                  alt="Github contribution"
                  width={1200}
                  height={300}
                  className="h-auto w-full" 
                />
              </div>
            </div>
          </div>

        </div>
      </section>
    );
}
