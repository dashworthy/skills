<script setup>
// The app's dialog: PrimeVue's, modal, not draggable, with a footer slot for its buttons.
import Dialog from 'primevue/dialog';

defineProps({ title: { type: String, required: true } });
const visible = defineModel('visible', { type: Boolean, default: false });
</script>

<template>
    <Dialog v-model:visible="visible" modal :header="title" :draggable="false" class="w-[32rem]">
        <slot />
        <template #footer>
            <slot name="footer" />
        </template>
    </Dialog>
</template>
