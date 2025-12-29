<script lang="ts" setup>
const { data } = await useApi('/contact', {
    query: {
        fields: ['label', 'labelAlt', 'description', 'descriptionAlt'],
    },
});
</script>

<template>
    <Main>
        <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15849.881115451562!2d111.0568742!3d-6.7123187!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xf5c3756be55017dc!2sSMK%20Tunas%20Harapan%20Pati!5e0!3m2!1sen!2sid!4v1673213919803!5m2!1sen!2sid"
            width="100%"
            height="384"
            style="border: 0"
            allowfullscreen="true"
            loading="lazy"
        ></iframe>

        <Container class="-translate-y-20">
            <div
                class="grid grid-cols-1 lg:grid-cols-2 p-8 md:p-12 gap-8 rounded-lg shadow-xl overflow-hidden"
                style="background: #f2f2f2"
            >
                <ContactInfo :label="data.label" :description="data.description" />
                <ContactForm :label="data.labelAlt" :description="data.descriptionAlt" />
            </div>
        </Container>
    </Main>
</template>

<style scoped></style>
