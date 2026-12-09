import { tsToDate } from "../../../utils";
import { i18n } from "../../language/config/i18n";
import { usePets } from "../../pets/composables/usePets";
import type { PetEvent } from "../types";
import { getEventTitle, getMapLink } from "../utils";

export const useUserCalendar = () => {
    const { pets, vets } = usePets();
    const { t, locale } = i18n.global;

    type ICSEvent = {
        date: string;
        title: string;
        notes: string;
        location: string | undefined;
        url: string | undefined;
        uid: string;
        stamp: string;
    };

    const escapeIcsText = (value: string) =>
        value
            .replace(/\\/g, "\\\\")
            .replace(/;/g, "\\;")
            .replace(/,/g, "\\,")
            .replace(/\r?\n/g, "\\n");

    const toICSDateTime = (date: Date) => {
        const pad = (n: number) => String(n).padStart(2, "0");
        return (
            `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}` +
            `T${pad(date.getHours())}${pad(date.getMinutes())}00`
        );
    };

    const buildTimedEvent = ({ date, title, notes, location, url, uid, stamp }: ICSEvent) => {
        const [day, time] = date.split("T");
        const [year, month, dayNumber] = day.split("-").map(Number);
        const [hour, minute] = time.split(":").map(Number);
        const start = new Date(year, month - 1, dayNumber, hour, minute);
        const end = new Date(start.getTime() + 60 * 60 * 1000);

        return [
            "BEGIN:VEVENT",
            `UID:${uid}`,
            `DTSTAMP:${stamp}`,
            `DTSTART:${toICSDateTime(start)}`,
            `DTEND:${toICSDateTime(end)}`,
            `SUMMARY:${title}`,
            notes && `DESCRIPTION:${escapeIcsText(notes)}`,
            location && `LOCATION:${escapeIcsText(location)}`,
            url && `URL:${url}`,
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            `DESCRIPTION:${title}`,
            "TRIGGER:-PT1H",
            "END:VALARM",
            "END:VEVENT",
        ].filter(Boolean);
    };

    const buildAllDayEvent = ({ date, title, notes, location, url, uid, stamp }: ICSEvent) => {
        const [year, month, dayNumber] = date.split("-").map(Number);
        const end = new Date(Date.UTC(year, month - 1, dayNumber + 1))
            .toISOString()
            .slice(0, 10)
            .replaceAll("-", "");
        return [
            "BEGIN:VEVENT",
            `UID:${uid}`,
            `DTSTAMP:${stamp}`,
            `DTSTART;VALUE=DATE:${date.replaceAll("-", "")}`,
            `DTEND;VALUE=DATE:${end}`,
            `SUMMARY:${title}`,
            notes && `DESCRIPTION:${escapeIcsText(notes)}`,
            location && `LOCATION:${escapeIcsText(location)}`,
            url && `URL:${url}`,
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            `DESCRIPTION:${title}`,
            `TRIGGER:PT9H`,
            "END:VALARM",
            "END:VEVENT",
        ].filter(Boolean);
    };

    const downloadIcs = (ics: string) => {
        const blob = new Blob([ics], {
            type: "text/calendar;charset=utf-8",
        });

        const url = URL.createObjectURL(blob);
        const link = Object.assign(document.createElement("a"), {
            href: url,
            download: "event.ics",
        });

        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    };

    const buildAndDownloadIcs = (event: PetEvent) => {
        const pet = pets.value.find((p) => p.id === event.petId);
        if (!pet) return;
        const isVisit = event.eventType === "visit";
        const ts = isVisit ? event.date : event.dueOn;
        const date = tsToDate(ts, isVisit ? "datetime" : "input") as string;
        const registeredVet = vets.value.find((v) => v.id === event.vet);
        const vetName = registeredVet?.name ?? event.vet;
        const vetLocation = registeredVet
            ? [registeredVet.address1, registeredVet.address2, registeredVet.postCode, registeredVet.city]
                .map((value) => value?.trim())
                .filter(Boolean)
                .join(", ")
            : undefined;
        const mapLink = registeredVet ? getMapLink(registeredVet) : undefined;
        const notes = [isVisit && `${t("health.vet.visitForm.vet")}: ${vetName}`, event.notes]
            .filter(Boolean)
            .join("\n");
        const title = escapeIcsText(`${getEventTitle(event, pet)} · ${pet.name}`);
        const uid = `${event.id}@pixash`;
        const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

        const eventLines = isVisit
            ? buildTimedEvent({ date, title, notes, location: vetLocation, url: mapLink, uid, stamp })
            : buildAllDayEvent({ date, title, notes, location: vetLocation, url: mapLink, uid, stamp });

        const ics = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            `PRODID:-//Pixash//Health//${locale.value.toUpperCase()}`,
            ...eventLines,
            "END:VCALENDAR",
        ].join("\r\n");

        downloadIcs(ics);
    };

    return {
        buildAndDownloadIcs,
    };
};