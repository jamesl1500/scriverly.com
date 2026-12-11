import type { Metadata } from 'next';
import { pageMetadata } from '@/libs/seo';
import page from '@/styles/pages/marketing.module.scss';

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: 'Read the Scriverly Cookie Policy to understand which cookies we use and why.',
  path: '/cookies',
});

export default function CookiesPage() {
  return (
    <section className={page.prosePage}>
      <div className={page.container}>

        <header className={page.proseHeader}>
          <p className={page.proseEyebrow}>Legal</p>
          <h1 className={page.proseTitle}>Cookie Policy</h1>
          <p className={page.proseSubtitle}>
            We keep cookie use to a minimum. Here&apos;s exactly what we set and why.
          </p>
          <p className={page.proseMeta}>Last updated: December 10, 2026</p>
        </header>

        <div className={page.proseBody}>

          <h2>1. What Are Cookies</h2>
          <p>
            Cookies are small text files stored on your device when you visit a website. They let a
            site remember information about your visit, such as whether you&apos;re signed in.
          </p>

          <h2>2. Cookies We Use</h2>
          <p>
            Scriverly uses cookies that are necessary to operate the Service, plus analytics cookies
            that help us understand how our website is used. We do not use advertising cookies, and
            we do not sell cookie data to third parties.
          </p>
          <ul>
            <li>
              <strong>Authentication cookies:</strong> Set by Supabase to keep you signed in and to
              secure your session. Without these, you would need to log in again on every request.
            </li>
            <li>
              <strong>Preference cookies:</strong> Used to remember basic interface choices you make
              while using the Service.
            </li>
            <li>
              <strong>Analytics cookies:</strong> We use Google Tag Manager to load analytics tools,
              such as Google Analytics, that set cookies (for example, <code>_ga</code>) to count
              visits, see which pages are used, and measure how visitors find us. This information is
              aggregated and is not used to identify you or to show you advertising.
            </li>
          </ul>

          <h2>3. Third-Party Cookies</h2>
          <p>
            If you start a subscription checkout, you&apos;ll be redirected to Stripe&apos;s hosted
            payment page, which sets its own cookies to process your payment securely. Stripe&apos;s
            use of cookies is governed by their{' '}
            <a href="https://stripe.com/cookies-policy/legal" target="_blank" rel="noopener noreferrer">
              Cookie Policy
            </a>
            . We do not control cookies set on Stripe&apos;s domain.
          </p>
          <p>
            Analytics cookies are set by Google on our behalf. Google&apos;s use of this data is
            described in{' '}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              How Google uses information from sites that use its services
            </a>
            .
          </p>

          <h2>4. Managing Cookies</h2>
          <p>
            Most browsers let you block or delete cookies through their settings. Blocking
            authentication cookies will prevent you from using signed-in features such as the
            dashboard and essay editor. Blocking analytics cookies does not affect how the Service
            works.
          </p>
          <p>
            You can opt out of Google Analytics on every website by installing the{' '}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics opt-out browser add-on
            </a>
            .
          </p>

          <h2>5. Changes to This Policy</h2>
          <p>
            We may update this Cookie Policy from time to time. We will post any changes on this page
            and update the &quot;Last updated&quot; date above.
          </p>

          <h2>6. Contact Us</h2>
          <p>
            If you have questions about this Cookie Policy, contact us at{' '}
            <a href="mailto:privacy@scriverly.com">privacy@scriverly.com</a> or via our{' '}
            <a href="/contact">contact page</a>.
          </p>

        </div>
      </div>
    </section>
  );
}
