<script lang="ts" setup>
const props = defineProps<{
    data: any[];
}>();
</script>

<template>
    <Section title="Top Manajemen" class="bg-sky-100 overflow-hidden">
        <ul class="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap justify-center items-center gap-4">
            <PrincipalItem
                big
                class="lg:hidden"
                :name="data[0].name"
                :position="data[0].position"
                :picture="useImage(data[0].picture[0], 'medium')!"
            />
            <div class="w-full hidden md:block lg:hidden"></div>
            <PrincipalItem
                :name="data[1].name"
                :position="data[1].position"
                :picture="useImage(data[1].picture[0], 'medium')!"
            />
            <PrincipalItem
                class=""
                :name="data[2].name"
                :position="data[2].position"
                :picture="useImage(data[2].picture[0], 'medium')!"
            />
            <PrincipalItem
                big
                class="hidden lg:flex"
                :name="data[0].name"
                :position="data[0].position"
                :picture="useImage(data[0].picture[0], 'medium')!"
            />
            <PrincipalItem
                :name="data[4].name"
                :position="data[4].position"
                :picture="useImage(data[4].picture[0], 'medium')!"
            />
            <PrincipalItem
                :name="data[3].name"
                :position="data[3].position"
                :picture="useImage(data[3].picture[0], 'medium')!"
            />
        </ul>
    </Section>
</template>

<style scoped></style>
