import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The NEXP portal's emailed sign-in link lands on /contact/confirm?token=…; the query passes through to
  // /contact, which signs the visitor in and opens the enquiry box.
  async redirects() {
    return [{ source: "/contact/confirm", destination: "/contact", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
