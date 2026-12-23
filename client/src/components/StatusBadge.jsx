const LABELS = {
  open: "Open",
  "in-progress": "In Progress",
  resolved: "Resolved"
};

export default function StatusBadge({ status }) {
  return <span className={`badge badge-stat-${status}`}>{LABELS[status] || status}</span>;
}
