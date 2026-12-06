"use client";
import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/** Evening sound recorded at the property. Off until asked for; nothing is downloaded before that. */
export function AmbientSound() {
  const audio = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const toggle = () => {
    const a = audio.current!;
    if (on) { a.pause(); setOn(false); return; }
    a.volume = 0.7;
    a.play().then(() => setOn(true)).catch(() => setOn(false));
  };
  return (
    <>
      <audio ref={audio} src="/media/audio/lake-evening.m4a" loop preload="none" />
      <button type="button" onClick={toggle} aria-pressed={on} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm">
        {on ? <Volume2 className="size-4" strokeWidth={1.4} /> : <VolumeX className="size-4" strokeWidth={1.4} />}{on ? "Evening sound on" : "Play the evening sound"}
      </button>
    </>
  );
}
