<script lang="ts" setup>
const info = useInformation();
const props = defineProps<{
    data: any;
}>();

const url = computed(() => {
    return useImage(info.value.banner, 'medium');
});
</script>

<template>
    <div
        class="bg-cover bg-center bg-no-repeat bg-fixed"
        :style="{ backgroundImage: `url(${url})`, backgroundPosition: '50%' }"
    >
        <div class="bg-black/60 py-20 lg:py-24">
            <Container class="flex flex-col gap-12 w-fit lg:w-full lg:flex-row lg:justify-between">
                <StatisticItem v-for="(s, i) in data" :key="i" :name="s.name" :icon="s.icon" :value="s.value" />
            </Container>
        </div>
    </div>
</template>

<style scoped></style>
