<script lang="ts" setup>
const props = defineProps<{
    alt?: boolean;
    title: string;
    picture: string;
    picture2?: string;
}>();
</script>

<template>
    <div :class="{ 'bg-sky-100': alt, 'bg-white': !alt }">
        <Container>
            <div class="about grid items-start py-20">
                <div
                    class="p-6 py-12 rounded-lg overflow-hidden shadow-xl"
                    :class="{
                        'about-content-alt bg-white md:pl-24 md:pr-12': alt,
                        'about-content bg-sky-100 md:p-12 md:pr-24': !alt,
                    }"
                >
                    <div class="flex flex-col gap-4">
                        <h2 class="text-xl lg:text-2xl font-bold">
                            {{ title }}
                        </h2>
                        <Line class="mb-2" />
                        <slot />
                    </div>
                </div>
                <div
                    class="rounded-lg overflow-hidden mx-6 mt-0 md:mx-0 md:mt-12 shadow-xl relative"
                    :class="{ 'about-image-alt': alt, 'about-image': !alt }"
                >
                    <AboutImg :url="picture" />
                </div>
            </div>
        </Container>
    </div>
</template>

<style>
.about {
    grid-template-rows: auto 1.5rem auto;
}
.about-content,
.about-content-alt {
    grid-column: 1 / 2;
    grid-row: 2 / 4;
}
.about-image,
.about-image-alt {
    grid-row: 1 / 3;
    grid-column: 1 / 2;
}

@media (min-width: 768px) {
    .about {
        grid-template-rows: 1fr;
        grid-template-columns: 1fr 3rem 1fr;
    }
    .about-content {
        grid-column: 1 / 3;
        grid-row: 1 / 2;
    }
    .about-image {
        grid-column: 2 /4;
        grid-row: 1 / 2;
    }
    .about-content-alt {
        grid-row: 1 / 2;
        grid-column: 2 /4;
    }
    .about-image-alt {
        grid-row: 1 / 2;
        grid-column: 1 / 3;
    }
}
</style>
