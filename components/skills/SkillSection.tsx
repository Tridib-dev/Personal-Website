"use client";


import type { IconType } from "react-icons";
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
  SiPostgresql, SiPython, SiNumpy,
  SiGit, SiLinux, SiFigma,SiNodedotjs, SiMongodb,
  SiFastapi,SiLangchain ,SiLanggraph,SiGsap,
  SiPandas,
  SiDocker,
} from 'react-icons/si';
import Placeholder from "../ui/PlaceHolder";
import { useEffect , useRef } from "react";
import { regGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { VscVscode } from "react-icons/vsc";



type Skill = {
    name : string,
    Icon?: IconType,
};

const COLLECTIONS : {
    id : string;
    title : string;
    skills : Skill[];
    place : string;
}[] = [
    {
    id: '01',
    title: 'Frontend',
    skills: [
      { name: 'React', Icon: SiReact },
      { name: 'Next.js', Icon: SiNextdotjs },
      { name: 'TypeScript', Icon: SiTypescript },
      { name: 'Tailwind', Icon: SiTailwindcss },
      { name: 'GSAP', Icon: SiGsap },
    ],
    place: 'lg:col-start-6 lg:col-span-5 lg:row-start-1',
  },
  {
    id: '02',
    title: 'Backend & data',
    skills: [
      { name: 'PostgreSQL', Icon: SiPostgresql },
      { name: 'MongoDB' , Icon : SiMongodb },
      { name: 'FastAPI' , Icon : SiFastapi },
      { name : "Node.js" , Icon : SiNodedotjs}
    ],
    place: 'lg:col-start-8 lg:col-span-5 lg:row-start-2',
  },
  {
    id: '03',
    title: 'AI / ML',
    skills: [
      { name: 'Python', Icon: SiPython },
      { name: 'NumPy', Icon: SiNumpy },
      { name: 'pandas', Icon: SiPandas },
      { name: 'langchain', Icon: SiLangchain },
      { name: 'langgraph', Icon: SiLanggraph },

    ],
    place: 'lg:col-start-3 lg:col-span-5 lg:row-start-3',
  },
  {
    id: '04',
    title: 'Tools',
    skills: [
      { name: 'Git', Icon: SiGit },
      { name: 'Linux', Icon: SiLinux },
      { name: 'Figma', Icon: SiFigma },
      { name: 'Docker', Icon: SiDocker },
      { name :"VS code" , Icon : VscVscode },
    ],
    place: 'lg:col-start-8 lg:col-span-5 lg:row-start-4',
  },           
] 

export default function SkillsSection() {

    const root = useRef<HTMLElement>(null);

    useEffect(() => {
        if(prefersReducedMotion()) return;
        const { gsap } = regGsap();
        
        const ctx = gsap.context(() => {
            const bust = root.current!.querySelector<HTMLElement>('[data-bust]')!;
            const hasBust = bust.offsetParent !== null;
            const fromBust = (axis : "x" | "y") => (_i : number , el : HTMLElement) => {
                const b = bust.getBoundingClientRect()
                const r = el.getBoundingClientRect();
                return axis === "x"
                    ?   b.left + b.width / 2 - (r.left + r.width / 2)
                    :   b.top + b.height / 2 - (r.top + r.height / 2);  
            };

            gsap.fromTo(
                bust,
                { opacity: 0, scale: 0.96 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1.4,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: root.current, start: 'top 70%', once: true },
                }
            );


            gsap.utils.toArray<HTMLElement>('[data-panel]').forEach((panel) => {
                const icons = panel.querySelectorAll<HTMLElement>("[data-icon]");
                const tl = gsap.timeline({
                    scrollTrigger : {
                        trigger : panel,
                        start : "top 80%",
                        once : true,
                        invalidateOnRefresh : true,
                    },
                });

                tl.fromTo(
                    panel,
                    { clipPath: 'inset(0 100% 0 0)' },
                    { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power2.out', clearProps: 'clipPath' },
                ).fromTo(
                    icons,
                    {
                        x : hasBust ? fromBust("x") : 0,
                        y : hasBust ? fromBust("y") : 20,
                        opacity : 0,
                        scale : 0.4,
                    } ,
                    {
                        x : 0,
                        y : 0,
                        opacity : 1,
                        scale : 1,
                        duration : 1.1,
                        ease : "power3.out",
                        stagger : 0.12,
                    },
                    "-=0.2",
                ).call(() => {
                    gsap.to(icons, {
                        y: '+=6',
                        duration: 2.2,
                        ease: 'sine.inOut',
                        yoyo: true,
                        repeat: -1,
                        stagger: { each: 0.2, from: 'random' },
                    });
                });
            });


            gsap.utils.toArray<HTMLElement>('[data-art]').forEach((el) => {
                gsap.fromTo(
                    el,
                    { y: 24 },
                    {
                        y: -24,
                        ease: 'none',
                        scrollTrigger: { 
                            trigger: el, 
                            start: 'top bottom', 
                            end: 'bottom top', 
                            scrub: true 
                        },
                    }
                );
            });


        },root);

        

        return () => ctx.revert();
    },[]);

    return(
        <section id="skills" ref={root} className="relative overflow-hidden bg-paper py-section">
            <div className="grid-editorial lg:gap-y-5 gap-y-8 lg:grid-rows-4">
                <div className="col-span-full lg:col-span-4 lg:row-start-1 lg:self-start">
                    <h2 className="font-serif text-h2 text-moss">Skills &amp; capabilities</h2>
                    <p className="mt-4 max-w-[30ch] text-small text-stone">
                        A toolkit of technologies, frameworks and creative tools I work with.
                    </p>
                </div>

                <div
                    data-bust
                    aria-hidden
                    className="pointer-events-none absolute inset-0 m-auto hidden h-[min(80vh,720px)] w-[min(34vw,480px)] lg:block"
                >
                    <Placeholder label="Marble busted" className="h-full w-full" />
                </div>

                {COLLECTIONS.map((c) => (
                    <div
                        key={c.id}
                        data-panel
                        className={`relative col-span-full border bg-paper/90 p-6 backdrop-blur-sm ${c.place}`}
                    >
                        <h3 className="font-serif text-h3">
                            <span className="mr-3 font-mono text-small text-stone">{c.id}</span>
                            {c.title}
                        </h3>

                        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-6">
                            {c.skills.map(({ name, Icon }) => (
                                <li key={name} data-icon className="flex w-16 flex-col items-center gap-2 text-center text-moss">
                                    {Icon 
                                        ? <Icon className="h-8 w-8" aria-hidden /> 
                                        : <span className="h-8" />}
                                    <span className="text-small text-ink">{name}</span>
                                </li>
                            ))}
                        </ul>

                        <div data-art className="absolute -right-4 -top-6 hidden w-24 lg:block">
                            <Placeholder label="painting" className="aspect-4/5 w-full" />
                        </div>
                    </div>
                    ))}
                </div>
        </section>
    );
}