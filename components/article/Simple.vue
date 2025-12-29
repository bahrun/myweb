<script lang="ts" setup>
defineProps<{
    data: any;
}>();
</script>

<template>
    <Section title="Berita Terbaru" class="overflow-hidden">
        <Transition name="fade" mode="out-in">
            <ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <template v-for="(a, i) in data" :key="i">
                    <ArticleItem
                        v-if="a"
                        :index="i"
                        :title="a.title"
                        :slug="a.slug"
                        :thumbnail="a.thumbnail"
                        :created-at="a.createdAt"
                        :created-by="a.createdBy?.firstname || ''"
                    />
                </template>
            </ul>
        </Transition>
        <Animate class="mt-8 text-center" show-class="animate__fadeInUpBig">
            <div class="">
                <Button to="/berita"> Lihat Semua Berita </Button>
            </div>
        </Animate>
    </Section>
</template>

<style scoped></style>
