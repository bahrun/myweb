<script lang="ts" setup>
defineProps<{
    noOverflow?: boolean;
}>();
</script>

<template>
    <div class="bg-smkth-yellow relative">
        <div class="grid lg:grid-cols-2 lg:absolute inset-0">
            <div class="overflow-hidden">
                <slot name="img" />
            </div>
            <div></div>
        </div>
        <Container>
            <div class="grid lg:grid-cols-2 relative z-10">
                <div></div>
                <div class="py-16 lg:pl-12" :class="{ 'overflow-hidden': noOverflow }">
                    <div class="flex flex-col gap-10 inset-0">
                        <slot />
                    </div>
                </div>
            </div>
        </Container>
    </div>
</template>

<style scoped></style>
