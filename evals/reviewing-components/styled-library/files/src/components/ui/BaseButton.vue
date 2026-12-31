<script setup>
// The app's button: PrimeVue's, in the two looks the app uses.
import Button from 'primevue/button';

defineProps({
    label: { type: String, required: true },
    variant: { type: String, default: 'primary', validator: (v) => ['primary', 'secondary'].includes(v) },
    disabled: { type: Boolean, default: false },
});
defineEmits(['click']);
</script>

<template>
    <Button
        :label="label"
        :severity="variant === 'secondary' ? 'secondary' : undefined"
        :outlined="variant === 'secondary'"
        :disabled="disabled"
        @click="$emit('click')"
    />
</template>
