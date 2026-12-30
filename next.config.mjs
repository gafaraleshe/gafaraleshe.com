/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Rendered in Node by app/cv.pdf/route.ts; bundling it breaks its font
  // and layout engines.
  serverExternalPackages: ["@react-pdf/renderer"],
  // Stills moved to Gaffy Studios; the cinema shop folded into /shop; film
  // pages are gone until there are films.
  async redirects() {
    return [
      {
        source: "/cinema/photography",
        destination: "https://gaffystudios.com/stills",
        permanent: false,
      },
      { source: "/cinema/shop", destination: "/shop", permanent: false },
      // Deepglass is the only pack, so the shop is its page.
      { source: "/shop/deepglass", destination: "/shop", permanent: false },
      { source: "/shop/slow-light", destination: "/shop", permanent: false },
      // The old static résumé; the CV is generated at /cv.pdf.
      {
        source: "/assets/Gafar_Aleshe_Resume.pdf",
        destination: "/cv.pdf",
        permanent: false,
      },
      { source: "/cinema/:slug", destination: "/cinema", permanent: false },
    ];
  },
};

export default nextConfig;
