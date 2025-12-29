<script lang="ts" setup>
const props = defineProps<{
    album: string;
}>();
</script>

<template>
    <Transition name="fade" mode="out-in">
        <ul class="text-4xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" :key="album">
            <slot />
        </ul>
    </Transition>
</template>

<style scoped></style>
