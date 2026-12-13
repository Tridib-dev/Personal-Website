import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost } from "@/lib/posts";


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
        <article className="grid-editorial py-section">
            <h1 className="col-span-full font-serif text-h2 text-moss">
                {post.meta.title}
            </h1>
            <div className="col-span-full lg:col-span-7 lg:col-start-3">
                <MDXRemote source={post.content} />
            </div>
        </article>
    );
}