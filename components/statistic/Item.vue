<script lang="ts" setup>
defineProps<{
    name: string;
    value: string;
    icon: string;
}>();
</script>

<template>
    <div>
        <!-- display the key and value -->
        <div class="text-white flex items-center gap-4">
            <Animate show-class="animate__zoomIn animate__faster" :threshold="1">
                <Icon :name="icon" class="text-smkth-yellow text-7xl" />
            </Animate>
            <Animate show-class="animate__fadeInRight animate__faster" :threshold="1">
                <div class="flex flex-col items-start gap-2">
                    <div class="text-5xl font-bold">{{ value }}</div>
                    <div class="text-xl font-bold">{{ name }}</div>
                </div>
            </Animate>
        </div>
    </div>
</template>

<style scoped></style>
