<script lang="ts" setup>
const route = useRoute();
const { data: product } = await useApi(`/products/${route.params.slug}`);

definePageMeta({
    layout: 'not-ready',
});
</script>

<template>
    <Main></Main>
</template>

<style scoped></style>
