<script lang="ts" setup>
const props = defineProps<{
    headline: string;
    subheadline: string;
}>();

const self = ref(null);
const visible = useIsVisible(self, { threshold: 0.6 });
</script>

<template>
    <div class="py-10 md:max-w-lg lg:max-w-xl" ref="self">
        <h1
            class="text-4xl lg:text-5xl font-bold pt-8"
            :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
        >
            {{ headline }}
        </h1>
        <p class="mt-4 animation-delay-200" :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']">
            {{ subheadline }}
        </p>
    </div>
</template>

<style scoped></style>
