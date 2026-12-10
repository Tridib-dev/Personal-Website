"use client";


import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback , useEffect , useRef , useState } from "react";
import SignatureAnimation from "../loading/SignatureAnimation";
import { DESKTOP_ASSETS, MOBILE_ASSETS , type IntroAsset} from "./IntroAssets";
import { SkipForward } from "lucide-react";
import "@/components/intro/intro-sequence.css";
import { Placeholder2 } from "@/components/ui/PlaceHolder";


gsap.registerPlugin(ScrollTrigger);

export default function IntroSequence() {
    const [visible , setVisible] = useState(true);
    const assets: IntroAsset[] = DESKTOP_ASSETS;


    const root = useRef<HTMLDivElement>(null);
    const world = useRef<HTMLDivElement>(null);
    const cover = useRef<HTMLDivElement>(null);
    const signature = useRef<HTMLDivElement>(null);

    const phaseTimeLine = useRef<gsap.core.Timeline | null>(null);
    const finished = useRef(false);

    useEffect(() => {
        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reduced) return;

        document.documentElement.classList.add("intro-running");

        return () => {
            document.documentElement.classList.remove("intro-running");
        };
    }, []);


    // useEffect (() => {
    //     if(!visible) return;

    //     assets.forEach((a) => {
    //         const img = new Image();
    //         img.src = a.src;

    //         img.decode().catch(() => {
    //             // a failed assets should not block the intro
    //         });
    //     });
    // },[visible,assets]);

    const finishIntro = useCallback(() => {
        if(finished.current) return;

        finished.current = true;
        document.documentElement.classList.remove("intro-running");

        gsap.set(
            document.querySelector("[data-intro-logo-target]"),
            {autoAlpha : 1},
        );

        setVisible(false);

        requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        }); 
    },[]);


    const skipIntro= useCallback(() => {
        phaseTimeLine.current?.kill();
        finishIntro();
    },[finishIntro]);

    
    const handleSignatureComplete = useCallback(() => {
        if (
            !root.current ||
            !world.current ||
            !cover.current ||
            !signature.current
        ) return;

        const target = document.querySelector<HTMLElement>(
            "[data-intro-logo-target]"
        );

        if (!target) return;

        const signatureRect = signature.current.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();

        const width = window.innerWidth;
        const height = window.innerHeight;
        const padding = 38;

        const top = Math.max(0, signatureRect.top - padding) / height * 100;
        const right = Math.max(0, width - signatureRect.right - padding) / width * 100;
        const bottom = Math.max(0, height - signatureRect.bottom - padding) / height * 100;
        const left = Math.max(0, signatureRect.left - padding) / width * 100;

        const dx =
            targetRect.left + targetRect.width / 2 -
            (signatureRect.left + signatureRect.width / 2);

        const dy =
            targetRect.top + targetRect.height / 2 -
            (signatureRect.top + signatureRect.height / 2);

        const scale = targetRect.width / signatureRect.width;

        const isMobile = window.matchMedia("(max-width: 640px)").matches;

        const assetElements = gsap.utils
            .toArray<HTMLElement>("[data-intro-asset]", root.current)
            .filter(
                (element) =>
                    !isMobile ||
                    element.dataset.introMobileHidden !== "true"
        );

        const tl = gsap.timeline({
            onComplete: finishIntro,
        });

        phaseTimeLine.current = tl;

        assetElements.forEach((element, index) => {
            const asset = assets[index];

            tl.to(
            element,
            {
                autoAlpha: 1,
                scale: 1,
                rotation: asset.rotation,
                duration: 0.48,
                ease: "back.out(1.6)",
            },
            asset.delay
            );
        });

        // Contract the dark world around the signature.
        tl.to(
            world.current,
            {
            clipPath: `inset(${top}% ${right}% ${bottom}% ${left}% round 10px)`,
            duration: 0.9,
            ease: "power3.inOut",
            },
            ">+=0.25"
        );

        // Change signature ink while the world contracts.
        tl.to(
            signature.current,
            {
            color: "#171717",
            duration: 0.4,
            ease: "power1.inOut",
            },
            "<+=0.35"
        );

        // Remove the dark world.
        tl.to(
            world.current,
            {
            autoAlpha: 0,
            duration: 0.3,
            ease: "power1.out",
            },
            ">+=0.1"
        );

        // Move signature to the actual navbar logo.
        tl.to(
            signature.current,
            {
            x: dx,
            y: dy,
            scale,
            duration: 0.85,
            ease: "power3.inOut",
            },
            ">"
        );

        // Reveal the website.
        tl.to(
            cover.current,
            {
            autoAlpha: 0,
            duration: 0.8,
            ease: "power2.inOut",
            },
            "<+=0.15"
        );

        tl.to(
            signature.current,
            {
            autoAlpha: 0,
            duration: 0.18,
            },
            ">-=0.05"
        );

    }, [assets, finishIntro]);


    if(!visible) return null;

    return (
        <div ref={root} className="intro-sequence">
            <div ref={cover} className="intro-cover" />

            <div ref={world} className="intro-world">
                {assets.map((a) => {
                    const isMobileAsset = MOBILE_ASSETS.some(
                        (mobileAsset) => mobileAsset.id === a.id
                    );

                    return (
                        <div
                            key={a.id}
                            data-intro-asset
                            data-intro-mobile-hidden={!isMobileAsset ? "true" : undefined}
                            className="intro-asset"
                            style={{
                                left: `${a.x}%`,
                                top: `${a.y}%`,
                                width: `${a.width}px`,
                            }}
                        >
                            <Placeholder2
                                label={a.label}
                                className="min-h-28"
                            />
                        </div>
                    );
                })}
            </div>

            <div ref={signature} className="intro-signature">
                <SignatureAnimation autoplay showReplay={false} onComplete={handleSignatureComplete} />
            </div>

            <button
                className="intro-skip"
                onClick={skipIntro}
                type="button"
            >
                Skip intro <SkipForward size={15} />
            </button>
        </div>
    )

}
