'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { signupHref } from '@/libs/funnel';
import Logo from '@/components/ui/Logo/Logo';
import styles from '@/styles/layouts/marketing-layout.module.scss';

export default function MarketingNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.navInner}>
        <Logo size="sm" href="/" />

        <div className={styles.navLinks}>
          <Link href="/features" className={styles.navLink}>Features</Link>
          <Link href="/guides" className={styles.navLink}>Guides</Link>
          <Link href="/pricing" className={styles.navLink}>Pricing</Link>
          <Link href="/about" className={styles.navLink}>About</Link>
          <Link href="/contact" className={styles.navLink}>Contact</Link>
        </div>

        <div className={styles.navActions}>
          <Link href="/login" className={styles.navLoginLink}>Log in</Link>
          <Link href={signupHref({ source: 'nav' })} className={styles.navCta}>Get started</Link>
          <button
            type="button"
            className={styles.mobileMenuBtn}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(o => !o)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/features" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Features</Link>
          <Link href="/guides" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Guides</Link>
          <Link href="/pricing" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Pricing</Link>
          <Link href="/about" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>About</Link>
          <Link href="/contact" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Contact</Link>
          <div className={styles.mobileDivider} />
          <Link href="/login" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Log in</Link>
          <Link href={signupHref({ source: 'nav-mobile' })} className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Sign up free</Link>
        </div>
      )}
    </nav>
  );
}
