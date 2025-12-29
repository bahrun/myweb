<script lang="ts" setup>
const route = useRoute();

const page = ref<number>(Number(route.query['halaman']) || 1);
const search = ref<string | undefined>(route.query['cari'] as string);
const categoryId = ref<number[] | undefined>();

const { data, refresh } = await useApi(() => `/articles?pagination[page]=${page.value}`, {
    query: {
        'filters[title][$containsi]': search,
        'filters[categories]': categoryId,
        'filters[type]': 'Berita',
        'pagination[pageSize]': 9,
        populate: ['createdBy', 'thumbnail', 'categories'],
        sort: 'createdAt:desc',
    },
    transform: data => ({
        articles: data.data,
        total: data.meta.pagination.pageCount,
    }),
});

if (!data.value?.articles.length) {
    navigateTo('/berita');
}
watch(route, () => {
    search.value = route.query['cari'] as string;
    page.value = Number(route.query['halaman']) || 1;
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

function handleSearch(query: string) {
    navigateTo({
        query: {
            ...route.query,
            cari: query,
        },
    });
}

function handleFilter(id: number) {
    if (!id) return (categoryId.value = undefined);
    categoryId.value = [id];
    navigateTo({
        query: {},
    });
}
</script>

<template>
    <Main>
        <Container class="py-20 overflow-hidden">
            <Article
                :data="data?.articles"
                :page="page"
                @search="handleSearch"
                @filter="handleFilter"
                :search="search"
                :category="categoryId"
                title="Berita"
            >
                <Animate show-class="animate__fadeInUpBig">
                    <Pagination :limit="2" :total="data.total || 0" :page="page" />
                </Animate>
            </Article>
        </Container>
    </Main>
</template>

<style scoped></style>
