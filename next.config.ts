import type { NextConfig } from "next";
// Import Payload's Next.js integration
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  /* config options here */

   devIndicators: false,
};

// Wrap the existing Next.js configuration with Payload
export default withPayload(nextConfig);
