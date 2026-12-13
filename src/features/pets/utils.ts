import { STAGE } from "../care/config";
import { i18n } from "../language/config/i18n";
import { catBreeds, dogBreeds, SPECIES } from "./config";
import type { Pet } from "./types";

export const getPetIcon = (pet: Pet) => {
    if (!pet) return;
    return SPECIES.find(s => s.id === pet.species)?.icon;
}

export const prefersKg = (pet: Pet) => {
    if (!pet) return;
    return SPECIES.find(s => s.id === pet.species)?.prefersKg;
}

export const getAge = (pet: Pet) => {
    if (!pet?.birthDate) return;
    const t = i18n.global.t;
    const today = new Date();
    const birthDate = new Date(pet.birthDate);
    let years = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        years--;
    }
    if (years >= 1) {
        return {
            stage: STAGE[1].id,
            text: years === 1 ? t("pet.profile.labels.age.oneYearOld") : t("pet.profile.labels.age.yearsOld", { years })
        };
    }
    let months =
        (today.getFullYear() - birthDate.getFullYear()) * 12 +
        (today.getMonth() - birthDate.getMonth());
    if (today.getDate() < birthDate.getDate()) {
        months--;
    }

    if (months <= 0) {
        return {
            stage: STAGE[0].id,
            text: t("pet.profile.labels.age.lessThanMonth")
        }
    };
    return {
        stage: STAGE[0].id,
        text: months === 1 ? t("pet.profile.labels.age.oneMonthOld") : t("pet.profile.labels.age.monthsOld", { months })
    };
};

export const kgToGrams = (kg: number) => Math.round(kg * 1000);
export const gramsToKg = (g: number) => g / 1000;

export const getBreedOptions = (species: string) => {
    if (species === "dog") return dogBreeds;
    if (species === "cat") return catBreeds;
    return []
};