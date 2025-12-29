<script lang="ts" setup>
const appConfig = useAppConfig();
const info = useInformation();

useSeoMeta({
    title: appConfig.name,
    description: appConfig.description,
    themeColor: appConfig.color,
    ogType: 'website',
    ogSiteName: appConfig.name,
    ogUrl: appConfig.url,
    ogTitle: appConfig.name,
    ogDescription: appConfig.description,
    ogImage: `${appConfig.url}/img/logo.png`,
    ogImageHeight: 40,
    ogImageWidth: 40,
});
</script>

<template>
    <NuxtLayout>
        <NuxtLoadingIndicator :height="4" color="#F89A23" />
        <div>
            <NuxtPage />
        </div>
    </NuxtLayout>
</template>

<style>
.page-enter-active,
.page-leave-active {
    @apply transition duration-300;
}
.page-enter-from,
.page-leave-to {
    @apply opacity-0 -translate-y-8;
}
.page-enter-to,
.page-leave-from {
    @apply opacity-100 translate-y-0;
}
</style>
