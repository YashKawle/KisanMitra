import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="page-shell">
      <main className="section">
        <div className="container not-found">
          <h2>404</h2>
          <p>The page you are looking for could not be found.</p>
          <Link to="/" className="button button--primary">Return home</Link>
        </div>
      </main>
    </div>
  );
};

export default NotFoundPage;
