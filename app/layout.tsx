export const metadata = {
  title: 'SMESCloud - Enterprise Power, Affordable Pricing',
  description: 'Kubernetes-powered hosting and business solutions for startups and enterprises',
};

import '../style.css';
import './globals.css';
import Header from '../components/Header';
import Script from 'next/script';
import Footer from '../components/Footer';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* dotlottie web component loader for animated logos/icons */}
        <Script
          src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.8.5/dist/dotlottie-wc.js"
          type="module"
          strategy="afterInteractive"
        />
        <Header />
        <main className="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
