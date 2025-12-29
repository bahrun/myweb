<script lang="ts" setup>
const props = defineProps<{
    albums: {
        name: string;
        slug: string;
    }[];
    active?: string;
}>();

const Link = defineNuxtLink({});

const albums = [{ name: 'Semua Foto', slug: undefined }, ...props.albums];
</script>

<template>
    <ul class="flex items-center justify-center gap-4 flex-wrap">
        <li v-for="(album, i) in albums">
            <Animate show-class="animate__zoomIn" class="animate__faster" :style="{ animationDelay: i * 50 + 'ms' }">
                <Link
                    class="block font-bold rounded-lg text-gray-600 border-2 py-3 px-5 transition duration-300"
                    :class="{
                        'border-2 border-smkth-yellow text-smkth-yellow cursor-default': album.slug == active,
                    }"
                    :to="album.slug ? `/galeri?album=${album.slug}` : '/galeri'"
                >
                    {{ album.name }}
                </Link>
            </Animate>
        </li>
    </ul>
</template>

<style scoped></style>
