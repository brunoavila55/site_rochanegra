"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { fotos } from "@/content/loja";
export function Gallery() {
  const [current, set] = useState<number | null>(null);
  const origin = useRef<HTMLButtonElement>(null);
  const start = useRef<number | null>(null);
  const [file, title, alt] = fotos[current ?? 0];
  const move = (dir: number) =>
    set((i) => ((i ?? 0) + dir + fotos.length) % fotos.length);
  return (
    <section id="galeria" className="chapter gallery">
      <div className="wrap">
        <div className="heading" data-reveal="">
          <span className="kicker">Galeria</span>
          <h2>Memória da Loja</h2>
        </div>
        <Dialog
          open={current !== null}
          onOpenChange={(open) => {
            if (!open) set(null);
          }}
        >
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
