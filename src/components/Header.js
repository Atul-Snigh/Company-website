"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from './Header.module.css';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <Link href="/" className={styles.logo}>
                Vantage.
            </Link>
            <nav className={styles.nav}>
                <Link href="/services" className={styles.link}>Services</Link>
                <Link href="/about" className={styles.link}>About</Link>
                <Link href="/blog" className={styles.link}>Blog</Link>
                <Link href="/contact" className={styles.cta}>Start Project</Link>
            </nav>
        </header>
    );
}
