"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { BsSuitSpadeFill } from "react-icons/bs";


const TARGETS = 'a,button, [role="button"], summary, label, [data-cursor]';

export default function CustomCursor() {
    const root = useRef<HTMLDivElement>(null);
    const glass = useRef<HTMLDivElement>(null);
    const label = useRef<HTMLSpanElement>(null);


    useEffect(() => {
        const  fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const  calmAsHell = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if(!fine || calmAsHell) return;

        const el = root.current!;
        const labelEl = label.current!;
        const lite = (navigator.hardwareConcurrency || 8) <= 4;
        if(lite) glass.current!.dataset.lite = '1';
        
        document.documentElement.classList.add('custom-cursor');
        let x = 0;
        let y = 0;
        let shown = false;
        let lastTargt : Element | null = null;
        let settle = 0;
        
        const setState = (state : 'idle' | 'link' | 'label' , text = '') => {
            el.dataset.state = state;
            if(text) labelEl.textContent = text;
        };

        const read = (target : Element | null ) => {
            const hit = target?.closest<HTMLElement>(TARGETS);
            if(!hit) return setState('idle');
            const txt = hit.dataset.cursor;
            if(txt) setState('label' , txt);
            else setState('link');
        };

        const show = (on : boolean) => {
            shown = on;
            el.dataset.visible = String(on);
        };

        const onMove = (e : PointerEvent ) => {
            if(e.pointerType !== 'mouse') return;
            x = e.clientX;
            y = e.clientY;
            el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            if(!shown) show(true);

            if(e.target !== lastTargt) {
                lastTargt = e.target as Element;
                read(lastTargt);
            }
        };

        const onScroll = () => {
            window.clearTimeout(settle);
            settle = window.setTimeout(() => {
                if(!shown) return;
                lastTargt = document.elementFromPoint(x , y);
                read(lastTargt);
            },90);
        };

        const onDown = () => {
            el.dataset.press = '1';
        };

        const onUp = () => {
            delete el.dataset.press;
        };
        const onOut = (e : MouseEvent) => {
            if(!e.relatedTarget) show(false);
        };

        window.addEventListener('pointermove',onMove);
        window.addEventListener('scroll',onScroll);
        window.addEventListener('pointerdown',onDown);
        window.addEventListener('pointerup',onUp);
        document.addEventListener('mouseout',onOut);

        return () => {
            window.clearTimeout(settle);
            window.removeEventListener('pointermove',onMove);
            window.removeEventListener('scroll',onScroll);
            window.removeEventListener('pointerdown',onDown);
            window.removeEventListener('pointerup',onUp);
            document.removeEventListener('mouseout',onOut);
            document.documentElement.classList.remove('custom-cursor');
        };

    },[]);


    return (
        <div 
            ref={root}
            aria-hidden
            data-stable='idle'
            data-visible='false'
            className="group/cur pointer-events-none fixed left-0 top-0 z-100000000 mix-blend-difference will-change-transform"

        >
            <div className="scale-0 transition-[scale] duration-300 ease-out group-data-[visible=true]/cur:scale-100">
                <BsSuitSpadeFill 
                    className="absolute left-0 top-0 size-5.5 origin-top -translate-x-1/2 -rotate-26 text-white [paint-order:stroke] stroke-[1.2] stroke-paper transition-[scale,rotate,opacity] duration-150 ease-drawer group-data-[press=1]/cur:scale-85 group-data-[state=label]/cur:rotate-45 group-data-[state=label]/cur:scale-20 group-data-[state=label]/cur:opacity-0 group-data-[state=link]/cur:rotate-45 group-data-[state=link]/cur:scale-20 group-data-[state=link]/cur:opacity-0"
                />

                {/* the lens  */}
                <div className="absolute left-0 top-0 size-8 -translate-x-1/2 -translate-y-1/2 scale-0 transition-[scale] duration-500 ease-drawer group-data-[state=label]/cur:scale-150 group-data-[state=label]/cur:ease-pop group-data-[state=link]/cur:scale-100 group-data-[state=link]/cur:ease-pop">
                    <div 
                        ref={glass}
                        className="grid size-full place-items-center rounded-full bg-white text-black transition-[scale] duration-200 ease-out group-data-[press=1]/cur:scale-90"
                    >
                        <ArrowUpRight 
                            aria-hidden
                            strokeWidth={1.75}
                            className="size-5 -rotate-45 opacity-0 transition-[rotate,opacity] duration-500 ease-drawer group-data-[state=link]/cur:rotate-0 group-data-[state=link]/cur:opacity-100"
                        />

                        <span
                            ref={label}
                            className="absolute font-mono text-[9px] uppercase tracking-[0.14em] opacity-0 transition-opacity duration-300 group-data-[state=label]/cur:opacity-100"
                        />

                    </div>
                </div>
            </div>
        </div>
    )
}
