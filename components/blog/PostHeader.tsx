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
                    <h1 className="col-span-full font-serif text-h2 lg:col-span-9">
                        {post.title}
                    </h1>
                    <div className="col-span-full mt-4">
                        <Byline post={post} />
                    </div>
                </div>
            </header>
        );
    
    }

    if(v === "split") {
        return (
            <header className="grid-editorial items-end gap-y-8 pt-28 pb-12">
                <div className="col-span-full lg:col-span-5">
                    <h1 className="font-serif text-h2 text-moss">
                        {post.title}
                    </h1>
                    <p className="mt-4 max-w-[40ch] text-lead">
                        {post.description}
                    </p>
                    <div className="mt-6">
                        <Byline post={post} />
                    </div>
                </div>

                <div className="relative col-span-full aspect-4/3 lg:col-span-6 lg:col-start-7">
                    <Image
                        src={post.cover!}
                        alt={post.coverAlt}
                        fill
                        priority
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                    />
                </div>
            </header>
        );
    }


    return (
        <header className="grid-editorial pt-32 pb-10">
            <h1 className="col-span-full font-serif text-h2 text-moss lg:col-span-9">
                {post.title}
            </h1>
            <p className="col-span-full mt-5 max-w-[48ch] text-lead lg:col-span-7">{post.description}</p>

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