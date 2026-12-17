import ScrollToTop from "@/components/blog/ScrollToTop";
import { Geist_Pixel, Roboto_Slab, TikTok_Sans } from "next/font/google";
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
});

const pixel = Geist_Pixel({
    weight: "variable",
    subsets: ["latin"],
    axes: ["ELSH"],
    variable: "--font-pixel-blog",
    display: "swap",
});

export default function BlogLayout({ children } : { children : React.ReactNode}) {
    return (
        <div className={` ${tiktok.variable} ${slab.variable} ${pixel.variable} paper-desk min-h-screen font-blog-sans`}>
            {children}
            <ScrollToTop />
        </div>
    );
}
