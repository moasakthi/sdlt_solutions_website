import {
  getEmailHref,
  getPhoneHref,
  getWhatsAppUrl,
  siteConfig,
} from "../data/site";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./ContactPage.module.css";

/** Contact page using mailto, phone, and WhatsApp. No backend form. */
export default function ContactPage() {
  usePageTitle("Contact");

  return (
    <section className={styles.page}>
      <Container className={styles.layout}>
        <div>
          <p className={styles.eyebrow}>Contact</p>
          <h1>Tell us what you want to build.</h1>
          <p className={styles.lead}>
            Use email for a brief, phone if you want to talk it through, or
            WhatsApp for a first conversation.
          </p>
        </div>
        <div className={styles.channels}>
          <article>
            <p className={styles.label}>Email</p>
            <a className={styles.channelLink} href={getEmailHref("SDLT Solutions enquiry")}>
              {siteConfig.email}
            </a>
            <Button href={getEmailHref("SDLT Solutions enquiry")}>Send email</Button>
          </article>
          <article>
            <p className={styles.label}>Phone</p>
            <a className={styles.channelLink} href={getPhoneHref()}>
              {siteConfig.phone}
            </a>
            <Button href={getPhoneHref()} variant="secondary">
              Call now
            </Button>
          </article>
          <article>
            <p className={styles.label}>WhatsApp</p>
            <a
              className={styles.channelLink}
              href={getWhatsAppUrl("Hello SDLT Solutions")}
              target="_blank"
              rel="noreferrer"
            >
              Open WhatsApp chat
            </a>
            <Button href={getWhatsAppUrl("Hello SDLT Solutions")}>Chat on WhatsApp</Button>
          </article>
        </div>
      </Container>
    </section>
  );
}
