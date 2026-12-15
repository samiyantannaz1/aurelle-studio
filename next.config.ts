
// import type { NextConfig } from "next";
// import createNextIntlPlugin from "next-intl/plugin";

// const nextConfig: NextConfig = {
//   output: "export",
//   basePath: "/aurelle-studio",
//   trailingSlash: true,

//   images: {
//     unoptimized: true,
//   },

//   cacheComponents: false,
//   partialPrefetching: false,

//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
// };

// const withNextIntl = createNextIntlPlugin();

// export default withNextIntl(nextConfig);





import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/aurelle-studio",
  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  cacheComponents: false,
  partialPrefetching: false,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
