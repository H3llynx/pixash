import { useI18n } from "vue-i18n";
import type { VetExtended } from "../types";
import { downloadFile, escapeText, slugify } from "../utils";

export const useShareVet = () => {
    const { t } = useI18n();

    const buildVetVCard = (vet: VetExtended) => {
        const address = [
            "",
            "",
            escapeText([vet.address1, vet.address2].filter(Boolean).join(" ")),
            escapeText(vet.city),
            "",
            escapeText(vet.postCode),
            "",
        ].join(";");

        const note = [vet.hours && `${t('vet.label.hours')}: ${vet.hours}`, vet.notes]
            .filter(Boolean)
            .join("\n");

        const lines = [
            "BEGIN:VCARD",
            "VERSION:3.0",
            `FN:${escapeText(vet.name)}`,
            `N:${escapeText(vet.name)};;;;`,
            `ADR;TYPE=work:${address}`,
            vet.phone?.trim() && `TEL;TYPE=work,voice:${vet.phone.trim()}`,
            vet.email?.trim() && `EMAIL;TYPE=work:${vet.email.trim()}`,
            note && `NOTE:${escapeText(note)}`,
            "END:VCARD",
        ].filter(Boolean);

        return lines.join("\r\n");
    };

    const shareVet = async (vet: VetExtended) => {
        const file = new File([buildVetVCard(vet)], `${slugify(vet.name)}.vcf`, {
            type: "text/vcard;charset=utf-8",
        });

        if (navigator.canShare?.({ files: [file] })) {
            try {
                await navigator.share({ files: [file], title: vet.name });
                return;
            } catch (error) {
                if ((error as DOMException).name === "AbortError") return;
            }
        }

        downloadFile(file);
    };

    return { shareVet };
};