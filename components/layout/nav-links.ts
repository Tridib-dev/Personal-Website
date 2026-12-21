import { Asterisk, House, Layers, Mail, PenLine, User } from "lucide-react";


export const LINKS = [
    {id : "home" , label: "[Home]" , Icon : House },
    {id : "about" , label: "[About]" , Icon : User },
    {id : "work" , label: "[Work]" , Icon : Layers },
    {id : "skills" , label: "[Skills]" , Icon : Asterisk },
    {id : "contact" , label: "[Contact]" , Icon : Mail },
    {id : "blog" , label: "[Blog]" , Icon : PenLine} ,
] as const;

export type LinkId = ( typeof LINKS)[number]['id'];


export function hrefFor(id :string , onBlog : boolean) {
    if( id == 'blog' ) return '/blog'
    return onBlog ? `#${id}` : `#${id}`
}