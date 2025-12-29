<script lang="ts" setup>
const { data: majors } = await useApi('/majors', {
    query: { populate: ['thumb'], sort: 'id' },
});
</script>

<template>
    <Main>
        <Major :data="majors" class="pt-16" />
    </Main>
</template>

<style scoped></style>
