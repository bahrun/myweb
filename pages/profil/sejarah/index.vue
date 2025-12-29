<script lang="ts" setup>
const { data: history } = await useApi('/history', {
    query: { populate: 'banner' },
});

const paragraphs = history.value.content.split('<p>&nbsp;</p>');

const title = ref<HTMLElement | null>(null);
const paragraph0 = ref<HTMLElement | null>(null);
const paragraph1 = ref<HTMLElement | null>(null);
const paragraph2 = ref<HTMLElement | null>(null);
const paragraph3 = ref<HTMLElement | null>(null);
const paragraph4 = ref<HTMLElement | null>(null);
const paragraph5 = ref<HTMLElement | null>(null);

const visibility = reactive({
    title: useIsVisible(title, { threshold: 0.6 }),
    paragraph0: useIsVisible(paragraph0, { threshold: 0.6 }),
    paragraph1: useIsVisible(paragraph1, { threshold: 0.6 }),
    paragraph2: useIsVisible(paragraph2, { threshold: 0.6 }),
    paragraph3: useIsVisible(paragraph3, { threshold: 0.6 }),
    paragraph4: useIsVisible(paragraph4, { threshold: 0.6 }),
    paragraph5: useIsVisible(paragraph5, { threshold: 0.6 }),
});
</script>

<template>
    <div>
        <Main>
            <Banner title="Profil SMK Tunas Harapan Pati" />
            <Container class="bg-white py-20 grid gap-16 lg:grid-cols-3">
                <div ref="title" :class="[visibility.title ? 'animate__animated animate__fadeInUp' : 'opacity-0']">
                    <h1 class="text-3xl lg:text-4xl font-bold">Sejarah Singkat</h1>
                    <Line background="" class="mt-4" />
                </div>
                <div
                    ref="paragraph0"
                    class="font-medium text-justify lg:animation-delay-200"
                    v-html="paragraphs[0]"
                    :class="[visibility.paragraph0 ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
                ></div>
                <div
                    ref="paragraph1"
                    class="font-medium text-justify lg:animation-delay-400"
                    v-html="paragraphs[1]"
                    :class="[visibility.paragraph1 ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
                ></div>
            </Container>
            <SectionImgLeft class="bg-[#EFEFEF]" no-overflow>
                <template #img>
                    <img
                        class="w-full lg:h-full h-80 object-cover"
                        :src="useImage(history.banner[0], 'medium')"
                        alt=""
                    />
                </template>

                <div
                    class="py-8"
                    ref="paragraph2"
                    :class="[visibility.paragraph2 ? 'animate__animated animate__fadeInRight' : 'opacity-0']"
                >
                    <div class="font-medium text-justify" v-html="paragraphs[2]"></div>
                </div>
            </SectionImgLeft>

            <SectionImgRight no-overflow>
                <template #img>
                    <img
                        class="w-full lg:h-full h-80 object-cover"
                        :src="useImage(history.banner[1], 'medium')"
                        alt=""
                    />
                </template>
                <div
                    class="py-8"
                    ref="paragraph3"
                    :class="[visibility.paragraph3 ? 'animate__animated animate__fadeInLeft' : 'opacity-0']"
                >
                    <div class="font-medium text-justify" v-html="paragraphs[3]"></div>
                </div>
            </SectionImgRight>

            <div class="relative bg-white">
                <div class="grid lg:grid-cols-2 lg:absolute inset-0">
                    <div class="bg-smkth-blue"></div>
                    <div></div>
                </div>
                <Container class="!px-0">
                    <div class="grid lg:grid-cols-2 relative z-10">
                        <div class="py-16 lg:pr-2 bg-smkth-blue text-white overflow-hidden">
                            <Container
                                class="h-full"
                                ref="paragraph4"
                                :class="[
                                    visibility.paragraph4 ? 'animate__animated animate__fadeInRight' : 'opacity-0',
                                ]"
                            >
                                <div class="font-medium text-justify" v-html="paragraphs[4]"></div>
                            </Container>
                        </div>
                        <div ref="paragraph5" class="py-16 lg:pl-2 overflow-hidden">
                            <Container
                                class="h-full animation-delay-200"
                                ref="paragraph5"
                                :class="[visibility.paragraph5 ? 'animate__animated animate__fadeInLeft' : 'opacity-0']"
                            >
                                <div class="font-medium text-justify" v-html="paragraphs[5]"></div>
                            </Container>
                        </div>
                    </div>
                </Container>
            </div>
        </Main>
    </div>
</template>

<style scoped></style>
