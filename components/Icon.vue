<script lang="ts" setup>
const props = defineProps<{
    name: string;
    size?: number;
}>();
</script>

<template>
    <i class="bx" :class="{ [name]: true }"></i>
</template>

<style scoped></style>
