<script lang="ts" setup>
const information = useInformation();
defineProps<{
    headline: string;
    subheadline: string;
    button: {
        text: string;
        dest: string;
    };
}>();

const self = ref(null);
const visible = useIsVisible(self, { threshold: 0.6 });
const ready = ref(false);
</script>

<template>
    <div class="h-full bg-black/60" ref="self">
        <Container class="text-white h-full">
            <div class="flex flex-col justify-center items-start h-full md:max-w-lg lg:max-w-2xl">
                <h1
                    class="text-4xl lg:text-5xl font-bold pt-8"
                    :class="[visible ? 'animate__animated animate__fadeInUpBig' : 'opacity-0']"
                >
                    Selamat Datang<br />
                    di {{ information.name }}
                </h1>
                <p
                    class="mt-4 animation-delay-400"
                    :class="[visible ? 'animate__animated animate__fadeInUpBig' : 'opacity-0']"
                    @animationend="ready = true"
                >
                    {{ subheadline }}
                </p>
                <div class="mt-8 flex flex-wrap gap-4">
                    <div :class="[ready ? 'animate__animated animate__zoomIn animate__fast' : 'opacity-0']">
                        <Button class="" :to="button.dest">{{ button.text }}</Button>
                    </div>
                    <div :class="[ready ? 'animate__animated animate__zoomIn animate__fast' : 'opacity-0']">
                        <ButtonAlt to="/ppdb">Cara Mendaftar</ButtonAlt>
                    </div>
                </div>
            </div>
        </Container>
    </div>
</template>

<style scoped></style>
