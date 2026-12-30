import PixelDissolve from "../PixelDissolve";
import { readSvg } from "@/lib/readSVG";
import FooterStage from "./FooterStage";
import Image from "next/image";
const birds = [
  { image: "b1.webp", x: 9, y: 28, width: 6 },
  { image: "b2.webp", x: 17, y: 18, width: 3 },
  { image: "b3.webp", x: 25, y: 25, width: 3.8 },
  { image: "b4.webp", x: 36, y: 26, width: 4.2 },
  { image: "b4.webp", x: 49, y: 10, width: 5 },
];

export default function Footer() {
  const word = readSvg("text-tridib.svg");
  const swirl = readSvg("swirl-line.svg");

  return (
    <footer className="stage-red relative">
      <PixelDissolve cell={6} rows={44} className="footer-dissolve absolute inset-x-0 top-[-264px] z-20 w-full" />
      <FooterStage>
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute inset-x-0 top-[44%] h-px bg-paper/25" />
          <span className="absolute inset-x-0 bottom-[22%] h-px bg-paper/25" />
          <span className="absolute -left-40 top-10 h-130 w-130 rounded-full border border-dashed border-paper/30" />
          <span className="absolute -right-48 bottom-0 h-115 w-115 rounded-full border border-dashed border-paper/30" />
        </div>

        <div aria-hidden className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {birds.map((bird, index) => (
            <div key={`${bird.image} - ${index}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${bird.x}%`, top: `${bird.y}%`, width: `${bird.width}%` }}>
              <div data-bird-parallax className="relative aspect-5/4 will-change-transform">
                <Image
                  src={`/assets/birds/${bird.image}`}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 12vw, 6vw"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 min-h-[92svh] px-5">
          <div data-wordmark className="absolute left-1/2 top-[15svh] w-[min(76vw,850px)] -translate-x-1/2">
            <svg data-wordmark-art aria-hidden viewBox={word.viewBox} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: word.inner }} className="art-fill block h-auto w-full text-paper" />
            <svg data-swirl aria-hidden viewBox={swirl.viewBox} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: swirl.inner }} className="pointer-events-none absolute left-[-25%] top-[40%] h-auto w-[135%] overflow-visible" />
            <span lang="bn" className="sr-only">ত্রিদিব</span>
          </div>
        </div>
      </FooterStage>
    </footer>
  );
}
