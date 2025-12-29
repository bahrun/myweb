<script lang="ts" setup>
const props = defineProps<{
    title?: string;
    slug?: string;
    thumbnail?: any;
    createdAt?: string;
    createdBy?: string;
    categories?: any[];
    index: number;
    type: 'Berita' | 'Blog';
}>();

const createdAt = useDate(props.createdAt!);
const thumbnail = computed(() => {
    return useImage(props.thumbnail, 'small');
});

const self = ref<HTMLElement | null>(null);
const visible = useIsVisible(self, { threshold: 0.6 });
const ready = ref(false);

const url = computed(() => {
    if (props.type == 'Blog') {
        return `/blog/${props.slug}`;
    }

    return `/berita/${props.slug}`;
});
</script>

<template>
    <li
        ref="self"
        :class="{
            'animate__animated animate__fadeInUp': visible,
            'opacity-0': !visible,
            'lg:animation-delay-none': index % 3 == 0,
            'lg:animation-delay-200': index % 3 == 1,
            'lg:animation-delay-300': index % 3 == 2,
        }"
        @animationend.self="ready = true"
        class="flex flex-col justify-stretch rounded-lg overflow-hidden bg-sky-100 shadow-xl hover:shadow-2xl transition duration-300 group"
    >
        <div class="flex flex-col overflow-hidden relative">
            <img :src="thumbnail" class="object-cover w-full h-60 group-hover:scale-105 transition duration-300" />

            <div v-if="categories?.length" class="flex gap-2 flex-wrap p-4 absolute top-0 justify-end w-full">
                <div v-for="c in categories" class="text-xs font-bold text-black bg-smkth-yellow rounded-lg px-3 py-1">
                    {{ c.name }}
                </div>
            </div>
        </div>
        <div class="p-6">
            <div class="flex flex-col">
                <p class="text-sm font-medium text-smkth-blue-light">{{ createdAt }} - {{ createdBy }}</p>
                <NuxtLink :to="url" class="block mt-2" target="_blank">
                    <p class="text-xl font-semibold text-gray-900 hover:underline">
                        {{ title }}
                    </p>
                </NuxtLink>
            </div>
        </div>
    </li>
</template>

<style scoped></style>
