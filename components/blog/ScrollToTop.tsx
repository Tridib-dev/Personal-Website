"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";


export default function ScrollToTop() {
    const [visible , setVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY > 320);
        updateVisibility();
        window.addEventListener("scroll",updateVisibility, { passive : true });
        return () => window.removeEventListener("scroll",updateVisibility);
    },[]);

    if(!visible) return null;

    return (
        <button 
            type="button"
            aria-label="Scroll to Top"
            onClick={() => window.scrollTo({ top : 0, behavior : "smooth" })}
            className="fixed bottom-6 right-6 z-50 grid size-15 place-items-center rounded-full border border-moss/20 bg-paper text-moss shadow-[0_4px_14px_rgba(35,30,20,0.2)] transition hover:-translate-y-1 hover:bg-alps hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss"
        >
            <ArrowUp aria-hidden="true" size={30} strokeWidth={2} />
        </button>
    );
}