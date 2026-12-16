import matter from 'gray-matter';
import fs from 'node:fs';
import path from 'node:path';



const DIR = path.join(process.cwd() , 'content' , 'blog');

export type PostMeta = {
    slug :string;
    title : string;
    description : string;
    date: string;
    tags : string[];
    draft : boolean;
    readingMinutes: number;
    cover: string | null;
    coverAlt: string;
    hero : 'full' | "split" | "minimal";
    featured : boolean;
};


function minutes(text: string){
    const words = text.trim().split(/\s+/).length;

    return Math.max(1, Math.round(words/200));
}


export function getPost(slug: string){


    if (!/^[a-z0-9-]+$/i.test(slug)) return null;

    const file = path.join(DIR, `${slug}.mdx`);
    if(!fs.existsSync(file)) return null;

    const { data , content }= matter(fs.readFileSync(file, 'utf8'));
    const meta : PostMeta = {
        slug,
        title: data.title ?? slug,
        description : data.description ?? "",
        date : String(data.date ?? ''),
        tags : data.tags ?? [],
        draft : Boolean(data.daft),
        readingMinutes : minutes(content),
        cover: data.cover ?? null,
        coverAlt: data.coverAlt ?? '',
        hero: data.hero ?? 'minimal',
        featured : Boolean(data.featured),
    };

    return { meta ,  content };

}


export function getAllPosts(): PostMeta[] {
    
    return fs
        .readdirSync(DIR)
        .filter(
            (f) => f.endsWith('.mdx')
        ).flatMap((f) => {
            const post = getPost(f.replace(/\.mdx$/, ''));
            return post ? [post.meta] : [];
        }).filter(
            (p) => process.env.NODE_ENV === 'development' || !p.draft
        ).sort(
            (a, b) => (a.date < b.date ? 1 : -1)
        );
}

