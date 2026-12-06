/**
 * Layout raiz da aplicação (Server Component).
 *
 * Configura fontes (`Inter` e `JetBrains_Mono`), metadados globais de SEO/OpenGraph,
 * script inline de prevenção de FOUC para o tema claro/escuro, dados estruturados
 * JSON-LD (`Person` e `WebSite`) e fundo visual global.
 */
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CyberMatrixBackground } from '@/components/effects/CyberMatrixBackground';
import { PROFILE } from '@/data/profile';
import { getSiteUrl } from '@/lib/siteConfig';

const SITE_URL = getSiteUrl();

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description: `Portfólio profissional de ${PROFILE.name} - ${PROFILE.headline}`,
  keywords: [
    PROFILE.name,
    'Analista de Sistemas',
    'Desenvolvedor Full Stack',
    'Java',
    'Spring Boot',
    'React',
    'TypeScript',
    'Python',
    'Next.js',
    'Cibersegurança',
    'AWS Cloud',
    'Azure',
    'IA Generativa',
    'APIs REST',
    'Docker',
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: `Portfólio profissional com estudos de caso, arquitetura de sistemas, cloud, IA e cibersegurança.`,
    url: SITE_URL,
    siteName: `Portfólio ${PROFILE.name}`,
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: '/images/elias-hero-architecture.webp',
        width: 1024,
        height: 1536,
        alt: `Retrato profissional de ${PROFILE.name}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: `Portfólio profissional com estudos de caso, arquitetura de sistemas, cloud, IA e cibersegurança.`,
    images: ['/images/elias-hero-architecture.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: PROFILE.name,
      jobTitle: PROFILE.role,
      description: PROFILE.headline,
      url: SITE_URL,
      sameAs: [
        PROFILE.github,
        PROFILE.linkedin,
      ],
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'SENAI Suíço-Brasileiro Paulo Ernesto Tolle',
      },
      knowsAbout: [
        'Software Engineering',
        'Java',
        'Spring Boot',
        'React',
        'TypeScript',
        'Python',
        'REST APIs',
        'Docker',
        'Cloud Computing (AWS/Azure)',
        'Cybersecurity',
        'Generative AI',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `Portfólio de Engenharia de Software - ${PROFILE.name}`,
      description: PROFILE.headline,
      publisher: {
        '@id': `${SITE_URL}/#person`,
      },
      inLanguage: 'pt-BR',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
                  if (saved === 'light' || (!saved && prefersLight)) {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#0d1515] text-[#dce4e4] antialiased selection:bg-[#00f2ff] selection:text-[#00363a] relative min-h-screen">
        {/* Skip to main content link para Acessibilidade WCAG 2.2 AA */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#00f2ff] focus:text-[#00363a] focus:font-bold focus:rounded focus:outline-none focus:ring-2 focus:ring-[#00f2ff]"
        >
          Pular para o conteúdo principal
        </a>

        {/* Textura de fundo discreta (respeita prefers-reduced-motion) */}
        <CyberMatrixBackground variant="dot-grid" opacity={0.04} />
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
