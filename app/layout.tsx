import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Sidney Matos | Arquiteto de IA - Segurança Enterprise',
  description:
    'Arquiteto de IA especializado em infraestrutura segura com criptografia AES-256, RAG de alto desempenho e compliance GDPR/HIPAA. Certificação HarvardX. Consultoria técnica para empresas críticas.',
  generator: 'v0.app',
  keywords: 'IA segura, RAG enterprise, arquitetura cloud, cibersegurança, GDPR, compliance',
  openGraph: {
    title: 'Sidney Matos | Arquiteto de IA Segura',
    description: 'Infraestrutura de IA empresarial com segurança de nível militar. Especialista em RAG, AES-256 e compliance.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="font-sans antialiased" style={{ background: "oklch(0.08 0 0)" }}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
