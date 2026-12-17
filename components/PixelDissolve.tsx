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

const BAYER = [
    0, 8, 2, 10,
    12, 4, 14, 6,
    3, 11, 1, 9,
    15, 7, 13, 5,
].map((v) => (v + 0.5) / 16);

type Cell = {
    x : number;
    y : number;
    k : number;
    a : number;
};


export default function PixelDissolve ({
    color = '#E22424',
    cell = 12,
    rows=26,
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


                const reach = Array.from({ length: cols }, (_, c) =>
                    Math.min(
                        1,
                        Math.max(
                            0.25,
                            0.55 +
                                0.22 * Math.sin(c * 0.23 + seed) +
                                0.14 * Math.sin(c * 0.071 + seed * 2) +
                                (rand() - 0.5) * 0.18,
                        ),
                    ),
                );

                cells = [];

                for (let r = 0; r < rows; r++) {
                    const fromBottom = rows - 1 - r;

                    for (let c = 0; c < cols; c++) {
                        const t = (fromBottom + 0.5) / (rows * reach[c]);
                        if (t >= 1) continue;

                        const density = Math.pow(1 - t, 0.85);
                        const threshold =
                            BAYER[(r % 4) * 4 + (c % 4)] + (rand() - 0.5) * 0.25;

                        if (fromBottom === 0 || threshold < density) {
                            cells.push({
                                x: c * cell,
                                y: r * cell,
                                k: 0.55 + 0.45 * (1 - t),
                                a: t * 0.6 + rand() * 0.3,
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
            draw();

            let played = false;
            const io = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting && !played) {
                    played = true;

                    if (prefersReducedMotion()) {
                        state.p = 1;
                        draw();
                    } else {
                        gsap.to(state, {
                            p: 1,
                            duration: 1.8,
                            ease: "power2.out",
                            onUpdate: draw,
                        });
                    }

                    io.disconnect();
                }
            });

            io.observe(box);

            const ro =  new ResizeObserver(() => {
                if(box.clientWidth === width) return;
                build();
                draw();
            });
            ro.observe(box);

            return () => {
                io.disconnect();
                ro.disconnect();
            };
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