<script lang="ts" setup>
const info = useInformation();
const props = defineProps<{
    data: any;
}>();

const button = {
    text: 'Daftar Sekarang',
    dest: info.value.registration.url,
};
</script>

<template>
    <div class="h-screen relative">
        <HeroCarousel :images="data.backgrounds" />
        <HeroContent :headline="data.headline" :subheadline="data.subheadline" :button="button" />
    </div>
</template>

<style scoped></style>
