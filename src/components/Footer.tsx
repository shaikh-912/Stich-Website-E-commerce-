import { useState } from 'react';

type FooterTopic =
  | 'Client Service'
  | 'Shipping & Returns'
  | 'Privacy Policy'
  | 'Terms of Use'
  | 'Contact';

const TOPIC_COPY: Record<FooterTopic, string> = {
  'Client Service':
    'Private client advisors are available Monday through Saturday, 9:00 AM – 7:00 PM CET for garment sizing, private appointments, and tailoring consultations.',
  'Shipping & Returns':
    'Complimentary express courier shipping is included on all orders. Returns are accepted within 30 days of delivery in unworn condition with original tags.',
  'Privacy Policy':
    'ATELIER NOIR safeguards client records with strict private data isolation. Saved addresses, preferences, and order histories remain accessible solely to your authenticated profile.',
  'Terms of Use':
    'All seasonal capsules and numbered pieces are subject to atelier availability. Prices include applicable duties and taxes at checkout.',
  Contact:
    'Maison ATELIER NOIR · 24 Rue du Faubourg Saint-Honoré, 75008 Paris · clientservice@ateliernoir.com',
};

interface FooterProps {
  showBrand?: boolean;
}

export function Footer({ showBrand = false }: FooterProps) {
  const [activeTopic, setActiveTopic] = useState<FooterTopic | null>(null);
  const topics: FooterTopic[] = [
    'Client Service',
    'Shipping & Returns',
    'Privacy Policy',
    'Terms of Use',
    'Contact',
  ];

  return (
    <>
      <footer className="w-full bg-surface border-t border-outline-variant mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-4 md:px-8 py-8 gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            {showBrand && (
              <span className="font-editorial text-[22px] leading-[28px] tracking-tight text-primary uppercase">
                ATELIER NOIR
              </span>
            )}
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              © 2025 ATELIER NOIR. All rights reserved.
            </p>
          </div>
          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-6">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setActiveTopic(topic)}
                className="text-[11px] leading-[14px] tracking-[0.1em] font-medium text-on-surface-variant hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {topic}
              </button>
            ))}
          </nav>
        </div>
      </footer>

      {activeTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setActiveTopic(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant max-w-md w-full p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-outline-variant pb-4 mb-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.12em] text-on-surface-variant mb-1">
                  ATELIER NOIR
                </p>
                <h2 id="footer-modal-title" className="font-editorial text-[24px] text-primary">
                  {activeTopic}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveTopic(null)}
                className="text-on-surface-variant hover:text-primary p-1"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-[14px] leading-[22px] text-on-surface-variant mb-6">
              {TOPIC_COPY[activeTopic]}
            </p>
            <button
              type="button"
              onClick={() => setActiveTopic(null)}
              className="w-full bg-primary text-on-primary text-[12px] uppercase tracking-[0.1em] py-3 px-6 hover:bg-primary-container transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
