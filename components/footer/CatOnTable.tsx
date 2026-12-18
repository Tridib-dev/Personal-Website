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
};


const CAT = {
    side : 32,
    lift : 48,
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
                    right : `${CAT.side}%`,
                    bottom : `${CAT.lift}%`,
                    filter : 'brightness(0) invert(1)',
                }}
            >
                {near && (
                    <Lottie
                        src="/illustrations/cat.lottie"
                        loop
                        autoplay={false}
                        dotLottieRefCallback={(p) => {
                            player.current = p;
                            if (!still.current) p?.play();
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
