import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify App Memory Leak Detector',
  description: 'Find memory leaks in Shopify apps before customers complain. Real-time monitoring, alerts, and actionable insights for Shopify app developers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="28a19062-f58e-4bd6-8de2-b35afb59be32"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
