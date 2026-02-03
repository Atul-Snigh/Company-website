import Link from 'next/link';
import styles from './page.module.css';

const getPost = (slug) => {
    const posts = {
        'digital-marketing-trends-2024': {
            title: 'Top Digital Marketing Trends for 2024',
            date: 'February 3, 2026',
            content: `
        <p>The digital landscape is shifting rapidly. As we move into 2026, the focus has shifted entirely to AI-driven personalization and immersive experiences. Marketers are no longer just broadcasting messages; they are curating individual journeys.</p>
        <h2>1. AI as a Creative Partner</h2>
        <p>Generative AI is no longer just a novelty; it's the backbone of content creation. Marketers who leverage AI for brainstorming and drafting will outpace those who don't. Tools like Midjourney and ChatGPT are now standard in the creative suite.</p>
        <h2>2. Video First</h2>
        <p>Short-form video continues to dominate. If your brand isn't on Reels or TikTok with authentic content, you're missing a massive audience. It's not about high production value anymore; it's about relatability.</p>
        <h2>3. Data Privacy and Trust</h2>
        <p>With the death of third-party cookies, first-party data is gold. Building trust with your audience is the only way to sustain growth.</p>
      `
        },
        'seo-mastery-guide': {
            title: 'The Ultimate Guide to Modern SEO',
            date: 'January 28, 2026',
            content: `
        <p>SEO isn't dead, but it has changed. Keywords matter less than intent and topical authority. Google's helpful content update has made it clear: write for humans, not robots.</p>
        <h2>Semantic Search</h2>
        <p>Search engines now understand context better than ever. Creating content clusters that cover a topic comprehensively is the key to ranking.</p>
      `
        },
        'brand-storytelling': {
            title: 'Why Brand Storytelling Matters More Than Ever',
            date: 'January 15, 2026',
            content: `<p>In a world of noise, a good story is the only signal. People buy from brands they believe in.</p>`
        }
    };
    return posts[slug] || {
        title: 'Post Not Found',
        date: '',
        content: '<p>This post does not exist or has been removed.</p>'
    };
};

export default async function BlogPost({ params }) {
    const { slug } = await params;
    const post = getPost(slug);

    return (
        <article className={styles.article}>
            <h1 className={styles.title}>{post.title}</h1>
            {post.date && <div className={styles.meta}>Published on {post.date}</div>}
            <div
                className={styles.content}
                dangerouslySetInnerHTML={{ __html: post.content }}
            />
            <Link href="/blog" className={styles.backLink}>&larr; Back to Insights</Link>
        </article>
    );
}
