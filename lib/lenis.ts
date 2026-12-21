import type Lenis from "lenis";


export const lensiRef : { current : Lenis | null } = { current : null };

export function scollToHash(hash : string) {
    const el = document.querySelector<HTMLElement>(hash);
    if(!el) return;
    if(lensiRef.current) lensiRef.current.scrollTo(el , { offset : -80});
    else el.scrollIntoView({
        behavior : 'smooth',
    }); 
}
