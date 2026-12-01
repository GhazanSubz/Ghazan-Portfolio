import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '../components/Icons';
import Reveal from '../components/Reveal';
import { posts } from '../data/content';
import { profile } from '../data/profile';
import { usePageTitle } from '../hooks/usePageTitle';
import { formatDate } from './Blog';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  usePageTitle(post?.title ?? 'Not found');
  if (!post) return <NotFound />;

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="page-hero">
      <div className="container article">
        <Link to="/blog" className="back-link">
          <ArrowLeft /> All articles
        </Link>
        <Reveal>
          <div className="chips">
            {post.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
          <h1 className="h2" style={{ marginTop: 18, fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
            {post.title}
          </h1>
          <div className="article-meta">
            <span>{profile.name}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.minutes} min read</span>
          </div>
        </Reveal>

        <div className="article-body">
          {post.body.map((b, i) => {
            if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>;
            if (b.type === 'code')
              return (
                <pre key={i}>
                  <code>{b.text}</code>
                </pre>
              );
            if (b.type === 'quote') return <blockquote key={i}>{b.text}</blockquote>;
            return <p key={i}>{b.text}</p>;
          })}
        </div>

        <div className="section-sm" style={{ paddingBottom: 0 }}>
          <span className="eyebrow">Keep reading</span>
          <div className="post-list" style={{ marginTop: 20 }}>
            {more.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="card card-spotlight">
                <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{p.title}</h3>
                <span className="link-arrow" style={{ fontSize: '0.9rem' }}>
                  Read article <ArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
