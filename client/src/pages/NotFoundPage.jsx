import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="state-box">
      <h1>404 — Page Not Found</h1>
      <p>The URL you requested does not exist in BugPulse.</p>
      <Link to="/" className="btn btn-primary">
        Return to Dashboard
      </Link>
    </div>
  );
}
