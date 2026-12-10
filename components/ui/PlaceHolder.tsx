export default function Placeholder ({
    label,
    className,
} : {
    label : string;
    className?: string;
}) {
    return (
        <div
            role="img"
            aria-label={label}
            className={`flex items-end border border-dashed border-stone/50 bg-paper/40 p-3 font-mono text-small text-stone ${className}`}

        >
            {label}    
        </div>
    );
}


export function Placeholder2 ({
    label,
    className,
} : {
    label : string;
    className?: string;
}) {
    return (
        <div
            role="img"
            aria-label={label}
            className={`flex min-h-20 items-end border border-dashed border-stone/50 bg-paper/40 p-3 font-mono text-small text-stone ${className}`}

        >
            {label}    
        </div>
    );
}