<script lang="ts" setup>
const emit = defineEmits<{
    (e: 'close'): void;
    (e: 'prev'): void;
    (e: 'next'): void;
}>();
const props = defineProps<{
    prev: boolean;
    next: boolean;
    picture?: {
        id: number;
        label: string;
        url: string;
    };
}>();
</script>

<template>
    <Transition name="fade">
        <Overlay v-if="picture" class="fixed inset-0 z-[999]">
            <Container class="py-6 h-full">
                <div class="h-full relative">
                    <div class="absolute z-20 top-0 w-full flex justify-end">
                        <ButtonIcon icon="bx-x" class="text-4xl" @click="emit('close')" />
                    </div>
                    <div class="absolute z-30 bottom-0 lg:bottom-1/2 lg:translate-y-1/2 w-full flex">
                        <ButtonIcon
                            v-show="prev"
                            icon="bx-chevron-left"
                            @click="emit('prev')"
                            class="mr-auto text-4xl"
                        />
                        <ButtonIcon
                            v-show="next"
                            icon="bx-chevron-right"
                            @click="emit('next')"
                            class="ml-auto text-4xl"
                        />
                    </div>
                    <Transition name="fade" mode="out-in">
                        <div class="flex justify-center items-center h-full" :key="picture.id">
                            <div
                                class="relative flex flex-col items-center justify-center w-full aspect-video max-w-[1000px]"
                            >
                                <GalleryModalImg :url="picture.url" :label="picture.label" />
                                <div
                                    class="text-white text-center text-lg md:text-xl absolute -bottom-0 translate-y-full pt-4"
                                >
                                    {{ picture.label }}
                                </div>
                            </div>
                        </div>
                    </Transition>
                </div>
            </Container>
            <div class="h-24 absolute top-0 w-full bg-gradient-to-b from-black/80 to-black/0"></div>
            <div class="h-24 absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-black/0"></div>
        </Overlay>
    </Transition>
</template>

<style scoped></style>
