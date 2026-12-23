import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Providers from './providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://portfolio-seven-rouge-73.vercel.app'),
  title: {
    default: 'Prashant Sharma — Backend Engineer',
    template: '%s | Prashant Sharma',
  },
  description:
    'Backend engineer with 1.5 years of experience building distributed services at Rupeek Fintech across Java, Spring Boot, MongoDB, Redis, Camunda/Zeebe, and Node.js.',
  keywords: [
    'Prashant Sharma',
    'Backend Engineer',
    'Java',
    'Spring Boot',
    'Node.js',
    'Camunda',
    'Zeebe',
    'Redis',
    'MongoDB',
    'Rupeek Fintech',
    'Bengaluru',
  ],
  authors: [{ name: 'Prashant Sharma', url: 'https://portfolio-seven-rouge-73.vercel.app/' }],
  openGraph: {
    title: 'Prashant Sharma — Backend Engineer',
    description:
      'Distributed backend systems, workflow orchestration, partner lender integrations, and full-stack projects.',
    type: 'website',
    locale: 'en_IN',
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Providers>
          <Navbar />
          <div className="flex-1 pt-20">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
