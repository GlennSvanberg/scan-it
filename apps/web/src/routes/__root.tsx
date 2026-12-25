import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import * as React from 'react'
import { ThemeProvider } from '@scan-it/features'
import type { QueryClient } from '@tanstack/react-query'

// Side-effect import: in dev, `app.css?url` in <link> would point at `/src/...`
// which Vite serves as JS (HMR), so the browser never applies Tailwind. Importing
// here lets Vite inject real CSS in dev and still extract a file in production.
import '~/styles/app.css'
import { MarketingJsonLd } from '~/components/marketing-json-ld'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content:
          'width=device-width, initial-scale=1, viewport-fit=cover',
      },
    ],
    links: [
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/icon.svg',
      },
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32x32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16x16.png',
      },
      { rel: 'manifest', href: '/site.webmanifest', color: '#09090b' },
      { rel: 'icon', href: '/favicon.ico' },
    ],
    scripts: [
      {
        defer: true,
        src: 'https://umami.glennsvanberg.se/script.js',
        'data-website-id': 'f7e2762b-1fca-481c-be59-2dd98e61a1dc',
      },
    ],
  }),
  notFoundComponent: () => <div>Route not found</div>,
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider>
          <MarketingJsonLd />
          {children}
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
