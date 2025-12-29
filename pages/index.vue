<script lang="ts" setup>
const { data: hero } = await useApi('/hero', {
    query: { populate: ['backgrounds', 'button'] },
});
const { data: motto } = await useApi('/motto', {
    query: { populate: ['model'] },
});

const { data: majors } = await useApi('/majors', {
    query: { populate: ['thumb'], sort: 'id' },
});
const { data: features } = await useApi('/features', {
    query: { populate: ['thumbnail'], sort: 'id' },
});
const { data: impression } = await useApi('/impression', {
    query: { populate: ['model'] },
});
const { data: statistics } = await useApi('/statistics', {
    query: { sort: ['id'] },
});
const { data: articles } = await useApi('/articles', {
    query: {
        'pagination[page]': 1,
        'pagination[pageSize]': 3,
        populate: ['createdBy', 'thumbnail'],
        sort: 'createdAt:desc',
    },
});
const { data: partners } = await useApi('/partners', {
    query: { populate: ['logo'], sort: 'id' },
});
</script>

<template>
    <div class="">
        <Hero :data="hero" />
        <Motto :data="motto" />
        <Major :data="majors" />
        <Feature :data="features" />
        <Impression :data="impression" />
        <Statistic :data="statistics" />
        <ArticleSimple :data="articles" />
        <Partner :data="partners" />
    </div>
</template>

<style scoped></style>
