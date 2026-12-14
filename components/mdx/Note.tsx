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
            <div className="relative bg-sun p-6 font-hand text-3xl leading-snug text-ink shadow-[0_1px_2px_rgba(0,0,0,0.25),0_14px_20px_-10px_rgba(0,0,0,0.4)]">
                {hold === 'tape' && (
                    <span aria-hidden className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2" />
                )}

                {hold === 'pin' && (
                    <span aria-hidden className="pin absolute -top-2 left-1/2 -translate-x-1/2" />
                )}
                {children}
            </div>
        </aside>
    );
}