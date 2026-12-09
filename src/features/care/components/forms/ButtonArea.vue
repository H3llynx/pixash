<script setup lang="ts">
import { CalendarSync, Pen } from '@lucide/vue';
import { useI18n } from 'vue-i18n';
import Button from '../../../../components/Button.vue';
import { useMedia } from '../../../../composables/useMedia.ts';
import { useUserCalendar } from '../../composables/useUserCalendar.ts';
import type { PetEvent } from '../../types.ts';

const { buildAndDownloadIcs } = useUserCalendar();
const { t } = useI18n();
const { isMd } = useMedia();

defineProps<{
    selectedCare: PetEvent | null;
    loading: boolean;
    customCta: string;
}>();

const mode = defineModel();
</script>

<template>
    <div class="flex gap-0.5 flex-col-reverse md:flex-row shrink-0 w-full md:w-max md:ml-auto" v-if="mode === 'edit'">
        <Button type="button" class="w-full md:w-auto" v-if="selectedCare && mode === 'edit'" variant="secondary"
            size="sm" :disabled="loading" @click="mode = 'view'">
            {{ t("common.button.cancel") }}
        </Button>
        <Button size="sm" class="w-full md:w-auto" :disabled="loading">{{ customCta }}</Button>
    </div>
    <template v-if="selectedCare && mode === 'view'">
        <Button :size="isMd ? 'xs' : 'sm'" :aria-label="t('common.button.edit')"
            class="mt-1 md:absolute md:right-0.5 md:bottom-1" @click="mode = 'edit'">
            <Pen v-if="isMd" />
            <span v-else>{{ t("common.button.edit") }}</span>
        </Button>
        <Button v-if="['vaccine', 'visit'].includes(selectedCare.eventType) || selectedCare.type === 'antiparasite'"
            :size="isMd ? 'xs' : 'sm'" variant="tertiary" class="group mt-1 md:absolute md:right-0.5 md:bottom-4.5"
            @click="buildAndDownloadIcs(selectedCare)">
            <CalendarSync />
            <span
                class="flex flex-col whitespace-nowrap default-transition overflow-hidden
           ml-0.5 md:ml-0 md:max-w-0 md:opacity-0 md:max-h-1
           md:group-hover:ml-0.5 md:group-hover:max-w-30 md:group-hover:opacity-100 md:group-hover:max-h-4
           md:group-focus-visible:ml-0.5 md:group-focus-visible:max-w-30 md:group-focus-visible:opacity-100 md:group-focus-visible:max-h-4">
                <span>{{ t("events.ics.title") }}</span>
                <span class="font-normal text-xs">{{ t("events.ics.download") }}</span>
            </span>
        </Button>
    </template>
</template>

<style scoped>
button {
    gap: 0;
}
</style>