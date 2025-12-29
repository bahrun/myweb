<script lang="ts" setup>
const props = withDefaults(
    defineProps<{
        data: any;
        page?: number;
        search?: string;
        category?: number[];
        title: string;
    }>(),
    {
        page: 1,
    }
);
const emit = defineEmits<{
    search: [query?: string];
    filter: [id?: number];
}>();

const search = ref<string>(props.search || '');

function handleSubmit() {
    emit('search', search.value || undefined);
}
function handleFilter(category: any) {
    emit('filter', category?.id || undefined);
}

const key = computed(() => {
    return `${props.search}:${props.page}:${props.category ? props.category[0] : undefined}`;
});
</script>

<template>
    <div class="">
        <div class="flex gap-4 items-center flex-col md:flex-row">
            <div class="self-stretch bg-smkth-yellow w-2 flex-shrink-0 hidden md:block"></div>
            <h1 class="font-medium text-3xl lg:text-4xl">
                {{ title }}
            </h1>
            <div class="md:ml-auto order-1 md:order-none">
                <MajorFilter source="/article-categories" placeholder="Semua Kategori" @select="handleFilter" />
            </div>
            <form class="w-full md:w-80 flex items-center" @submit.prevent="handleSubmit">
                <FormTextbox class="w-full" v-model="search" placeholder="Ketik untuk mencari" />
                <Button class="py-2.5 ml-2">Cari</Button>
            </form>
        </div>

        <hr class="my-12" />
        <Transition name="fade" mode="out-in">
            <ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" :key="key">
                <template v-for="(a, i) in data" :key="i">
                    <ArticleItem
                        v-if="a"
                        :index="i"
                        :title="a.title"
                        :slug="a.slug"
                        :thumbnail="a.thumbnail"
                        :categories="a.categories"
                        :created-at="a.createdAt"
                        :created-by="a.createdBy?.firstname || ''"
                        :type="a.type"
                    />
                </template>
            </ul>
        </Transition>

        <Transition name="fade">
            <div v-if="!data?.length" class="text-2xl font-bold text-black text-center py-8">
                Tidak Ditemukan Apapun
            </div>
        </Transition>
        <div class="mt-8 text-center">
            <slot />
        </div>
    </div>
</template>

<style scoped></style>
