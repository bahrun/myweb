<script lang="ts" setup>
const props = withDefaults(
    defineProps<{
        source: string;
        placeholder?: string;
    }>(),
    {
        source: '/majors',
    }
);

const emit = defineEmits<{
    (e: 'select', value: any): void;
}>();

const { data: majors } = await useApi(props.source, {
    query: {
        sort: 'name',
    },
});

const open = ref(false);
const index = ref(-1);

const selected = computed(() => {
    if (index.value < 0) return null;

    return majors.value[index.value];
});

watch(index, () => {
    open.value = false;
    emit('select', selected.value);
});
</script>

<template>
    <div class="flex items-center gap-1 relative md:w-80 w-full">
        <button
            for="select-product"
            class="flex items-center gap-1 md:ml-auto justify-between w-full md:w-auto"
            @click="open = !open"
        >
            <div class="grid">
                <div class="font-bold text-gray-500 overflow-hidden whitespace-nowrap text-ellipsis">
                    {{ selected?.name || placeholder || 'Filter' }}
                </div>
            </div>
            <div class="leading-none mt-1">
                <Icon name="bx-menu-alt-left" class="text-2xl block text-gray-500" />
            </div>
        </button>
        <Transition name="fade">
            <div
                v-if="open"
                class="bg-white rounded-lg shadow-lg border-2 absolute z-20 right-0 -bottom-2 translate-y-full w-full max-h-60 overflow-y-auto"
            >
                <ul class="p-2 flex gap-2 flex-col">
                    <li class="whitespace-nowrap w-full">
                        <button
                            class="px-2 py-1 rounded-md w-full font-bold text-gray-500 hover:bg-smkth-blue hover:text-white text-left transition"
                            @click="index = -1"
                        >
                            Semua
                        </button>
                    </li>
                    <li v-for="(p, i) in majors" class="whitespace-nowrap w-full">
                        <button
                            class="px-2 py-1 rounded-md w-full font-bold text-gray-500 hover:bg-smkth-blue hover:text-white text-left transition whitespace-normal"
                            @click="index = i"
                        >
                            {{ p.name }}
                        </button>
                    </li>
                </ul>
            </div>
        </Transition>
    </div>
</template>

<style></style>
