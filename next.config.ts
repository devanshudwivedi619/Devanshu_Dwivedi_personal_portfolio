import type { NextConfig } from "next";

const repoBase = "/Devanshu_Dwivedi_personal_portfolio";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: repoBase,
  assetPrefix: repoBase,
};
export default nextConfig;
