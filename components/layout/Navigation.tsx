"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname , useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import  {  ComponentProps , MouseEvent as ReactMouseEvent } from 'react';
import NavDrawer from "./NavDrawer";
import { type LinkId ,  hrefFor, LINKS } from "./nav-links";
import { lenisRef , scrollToHash } from "@/lib/lenis";
import ArrowFillButton from "@/components/ui/ArrowFillButton";
import { ArrowRight, AudioLines, VolumeX } from "lucide-react";

const SECTION_IDS = LINKS.filter((l) => l.id !== 'blog').map((l) => l.id);

function SiteLink({ href , ...rest } : Omit<ComponentProps<'a'>, 'href'> & { href: string }) {
    if(href.startsWith('#')) return <a href={href} {...rest} />
    return <Link href={href} {...rest} />;
}



const SOUND_PREFERENCE_KEY = "ui-sounds-enabled";
const SOUND_PREFERENCE_EVENT = "ui-sounds-preference";

function getSoundPreference() {
  if (typeof window === "undefined") return true;

  try {
    return localStorage.getItem(SOUND_PREFERENCE_KEY) !== "false";
  } catch {
    return true;
  }
}

function getServerSoundPreference() {
  return true;
}

function subscribeToSoundPreference(onChange: () => void) {
  window.addEventListener(SOUND_PREFERENCE_EVENT, onChange);
  return () => window.removeEventListener(SOUND_PREFERENCE_EVENT, onChange);
}



export default function Navigation() {
    const pathName = usePathname();
    const router = useRouter();
    const isBlogPage = pathName.startsWith("/blog");
    
    const [spy , setSpy] = useState<LinkId>('home');
    const [hover , setHover] = useState<LinkId | null>(null);
    const [open , setOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);
    const pending = useRef<string | null>(null);
    const soundEnabled = useSyncExternalStore(
        subscribeToSoundPreference,
        getSoundPreference,
        getServerSoundPreference,
    );

    const current : LinkId =isBlogPage ? 'blog' : spy;
    const shown = LINKS.findIndex((l) => l.id === (hover ?? current)) 


    const toggleSound = () => {
        const next = !soundEnabled;

        try {
            localStorage.setItem("ui-sounds-enabled", String(next));
        } catch {
            // The toggle still works for this page if storage is unavailable.
        }

        window.dispatchEvent(
            new CustomEvent(SOUND_PREFERENCE_EVENT, { detail: next }),
        );
    };

    useEffect(() => {
        if (isBlogPage) return;
        const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setSpy(e.target.id as LinkId)),
        { rootMargin: '-45% 0px -45% 0px' },
        );
        SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, [isBlogPage]);

    const close = () => setOpen(false);

    // lock page scrolling while the drawer is open
    useEffect(() => {
        if (!open) return;
        const html = document.documentElement;
        const prev = html.style.overflow;
        lenisRef.current?.stop();
        html.style.overflow = 'hidden';
        return () => {
        html.style.overflow = prev;
        lenisRef.current?.start();
        };
    }, [open]);

    // Escape closes
    // Escape closes
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);


    const onGo = (e: ReactMouseEvent, id: LinkId) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        pending.current = hrefFor(id, isBlogPage);
        setOpen(false);
    };

    const afterClose = () => {
        const href = pending.current;
        pending.current = null;
        setHover(null);
        if (!href) {
        trigger.current?.focus({ preventScroll: true });
        return;
        }
        if (href.startsWith('#')) scrollToHash(href);
        else router.push(href);
    };

    return (
        <MotionConfig reducedMotion="user">
            <div className="[--drawer-w:min(100vw,clamp(28rem,34vw,36rem))]">
                <div 
                    data-open={open}
                    className="pointer-events-none fixed inset-x-0 top-4 z-[80]"
                >
                    <header
                        data-open={open}
                        className="group/pill pointer-events-auto absolute left-1/2 flex h-16 w-[min(92vw,34rem)] -translate-x-1/2 items-center rounded-full border border-[#e8d4ad]/25 bg-[linear-gradient(rgba(248,236,211,0.28),rgba(248,236,211,0.28)),url('/skills/wood.webp')] bg-cover bg-center pl-5 pr-1.5 text-paper shadow-[inset_0_1px_0_rgba(255,225,170,0.16),0_12px_32px_-16px_rgba(0,0,0,0.4)] transition-[translate,width] duration-[800ms] ease-drawer data-[open=true]:translate-x-[calc(1rem-50vw)] data-[open=true]:w-[min(34rem,max(12rem,calc(100vw-var(--drawer-w)-2rem)))] motion-reduce:transition-none "
                    >
                        <SiteLink
                            data-intro-logo-target
                            href={hrefFor('home',isBlogPage)}
                            aria-label="Tridib Dey — home"
                            className="flex h-full min-w-0 shrink-0 items-center" 
                        >
                            <span className="relative block h-12 w-32 overflow-hidden">
                                <Image src="/logo.webp" alt="" fill sizes='384px' priority className="scale-[3] object-contain  " />
                            </span>
                        </SiteLink>

                        <div className="ml-auto mr-1.5 flex items-center">
                            <div className="flex max-w-38 items-center overflow-hidden whitespace-nowrap opacity-100 transition-[max-width,opacity] duration-[800ms] ease-drawer group-data-[open=true]/pill:max-w-0 group-data-[open=true]/pill:opacity-0">

                                <ArrowFillButton 
                                    href={hrefFor("contact", isBlogPage)}
                                    btnText="Let's talk"
                                    bgColor="#20201D"
                                    textColor="#F8F6F1"
                                    fillBgColor="#F2D079"
                                    fillTextColor="#20201D"
                                    hoverFillBgColor="#F2D079"
                                    hoverFillTextColor="#20201D"
                                    arrowColor="#20201D"
                                    hoverArrowColor="#20201D"
                                    className="nav-contact-button"
                                />
                            </div>
                        </div>
                        <button
                            ref={trigger}
                            type="button"
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            aria-expanded={open}
                            aria-controls="site-menu"
                            onClick={() => setOpen((o) => !o)}
                            className="group/burger grid size-11 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 ease-drawer hover:scale-105"
                        >
                            <span aria-hidden className="grid gap-[5px]">
                                <span className="block h-px w-[18px] bg-current transition-transform duration-500 ease-drawer group-hover/burger:-translate-y-px" />
                                <span className="block h-px w-[18px] bg-current" />
                                <span className="block h-px w-[18px] bg-current transition-transform duration-500 ease-drawer group-hover/burger:translate-y-px" />
                            </span>
                        </button>
                    </header>

                    {!open && (
                        <button
                            type="button"
                            aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
                            aria-pressed={soundEnabled}
                            data-cursor-grow="true"
                            onClick={toggleSound}
                            className="pointer-events-auto absolute right-4 top-2 grid size-11 place-items-center bg-ink text-paper transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
                        >
                            {soundEnabled ? (
                                <AudioLines aria-hidden="true" className="size-4" />
                            ) : (
                                <VolumeX aria-hidden="true" className="size-4" />
                            )}
                        </button>
                    )}
                </div>

                <AnimatePresence onExitComplete={afterClose}>
                    {open && (
                        <motion.div
                            key="scrim"
                            aria-hidden
                            onClick={close}
                            className="fixed inset-0 z-[55] bg-ink/30"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6 }}
                        />
                    )}
                    {open && (
                        <NavDrawer
                            key="drawer"
                            shown={shown}
                            current={current}
                            onBlog={isBlogPage}
                            onHover={setHover}
                            onGo={onGo}
                            onClose={close}
                        />
                    )}
                </AnimatePresence>
            </div>
        </MotionConfig>
    );
}
