<script setup lang="ts">
import { BriefcaseMedical, ChevronLeft, ChevronRight, NotebookPen, Share } from '@lucide/vue';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import Button from '../../../../components/Button.vue';
import { resetState } from '../../../../utils.ts';
import PetTag from '../../../pets/components/PetTag.vue';
import { usePets } from '../../../pets/composables/usePets.ts';
import { useShareVet } from '../../composables/useShareVet.ts';
import type { VetExtended } from '../../types.ts';
import { handleMaps } from '../../utils.ts';
import VetNotes from './VetNotes.vue';
import VetProfileRow from './VetProfileRow.vue';
import VetTypeTag from './VetTypeTag.vue';

const { pets, selectPet, isAddingCare, selectedVet, isUpdatingVet } = usePets();
const { t } = useI18n();
const { shareVet } = useShareVet();

const props = defineProps<{
    vet: VetExtended;
    canMoveEarlier?: boolean;
    canMoveLater?: boolean;
}>();
const emit = defineEmits<{ move: [direction: -1 | 1] }>();

const assignedPets = computed(() => {
    const assignedPetIds = props.vet.assignedPets ?? [];
    return assignedPetIds.length ? pets.value.filter(pet => assignedPetIds.includes(pet.id)) : null;
});

const handleVisit = () => {
    resetState(isAddingCare);
    selectedVet.value = props.vet;
    const assignedPetIds = props.vet.assignedPets ?? [];
    const pet = pets.value.find(p => assignedPetIds.includes(p.id));
    if (pet) selectPet(pet);
    isUpdatingVet.value = false;
    isAddingCare.visit = true;
};

const handleVetUpdate = () => {
    resetState(isAddingCare);
    selectedVet.value = props.vet;
    isUpdatingVet.value = true;
};
</script>

<template>
    <div class="group card card-border w-full md:w-sm shrink-0 text-sm cursor-grab relative">
        <div class="flex items-start gap-0.5 py-1">
            <div class="rounded-xl w-4 h-4 bg-border text-4xl flex shrink-0 justify-center items-center">
                <BriefcaseMedical />
            </div>
            <div class="pl-1 text-text-secondary w-full">
                <div class="flex gap-0.5 items-start justify-between">
                    <h1>{{ vet.name }}</h1>
                    <div class="flex gap-0.25">
                        <Button action="edit" @click="handleVetUpdate" :aria-label="t('common.button.edit')" />
                        <Button @click="shareVet(vet)" variant="tertiary" size="rounded"
                            :aria-label="t('common.button.share')">
                            <Share :size="16" />
                        </Button>
                    </div>
                    <div
                        class="opacity-0 pointer-coarse:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 default-transition flex gap-0.25 absolute -top-0.75 right-0">
                        <Button v-if="canMoveEarlier" variant="tertiary" size="rounded"
                            class="opacity-60 focus:opacity-100 focus:outline-offset-0 hover:opacity-100"
                            :aria-label="t('vet.cta.moveEarlier', { name: vet.name })" @click="emit('move', -1)">
                            <ChevronLeft :size="20" />
                        </Button>
                        <Button v-if="canMoveLater" variant="tertiary" size="rounded"
                            class="opacity-60 focus:opacity-100 focus:outline-offset-0 hover:opacity-100"
                            :aria-label="t('vet.cta.moveLater', { name: vet.name })" @click="emit('move', 1)">
                            <ChevronRight :size="20" />
                        </Button>
                    </div>
                </div>
                <div class="flex flex-wrap gap-x-[5px]">
                    <span class="capitalize">{{ vet.address1 }}</span>
                    <span v-if="vet.address2" class="capitalize">{{ vet.address2 }}</span>
                    <span>{{ vet.postCode }}</span>
                    <span class="capitalize">{{ vet.city }}</span>
                </div>
            </div>
        </div>
        <div class="flex gap-0.5 items-center">
            <PetTag v-for="pet in assignedPets" :pet="pet" :key="pet.id" />
            <VetTypeTag v-for="type in vet.types" :type="type" :key="type" />
        </div>
        <VetProfileRow data="email" :vet="vet" />
        <VetProfileRow data="phone" :vet="vet" />
        <VetProfileRow data="hours" :vet="vet" />
        <div class="mt-auto flex flex-col gap-0.5">
            <VetNotes :vet="vet" />
            <div class="flex gap-0.5 pt-1 justify-end">
                <Button variant="tertiary" size="half" @click="handleMaps(vet)">
                    {{ t("vet.cta.maps") }}
                </Button>
                <Button size="half" @click="handleVisit">
                    <NotebookPen :size="20" class="shrink-0" />
                    {{ t("vet.cta.visit") }}
                </Button>
            </div>
        </div>
    </div>
</template>