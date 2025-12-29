<script lang="ts" setup>
const props = defineProps<{
    data: any;
}>();
</script>

<template>
    <div class="bg-white">
        <Container class="flex flex-col lg:flex-row lg:items-center">
            <MottoContent :headline="data.headline" :subheadline="data.subheadline" />
            <MottoModel :image="data.model" />
        </Container>
    </div>
</template>

<style scoped></style>
