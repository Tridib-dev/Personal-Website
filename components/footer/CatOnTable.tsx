"use client";

import { prefersReducedMotion } from "@/lib/motion";
import dynamic from "next/dynamic";
import React, { useEffect, useRef, useState } from "react";


const Lottie = dynamic(
    () => import('@lottiefiles/dotlottie-react').then((m) => m.DotLottieReact),
    { ssr : false },
);

type Player = {
    play : () => void;
    pause : () => void;
    isLoaded : boolean;
    setSpeed : (speed : number) => void;
    addEventListener : (type : 'load', listener : () => void) => void;
};


const CAT = {
    side : 0,
    lift : 59,
    size : 1.00,
    speed : 0.45,
};

export default function CatOnTable({
    children,
    className='',
} : {
    children : React.ReactNode;
    className ?: string;
}) {
    const box = useRef<HTMLDivElement>(null);
    const player = useRef<Player | null>(null);
    const still = useRef(false);
    const [near , setNear] = useState(false);

    useEffect(() => {
        still.current = prefersReducedMotion();
        const el = box.current;
        
        if(!el) return;

        const io = new IntersectionObserver(
            ([entry]) => {
                if(entry.isIntersecting) {
                    setNear(true);
                    if(!still.current) player.current?.play();
                } else {
                    player.current?.pause();
                }
            },
            { rootMargin : '200px' },
        );

        io.observe(el);

        return () => io.disconnect();
    } , []);

    return (
        <div ref={box} className={`relative ${className}`}>
            <div 
                aria-hidden
                className="absolute aspect-square"
                style={{
                    left : `${CAT.side}%`,
                    width : `${CAT.size * 100}%`,
                    bottom : `${CAT.lift}%`,
                    transform : 'translateX(-50%) brightness(0) invert(1)',
                }}
            >
                {near && (
                    <Lottie
                        src="/illustrations/cat.lottie"
                        loop
                        autoplay={false}
                        dotLottieRefCallback={(p) => {
                            player.current = p;
                            if (p && !still.current) {
                                p.setSpeed(CAT.speed);
                                const playWhenReady = () => {
                                    if (box.current && box.current.getBoundingClientRect().top < window.innerHeight + 200) p.play();
                                };
                                if (p.isLoaded) playWhenReady();
                                else p.addEventListener('load', playWhenReady);
                            }
                        }}
                        style={{
                            width : '100%',
                            height : '100%',
                        }}
                    />
                )}
            </div>
            {children}
        </div>
    );
}
