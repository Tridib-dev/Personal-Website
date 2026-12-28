"use client";

import { useEffect } from "react";

const TAP_SOURCES = [
  "/music/tap_01.mp3",
  "/music/tap_02.mp3",
  "/music/tap_03.mp3",
  "/music/tap_04.mp3",
  "/music/tap_05.mp3",
];


const SELECT_SOURCE = '/music/select.mp3';
const VOICES_PER_SOUND = 2;
const INTERACTIVE_SELCTOR =  "a[href], button, [role='button'], summary";


type Voice = {
  audio : HTMLAudioElement;
  availableAt: number;
};

type SoundPool = {
  voices: Voice[];
  nextVoice: number;
};


function createPool( source : string , volume : number) : SoundPool {
  const voices = Array.from({ length : VOICES_PER_SOUND }, () => {
    const audio = new Audio(source);
    audio.preload="auto";
    audio.volume = volume;
    audio.load();
    
    return { audio , availableAt : 0};
  });
  return { voices , nextVoice : 0 };
}


function play(pool : SoundPool) {
  const now = performance.now();
  const freeVoiceIndex = pool.voices.findIndex(
    (voice) => voice.audio.paused || voice.availableAt <= now,
  );
  const voiceIndex = 
    freeVoiceIndex >= 0 
      ? freeVoiceIndex
      : pool.nextVoice;
  const voice = pool.voices[voiceIndex];
  pool.nextVoice = (voiceIndex + 1) % pool.voices.length;
  voice.availableAt = now + 180;


  try {
    voice.audio.currentTime = 0;
    const playback = voice.audio.play();
    void playback.catch(() => {
      voice.availableAt = 0;
    });
  } catch {
    voice.availableAt = 0;
  }
}


function useUiSounds() {
  useEffect(() => {
    const tapPools = TAP_SOURCES.map((s) => createPool(s , 0.12));
    const selectPool = createPool(SELECT_SOURCE , 0.1);
    let previosTap = -1;

    const findInterractive = (target : EventTarget | null) => {
      if(!(target instanceof Element)) return null;
      return target.closest<HTMLElement>(INTERACTIVE_SELCTOR);
    };

    const isDisabled = (e : HTMLElement) => e.matches(":disabled") || e.getAttribute("aria-disabled") === "true";

    const onPointerOver = (e : PointerEvent) => {
      if(e.pointerType === "touch") return;
      const element = findInterractive(e.target);
      if(!element || isDisabled(element)) return;

      if(e.relatedTarget instanceof Node  && element.contains(e.relatedTarget)) return;


      let tapIndex = Math.floor(Math.random() * tapPools.length);
      if(tapPools.length > 1 && tapIndex === previosTap) {
        tapIndex = (tapIndex + 1 + Math.floor(Math.random() * (tapPools.length - 1))) % tapPools.length;
      } 
      previosTap = tapIndex;
      play(tapPools[tapIndex]);
    };

    const onClick = (e : MouseEvent) => {
      const element = findInterractive(e.target);
      if(!element || isDisabled(element)) return;
      play(selectPool);
    };

    document.addEventListener("pointerover",onPointerOver);
    document.addEventListener("click" , onClick);

    return() => {
      document.removeEventListener("pointerover",onPointerOver);
      document.removeEventListener("click" , onClick);

      [...tapPools , selectPool].forEach((p) => {
        p.voices.forEach(({audio}) => {
          audio.pause();
          audio.removeAttribute("src");
          audio.load();
        });
      });
    };
  },[]); 
}


export default function UiSounds() {
  useUiSounds();
  return null;
}