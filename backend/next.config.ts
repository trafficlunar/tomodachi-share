import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	output: "standalone",
	serverExternalPackages: ["harfbuzzjs"],
	experimental: {
		useTypeScriptCli: true,
		agentUpgrade: false
	},
	agentRules: false,
	async headers() {
		return [
			{
				source: "/api/:path*",
				headers: [
					{ key: "Access-Control-Allow-Origin", value: process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:4321" },
					{ key: "Access-Control-Allow-Credentials", value: "true" },
					{ key: "Access-Control-Allow-Methods", value: "GET,POST,DELETE,OPTIONS" },
					{ key: "Access-Control-Allow-Headers", value: "Content-Type" },
				],
			},
			{
				// for images
				source: "/mii/:path*",
				headers: [
					{ key: "Access-Control-Allow-Origin", value: process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:4321" },
					{ key: "Access-Control-Allow-Credentials", value: "true" },
				],
			},
		];
	},
};

export default nextConfig;
