<script lang="ts" setup>
defineProps<{
    data: any;
}>();
</script>

<template>
    <Section title="Mengapa SMK Tunas Harapan Pati" class="bg-smkth-blue-dark text-white">
        <FeatureList>
            <FeatureListItem
                v-for="(f, i) in data"
                :key="i"
                :name="f.name"
                :icon="f.icon"
                :description="f.description"
            />
        </FeatureList>
    </Section>
</template>

<style scoped></style>
