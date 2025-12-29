<script lang="ts" setup>
const props = defineProps<{
    data: Record<string, any>;
}>();

const Link = defineNuxtLink({
    activeClass: 'cursor-default hover:no-underline',
});

const info = useInformation();
</script>

<template>
    <li class="group text-center">
        <Link class="font-bold hover:underline" :to="props.data.dest">
            {{ props.data.text }}
        </Link>
        <template v-if="props.data.dest == '/jurusan'">
            <div
                class="lg:absolute w-full left-0 right-0 top-0 pt-4 lg:translate-y-12 lg:pt-20 lg:px-10 lg:px-15 lg:py-10 hidden lg:group-hover:block lg:group-hover:animate-[showmajorbox_300ms_forwards]"
            >
                <ul class="bg-sky-100 rounded-lg shadow-xl px-5 py-8 grid lg:grid-cols-3 gap-5 text-left">
                    <li v-for="m in info.majors" class="truncate">
                        <Link class="font-bold hover:underline" :to="`/jurusan/${m.slug}`" target="_blank">
                            {{ m.name }}
                        </Link>
                    </li>
                </ul>
            </div>
        </template>
    </li>
</template>

<style>
@keyframes showmajorbox {
    0% {
        @apply opacity-0;
    }
    100% {
        @apply opacity-100;
    }
}
</style>
