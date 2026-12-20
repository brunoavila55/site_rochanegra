"use client";
import * as Primitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";
export const Dialog = Primitive.Root,
  DialogTitle = Primitive.Title,
  DialogTrigger = Primitive.Trigger,
  DialogClose = Primitive.Close;
export function DialogContent({
  children,
  className,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className="overlay fixed inset-0 z-60 bg-black/80 backdrop-blur-sm" />
      <Primitive.Content
        data-lenis-prevent=""
        aria-describedby={undefined}
        className={cn("panel fixed z-70", className)}
        {...props}
      >
        {children}
        <Primitive.Close
          className="round-btn absolute top-5 right-5"
          aria-label="Fechar"
        >
          <X size={20} />
        </Primitive.Close>
      </Primitive.Content>
    </Primitive.Portal>
  );
}
