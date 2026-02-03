import styles from './page.module.css';

export const metadata = {
    title: 'Contact | Vantage Marketing',
    description: 'Get in touch to start your next digital project.',
};

export default function Contact() {
    return (
        <main className={styles.main}>
            <div className={styles.grid}>
                <div>
                    <h1 className={styles.title}>Let's Build Something Extraordinary.</h1>
                    <p className={styles.subtitle}>
                        Ready to elevate your brand? Tell us about your project, goals, and timeline.
                    </p>

                    <div className={styles.infoItem}>
                        <span className={styles.label}>Email</span>
                        <a href="mailto:hello@vantage.agency" className={styles.value}>hello@vantage.agency</a>
                    </div>

                    <div className={styles.infoItem}>
                        <span className={styles.label}>Office</span>
                        <span className={styles.value}>123 Innovation Dr.<br />Tech City, TC 90210</span>
                    </div>

                    <div className={styles.infoItem}>
                        <span className={styles.label}>Socials</span>
                        <span className={styles.value}>@vantage_agency</span>
                    </div>
                </div>

                <form className={styles.form}>
                    <div className={styles.formGroup}>
                        <label className={styles.inputLabel} htmlFor="name">Name</label>
                        <input className={styles.input} type="text" id="name" placeholder="John Doe" />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.inputLabel} htmlFor="email">Email</label>
                        <input className={styles.input} type="email" id="email" placeholder="john@example.com" />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.inputLabel} htmlFor="message">Message</label>
                        <textarea className={styles.textarea} id="message" placeholder="Tell us about your project..."></textarea>
                    </div>

                    <button type="submit" className={styles.button}>Send Request</button>
                </form>
            </div>
        </main>
    );
}
