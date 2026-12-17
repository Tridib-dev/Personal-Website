export default function Callout({
    title,
    children,
} : {
    title : string;
    children : React.ReactNode;
}) {
    return (
        <aside className="col-span-full my-8 border-1-2 border-sun bg-sun/20 px-5 py-4 lg:col-span-7 lg:col-start-3">
            {title && (
                <p className="mb-1 text-label font-medium uppercase tracking-[0.14em]">{title}</p>
            )}
            <div className="[&_p]:mt-0 [&_p]:text-small">{children}</div>
        </aside>
    );
}