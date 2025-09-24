import { useEffect, useState } from 'react';
import io from 'socket.io-client';

interface User {
  id: number;
  name: string;
}

interface Order {
  id: number;
  userId: number;
  items: string[];
}

const socket = io('http://localhost:3001');

export default function Home() {
	const [users, setUsers] = useState<User[]>([]);
	const [orders, setOrders] = useState<Order[]>([]);

	useEffect(() => {
		// Subscribe to user updates
		socket.on('user_created', (user) => {
			setUsers((prev) => [...prev, user]);
		});

		// Subscribe to order updates
		socket.on('order_created', (order) => {
			setOrders((prev) => [...prev, order]);
		});

		return () => {
			socket.off('user_created');
			socket.off('order_created');
		};
	}, []);

	const createUser = () => {
		socket.emit('create_user', { name: 'Test User' });
	};

	const createOrder = () => {
		socket.emit('create_order', { userId: 1, items: ['item1'] });
	};

	return (
		<div>
			<h1>Order Processing POC</h1>

			<div>
				<h2>Users</h2>
				<button onClick={createUser}>Create User</button>
				<ul>
					{users.map((user) => (
						<li key={user.id}>{user.name}</li>
					))}
				</ul>
			</div>

			<div>
				<h2>Orders</h2>
				<button onClick={createOrder}>Create Order</button>
				<ul>
					{orders.map((order) => (
						<li key={order.id}>
							Order {order.id} (User {order.userId})
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
