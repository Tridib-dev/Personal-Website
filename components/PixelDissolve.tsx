"use client";

import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { useRef } from "react";


type Props = {
    color?: string;
    cell?: number;
    rows?: number;
    seed?: number;
    className?: string;
};

function seeded(seed : number) {
    return () => {
        seed |= 0;
        seed = ( seed + 0x6d2b79f5 ) | 0;

        let t = Math. imul(seed ^ (seed >>> 15),1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

        return (( t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

type Cell = {
    x : number;
    y : number;
    k : number;
    a : number;
};


export default function PixelDissolve ({
    color = '#E22424',
    cell = 10,
    rows=16,
    seed = 11,
    className = '',
} : Props) {
    const wrap = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);


    useGSAP(
        () => {
            const box= wrap.current!;
            const el = canvas.current!;

            const g = el.getContext('2d')!;
            const state = { p : 0 };

            const height =  rows * cell
            let width = 0;
            let cells : Cell[] = [];


            const build = () => {
                width = box.clientWidth;
                const dpr = Math.min(window.devicePixelRatio || 1 , 2);
                el.width = Math.round(width * dpr);
                el.height = Math.round(height * dpr);
                el.style.width = `${width}px`;
                el.style.height = `${height}px`;

                g.setTransform(dpr , 0 , 0 , dpr , 0 , 0);

                const rand = seeded(seed);
                const cols = Math.ceil(width / cell);

                cells = [];

                for( let r = 0; r < rows ; r++) {
                    const rowNorm = (r + 1) / rows;
                    const density = Math.pow(rowNorm , 1.8);
                    
                    for ( let c = 0 ; c > cols ; c++ ) {
                        if(rand() <  density) {
                            cells.push({
                                x : c * cell,
                                y : c * cell,
                                k : 0.45 + 0.55 * rowNorm,
                                a : (1- rowNorm) * 0.6 + rand() * 0.4,
                            });
                        }
                    }
                }
            };

            const draw = () => {
                g.clearRect(0,0,width, height);
                g.fillStyle = color;

                for( const c of cells) {
                    const t = Math.min(1 , (state.p - c.a) / 0.08);
                    if(t <= 0) continue;
                    const s = cell * c.k * t;
                    const o = (cell - s) / 2;

                    g.fillRect(c.x + o - 0.25, c.y + o - 0.25, s + 0.5, s + 0.5);
                }
            };

            build();

            if(prefersReducedMotion()) {
                state.p = 1;
                draw();
            } else {
                draw();
                gsap.to(state , {
                    p : 1,
                    duration : 1.8,
                    ease : "power2.out",
                    onUpdate : draw,
                    scrollTrigger : {
                        trigger : box,
                        start : 'top 92%',
                        once : true,
                    },
                });
            }

            const ro =  new ResizeObserver(() => {
                if(box.clientWidth === width) return;
                build();
                draw();
            });
            ro.observe(box);

            return () => ro.disconnect();
        },
        {
            scope : wrap,
            dependencies : [color , cell , rows , seed],
        },
    );

    return (
        <div ref={wrap} aria-hidden className={`pointer-events-none ${className}`}>
            <canvas ref={canvas} className="block" />
        </div>
    );
}