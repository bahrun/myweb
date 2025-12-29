<script lang="ts" setup>
const info = useInformation();
const nav = useNavigation();

const open = ref(false);
function handleToggleClick() {
    open.value = !open.value;
}
function handleOverlayClick() {
    open.value = false;
}
function handleLinkClick() {
    open.value = false;
}
</script>

<template>
    <header v-if="info && nav" class="bg-white border-b-2 border-slate-300 fixed w-full top-0 z-50">
        <Container class="flex lg:h-24 h-20 items-center justify-between relative">
            <NuxtLink to="/">
                <h1 class="text-2xl font-bold flex items-center gap-3">
                    <img class="w-10 lg:hidden" :src="info.logo.url" />
                    <span class="hidden lg:inline">{{ info.name }}</span>
                </h1>
            </NuxtLink>
            <Transition name="fade">
                <Overlay
                    v-if="open"
                    @click="handleOverlayClick"
                    class="bottom-0 left-0 lg:hidden translate-y-full absolute"
                />
            </Transition>
            <div class="">
                <Transition name="fade">
                    <HeaderMenu v-show="open" @click="handleLinkClick">
                        <HeaderMenuItem v-for="(item, i) in nav.header" :key="i" :data="item" />
                        <li class="lg:ml-2">
                            <Button :to="info.registration.url" target="_blank">Daftar Sekarang</Button>
                        </li>
                    </HeaderMenu>
                </Transition>
            </div>
            <HeaderMenuToggle class="lg:hidden" @click="handleToggleClick" />
        </Container>
    </header>
</template>

<style scoped></style>
