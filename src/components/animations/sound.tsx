"use client";
import { useRef, useEffect, useState } from "react";
export function Sound() {
  const audio = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );
  async function toggle() {
    try {
      if (!audio.current) {
        const ctx = (audio.current = new AudioContext());
        const volume = ctx.createGain();
        volume.gain.setValueAtTime(0, ctx.currentTime);
        volume.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 1.8);
        volume.connect(ctx.destination);
        // A quiet open chord with slowly drifting overtones.
        [110, 164.81, 220.28, 329.63, 440, 493.88].forEach((f, i) => {
          const tone = ctx.createOscillator(),
            pulse = ctx.createOscillator(),
            gain = ctx.createGain(),
            depth = ctx.createGain();
          tone.frequency.value = f;
          pulse.frequency.value = 0.029 + i * 0.012;
          gain.gain.value = 0.45 / (1 + i);
          depth.gain.value = gain.gain.value * 0.94;
          pulse.connect(depth).connect(gain.gain);
          tone.connect(gain).connect(volume);
          tone.start();
          pulse.start();
        });
      }
      if (playing) await audio.current.suspend();
      else await audio.current.resume();
      setPlaying(!playing);
    } catch {
      setFailed(true);
    }
  }
  return (
    <button
      type="button"
      className="sound"
      disabled={failed}
      onClick={toggle}
      aria-label={
        failed
          ? "Som indisponível"
          : playing
            ? "Desativar som ambiente"
            : "Ativar som ambiente"
      }
      aria-pressed={playing}
    >
      <span className="sound-icon">
        {[6, 13, 20, 11, 16, 8].map((h, i) => (
          <i key={i} style={{ height: h, animationDelay: -i * 0.3 + "s" }} />
        ))}
      </span>
      <span>
        {failed ? "Som indisponível" : playing ? "Desativar som" : "Ativar som"}
      </span>
    </button>
  );
}
