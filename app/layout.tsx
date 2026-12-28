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
  title: "Tridib Dey",
  description: "Just a curious seeker who lover building stuffs and optimize their design for better use",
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
