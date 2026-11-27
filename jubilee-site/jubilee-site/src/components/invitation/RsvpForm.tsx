import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";

import { ATTENDANCE_OPTIONS, rsvpSchema, rsvpWhatsAppUrl } from "@/lib/rsvp";

/** No server involved: the reply becomes a ready WhatsApp message to the host. */
export function RsvpForm() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("");
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = rsvpSchema.safeParse({ name, attendance });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Мәліметтерді тексеріңіз");
      return;
    }
    setError(null);
    const url = rsvpWhatsAppUrl(parsed.data);
    // Opened directly inside the tap so browsers do not block it as a pop-up.
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = url;
    setSentUrl(url);
  }

  if (sentUrl) {
    return (
      <div className="flex flex-col items-center gap-4 py-6" role="status">
        <span className="grid size-16 place-items-center rounded-full border border-gold text-primary">
          <Check aria-hidden="true" className="size-7" strokeWidth={1.5} />
        </span>
        <p className="font-script text-3xl text-primary">Рақмет!</p>
        <p className="text-sm font-semibold leading-relaxed tracking-[0.14em]">
          WHATSAPP-ТА ХАБАРЛАМАНЫ ЖІБЕРІҢІЗ
        </p>
        <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="btn-pill">
          WHATSAPP-ТЫ АШУ
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-[20rem] text-left" noValidate>
      <label htmlFor="rsvp-name" className="block text-xs font-bold tracking-[0.18em]">
        ЕСІМІҢІЗ
      </label>
      <input
        id="rsvp-name"
        name="name"
        type="text"
        autoComplete="name"
        maxLength={100}
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="field-line mt-2"
      />

      <fieldset className="mt-8 space-y-4">
        <legend className="sr-only">Қатысуыңыз</legend>
        {ATTENDANCE_OPTIONS.map((option) => (
          <label key={option.value} className="flex cursor-pointer items-center gap-3">
            <input
              type="radio"
              name="attendance"
              value={option.value}
              checked={attendance === option.value}
              onChange={() => setAttendance(option.value)}
              className="radio-gold"
            />
            <span className="text-sm font-semibold tracking-[0.1em]">{option.label}</span>
          </label>
        ))}
      </fieldset>

      {error && (
        <p role="alert" className="mt-5 text-sm font-semibold text-destructive">
          {error}
        </p>
      )}

      <div className="mt-8 text-center">
        <button type="submit" className="btn-pill min-w-40">
          ЖІБЕРУ
        </button>
      </div>
    </form>
  );
}
