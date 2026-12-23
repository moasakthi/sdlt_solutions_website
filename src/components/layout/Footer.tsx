import { Link } from "react-router-dom";
import { products } from "../../data/products";
import { services } from "../../data/services";
import { getEmailHref, getPhoneHref, getWhatsAppUrl, siteConfig } from "../../data/site";
import { Container } from "../ui/Container";
import { Wordmark } from "../ui/Wordmark";
import styles from "./Footer.module.css";

/** Site footer with offering links and contact details. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.grid}>
        <div>
          <Wordmark />
          <p className={styles.copy}>{siteConfig.tagline}</p>
        </div>

        <div>
          <p className={styles.heading}>Products</p>
          <ul className={styles.list}>
            {products.map((product) => (
              <li key={product.slug}>
                <Link to={`/products/${product.slug}`}>{product.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>Services</p>
          <ul className={styles.list}>
            {services.map((service) => (
              <li key={service.slug}>
                <Link to={`/services/${service.slug}`}>{service.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>Contact</p>
          <ul className={styles.list}>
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
            <li>
              <Link to="/privacy">Privacy</Link>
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
