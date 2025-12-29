<script lang="ts" setup>
const info = useInformation();
defineProps<{
    label: string;
    description: string;
}>();

const self = ref<HTMLElement | null>(null);
const visible = useIsVisible(self, { threshold: 0.6 });
</script>

<template>
    <div ref="self">
        <h2
            class="text-xl lg:text-2xl font-bold mb-6"
            :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
        >
            {{ label }}
        </h2>
        <div class="flex flex-col gap-4">
            <p class="animation-delay-200" :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']">
                {{ description }}
            </p>
            <ul
                class="flex flex-col gap-2 animation-delay-400"
                :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
            >
                <li class="">
                    <div class="text-sm font-bold text-slate-900">Alamat</div>
                    {{ info.address }}
                </li>
                <li class="">
                    <div class="text-sm font-bold text-slate-900">Email</div>
                    {{ info.email }}
                </li>
                <li class="">
                    <div class="text-sm font-bold text-slate-900">Telepon</div>
                    {{ info.phone }}
                </li>
            </ul>
        </div>
    </div>
</template>

<style scoped></style>
