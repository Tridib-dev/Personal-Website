"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { PostMeta } from "@/lib/posts"; 
import { prefersReducedMotion } from "@/lib/motion";
import { ArrowLeft, ArrowRight, ArrowUpRightIcon } from "lucide-react";
import BlogFooter from "./BlogFooter";
import { button } from "framer-motion/client";


function fmt(iso: string) {
    const d = new Date(iso);

    return Number.isNaN(d.getTime())
        ? iso
        : new Intl.DateTimeFormat('en-GB', { day : 'numeric' , month : 'short' , year : 'numeric' }).format(d);

}


export default function FeatureCarousel({ posts }: {posts : PostMeta[] }) {
    const list = useRef<HTMLUListElement>(null);
    const [active , setActive] = useState(0);

    useEffect(() => {
        const root = list.current;
        if(!root) return;
        const cards = Array.from(root.children) as HTMLElement[];

        const io = new IntersectionObserver(
            (e) => {
                e.forEach((p) => {
                    if(p.isIntersecting) setActive(cards.indexOf(p.target as HTMLElement ));
                });
            },
            { root , rootMargin : '0px -45% 0px -45%' },
        );

        cards.forEach((c) =>  io.observe(c));

        return () => io.disconnect(); 
    },[posts.length]);

    const go = (i : number) => {
        const target = Math.max(0 , Math.min(posts.length - 1 , i));
        const el = list.current?.children[target] as HTMLElement | undefined;

        el?.scrollIntoView({
            behavior : prefersReducedMotion() ? 'auto' : "smooth",
            inline : 'center',
            block : 'nearest',
        });
    };


    return (
        <div className="relative flex flex-1 flex-col">
            <div className="relative" role='region' aria-roledescription="carousel" aria-label="Featured posts">
                <ul 
                    ref={list}
                    className=" blog-rail-enter flex snap-x snap-mandatory items-center overflow-x-auto gap-3 overscroll-x-contain px-[calc(50%-min(45vw,250px))] translate-y-15 py-10 scrollbar-none [&::-webkit-scrollbar]:hidden"
                >
                    {posts.map((p,i) => (
                        <li 
                            key={p.slug}
                            data-active={ i === active }
                            className="group w-[min(85vw,500px)] shrink-0 snap-center transition duration-500 ease-out data-[active=true]:-translate-y-5 data-[active=false]:scale-95 data-[active=false]:grayscale"
                        >
                            <Link
                                href={`/blog/${p.slug}`}
                                aria-current={i === active ? 'true' : undefined}
                                onClick={(e) => {
                                    if(i !== active) {
                                        e.preventDefault();
                                        go(i);
                                    }
                                }}
                                className="relative block aspect-4/3 overflow-hidden bg-summit text-paper shadow-[0_2px_3px_rgba(0,0,0,0.25),0_24px_36px_-18px_rgba(0,0,0,0.55)]"
                            >
                                {p.cover && (
                                    <Image 
                                        src={p.cover}
                                        alt=''
                                        fill
                                        sizes="(min-width: 640px) 440px, 82vw"
                                        className="object-cover"
                                    />
                                )}

                                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/25 to-ink/10" />
                                
                                <div className="absolute inset-0 flex flex-col  justify-between p-6">
                                    <p className="font-typed text-small uppercase tracking-[0.18em]"/>
                                    <div>
                                        <h3 className="font-serif text-2xl leading-tight sm:text-3xl">{p.title}</h3>
                                        <p className="max-h-0 max-w-[34ch] overflow-hidden text-small text-paper/80 opacity-0 transition-all duration-300 group-data-[active=true]:mt-2 group-data-[active=true]:max-h-20 group-data-[active=true]:opacity-100">
                                            {p.description}
                                        </p>
                                        <p className="mt-3 font-typed text-small">
                                            {fmt(p.date)} - {p.readingMinutes} min read
                                        </p>

                                    </div>
                                </div>

                                <span
                                    aria-hidden
                                    className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-alps text-paper opacity-0 transition-opacity duration-500 group-data-[active=true]:opacity-100"
                                >
                                    <ArrowUpRightIcon  size={25}/>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <BlogFooter
                    navigation={
                        <nav 
                            aria-label="Featured Post nav"
                            className="flex-items-center gap-3"
                        >
                            <button
                                type="button"
                                aria-label="prev"
                                disabled={active === 0}
                                onClick={() => go(active - 1)}
                                className="grid h-8 w-8  place-items-center text-paper/60 transition hover:text-paper disabled:opacity-30 "
                            >
                                <ArrowLeft size={20} />
                            </button>

                            <div className="flex items-center gap-2">
                                {posts.map((p , i) => (
                                    <button
                                        key={p.slug}
                                        type="button"
                                        aria-label={`Go to post ${i + 1}`}
                                        aria-current={i === active ? "true" : undefined }
                                        onClick={() => go(i)}
                                        className="h-2.5 w-2.5 rounded-full bg-paper/30 transition-all duration-300 aria-[current=true]:w-7 aria-[current=true]:bg-paper"
                                    />
                                ))}
                            </div>

                            <button
                                type="button"
                                aria-label="nxt"
                                disabled={posts.length === 0 || active === posts.length - 1 }
                                onClick={() => go(active + 1)}
                                className="grid h-8 w-8  place-items-center text-paper/60 transition hover:text-paper disabled:opacity-30 "
                            >
                                <ArrowRight size={20} />
                            </button>
                        </nav>
                    }
                />
            </div>

        </div>
        
    );
}
