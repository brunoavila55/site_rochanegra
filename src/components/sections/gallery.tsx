"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image, { getImageProps } from "next/image";
import { useInView } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { fotos } from "@/content/loja";
const FlexCarousel = dynamic(
  () => import("@/components/animations/flex-carousel"),
  { ssr: false },
);
const slides = fotos.map(([name, title, alt]) => ({
  // Versão de até 1200 px, suficiente para a textura do carrossel.
  src: getImageProps({
    src: "/images/" + name + ".webp",
    alt: "",
    width: 600,
    height: 400,
    quality: 85,
  }).props.src,
  title,
  alt,
}));

// O mosaico permanece sem WebGL ou com movimento reduzido.
const motionQuery = "(prefers-reduced-motion: reduce)";
let webgl: boolean | undefined;
function supportsWebgl() {
  if (webgl === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    webgl = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl;
}
function subscribe(update: () => void) {
  const media = matchMedia(motionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}
function useCarousel() {
  return useSyncExternalStore(
    subscribe,
    () => !matchMedia(motionQuery).matches && supportsWebgl(),
    () => false,
  );
}

export function Gallery() {
  const carousel = useCarousel();
  const section = useRef<HTMLElement>(null);
  const near = useInView(section, { once: true, margin: "600px 0px" });
  const [active, setActive] = useState(0);
  const [current, set] = useState<number | null>(null);
  const origin = useRef<HTMLButtonElement>(null);
  const start = useRef<number | null>(null);
  const [file, title, alt] = fotos[current ?? 0];
  const move = (dir: number) =>
    set((i) => ((i ?? 0) + dir + fotos.length) % fotos.length);
  return (
    <section id="galeria" ref={section} className="chapter gallery">
      <div className="wrap">
        <div className="heading" data-reveal="">
          <span className="kicker">Galeria</span>
          <h2>Memória da Loja</h2>
        </div>
      </div>
      {carousel && (
        <>
          <div className="flex-stage">
            {near && (
              <FlexCarousel
                items={slides}
                label="Fotos da Loja"
                preset="liquid"
                intro="rise"
                cardHeight={0.68}
                gap={28}
                squeeze={0.2}
                focusOnClick
                captions
                radius={17}
                lensWidth={2}
                lensHeight={1.9}
                bend={0.52}
                reach={0.1}
                liquid={0.55}
                captureWheel={false}
                onChange={setActive}
              />
            )}
          </div>
          <div className="gallery-expand">
            <Button
              variant="outline"
              onClick={(e) => {
                origin.current = e.currentTarget;
                set(active);
              }}
            >
              <Maximize2 size={16} /> Ampliar foto
            </Button>
          </div>
        </>
      )}
      <div className="wrap">
        <Dialog
          open={current !== null}
          onOpenChange={(open) => {
            if (!open) set(null);
          }}
        >
          {!carousel && (
            <div className="mosaic">
              {fotos.map(([name, label, description], i) => (
                <button
                  type="button"
                  key={name}
                  data-mask=""
                  onClick={(e) => {
                    origin.current = e.currentTarget;
                    set(i);
                  }}
                  aria-label={"Ampliar foto — " + label}
                >
                  <Image
                    src={"/images/" + name + ".webp"}
                    fill
                    alt={description}
                    sizes="(max-width: 700px) 95vw, 50vw"
                    quality={85}
                  />
                  <span>
                    <Maximize2 size={18} />
                  </span>
                </button>
              ))}
            </div>
          )}
          <DialogContent
            className="lightbox"
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              origin.current?.focus({ preventScroll: true });
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") move(1);
              if (e.key === "ArrowLeft") move(-1);
            }}
          >
            <div
              className="relative grow"
              onTouchStart={(e) => {
                start.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (start.current !== null) {
                  const d = start.current - e.changedTouches[0].clientX;
                  if (Math.abs(d) > 55) move(Math.sign(d));
                  start.current = null;
                }
              }}
            >
              <Image
                key={file}
                className="transition-image object-contain"
                src={"/images/" + file + ".webp"}
                alt={alt}
                unoptimized
                fill
              />
            </div>
            <div className="caption">
              <Button
                variant="icon"
                aria-label="Foto anterior"
                onClick={() => move(-1)}
              >
                <ChevronLeft />
              </Button>
              <DialogTitle aria-live="polite">
                <span className="kicker">
                  {(current ?? 0) + 1} / {fotos.length}
                </span>
                {title}
              </DialogTitle>
              <Button
                variant="icon"
                aria-label="Próxima foto"
                onClick={() => move(1)}
              >
                <ChevronRight />
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
