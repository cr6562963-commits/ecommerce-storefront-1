import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="status">
      <h1 className="error-code">404</h1>
      <p>Page not found. The page you are looking for doesn&apos;t exist.</p>
      <Link to="/" className="btn">
        Back to Home
      </Link>
    </div>
  )
}
