<script lang="ts" setup>
defineEmits(['click']);
</script>

<template>
    <button class="leading-none" @click="$emit('click')">
        <Icon name="bx-menu-alt-right" class="text-4xl text-black" />
    </button>
</template>

<style scoped></style>
