import { computed, ref } from 'vue';

/** The invoices on the page, grouped by status for InvoiceStatusList. */
export function useInvoices(initial = []) {
    const invoices = ref(initial);
    const groups = computed(() => {
        const by = new Map();
        for (const invoice of invoices.value) {
            if (!by.has(invoice.status)) by.set(invoice.status, []);
            by.get(invoice.status).push(invoice);
        }
        return [...by].map(([status, list]) => ({ status, invoices: list }));
    });
    return { invoices, groups };
}
