/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        esmExternals: "loose", // ESM を緩和モードで解釈
    },
    transpilePackages: ["@auth0/nextjs-auth0", "oauth4webapi"], // 追加
};

export default nextConfig;
