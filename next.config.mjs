/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export -> ./out (upload its contents to cPanel public_html)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
