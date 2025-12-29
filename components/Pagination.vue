<script lang="ts" setup>
const props = defineProps<{
    page: number;
    limit: number;
    total: number;
}>();

function getUrl(page: number): { query: Record<string, any> } {
    return {
        query: {
            halaman: page,
        },
    };
}
</script>

<template>
    <div class="flex flex-wrap justify-center items-center gap-2" v-if="total > 1">
        <Button v-if="page > 2" :to="getUrl(1)">1</Button>

        <div v-if="page > 3"></div>

        <Button v-if="page > 1" :to="getUrl(page - 1)">{{ page - 1 }}</Button>

        <div class="inline-block py-3 px-5 font-bold rounded-lg text-gray-600 bg-sky-100 border-2 font-['Poppins']">
            {{ page }}
        </div>

        <Button v-if="page < total" :to="getUrl(page + 1)">{{ page + 1 }}</Button>

        <div v-if="page < total - 2"></div>

        <Button v-if="page < total - 1" :to="getUrl(total)">{{ total }}</Button>
    </div>
</template>

<style scoped></style>
