"use client";


import Image from "next/image";
import Link from "next/link";
import { useRef ,  useState } from "react";
import SignatureAnimation from "../loading/SignatureAnimation";
import PixelDissolve from "../PixelDissolve";
import { SOCIALS } from "../contact/ContactSection";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";


const NAV = [
    {
        title : "Site",
        links : [
            { label: 'Work', href: '/#work' },
            { label: 'Skills', href: '/#skills' },
            { label: 'About', href: '/#about' },
            { label: 'Blog', href: '/blog' },
        ],
    },
    {
        title : "ElseWhere",
        links : SOCIALS.filter((s) => !s.href.startsWith('mailto:')).map((s) => ({
            label : s.name,
            href : s.href,
        })),

    },
    {
        title : "Contact",
        links : [{
            label : "tridib.deylabs@gmail.com",
            href : 'mailto:tridib.deylabs@gmail.com',
        }],
    },
];

export default function Footer() {
    const root = useRef<HTMLElement>(null);
    const [seen , setSeen] = useState(false);

    useGSAP(
        () => {
            if(prefersReducedMotion()) {
                setSeen(true);
                return;
            }
            gsap.timeline({
                scrollTrigger : {
                    trigger : root.current,
                    start : 'top 85%',
                    once : true,
                    onEnter : () => setSeen(true), 
                },
            }).from(
                '[data-fade]',
                {
                    y : 18,
                    opacity : 0,
                    duration : 0.8,
                    ease : "power3.out" ,
                    stagger : 0.08,
                },
            ).from(
                '[data-hang]',
                {
                    y : -36,
                    rotate : -3,
                    opacity : 0,
                    transformOrigin: '50% 0%',
                    duration : 1.1,
                    ease :  'power3.out'
                },
                0.4,
            );
        },
        {scope : root},
    );

    return (
        <footer></footer>
    )

}