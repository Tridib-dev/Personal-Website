import { useEffect, useRef } from "react";
import type {  CSSProperties , KeyboardEvent as ReactKeyboardEvent , MouseEvent as ReactMouseEvent } from 'react';
import { motion , type Variants } from 'framer-motion';
import { X } from "lucide-react";
import NavDial from "./NavDial";
import { hrefFor, LINKS , type LinkId } from "./nav-links";



const EASE_DRAWER = [0.76 , 0 , 0.24 , 1] as const;
const EASE_OUT = [0.22 , 1 , 0.36 , 1]  as const;

const drawerV : Variants = {
    hidden : { x : '100%' },
    show : { x : 0 , transition : { duration : 0.85 , ease : EASE_DRAWER }},
    exit : { x : '100%' , transition : { duration : 0.6 , ease : EASE_DRAWER }},
};

const listV : Variants = {
    hidden : {},
    show : { transition : { delayChildren : 0.85 , staggerChildren : 0.06 }},
    exit : { transition : { staggerChildren : 0.035 , staggerDirection : -1 }},
} ;

const rowV : Variants = {
    hiddne : { opacity : 0 , y : 28,},
    show : {opacity : 1 , y : 0 , transition : { duration : 0.8, ease : EASE_OUT }},
    exit : { opacity : 0 , y : 10 , transition : { duration :  0.25 }}, 
};

const fadeV : Variants = { 
    hidden : { opacity : 0 },
    show : { opacity : 1 , transition : { duration : 0.6 , delay : 0.5 }},
    exit : { opacity : 0 , transition : { duration : 0.2 }},
} ;

type Props = {
    shown : number ;
    current : LinkId;
    onBlog : boolean ;
    onGo : (e : ReactMouseEvent , id : LinkId ) => void;
    onHover : (id : LinkId | null) => void;
    onClose : () => void;
};

export default function NavDrawer ({ shown , current , onBlog , onHover , onGo , onClose } : Props) {
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        closeRef.current?.focus({ preventScroll : true });
    },[]);

    const trapTab = (e : ReactKeyboardEvent<HTMLElement>) => {
        if(e.key !== 'Tab' ) return;
        const nodes = e.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([tabindex="-1"])');
        if(!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if(e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if(!e.shiftKey && document.activeElement === last ) {
            e.preventDefault();
            first.focus();
        }
    };

    return (
        <motion.aside
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            variants={drawerV}
            initial='hidden'
            animate="show"
            exit="exit"
            onKeyDown={trapTab}
            className="fixed inset-y-0 right-0 z-[70] flex w-[var(--drawer-w)] flex-col overflow-hidden overscroll-contain rounded-l-[2rem] border-l border-[#e8d4ad]/25 bg-[linear-gradient(rgba(248,236,211,0.28),rgba(248,236,211,0.28)),url('/skills/wood.webp')] bg-cover bg-center text-[#fff8e8] shadow-[-30px_0_60px_-30px_rgba(0,0,0,0.4)] [--padL:clamp(1.5rem,4vw,3.5rem)]"
        >
            {/* top bar */}
            <div className="flex items-center justify-between px-(--padL) pt-6">
                <motion.p variants={fadeV} className="label" >
                    Index-{String(LINKS.length).padStart(2 , '0')}
                </motion.p>
                <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    aria-label="close menu"
                    className="grid size-12 place-items-center rounded-full text-ink transition-transform duration-500 ease-drawer hover:rotate-90"
                >
                    <X aria-hidden strokeWidth={1.5} className="size-12" />
                </button>
            </div>

            {/* the dial and the list */}
            <div 
                className="relative my-auto [--cx:0.2] md:[--cx:0.12]"
                style={{
                    '--row': 'clamp(3.25rem, 9dvh, 4.75rem)',
                    '--H': `calc(var(--row) * ${LINKS.length})`,
                    '--listW': 'clamp(9.5rem, 44%, 17rem)',
                    '--i': shown,
                } as CSSProperties}
            >
                
                <div className="relative z-10 ml-[var(--padL)] w-[var(--listW)]">
                    <motion.ul
                        variants={listV}
                        onPointerLeave={() => onHover(null)}
                        className="relative"
                    >
                        {LINKS.map(({id , label } , i) => (
                            <motion.li
                                key={id}
                                variants={rowV}
                                className="h-[var(--row)]"
                            >
                                <a 
                                    href={hrefFor(id , onBlog)}
                                    data-on={i === shown}
                                    aria-current={id === current ? 'true' : undefined}
                                    onClick={(e) => onGo(e , id)}
                                    onPointerEnter={() => onHover(id)}
                                    onFocus={() => onHover(id)}
                                    className="group/row flex h-full items-center gap-3 px-3.5"
                                >
                                    <span aria-hidden className="h-[46%] w-2 shrink-0 border-y border-l border-ink/70" />
                                    <span className="flex-1 origin-left font-serif text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-none text-ink/75 transition-[scale,color,font-weight] duration-500 ease-drawer group-data-[on=true]/row:scale-[1.18] group-hover/row:scale-[1.08] group-focus-visible/row:scale-[1.08] group-data-[on=true]/row:font-semibold group-data-[on=true]/row:text-ink">
                                        <span className="relative block overflow-hidden py-1">
                                            <span aria-hidden="true" className="block transition-transform duration-500 ease-in-out group-hover/row:-translate-y-full group-focus-visible/row:-translate-y-full">
                                                {label.split('').map((letter, index) => (
                                                    <span key={index} className="inline-block transition-transform duration-500 ease-in-out group-hover/row:-translate-y-full group-focus-visible/row:-translate-y-full" style={{ transitionDelay: `${index * 35}ms` }}>{letter === ' ' ? '\u00a0' : letter}</span>
                                                ))}
                                            </span>
                                            <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-in-out group-hover/row:translate-y-0 group-focus-visible/row:translate-y-0">
                                                {label.split('').map((letter, index) => (
                                                    <span key={index} className="inline-block translate-y-full transition-transform duration-500 ease-in-out group-hover/row:translate-y-0 group-focus-visible/row:translate-y-0" style={{ transitionDelay: `${index * 35}ms` }}>{letter === ' ' ? '\u00a0' : letter}</span>
                                                ))}
                                            </span>
                                        </span>
                                    </span>
                                    <span aria-hidden className="h-[46%] w-2 shrink-0 border-y border-r border-ink/70" />
                                </a>
                            </motion.li>
                        ))}
                    </motion.ul>
                </div>
                <NavDial shown={shown} onHover={onHover} onGo={onGo} />

            </div>
        </motion.aside>
    );
}

