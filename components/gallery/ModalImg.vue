<script lang="ts" setup>
const props = defineProps<{
    label: string;
    url: string;
}>();

const img = ref<HTMLImageElement>();
const loaded = ref(false);

onMounted(() => {
    if (img.value?.complete) {
        loaded.value = true;
    } else {
        img.value?.addEventListener('load', () => {
            loaded.value = true;
        });
    }
});
</script>

<template>
    <div v-show="loaded" class="rounded-lg overflow-hidden">
        <img class="w-full h-auto max-w-screen-lg" :src="url" :alt="label" ref="img" />
    </div>
    <div v-if="!loaded" class="leading-none">
        <Icon name="bx-loader-alt" class="!text-white text-6xl animate-spin" />
    </div>
</template>

<style scoped></style>
