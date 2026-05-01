'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DownloadIcon,
  ExpandIcon,
  ImageIcon,
  XIcon,
} from '@/components/icons';
import { Translations } from '@/lib/i18n';

interface MediaSectionProps {
  translations: Translations;
}

export default function MediaSection({ translations }: MediaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activePreview, setActivePreview] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const openPreview = () => setActivePreview(true);
  const closePreview = () => setActivePreview(false);

  useEffect(() => {
    if (!activePreview) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closePreview();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePreview]);

  return (
    <section
      ref={sectionRef}
      id="media"
      className="section"
      style={{
        textAlign: 'center',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}
    >
      <div className="islamic-pattern" />

      {/* Content area - Flyer Only */}
      <div style={{ maxWidth: '600px', width: '100%', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--color-border)',
              transform: 'rotate(-1deg)',
              transition: 'transform var(--transition-base)',
              cursor: 'zoom-in',
            }}
            onClick={openPreview}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) scale(1.02)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.transform = 'rotate(-1deg) scale(1)';
            }}
          >
            {/* Decorative frame border */}
            <div style={{
              position: 'absolute',
              inset: '8px',
              border: '1px solid var(--color-primary)',
              borderRadius: 'calc(var(--radius-lg) - 4px)',
              opacity: 0.3,
              zIndex: 2,
              pointerEvents: 'none',
            }} />

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                openPreview();
              }}
              className="btn btn-icon"
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                zIndex: 3,
              }}
              aria-label={translations.openPreview}
            >
              <ExpandIcon width="18" height="18" />
            </button>

            <Image
              src="/assets/flyer.jpg"
              alt="Wedding invitation flyer"
              width={600}
              height={800}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
              priority={false}
            />
          </div>

          <div
            style={{
              marginTop: 'var(--space-lg)',
              display: 'flex',
              gap: '0.75rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              className="btn btn-primary"
              onClick={openPreview}
              aria-label={translations.openPreview}
            >
              <ExpandIcon width="16" height="16" />
              {translations.openPreview}
            </button>

            <a
              href="/assets/flyer.jpg"
              download="wedding-flyer.jpg"
              className="btn btn-secondary"
              aria-label="Download wedding flyer"
            >
              <DownloadIcon width="16" height="16" />
              {translations.download}
            </a>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {activePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePreview}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 8800,
              background: 'rgba(15, 10, 5, 0.88)',
              backdropFilter: 'blur(18px)',
              padding: 'clamp(1rem, 4vw, 2rem)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="glass"
              onClick={(event) => event.stopPropagation()}
              style={{
                width: 'min(94vw, 1100px)',
                maxHeight: '92vh',
                padding: 'clamp(1rem, 2vw, 1.5rem)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    color: 'var(--color-text)',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1rem, 2vw, 1.35rem)',
                  }}
                >
                  <ImageIcon width="20" height="20" />
                  {translations.flyer}
                </div>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closePreview}
                  aria-label={translations.closePreview}
                >
                  <XIcon width="16" height="16" />
                  {translations.closePreview}
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: '0',
                }}
              >
                <Image
                  src="/assets/flyer.jpg"
                  alt="Wedding invitation flyer"
                  width={1200}
                  height={1600}
                  priority={false}
                  style={{
                    width: 'auto',
                    maxWidth: '100%',
                    maxHeight: '74vh',
                    height: 'auto',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
