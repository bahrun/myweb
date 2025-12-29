<script lang="ts" setup>
defineEmits(['click']);

onMounted(() => {
    document.body.classList.add('overflow-hidden');
});
onUnmounted(() => {
    document.body.classList.remove('overflow-hidden');
});
</script>

<template>
    <div @click="$emit('click')" class="bg-black/80 backdrop-blur-sm w-full h-screen">
        <slot />
    </div>
</template>

<style scoped></style>
