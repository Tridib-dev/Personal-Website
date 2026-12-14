import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost } from "@/lib/posts";
import PostHeader from '@/components/blog/PostHeader';
import { mdxComponents } from '@/components/mdx/mdx-components';

type Props = {
    params : Promise<{ slug : string}>
};


export function generateStaticParams() {
    return getAllPosts().map((p) => ({
        slug : p.slug
    }));
}

export async function generateMetaData({ params } : Props) {
    const { slug } = await params;
    const post = getPost(slug);

    return post ? {
        title : post.meta.title,
        description : post.meta.description
    } : {};
}


export default async function PostPage({ params } : Props) {
    const { slug } = await params;
    const post = getPost(slug);
    if(!post) notFound();
    
    return (
        <article>
            <PostHeader post={post.meta} />
            <div className="grid-editorial items-start pb-section">
                <MDXRemote source={post.content} components={mdxComponents} />
            </div>
        </article>
    );
}