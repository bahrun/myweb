<script lang="ts" setup>
const name = ref<string>('');
const email = ref<string>('');
const message = ref<string>('');
const state = ref<'success' | 'failed' | 'loading' | undefined>();

defineProps<{
    label: string;
    description: string;
}>();

async function handleSubmit() {
    state.value = 'loading';
    const { error } = await useApi('/messages', {
        method: 'post',
        body: {
            data: {
                name: name.value,
                email: email.value,
                message: message.value,
            },
        },
    });

    if (error.value) {
        state.value = 'failed';
        return;
    }
    state.value = 'success';
    name.value = '';
    email.value = '';
    message.value = '';
}

const self = ref<HTMLElement | null>(null);
const visible = useIsVisible(self, { threshold: 0.6 });
</script>

<template>
    <div ref="self">
        <h2
            class="text-xl lg:text-2xl font-bold mb-6 animation-delay-200"
            :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
        >
            {{ label }}
        </h2>
        <p class="mb-4" :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']">{{ description }}</p>
        <form
            @submit.prevent="handleSubmit"
            class="grid grid-cols-1 lg:grid-cols-2 gap-4 animation-delay-400"
            :class="[visible ? 'animate__animated animate__fadeInUp' : 'opacity-0']"
        >
            <FormTextbox label="Name" v-model="name" required />
            <FormTextbox label="Email" v-model="email" required type="email" />
            <FormTextarea label="Pesan" v-model="message" required class="lg:col-span-2" />

            <div class="mt-2 flex flex-col md:flex-row gap-4 lg:col-span-2">
                <Button type="submit">Kirim Pesan</Button>
                <div
                    v-if="state"
                    class="text-sm font-bold text-center md:text-left p-4 rounded-lg"
                    :class="{
                        'bg-green-300': state == 'success',
                        'bg-red-300': state == 'failed',
                    }"
                >
                    <p v-if="state == 'loading'">Tunggu sebentar...</p>
                    <p v-else-if="state == 'success'">Pesan Anda berhasil terkirim.</p>
                    <p v-else-if="state == 'failed'">Pesan Anda tidak terkirim.</p>
                </div>
            </div>
        </form>
    </div>
</template>

<style scoped></style>
