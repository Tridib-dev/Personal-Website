"use client";

import { useRef, useState } from "react";
import Placeholder from "../ui/PlaceHolder";
import { X } from "lucide-react";

type VideoStep = {
    title :string;
    desc : string;
    poster : string | null;
    video : string | null; 
    aspect: string;
};


const STEPS: VideoStep[] = [
  {
    title: "Full-stack",
    desc: "From interface to API and data, built into a product people can use.",
    poster: null,
    video: "/assets/full-stack.mp4",
    aspect: "md:aspect-[544/776]",
  },
  {
    title: "Design",
    desc: "Exploring type, colour and interaction in Figma before bringing the design to life.",
    poster: null,
    video: "/assets/design.mp4",
    aspect: "md:aspect-[544/398]",
  },
  {
    title: "ML & AI",
    desc: "Turning data and models into useful features inside real applications.",
    poster: null,
    video: "/assets/ml-ai.mp4",
    aspect: "md:aspect-[544/557]",
  },
];


export default function VideoShowcase() {
    const [activeStep , setActiveStep] = useState<VideoStep | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);

    const openVideo = (step : VideoStep) => {
        setActiveStep(step);
        requestAnimationFrame(() => dialogRef.current?.showModal());
    };

    const closeVideo = () => {
        dialogRef.current?.close();
        setActiveStep(null);
    };

    return(
        <section
            id='process'
            aria-label="Selected Process Videos"
            className="paper-desk pt-10 pb-15 text-ink"
        >
            <div className="w-full px-[clamp(1rem,1.2vw,1.5rem)]">
                <div className="col-span-full mt-[30px] grid grid-cols-1 items-start gap-[30px] md:mt-[54px] md:grid-cols-3 md:gap-5">
                    {STEPS.map((step) => (
                        <article 
                            key={step.title} 
                            className="flex min-w-0 flex-col gap-4"    
                        >
                            <button
                                type="button"
                                aria-label={`Watch: ${step.title}`}
                                aria-haspopup='dialog'
                                onClick={() => openVideo(step)}
                                className={`group relative block w-full overflow-hidden bg-paper text-left ${step.aspect} aspect-video`}
                            >
                                <span
                                    className="absolute inset-x-0 top-[-13%] h-[126%] transition-transform duration-700 ease-out group-hover:translate-y-[-2%]"
                                >
                                    {step.poster ? (
                                            <img
                                                src={step.poster}
                                                alt=""
                                                aria-hidden="true"
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:sscale-[1.04]"
                                            />
                                        ) : (
                                            <Placeholder 
                                                label={`${step.title} video poster`}
                                                className="h-full w-full"
                                            />
                                        )
                                    }

                                    {step.video && (
                                        <video
                                            muted
                                            loop
                                            playsInline
                                            autoPlay
                                            preload="auto"
                                            aria-hidden="true"
                                            className={`absolute inset-0 h-full w-full object-cover ${step.title === "Design" ? "object-top" : "object-center"} opacity-100`}
                                        >
                                            <source src={step.video} type="video/mp4" />
                                        </video>
                                    )}
                                </span>

                                <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 " />
                                <span className="pointer-events-none absolute bottom-4 right-4 grid size-11 place-items-center rounded-full border border-paper/70 bg-ink/30 text-paper opacity-0 backdrop-blur-sm transition duration-300">
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </button>

                            <div className="flex flex-col gap-1">
                                <h3 className="font-pixel-square font-semibold text-4xl  ">
                                    {step.title}
                                </h3>
                                <p className="max-w-[38ch] text-[18px] leading-normal tracking-[-0.03em] text-stone">
                                    {step.desc}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
            <dialog
                ref={dialogRef}
                aria-label={
                    activeStep 
                        ?  `Watch: ${activeStep.title}` 
                        :  "Watch video"
                }
                onClick={(e) => {
                    if(e.target === dialogRef.current) closeVideo();
                }}
                onClose={() => setActiveStep(null)}
                className="fixed inset-0 m-auto w-[min(92vw,1100px)] max-w-none border-0 bg-transparent p-0 text-paper backdrop:bg-ink/85"
            >
                {activeStep && (
                    <div className="relative bg-ink">
                        <button
                            type="button"
                            onClick={closeVideo}
                            aria-label="Close Video"
                            className="absolute roght-3 top-3 z-10  grid size-11 place-items-center rounded-full bg-ink/75 text-xl text-paper backdrop-blur-sm"
                        >
                            <X size={12}/>
                        </button>

                        {activeStep.video ? (
                                <video
                                    key={activeStep.video}
                                    controls 
                                    autoPlay
                                    playsInline
                                    className="max-h-[82vh] w-full bg-ink object-contain"
                                >
                                    <source src={activeStep.video} type="video/mp4" />
                                </video>  
                            ) : (
                                <div className="grid aspect-video place-items-center p-8 text-center">
                                    <p className="max-w-[42ch] text-paper/70">
                                        we will add the video file for “{activeStep.title}” and set its path in
                                        the stepss list 
                                    </p>
                                </div>
                            )    
                        }
                    </div>
                )}
            </dialog>
        </section>
    );
}

