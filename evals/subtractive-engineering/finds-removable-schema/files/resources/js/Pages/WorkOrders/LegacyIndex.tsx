// The list before the 2025 redesign. Shown when features.new_list_ui is off.
type Order = { id: number; customer: string; shop: string; bike: string; status: string; quoted: string };

export default function LegacyIndex({ orders }: { orders: Order[] }) {
    return (
        <ul>
            {orders.map((order) => (
                <li key={order.id}>
                    [{order.shop}] {order.customer}: {order.bike} ({order.status}) {order.quoted}
                </li>
            ))}
        </ul>
    );
}
