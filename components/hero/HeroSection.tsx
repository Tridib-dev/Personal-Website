"use client";

import { regGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { useEffect , useRef } from "react";
import Placeholder from "../ui/PlaceHolder";



export default function HeroSection (){
    const root =useRef<HTMLElement>(null);

    useEffect(() => {
        if(prefersReducedMotion()) return;
        const { gsap } = regGsap();

        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
                const speed = parseFloat(el.dataset.speed ?? '0');

                gsap.to(el , {
                    y : speed * window.innerHeight,
                    ease : 'none',
                    scrollTrigger : {
                        trigger : root.current,
                        start : 'top top',
                        end : 'bottom top',
                        scrub : true,
                        invalidateOnRefresh : true,
                    },
                });
            });
        },root);

        return () => ctx.revert();
    },[]);


    return (
        <section 
            ref={root} 
            id="home" 
            className="relative min-h-screen overflow-hidden bg-transparent"
        >
            <div 
                data-speed="0.25"
                className="absolute top-[-20%] right-0 h-[130%] w-[58%] bg-summit"
                style={{ clipPath : 'polygon(22% 0, 100% 0, 100% 100%, 0 100%)' }} 
            />


            <div
                data-speed="0.15"
                className="absolute bottom-0 left-0 hidden h-[48%] w-[34%] lg:block"
            >
                <Placeholder label="Architectural painting" className="h-full w-full" />
            </div>

            <div 
                data-speed="0.05"
                className="absolute inset-x-0 top-[12%] mx-auto hidden h-[50%] w-[40%] lg:block"    
            >
                <Placeholder label="Brush Strokes [ red / yellow / sage green ]" className="h-full w-full" />
            </div>

            <div
                data-speed="0.06" 
                className="absolute inset-x-0 bottom-0 mx-auto hidden h-[78%]  w-[min(34vw,480px)] lg:block" 
            >
                <Placeholder label="Portrait ( transparent png )" className="h-full w-full bg-tundra/70" />
            </div>


            <div className="grid-editorial relative z-20  min-h-screen grid-rows-[1fr_auto]  gap-y-8 pt-28 pb-10">
                <div className="col-span-full self-start lg:col-span-3 lg:mt-[10vh] whitespace-nowrapn">
                    <h2 className="font-serif text-h2">FRONT&#8209;END</h2>
                    <pre className="mt-6 font-mono text-small text-stone">
                        {`
                        import React from "react";
                        
                        const create = () => {
                            return <HakunaMatata />;
                        };`}

                    </pre>

                    <p className="label mt-6"> 
                        React | NextJS | TypeScript 
                        <br />
                        HTML | CSS | SQL
                    </p>
                </div>
                <div className="col-span-full self-start text-tundra lg:col-span-3 lg:col-start-10 lg:mt-[10vh]">
                    <h2 className="font-serif text-h2">MACHINE LEARNING</h2>
                    <pre className="mt-6 font-mono text-small text-tundra/80">
                        {
                            `
                            import torch
                            
                            model = train(data)
                            prediction = model(x)`
                        }
                    </pre>    
                    <p className="label mt-6 !text-tundra/70">
                        numpy | Pytorch | LangChain | Langgraph 
                        <br />
                        ML | Deep learning
                    </p>    
                </div>

                <div className="col-span-full self-end text-center lg:col-span-6 lg:col-start-4">
                    <p className="font-serif text-h3">
                        HI , I&apos;m <em className="text-moss">Tridib Dey.</em>
                    </p>

                    <p className="mx-auto mt-3 max-w-[48ch] text-body" >
                        Just a curious seeker who lover building stuffs and optimize their design for better use
                    </p>
                </div>
            </div>
        </section>
    );
}