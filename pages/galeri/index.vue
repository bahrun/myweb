<script lang="ts" setup>
const info = useInformation();

const route = useRoute();
const album = ref<string>(route.query.album as string);

const page = ref(1);
const stop = ref(false);

const url = computed(() => {
    const base = '/pictures?sort=createdAt:desc&pagination[pageSize]=8&pagination[page]=' + page.value;
    if (!album.value) return base;
    return `${base}&filters[album][slug][$eq]=${album.value}`;
});

const { data: albums } = await useApi('/albums');
const {
    data: pictures,
    refresh,
    pending,
} = await useApi(() => url.value, {
    query: { populate: 'picture' },
    lazy: true,
});

const data = reactive({
    album,
    albums,
    pictures: [] as any[],
});

watch(route, async () => {
    album.value = route.query.album as string;
    refresh();
});
watchImmediate(pictures, () => {
    if (!pictures.value?.length) stop.value = true;
    data.pictures.push(...(pictures.value || []));
});

function loadMore() {
    if (!pending.value) page.value++;
}
</script>

<template>
    <Main>
        <Banner :title="`Galeri ${info.name}`" />
        <Section>
            <Gallery :data="data" :stop-load="stop" @load-more="loadMore" />
        </Section>
    </Main>
</template>
