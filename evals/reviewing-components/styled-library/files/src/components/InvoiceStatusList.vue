<script setup>
import { ref } from 'vue';

defineProps({
    groups: { type: Array, required: true }, // [{ status: 'Overdue', invoices: [{ id, number, customer, amount }] }]
});
const open = ref(new Set(['Overdue']));

function toggle(status) {
    const next = new Set(open.value);
    next.has(status) ? next.delete(status) : next.add(status);
    open.value = next;
}
</script>

<template>
    <div class="divide-y rounded-lg border">
        <section v-for="group in groups" :key="group.status">
            <h3>
                <button
                    type="button"
                    class="flex w-full items-center justify-between px-4 py-3 text-left font-medium"
                    :aria-expanded="open.has(group.status)"
                    :aria-controls="`status-${group.status}`"
                    @click="toggle(group.status)"
                >
                    {{ group.status }} ({{ group.invoices.length }})
                    <span aria-hidden="true">{{ open.has(group.status) ? '▴' : '▾' }}</span>
                </button>
            </h3>
            <ul v-show="open.has(group.status)" :id="`status-${group.status}`" class="px-4 pb-3">
                <li v-for="invoice in group.invoices" :key="invoice.id" class="flex justify-between py-1 text-sm">
                    <span>{{ invoice.number }} · {{ invoice.customer }}</span>
                    <span>{{ invoice.amount }}</span>
                </li>
            </ul>
        </section>
    </div>
</template>
