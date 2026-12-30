import { Timestamp } from "firebase/firestore";
import { tsToDay } from "../../utils";
import { i18n } from "../language/config/i18n";
import { catBodyRegions, dogBodyRegions, SPECIES } from "../pets/config";
import type { PetExtended } from "../pets/types";
import { getPetIcon } from "../pets/utils";
import { ANTIPARASITE_TYPES, LOG_SUBTYPES, MED_FREQUENCY, PARASITES, TREATMENTCOLORS, VACCINE_TYPES } from "./config";
import type { AntiparasiteLogExtended, AntiparasiteTypes, BodyRegion, LogExtended, LumpCheckExtended, LumpExtended, MedicineDb, OtherLogExtended, PetEvent, TreatmentExtended, VaccineExtended, VaccineTypes, VetExtended, VisitExtended, WeightLogExtended } from "./types";

export const getVaccineTypes = (species: typeof SPECIES[number]["id"] | "default") => {
    if (!species) return;
    const specific = VACCINE_TYPES[species as keyof typeof VACCINE_TYPES] ?? [];
    return [...specific, ...VACCINE_TYPES.default];
};

export const getNextVaccine = (vaccines: VaccineExtended[]) => vaccines
    .filter(vaccine => vaccine.dueOn)
    .sort((a, b) => tsToDay(a.dueOn) - tsToDay(b.dueOn))[0] ?? null;

export const showVaccines = (vaccineType: VaccineTypes["id"][], pet: PetExtended) => {
    const t = i18n.global.t;
    const vaccines = getVaccineTypes(pet.species);
    if (!vaccines) return;
    const labels: string[] = [];
    vaccineType.forEach(type => {
        const vaccine = vaccines.find(t => t.id === type);
        if (vaccine) labels.push(vaccine.label);
    })
    return labels.map(l => t(l)).join(" + ");
};

export const getNextVisit = (visits: VisitExtended[]) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return visits
        .filter(visit => tsToDay(visit.date) >= today.getTime())
        .sort((a, b) => tsToDay(a.date) - tsToDay(b.date))[0] ?? null
};

export const getNextAntiparasitic = (logs: LogExtended[]) => {
    const antiparasiticDue = logs.filter(log => log.type === "antiparasite" && log.dueOn) as AntiparasiteLogExtended[];
    return (
        [...antiparasiticDue].sort((a, b) => tsToDay(a.dueOn!) - tsToDay(b.dueOn!),)[0] ?? null
    );
};

export const getAntiparasites = (species: typeof SPECIES[number]["id"] | "default") => {
    if (!species) return;
    const specific = ANTIPARASITE_TYPES[species as keyof typeof ANTIPARASITE_TYPES] ?? [];
    return [...specific, ...ANTIPARASITE_TYPES.default];
};

export const showAntiparasites = (treated: AntiparasiteTypes["id"][], asList?: boolean) => {
    const locale = i18n.global.locale.value;
    const t = i18n.global.t;
    const labels: string[] = [];
    treated.forEach(parasite => {
        const item = Object.values(PARASITES).find(p => p.id === parasite);
        if (item) labels.push(item.label);
    })
    return asList
        ? labels.map(l => t(l))
        : new Intl.ListFormat(locale).format(labels.map(l => t(l).toLowerCase()));
};

export const getCurrentWeight = (logs: LogExtended[]) => {
    const weightLogs = logs.filter(log => log.type === "weight") as WeightLogExtended[];
    return [...weightLogs].sort((a, b) => b.measuredAt.seconds - a.measuredAt.seconds).at(0)?.weight ?? undefined;
};

export const getTreatmentEndDate = (medication: MedicineDb[]): Timestamp | null => {
    if (medication.some(med => med.noEnd)) return null;
    const endDates = medication
        .map(med => med.endDate)
        .filter(date => date !== null)
        .map(ts => ts!.seconds);

    if (endDates.length === 0) return null;

    return new Timestamp(Math.max(...endDates), 0);
};

export const getStartOfDayAfter = (ts: Timestamp): number => {
    const d = ts.toDate();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 1);
    return d.getTime();
};

const getProgress = (startMs: number, endTimestamp: Timestamp | null): number | null => {
    if (!endTimestamp) return null;
    const now = Date.now();
    const end = getStartOfDayAfter(endTimestamp);
    if (now >= end) return 100;
    if (now <= startMs) return 0;
    const progress = ((now - startMs) / (end - startMs)) * 100;
    return Math.round(Math.min(Math.max(progress, 0), 100));
};

export const getMedicationProgress = (treatment: TreatmentExtended, medication: MedicineDb): number | null =>
    getProgress(treatment.startDate.toMillis(), medication.endDate);

export const getTreatmentProgress = (treatment: TreatmentExtended): number | null =>
    getProgress(treatment.startDate.toMillis(), treatment.endDate);

export const getDailyDose = (frequency: string): number | undefined => {
    const count = MED_FREQUENCY.find(f => f.id === frequency)?.dailyDose;
    return count ?? undefined;
};

export const getIntervalHours = (frequencyId: string): number | undefined => {
    return MED_FREQUENCY.find(f => f.id === frequencyId)?.intervalHours;
};

export const getTreatmentColor = (index: number) => TREATMENTCOLORS[index] ? TREATMENTCOLORS[index % TREATMENTCOLORS.length].rgb : "var(--color-accent)";

export const getTreatmentBackground = (index: number) => TREATMENTCOLORS[index] ? TREATMENTCOLORS[index % TREATMENTCOLORS.length].rgba : "var(--color-border-light)";

export const checkOverlapsMonth = (startDate: Timestamp, endDate: Timestamp | undefined, month: Date
): boolean => {
    const monthStart = new Date(month);
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);
    const monthEnd = new Date(month);
    monthEnd.setMonth(monthEnd.getMonth() + 1);
    monthEnd.setDate(0);
    monthEnd.setHours(23, 59, 59, 999);
    const treatmentStart = startDate.toDate();
    const treatmentEnd = endDate ? endDate.toDate() : new Date(2099, 11, 31);
    return treatmentStart <= monthEnd && treatmentEnd >= monthStart;
};

export const getNearestBodyRegion = (
    species: "dog" | "cat",
    x: number,
    y: number
): BodyRegion => {
    const regions = species === "dog" ? dogBodyRegions : catBodyRegions;
    let nearest = regions[0];
    let bestDist = Infinity;
    for (const r of regions) {
        const d = Math.hypot(r.x - x, r.y - y);
        if (d < bestDist) { bestDist = d; nearest = r; }
    }
    return nearest;
};

export const getRegionLabel = (id: string, lump: LumpExtended) => {
    const t = i18n.global.t;
    return t(`health.lumps.form.bodyRegions.${id}`, {
        side: t(`health.lumps.form.sides.${lump.location.side}`),
        sideF: t(`health.lumps.form.sidesFeminine.${lump.location.side}`),
    })
};

export const getLatestLumpCheckValue = <K extends keyof LumpCheckExtended>(
    checks: LumpCheckExtended[],
    key: K
) => {
    const sorted = [...checks].sort((a, b) => a.date.toMillis() - b.date.toMillis());
    for (let i = sorted.length - 1; i >= 0; i--) {
        if (sorted[i][key] !== undefined) return sorted[i][key];
    }
};

export const handleCall = (vet: VetExtended) => {
    if (!vet.phone) return;
    window.location.href = `tel:${vet.phone.replace(/\s/g, "")}`;
};

export const getMapLink = (vet: VetExtended) => {
    const address = [vet.name, vet.address1, vet.address2, vet.postCode, vet.city]
        .map((value) => value?.trim())
        .filter(Boolean)
        .join(', ');
    return `https://www.google.com/maps/search/${encodeURIComponent(address)}`;
}

export const handleMaps = (vet: VetExtended) => {
    window.open(getMapLink(vet), "_blank", "noreferrer");
};

export const getLogIcon = (log: OtherLogExtended) => {
    if (!log) return;
    return LOG_SUBTYPES.find(s => s.id === log.subtype)?.icon;
}

export const getLogTs = (log: LogExtended) => {
    if (log.type === "antiparasite") return log.givenAt!;
    else if (log.type === "weight") return log.measuredAt;
    else if (log.type === "other") return log.date;
    return;
};

export const fromMm = (mm: number, unit: "cm" | "mm") =>
    unit === "cm" ? Math.round((mm / 10) * 100) / 100 : mm;

export const toMm = (value: number, unit: "cm" | "mm") => unit === "cm" ? value * 10 : value;

export const getEventTitle = (event: PetEvent, pet?: PetExtended) => {
    const t = i18n.global.t;
    if (event.eventType === "vaccine" && pet) return `${getPetIcon(pet)} ${showVaccines(event.types!, pet!)}`;
    if (event.eventType === "visit" && pet) return `${getPetIcon(pet)} ${event.title}`;
    if (event.eventType === "log" && event.type === "antiparasite") return `🐛 ${t("events.antiparasitics")}`;
    return event.title;
};

export const escapeText = (value: string) =>
    value
        .replace(/\\/g, "\\\\")
        .replace(/;/g, "\\;")
        .replace(/,/g, "\\,")
        .replace(/\r?\n/g, "\\n");

export const slugify = (value: string) =>
    value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "vet";

export const downloadFile = (file: File) => {
    const url = URL.createObjectURL(file);
    const link = Object.assign(document.createElement("a"), {
        href: url,
        download: file.name,
    });
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
};