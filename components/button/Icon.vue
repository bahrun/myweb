<script lang="ts" setup>
defineProps<{
    icon: string;
}>();
const emit = defineEmits<{
    (e: 'click'): void;
}>();
</script>

<template>
    <button class="leading-none rounded-lg p-1" @click="emit('click')">
        <Icon :name="icon" class="!text-white" />
    </button>
</template>

<style scoped></style>
