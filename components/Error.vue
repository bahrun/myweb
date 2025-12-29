<script lang="ts" setup></script>

<template>
    <Container class="flex flex-col items-center h-screen justify-center gap-8">
        <h1 class="text-2xl md:text-4xl font-bold max-w-lg leading-tight text-center">
            <slot />
        </h1>
        <Button :external="true" to="/">Kembali ke Beranda</Button>
    </Container>
</template>

<style scoped></style>
