import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  output: process.env.DOCKER_BUILD === 'true' ? 'standalone' : undefined,
  images: {
    formats: ['image/avif', 'image/webp'],
    // The UI ships no remote images. Kept for anyone who adds project
    // screenshots from GitHub.
    remotePatterns: [{ protocol: 'https', hostname: 'raw.githubusercontent.com' }],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons', 'framer-motion'],
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async redirects() {
    // Case studies that were renamed with their repositories keep working.
    const renamed: Record<string, string> = {
      'agentic-cybersecurity-soc': 'threatflow',
      'llm-guardrails-gateway': 'guardrails-gateway',
      'llm-evalforge': 'evalforge',
      'ai-bloodgroup-prediction': 'bloodprint-research-platform',
      'ai-data-quality-monitoring': 'datasentinel',
    };
    // Projects moved to the "More on GitHub" list, or no longer public.
    const archived = [
      'insightflow-ai',
      'genai-pipelines',
      'project-neo',
      'neuroq-eeg-seizure-detection',
      'ai-based-resume-analyser',
      'agenticai-travelplanner',
      'meeting-intelligence-app',
      'tesla-stock-intelligence-dashboard',
      'ai-health-assistant',
      'visionsummoner',
      'f1-analytics-dashboard',
      'ipl-command-center',
      'text-sentiment-engine',
      'netflix-clone',
    ];
    return [
      ...Object.entries(renamed).map(([from, to]) => ({
        source: `/projects/${from}`,
        destination: `/projects/${to}`,
        permanent: true,
      })),
      ...archived.map((slug) => ({
        source: `/projects/${slug}`,
        destination: '/projects#more',
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
