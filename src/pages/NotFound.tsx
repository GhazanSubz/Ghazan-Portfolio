import { Link } from 'react-router-dom';
import { ArrowLeft } from '../components/Icons';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="notfound">
      <div className="container">
        <div className="big grad-text">404</div>
        <h1 className="h2" style={{ margin: '12px 0' }}>
          This page drifted out to sea.
        </h1>
        <p className="muted" style={{ marginBottom: 28 }}>
          The link may be broken, or the page may have moved. Try <kbd>Ctrl K</kbd> to search.
        </p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft /> Back home
        </Link>
      </div>
    </section>
  );
}
