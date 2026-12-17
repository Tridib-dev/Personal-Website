"use client";


import Image from "next/image";

import { useRef ,  useState } from "react";
import SignatureAnimation from "../loading/SignatureAnimation";
import PixelDissolve from "../PixelDissolve";
import { SOCIALS } from "../contact/ContactSection";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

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
        <footer ref={root} className="stage-red relative ">
            <PixelDissolve cell={7} rows={44} className="absolute inset-x-0 bottom-full z-0 w-full" />

            <div className="relative z-10 pt-12">
                <div className="grid-editorial items-start gap-y-10">
                    <div className="col-span-full lg:col-span-4">
                        <div data-fade className="w-60">
                            <SignatureAnimation autoplay={seen} showReplay={false} />
                        </div>
                        <h2 data-fade className="mt-4 font-serif text-h3">Stay in touch</h2>
                        <p data-fade className="mt-1 font-serif italic text-paper/80">
                            Projects, questions, or just hello.
                        </p>

                        <ul data-fade className="mt-5 flex gap-5">
                            {SOCIALS.map(({ name , href , Icon}) => (
                                <li key={name}>
                                    <a 
                                        href={href}
                                        aria-label={name}
                                        target={href.startsWith('mailTo:') ? undefined : "_blank"}
                                        rel="noopener noreferrer"
                                        className="transition-colors duration-300 hover:text-sun"
                                    >
                                        <Icon aria-hidden className="h-5 w-5" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div data-hang className="col-span-full w-[70%] justify-self-center lg:col-span-3 lg:col-start-10 lg:w-auto">
                        <div className="shadow-[2px_3px_4px_rgba(0,0,0,0.35),12px_18px_26px_-6px_rgba(0,0,0,0.5),28px_40px_56px_-14px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out hover:-translate-y-2 hover:scale-[1.03]">
                            <Image 
                                src="/illustrations/cat-painting.webp"
                                alt="A cat ressting on a red cushion"
                                width={900}
                                height={720}
                                sizes="(min-width : 1024px) 300px, 70vw"
                                className="block h-auto w-full"
                            />
                        </div>
                        <div className="plate-brass relative mx-auto mt-4 w-fit px-6 py-2 text-center">
                            <span aria-hidden className="plate-screw left-1.5 top-1.5" />
                            <span aria-hidden className="plate-screw right-1.5 top-1.5" />
                            <span aria-hidden className="plate-screw bottom-1.5 left-1.5" />
                            <span aria-hidden className="plate-screw bottom-1.5 right-1.5" />
                            <p className="engraved whitespace-nowrap font-serif text-body font-semibold">Fineshyyyt :)</p>
                        </div>

                    </div>
                </div>
                <div data-fade className="grid-editorial mt-14">
                    <div className="col-span-full">
                        <div className="relative w-fit">
                            <p className="font-pixel text-[clamp(3.5rem,13vw,11.5rem)] uppercase leading-[0.85]">Tridib Dey</p>
                            <span aria-hidden className="pixel-grid absolute inset-0" />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );

}