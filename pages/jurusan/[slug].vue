<script lang="ts" setup>
import { Splide, SplideSlide } from '@splidejs/vue-splide';

const route = useRoute();

const { data: major } = await useApi(`/majors/${route.params.slug}`, {
    query: {
        populate: [
            'thumbnail',
            'major_detail.name',
            'major_detail.thumb',
            'major_detail.model',
            'major_detail.facilites',
            'major_detail.submajor.thumb',
        ],
    },
});

const index = ref(0);

if (!major.value.major_detail) {
    throw showError('Halaman tidak tersedia');
}

const submajor = computed(() => {
    return major.value.major_detail.submajor[index.value];
});
const submajorImg = ref(major.value.major_detail.submajor[0].thumb);

onMounted(() => {
    if (major.value.major_detail.submajor.length == 0) return;
    setInterval(() => {
        const max = major.value.major_detail.submajor.length;
        if (index.value >= max - 1) {
            index.value = 0;
            return;
        }
        index.value++;
    }, 4000);
});

const settings = {
    itemsToShow: 1,
    snapAlign: 'center',
    autoplay: 2000,
    pauseAutoplayOnHover: true,
};
const breakpoints = {
    // 700px and up
    600: {
        itemsToShow: 2,
        snapAlign: 'center',
    },
    // 1024 and up
    1024: {
        itemsToShow: 4,
        snapAlign: 'start',
    },
};
const carousel = ref(null);

// modal
const mPicture = ref<{
    id: number;
    url: string;
    label: string;
}>();

const mIndex = ref<number>(-1);
watch(mIndex, mIndex => {
    if (mIndex == -1) return (mPicture.value = undefined);
    const p = major.value.major_detail.facilites[mIndex];
    mPicture.value = {
        label: '',
        url: useImage(p, 'large') as string,
        id: p.id,
    };
});

function handleOpen(i: number) {
    mIndex.value = i;
}
function handleClose() {
    mIndex.value = -1;
}
function handlePrev() {
    if (mIndex.value == 0) return;
    mIndex.value--;
}
function handleNext() {
    if (mIndex.value == major.value.major_detail.facilites?.length - 1) return;
    mIndex.value++;
}

// motion
const profileSection = ref<HTMLElement | null>(null);

const profileVisible = useIsVisible(profileSection, { threshold: 0.4 });

const isLargeScreen = useMediaQuery('(min-width: 1024px)');
</script>

<template>
    <Main>
        <div
            class="min-h-[18rem] bg-cover bg-center bg-no-repeat bg-fixed"
            :style="{ backgroundImage: `url(${useImage(major.major_detail.thumb, 'large')})` }"
        >
            <div class="bg-black/60">
                <Container class="flex flex-col justify-center min-h-[18rem] py-20 overflow-hidden">
                    <Animate show-class="animate__fadeInUpBig">
                        <div class="text-white font-bold mb-4 text-lg">Program Keahlian</div>
                    </Animate>
                    <Animate show-class="animate__fadeInUpBig" class="animation-delay-200">
                        <h1 class="text-3xl lg:text-4xl font-bold text-white">
                            {{ major.name }}
                        </h1>
                    </Animate>
                </Container>
            </div>
        </div>
        <div class="bg-[#EFEFEF]">
            <Container class="py-8">
                <div class="grid lg:grid-cols-[540px_auto] gap-x-16 gap-y-4 items-center">
                    <div class="max-w-[540px] w-full h-[540px] mx-auto order-1 lg:order-none relative hidden sm:block">
                        <img
                            class="relative z-10 w-full"
                            :class="[profileVisible ? 'animate__animated animate__slideInUp' : 'opacity-0']"
                            :src="useImage(major.major_detail.model, 'large')"
                        />
                        <div class="absolute top-0 translate-y-40 w-full lg:p-10">
                            <div
                                class="bg-smkth-yellow w-full aspect-square rounded-full"
                                :class="[profileVisible ? 'animate__animated animate__zoomIn' : 'opacity-0']"
                            ></div>
                        </div>
                    </div>
                    <div class="py-12">
                        <div ref="profileSection">
                            <div>
                                <h1>
                                    <div
                                        class="text-3xl font-bold"
                                        :class="[
                                            profileVisible ? 'animate__animated animate__fadeInUpBig' : 'opacity-0',
                                        ]"
                                    >
                                        Profil Program Keahlian
                                    </div>
                                </h1>
                            </div>
                            <div class="mt-4">
                                <p
                                    class="font-medium text-justify animation-delay-200"
                                    :class="[profileVisible ? 'animate__animated animate__fadeInUpBig' : 'opacity-0']"
                                >
                                    {{ major.major_detail.profile }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>

        <Section
            class="bg-smkth-blue text-white relative z-10 overflow-hidden"
            title="Mata Pelajaran Yang Dipelajari"
            no-line
        >
            <template #head>
                <p class="text-center mt-8">
                    Merujuk pada kurikulum terbaru yaitu kurikulum merdeka belajar, di Program Keahlian
                    {{ major.name }} mempelajari:
                </p>
            </template>
            <ul class="grid lg:grid-cols-3 md:grid-cols-2 gap-x-6 gap-y-2 font-bold items-center">
                <li v-for="(c, i) in major.major_detail.courses.split('\n')" :key="i">
                    <Animate show-class="animate__fadeInUpBig" :style="{ animationDelay: i * 50 + 'ms' }">
                        <div class="grid grid-cols-[auto_1fr] items-center gap-4 hover:translate-x-2 transition">
                            <div class="w-3 h-3 bg-smkth-yellow"></div>
                            <div class="">
                                {{ c }}
                            </div>
                        </div>
                    </Animate>
                </li>
            </ul>
        </Section>

        <div class="bg-smkth-yellow py-12">
            <Container class="grid lg:grid-cols-3 gap-10 items-center">
                <Animate show-class="animate__fadeInRightBig">
                    <h1 class="text-3xl font-bold">Konsentrasi Program Keahlian</h1>
                    <div class="font-medium mt-4">
                        <p>
                            Pada kurikulum merdeka belajar ini Program Keahlian {{ major.name }} mempunyai
                            {{ major.major_detail.submajor.length }}
                            konsentrasi yaitu
                            {{
                                major.major_detail.submajor.reduce((result: string, submajor: any, i: number) => {
                                    if (i == 0) {
                                        return submajor.name;
                                    }
                                    if (i == major.major_detail.submajor.length - 1) {
                                        return result + ', dan ' + submajor.name + '.';
                                    }

                                    return result + ', ' + submajor.name;
                                }, '')
                            }}
                        </p>
                    </div>
                </Animate>
                <div class="lg:col-span-2">
                    <div class="relative rounded-xl overflow-hidden lg:bg-smkth-blue">
                        <div class="relative">
                            <!-- active -->
                            <img
                                class="w-full lg:h-full aspect-video object-cover rounded-xl"
                                :src="useImage(submajorImg, 'medium')"
                                alt=""
                            />
                            <!-- enter -->
                            <template v-for="(s, i) in major.major_detail.submajor">
                                <img
                                    @transitionend="submajorImg = s.thumb"
                                    :src="useImage(s.thumb, 'medium')"
                                    class="w-full lg:h-full aspect-video object-cover rounded-xl absolute top-0 right-0"
                                    :class="[
                                        s.id == submajor.id
                                            ? 'translate-x-0 transition duration-300'
                                            : 'translate-x-full',
                                    ]"
                                />
                            </template>
                        </div>

                        <div
                            class="lg:absolute bottom-0 lg:bg-gradient-to-t from-black/80 via-black/60 to-black/0 w-full"
                        >
                            <div class="lg:p-8 lg:pt-16 py-4 flex flex-col">
                                <Transition name="fade" mode="out-in">
                                    <p class="font-semibold lg:text-white" :key="submajor.id">
                                        {{ submajor.description }}
                                    </p>
                                </Transition>

                                <div class="flex gap-2 mx-auto mt-4">
                                    <template v-for="(_, i) in major.major_detail.submajor.length">
                                        <div
                                            :class="[i == index ? 'w-8' : 'w-2']"
                                            class="h-2 transition-[width] rounded-full lg:bg-white bg-black"
                                        ></div>
                                    </template>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
        <Section title="Fasilitas yang Ada">
            <p class="text-center mb-8">
                Untuk menunjang pembelajaran yang ada di Program Keahlian {{ major.name }}, adapun fasilitas yang
                dimiliki:
            </p>
            <Splide
                :options="{
                    rewind: true,
                    gap: '1rem',
                    autoplay: true,
                    interval: 2000,
                    perMove: 1,
                    perPage: isLargeScreen ? 3 : 1,
                    focus: 0,
                }"
                aria-label="My Favorite Images"
            >
                <SplideSlide v-for="(f, i) in major.major_detail.facilites">
                    <div
                        class="rounded-lg bg-sky-200 aspect-video overflow-hidden shadow-xl cursor-pointer"
                        @click="handleOpen(i)"
                    >
                        <img :src="useImage(f, 'medium')" alt="" class="object-cover" />
                    </div>
                </SplideSlide>
            </Splide>

            <GalleryModal
                :picture="mPicture"
                @close="handleClose"
                @next="handleNext"
                @prev="handlePrev"
                :prev="mIndex > 0"
                :next="mIndex < major.major_detail.facilites.length - 1"
            />
        </Section>
        <Section class="bg-slate-100">
            <div class="grid lg:grid-cols-2 gap-8 items-center justify-center">
                <div class="max-w-xl lg:max-w-none">
                    <div class="relative">
                        <div class="absolute md:left-0 md:top-1/2 md:-translate-y-1/2 -top-0 -translate-y-1/2 left-8">
                            <Animate show-class="animate__zoomIn" :threshold="1">
                                <div class="rounded-lg bg-smkth-yellow md:p-6 p-4">
                                    <div class="md:h-20 md:w-20 w-10 h-10">
                                        <img src="/icon/suitcase.png" />
                                    </div>
                                </div>
                            </Animate>
                        </div>
                        <div class="md:pr-8 md:pl-16">
                            <img
                                class="rounded-lg overflow-hidden"
                                src="~/assets/img/aef74ff1adb56bc52d5a64f7bd3d339e.jpeg"
                            />
                        </div>
                        <div class="absolute right-0 bottom-8 hidden md:block">
                            <Animate show-class="animate__zoomIn" :threshold="1">
                                <div class="rounded-lg bg-smkth-yellow h-16 w-16"></div>
                            </Animate>
                        </div>
                    </div>
                </div>
                <div>
                    <h1 class="text-3xl font-bold mb-2 md:text-center lg:text-left">Prospek Kerja Lulusan</h1>
                    <Line class="mb-6 lg:mx-0 md:mx-auto" />
                    <p class="text-sm mb-2">Peluang kerja lulusan Program Keahlian {{ major.name }} diantaranya :</p>
                    <ul class="grid md:grid-cols-2 gap-y-2 gap-x-4" id="opportunities">
                        <li v-for="(o, i) in major.major_detail.jobs.split('\n')" class="font-semibold">
                            <Animate
                                show-class="animate__fadeIn"
                                :style="{ animationDelay: i * 50 + 'ms' }"
                                :threshold="1"
                            >
                                {{ o }}
                            </Animate>
                        </li>
                    </ul>
                </div>
            </div>
        </Section>
    </Main>
</template>

<style>
#opportunities li {
    @apply relative mx-6;
}
#opportunities li::before {
    content: '';
    background-image: url('~/assets/check.svg');
    @apply w-4 h-4  block absolute -left-6 top-1 bg-center bg-no-repeat;
}
.carousel__track {
    /* @apply gap-2; */
}
</style>
