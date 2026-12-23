// Public address used for share images and canonical links. WhatsApp can only show a
// preview when this address is live on the internet.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://www.dreamcraftersdesigns.com");
