"use client";

import { useState } from "react";
import { AnimatePresence , motion , useReducedMotion } from "framer-motion";
import Placeholder from "../ui/PlaceHolder";


type Project = {
  id: string;
  name: string;
  category: string;   // SHORT, e.g. "Event platform"
  year: string;
  summary: string;
  problem?: string;
  built?: string;
  tech: string[];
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
    tech: ["Next.js", "TypeScript", "Python"],
    live: "",
    github: "",
  },
  {
    id: "02",
    name: "Lobby Invitations Studio",
    category: "Invitation studio",
    year: "2026",
    summary: "Open-source studio for customizing digital invitation cards and interactive envelopes.",
    problem: "Open-source invitation tools often lack polish and customization, making digital invites feel generic.",
    built: "",
    tech: ["Next.js", "Three.js", "GSAP", "Tailwind CSS"],
    live: "",
    github: "",
  },
  {
    id: "03",
    name: "Ravida RAG Agent",
    category: "RAG agent",
    year: "2026",
    summary: "Document-grounded RAG assistant for uploading files, retrieving context, and answering multi-part questions.",
    problem: "Basic document chatbots often miss relevant passages or lack structured retrieval across uploaded files.",
    built: "",
    tech: ["Python", "LangChain", "ChromaDB"],
    live: "",
    github: "",
  },
  {
    id: "04",
    name: "Researcher Ravida",
    category: "Research agent",
    year: "2026",
    summary: "LangGraph research workflow agent with web tool calling and multi-step investigation loops.",
    problem: "Single-pass prompts struggle with iterative web research and multi-step synthesis.",
    built: "",
    tech: ["Python", "LangChain", "ChromaDB", "LangGraph"],
    live: "",
    github: "",
  },
  {
    id: "05",
    name: "Scriptmaker CLI",
    category: "CLI utility",
    year: "2025",
    summary: "Lightweight terminal utility with timestamped local text logging—confirm whether it drafts play scripts or logs two-user chat, and confirm C vs. Python.",
    problem: "Heavyweight tools use excessive storage for small, focused terminal workflows.",
    built: "",
    tech: [], 
    live: "",
    github: "",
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
    tech: ["Python", "JSON"],
    live: "",
    github: "",
  },
];


export default function WorkSection() {
    const [open , setOpen] = useState<string | null>(null);
    const reduce = useReducedMotion();

    const t = reduce  
        ? { duration : 0 }
        : { duration : .6 , ease : [0.65 , 0 , 0.35 , 1] as const};

    return (
        <section 
            id="work"
            className="bg-tundra py-section"
        >
            <div className="grid-editorial gap-y-10">
                <div className="col-span-full self-start lg:sticky lg:top-28 lg:col-span-3">
                    <h2 className="whitespace-nowrap font-serif text-[clamp(2.5rem,2rem+2.5vw,4.25rem)] italic leading-none text-moss">
                        My work
                    </h2>
                    <p className="mt-4 max-w-[28ch] text-small text-stone">
                        A selction of projects , I&apos;ve built from ideas to reality
                    </p>
                </div>

                <ul className="col-span-full lg:col-span-9 lg:col-start-4">
                    {PROJECTS.map((p) => {
                        const isOpen = open === p.id;
                        return (
                            <li key={p.id} className="border-t last:border-b">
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
                                            className="grid w-full grid-cols-[2rem_1fr_2.5rem] items-center gap-4 px-4 py-6 text-left md:grid-cols-[3rem_1.1fr_1.4fr_9rem_2.5rem]"
                                        >
                                            <span className="font-mono text-small text-stone">{p.id}</span>
                                            <span>
                                                <span className="block font-serif text-h3">{p.name}</span>
                                                <span className="block text-small text-stone">
                                                    {p.category} | {p.year}
                                                </span>
                                            </span>
                                            <span className="line-clamp-2 hidden text-small md:block">{p.summary}</span>

                                            <motion.span
                                                className="hidden md:block"
                                                animate={{ opacity : isOpen ? 0 : 1 }}
                                                transition={t}
                                            >
                                                <Placeholder label="thumb" className="aspect-[16/10] w-full" />
                                            </motion.span>

                                            <span className="relative grid h-10 w-10 place-items-center rounded-full border border-ink/30">
                                                <span className="relative block h-3 w-3">
                                                    <span className="absolute inset-x-0 top-1/2 h-px bg-ink" />
                                                    <motion.span
                                                        className="absolute inset-y-0 left-1/2 w-px bg-ink"
                                                        animate={{ scaleY: isOpen ? 0 : 1 }}
                                                        transition={t}
                                                    />
                                                </span>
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
                                                    <Placeholder label={`${p.name} screenshot`} className="aspect-16/10 w-full md:col-span-5" />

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