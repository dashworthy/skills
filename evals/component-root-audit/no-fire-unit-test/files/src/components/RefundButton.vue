<script setup>
import BaseButton from '@/components/ui/BaseButton.vue';

defineProps({ invoiceNumber: { type: String, required: true } });
const emit = defineEmits(['refund']);
</script>

<template>
    <BaseButton label="Issue refund" variant="secondary" @click="emit('refund')" />
</template>
