"use client";

import { usePathname } from "next/navigation";
import IntroSequence from "./IntroSequence";


export default function RouteIntro() {
    const pathName = usePathname();

    if(pathName.startsWith("/blog")) {
        return null;
    }

    return <IntroSequence />
}