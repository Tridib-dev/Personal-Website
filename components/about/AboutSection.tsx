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
      
    ></section>
  )
}