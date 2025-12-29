<script lang="ts" setup>
const props = defineProps<{
    data: [
        {
            id: number;
            name: string;
            logo: {
                url: string;
                formats: any;
            };
        }
    ];
}>();
</script>

<template>
    <Section title="Mitra Kerja" class="bg-sky-100">
        <ul class="flex flex-wrap justify-center gap-10">
            <li v-for="partner in props.data" :key="partner.id" class="">
                <Animate
                    show-class="animate__zoomIn animate__fast"
                    :style="{ animationDelay: Math.random() * 300 + 'ms' }"
                >
                    <img
                        :src="partner.logo.formats?.small?.url || partner.logo.url"
                        :alt="partner.name"
                        class="w-full h-16"
                        loading="lazy"
                    />
                </Animate>
            </li>
        </ul>
    </Section>
</template>

<style scoped>
li img {
    filter: grayscale(1);
    opacity: 0.5;
    transition: 0.3s;
}
li img:hover {
    filter: none;
    opacity: 1;
}
</style>
