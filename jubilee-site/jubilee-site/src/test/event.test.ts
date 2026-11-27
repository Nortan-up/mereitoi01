import { describe, expect, it } from "vitest";

import { EVENT, calendarWeeks, countdownParts, monthName, weekdayName } from "@/lib/event";
import { ATTENDANCE_OPTIONS, rsvpSchema, rsvpWhatsAppUrl } from "@/lib/rsvp";

describe("celebration date", () => {
  it("is Sunday 20 June 2027 at 18:00 Almaty time", () => {
    expect([EVENT.year, EVENT.month, EVENT.day]).toEqual([2027, 6, 20]);
    expect(monthName(EVENT.month)).toBe("Маусым");
    expect(weekdayName(EVENT.year, EVENT.month, EVENT.day)).toBe("Жексенбі");
    expect(new Date(EVENT.startsAt).toISOString()).toBe("2027-06-20T13:00:00.000Z");
  });

  it("puts the 20th in the Sunday column of the June 2027 calendar", () => {
    const weeks = calendarWeeks(2027, 6);
    expect(weeks[0]).toEqual([null, 1, 2, 3, 4, 5, 6]);
    expect(weeks.find((w) => w.includes(20))?.[6]).toBe(20);
    expect(weeks.flat().filter((d) => d !== null)).toHaveLength(30);
  });
});

describe("countdown", () => {
  it("splits the remaining time into days, hours, minutes and seconds", () => {
    const target = Date.parse(EVENT.startsAt);
    const now = target - ((2 * 24 + 3) * 3600 + 4 * 60 + 5) * 1000;
    expect(countdownParts(target, now)).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5 });
  });

  it("stops at zero once the celebration has started", () => {
    const target = Date.parse(EVENT.startsAt);
    expect(countdownParts(target, target + 60_000)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });
});

describe("RSVP answers", () => {
  it("offers only coming and not coming", () => {
    expect(ATTENDANCE_OPTIONS.map((o) => o.label)).toEqual([
      "КЕЛЕМІН",
      "ӨКІНІШКЕ ОРАЙ ҚАТЫСА АЛМАЙМЫН",
    ]);
    for (const attendance of ["coming", "not_coming"]) {
      expect(rsvpSchema.safeParse({ name: "Айгүл", attendance }).success).toBe(true);
    }
  });

  it("rejects a missing name or an unknown choice", () => {
    expect(rsvpSchema.safeParse({ name: "   ", attendance: "coming" }).success).toBe(false);
    expect(rsvpSchema.safeParse({ name: "Айгүл", attendance: "maybe" }).success).toBe(false);
    expect(rsvpSchema.safeParse({ name: "Айгүл", attendance: "with_spouse" }).success).toBe(false);
  });

  it("turns the reply into a WhatsApp message to +7 775 137 1817", () => {
    const url = new URL(rsvpWhatsAppUrl({ name: "Айгүл", attendance: "coming" }));
    expect(url.origin + url.pathname).toBe("https://wa.me/77751371817");
    const text = url.searchParams.get("text") ?? "";
    expect(text).toContain("Айгүл");
    expect(text).toContain("КЕЛЕМІН");
    const declined = new URL(rsvpWhatsAppUrl({ name: "Айгүл", attendance: "not_coming" }));
    expect(declined.searchParams.get("text")).toContain("ӨКІНІШКЕ ОРАЙ ҚАТЫСА АЛМАЙМЫН");
  });
});
