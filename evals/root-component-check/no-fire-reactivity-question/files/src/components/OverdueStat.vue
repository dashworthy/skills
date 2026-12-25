<script setup>
defineProps({ count: { type: Number, required: true }, change: { type: String, required: true } });
</script>

<template>
    <div class="rounded-lg border p-4">
        <p class="text-sm text-gray-500">Overdue invoices</p>
        <p class="text-3xl font-semibold tabular-nums">{{ count }}</p>
        <span class="mt-1 inline-block rounded bg-red-50 px-1.5 text-xs text-red-700">{{ change }}</span>
    </div>
</template>
