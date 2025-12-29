<script lang="ts" setup>
import { Splide, SplideSlide } from '@splidejs/vue-splide';

const route = useRoute();
const code = route.params.code;

const { data: teacher } = await useApi('/teachers', {
    query: {
        'filters[code]': code,
        populate: ['department', 'teacher_detail.educations', 'teacher_detail.gallery', 'picture'],
    },
    transform: data => data.data[0],
});

if (!teacher.value) throw showError({});

const isLargeScreen = useMediaQuery('(min-width: 1024px)');

const mPicture = ref<{
    id: number;
    url: string;
    label: string;
}>();

const mIndex = ref<number>(-1);
watch(mIndex, mIndex => {
    if (mIndex == -1) return (mPicture.value = undefined);
    const p = teacher.value.teacher_detail.gallery[mIndex];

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
    if (mIndex.value == teacher.value.teacher_detail.gallery?.length - 1) return;
    mIndex.value++;
}
</script>

<template>
    <Main class="bg-slate-100 overflow-hidden">
        <Banner title="Pendidik dan Tenaga Kependidikan" />

        <Container class="py-24">
            <div
                id="teacher-detail-grid"
                class="grid lg:grid-cols-[320px_1fr] md:grid-cols-[260px_1fr] lg:gap-x-12 gap-x-8 gap-y-6 items-start"
            >
                <div style="grid-area: a">
                    <Animate show-class="animate__fadeInRight">
                        <h1 class="font-bold">
                            <div class="text-xl">Hai, Saya</div>
                            <div class="text-3xl my-2">{{ teacher.name }}</div>
                        </h1>
                        <div class="mt-2 font-['Poppins'] font-medium">{{ teacher.department.name }}</div>
                    </Animate>
                </div>
                <div style="grid-area: b">
                    <Animate show-class="animate__fadeInLeft">
                        <div class="rounded-lg shadow-xl p-2 bg-white mb-6">
                            <div
                                class="aspect-square bg-red-200 rounded-md lg:h-[300px] md:h-[240px] mx-auto md:mt-0 overflow-hidden border-[2px] border-smkth-yellow"
                            >
                                <img class="w-full" :src="useImage(teacher.picture, 'large')" alt="" />
                            </div>
                            <TeacherSocial
                                class="justify-center p-2"
                                v-bind="{
                                    wa: teacher.whatsapp_url,
                                    fb: teacher.facebook_url,
                                    ig: teacher.instagram_url,
                                }"
                            />
                        </div>
                    </Animate>
                    <Animate show-class="animate__fadeInLeft" class="animation-delay-200">
                        <div class="rounded-lg shadow-xl p-4 bg-white">
                            <h2 class="text-lg font-bold">Riwayat Pendidikan</h2>
                            <ul class="py-2 mt-2 flex flex-col gap-4">
                                <li
                                    class="grid grid-cols-[40px_1fr] gap-3 items-center hover:translate-x-1.5 transition"
                                    v-for="e in teacher.teacher_detail.educations"
                                >
                                    <svg
                                        width="41"
                                        height="41"
                                        viewBox="0 0 41 41"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <rect x="0.35498" y="0.682739" width="40" height="40" rx="5" fill="#BDBDBD" />
                                        <path
                                            d="M12.355 18.6827L20.355 14.6827L28.355 18.6827L20.355 22.6827L12.355 18.6827Z"
                                            stroke="white"
                                            stroke-width="2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                        <path
                                            d="M28.355 18.6827V22.6827"
                                            stroke="white"
                                            stroke-width="2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                        <path
                                            d="M15.355 20.6827V25.6827C15.355 25.6827 15.8095 27.6827 20.355 27.6827C24.9004 27.6827 25.355 25.6827 25.355 25.6827V20.6827"
                                            stroke="white"
                                            stroke-width="2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                    </svg>
                                    <div class="font-['Poppins']">
                                        <div class="text-sm font-bold">{{ e.name }}</div>
                                        <div class="text-xs">{{ e.major }}</div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </Animate>
                </div>
                <div style="grid-area: c">
                    <Animate show-class="animate__fadeInRight" class="animation-delay-200">
                        <div class="mb-4">
                            <p>
                                {{ teacher.description }}
                            </p>
                            <p>
                                {{ teacher.teacher_detail.about }}
                            </p>
                        </div>
                    </Animate>
                    <Animate show-class="animate__fadeInRight" class="animation-delay-400">
                        <div class="grid md:grid-cols-2 items-start gap-4 mb-6">
                            <div>
                                <ul class="flex flex-col gap-2">
                                    <li class="text-sm flex items-start font-medium gap-2">
                                        <Icon name="bxs-map" class="text-xl" />
                                        {{ teacher.teacher_detail.address }}
                                    </li>
                                    <li class="text-sm flex items-start font-medium gap-2">
                                        <Icon name="bxs-envelope" class="text-xl" />
                                        {{ teacher.teacher_detail.email }}
                                    </li>
                                    <li class="text-sm flex items-start font-medium gap-2">
                                        <Icon name="bxs-phone" class="text-xl" />
                                        {{ teacher.teacher_detail.phone }}
                                    </li>
                                </ul>
                            </div>
                            <div class="flex items-center gap-4">
                                <svg
                                    width="55"
                                    height="56"
                                    viewBox="0 0 55 56"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <rect y="0.293579" width="55" height="55" rx="5" fill="#004674" />
                                    <rect x="16" y="15" width="24" height="26" fill="white" fill-opacity="0.01" />
                                    <path
                                        fill-rule="evenodd"
                                        clip-rule="evenodd"
                                        d="M37.4507 29.0987H32.2821V28.1012C32.2821 27.6375 31.9349 27.2619 31.5074 27.2619C31.0796 27.2619 30.7327 27.6375 30.7327 28.1012V29.0987H25.2673V28.1012C25.2673 27.6375 24.9204 27.2619 24.4926 27.2619C24.0651 27.2619 23.7182 27.6375 23.7182 28.1012V29.0987H18.5493V23.3083H24.3183C24.3745 23.3224 24.4326 23.3315 24.4926 23.3315C24.553 23.3315 24.611 23.3224 24.6672 23.3083H31.3328C31.389 23.3224 31.4471 23.3315 31.5074 23.3315C31.5675 23.3315 31.6255 23.3224 31.6818 23.3083H37.4507V29.0987ZM37.4507 36.5676H18.5493V30.7772H23.7182V31.7187C23.7182 32.1823 24.0651 32.5579 24.4926 32.5579C24.9204 32.5579 25.2673 32.1823 25.2673 31.7187V30.7772H30.7327V31.7187C30.7327 32.1823 31.0796 32.5579 31.5074 32.5579C31.9349 32.5579 32.2821 32.1823 32.2821 31.7187V30.7772H37.4507V36.5676ZM25.2673 21.63H30.7327V19.9283H25.2673V21.63ZM38.2254 21.6298H32.2821V19.0891C32.2821 18.6255 31.9349 18.2499 31.5074 18.2499H24.4926C24.0651 18.2499 23.7182 18.6255 23.7182 19.0891V21.6298H17.7747C17.3471 21.6298 17 22.0056 17 22.469V37.4068C17 37.8702 17.3471 38.2458 17.7747 38.2458H38.2254C38.6529 38.2458 39 37.8702 39 37.4068V22.469C39 22.0056 38.6529 21.6298 38.2254 21.6298Z"
                                        fill="white"
                                    />
                                </svg>
                                <div>
                                    <p class="font-['Poppins']">
                                        Tahun Masuk
                                        <span class="block font-bold">{{ teacher.teacher_detail.year_in }}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Animate>

                    <Animate show-class="animate__fadeInUp">
                        <h3 class="font-bold text-2xl">Galeri Mengajar</h3>

                        <div class="mt-4">
                            <div v-if="!teacher.teacher_detail.gallery" class="font-semibold italic">*Segera hadir</div>

                            <Splide
                                v-else
                                :options="{
                                    rewind: true,
                                    gap: '1rem',
                                    autoplay: true,
                                    interval: 2000,
                                    perMove: 1,
                                    perPage: isLargeScreen ? 2 : 1,
                                    focus: 0,
                                }"
                                aria-label="My Favorite Images"
                            >
                                <SplideSlide v-for="(p, i) in teacher.teacher_detail.gallery">
                                    <div
                                        class="rounded-lg w-full aspect-video flex items-center justify-center overflow-hidden cursor-pointer"
                                        @click="handleOpen(i)"
                                    >
                                        <img :src="useImage(p, 'medium')" class="w-full" />
                                    </div>
                                </SplideSlide>
                            </Splide>
                        </div>
                    </Animate>
                    <GalleryModal
                        v-if="teacher.teacher_detail.gallery"
                        :picture="mPicture"
                        @close="handleClose"
                        @next="handleNext"
                        @prev="handlePrev"
                        :prev="mIndex > 0"
                        :next="mIndex < teacher.teacher_detail.gallery.length - 1"
                    />
                </div>
            </div>
        </Container>
    </Main>
</template>

<style>
#teacher-detail-grid {
    grid-template-areas: 'a' 'b' 'c';
}
@media (min-width: 768px) {
    #teacher-detail-grid {
        grid-template-areas: 'b a' 'b c';
        grid-template-rows: auto 1fr;
    }
}
</style>
