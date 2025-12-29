<script lang="ts" setup>
const props = withDefaults(
    defineProps<{
        label?: string;
        required?: boolean;
        type?: string;
        placeholder?: string;
        modelValue: string;
    }>(),
    {
        type: 'text',
        label: '',
    }
);

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
}>();

const name = props.label.toLowerCase();
</script>

<template>
    <div class="">
        <label v-if="label" :for="name" class="block text-sm font-semibold text-slate-900 mb-1">{{ label }}</label>
        <input
            :type="type"
            :id="name"
            class="block w-full border-gray-300 rounded-md shadow-sm focus:border-smkth-yellow focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            autocomplete="off"
            :required="required"
            :value="modelValue"
            :placeholder="placeholder"
            @input="emit('update:modelValue', ($event.target as any).value)"
        />
    </div>
</template>

<style scoped></style>
