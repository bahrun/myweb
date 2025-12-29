<script lang="ts" setup>
import getYoutubeId from 'get-youtube-id';

const props = defineProps<{
    title: string;
    slug: string;
    thumbnail: any;
    createdAt: string;
    createdBy: {
        firstname: string;
        lastname?: string;
    };
    categories: any[];
    content: string;
}>();

const createdAt = useDate(props.createdAt);
const thumbnail = useImage(props.thumbnail, 'medium');

const self = ref<HTMLElement | null>(null);

onMounted(() => {
    [...self.value?.getElementsByTagName('a')].forEach(element => {
        const id = getYoutubeId(element.href);
        if (!id) return;

        const div = document.createElement('div');
        div.innerHTML = `<div class="flex justify-center">
                <iframe class="w-full aspect-video max-w-screen-md" src="https://www.youtube.com/embed/${id}">
                </iframe>
            </div>`;

        element.replaceWith(div);
    });
});
</script>

<template>
    <div>
        <div class="flex gap-4 mb-12 overflow-hidden">
            <div class="h-auto bg-smkth-yellow w-2 flex-shrink-0 relative z-10"></div>
            <Animate show-class="animate__fadeInLeft">
                <h1 class="font-medium text-4xl lg:text-5xl">
                    {{ title }}
                </h1>
            </Animate>
        </div>
        <hr />
        <Animate show-class="animate__fadeIn">
            <div class="mt-6 flex items-start gap-2">
                <div style="line-height: 24px">Kategori:</div>
                <div v-if="categories?.length" class="flex gap-2 flex-wrap justify-start w-full">
                    <div
                        v-for="c in categories"
                        class="text-xs font-bold text-black bg-smkth-yellow rounded-lg px-3 py-1"
                    >
                        {{ c.name }}
                    </div>
                </div>
            </div>
        </Animate>
        <div class="mx-auto my-12 flex flex-col rounded-lg overflow-hidden max-w-screen-lg">
            <img :src="thumbnail" class="object-cover w-full h-full" />
        </div>
        <div class="overflow-hidden my-12 max-w-screen-lg mx-auto">
            <div class="flex items-center font-semibold w-full justify-between gap-2 flex-col md:flex-row">
                <Animate show-class="animate__fadeInUpBig">
                    <span class="md:text-xl text-zinc-600">
                        {{ createdBy.firstname + ' ' + createdBy.lastname }}
                    </span>
                </Animate>

                <Animate show-class="animate__fadeInUpBig">
                    <span class="text-zinc-400">
                        {{ createdAt }}
                    </span>
                </Animate>
            </div>
        </div>
        <hr />

        <div class="mt-12 grid lg:grid-cols-[2fr,360px] gap-10">
            <article class="prose prose-indigo max-w-full text-gray-800 text-justify">
                <div v-html="content" class="article" ref="self"></div>
            </article>
            <div class="mb-auto mt-5 rounded-lg overflow-hidden bg-sky-100 shadow-xl p-6">
                <h2 class="text-lg font-bold mb-2">Berita dan Blog Terbaru Lainnya</h2>
                <Line />
                <ul class="mt-6 flex flex-col gap-4">
                    <slot />
                </ul>
            </div>
        </div>
    </div>
</template>
