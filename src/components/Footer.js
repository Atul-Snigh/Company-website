import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.grid}>
                <div className={styles.column}>
                    <h3>Vantage.</h3>
                    <Link href="/">Home</Link>
                    <Link href="/about">About Us</Link>
                    <Link href="/services">Services</Link>
                    <Link href="/contact">Contact</Link>
                </div>
                <div className={styles.column}>
                    <h3>Resources</h3>
                    <Link href="/blog">Our Blog</Link>
                    <Link href="/case-studies">Case Studies</Link>
                    <Link href="/guide">Marketing Guide</Link>
                </div>
                <div className={styles.column}>
                    <h3>Connect</h3>
                    <Link href="#">Twitter / X</Link>
                    <Link href="#">LinkedIn</Link>
                    <Link href="#">Instagram</Link>
                </div>
                <div className={styles.column}>
                    <h3>Legal</h3>
                    <Link href="/privacy">Privacy Policy</Link>
                    <Link href="/terms">Terms of Service</Link>
                </div>
            </div>
            <div className={styles.bottom}>
                &copy; {new Date().getFullYear()} Vantage Marketing Agency. All rights reserved.
            </div>
        </footer>
    );
}
