import ScrollToTop from "@/components/blog/ScrollToTop";
import { Roboto_Slab, TikTok_Sans } from "next/font/google";
import React from "react";



const tiktok = TikTok_Sans({
    weight: "variable",
    subsets: ["latin"],
    variable: "--font-tiktok-blog",
    display: "swap",
});

const slab = Roboto_Slab({
    weight: "variable",
    subsets: ["latin"],
    variable: "--font-slab-blog",
    display: "swap",
})
export default function BlogLayout({ children } : { children : React.ReactNode}) {
    return (
        <div className={` ${tiktok.variable} ${slab.variable} paper-desk min-h-screen font-blog-sans`}>
            {children}
            <ScrollToTop />
        </div>
    );
}
