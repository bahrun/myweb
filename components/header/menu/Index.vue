<script lang="ts" setup>
const emit = defineEmits(['click']);
</script>

<template>
    <ul
        class="lg:!flex flex lg:bg-transparent lg:transform-none lg:static lg:min-h-full lg:border-none lg:flex-row lg:max-w-fit lg:gap-x-4 lg:p-0 md:border-l-2 md:max-w-xs md:min-h-screen items-center flex-col gap-y-4 absolute bottom-0 right-0 w-full translate-y-full bg-slate-200 border-b-2 border-slate-300 px-4 py-6 box-border"
        @click="emit('click')"
    >
        <slot />
    </ul>
</template>

<style scoped></style>
