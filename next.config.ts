import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_FILEUPLOAD_URL: process.env.NEXT_PUBLIC_FILEUPLOAD_URL,
    NEXT_PUBLIC_CLF_TOKEN: process.env.NEXT_PUBLIC_CLF_TOKEN,
    NEXT_PUBLIC_CLF_ACCESS_ID: process.env.NEXT_PUBLIC_CLF_ACCESS_ID,
    NEXT_PUBLIC_CLF_ACCESS_SECRET: process.env.NEXT_PUBLIC_CLF_ACCESS_SECRET,
    NEXT_PUBLIC_CLF_ENDPOINT: process.env.NEXT_PUBLIC_CLF_ENDPOINT,
    NEXT_PUBLIC_CLF_BUCKET: process.env.NEXT_PUBLIC_CLF_BUCKET,
  },
};

export default nextConfig;
