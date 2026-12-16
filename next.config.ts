import type { NextConfig } from 'next';
import { execSync } from 'child_process';

const commitHash = execSync('git rev-parse HEAD').toString().trim();
const buildTime = new Date().toLocaleTimeString('en-GB', {
  timeZone: 'Etc/GMT-1',
  hour12: false,
});

const nextConfig: NextConfig = {
  output: 'export',
  env: {
    NEXT_PUBLIC_COMMIT_HASH: commitHash,
    NEXT_PUBLIC_BUILD_TIME: buildTime,
  },
};

export default nextConfig;
