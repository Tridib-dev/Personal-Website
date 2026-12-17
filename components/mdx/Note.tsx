import Image from "next/image";
import { PLACE , type Place } from "./place";

export default function Note({
    children,
    place = 'right',
    tilt = -2,
    hold = 'tape',
    className = '',
} : {
    children :React.ReactNode;
    place?: Place;
    tilt?: number;
    hold?: 'tape' | 'pin' | 'none';
    className?: string; 
}) {
    return (
        <aside 
            style={{
                rotate : `${tilt}deg`
            }}
            className={`${PLACE[place]} my-10 ${className}`}
        >
            <div className="sticky-note-paper relative flex aspect-[4/3] min-h-56 w-full max-w-[22rem] items-center rounded-[2px] border border-amber-950/10 p-7 font-blog-sans text-body leading-snug text-ink shadow-[0_1px_2px_rgba(0,0,0,0.18),0_16px_24px_-12px_rgba(0,0,0,0.38)]">
                {hold === 'tape' && (
                    <span aria-hidden className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2" />
                )}

                {hold === 'pin' && (
                    <Image
                        src="/small-stuffs/less-sideways-pin.svg"
                        alt=""
                        width={52}
                        height={44}
                        className="absolute -top-5 left-1/2 z-20 w-13 h-auto translate-x-[-90%] pin-shadow"
                    />
                )}
                {children}
            </div>
        </aside>
    );
}
