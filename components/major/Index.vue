<script lang="ts" setup>
const props = defineProps<{
    data: any;
}>();
</script>

<template>
    <Section title="Program Keahlian" class="bg-sky-100 overflow-hidden">
        <MajorList>
            <MajorListItem
                v-for="(p, i) in data"
                :index="i"
                :thumbnail="useImage(p.thumb, 'small')"
                :name="p.name"
                :slug="p.slug"
                :description="p.description"
                :key="i"
            />
        </MajorList>
    </Section>
</template>

<style scoped></style>
