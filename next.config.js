/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/labs/react2shell/:path*",
        destination: "http://react2shell:3000/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
