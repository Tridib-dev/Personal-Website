"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SOCIALS } from "@/lib/socials";
import { useEffect, useRef, useState } from "react";
import Placeholder from "../ui/PlaceHolder";
import SignatureAnimation from "../loading/SignatureAnimation";
import { OUTRO_EMPHASIS, OUTRO_LINES } from "@/lib/outro-copy";


const Paragraphs = [
  "A few notes of my life and also some unseen parts of my life , ythe things i am learning day by day by making from silly mistakes like forgetting to turn off the gas when the mil is ready so that it dont spoil to bigger misstakes ke forgetting to adding rate limiting to my web apps my backend e.t.c. ",
  "Small Experiments , curious detours , and ideas that are better once i opn my fav diary or my coding ide to give it  form that give it more capabiloty to interract with me more better way. and that solves my dissolutions of my head and makes it light",
  "It all started when i saw my elder cousin building the mod for a PC game spider man 2. and i also found it fascinating with a few lines or scripting his spiderman didnt have to face cool down periods for shooting the web where as my sis had to make his character walk through the aisle of nrw york ",
  "Tnd wehn my father bought bought our first computer for me and my sis , when i was in 9 th grade,  the first thing i did was searching  how to cript to get away the exhausting level clearing  and deafeat stupid mobs , and as i searched i found outr about C language for running system level scripts.",
  "The journey fastened when we got unlimited innternet , wi taught myslef c  buildt a some colol programmes like a terminal based  phone notebook, a terminal based scriptaker  theat my drama teacher needed  for a school drama, as i excelled in programming i moved to python  to learn about data habdling and agentic ai devolopment with tools like pytorch langhchain, langgraph , pandas , upy e.t.c ",
  "I started  building projects with learning i got  from there , biult an RAG doumet agent  who had the ability of tool calling, also an reasearch agent whoch could s[anwn multiple smolagents for better research work .",
  "Then in 2026 as i joinded hack club i understood one thing we need to surround oursel f with like minded people or our life dont get a proper path ora wat to follow and we spiral in personal judgement and thinsg start to feel exhausting, Hack club made me feel that how seaparated i was from the people like me . i sytarted joining hackclub events, Haven gamejam, Fallen, Boba bash , Campfire , CrossRoads , and in Haven game jaam our team cm first and i won an amazing RK Ludge  mechanical keyboard { Thanks Hack club for this amazing gift }, also i am currnetly actively locked in for Crossroads where they wil bring 30 teens and travel across 5 countries in eu...i am super excited to join this event",
  "Thsese event made me realize beig patr of a Codng club  is the best way to surround myslef and bring others with like minded people , But ther is not a single coding club in our hommetown , cause people hetre think coding or programming or building software or hardware is reserved only for collage  hioghschool is for  theory only , but i know there are students like who walos wann surround them selves in the environment where they get encouraged code , programmme ,  build! thats why i am going to start an coding club Saphhire foxes in Asansol , and i am planning to get help from hack clubb to make it possible , this will occur after i return from crossroads ... ",
  "For past 5 months i also have been working on Lobby , an Event management appliation where orgs get all the tools like tiket selling , emeail marketing , social media markting automation ,  check in ,  dedicated rooms for online webinars , and i am gonna host every event with this productto showcasemy prouct to my ICPs. ",
  "While building Lobby i realized focusinhg on ui ux and designs qtaht is easy to use and distinguishinly adddictive is the way to make our products successful.. tahts why i also sytarted practising my ui ux deveolopment skils with a few ful stack projects ... and getting my hands dirty in  tools like figma, paper e.t.c",
  "Next i am gonna taach mu=yself computer visiion cause i think it ould be so cool to build small projects that will help me with daily lifde activities , so iam gonna learn opencv and realted tools next. Stay tuned for more tales from me",
];

const asciiRamp = " .:-~=+*`#%$&@";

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
        scale : 0.72,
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
      6.75,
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

    const cell = 8;
    const cols = Math.max(24, Math.round(screen.clientWidth / 16));
    const rows = Math.max(32, Math.round(screen.clientHeight / 16));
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
    let textMask :  Uint8ClampedArray | null = null;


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
      if(time - lastPaint < 55 || media.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      lastPaint = time;

      sourceContext.drawImage(media, 0, 0, cols, rows);
      const pixels = sourceContext.getImageData(0, 0, cols, rows);
      const data = pixels.data;
      if(!textMask) textMask = buildTextMask();
      const radius = ditherProgress.current.value * 0.8;
      const feather = 0.035;
      context.clearRect(0, 0, canvas.width, canvas.height);
      const body = section.querySelector<HTMLElement>(".outro__text-column");
      const fontSize = parseFloat(getComputedStyle(body ?? section).fontSize) * canvas.width/screen.clientWidth;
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
          const glyph = asciiRamp[Math.floor((1 - luminance) * (asciiRamp.length - 1))];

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

          context.globalAlpha = coverage;
          if(isText) {
            context.fillStyle = "#f1e5ce";
            context.fillRect(px, py, cell, cell);
          }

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
      if(inView && !frame) frame = requestAnimationFrame(paint); 
    };

    const stopPainting = () => {
      painting = false;
      cancelAnimationFrame(frame);
      frame = 0; 
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if(inView) {
        media.play().catch(() =>  undefined);
        if(painting && !frame) frame = requestAnimationFrame(paint);
      } else {
        media.pause();
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { threshold : 0.01 });

    section.addEventListener("outro:dither-start",startPainting);
    section.addEventListener("outro:dither-stop", stopPainting);
    observer.observe(section);

    return () => {
      observer.disconnect();
      section.removeEventListener("outro:dither-start", startPainting);
      section.removeEventListener("outro:dither-stop", stopPainting);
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
                <article className="outro__text-column outro__editorial-item">
                  <div className="outro__copy-group outro__copy-group--top">
                    <p>{Paragraphs[0]}</p>
                    <p>{Paragraphs[5]}</p>
                    <Placeholder label="A place I like" className="outro__image" />
                  </div>
                  <div className="outro__copy-group outro__copy-group--middle">
                    <p>{Paragraphs[9]}</p>
                    <p className="outro__pullquote">Keep a little room for surprise.</p>
                  </div>
                  <div className="outro__copy-group outro__copy-group--bottom">
                    <p>{Paragraphs[3]}</p>
                    <p>{Paragraphs[2]}</p>
                    <p>{Paragraphs[6]}</p>
                  </div>
                </article>
                <article className="outro__text-column outro__editorial-item">
                  <div className="outro__copy-group outro__copy-group--top">
                    <p>{Paragraphs[1]}</p>
                    <p>{Paragraphs[7]}</p>
                    <p className="outro__pullquote">A detail can become a direction.</p>
                  </div>
                  <div className="outro__copy-group outro__copy-group--middle">
                    <p>{Paragraphs[4]}</p>
                    <p>{Paragraphs[8]}</p>
                    <p>{Paragraphs[10]}</p>
                  </div>
                  <div className="outro__copy-group outro__copy-group--bottom">
                    <Placeholder label="Something I’m working on" className="outro__image" />
                    <p>{Paragraphs[0]}</p>
                    <a className="outro__action" href="#work">Selected work <span aria-hidden>↗</span></a>
                  </div>
                </article>
                <article className="outro__text-column outro__editorial-item">
                  <div className="outro__copy-group outro__copy-group--top">
                    <p>{Paragraphs[3]}</p>
                    <Placeholder label="A recent inspiration" className="outro__image" />
                    <p>{Paragraphs[2]}</p>
                  </div>
                  <div className="outro__copy-group outro__copy-group--middle">
                    <p>{Paragraphs[10]}</p>
                    <p className="outro__pullquote">Notice what stays with you.</p>
                  </div>
                  <div className="outro__copy-group outro__copy-group--bottom">
                    <p>{Paragraphs[4]}</p>
                    <p>{Paragraphs[8]}</p>
                    <p className="outro__pullquote">Leave room to play.</p>
                  </div>
                </article>
                <article className="outro__text-column outro__editorial-item">
                  <div className="outro__copy-group outro__copy-group--top">
                    <p>{Paragraphs[4]}</p>
                    <p>{Paragraphs[0]}</p>
                    <p>{Paragraphs[7]}</p>
                  </div>
                  <div className="outro__copy-group outro__copy-group--middle">
                    <p>{Paragraphs[9]}</p>
                    <p>{Paragraphs[6]}</p>
                  </div>
                  <div className="outro__copy-group outro__copy-group--bottom">
                    <p>{Paragraphs[1]}</p>
                    <Placeholder label="A detail from my desk" className="outro__image" />
                    <a className="outro__action" href="#about">A little about me <span aria-hidden>↗</span></a>
                  </div>
                </article>
              </div>
            </div>
          </div>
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
            src="/temp/bideo.mp4" 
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
              <Placeholder label="Dithered loop / GIF" className="outro__media-frame" />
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
              <div className="outro__ticker" aria-hidden>
                <div className="outro__ticker-track">
                  {
                    ["Haven" , "CampFire" , "CrossRoads" , "BobaBash"].map((l , i) => (
                      <Placeholder 
                        key={`${l}-${i}`} 
                        label={l} 
                        className="outro__ticker-card" 
                      />
                    ))
                  }
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
} 
