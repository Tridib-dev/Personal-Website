import BlogHero from "@/components/blog/BlogHero";
import FeatureCarousel from "@/components/blog/FeaturedCarousel";
import { getAllPosts } from "@/lib/posts";
import type { Metadata } from "next";


export const metadata  : Metadata = {
    title : 'Blog',
    description : 'Notes , Thoughts and some very useful & tasteful opinions btw.'
};

export default function BlogPage() {
    const posts = getAllPosts();
    const slides = posts;


    return (
        <main>
            <BlogHero />
            <section aria-labelledby="featured-heading" className="pb-16">
                <div className="grid-editorial">
                    <div className="col-span-full flex items-center gap-4">
                        <span aria-hidden className="h-3 w-3 bg-alps" />

                        <h2 id="featured-heading" className="font-serif text-h3 italic">
                            Featured Blog
                        </h2>
                    </div>
                </div>
                <FeatureCarousel posts={slides} />
            </section>
        </main> 
    );
}
