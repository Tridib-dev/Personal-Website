"use client";

import { gsap , useGSAP } from "@/lib/gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Placeholder from "../ui/PlaceHolder";
import { prefersReducedMotion } from "@/lib/motion";




type Item = {
    id : string;
    label : string;
    x : number;
    y : number;
    w : number;
    r : number;
    z : number;
    depth : number;
    ar : string;
    kind?: 'bubble'; 
};


const ITEMS : Item[] = [
    { id: 'me', label: 'Me: transparent PNG, awkward pose', x: 31, y: 2, w: 36, r: 0, z: 30, depth: 0.6, ar: 'aspect-[4/5]' },
    { id: 'bubble', label: '', x: 62, y: 0, w: 30, r: 0, z: 40, depth: 1, ar: '', kind: 'bubble' },
    { id: 'computer', label: 'Retro computer', x: 1, y: 26, w: 24, r: -3, z: 20, depth: 1.1, ar: 'aspect-[4/3]' },
    { id: 'bird', label: 'Bird', x: 12, y: 3, w: 8, r: -10, z: 15, depth: 1.6, ar: 'aspect-square' },
    { id: 'print-1', label: 'Portrait print', x: 22, y: 11, w: 10, r: -8, z: 10, depth: 0.8, ar: 'aspect-[3/4]' },
    { id: 'print-2', label: 'Portrait print', x: 70, y: 16, w: 9, r: 6, z: 10, depth: 0.8, ar: 'aspect-[3/4]' },
    { id: 'camera', label: 'Camera', x: 66, y: 39, w: 14, r: -6, z: 28, depth: 1.5, ar: 'aspect-square' },
    { id: 'guitar', label: 'Guitar', x: 80, y: 20, w: 18, r: 8, z: 25, depth: 1.3, ar: 'aspect-[3/4]' },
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

            if(window.matchMedia('(pointer : fine)').matches){
                movers.current = gsap.utils.toArray<HTMLElement>('[data-depth]').map((el) => ({
                    x : gsap.quickTo(el , 'x' , { duration : 0.9 , ease : 'power3.out'}),
                    y : gsap.quickTo(el , 'y' , { duration : 0.9 , ease : 'power3.out'}),
                    depth : Number(el.dataset.depth),
                }));
            }
        },
        { scope : root }, 
    );



    return (
        <section ref={root} className="relative overflow-hidden pt-24 pb-4">
            <div className="grid-editorial items-center gap-y-5 pt-4">
                <div className="col-span-full lg:col-span-4">
                    <p className="font-serif text-h3 leading-none">The</p>
                    <h1 className="font-pixel-square text-h1 leading-[0.8]">Blog</h1>
                    <p className="mt-6 max-w-[20ch] pt-2 font-serif text-lead italic">
                        My thoughts and opinions around stuffs
                    </p>
                </div>

                <div className="relative col-span-full aspect-16/5 lg:col-span-8">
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
                                ):(
                                    <Placeholder label={it.label} className={`w-full ${it.ar}`} />
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
    
}
