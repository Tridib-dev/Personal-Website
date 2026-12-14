import Image from "next/image";
import type { PostMeta } from "@/lib/posts";

function formatDate(iso : string) {
    const d = new Date(iso);
    return Number.isNaN(d.getTime())
        ? iso
        : new Intl.DateTimeFormat('en-IN', { dateStyle: 'long' }).format(d);
}

function Byline({ post } : { post : PostMeta }) {
    return (
        <p className="text-small">
            {formatDate(post.date)} - {post.readingMinutes} min read
        </p>
    );
}


export default function PostHeader({ post } : { post : PostMeta }) {
    const v = post.cover ? post.hero : "minimal";
    
    if (v === 'full') {
        return (
            <header className="relative flex min-h-[70svh] items-end overflow-hidden bg-ink text-paper">
                <Image 
                    src={post.cover!}
                    alt={post.coverAlt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover opacity-80"
                />

                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/20 to-transparent" />

                <div className="grid-editorial relative w-full pb-12">
                    <h1 className="col-span-full font-pixel-square text-h2 lg:col-span-9">
                        {post.title}
                    </h1>
                    <div className="col-span-full mt-4">
                        <Byline post={post} />
                    </div>
                </div>
            </header>
        );
    
    }

    if (v === 'split') {
        return (
            <header className="grid-editorial items-center gap-y-12 pt-28 pb-16">
                <div className="col-span-full lg:col-span-5">
                    <p className="font-pixel-square text-small uppercase tracking-[0.18em] text-stone">Field notes</p>
                    <h1 className="mt-3 font-pixel-square text-h2 text-moss">{post.title}</h1>
                    <p className="mt-5 max-w-[22ch] font-blog-slab text-lead leading-snug">{post.description}</p>
                    <div className="mt-6 font-blog-sans text-stone">
                        <Byline post={post} />
                    </div>
                </div>

                <figure className="relative col-span-full lg:col-span-6 lg:col-start-7" style={{ rotate: '2deg' }}>
                    <div className="relative bg-paper p-3 pb-12 shadow-[0_1px_2px_rgba(0,0,0,0.25),0_20px_30px_-12px_rgba(0,0,0,0.45)]">
                        <div className="relative aspect-4/3">
                            <Image
                                src={post.cover!}
                                alt={post.coverAlt}
                                fill
                                priority
                                sizes="(min-width: 1024px) 50vw, 100vw"
                                className="object-cover"
                            />
                        </div>
                        <span aria-hidden className="tape absolute -left-6 top-2 h-6 w-24 -rotate-45" />
                        <span aria-hidden className="tape absolute -right-6 top-2 h-6 w-24 rotate-45" />
                        <p className="absolute bottom-3 left-5 font-blog-sans text-small text-stone">{post.coverAlt}</p>
                    </div>
                </figure>
            </header>
        );
    }


    return (
        <header className="grid-editorial pt-32 pb-10">
            <h1 className="col-span-full font-pixel-square text-h2 text-moss lg:col-span-9">
                {post.title}
            </h1>
            <p className="col-span-full mt-5 max-w-[48ch] font-blog-slab text-lead lg:col-span-7">{post.description}</p>

            <div className="col-span-full mt-5 flex flex-wrap items-center gap-x-4 text-stone">
                <Byline post={post} />
                <ul className="flex gap-2" >
                    {post.tags.map((t) => (
                        <li 
                            key={t} 
                            className="font-mono text-small"
                        >
                            #{t}
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    );


}
