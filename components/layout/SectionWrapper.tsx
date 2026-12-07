import { ElementType , ReactNode } from "react";


type Tone = "tundra" | "summit" | "paper" ;

const tones : Record<Tone , string> = {
    tundra : "bg-tundra text-ink",
    paper : "bg-paper text-ink",
    summit : "bg-summit text-tundra"
};


export default function SectionWrapper({
    id , 
    tone = "tundra", 
    as : Tag = "section" ,
    className="" , 
    children , 
    bleed=false
} : {
    id?: string;
    tone?: Tone;
    as?: ElementType;
    className?:string;
    children: ReactNode;
    bleed?: boolean
}) {
    return (
        <Tag id={id} className={`relative ${tones[tone]} ${bleed ? '' : 'py-section'} ${className}`}>
            {children}
        </Tag>
    )
}