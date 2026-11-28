/** Names the platform a deployment runs on, from its URL. */
export function hostingProvider(url: string): string {
  try {
    const { hostname } = new URL(url);
    if (hostname.endsWith('.onrender.com')) return 'Render';
    if (hostname.endsWith('.vercel.app')) return 'Vercel';
    if (hostname.endsWith('.github.io')) return 'GitHub Pages';
    if (hostname.endsWith('.netlify.app')) return 'Netlify';
    return hostname.replace(/^www\./, '');
  } catch {
    return 'Web';
  }
}
