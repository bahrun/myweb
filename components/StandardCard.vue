<script lang="ts" setup>
const props = defineProps<{
    iconUrl: string;
    name: string;
    desc: string;
    index: number;
}>();

const self = ref<HTMLElement | null>(null);
const visible = useIsVisible(self, { threshold: 0.6 });
</script>

<template>
    <li
        ref="self"
        class="p-8 h-full border border-1 border-black/20 bg-white rounded-lg shadow-lg hover:scale-[102%]"
        :style="{
            animationDelay: `${index * 200}ms`,
        }"
        :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
    >
        <div class="grid md:grid-cols-[80px_1fr] text-center md:text-left items-start gap-6">
            <div class="w-full p-2">
                <img class="mx-auto" :src="iconUrl" alt="" />
            </div>
            <div>
                <h3 class="font-bold text-lg">{{ name }}</h3>
                <p class="mt-2 font-medium text-lg">{{ desc }}</p>
            </div>
        </div>
    </li>
</template>

<style scoped></style>
