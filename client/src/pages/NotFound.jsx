import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-4 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Page not found</h1>
        <Link to="/" className="btn-primary mt-6 inline-flex">Return home</Link>
      </div>
    </main>
  );
}
