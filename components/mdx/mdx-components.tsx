import type { ComponentPropsWithoutRef } from 'react';
import Figure from './Figure';
import Callout from './Callout';
import { Photo } from './Photo';
import Note from './Note';
import Label from './Label';

const col = 'col-span-full lg:col-span-7 lg:col-start-3';


export const mdxComponents = {
    Figure,
    Callout,
    Photo,
    Note,
    Label,
    
    h2: ({ children , ...props }: ComponentPropsWithoutRef<'h2'>) => (
        <h2 {...props} className={`${col} mt-20 font-pixel-square text-h3 text-moss`} >
            {children}
        </h2>
    ),
    
    h3: (props: ComponentPropsWithoutRef<'h3'>) => (
        <h3 {...props} className={`${col} mt-10 font-blog-slab text-lead font-semibold`} />
    ),
    
    p: (props: ComponentPropsWithoutRef<'p'>) => (
        <p {...props} className={`${col} mt-5 text-body ruled-copy`} />
    ),

    ul: (props: ComponentPropsWithoutRef<'ul'>) => (
        <ul {...props} className={`${col} mt-5 list-disc space-y-2 pl-6 text-body marker:text-moss`} />
    ),

    ol: (props: ComponentPropsWithoutRef<'ol'>) => (
        <ol {...props} className={`${col} mt-5 list-decimal space-y-2 pl-6 text-body marker:text-moss`} />
    ),

    li: (props: ComponentPropsWithoutRef<'li'>) => (
        <li {...props} className={`ruled-copy ${props.className ?? ''}`} />
    ),

    blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
        <blockquote
            {...props}
            className={`${col} my-14 font-blog-slab text-lead italic leading-tight text-moss [&_p]:m-0 [&_p]:inline [&_p]:text-[length:inherit] [&_p]:box-decoration-clone [&_p]:bg-[linear-gradient(transparent_58%,rgba(242,208,121,0.75)_58%)]`}
        />
    ),

    hr: () => <hr className="col-span-full my-8 border-dashed border-stone/40" />,
    
    pre: (props: ComponentPropsWithoutRef<'pre'>) => (
        <pre
            {...props}
            className={`${col} my-8 overflow-x-auto bg-ink p-5 font-mono text-small text-paper [&>code]:bg-transparent [&>code]:p-0`}
        />
    ),

    small: (props: ComponentPropsWithoutRef<'small'>) => (
        <small {...props} className={`${col} -mt-6 block font-blog-sans text-small text-stone`} />
    ),

    code: (props: ComponentPropsWithoutRef<'code'>) => (
        <code 
            {...props} 
            className="rounded bg-rule/40 px-1.5 py-0.5 font-mono text-[0.9em]" 
        />
    ),

    a: (props: ComponentPropsWithoutRef<'a'>) => (
        <a
            {...props}
            className="underline decoration-moss/40 underline-offset-4 transition-colors hover:text-moss hover:decoration-moss"
        />
    ),

    img: (props: ComponentPropsWithoutRef<'img'>) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img 
            {...props} 
            alt={props.alt ?? ''} 
            loading="lazy" 
            decoding="async" 
            className="my-8 h-auto w-full" 
        />
    ),
}
