import type { Leader } from "../../data/leadership";
import { LinkedInIcon } from "../ui/LinkedInIcon";
import styles from "./LeaderCard.module.css";

type LeaderCardProps = {
  leader: Leader;
};

/** Styled leadership card with a portrait, photo placeholder, and LinkedIn action. */
export function LeaderCard({ leader }: LeaderCardProps) {
  const linkedInLabel = leader.linkedinUrl
    ? `${leader.name} on LinkedIn`
    : `${leader.name} LinkedIn profile placeholder`;

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        {leader.photo ? (
          <img
            src={leader.photo}
            alt={`${leader.name}, ${leader.role}`}
            width={900}
            height={1200}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className={styles.placeholder} aria-hidden="true">
            <svg viewBox="0 0 120 140" className={styles.silhouette}>
              <circle cx="60" cy="46" r="22" />
              <path d="M22 128c4-28 20-42 38-42s34 14 38 42" />
            </svg>
            <span className={styles.initials}>{leader.initials}</span>
            <span className={styles.photoLabel}>Photo placeholder</span>
          </div>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.role}>{leader.role}</p>
        <h3>{leader.name}</h3>
        <p className={styles.bio}>{leader.bio}</p>
        <ul className={styles.focus}>
          {leader.focus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className={styles.actions}>
          {leader.linkedinUrl ? (
            <a
              className={styles.linkedin}
              href={leader.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={linkedInLabel}
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          ) : (
            <span className={styles.linkedin} aria-label={linkedInLabel}>
              <LinkedInIcon />
              LinkedIn
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
