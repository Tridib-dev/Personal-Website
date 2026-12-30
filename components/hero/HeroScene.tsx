import type { CSSProperties  } from "react";
import { COPY, REEL } from "@/components/hero/heroTimeline";
import Image from "next/image";


const REEL_IMAGES = [
  "/illustrations/1.webp",
  "/illustrations/2.webp",
  "/illustrations/4.webp",
  "/skills/bg.jpg",
  "/skills/stamp-1.jpg",
  "/skills/stamp-2.jpg",
  "/skills/stamp-4.jpg",
  "/skills/nope.webp",
  "/skills/nope-1.webp",
];

const u = (n : number) => `calc(var(--u) * ${n})`;

type ViewfinderCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const roundSvg = (value: number) => Number(value.toFixed(3));

function Mark({ style, corner } : { style : CSSProperties; corner: ViewfinderCorner }) {
  const horizontal = corner.endsWith("left") ? "left-0" : "right-0";
  const vertical = corner.startsWith("top") ? "top-0" : "bottom-0";

  return (
    <span
      data-mark
      aria-hidden
      className="absolute block opacity-0"
      style={{
        width : u(2.2),
        height : u(2.2),
        ...style,
      }}
    >
      <i className={`absolute ${horizontal} ${vertical} h-px w-full bg-paper`} />
      <i className={`absolute ${horizontal} ${vertical} h-full w-px bg-paper`} />
    </span>
  );
}


export default function HeroScene () {
  return (
    <>
      <div
        data-welcome
        aria-hidden
        className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center"
        style={{
          gap: u(1.6),
        }}
      >
        <p 
          className="font-mono font-medium tracking-widest text-paper " 
          style={{ fontSize : u(2)}}>
            Welcome Folks
          </p>
          <p 
            className="whitespace-nowrap font-serif leading-[1.05] "
            style={{
              fontSize : u(4.5) 
            }}
          >
            Wanna Jump into my story
          </p>
          <p 
            className="whitespace-nowrap font-serif leading-[1.05] "
            style={{
              fontSize : u(4.5) 
            }}
          >
            ^_^
          </p>
        </div>

        {/* 16 : 9 compoostions */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" 
          style={{
            width : u(100),
            height : u(56.25),
          }}
        >
          <Mark corner="top-left" style={{ left: u(0.8) , top : u(6.5) }}/>
          <Mark corner="top-right" style={{ right: u(0.8) , top : u(6.5) }}/>
          <Mark corner="bottom-left" style={{ left: u(0.8) , bottom : u(6.5) }}/>
          <Mark corner="bottom-right" style={{ right: u(0.8) , bottom : u(6.5) }}/>
          
            

          {/* pixelated font */}
          <p
            data-typed
            aria-hidden
            className="absolute whitespace-pre font-pixel-square leading-none text-paper"
            style={{
              left: u(6.3),
              top: u(15.2),
              fontSize: u(2.2),
            }}
          />

          <span className="sr-only">{COPY.typed}</span>

          <svg
            data-tick-ring
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="pointer-events-none absolute left-1/2 top-[44%] z-0 -translate-x-1/2 -translate-y-1/2 opacity-0"
            style={{ width: u(44), height: u(44) }}
          >
            {Array.from({ length: 60 }, (_, i) => {
              const angle = ((i * 6 - 90) * Math.PI) / 180;
              const major = i % 5 === 0;
              const innerRadius = major ? 42 : 45;
              const outerRadius = 48;

              return (
                <line
                  key={i}
                  x1={roundSvg(50 + Math.cos(angle) * innerRadius)}
                  y1={roundSvg(50 + Math.sin(angle) * innerRadius)}
                  x2={roundSvg(50 + Math.cos(angle) * outerRadius)}
                  y2={roundSvg(50 + Math.sin(angle) * outerRadius)}
                  stroke="rgba(245, 242, 234, 0.22)"
                  strokeWidth={major ? 0.55 : 0.35}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>

          <h1 
            aria-label="Tridib Dey"
            className="absolute z-10 inset-x-0 font-serif font-medium  leading-none text-paper"
            style={{
              top : u(19.5),
              height : u(13),
              fontSize: u(11),
            }}
          >
            <span data-word-l aria-hidden className="absolute right-1/2 top-0 block">
              <span data-rise-l className="block opacity-0">
                Tridib
              </span>
            </span>
            <span data-word-r aria-hidden className="absolute left-1/2 top-0 block">
              <span data-rise-r className="block opacity-0">
                Dey
              </span>
            </span>
          </h1>

          {/* the image fornow placeholder */}
          <div 
            data-portrait
            className="absolute z-20 left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 overflow-hidden opacity-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover"
            style={{
              width : 'min(22.5vw, 370px)',
              maxWidth : 370,
              aspectRatio : '5 / 6',
              transform: 'scale(0.03)'
            }}
          >
            <Image
              src="/assets/image_20261230_192323.png"
              alt="Tridib Dey"
              fill
              priority
              sizes="(min-width: 1024px) 34vw, 0px"
              className="object-contain object-bottom"
            />
          </div>

          {/* the lft p */}
          <div 
            data-side
            className="absolute z-40 opacity-0 "
            style={{
              left : u(14.5),
              top: u(32.5),
              width : u(14), 
            }}
          >
            <p className="font-mono leading-[1.38] text-paper" style={{ marginTop : u(3.4), fontSize : u(0.92) }}>
              {COPY.left}
            </p>
          </div>
        </div>

        {/* the film reel */}
        <div 
          data-reel
          aria-hidden
          className="absolute inset-x-0 bottom-0 z-10"
        >
          <svg data-reel-svg className="absolute left-0 top-0 overflow-visible">
            <path
              data-reel-body
              fill="none"
              style={{ stroke: "rgba(91, 54, 28, 0.78)" }}
            />
            <path data-reel-holes-a fill="none" style={{ stroke: 'var(--color-alps)' }} />
            <path data-reel-holes-b fill="none" style={{ stroke: 'var(--color-alps)' }} />
          </svg> 

          {Array.from({ length: REEL.tiles }, (_, i) => (
            <div
              key={i}
              data-tile
              className="absolute left-0 top-0 overflow-hidden "
            >
              <Image
                src={REEL_IMAGES[i % REEL_IMAGES.length]}
                alt=""
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* computer scan lines */}
        <div
          data-crt
          aria-hidden
          className="pointer-events-none absolute inset-0 z-30 "
          style={{
            background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.1) 0 1px, transparent 1px 3px)',
          }}
        />
    </>
  );
}
