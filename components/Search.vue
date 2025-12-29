<script lang="ts" setup>
const props = defineProps<{
    placeholder: string;
}>();

const search = ref('');

const emit = defineEmits<{
    (e: 'search', keyword: string): void;
}>();
</script>

<template>
    <form class="w-full flex items-center" @submit.prevent="emit('search', search)">
        <FormTextbox class="w-full" v-model="search" :placeholder="placeholder" />
        <button
            class="inline-block font-bold rounded-lg text-white font-['Poppins'] transition duration-300 hover:scale-105 leading-none py-2.5 px-3 ml-2 bg-smkth-blue"
        >
            <Icon name="bx-search" class="text-xl block" />
        </button>
    </form>
</template>

<style scoped></style>
