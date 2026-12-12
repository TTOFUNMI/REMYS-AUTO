import { Link } from "react-router-dom"
import "./styles/NotFound.css"

const NotFound = () => {
  return (
    <section className="notFound">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>
        Looks like you've taken a wrong turn.
        The page you're looking for doesn't exist.
      </p>

      <Link to="/" className="notFoundBtn">
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound