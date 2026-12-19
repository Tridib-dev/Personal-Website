"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { SOCIALS } from "@/lib/socials";
import Image from "next/image";


const BUST = {
    src : '/contact/bust.webp',
    w : 600,
    h: 1020,
};


const COLUMN = {
    src : '/contact/column-1.webp',
    w : 450,
    h: 1300,
};

export default function ContactSection() {
    const root = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            if(prefersReducedMotion()) return;

            gsap.fromTo(
                '[data-frame]',
                {
                    y : -48,
                    rotate : () => gsap.utils.random(-4,4),
                    opacity : 0,
                    transformOrigin : '50% 0%'
                },
                {
                    y : 0,
                    rotate : 0,
                    opacity : 1,
                    duration : 1.1,
                    ease : 'power3.out',
                    stagger : 0.14,
                    scrollTrigger : {
                        trigger : '[data-wall]',
                        start : 'top 75%',
                        once : true,
                    },
                },
            );

            gsap.fromTo(
                '[data-bust]',
                {
                    y : 50,
                    opacity : 0,
                },
                {
                    y : 0,
                    opacity : 1,
                    duration : 1.3,
                    ease : 'power3.out',
                    scrollTrigger : {
                        trigger : root.current,
                        start : 'top 65%',
                        once : true,
                    },
                },
            );

            gsap.fromTo(
                '[data-column]',
                {
                    opacity : 0,
                },
                {
                    opacity : 1,
                    duration : 1.4,
                    ease : 'power2.out',
                    scrollTrigger : {
                        trigger : root.current,
                        start : 'top 65%',
                        once : true,
                    },
                },
            );
        },
        { scope : root },
    );


    return (
        <section ref={root} id="contact" className="relative overflow-hidden bg-[linear-gradient(90deg,#29352e_0%,#37312f_58%,#49372f_100%)] py-section text-tundra lg:py-16 xl:py-20">
            
            <div aria-hidden data-wall-bg className="absolute inset-0">
                <Image 
                    src='/contact/wall.webp' 
                    alt='' 
                    width={1900}
                    height={820}
                    sizes="100vw"
                    loading="eager"
                    className="absolute inset-x-0 top-0 h-auto w-full max-w-none"
                />
            </div>

            <div aria-hidden className="absolute inset-0 bg-linear-to-r from-ink/45  via-ink/10 to-transparent" />

            <div aria-hidden data-column className="absolute right-4 bottom-0 hidden h-[90%] max-h-450 xl:block">
                <Image 
                    src={COLUMN.src}
                    alt=""
                    width={COLUMN.w}
                    height={COLUMN.h}
                    sizes="240px"
                    className="h-full w-auto"
                />
            </div>
            
            
            <div className="grid-editorial items-start gap-y-14">

                <div className="col-span-full lg:col-span-4 lg:flex lg:flex-col">
                    <div className="relative z-10">
                        <h2 className="font-pixel-square text-h2">Let’s connect</h2>
                        <p className="mt-6 max-w-[34ch] text-lead">
                            Have a project in mind, a question, or just want to say hi? I’d love to hear from you.
                        </p>
                        <a
                            href="mailto:tridib.deylabs@gmail.com"
                            className="mt-8 inline-block rounded-full bg-sun px-6 py-3 text-small font-medium text-ink transition-colors duration-300 hover:bg-tundra"
                        >
                            Send a message
                        </a>
                    </div>
                    

                    <div data-bust aria-hidden className="relative mt-10 hidden lg:mt-auto lg:block lg:translate-y-6 lg:pt-10">
                        <Image 
                            src={BUST.src}
                            alt=''
                            width={BUST.w}
                            height={BUST.h}
                            sizes="240px"
                            className="relative mx-0 block h-auto w-40 xl:w-48"
                        />

                        <span
                            aria-hidden
                            className="absolute inset-x-[14%] bottom-0 h-5 rounded-[50%] bg-[radial-gradient(ellipse_at_center , rgba(0,0,0,0.5) transparent_70%)]"
                        />
                    </div>
                </div>

                
                <ul
                    data-wall
                    className="relative z-10 col-span-full grid grid-cols-2 items-start gap-4 self-start lg:col-span-8 lg:col-start-5 lg:grid-cols-6 lg:gap-6 xl:col-span-7"
                >
                    {SOCIALS.map(({ name, href, Icon, hover, place }) => (
                        <li key={name} data-frame className={`aspect-square ${place}`}>
                            <a
                                href={href}
                                target={href.startsWith('mailto:') ? undefined : '_blank' }
                                rel="noopener noreferrer"
                                className="group frame-wood flex h-full w-full flex-col p-3"
                            >
                                <span className="flex flex-1 flex-col items-center justify-center gap-4 paper-desk text-ink shadow-[inset_0_2px_8px_rgba(0,0,0,0.35)] ring-1 ring-black/30 transition-colors duration-300 group-hover:bg-tundra">
                                    <Icon aria-hidden className={`h-14 w-14 transition-colors duration-300 ${hover}`} />
                                    <span className="border-t border-rule pt-2 text-small font-medium">{name}</span>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
