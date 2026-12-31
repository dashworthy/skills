<script setup>
defineProps({ amount: { type: String, required: true }, change: { type: String, required: true } });
</script>

<template>
    <div class="rounded-lg border p-4">
        <p class="text-sm text-gray-500">Revenue this month</p>
        <p class="text-3xl font-semibold tabular-nums">{{ amount }}</p>
        <span class="mt-1 inline-block rounded bg-green-50 px-1.5 text-xs text-green-700">{{ change }}</span>
    </div>
</template>
