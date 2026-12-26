import type { CSSProperties  } from "react";
import Placeholder from "@/components/ui/PlaceHolder";
import { COPY, REEL } from "@/components/hero/heroTimeline";


const u = (n : number) => `calc(var(--u) * ${n})`;

function Mark({ style } : { style : CSSProperties }) {
  return (
    <span
      data-mark
      aria-hidden
      className="absolute block opacity-0"
      style={{
        width : u(1.7),
        height : u(1.7),
        ...style,
      }}
    >
      <i className="absolute left-1/2 top-0 h-full w-px bg-paper" />
      <i className="absolute left-0 top-1/2 h-px w-full  bg-paper" />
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
          <Mark style={{ left: u(2.7) , top : u(12.1) }}/>
          <Mark style={{ right: u(2.7) , top : u(12.1) }}/>
          <Mark style={{ left: u(2.7) , bottom : u(12.1) }}/>
          <Mark style={{ right: u(2.7) , bottom : u(12.1) }}/>
          
            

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

          <h1 
            aria-label="Tridib Dey"
            className="absolute inset-x-0 font-serif font-bold  leading-none text-paper"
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
            className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 overflow-hidden opacity-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover"
            style={{
              width : 'min(22.5vw, 370px)',
              maxWidth : 370,
              aspectRatio : '5 / 6',
              transform: 'scale(0.03)'
            }}
          >
            <Placeholder label="image" className="size-full"/>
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
            <path data-reel-body fill="none" style={{ stroke: 'var(--color-ink)' }} />
            <path data-reel-holes-a fill="none" style={{ stroke: 'var(--color-alps)' }} />
            <path data-reel-holes-b fill="none" style={{ stroke: 'var(--color-alps)' }} />
          </svg> 

          { Array.from({ length : REEL.tiles } , (_, i) => (
            <div key={i} data-tile className="absolute left-0 top-0">
              <Placeholder
                label={`photo ${String(i + 1).padStart(2 , '0')}`}
                className="size-full border-paper  bg-amber-700/45 text-paper/70"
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
            background:
              'repeating-linear-gradient(0deg, rgba(0,0,0,0.1) 0 1px, transparent 1px 3px), radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.28) 100%)',
          }}
        />
    </>
  );
}
