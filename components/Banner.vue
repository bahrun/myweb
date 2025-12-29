<script lang="ts" setup>
const info = useInformation();
const props = defineProps<{
    title: string;
}>();

const url = useImage(info.value.banner, 'large') || useImage(info.value.banner);
</script>

<template>
    <div class="min-h-[18rem] bg-cover bg-no-repeat bg-fixed" :style="{ backgroundImage: `url(${url})` }">
        <div class="bg-black/60">
            <Container class="flex items-center min-h-[18rem]">
                <Animate show-class="animate__fadeIn">
                    <h1 class="text-3xl lg:text-4xl font-bold text-white py-20">
                        {{ title }}
                    </h1>
                </Animate>
            </Container>
        </div>
    </div>
</template>

<style scoped></style>
