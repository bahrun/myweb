<script lang="ts" setup>
defineProps<{
    big?: boolean;
    name: string;
    position: string;
    picture: string;
}>();

const self = ref<HTMLElement | null>(null);
const visible = useIsVisible(self, { threshold: 0.6 });
</script>

<template>
    <li
        ref="self"
        :class="{ 'animate__animated animate__fadeInUp': visible, 'opacity-0': !visible, 'animation-delay-200': !big }"
    >
        <div
            :class="{
                'scale-110 my-3 lg:my-0 lg:mx-3 hover:scale-[120%] gap-6': big,
            }"
            class="w-64 px-2 py-6 bg-white shadow-xl rounded-xl flex items-center flex-col gap-4 hover:scale-110 transition"
        >
            <img
                :class="{ 'w-40': big }"
                class="rounded-full overflow-hidden border-smkth-yellow border-4 shadow-xl w-36"
                :src="picture"
                alt=""
            />

            <div class="flex flex-col items-center text-center">
                <h3 class="font-bold text-sm">{{ name }}</h3>
                <div class="mt-1 opacity-60 font-medium">{{ position }}</div>
            </div>
        </div>
    </li>
</template>

<style scoped></style>
