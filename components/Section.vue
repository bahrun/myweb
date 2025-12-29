<script lang="ts" setup>
defineProps<{
    title?: string;
    subtitle?: string;
    noLine?: boolean;
}>();
</script>

<template>
    <div class="py-28">
        <Container>
            <div v-if="title" class="flex flex-col items-center mb-16 text-center">
                <h2 class="text-3xl font-bold">
                    {{ title }}
                    <div v-if="subtitle" class="text-xl font-medium mt-2">{{ subtitle }}</div>
                </h2>
                <slot name="head" />
                <Line v-if="!noLine" class="mt-6" />
            </div>
            <div>
                <slot />
            </div>
        </Container>
    </div>
</template>

<style scoped></style>
