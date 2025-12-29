<script lang="ts" setup>
defineProps<{
    name: string;
    icon: string;
    description: string;
}>();

const self = ref(null);
const visible = useIsVisible(self, { threshold: 0.6 });
const ready = ref(false);
</script>

<template>
    <div
        class="flex flex-col items-center md:items-start animate__faster"
        :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
        @animationend.self="ready = true"
        ref="self"
    >
        <div :class="[ready ? 'animate__animated animate__zoomIn animate__faster' : 'opacity-0']">
            <Icon :name="icon" class="text-smkth-yellow text-6xl" />
        </div>
        <h3 class="text-xl font-bold mt-6">
            {{ name }}
        </h3>
        <p class="text-sm mt-2 text-center md:text-left">
            {{ description }}
        </p>
    </div>
</template>

<style scoped></style>
