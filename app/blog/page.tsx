import BlogHero from "@/components/blog/BlogHero";
import FeatureCarousel from "@/components/blog/FeaturedCarousel";
import BlogFooter from "@/components/blog/BlogFooter";
import Navigation from "@/components/layout/Navigation";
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
        <main className="relative isolate flex min-h-dvh flex-col">
            <Navigation />
            <BlogHero />
            <section aria-labelledby="featured-heading" className="relative z-10 isolate flex-1">
                <div className="relative z-10">
                    <FeatureCarousel posts={slides} />
                </div>
            </section>
            <BlogFooter />
        </main> 
    );
}
