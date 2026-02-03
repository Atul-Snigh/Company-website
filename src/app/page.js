import styles from "./page.module.css";
import Link from 'next/link';

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Elevate Your Digital <span className={styles.highlight}>Presence</span>
        </h1>
        <p className={styles.subtitle}>
          We craft premium digital experiences that drive growth, engagement, and lasting impact for modern brands.
        </p>
        <div className={styles.buttonGroup}>
          {/* We will replace these with Button components later */}
          <Link href="/contact" style={{
            padding: '1rem 2rem',
            background: 'white',
            color: 'black',
            fontWeight: '600',
            borderRadius: '50px',
            fontSize: '1rem'
          }}>
            Get Started
          </Link>
          <Link href="/blog" style={{
            padding: '1rem 2rem',
            background: 'rgba(255,255,255,0.1)',
            color: 'white',
            fontWeight: '600',
            borderRadius: '50px',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            fontSize: '1rem'
          }}>
            Read Our Blog
          </Link>
        </div>
      </section>
    </main>
  );
}
