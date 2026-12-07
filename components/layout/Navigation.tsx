"use client";

import { motion } from "framer-motion";
import { useState , useEffect } from "react";

const LINKS = [
    {id : "home" , label: "[Home]"},
    {id : "about" , label: "[About]"},
    {id : "work" , label: "[Work]"},
    {id : "skills" , label: "[Skills]"},
    {id : "contact" , label: "[Contact]"},
];

export default function Navigation() {
    const[active , setActive] = useState('home');
    const [scrolled , setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll',onScroll, { passive : true });
        return () => window.removeEventListener("scroll" , onScroll); 
    },[]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if(e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin : "-45% 0px -45% 0px" }
        );

        LINKS.forEach(({ id }) => {
            const el = document.getElementById(id);
            if(el) observer.observe(el);
        });
        return () => observer.disconnect();
    },[]);


    return (
        <header
            className= {`fixed  inset-x-0 top-0 z-50  transition-colors duration-500 
                ${
                    scrolled ? 'bg-tundra/85 backdrop-blur-md border-b' : ''
                }`
            }
        >
            <div className="grid-editorial h-16 items-center lg:h-20">
                <a href="#home" className="col-span-2 font-serif text-xl lg:col-span-3">
                    Tridib Dey
                </a>

                <nav 
                    aria-label="Primary"
                    className="hidden justify-center gap-10 lg:col-span-6 lg:flex"
                >
                    {LINKS.map(({ id , label }) => (
                        <a 
                            key={id}
                            href={`#${id}`}
                            aria-current={ active === id ? "true" : undefined }
                            className="relative py-2 text-small font-medium"
                        >
                            {label}
                            {active === id && (
                                <motion.span
                                    layoutId="nav-underline"
                                    className="absolute inset-x-0 -bottom-0.54 h-px bg-alps"
                                    transition={{ duration : 0.5 , ease : [0.65, 0, 0.35, 1] }}
                                />
                            )}

                        </a>
                    ))}
                </nav>

                <a 
                    href="#contact"
                    className="col-span-2 col-start-3 justify-self-end rounded-full bg-alps px-5 py-2 
                        text-small font-medium text-paper transition-colors duration-300 
                        hover:bg-sun hover:text-ink md:col-start-7 lg:col-span-3 lg:col-start-10"
                >
                    Lets chat! 
                </a>
            </div>
        </header>
    );
}