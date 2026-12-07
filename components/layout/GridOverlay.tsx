"use client";

import { useEffect , useState } from "react";


export default function GridOverlay() {
    const [on , setOn] = useState(false);
    useEffect(() => {
        const h = (e : KeyboardEvent) => {
            if(e.key.toLowerCase() === "g" && !(e.target as HTMLElement).matches('input,textarea')) {
                setOn((v) => !v)
            }
            window.addEventListener('keydown',h);
            return () => window.removeEventListener('keydown',h);
        }
    },[]);

    if(!on) return null;

    return (
        <div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-999999999"
        >
            <div className="grid-editorial h-full">
                {Array.from({length : 12}).map((_,i)=> (
                    <div 
                        key={i}
                        className={`h-full bg-alps/10 ${i >= 4 ? 'hidden md:block' : ''} ${i >= 8 ? 'md:hidden lg:block' : ''}`}
                    />
                ))}  
            </div>
        </div>
    );

}