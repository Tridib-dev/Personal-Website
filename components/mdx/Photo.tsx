import Image from "next/image";
import { PLACE , type Place } from "./place";


type Props = {
    src : string;
    alt:string;
    caption?: string;
    width?: number;
    height?: number;
    place?: Place;
    tilt?: number;
    hold?: 'tape' | 'corners' | 'pin' | 'none';
    curl?: boolean;
    className?: string;
};

export async function Photo({
    src,
    alt,
    caption,
    width=1200,
    height=800,
    place='center',
    tilt=0,
    hold='tape',
    curl=false,
    className="",
} : Props) {

    return (
        <figure style={{ rotate : '${tilt}deg'}} className={`${PLACE[place]} my-6 ${className}`}>
            <div className="relative">
                {curl && (
                    <>
                        <span
                            aria-hidden
                            className="absolute botom-3 left-2 h-10 w-[45%] -rotate-3 shadow-[0_14px_10px_rgba(0,0,0,0.35)]"
                        />

                        <span
                            aria-hidden
                            className="absolute botom-3 right-2 h-10 w-[45%] -rotate-3 shadow-[0_14px_10px_rgba(0,0,0,0.35)]"
                        />
                    </>
                )}

                <div className={`relative bg-paper p-2.5 ${
                        curl
                            ? 'shadow-[0_1px_2px_rgba(0,0,0,0.2)]'
                            : 'shadow-[0_1px_2px_rgba(0,0,0,0.25),0_14px_22px_-10px_rgba(0,0,0,0.4)]'
                    }`}
                >
                    <Image
                        src={src}
                        alt={alt}
                        width={width}
                        height={height}
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className="block h-auto w-full"
                    />

                    {hold === 'tape' && (
                        <span aria-hidden className="tape absolute -top-3 left-1/2 h-12 w-36 -translate-x-1/2 -rotate-2" />
                    )}

                    {hold === 'corners' && (
                        <>
                            <span aria-hidden className="tape absolute -left-5 top-1 h-6 w-20 -rotate-45" />
                            <span aria-hidden className="tape absolute -right-5 bottom-1 h-6 w-20 -rotate-45" />
                        </>
                    )}

                    {hold === 'pin' && (
                        <Image
                            src="/small-stuffs/less-sideways-pin.svg"
                            alt=""
                            width={52}
                            height={44}
                            className="absolute -top-5 left-1/2 z-20 h-auto w-13 translate-x-[-90%] pin-shadow"
                        />
                    )}
                </div>
            </div>

            {caption && <figcaption className="mt-4 font-blog-sans text-small text-stone">{caption}</figcaption>}
        </figure>
    );
}
