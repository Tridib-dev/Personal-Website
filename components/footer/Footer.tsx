"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SignatureAnimation from "../loading/SignatureAnimation";
import { SOCIALS } from "../contact/ContactSection";
import { regGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";


const C = 24;
const R = 4;  
const P = [0.95, 0.6, 0.32, 0.12]
const TONES = ['bg-[#8EA9C7]/60', 'bg-[#8EA9C7]/35', 'bg-sun/50'];


function seeded(seed: number) {
    
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;

    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = seeded(7);

const CELLS = Array.from({ length: R * C }, (_, i) => {
    const r = Math.floor(i / C);
    const c = i % C;

    const k = R - 1 - r; // 0 = bottom row
    const filled = (r + c) % 2 === 0 && rand() < P[k];
    
    const tone = TONES[Math.floor(rand() * TONES.length)];
    const d = k * 0.18 + rand() * 0.5; // entrance delay
    
    return { key: i, r, c, filled, tone, d };
});




export default function Footer() {
    const root = useRef<HTMLElement>(null);
    const [seen , setSeen] = useState(false);


    useEffect(() => {
        if(prefersReducedMotion()) return;
        const { gsap } = regGsap();

        const ctx = gsap.context(() => {
            const dist = (el : HTMLElement) => 
                Math.hypot(
                    Number(el.dataset.c) - (C-1) / 2,
                    (R - 1 - Number(el.dataset.r)) * 2,
                );
            const cells = gsap.utils.toArray<HTMLElement>('[data-cell]').sort((a,b) => dist(a) - dist(b));

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger : root.current,
                    start : 'top 75%',
                    once : true,
                    onEnter : () => setSeen(true),
                }, 
            });

            tl.fromTo(
                cells,
                {
                    scale : 0,
                    opacity : 0,
                    transformOrigin : '50% 100%',
                },
                {
                    scale : 1,
                    opacity : 1,
                    duration : 0.6,
                    ease : 'power2.out',
                    stagger : 0.03, 
                },
            ).fromTo(
                '[data-fade]',
                { y: 16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1 },
                0.2,
            ).fromTo(
                '[data-hang]',
                { 
                    y: -40, 
                    rotate: -3, 
                    opacity: 0, 
                    transformOrigin: '50% 0%' 
                },
                { 
                    y: 0, 
                    rotate: 0, 
                    opacity: 1, 
                    duration: 1.1, 
                    ease: 'power3.out' 
                },
                0.5,
            );
        }, root);

        return () => ctx.revert();
    },[]);

    return (
    <footer ref={root} className="relative overflow-hidden bg-tundra text-ink">
        <div aria-hidden className="light-beams pointer-events-none absolute inset-0" />


        <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 grid"
            style={{ gridTemplateColumns: `repeat(${C}, 1fr)` }}
        >
            {CELLS.map(({ key, r, c, filled }) => (
                <div
                    key={key}
                    data-cell={filled ? '' : undefined}
                    data-r={r}
                    data-c={c}
                    className={`aspect-square ${filled ? 'bg-summit/25' : ''}`}
                />
            ))}
        </div>

        <div className="grid-editorial relative z-10 items-start gap-y-10 pt-12 lg:gap-y-0">
            <div className="col-span-full lg:col-span-5">
                <div data-fade className="w-52.5 [--signature-color:#20201D]">
                    <SignatureAnimation autoplay={seen} showReplay={false} />
                </div>
                <h2 data-fade className="mt-4 font-serif text-h3">Stay in touch.</h2>
                <p data-fade className="mt-1 font-serif italic text-stone">
                    Projects, questions, or just hello.
                </p>
                <ul data-fade className="mt-5 flex gap-5">
                    {SOCIALS.map(({ name, href, Icon }) => (
                        <li key={name}>
                            <a
                                href={href}
                                aria-label={name}
                                target={href.startsWith('mailto:') ? undefined : '_blank'}
                                rel="noopener noreferrer"
                                className="text-ink transition-colors duration-300 hover:text-moss"
                            >
                                <Icon aria-hidden className="h-5 w-5" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

      
            <div
                data-fade
                className="col-span-full lg:col-span-3 lg:col-start-6 lg:flex lg:flex-col lg:justify-center lg:self-stretch lg:border-l lg:border-ink/40 lg:pl-8"
            >
                <p className="label">Contact</p>
                <a
                    href="mailto:tridib.deylabs@gmail.com"
                    className="mt-2 block break-all font-serif text-lead underline-offset-4 hover:underline"
                >
                    tridib.deylabs@gmail.com
                </a>
            </div>

      
            <div data-hang className="col-span-full w-[70%] justify-self-center lg:col-span-3 lg:col-start-10 lg:w-auto">
                <div className="shadow-[0_26px_36px_-20px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out hover:-translate-y-2 hover:scale-[1.03]">
                    <Image
                        src="/illustrations/cat-painting.webp"
                        alt="Oil painting of a cat resting on a red cushion"
                        width={700}
                        height={560}
                        sizes="(min-width: 1024px) 260px, 70vw"
                        className="block h-auto w-full"
                    />
                </div>
                <div className="mx-auto mt-4 w-[85%] border border-ink/20 bg-sun px-3 py-2 text-center shadow-[0_6px_14px_-8px_rgba(0,0,0,0.5)]">
                    <p className="font-serif text-small italic">Ideas, in their purest form.</p>
                </div>
            </div>

     
            <div className="col-span-full mt-10 flex items-center justify-between pb-5 text-small">
                <p>© {new Date().getFullYear()} Tridib Dey</p>
            </div>
        </div>
    </footer>
  );
}