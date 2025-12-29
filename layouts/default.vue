<script lang="ts" setup>
const { data: info } = await useApi('/information', {
    query: {
        fields: ['name', 'address', 'email', 'phone'],
        populate: ['logo', 'banner', 'socials'],
    },
});
const { data: nav } = await useApi('/navigation', {
    query: { populate: 'header', fields: ['id'] },
});
const { data: reg } = await useApi('/registration', {
    query: { fields: ['url', 'url2', 'label', 'description'] },
});
const { data: majors } = await useApi('/majors', {
    query: { fields: ['name', 'slug'] },
});
const { data: register } = await useApi('/register', {});

useInformation().value = info as any;
useInformation().value.registration = {
    ...reg.value,
    url: register.value.register_url,
    url2: register.value.whatsapp_url,
};
useInformation().value.majors = majors.value;
useNavigation().value = nav as any;
</script>

<template>
    <Body class="text-black">
        <div class="flex flex-col min-h-screen">
            <Header />
            <slot />
            <Footer class="mt-auto" />
        </div>
    </Body>
</template>

<style scoped></style>
