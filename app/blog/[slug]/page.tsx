import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost } from "@/lib/posts";
import PostHeader from '@/components/blog/PostHeader';
import BlogFooter from '@/components/blog/BlogFooter';
import { mdxComponents } from '@/components/mdx/mdx-components';
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";



type Props = {
    params : Promise<{ slug : string}>
};


export function generateStaticParams() {
    return getAllPosts().map((p) => ({
        slug : p.slug
    }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {

    const { slug } = await params;
    const post = getPost(slug);

    if(!post) return {};

    const image = post.meta.cover ?? "/og/blogDemo.webp";
    const description = post.meta.description ?? `Read "${post.meta.title}" by Tridib Dey.`;


    return {
        title : post.meta.title,
        description,
        alternates : {
            canonical: `/blog/${post.meta.slug}`,
        },

        openGraph : {
            type: "article",
            url : `/blog/${post.meta.slug}`,
            title : post.meta.title,
            description,
            siteName : "Tridib Dey",
            publishedTime : post.meta.date || undefined,
            tags : post.meta.tags,
            images : [
                {
                    url : image,
                    alt : post.meta.coverAlt || post.meta.title,
                },
            ],
        },

        twitter : {
            card : "summary_large_image",
            title : post.meta.title,
            description,
            images : [image],
            creator : "@tridib_deylabs",
        },

    };
}

function PostSkeleton() {
    return (
        <article aria-busy='true' aria-label="Loading Blog Post">
            <div className="grid-editorial animate-pulse">
                <div className="col-span-full py-section">
                    <div className="h-3 w-24 rounded bg-stone/20" />
                    <div className="mt-6 h-10 max-w-2xl rounded bg-stone/20" />
                    <div className="mt-4 h-4 max-w-md rounded bg-stone/20" />
                </div>

                <div className="col-span-full space-y-4 pb-section">
                    <div className="h-4 w-full rounded bg-stone/20" />
                    <div className="h-4 w-11/12 rounded bg-stone/20" />
                    <div className="h-4 w-10/12 rounded bg-stone/20" />
                    <div className="mt-8 h-48 w-full rounded bg-stone-20" />
                </div>
            </div>
        </article>
    );
}


async function PostContent({ params } : Props) {
    const { slug } = await params;
    const post = getPost(slug);

    if(!post) notFound();

    return (
        <article className="relative z-10">
            <nav aria-label="Blog Navigation" className="grid-editorial pt-6">
                <Link 
                    href={"/blog"}
                    className="col-span-full inline-flex w-fit items-center gap-1 font-blog-sans text-medium font-medium text-stone transition-colors hover:text-alps focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss"
                >
                    <ArrowLeft aria-hidden="true" size={25} strokeWidth={3}/>
                    <span className="hidden sm:inline">Go Back</span>
                </Link>
            </nav>
            <PostHeader post={post.meta} />
            <div className="grid-editorial items-start pb-section">
                <MDXRemote source={post.content} components={mdxComponents} />    
            </div>
        </article>
    );
}

export default async function PostPage({ params } : Props) {
    
    return (
        <>
            <Suspense fallback={<PostSkeleton />}>
                <PostContent params={params} />
            </Suspense>
            <BlogFooter />
        </>
    );
}
