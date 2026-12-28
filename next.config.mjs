/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  // Permanently redirect legacy .docx asset URLs to the PDF versions.
  // These .docx links are baked into Brevo automation emails (templates
  // 51 and 52) that are part of an active automation Brevo will not
  // let us edit via API. Redirecting at the edge means every existing
  // email link in every inbox opens a working in-browser PDF, and any
  // future automation send "just works" without touching the template.
  async redirects() {
    return [
      {
        source: '/CSY-AI-Prompt-Library.docx',
        destination: '/CSY-AI-Prompt-Library.pdf',
        permanent: true,
      },
      {
        source: '/CSY-Chapter-Checklists.docx',
        destination: '/CSY-Chapter-Checklists.pdf',
        permanent: true,
      },
      { source: '/viral', destination: '/vault', permanent: true },
      { source: '/viral-vault', destination: '/vault', permanent: true },
      { source: '/viralvault', destination: '/vault', permanent: true },
      { source: '/viral-video-vault', destination: '/vault', permanent: true },
    ]
  },
}

export default nextConfig
