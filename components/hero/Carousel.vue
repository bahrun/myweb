<script lang="ts" setup>
const info = useInformation();
const props = defineProps<{
    images: [];
}>();
const self = ref<HTMLElement | null>(null);
const count = ref(0);

function handleAnimationEnd() {
    if (!self.value) return;
    self.value.prepend(self.value.lastElementChild as Node);
}

onMounted(() => {
    if (!self.value) return;
    [...self.value.children].forEach(child => {
        if ((child as HTMLImageElement).complete) {
            count.value++;
        } else {
            child.addEventListener('load', () => {
                count.value++;
            });
        }
    });
});
</script>

<template>
    <div class="h-screen w-full absolute -z-10">
        <div v-show="count == images.length" ref="self" @animationend="handleAnimationEnd">
            <img
                v-for="(img, i) in images"
                :key="i"
                :src="useImage(img)"
                class="w-full h-full object-cover absolute last:animate-lazy-hide"
            />
        </div>
        <Transition name="fade">
            <img
                v-if="count != images.length"
                class="w-full h-full object-cover blur-xl"
                :src="useImage(info.banner, 'thumbnail')"
            />
        </Transition>
    </div>
</template>
