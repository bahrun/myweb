<script lang="ts" setup>
const props = defineProps<{
    teacher: any;
}>();

const self = ref<HTMLElement | null>(null);
const visible = useIsVisible(self, { threshold: 0.6 });
const ready = ref(false);
</script>

<template>
    <div
        ref="self"
        :class="{
            'animate__animated animate__fadeInUp': visible,
            'opacity-0': !visible,
        }"
        @animationend.self="ready = true"
        class="rounded-lg shadow-xl p-2 bg-white"
    >
        <div class="grid md:grid-cols-[auto_1fr] gap-2 items-center hover:scale-[102%] transition overflow-hidden">
            <div
                class="aspect-square relative z-10 rounded-md h-[200px] mx-auto mt-2 md:mt-0 overflow-hidden border-[2px] border-smkth-yellow"
            >
                <img class="w-full" :src="useImage(teacher.picture, 'medium')" alt="" />
            </div>
            <div
                :class="{ 'animate__animated animate__fadeInLeft animate__fast': ready, 'opacity-0': !ready }"
                class="flex flex-col p-4 h-full md:items-start items-center text-center md:text-left"
            >
                <h2 class="text-lg font-bold">
                    <NuxtLink :to="'/guru/' + teacher.code" class="hover:underline">
                        {{ teacher.name }}
                    </NuxtLink>
                </h2>
                <div class="mt-1 font-['Poppins'] font-medium text-sm">{{ teacher.department.name }}</div>
                <p class="mt-2 text-xs leading-[14px]">
                    {{ teacher.description }}
                </p>
                <TeacherSocial
                    v-bind="{
                        wa: teacher.whatsapp_url,
                        fb: teacher.facebook_url,
                        ig: teacher.instagram_url,
                    }"
                    class="md:ml-auto md:mt-auto mt-8"
                />
            </div>
        </div>
    </div>
</template>

<style scoped></style>
