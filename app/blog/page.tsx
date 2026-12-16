import BlogHero from "@/components/blog/BlogHero";
import FeatureCarousel from "@/components/blog/FeaturedCarousel";
import { getAllPosts } from "@/lib/posts";
import type { Metadata } from "next";
import Link from "next/link";


export const metadata  : Metadata = {
    title : 'Blog',
    description : 'Notes , Thoughts and some very useful & tasteful opinions btw.'
};

export default function BlogPage() {
    const posts = getAllPosts();
    const slides = (posts.length ? posts : posts).slice(0, 8);


    return (
        <main>
            <BlogHero />
            <section aria-labelledby="featured Heading" className="pb-16">
                <div className="grid-editorial">
                    <div className="col-span-full flex items-center gap-4">
                        <span aria-hidden className="h-3 w-3 bg-alps" />

                        <h2 id="featured-heading" className="font-serif text-h3 italic">
                            Featured Blog
                        </h2>
                        <span aria-hidden className="h-px flex-1 bg-ink/30" />
                        <a href="#archive" className="font-typed text-small uppercase tracking-[0.18em] hover:text-moss">
                            Browse All
                        </a>
                    </div>
                </div>
                <FeatureCarousel posts={slides} />
            </section>

            <section id="#archive" className="grid-editorial pb-section">
                <h2 className="col-span-full md-6 font-serif text-h3 italic">All posts</h2>
                <ul className="col-span-full">
                    {posts.map((p) => (
                        <li key={p.slug} className="border-t last:border-b">

                            <Link
                                href={`/blog/${p.slug}`}
                                className="grid grid-cols[6rem-1fr] items-baseline gap-4 py-5 transition-colors hover:bg-sun/20 md:grid-cols-[8rem_1fr_auto] md:px-3" 
                            >
                                <span 
                                    className="font-typed text-small text-stone"
                                >
                                    {p.date}
                                </span>
                                <span 
                                    className="font-serif text-lead"
                                >
                                    {p.title}
                                </span>
                                <span 
                                    className="hidden font-typed text-small text-stone md:block"
                                >
                                    {p.tags.map((t) => `#${t}`).join(' ')}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </main> 
    );
}