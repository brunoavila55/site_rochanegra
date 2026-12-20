"use client";
import { useRef, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { schema, message, type ContactData } from "@/lib/contact";
import { loja } from "@/content/loja";
const fields = [
  ["nome", "Nome", 100, "name"],
  ["email", "E-mail", 254, "email"],
  ["assunto", "Assunto", 120, "off"],
  ["mensagem", "Mensagem", 3000, "off"],
] as const;
export function ContactForm({ enabled }: { enabled: boolean }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactData>({ resolver: zodResolver(schema) });
  const trap = useRef<HTMLInputElement>(null),
    start = useRef(0);
  const [feedback, status] = useState("");
  useEffect(() => {
    start.current = Date.now();
  }, []);
  async function submit(data: ContactData) {
    if (!enabled) {
      const url =
        "mailto:" +
        loja.email +
        "?subject=" +
        encodeURIComponent(data.assunto) +
        "&body=" +
        encodeURIComponent(message(data));
      status(
        "Conclua o envio no seu aplicativo de e-mail. Se ele não abrir, escreva para " +
          loja.email +
          ".",
      );
      window.location.assign(url);
      return;
    }
    status("");
    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          website: trap.current?.value,
          elapsed: Date.now() - start.current,
        }),
      });
      if (res.status === 429) {
        status("Limite de tentativas atingido. Tente novamente em 10 minutos.");
        return;
      }
      if (!res.ok || !(await res.json()).ok) throw new Error();
      reset();
      status("Mensagem enviada. Obrigado por entrar em contato.");
    } catch {
      status(
        "Não foi possível enviar. Tente novamente ou escreva para " +
          loja.email +
          ".",
      );
    }
  }
  return (
    <form
      className="contact-form"
      onSubmit={(event) => void handleSubmit(submit)(event)}
      noValidate
    >
      <input
        type="text"
        aria-hidden="true"
        className="hidden"
        name="website"
        ref={trap}
        tabIndex={-1}
        autoComplete="off"
      />
      {fields.map(([name, label, maxLength, autoComplete]) => {
        const props = {
          id: name,
          maxLength,
          autoComplete,
          "aria-invalid": !!errors[name],
          "aria-describedby": errors[name] ? name + "-error" : undefined,
          ...register(name),
          required: true,
        };
        return (
          <div key={name}>
            <label htmlFor={name}>{label}</label>
            {name === "mensagem" ? (
              <textarea {...props} rows={4} />
            ) : (
              <input {...props} type={name === "email" ? "email" : "text"} />
            )}
            {errors[name] && (
              <small id={name + "-error"} role="alert">
                {errors[name]?.message}
              </small>
            )}
          </div>
        );
      })}
      <p>
        {enabled
          ? "Usaremos seus dados para responder à mensagem."
          : "O formulário prepara um rascunho no seu aplicativo de e-mail."}{" "}
        <a href="/privacidade">Política de privacidade</a>
      </p>
      <Button disabled={isSubmitting} type="submit">
        {isSubmitting
          ? "Aguarde…"
          : enabled
            ? "Enviar mensagem"
            : "Preparar e-mail"}
        <Send size={16} />
      </Button>
      <p role="status">{feedback}</p>
    </form>
  );
}
