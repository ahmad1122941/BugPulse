import { useState } from "react";
import { Link } from "react-router-dom";
import { bugsApi } from "../services/api.js";
import { useFetch } from "../hooks/useFetch.js";
import Loading from "../components/Loading.jsx";
import ErrorBox from "../components/ErrorBox.jsx";
import SeverityBadge from "../components/SeverityBadge.jsx";

const COLUMNS = [
  { key: "open", label: "Open" },
  { key: "in-progress", label: "In Progress" },
  { key: "resolved", label: "Resolved" }
];

export default function SprintBoardPage() {
  const [selectedSprint, setSelectedSprint] = useState("1");
  const [movingId, setMovingId] = useState(null);
  const [moveError, setMoveError] = useState("");

  const { data: bugs, loading, error, retry, setData } = useFetch((signal) => bugsApi.list({}, signal), []);

  async function handleMove(bugId, newStatus) {
    setMovingId(bugId);
    setMoveError("");
    try {
      const updated = await bugsApi.patch(bugId, { status: newStatus });
      setData((prev) => prev.map((b) => (b.id === bugId ? updated : b)));
    } catch (err) {
      setMoveError(err.message || "Failed to update bug status.");
    } finally {
      setMovingId(null);
    }
  }

  if (loading) return <Loading message="Loading sprint board..." />;
  if (error) return <ErrorBox message={error.message} onRetry={retry} />;

  const allBugs = bugs || [];
  const sprints = Array.from(new Set([1, 2, ...allBugs.map((b) => b.sprint)])).sort((a, b) => a - b);

  const visibleBugs =
    selectedSprint === "all"
      ? allBugs
      : allBugs.filter((b) => String(b.sprint) === String(selectedSprint));

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Sprint Board</h1>
          <p className="subtitle">Move issues across workflow stages via PATCH updates.</p>
        </div>

        <div className="sprint-selector">
          <label htmlFor="sprint-select">Sprint:</label>
          <select
            id="sprint-select"
            value={selectedSprint}
            onChange={(e) => setSelectedSprint(e.target.value)}
          >
            <option value="all">All Sprints</option>
            {sprints.map((s) => (
              <option key={s} value={s}>
                Sprint {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {moveError && <div className="form-banner-error">{moveError}</div>}

      <div className="board-grid">
        {COLUMNS.map((col) => {
          const colBugs = visibleBugs.filter((b) => b.status === col.key);
          return (
            <div key={col.key} className="board-column">
              <div className="board-col-header">
                <h2>{col.label}</h2>
                <span className="col-count">{colBugs.length}</span>
              </div>

              <div className="board-cards">
                {colBugs.length === 0 ? (
                  <p className="empty-col">No bugs in {col.label}</p>
                ) : (
                  colBugs.map((bug) => (
                    <article key={bug.id} className="board-card">
                      <div className="board-card-top">
                        <span className="bug-id">#{bug.id}</span>
                        <SeverityBadge severity={bug.severity} />
                      </div>
                      <Link to={`/bugs/${bug.id}`} className="board-card-title">
                        {bug.title}
                      </Link>
                      <p className="board-card-meta">
                        {bug.assignee} &bull; Sprint {bug.sprint}
                      </p>

                      <div className="board-card-actions">
                        {COLUMNS.filter((c) => c.key !== bug.status).map((target) => (
                          <button
                            key={target.key}
                            type="button"
                            className="btn-move"
                            disabled={movingId === bug.id}
                            onClick={() => handleMove(bug.id, target.key)}
                          >
                            &rarr; {target.label}
                          </button>
                        ))}
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
