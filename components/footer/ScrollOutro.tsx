"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SOCIALS } from "@/lib/socials";
import { useEffect, useRef, useState } from "react";
import Placeholder from "../ui/PlaceHolder";
import SignatureAnimation from "../loading/SignatureAnimation";
import { OUTRO_EMPHASIS, OUTRO_LINES } from "@/lib/outro-copy";


const Paragraphs = [
  "A few notes of my life and also some unseen parts of my life , ythe things i am learning day by day by making from silly mistakes like forgetting to turn off the gas when the mil is ready so that it dont spoil to bigger misstakes ke forgetting to adding rate limiting to my web apps my backend e.t.c. ",
  "Small Experiments , curious detours , and ideas that are better once i opn my fav diary or my coding ide to give it  form that give it more capabiloty to interract with me more better way. and that solves my dissolutions of my head and makes it light",
  "it all started when i saw my elder cousin building the mod for a PC game spider man 2. and i also found it fascinating with a few lines or scripting his spiderman didnt have to face cool down periods for shooting the web where as my sis had to make his character walk through the aisle of nrw york ",
  "and wehn my father bought bought our first computer for me and my sis , when i was in 9 th grade,  the first thing i did was searching  how to cript to get away the exhausting level clearing  and deafeat stupid mobs , and as i searched i found outr about C language for running system level scripts.",
  "the journey fastened when we got unlimited innternet , wi taught myslef c  buildt a some colol programmes like a terminal based  phone notebook, a terminal based scriptaker  theat my drama teacher needed  for a school drama, as i excelled in programming i moved to python  to learn about data habdling and agentic ai devolopment with tools like pytorch langhchain, langgraph , pandas , upy e.t.c ",
  " i started  building projects with learning i got  from there , biult an RAG doumet agent  who had the ability of tool calling, also an reasearch agent whoch could s[anwn multiple smolagents for better research work .",
  "Then in 2026 as i joinded hack club i understood one thing we need to surround oursel f with like minded people or our life dont get a proper path ora wat to follow and we spiral in personal judgement and thinsg start to feel exhausting, Hack club made me feel that how seaparated i was from the people like me . i sytarted joining hackclub events, Haven gamejam, Fallen, Boba bash , Campfire , CrossRoads , and in Haven game jaam our team cm first and i won an amazing RK Ludge  mechanical keyboard { Thanks Hack club for this amazing gift }, also i am currnetly actively locked in for Crossroads where they wil bring 30 teens and travel across 5 countries in eu...i am super excited to join this event",
  "Thsese event made me realize beig patr of a Codng club  is the best way to surround myslef and bring others with like minded people , But ther is not a single coding club in our hommetown , cause people hetre think coding or programming or building software or hardware is reserved only for collage  hioghschool is for  theory only , but i know there are students like who walos wann surround them selves in the environment where they get encouraged code , programmme ,  build! thats why i am going to start an coding club Saphhire foxes in Asansol , and i am planning to get help from hack clubb to make it possible , this will occur after i return from crossroads ... ",
  "for past 5 months i also have been working on Lobby , an Event management appliation where orgs get all the tools like tiket selling , emeail marketing , social media markting automation ,  check in ,  dedicated rooms for online webinars , and i am gonna host every event with this productto showcasemy prouct to my ICPs. ",
  " While building Lobby i realized focusinhg on ui ux and designs qtaht is easy to use and distinguishinly adddictive is the way to make our products successful.. tahts why i also sytarted practising my ui ux deveolopment skils with a few ful stack projects ... and getting my hands dirty in  tools like figma, paper e.t.c",
  "Next i am gonna taach mu=yself computer visiion cause i think it ould be so cool to build small projects that will help me with daily lifde activities , so iam gonna learn opencv and realted tools next. Stay tuned for more tales from me",
];


export default function ScrollOutro() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const dither = useRef<HTMLCanvasElement>(null);
  const ditherProgress = useRef({ value : 0});
  const colorReveal = useRef({ value : 0 });
  const [finalActive , setFinalActive] = useState(false);


  useGSAP(() => {
    if(!root.current) return;

    gsap.set(".outro__carry",{ clearProps : "trasform,backgroundColor,top,left" });

    const timeline = gsap.timeline({
      scrollTrigger : {
        trigger : root.current,
        start : "top top",
        end : "bottom bottom",
        scrub : 1,
        invalidateOnRefresh : true,
        onUpdate  : (self) => {
          const dissolve = root.current?.querySelector<HTMLElement>(".footer-dissolve");
          if(dissolve) dissolve.style.opacity = self.progress < 0.16 ? "1" : "0";
        },
      },
    });

    const words = root.current.querySelectorAll<HTMLElement>("[data-outro-word]");
    gsap.fromTo(
      words,
      { autoAlpha : 0 },
      {
        autoAlpha : 1,
        duration : 0.3,
        stagger : 0.055,
        ease : "power2.out",
        scrollTrigger : {
          trigger : root.current,
          start : "top 60%",
          end : "top top",
          scrub : 0.2,
          invalidateOnRefresh : true,
        },
      },
    );

    timeline.fromTo(
      ".outro__paper",
      { autoAlpha : 0 },
      { autoAlpha : 1 , duration : 0.45 },
      1.05,
    );

    timeline.to(
      ".outro__carry",
      { color : "var(--color-ink)" , textShadow: "none" , duration : 0.45, ease : "none" },
      1.05,
    );
    timeline.fromTo(
      ".outro__columns",
      { scale : 1.5, },
      { 
        scale : 0.72,
        duration : 3.1 ,
        ease : "none",
      },
      1.45,
    );
    timeline.to(
      ".outro__carry" ,
      {
        fontSize : () => window.matchMedia("(max-width: 640px)").matches ? "0.76rem" : "1rem",
        duration : 0.65,
        ease : "power2.inOut",
      },
      1.55,
    );
    timeline.to(
      ".outro__carry",
      {
        autoAlpha : 0,
        duration : 0.32,
        ease : "none",
      },
      2.2,
    );

    timeline.set(
      ",outro__editorial",
      { autoAlpha : 1 },
      1.65,
    );

    timeline.fromTo(
      ".outro__editorial-item",
      { autoAlpha : 0, y : 18, },
      { autoAlpha : 1 , y : 0 , duration : 0.5 , stagger : 0.09 , ease : "power2.out" },
      1.75,
    );

    timeline.to(
      {},
      {duration : 1.7},
      2.9,
    );
    timeline.fromTo(
      ".outro__transform",
      {autoAlpha : 0},
       {
        autoAlpha : 1, 
        duration : 0.12,
        onStart : () => root.current?.dispatchEvent( new Event("outro:dither-start")),
        onReverseComplete : () => root.current?.dispatchEvent( new Event("outro:dither-stop")) ,
       },
       4.6,
    );
    timeline.to(
      ditherProgress.current,
      { 
        value : 1,
        duration : 0.65,
        ease : "none",
      },
      4.65,
    );

    timeline.fromTo(
      ".outro__video",
      { autoAlpha : 0 },
      { 
        autoAlpha : 1,
        duration : 0.12,
      },
      5.45,
    );


    timeline.fromTo(
      colorReveal.current,
      { value : 0 },
      {
        value : 1,
        duration : 0.65,
        ease : "none",
      },
      5.55,
    );

    timeline.to(
      ".outro__paper",
      {
        autoAlpha : 0,
        duration : 0.3,
      },
      6.05,
    );

    timeline.to(
      ".outro__transform",
      {
        autoAlpha : 0,
        duration : 0.16,
        onStart : () => root.current?.dispatchEvent( new Event("outro:dither-stop")),
        onReverseComplete : () => root.current?.dispatchEvent(new Event("outr:dither-start")),
      },
      6.18,
    );

    timeline.fromTo(
      ".outro__shade",
      {
        autoAlpha : 0,
      },
      {
        autoAlpha : 1,
        duration : 0.35,
        ease : "none"
      },
      6.35
    );

    timeline.fromTo(
      ".outro__grid",
      { autoAlpha : 0 },
      { 
        autoAlpha : 1 ,
        duration : 0.35,
        ease : "none", 
      },
      6.35,
    );

    timeline.fromTo(
      ".outro__bottom_shade",
      { autoAlpha : 0 },
      { autoAlpha : 1 , duration : 0.35, ease : "none" },
      6.35,
    );

    timeline.fromTo(
      ".outro__closing",
      { autoAlpha : 0 , 
        y : 18, 
      },
      {
        autoAlpha : 1,
        y : 0,
        duration : 0.45,
        ease : "power2.out",
        onStart : () => setFinalActive(true),
        onReverseComplete: () => setFinalActive(false),
      },
      6.75,
    );

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => timeline.scrollTrigger?.kill();
  },{ scope : root },);

  useEffect(() => {

  },[]);

  return (
    <section ref={root}>

    </section>
  );
} 