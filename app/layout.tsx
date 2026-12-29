import type { Metadata } from "next";
import { Geist_Pixel, IBM_Plex_Mono, Lora, Manrope } from "next/font/google";
import "./globals.css";
import GridOverlay from "@/components/layout/GridOverlay";
import RouteIntro from "@/components/intro/RouteIntro";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/layout/CustomCursor";
import UiSounds from "@/components/layout/UiSounds";


const lora = Lora({
  subsets : ['latin'],
  variable : "--font-lora",
  display : "swap",
  style : ["normal", "italic"],
});

const manrope = Manrope({
  subsets : ['latin'] ,
  variable : "--font-manrope",
  display : "swap",
});

const plex = IBM_Plex_Mono({
  subsets : ["latin"],
  weight : ["400" , "500"],
  variable : '--font-mono-plex',
  display : "swap",
});

const pixel = Geist_Pixel({
  weight: "variable",
  subsets: ["latin"],
  axes: ["ELSH"],
  variable: "--font-pixel-blog",
  display: "swap",
})


export const metadata: Metadata = {
  metadataBase : new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000"
      ),
  ),
  icons : {
    icon : "/favicon.webp",
    shortcut : "/favicon.webp",
    apple : "/favicon.webp",
  },
  
  title: {
    default : "Tridib Dey",
    template : "%s | Tridib Dey",
  },
  description: "Just a curious seeker who lover building stuffs and optimize their design for better use",
  applicationName : "Tridib Dey",
  authors : [{ name : "Tridib Dey"}],
  creator : "Tridib Dey",
  publisher : "Tridib Dey",
  alternates : {
    canonical : "/",
  },
  openGraph : {
    type : "website",
    locale : 'en_US',
    siteName : "Tridib Dey",
    title : "Tridib Dey",
    description : "A personal corner of the web for things I build, ideas I explore, and stories I write.",
    url : "/",
    images : [
      { url : "/og/Demo.webp", alt : "Tridib's Personal website" },
    ],
  },

  twitter : {
    card : "summary_large_image",
    title : "Tridib's Personal Website",
    description : "A personal corner of the web for things I build, ideas I explore, and stories I write.",
    images : [
      "/og/Demo.webp",
    ],
    creator : "@tridib_deylabs",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lora.variable} ${manrope.variable} ${plex.variable} ${pixel.variable}`}>
      <body>
        <SmoothScroll />
        <CustomCursor />
        <UiSounds />
        {children}
        <RouteIntro />
        {process.env.NODE_ENV === "development" && <GridOverlay />}
      </body>
    </html>
  )
}
