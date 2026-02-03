import styles from './page.module.css';

export const metadata = {
    title: 'Services | Vantage Marketing',
    description: 'Our premium digital marketing services including SEO, Development, and Strategy.',
};

const services = [
    {
        title: 'Digital Strategy',
        desc: 'Data-driven roadmaps to navigate the complex digital landscape and achieve measurable growth.',
        icon: '🎯'
    },
    {
        title: 'Web Development',
        desc: 'Cutting-edge websites and applications built with the latest technologies for speed and scale.',
        icon: '💻'
    },
    {
        title: 'SEO & Content',
        desc: 'Organic growth strategies that place your brand at the forefront of search results.',
        icon: '📈'
    },
    {
        title: 'Brand Identity',
        desc: 'Memorable visual systems and narratives that resonate with your target audience.',
        icon: '✨'
    },
    {
        title: 'Social Media',
        desc: 'Community building and engagement strategies to turn followers into loyal advocates.',
        icon: '📣'
    },
    {
        title: 'Analytics & Insights',
        desc: 'Deep dive analytics to understand user behavior and optimize performance continuously.',
        icon: '📊'
    }
];

export default function Services() {
    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <h1 className={styles.title}>Our Expertise</h1>
                <p className={styles.subtitle}>
                    Comprehensive solutions designed to propel your business forward in the digital age.
                </p>
            </header>

            <div className={styles.grid}>
                {services.map((service, index) => (
                    <div key={index} className={styles.card}>
                        <div className={styles.cardHeader}>
                            <div className={styles.icon}>{service.icon}</div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                        </div>
                        <p className={styles.cardDesc}>{service.desc}</p>
                        <span className={styles.learnMore}>Explore →</span>
                    </div>
                ))}
            </div>
        </main>
    );
}
