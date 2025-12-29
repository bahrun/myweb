<script lang="ts" setup>
defineProps<{
    data: any;
}>();

const self = ref(null);
const visible = useIsVisible(self, { threshold: 0.6 });
</script>

<template>
    <Section class="py-14">
        <div class="grid box">
            <div
                class="md:p-12 p-8 bg-sky-100 rounded-lg grid grid-cols-1 lg:gap-x-12 box-content shadow-xl overflow-hidden"
            >
                <div class="flex flex-col items-stretch" ref="self">
                    <div :class="[visible ? 'animate__animated animate__fadeInLeft' : 'opacity-0']">
                        <h2 class="text-4xl font-bold text-gray-800">Selayang Pandang</h2>
                        <Line class="my-6" />
                    </div>
                    <p
                        class="font-normal animation-delay-200"
                        :class="[visible ? 'animate__animated animate__fadeInLeft' : 'opacity-0']"
                    >
                        <span class="font-bold text-2xl leading-none">&ldquo;</span>
                        {{ data.content }}
                        <span class="font-bold text-2xl leading-none">&rdquo;</span>
                    </p>
                    <div
                        class="mt-6 animation-delay-400"
                        :class="[visible ? 'animate__animated animate__fadeInLeft' : 'opacity-0']"
                    >
                        <span class="font-bold mr">{{ data.author }}</span> <br class="md:hidden" />
                        <span class="text-sm text-gray-600">{{ data.authorTitle }}</span>
                    </div>
                    <div
                        class="mt-6 animation-delay-400"
                        :class="[visible ? 'animate__animated animate__fadeInLeft' : 'opacity-0']"
                    >
                        <span class="font-cursive text-4xl">
                            {{ data.authorSign }}
                        </span>
                    </div>
                </div>
            </div>

            <div class="md:px-12 px-8 flex box-model lg:z-0 -z-10">
                <img
                    :src="useImage(data.model, 'medium')"
                    class="w-full lg:w-60 lg:mt-auto lg:mb-0 mb-auto mx-auto max-w-md"
                />
            </div>
        </div>
    </Section>
</template>

<style scoped>
.box {
    grid-template-columns: repeat(2, auto);

    grid-template-rows: minmax(320px, 1fr) auto;
}
.box-model {
    grid-column: 1 / 3;
    grid-row: 1 / 3;
}
.box-content {
    grid-column: 1 / 3;
    grid-row: 2 / 3;
}
@media (min-width: 1024px) {
    .box {
        grid-template-rows: repeat(2, auto);
    }
    .box-model {
        grid-column: 2 / 3;
        grid-row: 1 / 3;
    }
    .box-content {
        grid-template-columns: auto auto 300px;
    }
}
</style>
