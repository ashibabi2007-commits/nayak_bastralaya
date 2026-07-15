export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://nayak-sambalpuri-bastralaya.vercel.app';
  return [
    { url: baseUrl, lastModified: new Date(), priority: 1 },
    { url: `${baseUrl}/admin`, lastModified: new Date(), priority: 0.2 }
  ];
}
