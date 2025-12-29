<script lang="ts" setup>
const route = useRoute();

const search = ref<string | undefined>();
const departmentId = ref<number | undefined>();

const page = ref<number>(Number(route.query['halaman']) || 1);

const { data, pending } = await useApi('/teachers', {
    query: {
        'filters[name][$containsi]': search,
        'filters[department]': departmentId,
        populate: ['department', 'picture'],
        'pagination[pageSize]': 10,
        'pagination[page]': page,
        sort: 'code:asc',
    },
    transform: data => ({
        teachers: data.data,
        pageCount: data.meta.pagination.pageCount,
    }),
});

function handleSearch(keyword: string) {
    search.value = keyword || undefined;
    page.value = 1;
}
function handleFilter(department: any) {
    departmentId.value = department?.id;
    page.value = 1;
}

watch(route, () => {
    page.value = Number(route.query['halaman']) || 1;
    window.scrollTo({ top: 300, behavior: 'smooth' });
});
</script>

<template>
    <Main class="bg-slate-100">
        <Banner title="Pendidik dan Tenaga Kependidikan" />

        <Container class="py-24 overflow-hidden">
            <div class="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
                <Search class="md:w-80 md:mr-auto" @search="handleSearch" placeholder="Ketik untuk mencari guru" />
                <MajorFilter placeholder="Semua Divisi" source="/departments" @select="handleFilter" />
            </div>

            <Transition name="fade">
                <div v-if="!pending">
                    <div v-if="!data.teachers?.length" class="text-2xl font-bold text-black text-center py-8">
                        Tidak Ditemukan Apapun
                    </div>
                    <TeacherList v-else>
                        <TeacherItem v-for="t in data.teachers" :teacher="t" :key="t.id" />
                    </TeacherList>
                </div>
            </Transition>
            <div class="mt-10">
                <Animate show-class="animate__fadeInUpBig">
                    <Pagination :limit="2" :total="data.pageCount || 0" :page="page" />
                </Animate>
            </div>
        </Container>
    </Main>
</template>

<style scoped></style>
