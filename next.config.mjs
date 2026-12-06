/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    images: {
        formats: ["image/avif", "image/webp"],
    },
    async redirects() {
        return [
            {
                source: "/:path*",
                has: [{ type: "host", value: "shreyansjaiswal.me" }],
                destination: "https://www.shreyansjaiswal.me/:path*",
                permanent: true,
            },
        ];
    },
};

export default nextConfig;