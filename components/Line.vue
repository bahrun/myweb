<script lang="ts" setup>
const props = defineProps<{
    background?: string;
}>();

const classes = props.background || 'bg-smkth-yellow';
</script>

<template>
    <div class="h-2 w-28" :class="classes"></div>
</template>

<style scoped></style>
