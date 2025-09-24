import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	reactStrictMode: true,
	env: {
		SOCKET_SERVER: 'http://localhost:3001',
	},
};

export default nextConfig;
