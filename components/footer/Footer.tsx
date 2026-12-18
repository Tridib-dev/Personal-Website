
import PixelDissolve from "../PixelDissolve";
import { SOCIALS } from "@/lib/socials";
import CatOnTable from "./CatOnTable";
import { readSvg } from "@/lib/readSVG";
import FooterStage from "./FooterStage";


const SWIRL = {
    left : -25,
    top : 40,
    width : 135,
};

export default function Footer() {
    const word = readSvg('text-tridib.svg');
    const swirl = readSvg('swirl-line.svg');
    const table = readSvg('table.svg');
    
    
    return (
        <footer 
            className="stage-red relative"
        >
            <PixelDissolve cell={6} rows={44} className="absolute inset-x-0 bottom-full z-0 w-full" />

            <FooterStage>
                <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden ">
                    <span className="absolute inset-x-0 top-[44%] h-px bg-paper/25" />
                    <span className="absolute inset-x-0 bottom-[22%] h-px bg-paper/25" />
                    <span className="absolute -left-40 top-10 h-130 w-130 rounded-full border border-dashed border-paper/30" />
                    <span className="absolute -right-48 bottom-0 h-115 w-115 rounded-full border border-dashed border-paper/30" />
                    <p className="absolute left-[8%] top-[30%] font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70">
                        Tridib_Dey
                    </p>
                </div>

                <div className="relative z-10 pb-12 pt-12">
                    <div className="grid-editorial">
                        <div className="col-span-full flex justify-center">
                            <div data-wordmark className="relative w-[min(72vw,700px)]">
                                <svg
                                    data-wordmark-art
                                    aria-hidden
                                    viewBox={word.viewBox}
                                    suppressHydrationWarning
                                    dangerouslySetInnerHTML={{ __html : word.inner }}
                                    className="art-fill block h-auto w-full text-paper"
                                />

                                <svg
                                    data-swirl
                                    aria-hidden
                                    viewBox={swirl.viewBox}
                                    suppressHydrationWarning
                                    dangerouslySetInnerHTML={{ __html : swirl.inner }}
                                    className="pointer-events-none absolute h-auto overflow-visible"
                                    style={{
                                        left : `${SWIRL.left}%`,
                                        top : `${SWIRL.top}%`,
                                        width : `${SWIRL.width}%`,
                                    }}
                                />

                                <span lang="bn" className="sr-only">
                                    ত্রিদিব
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="grid-editorial mt-8 items-end gap-y-8">
                        <div className="col-span-full lg:col-span-6">
                            <h2 data-rise className="font-serif text-h3">Stay in touch</h2>
                            <p data-rise className="mt-1 font-serif italic text-paper/80">
                                Projects , quesstions or just hello
                            </p>
                            <ul data-rise className="mt-5 flex gap-5">
                                {SOCIALS.map(({ name , href , Icon }) => (
                                    <li key={name}>
                                        <a 
                                            href={href}
                                            aria-label={name}
                                            target={href.startsWith('mailto:') ? undefined : '_blank'}
                                            rel="noopener noreferrer"
                                            className="transition-colors duration-300 hover:text-sun"
                                        >
                                            <Icon aria-hidden className="h-5 w-5"/>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="col-span-full lg:col-span-3 lg:col-start-10">
                            <CatOnTable className="mx-auto w-[min(48vw,190px)]" >
                                <svg 
                                    aria-hidden
                                    viewBox={table.viewBox}
                                    suppressHydrationWarning
                                    dangerouslySetInnerHTML={{ __html : table.inner }}
                                    className="art-fill block h-auto w-full text-paper"
                                />
                            </CatOnTable>
                        </div>
                    </div>
                </div>
            </FooterStage>
        </footer>
    );

}
