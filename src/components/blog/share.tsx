"use client";
import { Check, Link2 } from "lucide-react";
import { useState } from "react";
export function Share() {
  const [state, set] = useState<"idle" | "done" | "manual">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      set("done");
      setTimeout(() => set("idle"), 2500);
    } catch {
      set("manual");
    }
  }
  if (state === "manual")
    return (
      <input
        aria-label="Selecione e copie o link"
        className="manual-link"
        onFocus={(event) => event.currentTarget.select()}
        readOnly
        value={window.location.href}
      />
    );
  return (
    <button
      type="button"
      aria-live="polite"
      className="copy-link"
      onClick={copy}
    >
      {state === "done" ? (
        <>
          <Check size={17} />
          Link copiado
        </>
      ) : (
        <>
          <Link2 size={17} />
          Copiar link
        </>
      )}
    </button>
  );
}
