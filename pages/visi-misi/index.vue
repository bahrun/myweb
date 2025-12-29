<script lang="ts" setup>
const { data } = await useApi('/goal');
</script>

<template>
    <Main>
        <Banner title="Visi Misi SMK Tunas Harapan Pati" />
        <Container class="py-20">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div class="">
                    <h1 class="text-4xl font-bold text-slate-900">Visi</h1>
                    <Line class="mt-3 mb-5" />
                    <div class="font-medium text-xl" v-html="data.vision" />
                </div>
                <div class="">
                    <h1 class="text-4xl font-bold text-slate-900">Misi</h1>
                    <Line class="mt-3 mb-5" />
                    <div class="prose prose-indigo" v-html="data.mission"></div>
                </div>
            </div>
        </Container>
    </Main>
</template>
