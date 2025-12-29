<script lang="ts" setup>
const props = defineProps<{
    showClass: string;
    threshold?: number;
}>();

const self = ref<HTMLElement | null>(null);
const visible = useIsVisible(self, { threshold: props.threshold || 0.6 });
</script>

<template>
    <div ref="self" class="animate__animated" :class="[visible ? showClass : 'opacity-0']">
        <slot />
    </div>
</template>

<style scoped></style>
