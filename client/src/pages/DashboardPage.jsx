import { Link } from "react-router-dom";
import { bugsApi } from "../services/api.js";
import { useFetch } from "../hooks/useFetch.js";
import Loading from "../components/Loading.jsx";
import ErrorBox from "../components/ErrorBox.jsx";
import SeverityBadge from "../components/SeverityBadge.jsx";

export default function DashboardPage() {
  const { data: bugs, loading, error, retry } = useFetch((signal) => bugsApi.list({}, signal), []);

  if (loading) return <Loading message="Loading dashboard metrics..." />;
  if (error) return <ErrorBox message={error.message} onRetry={retry} />;

  const list = bugs || [];
  const openCount = list.filter((b) => b.status === "open").length;
  const inProgressCount = list.filter((b) => b.status === "in-progress").length;
  const resolvedCount = list.filter((b) => b.status === "resolved").length;

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Engineering Dashboard</h1>
          <p className="subtitle">Real-time overview of reported defects across sprints.</p>
        </div>
        <Link to="/bugs/new" className="btn btn-primary">
          + Report New Bug
        </Link>
      </div>

      <div className="stats-grid">
        <div className="card stat-card stat-open">
          <span className="stat-label">Open Bugs</span>
          <strong className="stat-value">{openCount}</strong>
          <Link to="/bugs?status=open" className="stat-link">
            View open &rarr;
          </Link>
        </div>

        <div className="card stat-card stat-progress">
          <span className="stat-label">In Progress</span>
          <strong className="stat-value">{inProgressCount}</strong>
          <Link to="/bugs?status=in-progress" className="stat-link">
            View active &rarr;
          </Link>
        </div>

        <div className="card stat-card stat-resolved">
          <span className="stat-label">Resolved</span>
          <strong className="stat-value">{resolvedCount}</strong>
          <Link to="/bugs?status=resolved" className="stat-link">
            View resolved &rarr;
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="section-row">
          <h2>Recent Issues ({list.length})</h2>
          <Link to="/bugs" className="text-link">
            All Bugs &rarr;
          </Link>
        </div>
        {list.length === 0 ? (
          <p className="empty-text">No bugs reported yet.</p>
        ) : (
          <ul className="recent-list">
            {list.slice(0, 5).map((bug) => (
              <li key={bug.id} className="recent-item">
                <div>
                  <Link to={`/bugs/${bug.id}`} className="bug-title-link">
                    #{bug.id} {bug.title}
                  </Link>
                  <span className="meta-sub">
                    Sprint {bug.sprint} &bull; {bug.assignee}
                  </span>
                </div>
                <SeverityBadge severity={bug.severity} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
