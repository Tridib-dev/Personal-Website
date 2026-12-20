import { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

type Socials = {
    name : string;
    href : string;
    Icon : IconType;
    hover: string;
    place : string;
};


export const SOCIALS : Socials[] = [
    { 
        name: 'GitHub', 
        href: 'https://github.com/Tridib-dev', 
        Icon: FaGithub, 
        hover: 'group-hover:text-ink', 
        place: 'lg:col-span-2' 
    },
    { 
        name: 'LinkedIn', 
        href: 'https://www.linkedin.com/in/tridib-dey-3276b5405/', 
        Icon: FaLinkedinIn, 
        hover: 'group-hover:text-[#0A66C2]', 
        place: 'lg:col-span-2 lg:-mt-8 lg:aspect-5/6' 
    },
    { 
        name: 'X', 
        href: 'https://x.com/tridib_deylabs', 
        Icon: FaXTwitter, 
        hover: 'group-hover:text-ink', 
        place: 'lg:col-span-2' 
    },
    { 
        name: 'Instagram', 
        href: 'https://www.instagram.com/tridib_dev_09/', 
        Icon: FaInstagram, 
        hover: 'group-hover:text-[#E4405F]', 
        place: 'lg:col-span-2 lg:col-start-2' 
    },
    { 
        name: 'Email', 
        href :"mailto:tridib.deylabs@gmail.com",
        Icon: MdEmail, 
        hover: 'group-hover:text-[#4A154B]', 
        place: 'lg:col-span-2' 
    },
]