<script setup>
import Column from 'primevue/column';
import DataTable from 'primevue/datatable';

defineProps({ customers: { type: Array, required: true } });
</script>

<template>
    <DataTable :value="customers" paginator :rows="20" data-key="id">
        <Column field="name" header="Customer" sortable />
        <Column field="email" header="Email" />
        <Column field="balance" header="Balance" sortable />
    </DataTable>
</template>
