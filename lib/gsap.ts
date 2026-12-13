"use client";


import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let reg = false;

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger,useGSAP);
}

export {gsap , ScrollTrigger , useGSAP}; 


export function regGsap() {
    if(!reg && typeof window !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        reg = true;
    }

    return { gsap , ScrollTrigger };
}