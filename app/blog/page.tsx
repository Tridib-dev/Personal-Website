import BlogHero from "@/components/blog/BlogHero";
import FeatureCarousel from "@/components/blog/FeaturedCarousel";
import Navigation from "@/components/layout/Navigation";
import { getAllPosts } from "@/lib/posts";
import type { Metadata } from "next";

export const metadata  : Metadata = {
    title : 'Blog',
    description : 'Notes , Thoughts and some very useful & tasteful opinions btw.',
    alternates : {
        canonical : "/blog",
    },
    openGraph : {
        type  : "website",
        url : "/blog",
        title : "Blog | Tridib Dey",
        description : 'Notes , Thoughts and some very useful & tasteful opinions btw.',
        siteName : "Tridib Dey",
        images : [
            {
                url : "/og/blogDemo.webp",
                alt : "Tridib Dey's personal website blog",
            },
        ],
    },

    twitter : {
        card : "summary_large_image",
        title : "Blog | Tridib Dey",
        description : "Notes, thoughts, and useful opinions from Tridib Dey.",
        images : ["/og/blogDemo.webp"],
        creator : "@tridib_deylabs",
    },
};

export default function BlogPage() {
    const posts = getAllPosts();
    const slides = posts;


    return (
        <main className="relative isolate flex min-h-dvh flex-col">
            <Navigation />
            <BlogHero />
            <section aria-labelledby="featured-heading" className="relative z-10 isolate flex flex-1 flex-col">
                <div className="relative z-10 flex flex-1 flex-col">
                    <FeatureCarousel posts={slides} />
                </div>
            </section>
        </main> 
    );
}
