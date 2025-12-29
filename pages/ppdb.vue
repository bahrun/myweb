<script lang="ts" setup>
const { data: majors } = await useApi('/majors', {
    query: { populate: ['thumb'], sort: 'id' },
});

const { data: register } = await useApi('/register', {
    query: { populate: ['pamflet_img'] },
});

const info = useInformation();
</script>

<template>
    <Main class="">
        <div class="bg-cover bg-center bg-no-repeat h-[36rem ]" :style="{ backgroundImage: `url(/img/bg-ppdb.jpg)` }">
            <div class="bg-black/40">
                <Container class="h-[36rem] flex items-center">
                    <div class="">
                        <h1 class="text-white text-4xl lg:text-5xl font-bold">
                            Penerimaan <br />
                            Peserta Didik Baru
                        </h1>
                        <Line class="mt-8" />
                    </div>
                </Container>
            </div>
        </div>

        <div class="relative bg-white">
            <div class="w-full h-44 bg-smkth-blue absolute"></div>
            <Container class="-translate-y-28 relative z-10">
                <div class="border border-1 border-black/20 bg-white rounded-lg shadow-lg p-12 pb-24">
                    <div class="flex flex-col items-center py-8">
                        <h2 class="text-3xl font-bold text-center">Alur Pendaftaran</h2>
                        <Line class="mt-6 mb-12" />
                    </div>
                    <div class="grid lg:grid-cols-2 grid-cols-1 gap-x-60 lg:gap-y-0 gap-y-10 relative">
                        <div
                            class="hidden lg:block h-full w-1 bg-slate-300 absolute top-0 left-[50%] -translate-x-[50%]"
                        ></div>
                        <div class="hidden lg:block col-span-2 h-20"></div>
                        <div>
                            <h3 class="text-2xl font-bold relative">
                                Pendaftaran Online
                                <div class="absolute right-0 translate-x-28 top-[50%] hidden lg:block">
                                    <div class="relative">
                                        <div class="h-1 w-20 bg-slate-300"></div>
                                        <div
                                            class="h-12 w-12 bg-slate-200 rounded-full absolute top-[50%] -translate-y-[50%] right-0 translate-x-8"
                                        ></div>
                                    </div>
                                </div>
                            </h3>
                            <Line class="mt-4" />
                            <p class="mt-4">
                                Melakukan pendaftaran Online melalui website atau bisa juga datang langsung ke sekolah
                                untuk melakukan pendaftaran
                            </p>

                            <Button :to="register.register_url" class="bg-smkth-blue mt-6">Link Pendaftaran</Button>
                        </div>
                        <div class="row-span-2 mb-12 hidden lg:block">
                            <img src="/img/phone-ppdb.png" alt="" />
                        </div>
                        <div>
                            <h3 class="text-2xl font-bold relative">
                                Mengisi Form Data Diri
                                <div class="absolute right-0 translate-x-28 top-[50%] hidden lg:block">
                                    <div class="relative">
                                        <div class="h-1 w-20 bg-slate-300"></div>
                                        <div
                                            class="h-12 w-12 bg-slate-200 rounded-full absolute top-[50%] -translate-y-[50%] right-0 translate-x-8"
                                        ></div>
                                    </div>
                                </div>
                            </h3>
                            <p class="mt-4">Mengisi Formulir data diri</p>
                            <ul class="list-disc list-inside mt-2">
                                <li>NISN (Nomor Induk Siswa Nasional)</li>
                                <li>NIK (Nomor Induk Kependudukan)</li>
                            </ul>
                        </div>
                        <div class="mb-12 hidden lg:block">
                            <img src="/img/pilih-jurusan.png" alt="" />
                        </div>
                        <div class="">
                            <h3 class="text-2xl font-bold relative">
                                Memilih Program Keahlian

                                <div class="absolute left-0 -translate-x-28 top-[50%] hidden lg:block">
                                    <div class="relative">
                                        <div class="h-1 w-20 bg-slate-300"></div>
                                        <div
                                            class="h-12 w-12 bg-slate-200 rounded-full absolute top-[50%] -translate-y-[50%] left-0 -translate-x-8"
                                        ></div>
                                    </div>
                                </div>
                            </h3>
                            <p class="mt-4">Tentukan Jurusan yang sesuai dengan bakan minati dan Daftar</p>
                            <p class="mt-2">
                                Setelah melakukan Pendaftaran Online, Cetak formulir/Bukti Pendaftaran Online
                            </p>
                        </div>
                        <div class="mb-12">
                            <h3 class="text-2xl font-bold relative">
                                Melakukan Daftar Ulang di Sekolah
                                <div class="absolute right-0 translate-x-28 top-[50%] hidden lg:block">
                                    <div class="relative">
                                        <div class="h-1 w-20 bg-slate-300"></div>
                                        <div
                                            class="h-12 w-12 bg-slate-200 rounded-full absolute top-[50%] -translate-y-[50%] right-0 translate-x-8"
                                        ></div>
                                    </div>
                                </div>
                            </h3>
                            <p class="mt-4">Datang ke Sekolah untuk melakukan daftar ulang dengan membawa :</p>
                            <ul class="list-disc list-inside mt-2">
                                <li>Menyerahkan Bukti Pendaftaran Online</li>
                                <li>Menyerahkan Fotokopi Kartu Keluarga</li>
                                <li>Membawa Materai 10Ribu sebanyak 2 Lembar</li>
                                <li>Membayar Biaya pendidikan Angsuran Ke-1</li>
                            </ul>
                        </div>
                        <div
                            class="bg-smkth-blue text-white text-center p-6 max-w-[300px] rounded-lg shadow-lg self-end relative lg:translate-y-8"
                        >
                            <div class="absolute left-0 -translate-x-28 bottom-12 hidden lg:block">
                                <div class="relative">
                                    <div class="h-1 w-20 bg-slate-300"></div>
                                    <div
                                        class="h-12 w-12 bg-slate-200 rounded-full absolute top-[50%] -translate-y-[50%] left-0 -translate-x-8"
                                    ></div>
                                </div>
                            </div>
                            <div class="text-3xl font-bold">SELAMAT!</div>
                            <div class="mt-2">Anda sudah resmi menjadi Siswa SMK Tunas Harapan Pati</div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>

        <div
            class="min-h-[18rem] bg-cover bg-center bg-no-repeat bg-fixed"
            :style="{ backgroundImage: `url('/img/tunas-drone-bg.jpg')` }"
        >
            <div class="bg-black/60">
                <Container class="py-24">
                    <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h1 class="text-3xl font-bold max-w-xl text-white">
                                Punya Pertanyaan Tentang Penerimaan Peserta Didik Baru?
                            </h1>
                            <Line class="mt-4" />
                        </div>
                        <div class="mt-8 lg:mt-0">
                            <Button :to="register.whatsapp_url">Hubungi Via WhatsApp</Button>
                        </div>
                    </div>
                </Container>
            </div>
        </div>
        <div class="">
            <Container class="py-20">
                <div class="grid md:grid-cols-2 items-center gap-12">
                    <div class="flex justify-center p-12">
                        <div class="bg-smkth-blue md:h-60 md:w-auto w-full aspect-square rounded-full">
                            <img
                                class="h-full object-cover scale-[175%]"
                                :src="useImage(register.pamflet_img, 'medium')"
                                alt=""
                            />
                        </div>
                    </div>
                    <div>
                        <h1 class="text-3xl font-bold max-w-xl">Unduh Brosur Penerimaan Peserta Didik Baru</h1>
                        <Line class="mt-4" />
                        <div class="mt-12">
                            <Button :to="register.pamflet_url" class="bg-smkth-blue">Unduh Sekarang</Button>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
        <div class="bg-sky-100">
            <Major :data="majors" />
        </div>
    </Main>
</template>

<style scoped></style>
