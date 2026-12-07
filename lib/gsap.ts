"use client";


import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


let reg = false;

export function regGsap() {
    if(!reg && typeof window !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        reg = true;
    }

    return { gsap , ScrollTrigger };
}