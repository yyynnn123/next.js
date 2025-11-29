import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
   output: 'export', // 或 'export' 用于静态导出
     distDir: 'out',   // 明确指定输出目录

};

export default nextConfig;
export const config = {
  unstable_runtimeJS: false,
};