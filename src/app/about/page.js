import styles from './page.module.css';

export const metadata = {
    title: 'About Us | Vantage Marketing',
    description: 'Learn about our mission to elevate brands through premium digital experiences.',
};

export default function About() {
    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <h1 className={styles.title}>We Are Vantage.</h1>
                <p className={styles.subtitle}>
                    A collective of creative strategists, designers, and developers dedicated to defining the future of digital marketing.
                </p>
            </header>

            <section className={styles.section}>
                <div className={styles.textBlock}>
                    <h2>Our Philosophy</h2>
                    <p>
                        In a world saturated with noise, clarity is power. We believe that true impact comes from a deep understanding of your brand's essence, translated into design and code that speaks volume.
                    </p>
                    <p>
                        We don't just build websites or run campaigns; we create digital ecosystems that nurture growth and foster genuine connections with your audience.
                    </p>
                </div>
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <span className={styles.statNumber}>5+</span>
                        <span className={styles.statLabel}>Years Experience</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statNumber}>150+</span>
                        <span className={styles.statLabel}>Projects Launched</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statNumber}>40+</span>
                        <span className={styles.statLabel}>Global Clients</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statNumber}>12</span>
                        <span className={styles.statLabel}>Awards Won</span>
                    </div>
                </div>
            </section>
        </main>
    );
}
