"use client";


import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback , useEffect , useLayoutEffect , useRef , useState } from "react";
import SignatureAnimation from "../loading/SignatureAnimation";
import { DESKTOP_ASSETS, MOBILE_ASSETS , type IntroAsset} from "./IntroAssets";
import { SkipForward } from "lucide-react";
import "@/components/intro/intro-sequence.css";

gsap.registerPlugin(ScrollTrigger);

const SESSION_KEY = "portfolio-intro-played";



export default function IntroSequence() {
    const [visible , setVisible] = useState(true);
    const [assets , setAssets] = useState<IntroAsset[]>(DESKTOP_ASSETS);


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

        const alreadyPlayed = sessionStorage.getItem(SESSION_KEY) === "true" ;

        if(reduced || alreadyPlayed) {
            setVisible(true);
            return;
        }

        setAssets(
            window.matchMedia("(max-width: 640px)").matches
                ? MOBILE_ASSETS
                : DESKTOP_ASSETS
        );

        document.documentElement.classList.add("intro-running");
        return () => {
            document.documentElement.classList.remove("intro-running");
        };
    },[]);


    useEffect (() => {
        if(!visible) return;

        assets.forEach((a) => {
            const img = new Image();
            img.src = a.src;

            img.decode().catch(() => {
                // a failed assets should not block the intro
            });
        });
    },[visible,assets]);

    const finishIntro = useCallback(() => {
        if(finished.current) return;

        finished.current = true;
        sessionStorage.setItem(SESSION_KEY,"true");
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

        if(!root.current || !world.current || !cover.current || !signature.current) return; 

        const assetElements = gsap.utils.toArray<HTMLElement>(
            "[data-intro-asset]",
            root.current,
        );


        const tl = gsap.timeline({
            onComplete : () => {
                finishIntro();
            },
        });

        phaseTimeLine.current = tl;

        assetElements.forEach((element, index) => {
        const asset = assets[index];

        tl.to(
            element,
            {
            autoAlpha: 1,
            scale: 1,
            rotate: asset.rotation,
            duration: 0.48,
            ease: "back.out(1.6)",
            },
            asset.delay
        );
        });

        
        tl.add(() => {


            const signatureRect = signature.current!.getBoundingClientRect();

            const width = window.innerWidth;
            const height = window.innerHeight;
            const padding = 38;

            const top = Math.max(0, signatureRect.top - padding) / height * 100;

            const right  = Math.max(0, width - signatureRect.right - padding) / width * 100;

            const bottom = Math.max(0, height - signatureRect.bottom - padding) / height * 100;

            const left = Math.max(0, signatureRect.left - padding) / width * 100;

            gsap.to(world.current, {
                clipPath: `inset(${top}% ${right}% ${bottom}% ${left}% round 10px)`,
                duration: 0.9,
                ease: "power3.inOut",
            });

        }, ">+=0.25" );

        
        

        tl.to(signature.current, {
            color: "#171717",
            duration: 0.4,
            ease: "power1.inOut",

        }, ">-=0.15" );


        tl.to(world.current, {
            autoAlpha: 0,
            duration: 0.3,
            ease: "power1.out",

        }, ">+=0.1" );

        
        tl.add(() => {

            const target = document.querySelector<HTMLElement>(
                "[data-intro-logo-target]"
            );

            if (!target || !signature.current) return;

            const from = signature.current.getBoundingClientRect();
            const to = target.getBoundingClientRect();

            const dx =
                to.left + to.width / 2 -
                (from.left + from.width / 2);

            const dy = to.top + to.height / 2 - (from.top + from.height / 2);

            const scale = to.width / from.width;

            gsap.to(signature.current, {
                x: dx,
                y: dy,
                scale,
                duration: 0.85,
                ease: "power3.inOut",
            });


        });

        tl.to(cover.current, {
            autoAlpha: 0,
            duration: 0.8,
            ease: "power2.inOut",

        }, ">-=0.1" );

    
        
        
        tl.to(signature.current, {
        autoAlpha: 0,
        duration: 0.18,

        }, ">-0.05" );


    },[assets , finishIntro]);


    if(!visible) return null;

    return (
        <div ref={root} className="intro-sequence">
            <div ref={cover} className="intro-cover" />

            <div ref={world} className="intro-world">
                {assets.map((a) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        key={a.id}
                        data-intro-asset
                        src={a.src}
                        alt=""
                        draggable={false}
                        className="intro-asset"
                        style={{
                            left: `${a.x}%`,
                            top: `${a.y}%`,
                            width: `${a.width}px`,
                            rotate: "0deg",
                        }}
                    />

                ))}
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