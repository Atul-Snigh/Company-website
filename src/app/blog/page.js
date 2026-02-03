import Link from 'next/link';
import Card from '@/components/Card';
import styles from './page.module.css';

const posts = [
    {
        slug: 'digital-marketing-trends-2024',
        title: 'Top Digital Marketing Trends for 2024',
        summary: 'Discover the strategies that will define the digital landscape this year, from AI-driven content to hyper-personalization.'
    },
    {
        slug: 'seo-mastery-guide',
        title: 'The Ultimate Guide to Modern SEO',
        summary: 'SEO is evolving. Learn how to rank higher with semantic search optimization and user-focused content signals.'
    },
    {
        slug: 'brand-storytelling',
        title: 'Why Brand Storytelling Matters More Than Ever',
        summary: 'In a crowded market, your story is your differentiator. Learn how to craft narratives that convert.'
    },
    {
        slug: 'social-media-growth',
        title: 'Hacking Social Media Growth',
        summary: 'Practical tips to grow your following organically on X, LinkedIn, and Instagram without spending specific ads budget.'
    }
];

export default function BlogIndex() {
    return (
        <main className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Our Insights</h1>
                <p className={styles.subtitle}>Thoughts, strategies, and industry news crafted by our experts.</p>
            </div>
            <div className={styles.grid}>
                {posts.map(post => (
                    <Link href={`/blog/${post.slug}`} key={post.slug}>
                        <Card title={post.title} footer="Read Article &rarr;">
                            <p style={{ color: '#aaa', lineHeight: '1.6' }}>{post.summary}</p>
                        </Card>
                    </Link>
                ))}
            </div>
        </main>
    );
}
