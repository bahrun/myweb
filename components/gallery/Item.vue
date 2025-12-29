<script lang="ts" setup>
defineProps<{
    label: string;
    url?: string;
}>();
const emit = defineEmits<{
    (e: 'click', ...args: any[]): void;
}>();

const img = ref<HTMLImageElement>();
const loaded = ref<boolean>(false);

onMounted(() => {
    if (img.value?.complete) {
        loaded.value = true;
    } else {
        img.value?.addEventListener('load', () => {
            loaded.value = true;
        });
    }
});

const self = ref<HTMLElement | null>(null);
const visible = useIsVisible(self, { threshold: 0.6 });
</script>

<template>
    <li
        ref="self"
        v-if="url"
        @click="emit('click')"
        tabindex="0"
        :style="{ animationDelay: Math.random() * 300 + 'ms' }"
        :class="[visible ? 'animate__animated animate__zoomIn animate__fast' : 'opacity-0']"
        class="rounded-lg overflow-hidden relative cursor-pointer border-2 aspect-video"
    >
        <img v-show="loaded" class="transition duration-300 w-full" :src="url" :alt="label" ref="img" lazy />
        <div v-show="loaded" class="absolute inset-0 bg-black/40 opacity-0 transition duration-300">
            <div class="flex items-end h-full p-4">
                <h3 class="text-white font-sans text-sm font-bold">{{ label }}</h3>
            </div>
        </div>
        <template v-if="!loaded">
            <div class="bg-slate-200 h-full flex justify-center items-center">
                <Icon name="bx-loader-alt" class="text-smkth-yellow text-6xl animate-spin" />
            </div>
        </template>
    </li>
</template>

<style scoped>
li:focus > div,
li:hover > div {
    @apply opacity-100;
}
li:focus > img,
li:hover > img {
    @apply scale-105;
}
</style>
