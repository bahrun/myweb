<script lang="ts" setup>
const { data: profile } = await useApi('/profile', {
    query: { populate: ['profile', 'profileImg'] },
});
const { data: goal } = await useApi('/goal', {
    query: {
        populate: 'banner',
    },
});
const { data: principals } = await useApi('/principals', {
    query: { populate: ['picture'] },
});
const { data: impression } = await useApi('/impression', {
    query: { populate: ['model'] },
});

const goalEl = ref<HTMLDivElement | null>(null);

const { data: standards } = await useApi('/standars', {
    query: { populate: 'icon' },
}); // typo bjir

const { data: history } = await useApi('/history', {
    query: { fields: 'summary', populate: 'banner' },
});

onMounted(() => {
    (goalEl.value?.firstChild as HTMLElement).removeAttribute('style');
});

const greeting = ref<HTMLElement | null>(null);
const visionSection = ref<HTMLElement | null>(null);
const missionSection = ref<HTMLElement | null>(null);
const historySection = ref<HTMLElement | null>(null);
const visibility = reactive({
    greeting: useIsVisible(greeting, { threshold: 0.6 }),
    visionSection: useIsVisible(visionSection, { threshold: 0.6 }),
    missionSection: useIsVisible(missionSection, { threshold: 0.6 }),
    historySection: useIsVisible(historySection, { threshold: 0.6 }),
});
</script>

<template>
    <div>
        <Main>
            <Banner title="Profil SMK Tunas Harapan Pati" />
            <div class="bg-[#EFEFEF]">
                <Container class="py-24">
                    <div class="grid lg:grid-cols-3 gap-x-16 gap-y-4 items-center">
                        <div
                            class="relative lg:h-full sm:h-80 h-60 max-w-[384px] w-full lg:w-auto mx-auto lg:mx-0 flex order-1 lg:order-none"
                        >
                            <div
                                class="absolute bg-smkth-yellow w-full aspect-square translate-y-28 rounded-full"
                            ></div>
                            <div class="absolute flex justify-center top-0 left-0 right-0">
                                <img class="w-full px-6 lg:px-12" :src="useImage(impression.model, 'medium')" />
                            </div>
                        </div>
                        <div class="lg:col-span-2 py-12" ref="greeting">
                            <div :class="[visibility.greeting ? 'animate__animated animate__fadeInUp' : 'opacity-0']">
                                <h1>
                                    <div class="text-2xl font-bold">Sambutan Kepala Sekolah</div>
                                    <div class="text-4xl mt-2">{{ impression.author }}</div>
                                </h1>
                                <Line class="mt-4" />
                            </div>
                            <div
                                class="mt-12 animation-delay-200"
                                :class="[visibility.greeting ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
                            >
                                <p class="text-lg font-medium">
                                    {{ impression.content }}
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>

            <div class="relative bg-white">
                <div class="w-full h-44 bg-smkth-blue absolute"></div>
                <Container class="py-24 relative z-10 overflow-hidden">
                    <ul class="grid lg:grid-cols-2 gap-6">
                        <StandardCard
                            v-for="(standard, i) in standards"
                            :key="i"
                            :index="i"
                            :icon-url="standard.icon.url"
                            :name="standard.name"
                            :desc="standard.description"
                        />
                    </ul>
                </Container>
            </div>

            <SectionImgRight no-overflow>
                <template #img>
                    <img class="w-full lg:h-full h-80 object-cover" :src="useImage(goal.banner, 'medium')" alt="" />
                </template>

                <div>
                    <div
                        ref="visionSection"
                        :class="[visibility.visionSection ? 'animate__animated animate__fadeInLeft' : 'opacity-0']"
                    >
                        <h1 class="text-3xl font-bold">Visi</h1>
                        <Line background="bg-smkth-blue" class="my-2 w-16" />
                        <div v-html="goal.vision" class="font-medium"></div>
                    </div>
                    <div
                        class="mt-6"
                        ref="missionSection"
                        :class="[visibility.missionSection ? 'animate__animated animate__fadeInLeft' : 'opacity-0']"
                    >
                        <h1 class="text-3xl font-bold">Misi</h1>
                        <Line background="bg-smkth-blue" class="my-2 mb-4 w-16" />
                        <div v-html="goal.mission" ref="goalEl" class="font-medium mission"></div>
                    </div>
                </div>
            </SectionImgRight>
            <SectionImgLeft>
                <template #img>
                    <img
                        class="w-full lg:h-full h-80 object-cover"
                        :src="useImage(history.banner[0], 'medium')"
                        alt=""
                    />
                </template>

                <div class="py-12" ref="historySection">
                    <div :class="[visibility.historySection ? 'animate__animated animate__fadeInUp' : 'opacity-0']">
                        <h1 class="text-3xl font-bold">Sejarah Singkat</h1>
                        <Line background="" class="mt-4 mb-8" />
                    </div>
                    <div
                        class="font-medium animation-delay-200"
                        :class="[visibility.historySection ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
                    >
                        <p class="text-justify">
                            {{ history.summary }}
                        </p>
                    </div>
                    <div
                        class="mt-10 animation-delay-400"
                        :class="[visibility.historySection ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
                    >
                        <ButtonAlt to="/profil/sejarah">Lihat Selengkapnya</ButtonAlt>
                    </div>
                </div>
            </SectionImgLeft>

            <Principal :data="principals" v-if="principals" />
        </Main>
    </div>
</template>

<style>
.profile h3 {
    @apply font-bold text-lg;
}
.profile p {
    @apply font-medium mb-4 last:mb-0;
}
.mission {
    @apply text-sm;
}
.mission li {
    @apply relative;
}
.mission li::before {
    content: '';
    background-image: url('~/assets/check.svg');
    @apply w-4 h-4  block absolute -left-6 top-0.5 bg-center bg-no-repeat;
}
.mission ol {
    @apply flex flex-col gap-2 px-6;
    /* list-style-image: url('~/assets/check.svg'); */
}
</style>
