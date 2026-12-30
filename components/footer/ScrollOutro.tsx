"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SOCIALS } from "@/lib/socials";
import { Fragment, useEffect, useRef, useState } from "react";
import SignatureAnimation from "../loading/SignatureAnimation";
import { OUTRO_EMPHASIS, OUTRO_LINES } from "@/lib/outro-copy";
import Image from "next/image";
import Link from "next/link";


const Paragraphs = [
  "A few notes about my life, including the things I’m learning day by day and the silly mistakes I make along the way. They range from forgetting to turn off the gas after the milk is ready to forgetting to add rate limiting to my web apps and backends.",
  "Small experiments, curious detours, and ideas get better when I open my favourite diary or coding IDE and give them form. Making things helps me interact with my ideas and clear my head.",
  "It all started when I saw my older cousin modding Spider-Man 2 on PC. I was fascinated that a few lines of code could remove the cooldown between web shots, while my sister still had to guide her character through the streets of New York.",
  "When my father bought our first computer for my sister and me, I was in ninth grade. The first thing I did was search for scripts to get past exhausting levels and defeat annoying mobs. While searching, I discovered C, a language used for system-level programming.",
  "Things moved faster once we got unlimited internet. I taught myself C and built a few small programs, including a terminal-based phone book and a script-making tool my drama teacher needed for a school play. As I grew more confident, I moved on to Python to learn data handling and agentic AI development with tools like PyTorch, LangChain, LangGraph, and pandas.",
  "I started building projects with what I’d learned: a RAG document agent with tool-calling abilities, and a research agent that could spawn multiple smaller agents to help with research.",
  "When I joined Hack Club in 2026, I realized how much it matters to be around like-minded people. Without that support, it’s easy to lose direction and feel isolated. Hack Club helped me find people like me. I started joining events such as Haven Game Jam, Fallen, Boba Bash, Campfire, and Crossroads. At Haven Game Jam, our team came first, and I won an amazing RK Ludge mechanical keyboard. Thanks, Hack Club! I’m now getting ready for Crossroads, where 30 teens will travel across five European countries. I’m really excited to join.",
  "Those events made me realize that being part of a coding club is a great way to find your people and bring others together. There isn’t a coding club in my hometown, though. Many people here think coding and building software or hardware are only for college, but I know there are students who want a place where they can learn and build together. That’s why I’m planning to start a coding club called Sapphire Foxes in Asansol, with help from Hack Club, after I return from Crossroads.",
  "For the past five months, I’ve also been working on Lobby, an event-management app that gives organizers tools for ticket sales, email and social-media marketing automation, check-in, and dedicated rooms for online webinars. I plan to host events with it and use the product to introduce my work to potential customers.",
  "While building Lobby, I realized that clear, enjoyable UI and UX can make a product much more successful. I started practising my design and development skills through full-stack projects and by working with tools like Figma and Paper.",
  "Next, I’m going to teach myself computer vision. I think it would be fun to build small projects that help with everyday activities, so I’m planning to learn OpenCV and related tools. Stay tuned for more stories.",
];

const EDITORIAL_COLUMNS = [
  [0 , 1, 2],
  [3,4],
  [5,6],
  [7],
  [8,9,10],
] as const;

const EDITORIAL_IMAGES_AFTER: Partial<Record<number, { src :  string; alt : string}>> = {
  1: { src: "/assets/outro/me.webp", alt: "Me at an event" },
  4: { src: "/assets/outro/work-1.webp", alt: "My coding setup" },
  5: { src : "/assets/working.webp" , alt : "Me workinng" },
  7: { src: "/assets/outro/haven.webp", alt: "Hack Club event" },
  9: { src: "/assets/outro/prize.webp", alt: "My Hack Club prize" },
};

const OUTRO_EVENTS = [
  {
    label: "Haven",
    href: "https://haven.hackclub.com/",
    image: "/buttons/haven.webp",
  },
  {
    label: "Campfire",
    href: "https://campfire.hackclub.com/",
    image: "/buttons/campfire.webp",
  },
  {
    label: "Crossroads",
    href: "https://crossroads.hackclub.com/",
    image: "/buttons/crossroads.webp",
  },
  {
    label: "Boba Bash",
    href: "https://fallen.hackclub.com/",
    image: "/buttons/fallen.webp",
  },
] as const;



const DITHER_CONFIG = {
  cellSize: 18,
  minColumns: 24,
  minRows: 32,
  frameIntervalMs: 90,
  opacity: 0.58,
  ramp: " .:-=+*#@",
} as const;

export default function ScrollOutro() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const dither = useRef<HTMLCanvasElement>(null);
  const ditherProgress = useRef({ value : 0});
  const colorReveal = useRef({ value : 0 });
  const [finalActive , setFinalActive] = useState(false);


  useGSAP(() => {
    if(!root.current) return;

    gsap.set(".outro__carry",{ clearProps : "transform,backgroundColor,top,left" });

    const timeline = gsap.timeline({
      scrollTrigger : {
        trigger : root.current,
        start : "top top",
        end : "bottom bottom",
        scrub : 1,
        invalidateOnRefresh : true,
        onUpdate  : (self) => {
          const dissolve = root.current?.querySelector<HTMLElement>(".footer-dissolve");
          if(dissolve) dissolve.style.opacity = self.progress < 0.16 ? "1" : "0";
        },
      },
    });

    const words = root.current.querySelectorAll<HTMLElement>("[data-outro-word]");
    gsap.fromTo(
      words,
      { autoAlpha : 0 },
      {
        autoAlpha : 1,
        duration : 0.3,
        stagger : 0.055,
        ease : "power2.out",
        scrollTrigger : {
          trigger : root.current,
          start : "top 60%",
          end : "top top",
          scrub : 0.2,
          invalidateOnRefresh : true,
        },
      },
    );

    timeline.fromTo(
      ".outro__paper",
      { autoAlpha : 0 },
      { autoAlpha : 1 , duration : 0.45 },
      1.05,
    );

    timeline.to(
      ".outro__carry",
      { color : "var(--color-ink)" , textShadow: "none" , duration : 0.45, ease : "none" },
      1.05,
    );
    timeline.fromTo(
      ".outro__columns",
      { scale : 1.5, },
      { 
        scale : 0.62,
        duration : 3.1 ,
        ease : "none",
      },
      1.45,
    );
    timeline.to(
      ".outro__carry" ,
      {
        fontSize : () => window.matchMedia("(max-width: 640px)").matches ? "0.76rem" : "1rem",
        duration : 0.65,
        ease : "power2.inOut",
      },
      1.55,
    );
    timeline.to(
      ".outro__carry",
      {
        autoAlpha : 0,
        duration : 0.32,
        ease : "none",
      },
      2.2,
    );

    timeline.set(
      ".outro__editorial",
      { autoAlpha : 1 },
      1.65,
    );

    timeline.fromTo(
      ".outro__editorial-item",
      { autoAlpha : 0, y : 18, },
      { autoAlpha : 1 , y : 0 , duration : 0.5 , stagger : 0.09 , ease : "power2.out" },
      1.75,
    );

    timeline.to(
      {},
      {duration : 1.7},
      2.9,
    );
    timeline.fromTo(
      ".outro__transform",
      {autoAlpha : 0},
       {
        autoAlpha : 1, 
        duration : 0.12,
        onStart : () => root.current?.dispatchEvent( new Event("outro:dither-start")),
        onReverseComplete : () => root.current?.dispatchEvent( new Event("outro:dither-stop")) ,
       },
       4.6,
    );
    timeline.to(
      ditherProgress.current,
      { 
        value : 1,
        duration : 0.65,
        ease : "none",
      },
      4.65,
    );

    timeline.fromTo(
      ".outro__video",
      { autoAlpha : 0 },
      { 
        autoAlpha : 1,
        duration : 0.12,
        onStart : () => root.current?.dispatchEvent(new Event("outro:video-start")),
        onReverseComplete : () => root.current?.dispatchEvent(new Event("outro:video-stop")),
      },
      5.45,
    );


    timeline.fromTo(
      colorReveal.current,
      { value : 0 },
      {
        value : 1,
        duration : 0.65,
        ease : "none",
      },
      5.55,
    );

    timeline.to(
      ".outro__paper",
      {
        autoAlpha : 0,
        duration : 0.3,
      },
      6.05,
    );

    timeline.to(
      ".outro__transform",
      {
        autoAlpha : 0,
        duration : 0.16,
        onStart : () => root.current?.dispatchEvent( new Event("outro:dither-stop")),
        onReverseComplete : () => root.current?.dispatchEvent(new Event("outro:dither-start")),
      },
      6.18,
    );

    timeline.fromTo(
      ".outro__shade",
      {
        autoAlpha : 0,
      },
      {
        autoAlpha : 1,
        duration : 0.35,
        ease : "none"
      },
      6.35
    );

    timeline.fromTo(
      ".outro__grid",
      { autoAlpha : 0 },
      { 
        autoAlpha : 1 ,
        duration : 0.35,
        ease : "none", 
      },
      6.35,
    );

    timeline.fromTo(
      ".outro__bottom-shade",
      { autoAlpha : 0 },
      { autoAlpha : 1 , duration : 0.35, ease : "none" },
      6.35,
    );

    timeline.fromTo(
      ".outro__closing",
      { autoAlpha : 0 , 
        y : 18, 
      },
      {
        autoAlpha : 1,
        y : 0,
        duration : 0.45,
        ease : "power2.out",
        onStart : () => setFinalActive(true),
        onReverseComplete: () => setFinalActive(false),
      },
      6.35,
    );

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => timeline.scrollTrigger?.kill();
  },{ scope : root },);

  useEffect(() => {
    const section = root.current;
    const media = video.current;
    const canvas = dither.current;
    const screen = section?.querySelector<HTMLElement>(".outro__screen");
    const context = canvas?.getContext("2d", { willReadFrequently : true });

    if(!section || !screen || !media || !canvas || !context ) return;

    const cell = DITHER_CONFIG.cellSize;
    const cols = Math.max(DITHER_CONFIG.minColumns, Math.round(screen.clientWidth / cell));
    const rows = Math.max(DITHER_CONFIG.minRows, Math.round(screen.clientHeight / cell));
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const source = document.createElement("canvas");
    const sourceContext = source.getContext("2d", {  willReadFrequently : true });
    if(!sourceContext) return;
    source.width = cols;
    source.height = rows;
    canvas.width = cols * cell;
    canvas.height = rows * cell;
    let frame = 0;
    let lastPaint = 0;
    let inView = false;
    let painting = false;
    let finalVideoActive = false;
    let textMask :  Uint8ClampedArray | null = null;

    const syncPlayback = () => {
      if (inView && (painting || finalVideoActive)) {
        media.play().catch(() => undefined);
      } else {
        media.pause();
      }
    };


    const buildTextMask = () => {
      const mask = document.createElement("canvas");
      mask.width = canvas.width;
      mask.height = canvas.height;
      const maskContext = mask.getContext("2d");
      if(!maskContext) return null;


      const bounds = screen.getBoundingClientRect();
      const scaleX = mask.width / bounds.width;
      const scaleY = mask.height / bounds.height;
      const text = section.querySelectorAll<HTMLElement>(".outro__carry, .outro__text-column p");


      text.forEach((e) => {
        const walker = document.createTreeWalker(e , NodeFilter.SHOW_TEXT);
        let node = walker.nextNode();

        while(node) {
          const content = node.textContent ?? "";
          const style = getComputedStyle(node.parentElement ?? e);
          const size = parseFloat(style.fontSize) * scaleY;

          maskContext.font = `${style.fontStyle} ${style.fontWeight} ${size}px ${style.fontFamily}`;
          maskContext.textBaseline = "top";
          const range = document.createRange();

          for (let index = 0; index < content.length; index++) {
            range.setStart(node, index);
            range.setEnd(node , index + 1);

            const rect = range.getBoundingClientRect();
            if(!rect.width || !rect.height || content[index].trim() === "") continue;
            maskContext.fillText(
              content[index],
              (rect.left - bounds.left) * scaleX,
              (rect.top - bounds.top) * scaleY,
            );
          }
          node = walker.nextNode();
        }
      });

      return maskContext.getImageData(0, 0 , mask.width , mask.height).data;
    };

    const paint = (time : number) => {
      if(!painting || !inView) return;
      frame = requestAnimationFrame(paint);
      if(time - lastPaint < DITHER_CONFIG.frameIntervalMs || media.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      lastPaint = time;

      sourceContext.drawImage(media, 0, 0, cols, rows);
      const pixels = sourceContext.getImageData(0, 0, cols, rows);
      const data = pixels.data;
      if(!textMask) textMask = buildTextMask();
      const radius = ditherProgress.current.value * 0.8;
      const feather = 0.035;
      context.clearRect(0, 0, canvas.width, canvas.height);
      const body = section.querySelector<HTMLElement>(".outro__text-column");
      const fontSize = Math.min(
        parseFloat(getComputedStyle(body ?? section).fontSize) *
          (canvas.width / screen.clientWidth),
        cell,
      );
      context.font = `${fontSize}px ui-monospace, monospace`;
      context.textBaseline = "top";
      for(let y = 0; y < rows; y++) {
        for(let x = 0; x < cols ; x++) {
          const index = (y * cols + x) * 4;
          const nx = (x + 0.5) / cols - 0.5;
          const ny = (y + 0.5) / rows - 0.5;
          const distance = Math.sqrt(nx * nx + ny * ny);
          const coverage = Math.max(0, Math.min(1, (radius + feather - distance) / (feather * 2)));
          const pattern = bayer[(y % 4) * 4 + (x % 4)] / 16;
          const roughEdge = (((x * 17 + y * 29) % 11) / 10 - 0.5) * 0.05;
          const pixelEdge = (pattern - 0.5) * 0.07;
          const colorRadius = colorReveal.current.value * 0.82;
          const isColorPixel = colorReveal.current.value > 0 && distance <= colorRadius + roughEdge + pixelEdge;

          const threshold = (pattern - 0.5) * 48;
          const red = Math.max(0, Math.min(255, Math.round((data[index] + threshold) / 64) * 64));
          const green = Math.max(0, Math.min(255, Math.round((data[index + 1] + threshold) / 64) * 64));
          const blue = Math.max(0, Math.min(255, Math.round((data[index + 2] + threshold) / 64) * 64));
          const luminance = (red * 0.299 + green * 0.587 + blue * 0.114) / 255;
          const glyph = DITHER_CONFIG.ramp[Math.floor((1 - luminance) * (DITHER_CONFIG.ramp.length - 1))];

          const px = x * cell;
          const py = y * cell;

          if(isColorPixel) {
            context.globalAlpha = 1;
            context.fillStyle = `rgb(${red} ${green} ${blue})`;
            context.fillRect(px, py , cell , cell);
            continue;
          }
          if(coverage === 0) continue;

          const maskIndex = ((py + cell / 2) * canvas.width + px + cell / 2) * 4 + 3;
          const isText = (textMask?.[maskIndex] ?? 0) > 0;

          // Leave the editorial copy clear while the coarse dither passes behind it.
          if(isText) continue;

          context.globalAlpha = coverage * DITHER_CONFIG.opacity;

          if(glyph !== " "){
            context.fillStyle= `rgb(${red} ${green} ${blue})`;
            context.fillText(glyph, px, py);
          }
        }
      }
      context.globalAlpha = 1;

    };

    const startPainting = () => {
      painting = true;
      syncPlayback();
      if(inView && !frame) frame = requestAnimationFrame(paint); 
    };

    const stopPainting = () => {
      painting = false;
      cancelAnimationFrame(frame);
      frame = 0; 
      syncPlayback();
    };

    const startFinalVideo = () => {
      finalVideoActive = true;
      syncPlayback();
    };
    const stopFinalVideo = () => {
      finalVideoActive = false;
      syncPlayback();
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
      if(inView && painting && !frame) {
        frame = requestAnimationFrame(paint);
      } else if(!inView) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { threshold : 0.01 });

    section.addEventListener("outro:dither-start",startPainting);
    section.addEventListener("outro:dither-stop", stopPainting);
    section.addEventListener("outro:video-start", startFinalVideo);
    section.addEventListener("outro:video-stop", stopFinalVideo);
    observer.observe(section);

    return () => {
      observer.disconnect();
      section.removeEventListener("outro:dither-start", startPainting);
      section.removeEventListener("outro:dither-stop", stopPainting);
      section.removeEventListener("outro:video-start", startFinalVideo);
      section.removeEventListener("outro:video-stop", stopFinalVideo);
      stopPainting();
      media.pause();
    }; 

  },[]);

  return (
    <section ref={root} id="contact" data-outro-root className="outro" aria-label="A few more things before you go">
      <div className="outro__screen">
        <div className="outro__paper paper-desk">
          <div className="outro__columns">
            <div className="outro__editorial">
              <div className="outro__columns-text">
                {EDITORIAL_COLUMNS.map((paragraphIndexes, columnIndex) => (
                  <article
                    className="outro__text-column outro__editorial-item"
                    key={columnIndex}
                  >
                    {paragraphIndexes.map((paragraphIndexes) => {
                      const iL = EDITORIAL_IMAGES_AFTER[paragraphIndexes];
                      return (
                        <Fragment key={paragraphIndexes} >
                          <p>{Paragraphs[paragraphIndexes]}</p>

                          {iL && (
                            <div className="outro__image relative overflow-hidden">
                              <Image 
                                src={iL.src}
                                alt={iL.alt}
                                fill
                                sizes="(max-width: 640px) 80vw, 20vw"
                                className="object-cover"
                              />
                            </div>
                          )} 
                        </Fragment>
                      )
                    })}

                    {columnIndex === EDITORIAL_COLUMNS.length - 1 && (
                      <Link className="outro__action" href="/blog">
                        A little about me <span aria-hidden>{"\u2197"}</span>
                      </Link>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div aria-hidden className="outro__ornaments">
          <span className="outro__ornament-line outro__ornament-line--upper" />
          <span className="outro__ornament-line outro__ornament-line--lower" />
          <span className="outro__ornament-circle outro__ornament-circle--left" />
          <span className="outro__ornament-circle outro__ornament-circle--right" />
        </div>

        <p className="outro__carry" aria-label={OUTRO_LINES.join(" ")}>
          {OUTRO_LINES.map((l) => (
            <span className="outro__carry-line" key={l}>
              {l.split(" ").map((w) => (
                <span 
                  className={
                    OUTRO_EMPHASIS.has(w) 
                      ? "footer-outro__word footer-outro__word--strong" 
                      : "footer-outro__word"
                  } 
                  data-outro-word 
                  aria-hidden="true" 
                  key={w}
                >
                  {w}
                </span> 
                ))
              }
            </span>
          ))}
        </p>

        <canvas ref={dither} className="outro__transform" aria-hidden />

        <div className="outro__video">
          <video 
            ref={video} 
            src="/assets/footer.mp4" 
            className="outro__footage" 
            muted 
            loop 
            playsInline 
            preload="metadata" 
            aria-hidden 
          />  
          <div className="outro__shade" />
          <div className="outro__grid" aria-hidden />
          <div className="outro__bottom-shade" aria-hidden />
          <div className="outro__closing" >
            <div className="outro__final-media">
              <div className="outro__media-frame relative overflow-hidden">
                <Image
                  src="/assets/image_20261230_192323.png"
                  alt="Tridib"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="outro__contact">
              <p className="outro__eyebrow">Thnx for staying till the end </p>
              <h2> Lets keep in touch </h2>
              <nav className="outro__socials" aria-label="Social links">
                {SOCIALS.map(({name , href , Icon}) => (
                  <a 
                    href={href} 
                    key={name} 
                    target={
                      href.startsWith("http") 
                        ? "_blank" 
                        : undefined 
                      } 
                    rel={
                      href.startsWith("https") 
                        ? "noreferrer" 
                        : undefined
                      } 
                      aria-label={name}
                  >
                    <Icon aria-hidden size={25} />
                  </a>
                ))}
              </nav>
            </div>

            <footer className="outro__footer">
              <SignatureAnimation 
                className="outro__signature-draw" 
                autoplay={finalActive} 
                showReplay={false} 
              />
              <div className="outro__credits">&copy; Tridib Dey 2026</div>
              <nav className="outro__ticker" aria-label="Hack Club events">
                <div className="outro__ticker-track">
                  {[...OUTRO_EVENTS, ...OUTRO_EVENTS].map(({ label, href , image }, i) => {
                    const isDuplicate = i >= OUTRO_EVENTS.length;

                    return (
                      <a
                        key={`${label}-${i}`}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={isDuplicate ? undefined : `Visit ${label} event website`}
                        aria-hidden={isDuplicate ? true : undefined}
                        tabIndex={isDuplicate ? -1 : undefined}
                        className="outro__ticker-card group inline-flex h-10 w-auto flex-none items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                      >
                        <Image
                          src={image}
                          alt=""
                          width={320}
                          height={100}
                          className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </a>
                    );
                  })}
                </div>
              </nav>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
} 
