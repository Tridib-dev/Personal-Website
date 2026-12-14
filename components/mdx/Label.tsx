export default function Label({ children } : { children : React.ReactNode }) {
    return (
        <p className="col-span-full mt-10 font-pixel-square text-small uppercase tracking-[0.18em] text-stone lg:col-span-7 lg:col-start-3">
            {children}
        </p>
    );
}