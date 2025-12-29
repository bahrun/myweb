<script lang="ts" setup>
const props = defineProps<{
    image: any;
}>();
</script>

<template>
    <div class="max-w-lg w-full mx-auto lg:mx-0 lg:ml-auto">
        <img :src="useImage(image, 'medium')" class="" />
    </div>
</template>

<style scoped></style>
