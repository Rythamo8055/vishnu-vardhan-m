'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hero, Cursor, SmoothScroll, Navbar, ProjectsOverlay, CuriousOverlay } from '@/components';
import IdentityReveal from '@/components/sections/IdentityReveal';
import styles from './page.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [showProjects, setShowProjects] = useState(false);
  const [showCurious, setShowCurious] = useState(false);
  const bioRef = useRef<HTMLDivElement>(null);

  // GSAP Animation for About Section
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.bioText}`, {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: bioRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      });
    }, bioRef);
    return () => ctx.revert();
  }, []);


  // Scroll to Contact (Footer)
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Cursor />
      <Navbar
        onProjectsClick={() => setShowProjects(true)}
        onCuriousClick={() => setShowCurious(true)}
        onIdentityClick={scrollToContact}
      />
      <ProjectsOverlay isOpen={showProjects} onClose={() => setShowProjects(false)} />
      <CuriousOverlay isOpen={showCurious} onClose={() => setShowCurious(false)} />

      <SmoothScroll>
        <main className={styles.main}>
          {/* Hero Section - Identity Reveal */}
          <IdentityReveal />

          {/* About / Hire Me Section */}
          <section id="about" className={styles.sectionDark}>
            <div className={styles.contentWrapper}>
              <h1 className={styles.aboutTitle}>ABOUT ME</h1>
              <div ref={bioRef} className={styles.bioContainer}>
                <p className={styles.bioText}>
                  I am a <span className={styles.highlight}>Final-Year CSE (2027 Batch)</span> student and <span className={styles.highlight}>AI Systems &amp; Fullstack Engineer</span> driven by First Principles. I authored <span className={styles.highlight}>7 merged PRs to sktime</span> (7.8k+ stars) and build evaluation-gated AI agents, hybrid semantic search, and resilient backend systems.
                </p>
                <p className={styles.bioText}>
                  From durable <span className={styles.highlight}>LangGraph</span> multi-agent workflows and <span className={styles.highlight}>OWASP LLM red-teaming</span> (100% → 0% attack reduction) to <span className={styles.highlight}>20ms on-device Rust LLMs</span> and real-time voice AI in <span className={styles.highlight}>Python</span>, I ramp up quickly on complex stacks and turn benchmarks into production software.
                </p>
                <p className={styles.bioText}>
                  Across cross-functional team SDLCs at <span className={styles.highlight}>HealthMetro</span> and end-to-end product delivery for <span className={styles.highlight}>10 clients (including international)</span>, I ship clean <span className={styles.highlight}>Next.js, FastAPI &amp; Flutter</span> systems while translating deep technical trade-offs clearly for everyone.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          {/* Contact Section - Brutalist Footer */}
          <footer id="contact" className={styles.footer}>
            <h1 className={styles.connectTitle}>LET&apos;S CONNECT</h1>
            <div className={styles.footerGrid}>
              <div className={styles.footerCol}>
                <h3>Socials</h3>
                <div className={styles.linkGroup}>
                  <a href="https://linkedin.com/in/vishnu-vardhan8055" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                    LinkedIn
                  </a>
                  <a href="https://github.com/Rythamo8055" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    GitHub
                  </a>
                </div>
              </div>
              <div className={styles.footerCol}>
                <h3>Contact</h3>
                <div className={styles.linkGroup}>
                  <a href="mailto:vishnuvardhanthe8055@gmail.com" className={styles.footerLink}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    Email Me
                  </a>
                </div>
              </div>
              <div className={styles.footerCol}>
                <h3>Action</h3>
                <div className={styles.linkGroup}>
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className={styles.footerLink}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="16 12 12 8 8 12"></polyline><line x1="12" y1="16" x2="12" y2="8"></line></svg>
                    Back to Top
                  </button>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </SmoothScroll>
    </>
  );
}

