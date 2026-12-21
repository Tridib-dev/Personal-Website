"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from "@/lib/gsap";



export default function SmoothScroll() {
    useEffect(() => {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const lite = (navigator.hardwareConcurrency || 8) <= 4;
        if(calm || lite) return;

        const lenis = new Lenis({
            lerp : 0.1,
            anchors : {
                offset : -80,
            },
        });

        const onScroll = () => ScrollTrigger.update();
        lenis.on('scroll', onScroll);

        const tick = (time : number) => {
            lenis.raf(time * 1000);
        }
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return() => {
            gsap.ticker.remove(tick);
            gsap.ticker.lagSmoothing(500,33);
            lenis.off('scroll',onScroll);
            lenis.destroy();

        };
    },[]);

    return null;
}