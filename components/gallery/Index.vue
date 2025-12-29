<script lang="ts" setup>
const props = defineProps<{
    data: {
        album: string;
        albums: {
            name: string;
            slug: string;
        }[];
        pictures: {
            id: number;
            label: string;
            picture: any;
        }[];
    };
    stopLoad: boolean;
}>();
const picture = ref<{
    id: number;
    url: string;
    label: string;
}>();
const index = ref<number>(-1);
watch(index, index => {
    if (index == -1) return (picture.value = undefined);
    const p = props.data.pictures[index];
    picture.value = {
        label: p.label,
        url: useImage(p.picture, 'large') as string,
        id: p.id,
    };
});

function handleOpen(i: number) {
    index.value = i;
}
function handleClose() {
    index.value = -1;
}
function handlePrev() {
    if (index.value == 0) return;
    index.value--;
}
function handleNext() {
    if (index.value == props.data.pictures?.length - 1) return;
    index.value++;
}

const emit = defineEmits<{
    (e: 'loadMore'): void;
}>();

const wrapper = ref(null);
useInfiniteScroll(
    wrapper,
    () => {
        emit('loadMore');
    },
    {
        distance: 10,
        canLoadMore: () => !props.stopLoad,
    }
);
</script>

<template>
    <GalleryTab :albums="data.albums" :active="data.album" class="mb-20" />
    <div ref="wrapper">
        <GalleryList :album="data.album || '#'">
            <GalleryItem
                v-for="(picture, i) in data.pictures"
                @click="handleOpen(i)"
                :label="picture.label"
                :url="useImage(picture.picture, 'small')"
                :key="picture.id"
            />
        </GalleryList>
    </div>
    <GalleryModal
        :picture="picture"
        @close="handleClose"
        @next="handleNext"
        @prev="handlePrev"
        :prev="index > 0"
        :next="index < data.pictures.length - 1"
    />
</template>

<style></style>
