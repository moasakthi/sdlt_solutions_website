import { siteConfig } from "../data/site";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./PrivacyPage.module.css";

/** Static privacy note for a site with no backend forms. */
export default function PrivacyPage() {
  usePageTitle("Privacy");

  return (
    <>
      <Hero
        eyebrow="Privacy"
        title="Privacy note"
        description="This website is a static marketing site. It does not run a backend or collect form submissions."
      />
      <Section tone="surface">
        <div className={styles.copy}>
          <p>
            If you contact {siteConfig.name} by email, phone, or WhatsApp, we use
            the details you share only to respond to your enquiry.
          </p>
          <p>
            This site does not run accounts, advertising cookies, or a backend
            form. Theme preference is stored in the browser.
          </p>
          <p>
            This site may be hosted on GitHub Pages. Standard hosting logs may be
            processed by the hosting provider as part of delivering the website.
          </p>
        </div>
      </Section>
    </>
  );
}
