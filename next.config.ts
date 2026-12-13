import type { NextConfig } from "next";
import { siteBasePath } from "./src/lib/site-path";

if (
  siteBasePath &&
  !/^\/[a-z0-9._-]+(?:\/[a-z0-9._-]+)*$/i.test(siteBasePath)
) {
  throw new Error(
    "NEXT_PUBLIC_BASE_PATH must be a URL path without a trailing slash",
  );
}

const nextConfiguration: NextConfig = {
  output: "export",
  basePath: siteBasePath,
  experimental: { globalNotFound: true },
  trailingSlash: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
};

export default nextConfiguration;
