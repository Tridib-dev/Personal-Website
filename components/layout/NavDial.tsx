'use client';

import type { CSSProperties , MouseEvent as ReactMouseEvent } from "react";
import { motion , type Variants } from "framer-motion";
import { LINKS , type LinkId } from "./nav-links";


const N = LINKS.length;
const R_ICON = 0.62;
const ICON = 0.12;
const ACTIVE = 1.2;

const f = (n : number) => n.toFixed(4);

const POS = LINKS.map((_ , i) => {
    const dy = ((i + 0.5) / N) - 0.5;
    const dx = -Math.sqrt((R_ICON ** 2) - (dy ** 2));
    return {dx, dy};
});


const disc = (r : number) : CSSProperties => ({
    left: `calc(var(--H) ${f(-r)})`,
    top: `calc(var(--H) ${f(-r)})`,
    width: `calc(var(--H) ${f(2 * r)})`,
    height: `calc(var(--H) ${f(2 * r)})`,
});

const dialV : Variants = {
    hidden : {
        rotate : -42,
        opacity : 0
    },
    show : {
        rotate : 0,
        opacity : 1,
        transition : {
            duration : 1.1,
            delay : 0.2,
            ease :  [0.22, 1, 0.36, 1],
        }
    },
    exit : {
        rotate : 22,
        opacity : 0,
        transition : {
            duration : 0.4,
            ease :  [0.76, 0, 0.24, 1],
        },
    },
};


type Props = {
    shown : number;
    onHover : (id : LinkId | null ) => void;
    onGo : (e : ReactMouseEvent , id : LinkId) => void;
};

export default function NavDial({ shown , onHover , onGo } : Props) {
    return (
        <>
            <div aria-hidden className="pointer-events-none absolute inset-0">
                {POS.map((p , i) => (
                    <span 
                        key={LINKS[i].id}
                        data-on={i === shown}
                        className="absolute h-px origin-left scale-x-0 bg-ink/50 opacity-0 transition-[scale,opacity] duration-600 ease-drawer data-[on=true]:scale-x-100 data-[on=true]:opacity-100"
                        style={{
                            top: `calc(var(--row) * ${i + 0.5})`,
                            left: 'calc(var(--padL) + var(--listW) + 3rem)',
                            right: `calc(var(--H) * (${f(-p.dx + (ICON * ACTIVE) / 2)} - var(--cx)) + 6px)`,
                        }} 
                    ></span>
                ))}
            </div>

            <div className="pointer-events-none absolute right-0 top-1/2 size-0 translate-x-[calc(var(--H)*var(--cx))] ">
                <motion.div 
                    variants={dialV} 
                    style={{
                        transformOrigin : '0 0'
                    }}
                    className="absolute left-0 top-0 size-0"
                >
                    {/* outer line */}
                    <div aria-hidden className="absolute rounded-full border border-ink/20 " style={ disc(0.72) }/>


                    {/* the ring of th dial */}
                    <div 
                        aria-hidden 
                        className="absolute rounded-full transition-[rotate] duration-900 ease-drawer bg-[repeating-conic-gradient(rgba(32,32,29,0.42)_0_0.7deg,transparent_0.7deg_5deg)] mask-[radial-gradient(farthest-side,transparent_calc(100%-14px),#000_calc(100%-14px))] "
                        style={{
                            ...disc(0.66),
                            rotate : 'calc(var(--i) * -12deg)',
                        }}
                    />

                    {/* platee */}
                    <div 
                        aria-hidden 
                        className="absolute rounded-full bg-[radial-gradient(circle_at_32%_38%,#faf8f3,#e2ddd3)] shadow-[inset_0_0_36px_rgba(60,45,20,0.1),0_26px_50px_-26px_rgba(0,0,0,0.35)] ring-1 ring-ink/10"
                        style={ disc(0.61) }
                    />

                    {/* hub */}
                    <div 
                        aria-hidden 
                        className="absolute rounded-full bg-[radial-gradient(circle_at_34%_30%,#c9c3b8,#8d877c)] shadow-[inset_0_2px_6px_rgba(255,255,255,0.35),inset_0_-8px_18px_rgba(0,0,0,0.25)] ring-1 ring-ink/20"
                        style={ disc(0.27) }
                    />

                    {/* the swicth or those numbeers in thee dial */}
                    {LINKS.map(({ id , Icon}, i) => {
                        const p = POS[i];
                        return (
                            <button
                                key={id}
                                type="button"
                                tabIndex={-1}
                                aria-hidden
                                data-on={ i === shown }
                                onClick={ (e) => onGo(e , id) }
                                onPointerEnter={() =>  onHover(id)}
                                className="pointer-events-auto absolute grid place-items-center rounded-full
                                    bg-[linear-gradient(rgba(36,24,16,0.42),rgba(36,24,16,0.42)),url('/skills/wood.webp')]
                                    bg-cover bg-center text-white
                                    shadow-[0_8px_14px_-6px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]
                                    ring-1 ring-black/40 transition-[scale,box-shadow] duration-500 ease-drawer
                                    data-[on=true]:scale-[1.4] data-[on=true]:ring-2 data-[on=true]:ring-black/80"
                                style={{
                                    left: `calc(var(--H) * ${f(p.dx)})`,
                                    top: `calc(var(--H) * ${f(p.dy)})`,
                                    width: `max(40px, calc(var(--H) * ${ICON}))`,
                                    height: `max(40px, calc(var(--H) * ${ICON}))`,
                                    translate: '-50% -50%',
                                }}
                            >
                                <Icon aria-hidden strokeWidth={1.75} className="size-[48%] text-white"/>
                            </button>
                        );
                    })}
                </motion.div>
            </div>
        </>
    );
}
