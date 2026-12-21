import type Lenis from "lenis";


export const lenisRef : { current : Lenis | null } = { current : null };

export function scrollToHash(hash : string) {
    const el = document.querySelector<HTMLElement>(hash);
    if(!el) return;
    if(lenisRef.current) lenisRef.current.scrollTo(el , { offset : -80});
    else el.scrollIntoView({
        behavior : 'smooth',
    }); 
}
