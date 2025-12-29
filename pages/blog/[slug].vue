<script lang="ts" setup>
const route = useRoute();
const appConfig = useAppConfig();

const { data: article } = await useApi(`/articles/${route.params.slug}`, {
    query: {
        populate: ['createdBy', 'thumbnail', 'categories'],
    },
});

const { data: articles } = await useApi(
    `/articles?pagination[pageSize]=10&filters[id][$ne]=${article.value.id}&sort=createdAt:desc`
);

useSeoMeta({
    title: `${article.value.title} - ${appConfig.name}`,
    description: appConfig.description,
    ogSiteName: appConfig.name,
    ogUrl: `${appConfig.url}/berita/${article.value.slug}`,
    ogTitle: article.value.title,
    ogDescription: appConfig.name,
    ogImage: `${appConfig.url}${useImage(article.value.thumbnail, 'small')}`,
    ogImageHeight: 720,
    ogImageWidth: 1280,
    twitterImage: `${appConfig.url}${useImage(article.value.thumbnail, 'small')}`,
    twitterCard: 'summary_large_image',
});
</script>

<template>
    <Main>
        <Container class="py-20">
            <ArticleDetail
                :title="article.title"
                :slug="article.slug"
                :content="article.content"
                :thumbnail="article.thumbnail"
                :categories="article.categories"
                :created-at="article.createdAt"
                :created-by="article.createdBy"
            >
                <li v-for="(article, i) in articles" class="font-semibold hover:underline">
                    <Animate show-class="animate__fadeInLeft" :style="{ animateionDelay: i * 50 + 'ms' }">
                        <NuxtLink
                            :to="`/${article.type == 'Blog' ? 'blog' : 'berita'}/${article.slug}`"
                            target="_blank"
                        >
                            {{ article.title }}
                        </NuxtLink>
                    </Animate>
                </li>
            </ArticleDetail>
        </Container>
    </Main>
</template>

<style scoped></style>
