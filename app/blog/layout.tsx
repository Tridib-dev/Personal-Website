import { Caveat, Special_Elite } from "next/font/google"; 
import React from "react";

const caveat = Caveat({ 
    subsets: ['latin'], 
    variable: '--font-caveat', 
    display: 'swap' 
});


const special = Special_Elite({ 
    subsets: ['latin'], 
    weight: '400', 
    variable: '--font-special', 
    display: 'swap' 
});


export default function BlogLayout({ children } : { children : React.ReactNode}) {
    return (
        <div className={`${caveat.variable} ${special.variable} paper-desk min-h-screen`}>
            {children}
        </div>
    );
}