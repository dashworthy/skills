import { router } from '@inertiajs/react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

type Order = {
    id: number;
    customer: string;
    bike: string;
    status: 'open' | 'in_progress' | 'done';
    quoted: number;
    created_at: string;
};

export default function Index({ orders, status }: { orders: Order[]; status: string | null }) {
    return (
        <div className="p-6">
            <h1 className="text-xl font-semibold">Work orders</h1>

            <select
                value={status ?? ''}
                onChange={(e) => router.get('/', e.target.value ? { status: e.target.value } : {})}
            >
                <option value="">All</option>
                <option value="open">Open</option>
                <option value="in_progress">In progress</option>
                <option value="done">Done</option>
            </select>

            <table className="mt-4 w-full">
                <thead>
                    <tr>
                        <th>Customer</th>
                        <th>Bike</th>
                        <th>Status</th>
                        <th>Quoted</th>
                        <th>Booked</th>
                        <th />
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.id}>
                            <td>{order.customer}</td>
                            <td>{order.bike}</td>
                            <td>{order.status}</td>
                            <td>${order.quoted.toFixed(2)}</td>
                            <td>{dayjs(order.created_at).fromNow()}</td>
                            <td>
                                {order.status !== 'done' && (
                                    <button onClick={() => router.post(`/work-orders/${order.id}/complete`)}>
                                        Mark done
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
