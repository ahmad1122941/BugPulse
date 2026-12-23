import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { bugsApi } from "../services/api.js";
import { useFetch } from "../hooks/useFetch.js";
import Loading from "../components/Loading.jsx";
import ErrorBox from "../components/ErrorBox.jsx";
import SeverityBadge from "../components/SeverityBadge.jsx";
import StatusBadge from "../components/StatusBadge.jsx";

export default function BugDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const { data: bug, loading, error, retry } = useFetch((signal) => bugsApi.get(id, signal), [id]);

  async function handleDelete() {
    if (!window.confirm(`Are you sure you want to delete bug #${id}?`)) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await bugsApi.remove(id);
      navigate("/bugs");
    } catch (err) {
      setDeleteError(err.message || "Failed to delete bug.");
      setDeleting(false);
    }
  }

  if (loading) return <Loading message={`Loading bug #${id}...`} />;

  if (error) {
    if (error.status === 404) {
      return (
        <div className="state-box">
          <h2>Bug not found</h2>
          <p>No bug exists with ID #{id}.</p>
          <Link to="/bugs" className="btn btn-primary">
            Back to Bugs List
          </Link>
        </div>
      );
    }
    return <ErrorBox message={error.message} onRetry={retry} />;
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <Link to="/bugs" className="back-link">
            &larr; Back to Bugs
          </Link>
          <h1>
            #{bug.id} — {bug.title}
          </h1>
        </div>
        <div className="action-group">
          <Link to={`/bugs/${bug.id}/edit`} className="btn btn-secondary">
            Edit Bug
          </Link>
          <button type="button" className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {deleteError && <div className="form-banner-error">{deleteError}</div>}

      <div className="card detail-card">
        <div className="detail-badges">
          <StatusBadge status={bug.status} />
          <SeverityBadge severity={bug.severity} />
          <span className="pill">Sprint {bug.sprint}</span>
          <span className="pill">Assignee: {bug.assignee}</span>
        </div>

        <div className="detail-section">
          <h3>Description</h3>
          <p className="detail-body">{bug.description || "No description provided."}</p>
        </div>

        <div className="detail-footer">
          <span>Reported on: {new Date(bug.createdAt).toLocaleString()}</span>
        </div>
      </div>
    </section>
  );
}
