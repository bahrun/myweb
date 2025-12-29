<script lang="ts" setup>
const props = defineProps<{
    url: string;
}>();

const loaded = ref(false);
const img = ref<HTMLImageElement>();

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
    <Transition name="fade">
        <div v-if="!loaded" class="bg-slate-200 h-full w-full flex justify-center items-center absolute">
            <Icon name="bx-loader-alt" class="text-smkth-yellow text-6xl animate-spin" />
        </div>
    </Transition>
    <img :src="url" ref="img" />
</template>

<style scoped></style>
