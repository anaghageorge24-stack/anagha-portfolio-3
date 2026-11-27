'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const intro = "Hi, I'm Anagha! I'm a recent graduate looking for a job in:";
const roles = ['QC Analyst', 'Laboratory Analyst', 'Quality Assurance'];

const maleNames = /\b(male|david|mark|james|daniel|alex|fred|george|rishi|ravi|thomas|oliver|arthur|lee|guy|ryan|liam|brian|eric|aaron|gordon|bruce|junior|diego|jorge)\b/i;
const femaleNames = ['google uk english female', 'karen', 'natasha', 'catherine', 'tessa', 'serena', 'samantha', 'moira', 'susan', 'hazel', 'zira', 'jenny', 'aria', 'sonia', 'libby', 'fiona', 'veena', 'kate', 'victoria', 'allison', 'ava', 'google us english', 'female'];

// Picks a female English voice from those installed on the visitor's device.
function pickFemaleVoice() {
  const voices = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang) && !maleNames.test(v.name));
  const score = (v) => {
    const name = v.name.toLowerCase();
    const i = femaleNames.findIndex((f) => name.includes(f));
    return (i >= 0 ? 100 - i : 0) + (/en[-_]au/i.test(v.lang) ? 15 : 0);
  };
  return voices.sort((a, b) => score(b) - score(a))[0] || null;
}

// Positions of the blink and mouth frames, as a percentage of the figure image.
const blinkPos = { left: '33.433%', top: '7.066%', width: '32.239%' };
const mouthPos = { left: '41.194%', top: '11.538%', width: '17.313%' };

export default function TalkingAvatar() {
  const [typed, setTyped] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [mouth, setMouth] = useState(0); // 0 closed smile, 1 small, 2 wide
  const [voiceOn, setVoiceOn] = useState(false);
  const [reduced, setReduced] = useState(false);
  const run = useRef(0);

  useEffect(() => {
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
  }, []);

  const typing = typed < intro.length;
  const talking = typing || voiceOn;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true);
      setTyped(intro.length);
    }
  }, []);

  useEffect(() => {
    if (!typing) return;
    const t = setTimeout(() => setTyped((n) => n + 1), 38);
    return () => clearTimeout(t);
  }, [typed, typing]);

  useEffect(() => {
    if (typing || reduced) return;
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2200);
    return () => clearInterval(t);
  }, [typing, reduced]);

  useEffect(() => {
    if (!talking || reduced) {
      setMouth(0);
      return;
    }
    const t = setInterval(() => setMouth(1 + Math.round(Math.random())), 120);
    return () => clearInterval(t);
  }, [talking, reduced]);

  const replay = useCallback((withVoice) => {
    run.current += 1;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setVoiceOn(false);
    setRoleIndex(0);
    setTyped(0);
    if (!withVoice) return;
    const id = run.current;
    const speak = () => {
      if (!('speechSynthesis' in window)) return;
      const u = new SpeechSynthesisUtterance(`${intro} ${roles.join(', ')}.`);
      const voice = pickFemaleVoice();
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang;
      } else {
        u.lang = 'en-AU';
      }
      u.pitch = 1.1;
      u.rate = 0.98;
      u.onstart = () => run.current === id && setVoiceOn(true);
      u.onend = () => run.current === id && setVoiceOn(false);
      u.onerror = () => run.current === id && setVoiceOn(false);
      window.speechSynthesis.speak(u);
    };
    // If you add your own recording at public/avatar/intro.mp3, it plays instead of the computer voice.
    const audio = new Audio('/avatar/intro.mp3');
    audio.onplaying = () => run.current === id && setVoiceOn(true);
    audio.onended = () => run.current === id && setVoiceOn(false);
    audio.onerror = speak;
    audio.play().catch(speak);
  }, []);

  return (
    <div className="relative flex flex-col items-center lg:items-end">
      <div className="relative z-10 mb-4 w-full max-w-sm rounded-2xl border border-line bg-surface/90 p-4 backdrop-blur sm:p-5 lg:absolute lg:-left-56 lg:top-[8%] lg:mb-0 lg:w-72">
        <span className="absolute -bottom-2 left-10 hidden h-4 w-4 rotate-45 border-b border-r border-line bg-surface lg:left-auto lg:right-[-8px] lg:top-10 lg:bottom-auto lg:block lg:border-b-0 lg:border-l-0 lg:border-r lg:border-t" aria-hidden="true" />
        <span className="sr-only">{intro} {roles.join(', ')}.</span>
        <p aria-hidden="true" className="min-h-[3.4rem] leading-relaxed sm:text-lg">{intro.slice(0, typed)}</p>
        <p aria-hidden="true" className="mt-1 min-h-[2.25rem] font-display text-3xl tracking-wide text-accent">
          {!typing && <span key={roleIndex} className="role-swap inline-block">{roles[roleIndex]}</span>}
        </p>
        <div className="mt-3 flex gap-2 text-xs">
          <button type="button" onClick={() => replay(false)} className="rounded border border-line px-3 py-1.5 text-muted transition-colors hover:border-accent hover:text-ink">Replay</button>
          <button type="button" onClick={() => replay(true)} className="rounded border border-line px-3 py-1.5 text-muted transition-colors hover:border-accent hover:text-ink">Play with voice</button>
        </div>
      </div>

      <div className="figure-sway relative" style={{ height: 'min(70svh, 820px)', aspectRatio: '335 / 1118' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/avatar/figure.png" alt="Illustration of Anagha in a navy blazer, white shirt and grey trousers, smiling" className="h-full w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/avatar/blink.png" alt="" aria-hidden="true" className="blink-frame absolute" style={blinkPos} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/avatar/mouth1.png" alt="" aria-hidden="true" className="absolute" style={{ ...mouthPos, visibility: mouth === 1 ? 'visible' : 'hidden' }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/avatar/mouth2.png" alt="" aria-hidden="true" className="absolute" style={{ ...mouthPos, visibility: mouth === 2 ? 'visible' : 'hidden' }} />
      </div>
    </div>
  );
}
