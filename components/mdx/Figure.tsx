import Image from 'next/image';

type Props = {
    src : string;
    alt : string;
    caption?: string;
    width?: number;
    height?: number;
    bleed?: boolean; 
};

export default  function Figure ({
    src,
    alt,
    caption,
    width = 1600,
    height = 900,
    bleed = false, 
} : Props) {
    const place = bleed ? 'col-span-full' : 'col-span-full lg:col-span-7 lg:col-start-3';

    return (
        <figure className={`${place} my-10`}>
            <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes={bleed ? '100vw' : '(min-width: 1024px) 60vw, 100vw'}
                className="h-auto w-full"
            />
            { caption && <figcaption className="mt-3 text-small text-stone">{caption}</figcaption>}
        </figure>
    );
}