<script setup>
import Button from 'primevue/button';
import Dialog from 'primevue/dialog';

const props = defineProps({ customerName: { type: String, required: true } });
const emit = defineEmits(['delete']);
const visible = defineModel('visible', { type: Boolean, default: false });
</script>

<template>
    <Dialog v-model:visible="visible" modal header="Delete customer" :style="{ width: '30rem' }" :closable="false">
        <p>Delete {{ props.customerName }} and all of their invoices? This can't be undone.</p>
        <template #footer>
            <Button label="Keep" text @click="visible = false" />
            <Button label="Delete" class="!bg-red-600 !border-red-600" @click="emit('delete'); visible = false" />
        </template>
    </Dialog>
</template>
