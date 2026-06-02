import type { ReactNode } from 'react';

type Feature = { icon: ReactNode; title: string; desc: string };

export default function FeaturesSection() {
  const size = 72;
  const commonStyle = { width: `${size}px`, height: `${size}px` } as any;
  const features: Feature[] = [
    {
      icon: (
        <dotlottie-wc
          src="https://lottie.host/34822a65-b8a7-44e5-a736-c0f2424c1784/U5GhIND64p.lottie"
          autoplay
          loop
          style={commonStyle}
        />
      ),
      title: 'High Performance',
      desc: 'Fast deployment, low latency, and optimized environments built for real workloads.',
    },
    {
      icon: (
        <dotlottie-wc
          src="https://lottie.host/2bfb619a-f1c3-4d8b-8a5e-586105840eeb/so7mtxS6Pd.lottie"
          autoplay
          loop
          style={commonStyle}
        />
      ),
      title: 'Secure & Compliant',
      desc: 'Hardened infrastructure, encrypted by default, GDPR-ready.',
    },
    {
      icon: (
        <dotlottie-wc
          src="https://lottie.host/8f3852e7-fd39-401f-b47d-6076ca57fe62/cfCTa7rPuy.lottie"
          autoplay
          loop
          style={commonStyle}
        />
      ),
      title: 'Scalable by Design',
      desc: 'Start small, scale automatically — no re-architecture needed.',
    },
    {
      icon: (
        <dotlottie-wc
          src="https://lottie.host/e1248f3e-810d-4c97-930d-90f5cb6c8faa/MCJ56vhgxG.lottie"
          autoplay
          loop
          style={commonStyle}
        />
      ),
      title: 'Expert 24/7 Support',
      desc: 'Direct access to experts when you need them.',
    },
    {
      icon: (
        <dotlottie-wc
          src="https://lottie.host/872b7bc6-06a2-4178-baec-b627d204f5fe/j9zdLNlLVY.lottie"
          autoplay
          loop
          style={commonStyle}
        />
      ),
      title: 'Trusted by Developers & Businesses',
      desc: 'A platform built for teams who value reliability and predictable costs.',
    },
  ];

  return (
    <section className="features">
      <div className="container">
        <h2 className="features__title">Why choose SMEsCloud ??</h2>
        <div className="features__grid">
          {features.map((f) => (
            <div key={f.title} className="feature">
              <div className="feature__icon" aria-hidden>
                {f.icon}
              </div>
              <h3 className="feature__title">{f.title}</h3>
              <p className="feature__description">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
