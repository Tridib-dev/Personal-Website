"use client";

import { useEffect , useRef } from "react";
import type { IconType } from "react-icons";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaInstagram } from 'react-icons/fa6';
import { MdEmail } from "react-icons/md";
import Placeholder from "../ui/PlaceHolder";
import { regGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";




type Socials = {
    name : string;
    href : string;
    Icon : IconType;
    hover: string;
    place : string;
};


export const SOCIALS : Socials[] = [
    { 
        name: 'GitHub', 
        href: 'https://github.com/Tridib-dev', 
        Icon: FaGithub, 
        hover: 'group-hover:text-ink', 
        place: 'lg:col-span-2' 
    },
    { 
        name: 'LinkedIn', 
        href: 'https://www.linkedin.com/in/tridib-dey-3276b5405/', 
        Icon: FaLinkedinIn, 
        hover: 'group-hover:text-[#0A66C2]', 
        place: 'lg:col-span-2 lg:-mt-8 lg:aspect-5/6' 
    },
    { 
        name: 'X', 
        href: 'https://x.com/tridib_deylabs', 
        Icon: FaXTwitter, 
        hover: 'group-hover:text-ink', 
        place: 'lg:col-span-2' 
    },
    { 
        name: 'Instagram', 
        href: 'https://www.instagram.com/tridib_dev_09/', 
        Icon: FaInstagram, 
        hover: 'group-hover:text-[#E4405F]', 
        place: 'lg:col-span-2 lg:col-start-2' 
    },
    { 
        name: 'Email', 
        href :"mailto:tridib.deylabs@gmail.com",
        Icon: MdEmail, 
        hover: 'group-hover:text-[#4A154B]', 
        place: 'lg:col-span-2' 
    },
]


export default function ContactSection() {
    const root = useRef<HTMLElement>(null);

    useEffect (() => {

        if(prefersReducedMotion()) return;
        const { gsap } = regGsap();

        const ctx = gsap.context(() => {
            gsap.fromTo(
                '[data-frame]',
                {
                    y : -48,
                    rotate : () => gsap.utils.random(-4, 4),
                    opacity : 0,
                    transformOrigin : '50% 0%'
                },
                {
                    y: 0,
                    rotate: 0,
                    opacity: 1,
                    duration: 1.1,
                    ease: 'power3.out',
                    stagger: 0.14,
                    scrollTrigger: { trigger: '[data-wall]', start: 'top 75%', once: true },
                }
            );

            gsap.fromTo(
                '[data-bust]',
                { opacity : 0},
                {
                    opacity : 1,
                    duration : 1.4,
                    ease : 'power2.out',
                    scrollTrigger : {
                        trigger : root.current,
                        start : 'top 70%',
                        once : true, 
                    },
                }
            );
            return () => ctx.revert();
        },root);
    },[])


      return (
        <section ref={root} id="contact" className="relative overflow-hidden bg-summit py-section text-tundra">
            <div className="grid-editorial items-start gap-y-14">

                
                <div className="col-span-full lg:col-span-4">
                    <h2 className="font-serif text-h2 italic">Let’s connect</h2>
                    <p className="mt-6 max-w-[34ch] text-lead">
                        Have a project in mind, a question, or just want to say hi? I’d love to hear from you.
                    </p>
                    <a
                        href="mailto:tridib.deylabs@gmail.com"
                        className="mt-8 inline-block rounded-full bg-sun px-6 py-3 text-small font-medium text-ink transition-colors duration-300 hover:bg-tundra"
                    >
                        Send a message
                    </a>

                    <div data-bust aria-hidden className="mt-12 hidden lg:block">
                        <Placeholder label="Marble bust (transparent PNG)" className="h-64 w-44 border-tundra/40 bg-transparent text-tundra/60" />
                    </div>
                </div>

                
                <ul
                    data-wall
                    className="col-span-full grid grid-cols-2 items-start gap-4 lg:col-span-8 lg:col-start-5 lg:grid-cols-6 lg:gap-6"
                >
                    {SOCIALS.map(({ name, href, Icon, hover, place }) => (
                        <li key={name} data-frame className={`aspect-square ${place}`}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group frame-wood flex h-full w-full flex-col p-3"
                            >
                                <span className="flex flex-1 flex-col items-center justify-center gap-4 bg-paper text-ink shadow-[inset_0_2px_8px_rgba(0,0,0,0.35)] ring-1 ring-black/30 transition-colors duration-300 group-hover:bg-tundra">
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