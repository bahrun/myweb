<script lang="ts" setup>
const search = ref<string | undefined>();
const majorId = ref<number | undefined>();

const page = ref(1);
const stop = ref(false);

const { data, pending } = await useApi('/major-products', {
    query: {
        'filters[name][$containsi]': search,
        'filters[major]': majorId,
        populate: ['major', 'thumb'],
        'pagination[pageSize]': 3,
        'pagination[page]': page,
    },
    lazy: true,
});

const products = ref([]) as Ref<any[]>;

function handleSearch(keyword: string) {
    search.value = keyword || undefined;
    stop.value = false;
    products.value = [];
    page.value = 1;
}
function handleFilter(major: any) {
    majorId.value = major?.id;
    stop.value = false;
    products.value = [];
    page.value = 1;
}

const wrapper = ref(null);
useInfiniteScroll(
    wrapper,
    () => {
        console.log('fetch');

        if (!pending.value) page.value++;
    },
    {
        canLoadMore: () => !stop.value,
    }
);

watchImmediate(data, () => {
    if (!data.value?.length) stop.value = true;
    products.value.push(...(data.value || []));
});
</script>

<template>
    <Main>
        <div class="bg-cover bg-center bg-no-repeat" :style="{ backgroundImage: `url(/img/tefabanner-back.jpg)` }">
            <Container class="flex h-[20rem] 2xl:h-[24rem] overflow-hidden">
                <div class="w-full h-full flex items-end justify-center">
                    <img src="/img/tefabanner-front.webp" class="min-w-[1024px]" alt="" />
                </div>
            </Container>
        </div>
        <Section title="Produk Teaching Factory" subtitle="SMK Tunas Harapan Pati" class="overflow-hidden">
            <div class="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
                <Search class="md:w-80 md:mr-auto" @search="handleSearch" placeholder="Ketik untuk mencari produk" />
                <MajorFilter placeholder="Semua Jurusan" @select="handleFilter" />
            </div>

            <Transition name="fade">
                <div ref="wrapper">
                    <MajorList>
                        <ProductCard v-for="(p, i) in products" :key="p.id" :p="p" :index="i" />
                    </MajorList>
                </div>
            </Transition>
            <Transition name="fade">
                <div v-if="!products?.length" class="text-2xl font-bold text-black text-center py-8">
                    Tidak Ditemukan Apapun
                </div>
            </Transition>
        </Section>
    </Main>
</template>

<style scoped></style>
