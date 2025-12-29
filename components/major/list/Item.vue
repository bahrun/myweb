<script lang="ts" setup>
import { read } from 'fs';

defineProps<{
    name: string;
    slug?: string;
    description: string;
    thumbnail: string;
    index: number;
}>();
const self = ref<HTMLElement | null>(null);
const visible = useIsVisible(self, { threshold: 0.6 });
const ready = ref(false);
</script>

<template>
    <div
        ref="self"
        :class="{
            'animate__animated animate__fadeInUp': visible,
            'opacity-0': !visible,
            'lg:animation-delay-none': index % 3 == 0,
            'lg:animation-delay-200': index % 3 == 1,
            'lg:animation-delay-300': index % 3 == 2,
        }"
        class="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition duration-300 group"
        @animationend.self="ready = true"
    >
        <div class="flex flex-col overflow-hidden">
            <img :src="thumbnail" class="object-cover w-full group-hover:scale-105 transition duration-300" />
        </div>
        <div class="bg-white overflow-hidden">
            <div
                class="p-6 flex flex-col items-start"
                :class="{ 'animate__animated animate__slideInDown animate__fast': ready, 'opacity-0': !ready }"
            >
                <h3 class="text-xl font-bold text-gray-900">
                    <NuxtLink
                        v-if="slug"
                        :to="'/jurusan/' + slug"
                        class="hover:text-black hover:underline"
                        target="_blank"
                    >
                        {{ name }}
                    </NuxtLink>
                    <template v-else>{{ name }}</template>
                </h3>
                <p class="mt-3 text-gray-500 text-sm">
                    {{ description }}
                </p>
            </div>
        </div>
    </div>
</template>

<style scoped></style>
