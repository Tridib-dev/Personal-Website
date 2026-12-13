import type { ComponentPropsWithoutRef } from 'react';
import Figure from './Figure';
import Callout from './Callout';


const col = 'col-span-full lg:col-span-7 lg:col-start-3';


export const mdxComponents = {
    Figure,
    Callout,
    
    h2: (props: ComponentPropsWithoutRef<'h2'>) => (
        <h2 {...props} className={`${col} mt-16 font-serif text-h3 text-moss`} />
    ),
    
    h3: (props: ComponentPropsWithoutRef<'h3'>) => (
        <h3 {...props} className={`${col} mt-10 font-serif text-lead font-semibold`} />
    ),
    
    p: (props: ComponentPropsWithoutRef<'p'>) => (
        <p {...props} className={`${col} mt-5 text-body`} />
    ),

    ul: (props: ComponentPropsWithoutRef<'ul'>) => (
        <ul {...props} className={`${col} mt-5 list-disc space-y-2 pl-6 text-body marker:text-moss`} />
    ),

    ol: (props: ComponentPropsWithoutRef<'ol'>) => (
        <ol {...props} className={`${col} mt-5 list-decimal space-y-2 pl-6 text-body marker:text-moss`} />
    ),

    blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
        <blockquote
            {...props}
            className={`${col} my-8 border-l-2 border-moss pl-5 font-serif text-lead italic [&_p]:mt-0`}
        />
    ),

    hr: () => <hr className="col-span-full my-14 border-rule" />,
    
    pre: (props: ComponentPropsWithoutRef<'pre'>) => (
        <pre
            {...props}
            className={`${col} my-8 overflow-x-auto bg-ink p-5 font-mono text-small text-paper [&>code]:bg-transparent [&>code]:p-0`}
        />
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