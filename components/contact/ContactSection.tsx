import SectionWrapper from "../layout/SectionWrapper";
import { ExternalLink } from "lucide-react"

type Socials = {
    label : string;
    href : string;
};


export const SOCIALS : Socials[] = [
    {
        label : "Github",
        href : "",
    },
    {
        label : "LinkedIn",
        href : "",
    },
    {
        label : "X",
        href : "" 
    },
    {
        label : "Instagram",
        href : "",
    },
    {
        label : "Slack",
        href : "",
    },
]


export default function ContactSection() {
    return (
        <SectionWrapper id="contact" tone="summit">
            <div className="grid-editorial gap-y-10">
                <div className="col-span-full lg:col-span-7">
                    <h2 className="font-serif text-h2 italic">Let&apos;s conatct</h2>
                    <p className="mt-6 max-w-[44ch] text-lead">
                        Have a project in mind , a question or just want to say hi? I&apos;d love to hear from you. 
                    </p>
                    <a 
                        href="mailto:tridib.deylabs@gmail.com"
                        className="mt-8 inline-block rounded-full bg-sun px-6 py-3 text-small font-medium text-ink transition-colors duration-300 hover:bg-tundra"
                    >
                        Send a message
                    </a>
                </div>

                <ul className="col-span-full lg:col-span-4 lg:col-start-9">
                    {SOCIALS.map((s) => (
                        <li key={s.label} className="border-t border-tundra/30">
                            <a 
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex justify-between py-4 text-small hover:text-sun" 
                            >
                                {s.label}
                                <span aria-hidden>
                                    <ExternalLink size={16} />
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </SectionWrapper>
    )
}