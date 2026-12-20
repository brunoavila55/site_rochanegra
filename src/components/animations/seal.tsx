"use client";
import { loja } from "@/content/loja";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Geometry } from "@/components/ui/geometry";
const Medal = dynamic(() => import("@/components/three/medal"), { ssr: false });
export function Seal({ active }: { active: boolean }) {
  const [show, setShow] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const ready = useCallback(() => setLoaded(true), []);
  useEffect(() => {
    const media = matchMedia(
      "(min-width: 960px) and (prefers-reduced-motion: no-preference) and (pointer: fine)",
    );
    const check = () => {
      if (!media.matches) {
        setShow(false);
        setLoaded(false);
        return;
      }
      const gl = document
        .createElement("canvas")
        .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      if (gl) {
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        setShow(true);
      }
    };
    const id = setTimeout(check, 1600);
    media.addEventListener("change", check);
    return () => {
      clearTimeout(id);
      media.removeEventListener("change", check);
    };
  }, []);
  return (
    <div className="seal" aria-hidden="true">
      <Geometry />
      <div className="floating">
        <Image
          src={loja.logo}
          alt=""
          width={200}
          height={200}
          fetchPriority="high"
          loading="eager"
          unoptimized
          style={{ opacity: loaded ? 0 : 1 }}
        />
        {show && (
          <div className="webgl">
            <Medal active={active} ready={ready} />
          </div>
        )}
      </div>
    </div>
  );
}
