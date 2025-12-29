<script lang="ts" setup>
defineProps<{
    noOverflow?: boolean;
}>();
</script>

<template>
    <div class="relative bg-white">
        <div class="grid lg:grid-cols-2 lg:absolute inset-0">
            <div class="order-1 overflow-hidden">
                <slot name="img" />
            </div>
            <div></div>
        </div>
        <Container class="">
            <div class="grid lg:grid-cols-2 relative z-10">
                <div class="order-1"></div>
                <div class="py-16 lg:pr-12" :class="{ 'overflow-hidden': noOverflow }">
                    <div class="flex flex-col gap-10 inset-0">
                        <slot />
                    </div>
                </div>
            </div>
        </Container>
    </div>
</template>

<style scoped></style>
