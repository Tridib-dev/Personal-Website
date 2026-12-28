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


