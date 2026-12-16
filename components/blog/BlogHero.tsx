"use client";

import { gsap , useGSAP } from "@/lib/gsap";
import Link from "next/link";
import { useRef } from "react";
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
    { id: 'computer', label: 'Retro computer', x: 1, y: 36, w: 24, r: -3, z: 20, depth: 1.1, ar: 'aspect-[4/3]' },
    { id: 'bird', label: 'Bird', x: 12, y: 4, w: 8, r: -10, z: 15, depth: 1.6, ar: 'aspect-square' },
    { id: 'print-1', label: 'Portrait print', x: 22, y: 16, w: 10, r: -8, z: 10, depth: 0.8, ar: 'aspect-[3/4]' },
    { id: 'print-2', label: 'Portrait print', x: 70, y: 22, w: 9, r: 6, z: 10, depth: 0.8, ar: 'aspect-[3/4]' },
    { id: 'camera', label: 'Camera', x: 66, y: 54, w: 14, r: -6, z: 28, depth: 1.5, ar: 'aspect-square' },
    { id: 'guitar', label: 'Guitar', x: 80, y: 28, w: 18, r: 8, z: 25, depth: 1.3, ar: 'aspect-[3/4]' },
];



export default function BlogHero() {
    const root = useRef<HTMLElement>(null);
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

    const onMove = (e : React.PointerEvent<HTMLDivElement>) => {
        if(!movers.current.length) return;
        const r = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((e.clientY - r.top) / e.height - 0.5) * 2;

        movers.current.forEach((m) => {
            m.x(-nx * m.depth * 12);
            m.y(-ny * m.depth * 12);
        });
    };

    return (
        <section ref={root} className="relative overflow-hidden pb-10">
            <div className="grid-editorial items-center gap-y-10 pt-6">
                <div className="col-span-full flex items-center justify-between">
                    <Link href="/" className="font-serif text-xl">
                        Tridib Dey
                    </Link>
                    <Link href="/" className="font-typed text-small uppercase tracking-[0.18em] hover:text-moss">
                        ← Home
                    </Link>
                </div>

                <div className="col-span-full lg:col-span-4 lg:pt-10">
                    <p className="font-serif text-h3 leading-none">The</p>
                    <h1 className="font-serif text-h1 leading-[0.8]">Blog</h1>
                    <p className="mt-6 max-w-[20ch] font-serif text-lead italic">
                        My thoughts and opinions around stuff
                    </p>

                    <div aria-hidden className="mt-4 flex items-center gap-3">
                        <span className="h-2.5 w-2.5 bg-alps" />
                        <span className="h-px w-28 bg-ink/40" />
                    </div>

                </div>

                <div onPointerMove={onMove} className="relative col-span-full aspect-[16/10] lg:col-span-8">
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
                                        &gt; just another thought
                                        <span aria-hidden className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-alps" />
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