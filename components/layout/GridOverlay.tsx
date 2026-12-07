"use client";

import { useEffect , useState } from "react";


export default function GridOverlay() {
    const [on , setOn] = useState(false);
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const target = event.target;

            if (
            event.key.toLowerCase() === "g" &&
            target instanceof HTMLElement &&
            !target.matches("input, textarea")
            ) {
            setOn((visible) => !visible);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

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