"use client";

import { gsap , useGSAP } from "@/lib/gsap";
import { useEffect, useRef } from "react";
import Placeholder from "../ui/PlaceHolder";
import { prefersReducedMotion } from "@/lib/motion";
import Image from "next/image";



type Item = {
    id : string;
    label : string;
    image?: string;
    x : number;
    y : number;
    w : number;
    r : number;
    z : number;
    depth : number;
    ar : string;
    kind?: 'bubble'; 
};

const ITEMS: Item[] = [
  {
    id: "me",
    label: "Portrait of me",
    image: "/assets/me.png",
    x: 32, y: 0, w : 35, r: 0, z: 30,
    depth: 0.6, ar: "aspect-[4/5]",
  },
  {
    id: "bubble",
    label: "",
    x: 45, y: 20, w: 30, r: 0, z: 40,
    depth: 1, ar: "", kind: "bubble",
  },
  {
    id: "bird",
    label: "Bird",
    image: "/assets/birds/b2.webp",
    x: 25, y: 12, w: 9, r: -10, z: 25,
    depth: 1.6, ar: "aspect-square",
  },
  {
    id: "stamp",
    label: "Stamp",
    image: "/skills/stamp-3.jpg",
    x: 60, y: 35, w: 8, r: 6, z: 15,
    depth: 0.8, ar: "aspect-[3/4]",
  },
  {
    id: "camera",
    label: "Camera",
    image: "/assets/camera.webp",
    x: 22, y: 47, w: 25, r: 45, z: 28,
    depth: 1.5, ar: "aspect-square",
  },
  {
    id: "guitar",
    label: "Guitar",
    image: "/assets/guitar.webp",
    x: 65, y: 26, w: 20, r: 35, z: 60,
    depth: 1.3, ar: "aspect-[3/4]",
  },
];



export default function BlogHero() {
    const root = useRef<HTMLElement>(null);

    const phrase = "Just another thought ^_^";
    const typedOutput = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const output = typedOutput.current;
        if (!output) return;

        if (prefersReducedMotion()) {
            output.textContent = phrase;
            return;
        }

        let index = 0;
        let timeout: ReturnType<typeof setTimeout>;

        const typeNext = () => {
            if (index >= phrase.length) return;

            output.textContent = phrase.slice(0, index + 1);
            index += 1;
            timeout = setTimeout(typeNext, 45 + Math.random() * 75);
        };

        timeout = setTimeout(typeNext, 1000);
        return () => clearTimeout(timeout);
    }, []);

    const movers = useRef<{ 
        x: (v: number) => unknown; 
        y : (v: number) => unknown; 
        depth : number 
    }[]>([]);

    useGSAP(
        () => {
            if (prefersReducedMotion()) return;

            gsap.from(
                '[data-pop]',
                {
                    opacity: 0,
                    scale : 0.85,
                    y : 24,
                    duration : 0.8,
                    ease : 'power3.out',
                    stagger : 0.09,
                }
            );
        },
        { scope : root }, 
    );



    return (
        <section ref={root} className="relative overflow-hidden pt-24 pb-4">
            <div className="grid-editorial items-center gap-y-5 pt-4">
                <div className="blog-intro-enter col-span-full md:col-span-3 lg:col-span-4">
                    <p className="font-serif text-h3 leading-none">The</p>
                    <h1 className="font-pixel-square text-h1 leading-[0.8]">Blog</h1>
                    <p className="mt-6 max-w-[20ch] pt-2 font-serif text-lead italic">
                        My thoughts and opinions around stuffs
                    </p>
                </div>

                <div className="relative hidden md:col-span-5 md:block md:aspect-[4/3] lg:col-span-8 lg:aspect-[16/5]">
                    {ITEMS.map((it) => (
                        <div
                            key={it.id}
                            data-pop
                            className="absolute"
                            style={{
                                left: `${it.x}%`,
                                top: `${it.y}%`,
                                width: `${it.w}%`,
                                zIndex: it.z,
                                rotate: `${it.r}deg`,
                            }}
                        >
                            <div data-depth={it.depth}>
                                {it.kind === 'bubble' ? (
                                    <div className="relative w-max rounded-md bg-ink px-4 py-2 font-mono text-small text-paper">
                                        {"$"} <span ref={typedOutput} />
                                        <span aria-hidden className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-emerald-400" />
                                        <span aria-hidden className="absolute -bottom-1.5 left-6 h-3 w-3 rotate-45 bg-ink " />
                                    </div>
                                ): it.image ? (
                                    <div className={`relative w-full overflow-hidden ${it.ar}`}>
                                        <Image
                                            src={it.image}
                                            alt={it.label}
                                            fill
                                            sizes="(max-width: 768px) 30vw, 18vw"
                                            className="object-contain"
                                        />
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
    
}
