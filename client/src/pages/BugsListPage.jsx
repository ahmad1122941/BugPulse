import { Link, useSearchParams } from "react-router-dom";
import { bugsApi } from "../services/api.js";
import { useFetch } from "../hooks/useFetch.js";
import Loading from "../components/Loading.jsx";
import ErrorBox from "../components/ErrorBox.jsx";
import SeverityBadge from "../components/SeverityBadge.jsx";
import StatusBadge from "../components/StatusBadge.jsx";

export default function BugsListPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const status = searchParams.get("status") || "";
  const severity = searchParams.get("severity") || "";
  const q = searchParams.get("q") || "";

  const { data: bugs, loading, error, retry } = useFetch(
    (signal) => bugsApi.list({ status, severity, q }, signal),
    [status, severity, q]
  );

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  }

  function clearFilters() {
    setSearchParams({});
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Bugs Directory</h1>
          <p className="subtitle">Filter by status, severity, or search keywords in title.</p>
        </div>
        <Link to="/bugs/new" className="btn btn-primary">
          + Report Bug
        </Link>
      </div>

      <div className="card filter-bar">
        <input
          type="search"
          aria-label="Search bug titles"
          placeholder="Search title..."
          value={q}
          onChange={(e) => updateFilter("q", e.target.value)}
        />

        <select
          aria-label="Filter by status"
          value={status}
          onChange={(e) => updateFilter("status", e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>

        <select
          aria-label="Filter by severity"
          value={severity}
          onChange={(e) => updateFilter("severity", e.target.value)}
        >
          <option value="">All Severities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>

        {(status || severity || q) && (
          <button type="button" className="btn btn-secondary" onClick={clearFilters}>
            Reset
          </button>
        )}
      </div>

      {loading && <Loading message="Fetching bugs..." />}
      {!loading && error && <ErrorBox message={error.message} onRetry={retry} />}

      {!loading && !error && bugs && bugs.length === 0 && (
        <div className="state-box">
          <p>No bugs match the current filters.</p>
          <button type="button" className="btn btn-secondary" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      )}

      {!loading && !error && bugs && bugs.length > 0 && (
        <div className="table-wrap card">
          <table className="bugs-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Assignee</th>
                <th>Sprint</th>
              </tr>
            </thead>
            <tbody>
              {bugs.map((bug) => (
                <tr key={bug.id}>
                  <td>#{bug.id}</td>
                  <td>
                    <Link to={`/bugs/${bug.id}`} className="bug-title-link">
                      {bug.title}
                    </Link>
                  </td>
                  <td>
                    <SeverityBadge severity={bug.severity} />
                  </td>
                  <td>
                    <StatusBadge status={bug.status} />
                  </td>
                  <td>{bug.assignee}</td>
                  <td>Sprint {bug.sprint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
