<script lang="ts" setup>
const info = useInformation();

const year = new Date().getFullYear();
</script>

<template>
    <footer class="" v-if="info">
        <div class="bg-neutral-900">
            <Container
                class="text-base py-20 grid grid-cols-1 md:grid-cols-[1fr,auto,auto] lg:grid-cols-[2fr,1.5fr,auto,auto] gap-y-8 gap-x-12"
            >
                <FooterMenu :title="info.registration.label" class="md:col-span-3 lg:col-span-1">
                    <FooterMenuItem>{{ info.registration.description }}</FooterMenuItem>
                    <li class="mt-4 mb-0 flex gap-4 flex-wrap">
                        <Button :to="info.registration.url">Daftar Sekarang</Button>
                        <ButtonAlt :to="info.registration.url2">Hubungi Via WhatsApp</ButtonAlt>
                    </li>
                </FooterMenu>
                <FooterMenu title="Hubungi Kami">
                    <FooterMenuItem>{{ info.address }}</FooterMenuItem>
                    <FooterMenuItem>{{ info.email }}</FooterMenuItem>
                    <FooterMenuItem>{{ info.phone }}</FooterMenuItem>
                </FooterMenu>
                <FooterMenu title="Sosial Media">
                    <FooterMenuItem v-for="social in info.socials" :to="social.dest">{{ social.text }}</FooterMenuItem>
                </FooterMenu>
                <FooterMenu title="Link Terkait">
                    <FooterMenuItem to="/tefa">Produk TEFA</FooterMenuItem>
                    <FooterMenuItem to="/guru">Daftar Guru</FooterMenuItem>
                    <FooterMenuItem to="/profil/sejarah">Sejarah</FooterMenuItem>
                    <FooterMenuItem to="/blog">Blog</FooterMenuItem>
                </FooterMenu>
            </Container>
        </div>
        <div class="bg-black">
            <Container class="text-center text-base py-4">
                <p class="text-neutral-400">&copy; {{ year }} {{ info.name }}, All rights reserved.</p>
            </Container>
        </div>
    </footer>
</template>

<style scoped></style>
