<script setup lang="ts">
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from '@lucide/vue';
import { computed, inject, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import Input from '../../../../components/Input.vue';
import Selector from '../../../../components/Selector.vue';
import { usePets } from '../../../pets/composables/usePets';
import { catBodyRegions, dogBodyRegions } from '../../../pets/config.ts';
import { useBodyMap } from '../../composables/useBodyMap';
import type { LumpPosition } from '../../types';
import { getNearestBodyRegion } from '../../utils.ts';
import CatSilhouette from './silhouettes/CatSilhouette.vue';
import DogSilhouette from './silhouettes/DogSilhouette.vue';

const { selectedPet, selectedLump, selectLump } = usePets();
const { t } = useI18n();

const readonly = inject("readonly", ref(false));
const model = defineModel<LumpPosition>({ required: true });

const {
    svgRef,
    wrapperStyle,
    pin,
    locationText,
    canZoomIn,
    canZoomOut,
    zoom,
    placePin,
    select,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    panBy,
    isDragging,
    currentZoom,
    containerRef
} = useBodyMap(model, readonly);

const mapRefs = [svgRef, pin, containerRef];
void mapRefs;

const silhouette = computed(() =>
    selectedPet.value?.species === 'cat' ? CatSilhouette : DogSilhouette
);

const bodyRegions = computed(() => {
    const regions = selectedPet.value?.species === 'cat' ? catBodyRegions : dogBodyRegions;
    return regions.filter((region, index) =>
        regions.findIndex(other => other.id === region.id) === index
    );
});

const selectedId = computed(() => {
    const { x, y } = model.value;
    if (!selectedPet.value || (!x && !y)) return '';
    return getNearestBodyRegion(selectedPet.value.species as 'dog' | 'cat', x, y).id;
});

const otherLumps = computed(() =>
    selectedPet.value?.lumps.filter(
        lump => lump.id !== selectedLump.value?.id && lump.location.side === model.value.side
    ) ?? []
);

onMounted(() => {
    if (model.value.x || model.value.y) placePin(model.value.x, model.value.y);
});

watch(() => model.value, (newValue) => {
    if (!newValue) return;
    placePin(newValue.x, newValue.y);
});
</script>

<template>
    <div :class="{ 'default-padding': true, 'pt-1': readonly }">
        <div class="bg-bg-rgba border border-border rounded-xl flex flex-col overflow-hidden" ref="containerRef"
            @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="onPointerUp"
            @pointercancel="onPointerUp">
            <p v-if="!readonly" class="p-0.5 text-sm border-b border-border text-text-secondary">
                <strong class="text-text-softer">
                    {{
                        t("health.lumps.form.bodyRegions.instructions.action", {
                            species:
                                t(`pet.species.${selectedPet!.species}`).toLowerCase()
                        })
                    }}
                </strong>
                {{
                    t("health.lumps.form.bodyRegions.instructions.detail")
                }}
            </p>
            <div class="relative">
                <div :class="{
                    'body-map': true, 'default-transition': !isDragging,
                    'cursor-grab': !isDragging && currentZoom > 1,
                    'cursor-grabbing': isDragging
                }" :style="wrapperStyle">
                    <svg ref="svgRef" viewBox="0 150 1024 700" preserveAspectRatio="xMidYMid meet" fill="currentColor"
                        @click="select">
                        <component :is="silhouette" />
                        <circle v-if="!readonly && (model.x || model.y)" :cx="model.x" :cy="model.y"
                            :r="14 / currentZoom" fill="none" stroke="#ea6a6a" :stroke-width="3 / currentZoom"
                            aria-hidden="true" class="pin-ring animate-ping" />
                        <circle ref="pin" cx="0" cy="0" r="0" fill="#ea6a6a" stroke="#fff" stroke-width="3" />
                        <g v-for="lump in otherLumps" :key="lump.id" :class="{ 'lump-marker cursor-pointer': readonly }"
                            :role="readonly ? 'button' : undefined" :tabindex="readonly ? 0 : undefined"
                            :aria-label="readonly ? t('common.a11y.goToItem', { item: lump.title }) : undefined"
                            @click.stop="readonly && selectLump(lump.id)"
                            @keydown.enter="readonly && selectLump(lump.id)"
                            @keydown.space.prevent="readonly && selectLump(lump.id)">
                            <title v-if="readonly">{{ lump.title }}</title>
                            <circle class="lump-halo" :cx="lump.location.x" :cy="lump.location.y" :r="22 / currentZoom"
                                aria-hidden="true" />
                            <circle class="lump-dot" :cx="lump.location.x" :cy="lump.location.y" :r="10 / currentZoom"
                                fill="transparent" stroke="rgba(255, 255, 255, 0.35)"
                                :stroke-width="2.5 / currentZoom" />
                        </g>
                    </svg>
                </div>
                <div class="absolute bottom-0.5 right-0.5 flex flex-col gap-0.25" role="group"
                    :aria-label="t('health.lumps.form.bodyMapControls.zoomLabel')" @pointerdown.stop>
                    <button type="button" class="controls-btn bg-border"
                        :aria-label="t('health.lumps.form.bodyMapControls.zoomIn')" :disabled="!canZoomIn"
                        @click="zoom(1.3)">+</button>
                    <button type="button" class="controls-btn bg-border"
                        :aria-label="t('health.lumps.form.bodyMapControls.zoomOut')" :disabled="!canZoomOut"
                        @click="zoom(0.77)">−</button>
                </div>
                <div v-if="canZoomOut" class="grid grid-cols-3 absolute bottom-0.5 left-0.5 gap-[3px] items-center"
                    role="group" :aria-label="t('health.lumps.form.bodyMapControls.panLabel')" @pointerdown.stop>
                    <button type="button" class="controls-btn bg-border-light border border-border filter-blur"
                        :aria-label="t('health.lumps.form.bodyMapControls.panLeft')" @click="panBy(30, 0)">
                        <ChevronLeft :size="16" />
                    </button>
                    <div class="flex flex-col gap-1.5">
                        <button type="button" class="controls-btn bg-border-light border border-border filter-blur"
                            :aria-label="t('health.lumps.form.bodyMapControls.panUp')" @click="panBy(0, 30)">
                            <ChevronUp :size="16" />
                        </button>
                        <button type="button" class="controls-btn bg-border-light border border-border filter-blur"
                            :aria-label="t('health.lumps.form.bodyMapControls.panDown')" @click="panBy(0, -30)">
                            <ChevronDown :size="16" />
                        </button>
                    </div>
                    <button type="button" class="controls-btn bg-border-light border border-border filter-blur"
                        :aria-label="t('health.lumps.form.bodyMapControls.panRight')" @click="panBy(-30, 0)">
                        <ChevronRight :size="16" />
                    </button>
                </div>
            </div>
            <p v-if="locationText" class="text-sm text-accent p-0.5 border-t border-border">{{ locationText }}
            </p>
        </div>
        <Selector v-if="!readonly" :legend="t('health.lumps.form.bodyRegions.instructions2')"
            class="region-radios px-0 mt-1">
            <Input v-for="region in bodyRegions" :key="region.id" type="radio" name="body-region" :value="region.id"
                :label="t(`health.lumps.form.bodyRegions.${region.id}`)" @change="placePin(region.x, region.y)"
                :model-value="selectedId" />
        </Selector>
    </div>
</template>

<style scoped>
.body-map {
    width: 100%;
    max-width: 380px;
    height: 260px;
    padding: 1rem;
    margin: auto;

    svg {
        display: block;
        width: 100%;
        height: 100%;
        color: #454c42;
    }
}

.controls-btn {
    width: 1.75rem;
    aspect-ratio: 1/1;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;

    &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }
}

.lump-halo,
.lump-dot {
    transform-box: fill-box;
    transform-origin: center;
    transition: 0.2s ease;
}

.lump-halo {
    fill: #ffffff;
    opacity: 0;
    transform: scale(0.4);
    pointer-events: none;
}

.lump-marker:hover .lump-halo,
.lump-marker:focus-visible .lump-halo {
    opacity: 0.25;
    transform: scale(1);
}

.lump-marker:hover .lump-dot,
.lump-marker:focus-visible .lump-dot {
    fill: #e1e7e8;
    stroke: #fff;
    transform: scale(1.2);
}

.region-radios p::first-letter {
    text-transform: uppercase;
}

.region-radios :deep(legend) {
    text-transform: lowercase;
    font-weight: normal;

    &::first-letter {
        text-transform: uppercase;
    }
}

.pin-ring {
    transform-box: fill-box;
    transform-origin: center;
}
</style>