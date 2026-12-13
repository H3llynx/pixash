<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import SashaPixie from '../assets/sasha-pixie.png';
import Header from '../components/Header.vue';
import { useMedia } from '../composables/useMedia.ts';
import AuthForm from '../features/user/components/AuthForm.vue';
import { ROUTES } from '../router/config.ts';

const { isMd } = useMedia();
const { t } = useI18n();
</script>

<template>
    <Header />
    <section class="m-auto max-w-full py-2 bg-bg-rgba-2 rounded-2xl">
        <AuthForm />
    </section>
    <img :src="SashaPixie" alt="" class="fixed h-full w-full bottom-0 -z-1 object-cover" />
    <RouterLink v-if="!isMd" :to="ROUTES.landing"
        class="sticky bottom-0 text-sm bg-accent-softer text-grey-dark w-full text-center p-0.5">
        {{ t("common.text.about") }} 🐾
    </RouterLink>
</template>

<style scoped>
:deep(label p) {
    color: var(--color-text-softer);
}

:deep(select) {
    background: var(--color-bg-rgba-2);
}
</style>