<script lang="ts" setup>
const props = defineProps<{
    to?: string;
}>();

const Link = defineNuxtLink({
    prefetchedClass: 'hover:text-gray-100',
});

const component = computed(() => {
    return props.to ? Link : 'div';
});
</script>

<template>
    <li class="mb-2 last:mb-0">
        <component :is="component" :to="to" class="text-gray-300" :class="{ underline: to }"><slot /></component>
    </li>
</template>

<style scoped></style>
