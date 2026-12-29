/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        // Serve a primeira versão (HTML exportado do Muse) exatamente como ela é.
        { source: "/", destination: "/index.html" },
      ],
    };
  },
};

export default nextConfig;
