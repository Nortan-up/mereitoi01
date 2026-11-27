import { z } from "zod";

export const ATTENDANCE_OPTIONS = [
  { value: "coming", label: "КЕЛЕМІН" },
  { value: "not_coming", label: "ӨКІНІШКЕ ОРАЙ ҚАТЫСА АЛМАЙМЫН" },
] as const;

export const rsvpSchema = z.object({
  name: z.string().trim().min(1, "Есіміңізді жазыңыз").max(100, "Есім тым ұзын"),
  attendance: z.enum(["coming", "not_coming"], {
    message: "Жауабыңызды таңдаңыз",
  }),
});

export type RsvpInput = z.infer<typeof rsvpSchema>;

/** WhatsApp number that receives guest replies, digits only (international format). */
export const RSVP_WHATSAPP_NUMBER = "77751371817";

/** The ready-made message a guest sends: their name and the answer they picked. */
export function rsvpMessage(input: RsvpInput): string {
  const answer = ATTENDANCE_OPTIONS.find((o) => o.value === input.attendance)?.label ?? "";
  return [
    "Сәлеметсіз бе! Мерейтойға шақыруға жауабым:",
    `Есімім: ${input.name}`,
    `Жауабым: ${answer}`,
  ].join("\n");
}

export function rsvpWhatsAppUrl(input: RsvpInput): string {
  return `https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(rsvpMessage(input))}`;
}
