import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ContactForm from '../components/ContactForm';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(leftColRef.current,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo(rightColRef.current,
      { opacity: 0, x: 30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      }
    );
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('diptorshisen8@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      style={{
        borderBottom: '1px solid var(--border-primary)',
        position: 'relative'
      }}
    >
      <div className="container">
        <div
          ref={leftColRef}
          style={{
            maxWidth: '650px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            textAlign: 'left'
          }}
        >
          {/* Status indicator */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              backgroundColor: 'rgba(16, 16, 16, 0.6)',
              border: '1px solid var(--border-primary)',
              borderRadius: 'var(--radius-full)',
              marginBottom: '20px',
              width: 'fit-content',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)'
            }}
          >
            <span className="pulse-dot" style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent-primary)', borderRadius: '50%', display: 'inline-block' }}></span>
            Open for branding, content creation, &amp; social media consulting
          </div>

          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--accent-primary)',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              marginBottom: '12px'
            }}
          >
            INITIATE CONTACT
          </p>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 5.5vw, 3.5rem)',
              lineHeight: 1.1,
              fontWeight: 500,
              marginBottom: '24px'
            }}
          >
            Let's Build Something<br />
            <span className="text-gradient-purple">People Remember.</span>
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              marginBottom: '36px',
              fontWeight: 300,
              maxWidth: '560px'
            }}
          >
            Whether it's custom branding, video production, or comprehensive social media strategy, I'm always excited to shape how stories are told and brands are built.
          </p>

          {/* Direct Email & Phone Card with Copy Trigger */}
          <div
            className="glass-panel"
            style={{
              padding: '24px',
              marginBottom: '32px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                Direct Email Inquiries
              </span>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <a
                  href="mailto:diptorshisen8@gmail.com"
                  style={{
                    fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 600,
                    letterSpacing: '0.5px'
                  }}
                  className="contact-email-link"
                >
                  diptorshisen8@gmail.com
                </a>
                <button
                  onClick={handleCopyEmail}
                  style={{
                    fontSize: '0.8rem',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-primary)',
                    backgroundColor: 'rgba(0, 217, 255, 0.1)',
                    color: 'var(--accent-secondary)',
                    fontWeight: 600,
                    letterSpacing: '0.5px',
                    transition: 'all var(--transition-fast)'
                  }}
                  className="copy-btn-hover"
                >
                  {copied ? '✓ Copied' : 'Copy Email'}
                </button>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderTop: '1px solid var(--border-primary)', paddingTop: '12px' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                Phone &amp; WhatsApp
              </span>
              <a
                href="tel:+917099031840"
                style={{
                  fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 600,
                  letterSpacing: '0.5px'
                }}
              >
                +91 7099031840
              </a>
            </div>
          </div>

          {/* Location, Education & Social Matrix */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                Education
              </span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500, display: 'block' }}>
                Gurucharan College, Silchar
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                B.Sc. Pursuing (Assam Univ)
              </span>
            </div>

            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                Socials &amp; Networks
              </span>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <a
                  href="https://www.linkedin.com/in/diptorshi-sen-657799356/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}
                  className="contact-item-hover"
                  aria-label="LinkedIn Profile"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/sdiptorshi/?__d=1%253Futm_source%253Dig_embed"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}
                  className="contact-item-hover"
                  aria-label="Instagram Profile"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .contact-layout-grid {
            grid-template-columns: 0.95fr 1.05fr !important;
          }
        }
        .contact-item-hover:hover {
          color: var(--accent-primary) !important;
        }
        .contact-email-link:hover {
          color: var(--accent-primary) !important;
        }
        .copy-btn-hover:hover {
          border-color: var(--accent-secondary) !important;
          background-color: rgba(0, 217, 255, 0.2) !important;
        }
      `}</style>
    </section>
  );
}
