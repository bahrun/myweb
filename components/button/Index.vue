<script lang="ts" setup>
const props = defineProps<{
    to?: string | object;
}>();

const NuxtLink = resolveComponent('NuxtLink');

const component = computed(() => {
    if (!props.to) {
        return 'button';
    }
    return NuxtLink;
});
</script>

<template>
    <component
        :is="component"
        v-bind="props"
        class="inline-block py-3 px-5 font-bold rounded-lg bg-smkth-yellow text-white font-['Poppins'] transition duration-300 hover:scale-105"
    >
        <slot />
    </component>
</template>

<style scoped></style>
