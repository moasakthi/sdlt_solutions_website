import { Link } from "react-router-dom";
import { industries } from "../../data/industries";
import { services } from "../../data/services";
import { getEmailHref, getPhoneHref, getWhatsAppUrl, siteConfig } from "../../data/site";
import { Container } from "../ui/Container";
import { Logo } from "../ui/Logo";
import styles from "./Footer.module.css";

/** Site footer with solution, industry, and contact links. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.grid}>
        <div>
          <Logo tone="on-dark" />
          <p className={styles.copy}>{siteConfig.tagline}</p>
        </div>

        <div>
          <p className={styles.heading}>Solutions</p>
          <ul className={styles.list}>
            {services.map((service) => (
              <li key={service.slug}>
                <Link to={`/solutions/${service.slug}`}>{service.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>Industries</p>
          <ul className={styles.list}>
            {industries.slice(0, 4).map((industry) => (
              <li key={industry.slug}>
                <Link to={`/industries/${industry.slug}`}>{industry.name}</Link>
              </li>
            ))}
            <li>
              <Link to="/industries">All industries</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className={styles.heading}>Company</p>
          <ul className={styles.list}>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/about/leadership">Leadership</Link>
            </li>
            <li>
              <Link to="/insights">Insights</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/privacy">Privacy</Link>
            </li>
            <li>
              <a href={getEmailHref()}>{siteConfig.email}</a>
            </li>
            <li>
              <a href={getPhoneHref()}>{siteConfig.phone}</a>
            </li>
            <li>
              <a href={getWhatsAppUrl("Hello SDLT Solutions")} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <Container>
        <p className={styles.legal}>© {siteConfig.name}. All rights reserved.</p>
      </Container>
    </footer>
  );
}
