import { router } from '@inertiajs/react';

type Order = { id: number; customer: string; shop: string; bike: string; status: string; quoted: string; notes: number };

export default function Index({ orders, statuses, status }: { orders: Order[]; statuses: string[]; status: string | null }) {
    return (
        <div className="p-6">
            <h1 className="text-xl font-semibold">Work orders</h1>
            <select value={status ?? ''} onChange={(e) => router.get('/', e.target.value ? { status: e.target.value } : {})}>
                <option value="">All</option>
                {statuses.map((s) => (
                    <option key={s} value={s}>{s.replace('_', ' ')}</option>
                ))}
            </select>
            <table className="mt-4 w-full">
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.id}>
                            <td>{order.customer}</td>
                            <td>{order.bike}</td>
                            <td>{order.status}</td>
                            <td>{order.quoted}</td>
                            <td>{order.notes} notes</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
