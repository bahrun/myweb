<script lang="ts" setup>
const props = defineProps<{
    label: string;
    required?: boolean;
    modelValue: string;
}>();

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
}>();
const name = props.label.toLowerCase();
</script>

<template>
    <div>
        <label :for="name" class="block text-sm font-semibold text-slate-900">{{ label }}</label>
        <textarea
            :id="name"
            rows="3"
            class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-smkth-yellow focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            autocomplete="off"
            :required="required"
            :value="modelValue"
            @input="emit('update:modelValue', ($event.target as any).value)"
        ></textarea>
    </div>
</template>

<style scoped></style>
