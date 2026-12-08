"use client";

import { regGsap } from "@/lib/gsap";
import Placeholder from "../ui/PlaceHolder";
import { useEffect , useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";


const BLOCKS = [
    {
        id : "01",
        title : "Love",
        body : "I love meaningful projects and that helps people aand stand out with its creaative design",
        place:"lg:col-start-9 lg:col-span-4 lg:row-start-1",
    },

    {
        id : "02",
        title : "Experience",
        body : "I am a builder , designer and lifelong learner and also exploring the intersection of code , designs , art",
        place:"lg:col-start-1 lg:col-span-4 lg:row-start-2",
    },

    {
        id : "03",
        title : "Approach",
        body : "I belive in thoughtful designing , building with a string reason and experienting with ideas that kicks in like PreWorkout and overall keeping things simple to use  ",
        place:"lg:col-start-9 lg:col-span-4 lg:row-start-3",
    },

    {
        id : "04",
        title : "Exploration",
        body : "Currently learning Frontend devolopment and going deep inside ML and computer vision and deep learning",
        place:"lg:col-start-1 lg:col-span-4 lg:row-start-4 lg:self-end",
    },
]

export default function AboutSection() {
    const root = useRef<HTMLElement>(null);
    
    useEffect(() => {
        if(prefersReducedMotion())  return;
        const { gsap } = regGsap();
        const reveal = root.current?.querySelector<HTMLElement>("[data-reveal]");
        
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '[data-bg]',
                { yPercent : -8 },
                {
                    yPercent : 8,
                    ease : 'none',
                    scrollTrigger :  {
                        trigger : root.current,
                        start : 'top bottom',
                        end : 'bottom top',
                        scrub : true,
                    },
                },
            );

            if (reveal) {
                gsap.fromTo(
                    reveal,
                    { clipPath : 'inset(0 0 100% 0)' },
                    {
                        clipPath : "inset(0 0 0% 0)",
                        duration : 1.2,
                        ease : "power2.out",
                        scrollTrigger : {
                            trigger : reveal,
                            start : "top 80%",
                            once : true,
                        },
                    },
                );
            }
        },root);

        return () => ctx.revert();
    },[]);

    return (
        <section
            id="about"
            ref={root}
            className="relative overflow-hidden bg-tundra py-section"
        >
            <div className="absolute inset-y-[-10%] inset-x-0" aria-hidden data-bg>
                <Placeholder label="Landscape Painting" className="h-full w-full" />
            </div>

            <div className="grid-editorial relative">
                <div className="col-span-full bg-paper px-6 py-10 lg:px-12 lg:py-14">
                    <div className="grid grid-cols-4 gap-x-6 gap-y-10 md:grid-cols-8 lg:grid-cols-12 lg:grid-rows-4 lg:gap-y-0 lg:min-h-160">

                        <h2 className="col-span-full font-serif text-h2 text-moss lg:col-start-1 lg:col-span-7 lg:row-start-1">
                            About Me
                        </h2>
                        
                        
                        <div data-reveal className="col-span-4 md:col-span-4 md:col-start-3 lg:col-span-4 lg:col-start-5 lg:row-span-3 lg:row-start-2">
                            <Placeholder label="Portrait b/w" className="aspect-3/4 w-full lg:h-full lg:aspect-auto" />
                        </div>

                        {BLOCKS.map((b) => (
                            <div key={b.id} className={`col-span-full border-t pt-3 md:col-span-4 ${b.place}`}>
                                <p className="font-mono text-small text-stone">{b.id}</p>
                                <h3 className="mt-2 text-small font-semibold text-moss">{b.title}</h3>
                                <p className="mt-2 max-w-[34ch] text-small text-ink" >{b.body}</p>    
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
