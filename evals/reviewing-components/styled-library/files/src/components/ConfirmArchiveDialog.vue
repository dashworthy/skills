<script setup>
import { computed, ref } from 'vue';
import Textarea from 'primevue/textarea';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseDialog from '@/components/ui/BaseDialog.vue';

const props = defineProps({ invoiceNumber: { type: String, required: true } });
const emit = defineEmits(['archive']);
const visible = defineModel('visible', { type: Boolean, default: false });
const reason = ref('');
const ready = computed(() => reason.value.trim().length >= 10);

function archive() {
    emit('archive', reason.value.trim());
    visible.value = false;
    reason.value = '';
}
</script>

<template>
    <BaseDialog v-model:visible="visible" :title="`Archive invoice ${props.invoiceNumber}`">
        <label for="archive-reason" class="block text-sm font-medium">Why are you archiving it?</label>
        <Textarea id="archive-reason" v-model="reason" rows="3" class="mt-1 w-full" />
        <template #footer>
            <BaseButton label="Cancel" variant="secondary" @click="visible = false" />
            <BaseButton label="Archive" :disabled="!ready" @click="archive" />
        </template>
    </BaseDialog>
</template>
