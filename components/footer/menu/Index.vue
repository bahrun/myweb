<script lang="ts" setup>
defineProps<{
    title: string;
}>();
</script>

<template>
    <div class="font-medium">
        <div class="text-white uppercase font-bold">{{ title }}</div>
        <ul class="pt-4">
            <slot />
        </ul>
    </div>
</template>

<style scoped></style>
