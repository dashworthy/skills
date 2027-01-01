<script setup>
import { ref } from 'vue';
import ConfirmArchiveDialog from '@/components/ConfirmArchiveDialog.vue';
import InvoiceStatusList from '@/components/InvoiceStatusList.vue';
import OverdueStat from '@/components/OverdueStat.vue';
import RefundButton from '@/components/RefundButton.vue';
import RevenueStat from '@/components/RevenueStat.vue';
import { useInvoices } from '@/composables/useInvoices';

const { groups } = useInvoices([
    { id: 1, number: 'INV-1042', customer: 'Northwind', amount: '$1,200.00', status: 'Overdue' },
    { id: 2, number: 'INV-1043', customer: 'Contoso', amount: '$480.00', status: 'Paid' },
]);
const archiving = ref(false);
</script>

<template>
    <main class="grid gap-6 p-6">
        <div class="grid grid-cols-2 gap-4">
            <RevenueStat amount="$48,210" change="+8% on last month" />
            <OverdueStat :count="7" change="+2 on last month" />
        </div>
        <InvoiceStatusList :groups="groups" />
        <div class="flex gap-2">
            <RefundButton invoice-number="INV-1042" />
            <button type="button" @click="archiving = true">Archive</button>
        </div>
        <ConfirmArchiveDialog v-model:visible="archiving" invoice-number="INV-1042" />
    </main>
</template>
