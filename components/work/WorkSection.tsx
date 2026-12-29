"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence , motion , useReducedMotion } from "framer-motion";
import Placeholder from "../ui/PlaceHolder";
import type React from "react";
import { ChevronDown } from "lucide-react";



type Project = {
  id: string;
  name: string;
  category: string;   // SHORT, e.g. "Event platform"
  year: string;
  summary: string;
  problem?: string;
  built?: string;
  tech: string[];
  image?: string;
  live?: string;
  github?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "01",
    name: "Lobby",
    category: "Event platform",
    year: "2026",
    summary: "Adaptive event management platform for organizers covering ticketing, check-in, email marketing, event rooms, and analytics.",
    problem: "Event organizers waste time juggling separate tools for custom tickets, event pages, email campaigns, check-ins, and event rooms.",
    built: "",
    image: "/assets/projects/lobby.webp",
    tech: ["Next.js", "TypeScript", "Python"],
    live: "https://yourlobby.vercel.app",
    github: "https://github.com/Tridib-dev/Lobby",
  },
  {
    id: "02",
    name: "Lobby Invitations Studio",
    category: "Invitation studio",
    year: "2026",
    summary: "Open-source studio for customizing digital invitation cards and interactive envelopes.",
    problem: "Open-source invitation tools often lack polish and customization, making digital invites feel generic.",
    built: "",
    image: "/assets/projects/lobbyInvitations.webp",
    tech: ["Next.js", "Three.js", "GSAP", "Tailwind CSS"],
    live: "https://lobby-invitation.vercel.app/",
    github: "https://github.com/Tridib-dev/lobby-invitation",
  },
  {
    id: "03",
    name: "Ravida RAG Agent",
    category: "RAG agent",
    year: "2026",
    summary: "Document-grounded RAG assistant for uploading files, retrieving context, and answering multi-part questions.",
    problem: "Basic document chatbots often miss relevant passages or lack structured retrieval across uploaded files.",
    built: "",
    image: "/assets/projects/ravida-rag.webp",
    tech: ["Python", "LangChain", "ChromaDB"],
    live: "",
    github: "https://github.com/Tridib-dev/Ravida-rag-agent",
  },
  {
    id: "04",
    name: "Researcher Ravida",
    category: "Research agent",
    year: "2026",
    summary: "LangGraph research workflow agent with web tool calling and multi-step investigation loops.",
    problem: "Single-pass prompts struggle with iterative web research and multi-step synthesis.",
    built: "",
    image: "/assets/projects/researcher-ravida.webp",
    tech: ["Python", "LangChain", "ChromaDB", "LangGraph"],
    live: "",
    github: "https://github.com/Tridib-dev/Reasercher-Ravida-",
  },
  {
    id: "05",
    name: "Scriptmaker CLI",
    category: "CLI utility",
    year: "2025",
    summary: "Lightweight terminal utility with timestamped local text logging—confirm whether it drafts play scripts or logs two-user chat, and confirm C vs. Python.",
    problem: "Heavyweight tools use excessive storage for small, focused terminal workflows.",
    built: "",
    image: "/assets/projects/scriptmaker.webp",
    tech: ["python"], 
    live: "",
    github: "https://github.com/Tridib-dev/Script_Maker---v1.0.0-",
  },
  {
    id: "06",
    name: "CLI Note-Taking App",
    category: "CLI notes",
    year: "2025",
    summary:
      "Terminal note app in Python with High/Medium/Low priority sorting and local JSON persistence.",
    problem:
      "Minimalist hardware and terminal setups benefit from fast, local notes or task lists without heavy apps.",
    built: "",
    image: "/assets/projects/cliNote.webp",
    tech: ["Python", "JSON"],
    live: "",
    github: "https://github.com/Tridib-dev/CLI-note-taking-app",
  },
];

const PREVIEW_W = 480;
const PREVIEW_H = 300;
const CURSOR_OFFSET_X = 24;
const SCREEN_MARGIN = 16;




export default function WorkSection() {
    const [open , setOpen] = useState<string | null>(null);
    const [hovered , setHovered] = useState<string | null>(null);

    const reduce = useReducedMotion();
    const t = reduce  
        ? { duration : 0 }
        : { duration : .6 , ease : [0.65 , 0 , 0.35 , 1] as const};

    const active = hovered !== null && hovered !== open;

    const previewRef = useRef<HTMLDivElement>(null);
    const target = useRef({ x : 0 , y : 0 });
    const current = useRef({ x : 0 , y : 0 });

    useEffect(() => {
        if(!active) return;

        const el = previewRef.current;
        if(!el) return;

        const ease = reduce ? 1 : 0.15;
        let raf = 0;

        const tick = () => {
            current.current.x += (target.current.x - current.current.x) * ease;
            current.current.y += (target.current.y - current.current.y) * ease;

            let x = current.current.x + CURSOR_OFFSET_X;
            if( (x + PREVIEW_W) > (window.innerWidth - SCREEN_MARGIN) ) {
                x = current.current.x - CURSOR_OFFSET_X - PREVIEW_W;
            }

            const y = Math.min(
                Math.max(current.current.y - PREVIEW_H / 2, SCREEN_MARGIN),
                window.innerHeight - PREVIEW_H - SCREEN_MARGIN
            );

            el.style.transform = `translate3d(${x}px, ${y}px, 0)` ;

            raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);
        return() => cancelAnimationFrame(raf);;
    },[active , reduce]);

    const  handleMove = (e : React.MouseEvent) => {
        target.current = {
            x : e.clientX,
            y : e.clientY,
        };
    }

    const handleEnter = ( id : string , e : React.MouseEvent ) => {
        target.current = {
            x : e.clientX,
            y : e.clientY,
        };
        if(!active) {
            current.current = {
                x : e.clientX,
                y : e.clientY,
            };
        }
        setHovered(id);
        
    };
    

    return (
        <section 
            id="work"
            className="bg-transparent py-section"
        >
            <div className="grid-editorial gap-y-10">
                <div className="col-span-full self-start lg:sticky lg:top-28 lg:col-span-3">
                    <h2 className="whitespace-nowrap font-pixel-square text-[clamp(2.5rem,2rem+2.5vw,4.25rem)] leading-none text-alps">
                        My work
                    </h2>
                    <p className="mt-4 max-w-[28ch] text-small text-stone">
                        A selction of projects , I&apos;ve built from ideas to reality
                    </p>
                </div>

                <div
                    ref={previewRef}
                    aria-hidden="true"
                    className="pointer-events-none fixed left-0 top-0 z-50 [@media(hover:none)]:hidden"
                    style={{
                        width : PREVIEW_W,
                        height : PREVIEW_H,
                        willChange : "transform",
                    }}
                >
                    {PROJECTS.map((p) => {
                        const on = hovered === p.id && hovered !== open;
                        return (
                            <div 
                                key={p.id}
                                className="absolute inset-0 overflow-hidden rounded-xl bg-tundra shadow-2xl"
                                style={{
                                    opacity : on ? 1 : 0,
                                    transform : `scale(${on || reduce ? 1 : 0.8})`,
                                    transformOrigin : 'center',
                                    transition : reduce 
                                        ? "opacity 0.35s cubic-bezier(0.4,0,0.2,1) 0.12s, transform 0.35s cubic-bezier(0.34,1.3,0.64,1) 0.12s"  
                                        : "opacity 0.2s ease-in, transform 0.2s ease-in ",
                                    }}
                            >
                                <div 
                                    className="h-full w-full"
                                    style={{
                                        transform : `scale(${on || reduce ? 1 : 1.15 })`,
                                        transition : reduce
                                            ? "none"
                                            : "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
                                    }}
                                >
                                    {p.image 
                                        ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img src={p.image} alt={p.name} className="h-full w-full object-cover"/>
                                        ) : (
                                            <Placeholder label={p.name} className="h-full w-full"/>
                                        )
                                    }
                                </div>
                            </div>
                        );
                    })}
                </div>
                    
                <ul 
                    className="col-span-full lg:col-span-9 lg:col-start-4"
                    onMouseMove={handleMove}        
                >
                    {PROJECTS.map((p) => {
                        const isOpen = open === p.id;
                        return (
                            <li 
                                key={p.id} 
                                className="border-t last:border-b"
                                onMouseEnter={(e) => handleEnter(p.id, e)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                <motion.div
                                    animate={{ backgroundColor : isOpen ? "rgba(242,208,121,1)" : "rgba(242,208,121,0)" }}
                                    transition={t}
                                >
                                    <h3>
                                        <button
                                            id={`btn-${p.id}`}
                                            aria-expanded={isOpen}
                                            aria-controls={`panel-${p.id}`}
                                            onClick={() => setOpen(isOpen ? null : p.id)}
                                            className="grid w-full grid-cols-[2rem_1fr_2.5rem] items-center gap-4 px-4 py-6 text-left md:grid-cols-[3rem_1.1fr_1.4fr_2.5rem]"
                                        >
                                            <span className="font-mono text-small text-stone">{p.id}</span>
                                            <span>
                                                <span className="block font-serif text-h3">{p.name}</span>
                                                <span className="block text-small text-stone">
                                                    {p.category} | {p.year}
                                                </span>
                                            </span>
                                            <span className="line-clamp-2 hidden text-small md:block">{p.summary}</span>

                                            <span className="relative grid h-10 w-10 place-items-center rounded-full border border-ink/30">
                                                <motion.span
                                                    animate={{ rotate : isOpen ? 180 : 0 }}
                                                    transition={t}
                                                    className="grid place-items-center"
                                                >
                                                    <ChevronDown aria-hidden="true" size={20} />
                                                </motion.span>
                                            </span>
                                            
                                        </button>
                                    </h3>


                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={`panel-${p.id}`}
                                                role="region"
                                                aria-labelledby={`btn-${p.id}`}
                                                initial={{ height : 0 , opacity : 0 }}
                                                animate= {{ height : "auto" , opacity : 1 }}
                                                exit={{ height : 0 , opacity : 0 }}
                                                transition={t}
                                                className="overflow-hidden"
                                            >
                                                <div className="grid gap-8 px-4 pb-8 md:grid-cols-12">
                                                    {p.image ? (
                                                            // eslint-disable-next-line @next/next/no-img-element
                                                            <img    
                                                                src={p.image}
                                                                alt={`${p.name} screenshot`}
                                                                className="aspect-16/10 w-full object-cover md:col-span-5"
                                                            />
                                                        ) : (
                                                            <Placeholder
                                                                label={`${p.name} screenshot`}
                                                                className="aspect-16/10 w-full md:col-span-5"
                                                            />
                                                        )
                                                    }

                                                    <div className="md:col-span-7">
                                                        {p.problem && (
                                                            <>
                                                                <p className="text-small font-semibold">Problem</p>
                                                                <p className="mt-1 max-w-[56ch] text-small">{p.problem}</p>
                                                            </>
                                                        )}

                                                        {p.built && (
                                                            <>
                                                                <p className="mt-4 text-small font-semibold">What I built</p>
                                                                <p className="mt-1 max-w-[56ch] text-small">{p.built}</p>
                                                            </>
                                                        )}

                                                        <ul className="mt-5 flex flex-wrap gap-2">
                                                            {p.tech.map((x) => (
                                                                <li key={x} className="rounded-md border border-ink/30 px-3 py-1 font-mono text-small">
                                                                    {x}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                        
                                                        <div className="mt-6 flex gap-6 text-small font-medium">
                                                            {p.live && (
                                                                <a href={p.live} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                                                                    Live demo
                                                                </a>
                                                            )}

                                                            {p.github && (
                                                                <a href={p.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                                                                    GitHub
                                                                </a>
                                                            )}
                                                        </div>

                                                    </div>
                                                </div>
                                            </motion.div>    
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    )
        
}